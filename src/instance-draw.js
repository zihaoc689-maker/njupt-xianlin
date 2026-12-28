import {DynamicDrawUsage,Frustum,Matrix4,Vector3} from 'three'
import {wallCulling} from './wall-culling.js'
import {waterY} from './basins.js'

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
    mesh.onBeforeShadow=function(...args){mesh.count=group.light;before.apply(this,args)}
    mesh.onAfterShadow=function(...args){after.apply(this,args);mesh.count=group.draw}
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

export function instanceDraw(parts,weather,boxes,gate){
  const walls=wallCulling(boxes)
  const matrix=new Matrix4(),clip=new Frustum(),groups=[]
  const origin=new Vector3(),look=new Vector3(),dir=new Vector3(),sun=new Vector3()
  const target=new Vector3()
  // Static models, hedges and planting beds, before world.js attaches
  // the neutral colour buffer. Animated vegetation has its own LOD manager.
  for(const {mesh} of parts){
    if(!mesh.isInstancedMesh||mesh.count<2||mesh.count*mesh.geometry.index.count<630)continue
    groups.push(prepare(mesh,matrix))
  }
  let active=false,fov,aspect,lake
  const planes=clip.planes
  function inside(x,y,z,slack,sweep,flip=1){
    for(let j=0;j<6;j++){
      const p=planes[j],n=p.normal
      const d=n.x*x+n.y*y+n.z*z+p.constant
      if(d< -slack&&(!sweep||d-sweep*(n.x*sun.x+n.y*sun.y*flip+n.z*sun.z)< -slack))return false
    }
    return true
  }
  // Test before building the student's many joint and clothing transforms.
  // Keep off-screen casters and people reflected in the lake or gate pool.
  function person(x,y,z){
    if(!active)return true
    const slack=3.5+.039*Math.sqrt((x-origin.x)**2+(y-origin.y)**2+(z-origin.z)**2)
    const sweep=(Math.max(0,y)+10)/Math.max(.104,sun.y)
    return inside(x,y,z,slack+sweep*.069,sweep)||
      lake&&inside(x,2*waterY-y,z,slack+8+sweep*.069,sweep,-1)
  }
  function arrange(camera,aerial){
    if(!camera||aerial){
      if(active)for(const g of groups)g.mesh.count=g.draw=g.light=g.count
      active=false
      return
    }
    const eye=camera.position,light=weather.u.uSun.value,pivot=weather.sun.target.position
    camera.getWorldDirection(dir)
    if(active&&camera.fov===fov&&camera.aspect===aspect&&look.dot(dir)>.99965&&
       origin.distanceToSquared(eye)<.367&&target.distanceToSquared(pivot)<.6&&sun.dot(light)>.99997)return
    active=true
    origin.copy(eye);look.copy(dir);sun.copy(light);target.copy(pivot)
    fov=camera.fov;aspect=camera.aspect
    clip.setFromProjectionMatrix(matrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    walls.prepare(eye,dir)
    lake=((eye.x-104)**2+(eye.z+53)**2<159**2&&eye.y<94)||
      eye.x**2+(eye.z-gate.z)**2<37**2
    const side=weather.lightRight,up=weather.lightUp,limit=weather.sun.shadow.camera.right+3
    for(const g of groups){
      const {bounds,mesh,count,bins}=g
      if(!mesh.visible){
        // A distance/quality threshold can bring this group back in between
        // partition updates. Its complete batch is always safe in that case.
        mesh.count=g.draw=g.light=count
        continue
      }
      let draw=0,extra=0,changed=false
      for(let i=0,j=0;i<count;i++,j+=4){
        const x=bounds[j],y=bounds[j+1],z=bounds[j+2],r=bounds[j+3]
        const u=x-eye.x,v=y-eye.y,w=z-eye.z
        const slack=r+1.12+.039*Math.sqrt(u*u+v*v+w*w)
        let bin=2
        if((inside(x,y,z,slack,0)&&!walls.hidden(u,v,w,r+.25))||lake&&inside(x,2*waterY-y,z,slack+8,0)){
          draw++;bin=0
        }else if(mesh.castShadow){
          // Bound the possible shadow by sweeping the instance sphere to
          // below the lowest ramp. Keep off-camera shadows cast into water.
          const dx=x-pivot.x,dy=y-pivot.y,dz=z-pivot.z
          if(Math.abs(dx*side.x+dz*side.z)<limit+r&&Math.abs(dx*up.x+dy*up.y+dz*up.z)<limit+r){
            const t=(Math.max(0,y)+r+7)/Math.max(.104,sun.y)
            if(lake||inside(x,y,z,slack+t*.069+2,t)){bin=1;extra++}
          }
        }
        if(bins[i]!==bin){changed=true;bins[i]=bin}
      }
      mesh.count=g.draw=draw
      g.light=draw+extra
      if(changed)partition(g)
    }
  }
  return {arrange,person}
}
