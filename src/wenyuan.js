import {frame,middle,dist,clamp,lerp,rng,TAU} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {wenyuan as w,streetProfile} from './perimeter.js'
import {point} from './route-facade.js'
import {barrier} from './axis-bays.js'
import {stone} from './gate-lawn.js'
import {topiary} from './topiary.js'
import {electricBike} from './electric-bike.js'
import {parkedCar,coach} from './vehicles.js'
import {gateSignals} from './gate-signals.js'
import {rock} from './stone.js'

const curb=.069,asphalt=-.021,granite=0xaba8a0,slate=0x666767
const {far:farEdge,branch,center,span}=streetProfile
const crossings=[-29.133,18.867],roadPaint=0xf5f4ed
const pos=(t,v,y)=>point(w(t,v),0,y,0)

// The street bends slightly relative to the school axis. Build each strip
// from the same mitres used by the asphalt and ease both kerbs at the zebra.
function sidewalk(ctx,t0,t1,left,right,far=false){
  const {site,b}=ctx,side=far?1:-1
  const stops=w.cuts(t0,t1)
  if(far)for(let t of crossings)if(t>t0&&t<t1)for(let i of [-3.525,-2.433,2.433,3.525])stops.push(t+i)
  if(far)stops.push(t0>branch?t0+1.344:t1-1.344)
  stops.sort((a,b)=>a-b)
  const h=t=>far?lerp(.004,curb,Math.min(clamp((Math.min(...crossings.map(c=>Math.abs(t-c)))-2.433)/1.092),
    clamp((Math.abs(t-branch)-span*.5)/1.344))):curb
  for(let i=1;i<stops.length;i++){
    const a=stops[i-1],d=stops[i],v=(left+right)*.5,W=right-left
    const p=w(a,v)(),q=w(d,v)(),f=middle(p,q),L=dist(p,q)
    const A=h(a),D=h(d)
    const patch=site.plaza(...f(),L+.031,W+.018,f.a,'stone')
    patch.outline=[w(a,right)(),w(d,right)(),w(d,left)(),w(a,left)()]
    patch.name=far?'文苑路南侧人行道':'文苑路北侧人行道'
    const profile=A===D?null:(x,z)=>lerp(A,D,clamp(.5+f.local(x,z)[0]/L))
    site.platform(...f(),L+.031,W+.018,f.a,Math.max(A,D),Math.min(A,D),0,profile)
    patch.draw=b=>{
      const stripe=(lo,hi,c,k,dy=0)=>{
        const at=(t,v)=>pos(t,v,h(t)+dy)
        b.quad(at(a,hi),at(d,hi),at(d,lo),at(a,lo),c,k)
      }
      stripe(left,right,far?0xc1beba:0xb3ada5,M.paving)
      // Flush cast-stone border, expansion joints and a narrow dark inset.
      const line=(lo,hi,c)=>stripe(v+lo,v+hi,c,M.blueGranite,.003)
      line(-W*.5+.323,-W*.5+.482,0x8b8a88)
      line(W*.5-.482,W*.5-.323,0x8b8a88)
    }
    for(let z of [left,right]){
      const F=middle(w(a,z)(),w(d,z)()),length=dist(w(a,z)(),w(d,z)())
      b.cub(F,0,-.103,0,length+.019,.209,.166,slate,M.concrete)
      const n=Math.ceil(length/.983)
      for(let j=0;j<n;j++){
        const u=lerp(a,d,j/n)+.005,r=lerp(a,d,(j+1)/n)-.005
        const rim=(t,k,o=0)=>pos(t,z+k*.095,h(t)+o+.011)
        const tint=j%4?granite:0xbfbab0
        b.quad(rim(u,1),rim(r,1),rim(r,-1),rim(u,-1),tint,M.granite)
        for(let s of [-1,1])b.quad(rim(u,s,-.115),rim(r,s,-.115),rim(r,s),rim(u,s),tint,M.curb)
      }
    }
  }
  // Perpendicular tactile warning tiles, with an uninterrupted guide on
  // the far side. Individual ribs and studs are limited to ground views.
  const T=side*(far?farEdge+3.962:15.205)
  b.near(82,()=>{
    for(let t=t0+.25;t<t1-.15;t+=.321){
      const g=w(t,T),j=crossings.find(q=>Math.abs(t-q)<.53)
      const y=h(t)
      b.cub(g,0,y+.001,0,.317,.016,.312,0xc8af77,M.concrete)
      if(!j||!far)for(let u of [-1,0,1])b.cub(g,0,y+.01,u*.089,.27,.009,.034,0xe0c48a,M.rock)
      else for(let p=-1;p<=1;p++)for(let r=-1;r<=1;r++)b.post(...g(p*.086,r*.086),y+.009,y+.015,.016,0xeed7a2,7)
    }
    if(far)for(let t of crossings)if(t>t0&&t<t1)for(let j=0;j<3;j++){
      const g=w(t+(j-1)*.321,0),n=10
      for(let i=0;i<n;i++){
        const v=T-(i+1)*.321
        b.cub(g,0,.005,v,.316,.012,.316,0xc8af77,M.concrete)
        for(let k=-1;k<=1;k++)b.cub(g,k*.089,.014,v,.032,.008,.276,0xe0c48a,M.rock)
      }
    }
  })
}

function rail(ctx,a,d,v,y){
  const {b,site}=ctx,p=w(a,v)(),q=w(d,v)(),f=middle(p,q),len=dist(p,q)
  const n=Math.max(1,Math.round(len/2.92)),step=len/n
  for(let i=0;i<n;i++){
    const g=f.sub((i+.5-n*.5)*step,0)
    place(ctx,'axis:buffer',g,y,barrier,183,step/2.92)
  }
  b.cub(f,len*.5,y+.494,0,.082,.99,.082,0xf1f3ed,M.metal)
  b.post(...q,y,y+.123,.162,0x4c5053,12,.079,M.metal)
  site.southGate.fixtures.push(site.block(...f(),len,.147,f.a,'rail',y+1.042))
}

function bollard(b,f){
  // Ribbed granite post at the opposite curb.
  for(const [lo,hi,r,t,c] of [[-.049,.062,.177,.159,slate],[.062,.362,.152,.146,granite],[.362,.379,.14,.14,slate],
    [.379,.413,.15,.149,granite],[.413,.429,.138,.138,slate],[.429,.482,.15,.146,granite],[.482,.512,.146,.102,0xc1bdb4]])
    b.post(...f(),lo,hi,r,c,16,t,M.blueGranite)
}

function streetFinishes(ctx){
  const {site,b}=ctx,gate=site.southGate
  gate.crossings=crossings
  for(const [a,d] of [[-94.17,branch-span/2],[branch+span/2,85.68]])sidewalk(ctx,a,d,farEdge+.076,farEdge+8.864,true)
  sidewalk(ctx,-96.1,-34.66,-21.842,-13.076)
  sidewalk(ctx,46.014,88.65,-21.842,-13.076)
  for(let t of crossings){
    for(let k=-18;k<=18;k++){
      const v=k*.965+center
      const line=(a,z)=>pos(t+a,v+z,-.008)
      b.quad(line(-2.41,.217),line(2.41,.217),line(2.41,-.217),line(-2.41,-.217),roadPaint,M.stripe)
    }
    const s=Math.sign(t),f=w(t+s*3.965,center-9.14*s)
    b.floor(f.x,-.009,f.z,.313,17.928,roadPaint,f.a,M.stripe)
  }
  for(let i=-10;i<=10;i++){
    const g=w(branch+i*1.017,farEdge+3.287)
    b.floor(g.x,-.016,g.z,.468,4.838,roadPaint,g.a,M.stripe)
  }
  // The short diagonal markings just beyond the stone spheres form the
  // yellow cabs' stopping bay. Leave both ends of the walk clear.
  for(let i=0;i<23;i++){
    const g=w(-10.173+i*1.073,-12.117)
    b.floor(g.x,-.008,g.z,1.886,.119,roadPaint,g.a+.958,M.stripe)
  }
  for(let t=-85.244;t<76;t+=1.812){
    if(crossings.some(c=>Math.abs(t-c)<2.634)||Math.abs(t-branch)<span*.5+.635||Math.abs(t-8.092)<.694)continue
    const f=w(t,farEdge+.558)
    place(ctx,'wenyuan:post',f,curb,bollard,131)
    gate.fixtures.push(site.pole(...f(),.155,'bollard',curb+.515))
  }
  for(let [a,d] of [[-82.12,-71.859],[-66.923,-47.087],[48.082,58.22],[63.297,74.385]])rail(ctx,a,d,-13.54,curb)
  for(let [a,d] of [[-78.511,-57.725],[-51.6,-35.61],[39.32,54.533],[59.13,73.21]])rail(ctx,a,d,farEdge+6.097,curb)
  for(let i=0;i<22;i++){
    const t=-17.828+i*2.087,f=w(t,-13.964)
    if(Math.abs(Math.abs(f.x)-gate.pass)<1.028||crossings.some(q=>Math.abs(q-t)<.938))continue
    stone(ctx,...f(),site.floor(...f()))
  }
}

function flowerBox(b,f){
  const red=0xb77354,rim=0x7b503a,trim=0xd39969
  b.cub(f,0,.47,0,.904,.752,.904,0x5d4033,M.wood)
  b.cub(f,0,.841,0,.929,.043,.929,0x50362c,M.gravel)
  for(let s of [-1,1])for(let d of [-1,1]){
    const x=.424*s,z=.424*d
    b.cub(f,x,.061,z,.083,.163,.083,0x4d4841,M.metal)
    b.cub(f,x,.024,z,.104,.056,.104,0x35383a,M.metal)
    b.cub(f,.463*s,.475,.463*d,.048,.778,.048,rim,M.wood)
  }
  for(let j=0;j<4;j++){
    const g=f.sub(0,0,j*Math.PI*.5)
    for(let k=-4;k<=4;k++)b.cub(g,k*.097,.467,.459,.093,.676,.052,k%3?red:0xba7957,M.wood)
    b.cub(g,0,.129,.463,.966,.063,.083,0x855038,M.wood)
    b.cub(g,0,.778,.468,.974,.143,.064,rim,M.wood)
    b.cub(g,0,.775,.491,.991,.079,.037,red,M.wood)
    b.cub(g,0,.866,.477,1.036,.047,.085,0x935236,M.wood)
    b.cub(g,0,.892,.476,1.022,.011,.077,trim,M.wood)
    for(let u of [-1,1]){
      const x=.424*u
      b.cub(g,x,.415,.487,.034,.513,.017,trim,M.metal)
      for(let h of [.185,.643,.767]){
        const at=y=>point(g,x,h,y)
        b.rod(at(.493),at(.515),.011,0xd0b288,7,.009,M.metal)
      }
      b.cub(g,u*.447,.78,.51,.093,.092,.014,0x806048,M.metal)
    }
  }
}
function flowerHeads(b,f){
  const r=rng(9881)
  for(let i=0;i<68;i++){
    const x=r(-.421,.421),z=r(-.436,.436),h=r(.98,1.069)-.121*(x*x+z*z)
    const a=r(0,TAU),t=r(.015,.036)
    b.rod([x,.849,z],[x,h,z],.006,0x5e722c,4)
    for(let k=0;k<5;k++){
      const v=k*TAU/5+a,c=Math.cos(v),s=Math.sin(v)
      b.tri([x-t*.46*s,h+.002,z+t*.46*c],[x+t*.46*s,h+.002,z-t*.46*c],[x+t*c,h+t*.67,z+t*s],i%3?0xffd23f:0xf19630,M.paint)
    }
  }
}
function planters(ctx){
  const {site,b}=ctx,gate=site.southGate
  gate.planters=[]
  for(let i=0;i<6;i++){
    const g=w(-9.286+4.706*i,-16.814),y=site.floor(...g())
    place(ctx,'wenyuan:box',g,y,flowerBox,153)
    place(ctx,'wenyuan:flowers',g,y,flowerHeads,51,1,1,1,false)
    topiary(ctx,g,y+.796,.934,.943,.189,'golden')
    const box=site.block(...g(),1.021,1.023,g.a,'planter',y+1.034)
    gate.planters.push(box)
    gate.fixtures.push(box)
  }
  // The west bed ends several metres farther down the axis than its
  // counterpart. The inscription stands at that oblique street corner.
  const f=frame(-20.841,109.086)
  b.cub(f,0,.082,0,3.061,.395,14.787,granite,M.blueGranite)
  b.cub(f,0,.278,0,3.068,.032,14.813,0x8ca14e,M.grass)
  site.platform(...f(),3.061,14.787,0,.294)
  for(let s of [-1,1])for(let j=-7;j<=7;j++){
    b.cub(f,s*1.517,.261,j*.986,.167,.144,.978,0x989b9b,M.blueGranite)
  }
  for(let j=-3;j<=2;j++){
    const g=f.sub(0,j*1.943-.218)
    topiary(ctx,g,.227,2.092,2.226,1.141,'laurel',true)
    gate.hedges.push(site.block(...g(),1.837,1.804,0,'hedge',1.371))
  }
  const q=frame(-20.65,117.382,.139)
  b.cub(q,0,.084,0,3.077,.447,2.41,0x84837e,M.blueGranite)
  b.cub(q,0,.312,0,3.107,.064,2.463,0x9e9ca0,M.granite)
  rock(ctx,q.sub(.078,.106,-.036),2.898,3.053,1.635,'鼎新',true,0xe7bd85)
  gate.inscription=site.block(...q(),3.107,2.46,q.a,'monument',.332)
}

function planting(ctx){
  const {site,b}=ctx,gate=site.southGate,r=rng(8311692)
  const tree=(t,v,size,kind='camphor')=>{
    const f=w(t,v)
    if(site.roadAt(...f(),.7)||site.blocked(...f(),1.143)||site.outerRoadAt(...f(),.74))return
    gate.trees.push([...f(),size,kind])
  }
  for(let [a,d] of [[-92.8,-36.1],[47.889,86.67]]){
    for(let t=a,i=0;t<d;t+=6.76,i++)tree(t,-20.64,r(1.166,1.547),i%4===3?'plane':'camphor')
    for(let t=a;t<d;t+=9.77)tree(t,-26.4,r(1.345,1.517))
  }
  for(let t=-89.78;t<90;t+=8.272){
    if(t<6.42&&t>-26.7)continue
    if(crossings.every(c=>Math.abs(t-c)>3.211))
      tree(t,farEdge+5.139,r(1.056,1.517),t<9.113?'camphor':'plane')
    tree(t+1.948,farEdge+11.712,r(1.364,1.622))
  }
  for(let [a,d] of [[-82.328,-73.528],[-69.823,-52.316],[-49.477,-39.933],[48.731,59.611],[64.329,73.518]]){
    const n=Math.floor((d-a)/.936)
    for(let i=0;i<n;i++){
      if(i===3&&n>12)continue
      const g=w(a+.494+i*.936,-17.232+r(-.173,.173)).sub(0,0,r(-.261,.178))
      const parked=electricBike(ctx,g,curb,[2,0,1,3,1,0,3,0][i%8],r(.923,1.003))
      gate.fixtures.push(parked)
    }
    for(let t=a;t<d;t+=2.047){
      const g=w(t,-23.417)
      if(site.roadAt(...g(),1.43)||site.blocked(...g(),.88))continue
      topiary(ctx,g,-.101,2.336,1.927,1.304,'laurel',true)
      gate.hedges.push(site.block(...g(),1.819,1.517,g.a,'hedge',1.159))
    }
    const f=w((a+d)/2,-17.212)
    for(let s of [-1,1])b.cub(f,0,curb+.004,s*1.149,d-a+.464,.008,.079,roadPaint,M.stripe)
  }
}

function streetTraffic(ctx){
  const {site}=ctx,gate=site.southGate
  const pose=(t,v,angle)=>w(t,v).sub(0,0,Math.sign(v)*Math.PI/2+angle)
  gate.cabs=[]
  for(let [t,v,id,a=0] of [[-4.416,-11.427,'taxi',-.01],[3.313,-11.328,'taxi',.012],
    [38.041,-6.84,1],[44.981,-6.64,5],[53.12,-6.846,'electric'],[58.886,-2.142,2],
    [-57.653,7.651,'crossover'],[-37.178,7.587,2],[-43.281,7.647,1],[-62.17,-10.571,3],
    [65.538,20.962,'reverse'],[72.513,-10.768,0]]){
    const g=pose(t,v,a)
    const car=parkedCar(ctx,g,asphalt,id)
    gate.cars.push(car)
    if(id==='taxi')gate.cabs.push(car)
  }
  gate.bus=coach(ctx,pose(28.923,-6.75,0),asphalt,true)
  gate.cars.push(gate.bus)
}

export function wenyuanStreet(ctx){
  const gate=ctx.site.southGate
  gate.trees=[]
  streetFinishes(ctx)
  planters(ctx)
  streetTraffic(ctx)
  gateSignals(ctx)
  planting(ctx)
}
