import {groveAxis as F} from './grove-plan.js'
import {switchback} from './switchback.js'
import {point,curtain} from './route-facade.js'
import {M} from './mesh.js'

export const artsFloor=4.492
const steel=0x737a7e,light=0xbec1bc,dark=0x484c50
const floor=artsFloor,half=1.927,depth=3.643,back=.913,front=2.732
const A=-4.234,B=3.915,start=-3.073,rest=2.882,approach=5.765,y0=-.047
const count=13,rise=floor/(2*count),run=half*2/count
// The first flight climbs north alongside the wall. Both external returns
// are open to the square, with closed doors at each upper landing.
const g=F.sub(-210.18,2.557,Math.PI/2)
const p=(u,y,v)=>point(g,u,y,v)
function railing(b,u,v,U,V,y){
  const n=Math.round(Math.hypot(U-u,V-v)/.143)
  for(const [h,r] of [[1.102,.032],[.151,.019]])
    b.rod(p(u,y+h,v),p(U,y+h,V),r,light,7,r,M.metal)
  b.near(94,()=>{
    for(let i=0;i<=n;i++){
      const t=i/n,main=i%7===0||i===n
      b.post(...g(u+(U-u)*t,v+(V-v)*t),y+(main?0:.144),y+1.099,
        main?.023:.012,main?steel:light,5,main?.023:.012,M.metal)
    }
  })
}
function stairRun({b},j){
  const s=j%2?-1:1,v=s>0?back:front,y=y0+j*floor*.5
  const q=(t,d,h)=>p((2*t-1)*s*half,y+floor*.5*t+h,v+d)
  for(let i=0;i<count;i++){
    const u=(run*(i+.5)-half)*s,l=y+rise*(i+1)
    b.cub(g,u,l-.036,v,run+.006,.072,1.767,steel,M.metal)
    b.cub(g,u-s*(run/2-.027),l-.012,v,.055,.027,1.737,light,M.curb)
    b.cub(g,u-s*(run/2-.03),l-rise/2,v,.024,rise,1.764,dark,M.metal)
  }
  for(const d of [-1,1]){
    const edge=d*.879
    for(const [k,c] of [[-.189,dark],[.043,steel]])
      b.rod(q(-.02,edge,k),q(1.02,edge,k),.046,c,5,.046,M.metal)
    b.quad(q(0,edge,-.223),q(1,edge,-.223),q(1,edge,.079),q(0,edge,.079),steel,M.metal)
    for(let i=0;i<=2*count;i++){
      const t=i/(count*2),r=i%4?.012:.024
      b.rod(q(t,edge,.013),q(t,edge,1.112),r,light,5,r,M.metal)
    }
    b.rod(q(0,edge,1.11),q(1,edge,1.11),.034,light,8,.034,M.metal)
  }
}

export function artsStair(ctx){
  const {b,site}=ctx,W=depth,span=B-A,mid=(A+B)/2,H=floor*3+.122
  const stair=site.grove.stair=switchback(site,g,{floor,half,depth,count,A,B,start,back,front,rest,y0,storeys:2,approach})
  const rail=(u,v,w,d,h=H,base=-1)=>site.block(...g(u,v),w,d,g.a,'rail',h,base)
  rail(mid,.093,span,.179)
  rail(0,W/2,half*2+.036,.095)
  rail((B-half)/2,W-.048,B+half,.122)
  rail((A-half)/2,W-.048,-half-A,.122,H,floor-.202)
  rail(-half,back,.118,W*.5,H,stair.top-.132)
  for(let u of [A+.067,B-.067]){
    rail(u,W/2,.133,W)
    for(let v of [.11,W-.113]){
      b.cub(g,u,H*.5,v,.146,H,.179,steel,M.metal)
      for(let i of [-1,1])b.cub(g,u+i*.083,H*.5,v,.026,H,.214,light,M.metal)
      b.cub(g,u,.073,v,.291,.197,.332,dark,M.metal)
    }
    b.near(75,()=>{
      for(const v of [.332,W-.342])for(let i=0;i<3;i++){
        b.rod(p(u,floor*i+.16,v),p(u,floor*i+1.273,W/2),.033,steel,5,.033,M.metal)
      }
    })
  }
  for(let j=0;j<4;j++)stairRun(ctx,j)
  for(let j=0;j<5;j++){
    const right=j%2===1,u=right?(B+half)/2:(A-half)/2,w=right?B-half:-A-half
    const y=y0+floor*j*.5,side=right?B-.117:A+.117
    b.cub(g,u,y-.12,W/2,w,.24,W,steel,M.metal)
    b.cub(g,u,y-.019,W/2,w,.038,W,0xa8a6a1,M.granite)
    for(let i of [-1,1]){
      b.cub(g,u,y-.234,W/2+i*(W*.5-.065),w,.143,.182,dark,M.metal)
      b.cub(g,u+i*(w*.5-.054),y-.173,W/2,.133,.271,W,light,M.metal)
    }
    railing(b,side,.133,side,W-.12,y)
    if(j)railing(b,u-w*.5+.062,W-.12,u+w*.5-.062,W-.12,y)
    if(j===4)railing(b,-half,.133,-half,depth*.5,y)
    if(!right){
      b.cub(g,u,y+1.266,.04,1.808,2.583,.165,dark,M.metal)
      curtain(b,g,u,y+.073,.14,1.613,2.331,2,[.468,1.934],0x485868,steel)
      for(let s of [-1,1])b.post(...g(u+.095*s,.289),y+.899,y+1.384,.019,light,6,.019,M.metal)
    }
    if(j){
      b.cub(g,u,y-.303,W*.5,.961,.043,.139,0xffeed4,M.light)
      const [x,z]=g(u,W*.5)
      site.lights.push({x,z,y:y-.353,r:5.321,strength:.442})
    }
  }
  // The protective roof overhangs both frames. Close the upper floor on
  // the wall side only, leaving the red tiled strips visible between posts.
  for(const v of [.12,W-.121])b.cub(g,mid,H-.109,v,span+.161,.234,.152,steel,M.metal)
  for(let i=0;i<=5;i++)b.cub(g,A+i*span/5,H-.106,W*.5,.135,.198,W+.256,steel,M.metal)
  b.cub(g,mid,H+.024,W/2,span+.291,.079,W+.431,0x858b8e,M.standingSeam)
  b.cub(g,mid,H-.039,W/2,span+.379,.098,W+.464,light,M.soffit)
  const [x,z]=g(-2.61,W*.5)
  b.cub(g,-2.61,H-.153,W*.5,.161,.1,1.475,0xffeed4,M.light)
  site.lights.push({x,z,y:H-.246,r:5.21,strength:.322})
}
