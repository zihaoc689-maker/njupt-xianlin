import {Vector3} from 'three'
import {frame,pt,TAU,clamp,lerp,rng,dist,middle} from './math.js'
import {M} from './mesh.js'
import {postPillar} from './memorial-stone.js'
import {squareApron,squareFloor} from './square-apron.js'
import {rock} from './stone.js'
import {inscription} from './memorial-back.js'
import {topiary} from './topiary.js'

const marble=0xd6d7d9,pale=0xededec,iron=0x3e3e3c
export const memorialYaw=Math.atan2(75,22)
const p3=(p,y)=>[p[0],y,p[1]]

// Sections of the red bird, from the front and end elevations. A narrow
// cross section twists towards each wingtip. Each ring retains its own
// surface normal, including along the edges of the wings.
function bird(b,f,base){
  function form(rows,n=24){
    const rings=[]
    for(let i=0;i<rows.length-1;i++){
      const a=rows[Math.max(0,i-1)],q=rows[i],d=rows[i+1],e=rows[Math.min(i+2,rows.length-1)]
      for(let k=0;k<(i===rows.length-2?6:5);k++){
        const t=k/5
        const [x,y,z,w,depth,u]=q.map((s,j)=>s+t*.5*(d[j]-a[j]+t*(2*a[j]-5*s+4*d[j]-e[j]+t*(3*s-3*d[j]+e[j]-a[j]))))
        const ring=[]
        for(let j=0;j<n;j++){
          const phase=j*TAU/n,c=Math.sin(phase),l=Math.cos(phase)
          const loc=f(x+w*c, z+depth*l+u*c)
          ring.push({v:new Vector3(loc[0],base+y,loc[1])})
        }
        rings.push(ring)
      }
    }
    const last=rings.length-1
    for(const [i,r] of rings.entries())for(let j=0;j<n;j++){
      const dh=r[(j+1)%n].v.clone().sub(r[(j+n-1)%n].v)
      const dv=rings[Math.min(last,i+1)][j].v.clone().sub(rings[Math.max(0,i-1)][j].v)
      r[j].n=dh.cross(dv).normalize()
    }
    for(let i=1;i<=last;i++)for(let j=0;j<n;j++){
      const k=(j+1)%n,sides=[rings[i-1][j],rings[i-1][k],rings[i][k],rings[i][j]]
      b.quad(...sides.map(p=>p.v.toArray()),0xd80a20,M.paint,undefined,1,sides.map(p=>p.n))
    }
  }
  b.post(...f(),base-.026,base+.076,.742,marble,36,.736,M.marble)
  form([[0,.051,0,.41,.318,0],[0,.238,0,1.029,.532,0],[.08,.615,0,1.443,.617,0],[.089,1.03,0,1.372,.512,0],[.108,1.289,0,1.159,.321,0],[.2,1.435,0,.681,.116,0],[.26,1.469,0,.06,.023,0]])
  form([[-.663,.352,0,.552,.37,0],[-.955,.776,0,.469,.408,0],[-1.067,1.151,0,.388,.331,0],[-1.162,1.472,0,.329,.29,0],[-1.234,1.678,0,.281,.19,0],[-1.33,1.759,0,.109,.085,0],[-1.421,1.764,0,.02,.007,0]])
  form([[-1.455,1.443,0,.04,.024,0],[-1.543,1.569,0,.17,.123,0],[-1.545,1.681,0,.257,.063,0],[-1.335,1.755,0,.033,.007,0]],14)
  for(const s of [-1,1]){
    const flame=s>0
    form([[.13,.407,.254*s,.998,.266,.072*s],[.412,1.052,.388*s,.972,.304,.15*s],[.693,1.79,.648*s,.814,.221,.199*s],[flame?.681:1.375,2.964,.924*s,.798,.164,.25*s],
      [flame?1.064:2.126,3.906,1.216*s,.718,.143,.18*s],
      [flame?1.635:2.793,flame?4.657:4.47,1.384*s,.52,.103,.13*s],
      [flame?1.957:3.418,flame?5.344:4.923,1.56*s,.193,.061,.094*s],
      [flame?1.922:3.831,flame?5.978:5.342,1.84*s,.018,.009,.003*s]])
    form([[.914,.11,.093*s,.259,.184,0],[1.334,.73,.25*s,.548,.205,.064*s],[1.766,1.528,.403*s,.388,.128,.141*s],[2.342,2.188,.622*s,.304,.106,.171*s],[2.726,2.742,.736*s,.211,.085,.138*s],[2.958,3.081,.777*s,.136,.074,.089*s],[3.015,3.443,.911*s,.027,.018,.007*s]],16)
  }
}

const radius=27.733,inner=10.697,count=26
const rise=4.216/(count-2),run=(radius-inner-2.84-2*1.071)/(count-2)
const top=squareFloor+4.216,segments=96,mid=segments/2
const bands=[]
for(let i=0,r=inner,y=squareFloor;i<=count;i++){
  const landing=i===7||i===17||i===count
  const h=landing?y:y+rise,finish=i===count?radius:r+(landing?1.071:run)
  bands.push({r,y,h,finish,landing})
  r=finish;y=h
}

// In the winter panorama the green slopes are continuous. The three
// narrow stairways and the two concentric flagstone paths interrupt them.
function terraces(ctx,f){
  const {site,b}=ctx,turf=rng(24703)
  const span=r=>Math.asin(.834/r)
  const outside=r=>Math.acos(1.853/r)
  const angle=(i,r)=>{
    const k=i-mid,t=Math.abs(k)
    if(t===0)return 0
    const a=t<1?t*span(r):t>mid-1?lerp(outside(r),Math.PI/2,t-mid+1):lerp(span(r),outside(r),(t-1)/(mid-2))
    return Math.sign(k)*a
  }
  const arc=(i,r)=>{
    const a=angle(i,r)
    return f(-Math.sin(a)*r,-Math.cos(a)*r)
  }
  site.platform(...f(0,-radius*.5),2*radius,radius,f.a,top,squareFloor,count,(x,z)=>{
    const [u,v]=f.local(x,z),r=Math.hypot(u,v)
    if(r>radius||v>0)return -1
    if(r<=inner)return squareFloor
    const walk=Math.abs(u)<=.834||v>=-1.853
    const band=bands.find(b=>r<=b.finish)||bands.at(-1)
    if(band.landing)return band.h
    if(walk)return band.h
    return lerp(band.y,band.h,(r-band.r)/(band.finish-band.r))
  })
  for(let i=0;i<segments;i++){
    const stairs=i===mid||i===mid-1||i===0||i===segments-1
    b.tri(p3(f(),squareFloor),p3(arc(i,inner),squareFloor),p3(arc(i+1,inner),squareFloor),marble,M.plazaStone)
    for(const [j,{r,y,h,finish,landing}] of bands.entries()){
      const stone=stairs||landing
      const a=arc(i,r),q=arc(i+1,r),c=arc(i+1,finish),d=arc(i,finish)
      const width=dist(a,q),len=finish-r
      const uv=[0,0,0,len,width,len,width,0]
      b.quad(p3(a,stone?h:y),p3(d,h),p3(c,h),p3(q,stone?h:y),stone?0xbdbebe:j%5?0x4c805b:0x4b815f,stone?M.plazaStone:M.terraceGrass,uv)
      if(stairs&&!landing){
        b.quad(p3(q,y),p3(a,y),p3(a,h),p3(q,h),0x9da1a0,M.granite)
        if(i===0||i===mid)b.tri(p3(q,y),p3(c,h),p3(q,h),0xa1a3a2,M.marble)
        else b.tri(p3(a,y),p3(d,h),p3(a,h),0xa1a3a2,M.marble)
        b.beam(a,q,h-.017,.042,.048,pale,M.granite)
      }
      if(landing){
        b.beam(a,q,h-.012,.042,.036,r<24?marble:pale,M.granite)
        if(j!==count)b.beam(c,d,h-.012,.042,.036,marble,M.granite)
      }
      if(!stone&&j%3===1){
        const edge=middle(a,q)
        b.cub(edge,0,y+.003,.01,width+.004,.018,.092,0x287868,M.paint)
        b.near(26,()=>b.post(...edge(0,.013),y+.012,y+.021,.011,0x213b35,6))
      }
      if(!stone&&turf()<.66)b.near(36,()=>{
        for(let k=0;k<2;k++){
          const t=turf(.1,.9),s=turf(.081,.927),w=turf(.014,.035)
          const leaf=(x,z)=>{
            const r1=r+len*(t+z),loc=arc(i+s+x/width,r1)
            return p3(loc,lerp(y,h,t+z)+.008)
          }
          b.quad(leaf(-w,.017),leaf(.005,-w),leaf(w,-.011),leaf(-.004,w),turf()<.56?0x9d884c:0xb4a97c,M.wood)
        }
      })
    }
    const p=arc(i,radius),q=arc(i+1,radius)
    b.quad(p3(p,-.153),p3(q,-.153),p3(q,top),p3(p,top),0xabaeaa,M.limestone,[0,0,.969,0,.969,top,0,top])
  }
  for(let j of [1,8,16,24]){
    const {y,h,r,finish}=bands[j]
    const g=f.sub(-1.133,-(r+finish)*.5)
    const level=(h+y)/2
    b.cub(g,0,level+.081,0,.198,.253,.201,0x525961,M.metal)
    b.cub(g,0,level+.359,0,.134,.318,.136,0xfff2cf,M.light)
    b.cub(g,0,level+.568,0,.199,.11,.201,0x56616d,M.metal)
    for(let s of [-1,1])for(let k of [-1,1])b.cub(g,.087*s,level+.361,.086*k,.022,.339,.022,iron,M.metal)
    site.pole(...g(),.109,'light',level+.635)
    site.lights.push({x:g.x,z:g.z,y:level+.413,r:3.3})
  }
  trellis(ctx,arc)
  for(const s of [-1,1])retainingWall(ctx,f,s)
}

function trellis(ctx,arc){
  const {b,site,seats}=ctx
  const rand=rng(145810),wood=0x4d4343
  const post=(i,r,shaft)=>{
    const point=arc(i,r),h=middle(point,arc(i,r-1))
    const foot=h.sub(-.5,0)
    b.cub(foot,0,top+1.362,0,shaft,2.713,shaft,wood,M.trellis)
    b.cub(foot,0,top+.042,0,.298,.082,.29,0x9fa09c,M.granite)
    b.cub(foot,0,top+2.607,0,shaft+.036,.082,shaft+.05,0x70675e,M.metal)
    site.block(...point,shaft,shaft,foot.a,'column',top+2.763,top-.016)
  }
  for(let i=0;i<segments;i+=3){
    const p=arc(i,radius-.161),q=arc(i+3,radius-.161)
    const a=arc(i,radius-2.251),d=arc(i+3,radius-2.251)
    const g=middle(p,q),width=dist(p,q)
    b.beam(p,q,top+2.729,.162,.194,wood,M.trellis)
    b.beam(a,d,top+2.758,.18,.189,wood,M.trellis)
    site.block(...g(),width+.016,.119,g.a,'rail',top+2.85)
    b.beam(p,a,top+2.697,.177,.187,wood,M.trellis)
    post(i,radius-.161,.186);post(i,radius-2.251,.176)
    if(i===segments-3){
      post(i+3,radius-.161,.186);post(i+3,radius-2.251,.176)
      b.beam(q,d,top+2.697,.177,.187,wood,M.trellis)
    }
    // Benches face down the terraces. Leave a clear lane behind the
    // inner benches except at the three entrances from the stairs.
    const bench=(v,w)=>{
      const k=g.sub(0,v,Math.PI)
      b.cub(k,0,top+.19,0,w,.38,.398,0xb3b5b5,M.granite)
      b.cub(k,0,top+.371,0,w+.008,.04,.432,0x797d7f,M.granite)
      b.cub(k,0,top+.422,0,w+.069,.09,.476,0xd0d1cf,M.marble)
      b.cub(k,0,top+.47,0,w+.051,.014,.452,0xdfdede,M.granite)
      b.cub(k,0,top+.189,.2,.008,.374,.006,0x818586,M.metal)
      site.block(...k(),w+.07,.461,k.a,'prop',top+.473,top-.014)
      const [x,z]=k(0,.044)
      seats.push({x,z,y:top+.016,a:k.a,memorial:true})
    }
    bench(-.235,width-.771)
    if(i>=3&&i<segments-3&&Math.abs(i+1.5-mid)>2)bench(-2.171,width-.638)
    b.near(128,()=>{
      for(let k=0;k<9;k++){
        const j=i+k*3/9
        b.beam(arc(j,radius+.063),arc(j,radius-2.483),top+2.855,.044,.065,wood,M.wood)
      }
      for(let k=1;k<7;k++){
        const r=radius-.154-k*.32
        b.beam(arc(i,r),arc(i+3,r),top+2.897,.037,.046,wood,M.wood)
      }
      b.rod(p3(p,top+.978),p3(q,top+2.615),.023,0xddd7c4,5,.023,M.metal)
      b.rod(p3(q,top+.978),p3(p,top+2.615),.023,0xddd7c4,5,.023,M.metal)
      b.beam(arc(i+.69,radius-.367),arc(i+1.91,radius-.367),top+2.598,.107,.034,0xffedd3,M.light)
    })
    b.near(71,()=>{
      for(let j=0;j<3;j++){
        const c=j*TAU/3
        const vine=(t,delta=0)=>{
          const s=Math.max(0,t-.69),w=rand(.12,.204)
          return p3(g(-width/2+w*Math.sin(c+12*t)+s*5.349, w*Math.cos(c+9*t)+.18-s*(1+j*1.899)+delta),top+Math.min(2.952,3.78*t)+rand(-.046,.073))
        }
        let prev=vine(0)
        for(let k=1;k<=13;k++){
          const w=lerp(.034,.009,k/13),t=k/13,next=vine(t)
          b.rod(prev,next,w,0x544436,5,w*.89,M.vine)
          if(k>7&&rand()<.67){
            const twig=vine(t-.123,rand(-.922,.233))
            b.rod(next,twig,.009,0x736047,4,.003,M.bark)
          }
          prev=next
        }
      }
    })
  }
}

function retainingWall(ctx,f,s){
  const {b,site}=ctx,from=inner-.44,to=radius+.19
  const profile=x=>squareFloor+.83+(top-squareFloor)*clamp((x-from-1.72)/(to-from-2.848))
  const p=(u,y,v)=>p3(f(s*u,v),y)
  const knots=[from,from+1.72]
  for(let i=1;i<=13;i++)knots.push(lerp(from+1.72,to-1.128,i/13))
  knots.push(to)
  // Smoothly sloping pale retaining walls rather than a saw-tooth outline.
  for(let i=1;i<knots.length;i++){
    const x=knots[i-1],z=knots[i],y=profile(x),h=profile(z)
    for(const v of [.226,-.296]){
      b.quad(p(x,-.16,v),p(z,-.16,v),p(z,h,v),p(x,y,v),marble,M.marble)
      b.quad(p(x,y-.17,v*1.167),p(z,h-.17,v*1.167),p(z,h,v*1.167),p(x,y,v*1.167),pale,M.marble)
    }
    b.quad(p(x,y,.276),p(z,h,.276),p(z,h,-.346),p(x,y,-.346),pale,M.marble)
    b.quad(p(x,-.162,.228),p(x,-.162,-.299),p(x,y,-.299),p(x,y,.228),marble,M.marble)
    b.quad(p(z,-.162,.225),p(z,-.162,-.299),p(z,h,-.299),p(z,h,.225),marble,M.marble)
    b.cub(f,s*x,(y-.051)/2,.229,.016,y+.047,.021,0xadb0af,M.granite)
    if(i===1)continue
    for(let v of [.081,.889])b.rod(p(x,y+v,-.032),p(z,h+v,-.032),v<.45?.027:.041,iron,8,undefined,M.metal)
    const n=Math.ceil((z-x)/.192)
    for(let j=0;j<n;j++){
      const u=lerp(x,z,j/n)
      b.cub(f,u*s,profile(u)+.453,-.032,j===0?.061:.027,.886,.042,iron,M.metal)
    }
  }
  site.block(...f(s*(from+to)*.5,-.04),to-from,.568,f.a,'wall',top+1.718)
}


function scroll(ctx,f){
  const {site,b}=ctx,base=squareFloor
  // Two splayed leaves on a common plinth. The top and the horizontal
  // incisions follow the camber of each page, including at the spine.
  const col=0xc1aa9f,lite=0xddc6b5,shadow=0x947f75
  b.cub(f,0,base+.094,-.267,14.463,.236,2.021,0x938379,M.granite)
  b.cub(f,0,base+.205,-.267,14.387,.12,1.909,0xb59c91,M.limestone)
  for(let s of [-1,1]){
    const q=(u,v,offset=0)=>p3(f(s*u*6.71+.881*v-.37,offset<0?-.981-.11*v:.433-u*.651-.306*v+.169*Math.sin(u*Math.PI)+offset),
      base+.263+v*(offset<0?2.947:2.698+.272*Math.sin(Math.PI*u)))
    for(let i=0;i<34;i++){
      const a=i/34,d=(i+1)/34
      b.quad(q(a,0),q(d,0),q(d,1),q(a,1),col,M.marble)
      b.quad(q(a,0,-.444),q(a,1,-.444),q(d,1,-.444),q(d,0,-.444),0xbda390,M.granite)
      b.quad(q(a,1),q(d,1),q(d,1,-.444),q(a,1,-.444),lite,M.marble)
      for(const v of [.033,.91,.967]){
        b.quad(q(a,v,.003),q(d,v,.003),q(d,v+.018,.003),q(a,v+.018,.003),lite,M.granite)
      }
      for(let j=1;j<=6;j++){
        const h=.073+j*.113
        b.quad(q(a,h,.006),q(d,h,.006),q(d,h+.023,.006),q(a,h+.023,.006),0xaa968c,M.granite)
      }
      if(i===33)b.quad(q(1,0),q(1,0,-.444),q(1,1,-.444),q(1,1),shadow,M.granite)
    }
    b.near(64,()=>{
      for(let j=0;j<11;j++){
        const p=(x,h,t=.063)=>q(.058+j*.082+x*.09,.096+h*.69,t)
        const h=.53+.281*Math.cos(j*.94+s)
        b.quad(p(.01,0),p(.78,0),p(.78,h),p(.01,h),j%2?0xb29a8a:0xb8a294,M.marble)
        b.tri(p(-.049,h,.066),p(.83,h,.066),p(.394,h+.099,.066),lite,M.marble)
        b.rod(p(-.029,h+.018),p(.819,h+.018),.019,shadow,6)
        for(let k=0;k<3;k++){
          const x=.151+k*.21
          b.rod(p(x,h*.321,.078),p(x,h*.774,.078),.021,shadow,6)
        }
      }
    })
  }
  inscription(ctx,f,base)
  site.block(...f(0,-.264),14.39,1.989,f.a,'prop',base+3.23)
}

function island(ctx){
  const {b,site}=ctx,f=frame(...pt(1468,1522),memorialYaw)
  const star=Array.from({length:10},(_,i)=>[Math.sin(i*Math.PI/5)*(i%2?3.68:9.44),-Math.cos(i*Math.PI/5)*(i%2?3.68:9.44)])
  // From the air this is a five-point star. At saddle height in the film
  // it reads as low clipped purple hedging with a chamfered top edge.
  for(let i=0;i<10;i++){
    const [u,v]=star[i],[x,z]=star[(i+1)%10],n=9
    const p=(t,r)=>f(lerp(u,x,t)*r,lerp(v,z,t)*r)
    b.beam(p(0,1.021),p(1,1.021),.357,.112,.127,0xa99784,M.granite)
    for(let j=0;j<n;j++){
      const d=j/n,e=(j+1)/n
      const rows=[[1.019,.355],[1.012,.793],[.973,.926],[.898,.979]]
      for(let k=1;k<rows.length;k++){
        const [r,y]=rows[k-1],[w,h]=rows[k]
        b.quad(p3(p(d,r),y),p3(p(e,r),y),p3(p(e,w),h),p3(p(d,w),h),k===1?0x482633:0x603341,M.hedge)
      }
      b.tri(p3(f(),.987),p3(p(d,.898),.979),p3(p(e,.898),.979),0x643943,M.hedge)
      const g=frame(...p((d+e)/2,.951),i*TAU/10)
      topiary(ctx,g,.472,.934,.761,.565,'plum',true)
    }
  }
  site.southRide.islandCentre=f
}

export function memorial(ctx){
  const {b,site}=ctx,f=frame(...pt(1393,1500),memorialYaw)
  site.southRide.memorial=f
  squareApron(ctx,f)
  island(ctx)
  terraces(ctx,f.sub(0,-8.05))
  scroll(ctx,f.sub(0,-7.895))
  const base=postPillar(ctx,f,squareFloor)
  bird(b,f,base)
  const plaque=f.sub(-19.181,26.858,-.512)
  rock(ctx,plaque,5.851,2.069,1.956,'战邮广场',false,0xaca49c)
  for(let s of [-1,1]){
    // Foliage stays behind the silhouette of the outer parapets.
    for(let i=0;i<10;i++){
      const a=(.117+i*.133)*s,p=f(33.49*Math.sin(a),-8.982-33.82*Math.cos(a))
      if(site.clear(...p,1.15))ctx.trees.push([...p,1.27+i%3*.11,i%2?'cedar':'camphor'])
    }
  }
  for(const [u,v,height] of [[8.478,-42.185,1.663],[14.867,-39.641,1.571],
    [22.024,-36.493,1.628],[28.653,-29.542,1.697],[32.027,-21.811,1.676],
    [39.304,-28.427,1.521],[37.484,-20.001,1.448],[17.675,-45.284,1.485]]){
    if(site.roadAt(...f(u,v),1.159))continue
    ctx.trees.push([...f(u,v),height,'camphor'])
  }
  ctx.lots.push(f.sub(-33.43,-8.582))
}

