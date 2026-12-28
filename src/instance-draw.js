import {DynamicDrawUsage,Frustum,Matrix4,Vector3} from 'three'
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

export function instanceDraw(parts,first,weather){
  const matrix=new Matrix4(),clip=new Frustum(),groups=[]
  const origin=new Vector3(),look=new Vector3(),dir=new Vector3(),sun=new Vector3()
  const target=new Vector3()
  // Only static catalogue models, before world.js attaches the shared
  // neutral colour buffer. Animated vegetation has its own LOD manager.
  for(let i=first;i<parts.length;i++){
    const {mesh}=parts[i]
    if(mesh.count<2||mesh.count*mesh.geometry.index.count<630)continue
    groups.push(prepare(mesh,matrix))
  }
  let active=false,fov,aspect
  const planes=clip.planes
  function inside(x,y,z,slack,sweep){
    for(let j=0;j<6;j++){
      const p=planes[j],n=p.normal
      const d=n.x*x+n.y*y+n.z*z+p.constant
      if(d< -slack&&(!sweep||d-sweep*(n.x*sun.x+n.y*sun.y+n.z*sun.z)< -slack))return false
    }
    return true
  }
  return (camera,aerial)=>{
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
    const lake=(eye.x-104)**2+(eye.z+53)**2<159**2&&eye.y<94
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
        if(inside(x,y,z,slack,0)||lake&&inside(x,2*waterY-y,z,slack+8,0)){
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
}
