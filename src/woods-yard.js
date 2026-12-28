import {M} from './mesh.js'
import {place} from './details.js'
import {athletics as f} from './blocks.js'
import {solid} from './architecture.js'
import {curtain,point} from './route-facade.js'
import {rng,TAU} from './math.js'
import {electricBike} from './electric-bike.js'

const ivory=0xddddda,rib=0xb6babc,edge=0x9da3a7,steel=0x646b70
const quarter=Math.PI/2

function hut(b,g){
  const w=5.785,d=2.717
  b.cub(g,0,1.339,0,w,2.693,d,0xbfc3c2,M.panel)
  for(let s of [-1,1]){
    const a=g.sub(0,s*d/2,s<0?Math.PI:0)
    const end=g.sub(s*w/2,0,s*quarter)
    for(let i=-9;i<=9;i++)b.cub(a,.29*i,1.375,.029,.103,2.534,.084,s<0?rib:ivory,M.metal)
    for(let i=-3;i<=3;i++)b.cub(end,.359*i,1.375,.017,.101,2.512,.095,edge,M.metal)
    for(let t of [-1,1]){
      b.cub(a,t*2.829,1.373,0,.15,2.733,.203,edge,M.metal)
      b.cub(a,0,1.378+1.321*t,.06,w,.115,.122,s>0?ivory:rib,M.metal)
      b.cub(end,0,1.382+1.319*t,.062,d+.183,.145,.123,edge,M.metal)
    }
  }
  const q=g.sub(0,d/2+.085),x=.815
  b.cub(q,x,1.605,.031,1.679,1.391,.11,ivory,M.metal)
  curtain(b,q,x,.997,.089,1.515,1.211,2,[.677],0x747875,edge,.042)
  for(let k=-5;k<=5;k++)b.cub(q,x+.143*k,1.603,.216,.027,1.299,.029,ivory,M.metal)
  for(let h of [.959,1.384,1.813,2.243])b.cub(q,x,h,.201,1.644,.036,.046,ivory,M.metal)
  b.cub(q,-1.24,1.209,.021,1.162,2.273,.101,steel,M.panel)
  b.cub(q,-1.24,1.223,.081,1.089,2.186,.053,0xd5d7d4,M.panel)
  b.cub(q,-1.761,2.359,.102,.049,.093,.068,ivory,M.metal)
  for(let k=0;k<3;k++)b.cub(q,-1.792,.361+k*.811,.109,.056,.125,.076,rib,M.metal)
  b.rod([-.841,1.196,1.549],[-.841,1.196,1.64],.037,steel,8)
  b.cub(q,-.809,1.197,.188,.148,.031,.037,rib,M.metal)
  b.cub(q,-1.239,2.378,.028,1.315,.061,.229,edge,M.metal)
  b.cub(g,0,2.708,0,w-.144,.048,d-.14,rib,M.standingSeam)
  for(let s of [-1,1])for(let x of [-2.653,2.653])b.cub(g,x,-.014,s*1.219,.377,.166,.278,steel,M.metal)
}

function cabins(ctx){
  const {site,b}=ctx,R=site.northeastRide
  // One box set slightly back. The second sits forward and a small gap
  // between them keeps both the court service gate and the walkway usable.
  for(let [x,z] of [[143.813,41.176],[144.779,31.229],[144.813,25.19]]){
    const q=f.sub(x,z,-quarter)
    site.plaza(...q(0,1.029),6.374,5.886,q.a,'slab')
    place(ctx,'sports:hut',q,-.038,hut,235)
    R.stops.push(site.block(...q(),5.878,2.858,q.a,'prop',2.701))
  }
  for(let z of [40.722,31.214,25.183])b.cub(f,142.257,-.033,z,.089,.005,5.879,0xd0b250,M.stripe)
  site.plaza(...f(144.062,33.758),6.128,23.16,f.a,'slab')
}

function booth(ctx){
  const {site,b}=ctx,g=f.sub(143.792,112.103,-1.931)
  b.cub(g,0,.394,0,1.972,1.099,1.738,ivory,M.panel)
  b.cub(g,0,2.157,0,2.312,.099,2.079,edge,M.metal)
  b.cub(g,0,2.056,0,2.007,.114,1.764,0xe6e7de,M.panel)
  b.cub(g,0,1.457,0,1.929,1.116,1.706,0x73808a,M.panel)
  for(let i=0;i<4;i++){
    const q=g.sub(0,0,quarter*i),w=i%2?1.72:1.955,v=i%2?.99:.872
    curtain(b,q,0,1.001,v,w-.131,1.026,2,[],0x819298,ivory,.039)
    b.cub(q,0,.942,v+.021,w+.081,.093,.078,rib,M.metal)
    for(let k of [-1,1])b.cub(q,k*(w/2-.017),1.473,v,.069,1.233,.093,ivory,M.panel)
    b.cub(q,0,.457,v,.032,.888,.031,rib,M.metal)
    b.cub(q,0,.097,v,w,.035,.025,rib,M.metal)
    if(i===2){
      b.cub(q,.466,.976,v+.052,.769,2.026,.058,ivory,M.panel)
      b.face(q,.466,1.541,v+.086,.689,.779,0x677584,M.glass)
    }
  }
  b.cub(g,0,.019,0,2.074,.178,1.851,silver,M.concrete)
  site.northeastRide.stops.push(site.block(...g(),2.047,1.824,g.a,'prop',2.17))
  site.lights.push({x:g.x,z:g.z,r:3.87,y:1.911})
}
const silver=0xafb1ad

function shed(ctx){
  const {site,b}=ctx,g=f.sub(294.539,63.986),front=g.sub(0,5.597)
  const blue=0x778fae,deep=0x365583,dark=0x585857
  solid(ctx,g,11.481,11.189,4.894,0x7c7e79,M.mosaic)
  for(const s of [-1,1]){
    const q=g.sub(0,s*5.594,s<0?Math.PI:0)
    b.tri(point(q,-5.741,4.827,0),point(q,5.741,4.827,0),point(q,0,6.432,0),blue,M.metal)
    b.cub(q,0,4.396,.012,11.511,1.009,.126,blue,M.panel)
    for(let i=-22;i<=22;i++){
      const x=i*.248,h=6.317-Math.abs(x)*.263
      b.cub(q,x,(h+3.917)/2,.086,.061,h-3.917,.052,blue,M.metal)
    }
    const p=(x,v)=>point(g,s*x,6.486-.281*x,v)
    b.quad(p(0,-5.997),p(0,5.997),p(6.074,5.997),p(6.074,-5.997),deep,M.standingSeam,[0,0,0,12,6.13,12,6.13,0])
    b.cub(g,s*5.997,4.729,0,.189,.251,12.112,deep,M.metal)
    const side=g.sub(5.733*s,0,s*quarter)
    for(let k=-3;k<=3;k++){
      const p=side.sub(k*1.541,0)
      b.cub(p,0,2.981,.026,1.439,1.827,.083,steel,M.panel)
      curtain(b,p,0,2.119,.079,1.368,1.684,3,[.971],0x3f5056,steel,.052)
      b.cub(p,.781,2.363,.047,.144,4.721,.189,dark,M.concrete)
    }
    b.cub(front,s*1.094,1.987,.089,2.16,4.046,.135,blue,M.panel)
    for(let j=0;j<5;j++)b.cub(front,s*1.094,.487+.764*j,.165,2.181,.044,.029,0x637b9e,M.metal)
    b.cub(front,s*2.221,2.023,.098,.13,4.218,.179,deep,M.metal)
    b.cub(front,s*.121,1.139,.204,.076,.29,.063,dark,M.metal)
    const bike=front.sub(s*3.487,.811,s*.52)
    site.northeastRide.racks.push(electricBike(ctx,bike,-.047,s===1?3:0,.992))
  }
  b.cub(front,0,4.064,.069,4.636,.093,.268,deep,M.metal)
  b.cub(g,0,6.461,0,.187,.133,12.152,deep,M.metal)
  site.plaza(...front(0,3.282),11.343,7.46,g.a,'slab')
  site.northeastRide.shed=front
}

function stack(b,g,id){
  const r=rng(id*85+813)
  for(let i=0;i<5;i++){
    const q=g.sub(r(-.21,.27),r(-.17,.145),r(-.244,.174))
    const t=i%2?0x918372:0x786553
    for(let j=-1;j<=1;j++){
      const c=j===0&&i%2?0x78857e:t
      b.cub(q,r(-.189,.222),.086+i*.097,j*.421,r(2.39,3.393),.073,.394,c,M.wood)
    }
    b.cub(q,.272,.122+i*.097,.087,2.581,.038,.987,i===4?0x939492:steel,M.metal)
  }
}

function rubble(b,g,id){
  const r=rng(id*813+313)
  const c=id===3?0x3b867a:id===2?0x6688a2:0x806650
  const material=id>=2?M.slopeMesh:M.rock
  const n=16
  const v=(t,d,y)=>[Math.sin(t)*d,y,Math.cos(t)*d]
  const ring=(d,y)=>Array.from({length:n},(_,i)=>v(i*TAU/n,d*r(.808,1.141),y*r(.727,1.14)))
  const rim=ring(1.046,-.143),middle=ring(.729,.391),inner=ring(.342,.739)
  for(let j=0;j<n;j++){
    const k=(j+1)%n
    for(const [a,h] of [[rim,middle],[middle,inner]])b.quad(a[j],a[k],h[k],h[j],c,material)
    b.tri(inner[j],inner[k],[.134,.776,.023],c,material)
  }
  if(id<2)for(let k=0;k<36;k++){
    const x=r(-1.19,1.19),z=r(-.817,.722),t=r(.071,.144)
    b.ball(x,.013,z,t,.137,t*.782,k%3?0x665849:0xa18972,6,3,M.rock)
  }
}

function lot(ctx){
  const {site,b}=ctx,r=rng(27312),R=site.northeastRide
  // Keep low rubble out of all three street ends. The stored sheets,
  // tarpaulins and construction piles sit in the clearing beyond them.
  site.reserve(...f(329.239,76.68),72.179,43.319,f.a).meadow=true
  for(let [x,z,size,id] of [[308,79,2.39,0],[317,75,4.236,1],[331,82,2.196,3],[325,71,3.528,3],[341,75,3.25,0],[314,89,2.318,0],[345,89,2.818,1],[351,76,4.241,3],[322,87,1.785,2],[303,90,1.321,2],[337,63,3.103,0],[276,82,1.394,0]]){
    const q=f.sub(x,z,r(0,TAU))
    place(ctx,'works:pile'+id,q,-.064,(b,g)=>rubble(b,g,id),227,size,size*.582,size*.913)
    R.stops.push(site.pole(...q(),size*.92,'prop',size*.471))
  }
  for(let [x,z,k] of [[309.9,93.55,1],[305.149,83.462,2],[279.426,91.449,1],[315.944,81.847,3],[324.201,93.416,0],[343.711,83.313,0],[303.577,72.608,3],[278.611,85.941,1]]){
    const q=f.sub(x,z,r(-1.135,1.326))
    place(ctx,'works:boards'+k,q,-.116,(b,g)=>stack(b,g,k),157)
    R.stops.push(site.block(...q(),3.381,1.383,q.a,'prop',.472))
  }
  for(let i=0;i<8;i++){
    const q=f.sub(332.131+i*1.126,94.442)
    b.cub(q,0,.413,0,1.069,1.093,1.584,i%2?silver:rib,M.concrete)
    b.cub(q,0,.958,0,.833,.047,1.186,steel,M.gravel)
  }
  R.stops.push(site.block(...f(336.072,94.442),9.008,1.597,f.a,'prop',.973))
  for(let j=0;j<5;j++){
    const g=f.sub(309.074,67.476+j*.852,-.491)
    b.rod(point(g,-3.304,.29,0),point(g,3.304,.29,0),.391,steel,18,.391,M.concrete)
    b.rod(point(g,3.311,.29,0),point(g,3.321,.29,0),.314,0x393939,18,.313,M.matte)
  }
  R.stops.push(site.block(...f(309.074,69.18),7.184,4.509,f.a-.491,'prop',.688))
}

export function woodsYard(ctx){
  cabins(ctx)
  booth(ctx)
  shed(ctx)
  lot(ctx)
}
