import {TAU} from './math.js'
import {M} from './mesh.js'
import {point} from './route-facade.js'
import {place} from './details.js'

const white=0xf0f0e9,silver=0xcbcece,frame=0xbfcfca,steel=0x65737b

function practiceGoal(ctx,g,w,h,d){
  const {site,b}=ctx,y=.078,r=w<2?.021:.038
  const p=(u,t,v=0)=>point(g,u,t+y,v)
  const pipe=(a,q,width=r)=>b.rod(a,q,width,white,10,width,M.paint)
  for(let s of [-1,1]){
    const x=w*.5*s
    pipe(p(x,0),p(x,h))
    pipe(p(x,r),p(x,r,d))
    pipe(p(x,h),p(x,h,.37*d),r*.74)
    pipe(p(x,h,.37*d),p(x,r,d),r*.81)
    b.quad(p(x,r),p(x,r,d),p(x,h,.37*d),p(x,h),white,M.wire,[0,0,12,0,5.4,18,0,18])
    site.block(...g(x,d*.5),r*2,d,g.a,'rail',h+y)
    if(w>2)for(let v of [.124,d-.12]){
      b.rod(p(x-.025,.061,v),p(x+.025,.061,v),.057,0x484e4e,10,.057,M.matte)
      b.rod(p(x-.031,.061,v),p(x+.032,.061,v),.03,silver,8,.03,M.metal)
    }
  }
  pipe(p(-w/2,h),p(w/2,h))
  pipe(p(-w/2,r,d),p(w/2,r,d),r*.943)
  pipe(p(-w/2,h,.37*d),p(w/2,h,.37*d),r*.724)
  for(let i=0;i<8;i++)for(let k=0;k<5;k++){
    const q=(i,j)=>{
      const u=i/8-.5,v=j/5
      return p(u*w,r+(h-r)*v,d*(1-.63*v)+.089*(1-4*u*u)*Math.sin(v*Math.PI))
    }
    b.quad(q(i,k),q(i+1,k),q(i+1,k+1),q(i,k+1),white,M.wire,[i*4,k*4,i*4+4,k*4,i*4+4,k*4+4,i*4,k*4+4])
  }
  site.block(...g(0,d),w,r*2,g.a,'rail',h+y)
  site.southRide.goals.push(g)
}

function crownLights(b,f){
  b.post(0,0,-.167,.331,.381,0x969a9b,12,.363,M.concrete)
  b.post(0,0,.323,21.667,.191,white,16,.091,M.paint)
  b.post(0,0,20.994,21.361,.297,steel,12,.216,M.metal)
  const ring=(i,h,r)=>point(f,r*Math.sin(i*TAU/16),h,r*Math.cos(i*TAU/16))
  for(let i=0;i<16;i++){
    for(let r of [1.239,1.619])b.rod(ring(i,21.087,r),ring(i+1,21.087,r),.036,silver,6,.036,M.metal)
    const g=f.sub(0,0,i*TAU/16)
    b.cub(g,0,21.123,.944,.078,.093,1.506,silver,M.metal)
    b.cub(g,0,20.997,1.541,.452,.227,.397,steel,M.metal)
    b.cub(g,0,20.929,1.538,.422,.167,.348,silver,M.panel)
    b.cub(g,0,20.829,1.553,.378,.045,.328,0xfff9e4,M.light)
    if(i%2===0)b.rod(ring(i,21.087,1.372),ring(i,21.692,.138),.032,white,6,.031,M.metal)
  }
}
function canopy(b,g){
  const beam=(a,d,t=.042,c=frame)=>b.rod(a,d,t,c,6,t,M.paint)
  const p=(x,y,z)=>point(g,x,y,z)
  for(let s of [-1,1]){
    const x=4.487*s
    b.post(...g(x,.013),-.116,3.426,.069,frame,9,.056,M.paint)
    b.cub(g,x,.058,0,.174,.328,.152,0x5e7379,M.paint)
    b.cub(g,x,3.126,-1.319,.107,.104,3.917,frame,M.paint)
    beam(p(x,3.108,.424),p(x,3.733,-2.517))
    beam(p(x,3.118,-3.182),p(x,3.733,-2.517))
    beam(p(x,2.417,0),p(x,3.118,-1.278))
    beam(p(x,3.684,-2.517),p(x,3.107,-2.517))
    beam(p(x,2.669,0),p(x-s*.892,3.17,0))
  }
  for(let j=0;j<5;j++){
    b.cub(g,0,3.058,-3.097+j*.889,9.691,.071,.046,0x607d77,M.metal)
    if(j===4)break
    const z=-3.121+j*.899
    b.quad(p(-4.926,3.124,z),p(4.926,3.124,z),p(4.926,3.124,z+.895),p(-4.926,3.124,z+.895),0x729c99,M.panel)
  }
  for(const z of [-3.178,.532])b.cub(g,0,3.104,z,9.947,.167,.096,0x73a29b,M.paint)
  for(let x of [-1,1]){
    b.cub(g,x*2.116,2.996,-1.2,1.733,.057,.184,steel,M.metal)
    b.cub(g,x*2.116,2.951,-1.2,1.516,.044,.162,0xffefcd,M.light)
  }
}
function restBay(ctx,f,z){
  const {b,site,seats}=ctx,g=f.sub(48.396,z,-Math.PI/2)
  place(ctx,'pitch:shelter',g,0,canopy,198)
  site.block(...g(0,-1.28),9.916,3.678,g.a,'canopy',3.798,2.931)
  for(let s of [-1,1]){
    site.pole(...g(s*4.487,.013),.079,'column',3.636)
    let q=g.sub(s*2.307,0)
    for(let i=0;i<4;i++){
      b.cub(q,0,.404,(i-1.5)*.11,3.12,.064,.101,0x976d46,M.wood)
      b.cub(q,0,.576+i*.12,-.179,3.12,.099,.047,0xaa7847,M.wood)
    }
    for(let u of [-1,1]){
      b.cub(q,u*1.112,.304,-.129,.074,1.107,.103,steel,M.metal)
      b.cub(q,u*1.112,.322,0,.081,.067,.397,steel,M.metal)
      b.cub(q,u*1.112,-.064,0,.137,.124,.422,0x777b7b,M.concrete)
    }
    site.block(...q(),3.12,.421,q.a,'prop',.985)
    const [x,z]=q(0,.057)
    seats.push({x,z,y:-.017,a:q.a,trackside:true})
  }
  site.lights.push({x:g.x,z:g.z,y:2.948,r:6.64})
}

export function southPitch(ctx,f){
  const {b,site}=ctx,R=site.southRide
  R.pitch=f;R.goals=[]
  const flag=f.sub(48.349,0)
  b.cub(flag,0,.462,0,.371,1.162,.593,0x895a50,M.granite)
  b.cub(flag,0,1.051,0,.414,.109,.622,0xc1b6a4,M.metal)
  b.post(...flag(),1.082,14.486,.098,white,16,.061,M.metal)
  b.ball(flag.x,14.513,flag.z,.094,.105,.094,0xe8db90,10,5,M.gold)
  b.rod(point(flag,.069,1.611,0),point(flag,.063,14.396,0),.008,steel,4)
  site.block(...flag(),.382,.605,flag.a,'light',14.61)
  ctx.flags.push([flag.x,14.307,flag.z,0])
  for(let z of [-48.81,47.591]){
    const g=f.sub(48.271,z)
    place(ctx,'pitch:crown',g,0,crownLights,388)
    site.pole(...g(),.374,'light',21.853)
    site.lights.push({x:g.x,z:g.z,r:49.423})
  }
  for(let z of [-36.8,-26.721,-7.545,9.478,24.59,34.71,60.616,70.715])restBay(ctx,f,z)
  for(let [x,z,a,w,h,d] of [[25.628,5.837,Math.PI,2.938,1.985,1.178],
    [-30.632,34.393,-Math.PI/2,3.118,2.001,1.294],[30.217,40.375,Math.PI/2,3.119,2.012,1.319],
    [-.643,50.843,0,1.395,.783,.587],[32.071,-41.252,Math.PI/2,2.741,1.714,1.237]]){
    practiceGoal(ctx,f.sub(x,z,a),w,h,d)
  }
}
