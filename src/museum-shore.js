import {frame,dist,middle,rng,TAU} from './math.js'
import {M} from './mesh.js'
import {spit,spitEdges,spitY,waterY} from './basins.js'
import {bareTree,shadeTree} from './route-grove.js'
import {border,topiary} from './topiary.js'
import {electricBike} from './electric-bike.js'
import {sharedCycle} from './shared-cycles.js'
import {place} from './details.js'

function sedge(b,seed){
  const r=rng(1080+seed)
  for(let j=0;j<46;j++){
    const a=r(0,TAU),d=r(.012,.341),h=r(.22,1.24)
    const u=Math.sin(a),v=Math.cos(a),w=r(.006,.024)
    const k=r(.059,.423),tip=[(d+k)*u,h,(d+k)*v]
    const p=(t,s)=>[(d+k*t*t)*u+s*v*w,t*h,(d+k*t*t)*v-s*u*w]
    const c=j%3===0?0x988844:j%3===1?0x797339:0xaa9059
    b.quad(p(0,1),p(.631,1),p(.631,-1),p(0,-1),c,M.blade)
    b.tri(p(.631,1),tip,p(.631,-1),c,M.blade)
    if(h>1.046&&r()<.36)b.rod(tip,[(d+1.19*k)*u,h+.13,(d+1.19*k)*v],.016,0x70492b,5,.012)
  }
}

function mudBank(ctx){
  const {b,site}=ctx,r=rng(843731)
  const point=([x,z],dy=0)=>[x,spitY(x)+dy,z]
  const approach=frame(24.055,-119.824)
  b.cub(approach,0,-.013,0,3.112,.114,2.092,0xaca293,M.gravel)
  site.platform(...approach(),3.112,2.092,0,.044)
  let d=0
  for(let i=1;i<spit.length;i++){
    const [right,left]=spitEdges,a=spit[i-1],q=spit[i],next=d+dist(a,q)
    b.quad(point(right[i-1]),point(right[i]),point(left[i]),point(left[i-1]),0x978361,M.gravel,
      [d,0,next,0,next,2.128,d,2.128])
    d=next
  }
  for(const [s,side] of spitEdges.entries()){
    // A narrow fringe of shingle flares out below the water line.
    const toes=side.map(([x,z],i)=>[x+(x-spit[i][0])*r(.32,.63),waterY-.139,z+(z-spit[i][1])*r(.32,.63)])
    for(let i=1;i<side.length;i++){
      const a=side[i-1],q=side[i],f=middle(a,q),w=dist(a,q)
      const pts=[point(q),point(a),toes[i-1],toes[i]]
      b.quad(...(s?pts.reverse():pts),0x716450,M.bank)
      for(let u=-w/2;u<w/2;u+=r(.067,.294)){
        const [x,z]=f(u,r(-.233,.132)),h=r(.021,.091)
        b.near(70,()=>b.ball(x,spitY(x)-.013,z,h*1.7,h*.636,h,r()<.53?0x7b7361:0xab9b84,6,3,M.bank))
      }
      if(!s||i%2===0||a[0]<30)continue
      const m=f.sub(0,-r(.561,1.13),r(-2,2)),sc=r(.769,1.11),id=i%3
      place(ctx,'shore:sedge'+id,m,waterY-.069,b=>sedge(b,id),89,sc,sc,sc,false)
    }
  }
  const a=spitEdges[0].at(-1),q=spitEdges[1].at(-1)
  b.quad(point(q),point(a),point(a,-.696),point(q,-.696),0x7b6956,M.bank)
  site.spit=spit
}

export function museumShore(ctx){
  const {b,site}=ctx,r=rng(939816)
  mudBank(ctx)
  // Short hardstanding between the push-button crossing and the tree pit.
  for(let [x,z,a,k] of [[15.379,-91.186,-1.734,1],[15.386,-90.474,-1.682,0],[15.193,-83.533,1.863,0]]){
    const f=frame(x,z,a),y=site.floor(x,z)
    electricBike(ctx,f,y,k)
  }
  for(const [x,z,a,k] of [[14.697,-84.489,1.66,5],[15.298,-82.796,-1.489,8],[15.127,-76.934,-1.636,7]]){
    const f=frame(x,z,a)
    sharedCycle(ctx,f,site.floor(x,z),.994,k)
    site.block(x,z,.503,1.653,a,'prop',1.101)
  }
  // Keep an opening to the low earth bank and a clear run at the foot
  // of the gallery staircase. The granite lip is separate from the plants.
  for(const [a,c] of [[91.031,118.22],[121.47,136.297]]){
    const z=-(a+c)*.5,h=c-a
    b.box(23.556,-.058,z,1.972,.117,h,0x634d38,0,M.gravel)
    b.box(24.51,-.013,z,.163,.152,h,0xbbb6a6,0,M.granite)
    border(ctx,[23.273,-a],[23.273,-c],-.018,1.383,.587,'dormant')
    for(let j=a+.34;j<c-.26;j+=r(.68,1.637)){
      const f=frame(23.277+r(-.6,.388),-j,r(-1.45,1.45)),k=r(.47,.799)
      topiary(ctx,f,.193,k,k,k*r(.61,.92),'dormant',true)
    }
  }
  for(const [x,z,h,s] of [[24.62,-134,.977,'willow'],[24.75,-126.67,.79,'camphor'],
    [28.15,-146.42,.892,'willow'],[39.17,-157.67,1.055,'camphor'],
    [32.855,-83.65,.683,'camphor'],[33.479,-78.15,.557,'camphor']]){
    shadeTree(ctx,frame(x,z),h,s)
  }
  for(const [x,z,s] of [[33.817,-86.616,.874],[28.41,-97.4,.841],[26.79,-99.77,.83],[24.631,-115.17,.696]]){
    bareTree(ctx,frame(x,z,r(-2,2)),s,true)
  }
  for(let i=0;i<23;i++){
    const z=-75.85-i*.761,x=33.374+r(-.019,.267)-Math.max(0,-z-84)*.418
    const w=r(1.57,2.252)
    topiary(ctx,frame(x,z),-.108,w,w,r(1.048,2.085),i%4?'laurel':'dormant',true)
    site.pole(x,z,.638,'hedge',1.254)
  }
  b.box(25.716,-.069,-86.963,6.421,.026,3.611,0xc5bdae,0,M.granite)
}
