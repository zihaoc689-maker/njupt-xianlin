import {Group,InstancedMesh} from 'three'
import {driveModel} from './coachwork.js'
import {streetFlow} from './traffic-flow.js'

export function streetCars(scene,material,depth,atlas){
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
  flow.draw=(time,x,z,p)=>{
    if(z< -351||Math.abs(x)>471){
      for(let q of flow.fleet)q.root.visible=false
      return
    }
    for(let q of flow.update(time,p)){
      const {root,f}=q
      root.visible=(f.x-x)**2+(f.z-z)**2<271**2
      if(!root.visible)continue
      root.rotation.y=f.a
      root.position.set(f.x,-.021,f.z)
      for(let m of q.wheels)m.rotation.x=q.progress/q.radius
    }
  }
  return flow
}
