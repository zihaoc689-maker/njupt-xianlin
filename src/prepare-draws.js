import {InstancedMesh,Mesh,Points,Scene,WebGLRenderTarget} from 'three'

// Warm the real geometry + program combinations, including instance
// transforms and colours. Separate proxy objects avoid changing live scene
// membership, camera, time, student poses, or reflected visibility.
export async function prepareDraws(renderer,camera,world,deadline,progress){
  if(performance.now()>=deadline)return
  const {weather,scene,leaves}=world
  const parts=leaves.trees.concat(world.parts)
  // The bicycle, alternate student, commuters, vehicles and winter door
  // screens are outside the static sectors. Their first appearance used
  // to upload geometry while the player was already riding.
  const known=new Set(parts.map(p=>p.mesh)),moving=[]
  scene.traverse(mesh=>{
    if(known.has(mesh))return
    if(mesh===weather.glows||mesh.isInstancedMesh||mesh.isMesh&&
      (mesh.material.isMeshPhongMaterial||mesh.material.userData.scenery))moving.push({mesh})
  })
  // Include both distances even when the player starts far from a model.
  const variants=new Set()
  for(const {mesh,lod} of world.parts)if(lod&&!variants.has(lod)){
    variants.add(lod)
    parts.push({mesh,geometry:mesh.geometry===lod.full?lod.coarse:lod.full})
  }
  parts.unshift(...moving)
  // The floor uses its own shader. Preload its compact sector buffers in
  // the same bounded batches so the first lobby turn won't compile a pass.
  for(const mesh of world.floor.scene.children)parts.push({mesh})
  const warm=new Scene(),target=new WebGLRenderTarget(2,2)
  warm.fog=scene.fog
  const pool=[],ranges=new Map(),loaded=new Set()
  // Reuse the two already updated lights without moving them out of the
  // game. The matching light count is part of Three's program cache key.
  warm.matrixWorldAutoUpdate=false
  warm.children.push(weather.sun,weather.ambient)
  function pass(start,end){
    const before=renderer.getRenderTarget(),auto=renderer.shadowMap.autoUpdate
    let n=0
    try{
      renderer.shadowMap.autoUpdate=false
      renderer.setRenderTarget(target)
      for(let i=start;i<end;i++){
        const {mesh,geometry:g=mesh.geometry}=parts[i]
        if(!ranges.has(g)){
          ranges.set(g,[g.drawRange.start,g.drawRange.count])
          g.setDrawRange(0,3)
        }
        let proxy
        if(mesh.isInstancedMesh){
          proxy=pool[n]??=new InstancedMesh(g,mesh.material,1)
          n++
          proxy.geometry=g
          proxy.material=mesh.material
          proxy.instanceMatrix=mesh.instanceMatrix
          proxy.instanceColor=mesh.instanceColor
          proxy.boundingSphere=g.boundingSphere
        }else if(mesh.isPoints)proxy=new Points(g,mesh.material)
        else proxy=new Mesh(g,mesh.material)
        proxy.frustumCulled=false
        warm.children.push(proxy)
      }
      renderer.render(warm,camera)
    }finally{
      warm.children.length=2
      for(const [g,range] of ranges)g.setDrawRange(range[0],range[1])
      ranges.clear()
      renderer.setRenderTarget(before)
      renderer.shadowMap.autoUpdate=auto
    }
  }
  let from=0
  try{
    while(from<parts.length&&performance.now()<deadline){
      // Bound both uploads (~18 MB) and CPU work, yielding between batches.
      let to=from,vertices=0
      while(to<parts.length&&to-from<512&&vertices<600000){
        const {mesh,geometry:g=mesh.geometry}=parts[to++]
        if(loaded.has(g))continue
        loaded.add(g)
        vertices+=g.attributes.position.count
      }
      pass(from,to)
      from=to
      await progress(.91+.075*from/parts.length,'预载校园沿途景物')
    }
  }finally{
    warm.children.length=0
    target.dispose()
  }
  let last=performance.now()
  if(!world.ctx.detail||last>=deadline)return
  for(const _ of leaves.preload(camera.position)){
    const now=performance.now()
    if(now>=deadline)break
    if(now-last<12)continue
    await progress(.99,'准备沿途草木')
    last=performance.now()
    if(last>=deadline)break
  }
}
