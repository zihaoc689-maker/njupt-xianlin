import {Group,InstancedMesh} from 'three'
import {driveModel} from './coachwork.js'
import {chain} from './route-profile.js'
import {streetFlow} from './traffic-flow.js'

export function streetCars(scene,material,depth,atlas,site){
  const flow=streetFlow()
  function piece(root,geometry){
    const mesh=new InstancedMesh(geometry,material,1)
    mesh.receiveShadow=true
    mesh.castShadow=true
    mesh.customDepthMaterial=depth
    root.add(mesh)
    return mesh
  }
  for(let q of flow.fleet){
    const g=new Group()
    g.name='文苑路 · '+q.key
    const {body,wheels,offset,radius}=driveModel(atlas,q.key)
    body.name='Street traffic'
    wheels.name='Moving axles'
    piece(g,body)
    q.wheels=[1,-1].map(k=>{
      const m=piece(g,wheels)
      m.position.set(0,radius,k*offset)
      return m
    })
    q.radius=radius
    q.root=g
    scene.add(g)
  }
  // The two roads cannot be visible together at street level. Reuse the
  // already uploaded vehicles and axles beyond the east property line.
  const city=chain(site.outside[2].path),junction=site.approaches.find(r=>r.from===site.eastGate.main).path[1]
  const start=city.project(...junction),offsets=[42,-6,-46]
  function render(q,f,progress,x,z,y){
    const {root}=q
    root.visible=(f.x-x)**2+(f.z-z)**2<271**2
    if(!root.visible)return
    root.rotation.y=f.a
    root.position.set(f.x,y,f.z)
    for(let m of q.wheels)m.rotation.x=progress/q.radius
  }
  flow.draw=(time,x,z,p)=>{
    if((x-junction[0])**2+(z-junction[1])**2<249**2){
      for(let i=0;i<flow.fleet.length;i++){
        const q=flow.fleet[i],dir=i===1?-1:1
        const d=((time*(9.7+i*.976)+offsets[i]+548)%1096+1096)%1096-548
        const f=city(start+dir*d,dir*(i===2?6.14:2.101))
        render(q,f.sub(0,0,dir*Math.PI/2),d,x,z,-.017)
      }
      return
    }
    if(z< -351||Math.abs(x)>471){
      for(let q of flow.fleet)q.root.visible=false
      return
    }
    for(let q of flow.update(time,p))render(q,q.f,q.progress,x,z,-.021)
  }
  return flow
}
