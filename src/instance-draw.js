import {DynamicDrawUsage,Frustum,Matrix4,Vector3} from 'three'
import {wallCulling} from './wall-culling.js'
import {tileRanges,selectRange} from './tile-ranges.js'

// Arrange each opaque batch as [camera & lake | shadow only | outside].
// Preserve the full buffer and the original bounding sphere. In particular,
// a rider can turn around, or switch to aerial view, without a re-upload.
function prepare(mesh,matrix){
  const count=mesh.count,src=mesh.instanceMatrix.array.slice(),bounds=new Float32Array(count*4)
  const color=mesh.instanceColor?.array.slice(),bins=new Uint8Array(count)
  mesh.instanceMatrix.setUsage(DynamicDrawUsage)
  if(color)mesh.instanceColor.setUsage(DynamicDrawUsage)
  const sphere=mesh.geometry.boundingSphere.clone()
  for(let i=0;i<count;i++){
    sphere.copy(mesh.geometry.boundingSphere).applyMatrix4(matrix.fromArray(src,i*16))
    sphere.center.toArray(bounds,i*4)
    bounds[i*4+3]=sphere.radius
  }
  const group={mesh,count,bounds,bins,src,color,draw:count,light:count}
  if(mesh.castShadow){
    const before=mesh.onBeforeShadow,after=mesh.onAfterShadow
    mesh.onBeforeShadow=function(){mesh.count=group.light;before.apply(this,arguments)}
    mesh.onAfterShadow=function(){after.apply(this,arguments);mesh.count=group.draw}
  }
  return group
}

function partition({mesh,src,color,bins,count,draw,light}){
  const dst=mesh.instanceMatrix.array,shade=mesh.instanceColor?.array
  let a=0,b=draw,c=light
  for(let i=0;i<count;i++){
    const j=bins[i]===0?a++:bins[i]===1?b++:c++
    for(let k=0;k<16;k++)dst[16*j+k]=src[16*i+k]
    if(color)for(let k=0;k<3;k++)shade[j*3+k]=color[i*3+k]
  }
  mesh.instanceMatrix.needsUpdate=true
  if(color)mesh.instanceColor.needsUpdate=true
}

export function instanceDraw(parts,weather,boxes){
  const walls=wallCulling(boxes)
  const matrix=new Matrix4(),clip=new Frustum()
  const origin=new Vector3(),look=new Vector3(),dir=new Vector3(),sun=new Vector3()
  const target=new Vector3()
  // Static models, hedges and planting beds, before world.js attaches
  // the neutral colour buffer. Animated vegetation has its own LOD manager.
  for(const p of parts){
    const {mesh}=p
    p.casts=mesh.castShadow
    p.sphere=mesh.boundingSphere??mesh.geometry.boundingSphere
    if(p.fixed)p.ranges=tileRanges(mesh)
    else if(mesh.isInstancedMesh&&mesh.count>1&&mesh.count*mesh.geometry.index.count>=630)
      p.instances=prepare(mesh,matrix)
  }
  let active=false,fov,aspect,mirrors,shadows,revision=-1,limit
  const side=weather.lightRight,up=weather.lightUp
  function inside(planes,x,y,z,slack,sweep){
    for(let j=0;j<6;j++){
      const p=planes[j],n=p.normal
      const d=n.x*x+n.y*y+n.z*z+p.constant
      if(d< -slack&&(!sweep||d-sweep*n.dot(sun)< -slack))return false
    }
    return true
  }
  function reflected(x,y,z,slack,sweep){
    if(mirrors)for(let i=0;i<mirrors.length;i++){
      if(inside(mirrors[i].planes,x,y,z,slack,sweep))return true
    }
    return false
  }
  // Test before building the student's many joint and clothing transforms.
  // Keep off-screen casters and people reflected in the lake or gate pool.
  function person(x,y,z){
    if(!active)return true
    const slack=3.5+.039*Math.sqrt((x-origin.x)**2+(y-origin.y)**2+(z-origin.z)**2)
    const sweep=shadows?(Math.max(0,y)+10)/Math.max(.104,sun.y):0
    return inside(clip.planes,x,y,z,slack+sweep*.069,sweep)||
      reflected(x,y,z,slack+sweep*.069,sweep)
  }
  function visible(x,y,z,r){
    const u=x-origin.x,v=y-origin.y,w=z-origin.z
    const slack=r+1.12+.039*Math.sqrt(u*u+v*v+w*w)
    return (inside(clip.planes,x,y,z,slack,0)&&!walls.hidden(u,v,w,r+.25))||
      reflected(x,y,z,slack,0)
  }
  function lit(x,y,z,r){
    const dx=x-target.x,dy=y-target.y,dz=z-target.z
    if(Math.abs(dx*side.x+dz*side.z)>=limit+r||
       Math.abs(dx*up.x+dy*up.y+dz*up.z)>=limit+r)return false
    const t=(Math.max(0,y)+r+7)/Math.max(.104,sun.y)
    const slack=r+3.12+.039*Math.sqrt((x-origin.x)**2+(y-origin.y)**2+(z-origin.z)**2)
    return inside(clip.planes,x,y,z,slack+t*.069,t)||reflected(x,y,z,slack+t*.069,t)
  }
  const viewTest={visible,lit,version:0}
  function arrange(camera,aerial,nearby,reflecting){
    if(!camera||aerial){
      if(active)for(const p of parts){
        const {mesh,instances:g,ranges}=p
        mesh.visible=p.inRange
        mesh.castShadow=p.casts
        if(g)mesh.count=g.draw=g.light=g.count
        if(ranges){
          ranges.first=ranges.lightStart=0
          ranges.length=ranges.lightCount=mesh.geometry.index.count
          mesh.geometry.setDrawRange(0,Infinity)
        }
      }
      active=false
      return
    }
    const eye=camera.position,light=weather.u.uSun.value,pivot=weather.sun.target.position
    const useSun=!!weather.sun.shadow.map
    camera.getWorldDirection(dir)
    // The apparent shoreline moves quickly when the eye skims the water.
    // Recheck cropped reflections even for small movements across its edge.
    if(active&&shadows===useSun&&mirrors===reflecting&&revision===nearby.revision&&camera.fov===fov&&camera.aspect===aspect&&
       look.dot(dir)>(mirrors ? .999999 : .99965)&&origin.distanceToSquared(eye)<(mirrors ? .0001 : .367)&&
       target.distanceToSquared(pivot)<.6&&sun.dot(light)>.99997)return viewTest
    active=true
    shadows=useSun
    revision=nearby.revision
    origin.copy(eye);look.copy(dir);sun.copy(light);target.copy(pivot)
    fov=camera.fov;aspect=camera.aspect
    clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    walls.prepare(eye,dir)
    mirrors=reflecting
    limit=weather.sun.shadow.camera.right+3
    for(const p of nearby.parts){
      const {mesh,instances:g,sphere}=p
      const {x,y,z}=sphere.center,r=sphere.radius
      const view=visible(x,y,z,r),light=shadows&&p.casts&&lit(x,y,z,r)
      mesh.visible=!!(view||light)
      if(!mesh.visible)continue
      mesh.castShadow=light
      if(p.ranges){
        selectRange(p,view&&visible,light&&lit)
        continue
      }
      if(!g)continue
      const {bounds,count,bins}=g,limit2=p.fineRange?p.fineRange*p.fineRange:0
      let draw=0,extra=0,changed=false
      for(let i=0,j=0;i<count;i++,j+=4){
        const x=bounds[j],y=bounds[j+1],z=bounds[j+2],r=bounds[j+3]
        let bin=2
        if(limit2&&(x-origin.x)**2+(z-origin.z)**2>limit2){
          // These overlays never cast. Their supporting stem, frame or
          // hedge retains its own silhouette and visibility test.
          bin=2
        }else if(view&&visible(x,y,z,r)){
          draw++;bin=0
        }else if(light&&lit(x,y,z,r)){
          bin=1;extra++
        }
        if(bins[i]!==bin){changed=true;bins[i]=bin}
      }
      mesh.count=g.draw=draw
      g.light=draw+extra
      mesh.visible=g.light>0
      if(changed)partition(g)
    }
    viewTest.version++
    return viewTest
  }
  return {arrange,person}
}
