import {clamp,dist} from './math.js'

export function switchback(site,g,{floor,half,depth,count,A,B,start,back,front,rest,y0,storeys,approach}){
  const h=floor/2/count,W=depth,span=B-A
  // A single square on the map may contain three paths at different heights.
  // Use the previous foot elevation to select a sheet, including at landings.
  function sheet(u,v){
    if(u<=-half)return y0
    if(u>=half)return y0+floor/2
    const turn=v>=depth*.5
    return y0+(turn?floor/2:0)+h*Math.ceil(clamp(.5+(turn?-u:u)/(half*2))*count)
  }
  function level(x,z,feet){
    const [u,v]=g.local(x,z),base=sheet(u,v)
    if(!Number.isFinite(feet))return base
    const max=u<=-half?storeys:storeys-1
    return base+floor*clamp(Math.round((feet-base)/floor),0,max)
  }
  function inside(x,z){
    const [u,v]=g.local(x,z)
    return v>=0&&v<=depth&&u>A&&u<B
  }

  function route(){
    const result=[]
    const add=(u,v,y)=>result.push({pos:g(u,v),y})
    add(start,approach,y0)
    add(start,back,y0)
    for(let i=0;i<storeys;i++){
      const y=y0+i*floor
      add(rest,back,y+floor/2)
      add(rest,front,y+floor/2)
      add(start,front,y+floor)
      add(start,back,y+floor)
    }
    return result
  }
  const legs=route()
  function exit(pos){
    const {x,y,z}=pos
    if(!inside(x,z))return
    const [u,v]=g.local(x,z),k=Math.round((y-sheet(u,v))/floor)
    // First centre in the current flight. At a landing go to the centre
    // of the turn before going across the dividing rail.
    let i
    if(u<=-half||k>=storeys)i=Math.min(4*storeys,k*4)
    else if(u>=half)i=k*4+2
    else i=k*4+(v<depth/2?1:3)
    const path=[[x,z]],heights=[y]
    const add=(p,h)=>{
      if(dist(path.at(-1),p)>.067){path.push(p);heights.push(h)}
    }
    if(u<=-half||k>=storeys){
      add(g(start,v),level(x,z,y))
    }else if(u>=half){
      add(g(rest,v),level(x,z,y))
    }
    for(;i>=0;i--)add(legs[i].pos,legs[i].y)
    return {path,heights}
  }
  const stair={frame:g,level,inside,exit,legs,floor,top:y0+floor*storeys}
  stair.occluded=(x,y,z)=>{
    if(Math.abs(x-g.x)>span+W||Math.abs(z-g.z)>span+W||!inside(x,z))return false
    const d=y-level(x,z,y)
    return d<.142&&d>-.744
  }
  const base=site.platform(...g((A+B)/2,W/2),span,W,g.a,stair.top,y0,1)
  base.stack=level
  return stair
}
