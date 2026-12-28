import {Mesh,ShaderMaterial,Object3D,Scene} from 'three'

// All batch vertices (and instance transforms) are already in world space.
// A reflection should not multiply thousands of identity matrices again.
// Moving actors, the player and the animated foliage have separate parents.
class Sector extends Object3D {
  parts=[]
  radius=0
  updateMatrixWorld(){}
}

export function scenerySectors(scene,parts){
  const tiles=new Map(),side=96
  for(const p of parts){
    const u=Math.floor(p.x/side),v=Math.floor(p.z/side)
    // Separate distant silhouettes from furniture on the same street.
    const key=u+','+v+','+(p.range?1:0)
    let tile=tiles.get(key)
    if(!tile){
      tile=new Sector()
      tile.x=(u+.5)*side;tile.z=(v+.5)*side
      tile.horizon=!p.range
      tiles.set(key,tile)
      scene.add(tile)
    }
    tile.parts.push(p)
    tile.add(p.mesh)
    tile.radius=Math.max(tile.radius,Math.hypot(tile.x-p.x,tile.z-p.z)+p.radius+(p.range||0))
  }
  const sectors=Array.from(tiles.values())
  let px,pz,lastReach,air,cold
  return (x,z,reach,aerial,winter)=>{
    if(x===px&&z===pz&&lastReach===reach&&air===aerial&&cold===winter)return
    px=x;pz=z;lastReach=reach;air=aerial;cold=winter
    for(const tile of sectors){
      const radius=tile.radius+(tile.horizon?reach:0)
      const active=(x-tile.x)**2+(z-tile.z)**2<radius*radius
      if(!active&&!tile.visible)continue
      tile.visible=active
      for(const p of tile.parts){
        const max=p.radius+(p.range||reach)
        p.mesh.visible=active&&!(winter?p.flowering:p.winter)&&
          !(aerial&&p.range&&p.range<165)&&(x-p.x)**2+(z-p.z)**2<max*max
      }
    }
  }
}

// A first visit to a dense block can otherwise queue tens of MB of static
// vertices in a single turn. Use the renderer's own attribute cache during
// shader compilation. One triangle warms the vertex formats and index buffer.
export async function primeScenery(renderer,camera,parts){
  const proxies=new Scene(),material=new ShaderMaterial({
    vertexColors:true,depthWrite:false,colorWrite:false,
    vertexShader:`attribute float styleId;
      void main(){gl_Position=vec4(position+normal+color+vec3(uv,styleId),1.);}`,
    fragmentShader:'void main(){gl_FragColor=vec4(0.);}'
  })
  const seen=new Set()
  function upload(){
    const clear=renderer.autoClear
    renderer.autoClear=false
    try{
      for(const proxy of proxies.children)proxy.geometry.drawRange.count=3
      renderer.render(proxies,camera)
    }finally{
      renderer.autoClear=clear
      for(const proxy of proxies.children)proxy.geometry.drawRange.count=proxy.previousLength
      proxies.clear()
    }
  }
  // Keep the loading screen responsive. Each static vertex and its share
  // of the index buffer take about 30 bytes. Yield every ~24 MB.
  let vertices=0
  try{
    for(const {mesh:{geometry:g}} of parts){
      if(g.attributes.position.count<768||seen.has(g))continue
      seen.add(g)
      const proxy=new Mesh(g,material)
      proxy.frustumCulled=false
      proxy.previousLength=g.drawRange.count
      proxies.add(proxy)
      vertices+=g.attributes.position.count
      if(vertices>=800000){
        upload()
        vertices=0
        await new Promise(requestAnimationFrame)
      }
    }
    if(vertices)upload()
  }finally{material.dispose()}
}
