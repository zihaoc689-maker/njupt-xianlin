import {M} from './mesh.js'
import {stoneSteps,point} from './route-facade.js'
import {rail} from './stand-track.js'

// The four breaks in the terraces are aligned with the rear arcade.
// They connect that outside gallery to the cross aisle, one full storey
// above the court path. Work in the front-facing bank frame throughout.
export const bayPitch=6.739, galleryHeight=3.822
export const outlets=[-4.5,-1.5,1.5,4.5].map(i=>bayPitch*i)
export const portalHalf=2.113
const tile=0xe0e1dc,silver=0xb9bfc1,metal=0x566269

export function rearOpenings(ctx,g,h){
  const {b,site}=ctx,w=47.731
  const wall=(u,width,y,top)=>{
    b.cub(g,u,(top+y)/2,.031,width,top-y,.117,0xcdcbc2,M.mosaic)
    return site.block(...g(u,.18),width,.293,g.a,'wall',top,y)
  }
  // Include the solid back at ground level even underneath an entrance.
  wall(0,w*2,-.146,galleryHeight-.039).belowFlight=true
  let start=-w
  for(const x of [...outlets,w+portalHalf]){
    const end=x-portalHalf
    wall((start+end)/2,end-start,galleryHeight-.088,h)
    start=x+portalHalf
  }
}

export function eastOutlets(ctx,bank){
  const {b,site}=ctx,{f,rear,high,landing,pitch,centre,level,span}=bank
  const deck=galleryHeight,exit=level(landing),lip=centre(landing)-pitch/2
  const d=lip-rear,flight=2.532,H=high-.265,outer=portalHalf,w=outer*2
  bank.tunnels=[]
  for(const [i,x] of outlets.entries()){
    const g=f.sub(x,rear),a=g.sub(0,(d-flight)/2)
    b.cub(a,0,deck/2-.06,0,w,deck+.114,d-flight+.021,tile,M.smallTile)
    b.floor(...point(a,0,deck,0),w,d-flight,0xc6c4bd,f.a,M.cutStone)
    site.platform(...a(),w,d-flight+.018,f.a,deck)
    stoneSteps(ctx,g.sub(0,d-flight/2,Math.PI),w-.174,flight+.038,exit-deck,8,deck)
    b.cub(g,0,(H+high)/2+.017,d/2-.012,w+.029,high-H+.034,d+.046,tile,M.smallTile)
    site.block(...g(0,d/2),w+.02,d+.119,f.a,'canopy',high+.056,H)
    for(let j=0;j<4;j++){
      const v=.301+j*1.389
      b.cub(g,0,H-.052,v,w-.128,.11,.13,0xd0d0ca,M.panel)
      if(j===1)b.cub(g,0,H-.091,v,1.236,.154,.156,0xffecd2,M.light)
    }
    for(const side of [-1,1]){
      const u=side*(outer-.067),edge=g.sub(u,d/2,Math.PI/2)
      b.cub(g,u,(high+deck)/2,d/2,.142,high-deck,d+.037,tile,M.smallTile)
      site.block(...edge(),d+.041,.162,edge.a,'wall',high)
      rail(ctx,edge,d-.026,high+.02,.894,3)
      const p=(z,h)=>point(g,u-side*.134,h,z)
      b.rod(p(d-flight-.36,deck+.94),p(d-flight,deck+.94),.034,metal,9,.034,M.metal)
      b.rod(p(d-flight,deck+.94),p(d,exit+.94),.034,metal,9,.034,M.metal)
      for(let k=0;k<4;k++){
        const v=d-flight+k*flight/3,y=deck+.94+(exit-deck)*k/3
        b.rod(p(v,y),point(g,u,y-.082,v),.018,silver,6,.018,M.metal)
      }
      b.cub(g,u,exit+1.166,d,.17,2.457,.231,silver,M.metal)
      b.cub(g,u,deck+1.534,-.099,.192,3.168,.232,silver,M.metal)
    }
    b.cub(g,0,deck+3.112,-.069,w,.16,.291,silver,M.metal)
    for(let side of [-1,1]){
      const q=g.sub(0,side>0?d-.058:-.052)
      rail(ctx,q,w,high+.016,.887,3)
      b.cub(q,0,high+.04,0,w,.126,.224,0xc1bdb7,M.granite)
    }
    // From a supported spot in the rear gallery to either side of the
    // cross aisle. Keep the direction of the approaches in the survey.
    const row=bank.walk(landing),near=span*(i-2)+.746
    bank.tunnels.push([g(0,-2.379),g(0,.712),g(0,d-flight),f(x,row),f(near,row),f(near,bank.front+.806)])
  }
}
