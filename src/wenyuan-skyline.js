import {frame} from './math.js'
import {M} from './mesh.js'

// The backs of the flags silhouette against a pair of stepped, finely
// ribbed blocks on the far side of Wenyuan. Only the outside is visible.
function curtainWall(b,f,w,h,levels,side){
  const n=Math.round(w/(side?1.366:1.544)),u=(w-.424)/n
  const y=6.43,H=h-y
  b.face(f,0,(h+y)*.5,.043,w-.031,H,0x30475b,M.pane,n,levels-2)
  for(let i=0;i<=n;i++){
    const x=(i-n*.5)*u,deep=i%4===0
    b.cub(f,x,(h+y)*.5,.153,.093,H,.253,0x475866,M.metal)
    b.cub(f,x,(h+y)*.5,.36,deep?.239:.138,H+.031,deep?.696:.461,deep?0xc6c5bf:0xa2adb0,M.panel)
    if(i<n&&(i%6===1||i%6===2)){
      b.face(f,x+u*.5,(h+y)*.5,.087,u-.168,H,0x7b8791,M.glass,1,levels-2)
      b.cub(f,x+u*.657,(h+y)*.5,.198,.161,H,.179,0xd2cdbe,M.panel)
    }
  }
  for(let i=1;i<levels-2;i++){
    const t=y+i*H/(levels-2)
    b.cub(f,0,t,.156,w,.417,.118,0x4b5c6e,M.panel)
    b.cub(f,0,t+.317,.127,w,.067,.094,0x899499,M.metal)
  }
  b.cub(f,0,y-.147,.319,w+.174,.411,.644,0x505e65,M.panel)
  b.cub(f,0,y+.029,.392,w+.175,.107,.776,0xa3adaa,M.metal)
  b.face(f,0,3.029,.021,w-.133,5.834,0x435760,M.glass,Math.round(w/1.921),2)
  const bays=Math.round(w/4.644)
  for(let k=0;k<=bays;k++){
    const x=(k/bays-.5)*(w-.348)
    b.cub(f,x,2.98,.229,.519,6.239,.821,0x888983,M.clad)
  }
  b.cub(f,0,h+.076,.233,w+.238,.184,.577,0x818784,M.metal)
}

export function avenueSkyline(b,site,reserve){
  const blocks=[
    [-40.818,276.86,.483,36.217,25.631,11],
    [-76.64,268.944,.469,34.932,27.138,10]
  ]
  for(let [x,z,a,w,d,levels] of blocks){
    const f=frame(x,z,a),h=levels*3.59
    site.blocksBeyond.push({f,w,d})
    reserve(x,z,Math.hypot(w,d)*.5+3.3)
    b.cub(f,0,h*.5-.104,0,w,h+.208,d,0x747f81,M.panel)
    for(let s of [-1,1]){
      curtainWall(b,f.sub(0,s*d*.5,s<0?Math.PI:0),w,h,levels,false)
      curtainWall(b,f.sub(s*w*.5,0,s*Math.PI/2),d,h,levels,true)
      b.cub(f,s*(w*.5-.75),h+.622,-1.526,1.435,1.265,6.34,0x919491,M.metal)
    }
    b.cub(f,0,h+.197,0,w+.677,.211,d+.692,0x797e82,M.metal)
    b.cub(f,0,h+.493,0,w-.877,.491,d-1.134,0xb2b1ac,M.panel)
    for(let [u,v,k] of [[-8.741,-2.17,1.968],[6.671,3.417,1.287]]){
      b.cub(f,u,h+.87,v,7.517,k,6.37,0x828786,M.panel)
      b.cub(f,u,h+.91+k*.5,v,7.664,.106,6.597,0xa5a7a4,M.metal)
      for(let j=-1;j<=1;j++)b.post(...f(u+j*2.163,v),h+1.531,h+2.442+j*.21,.279,0x787f83,8,.27,M.metal)
    }
    const canopy=f.sub(0,-d*.5-2.349)
    b.cub(canopy,0,4.818,0,w*.56,.381,4.782,0xd3cec3,M.panel)
    b.floor(x,-.094,z,w+7.471,d+12.521,0xa9a8a2,a,M.paving)
  }
}
