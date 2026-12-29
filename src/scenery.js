import {Object3D} from 'three'

// All batch vertices (and instance transforms) are already in world space.
// A reflection should not multiply thousands of identity matrices again.
// Moving actors, the player and the animated foliage have separate parents.
class Sector extends Object3D {
  parts=[]
  radius=0
  updateMatrixWorld(){}
}

// Choose detail by proximity to the student, independent of view direction.
// Use the nearest member of the batch, even one currently behind the eye.
// A short dead band prevents swaps when stopping near the transition.
function quality(p,x,z,aerial){
  const {full,coarse,range}=p.lod
  const r=range+(p.mesh.geometry===full?3:-2)
  let near=false
  if(!aerial&&(x-p.x)**2+(z-p.z)**2<(r+p.radius)**2){
    const data=p.instances?.src??p.mesh.instanceMatrix.array
    for(let i=12;i<data.length;i+=16){
      if((data[i]-x)**2+(data[i+2]-z)**2<r*r){near=true;break}
    }
  }
  p.mesh.geometry=near?full:coarse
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
  const nearby={parts:[],revision:0}
  let px,pz,lastReach,air,cold
  return (x,z,reach,aerial,winter)=>{
    if(x===px&&z===pz&&lastReach===reach&&air===aerial&&cold===winter)return nearby
    px=x;pz=z;lastReach=reach;air=aerial;cold=winter
    nearby.parts.length=0
    for(const tile of sectors){
      const radius=tile.radius+(tile.horizon?reach:0)
      const active=(x-tile.x)**2+(z-tile.z)**2<radius*radius
      if(!active&&!tile.visible)continue
      tile.visible=active
      for(const p of tile.parts){
        const max=p.radius+(p.range||reach)
        const inRange=active&&!(winter?p.flowering:p.winter)&&
          !(aerial&&p.range&&p.range<165)&&(x-p.x)**2+(z-p.z)**2<max*max
        if(inRange){
          if(p.lod)quality(p,x,z,aerial)
          nearby.parts.push(p)
        }
        if(p.inRange===inRange)continue
        p.mesh.visible=p.inRange=inRange
        if(inRange)nearby.revision++
      }
    }
    return nearby
  }
}
