import {activities as f} from './blocks.js'
import {M} from './mesh.js'
import {TAU} from './math.js'
import {place} from './details.js'
import {stripe} from './road-marks.js'
import {point,shades} from './route-facade.js'
import {parkedCar} from './vehicles.js'
import {serviceVan} from './service-van.js'
import {topiary,border} from './topiary.js'
import {cameraArm} from './route-signs.js'
import {firePlug} from './ju-verge.js'
import {globePost} from './globe-light.js'
import {slab,kerb,turn} from './court-verge.js'

const iron=0x84878a,red=0xb8362e,white=0xe3e2dc,amber=0xd4b44c
const quarter=Math.PI/2

function mirror(b,g){
  const r=.478,h=2.473
  b.post(0,0,-.226,h,.046,iron,10,.048,M.metal)
  for(let j=0;j<8;j++){
    b.post(0,0,.142+j*.25,.392+j*.25,.053,j%2===0?white:red,10,.053,M.paint)
  }
  for(let k of [-1,1]){
    const y=h+k*.156
    b.cub(g,0,y,.093,.125,.083,.234,iron,M.metal)
    b.post(0,0,y-.035,y+.037,.064,iron,10,.064,M.metal)
  }
  const at=(a,t,z)=>[t*r*Math.cos(a),h+t*r*Math.sin(a),z-t*r*Math.sin(a)*.079]
  const normal=(a,t)=>{
    const x=Math.cos(a)*t*.369,y=Math.sin(a)*t*.369-.086
    return {x,y,z:Math.sqrt(1-x*x-y*y)}
  }
  const surface=(a,t)=>at(a,t,.357-.083*t*t)
  for(let i=0;i<36;i++){
    const a=i*TAU/36,u=(i+1)*TAU/36
    const band=(w,z,v,d,c,m)=>b.quad(at(a,w,z),at(u,w,z),at(u,v,d),at(a,v,d),c,m)
    band(.006,.122,.937,.196,0x97968e,M.metal)
    band(.937,.196,1.033,.231,red,M.paint)
    band(1.033,.231,1.03,.311,red,M.paint)
    band(1.03,.311,.972,.327,0xc44133,M.paint)
    band(.972,.327,.961,.271,0x272621,M.metal)
    if(i>=1&&i<17){
      const lip=t=>at(t,1.047,.327+.137*Math.sin(t))
      b.quad(at(a,1.026,.303),at(u,1.026,.303),lip(u),lip(a),red,M.paint)
    }
    let t=0
    for(let j=1;j<=5;j++){
      const d=.97*j/5
      b.quad(surface(a,t),surface(a,d),surface(u,d),surface(u,t),0xe5e9e7,M.windshield,undefined,1,
        [normal(a,t),normal(a,d),normal(u,d),normal(u,t)])
      t=d
    }
  }
}
function redCone(b,g){
  const orange=0xba2430
  b.cub(g,0,.037,0,.374,.064,.374,0x343537,M.matte)
  b.cub(g,0,.072,0,.347,.041,.346,orange,M.paint)
  const R=h=>.158-.169*h
  for(let [a,z,c] of [[.082,.337,orange],[.337,.457,white],[.457,.559,orange],[.559,.603,white],[.603,.675,orange]])
    b.post(0,0,a,z,R(a),c,12,R(z),M.paint)
  b.post(0,0,.669,.699,.049,orange,12,.061,M.paint)
  b.post(0,0,.697,.701,.041,0x452833,12)
}

function enclosure(ctx){
  const {b,site}=ctx,A=site.activity,g=f.sub(-18.738,45.187,quarter)
  // Low utility shed behind the cream rendered wall. The louvres and the
  // ventilated cap remain visible above it from the garage approach.
  const wall=(q,w)=>{
    b.cub(q,0,1.142,0,w,2.565,.261,0xa29e96,M.wall)
    b.cub(q,0,2.413,0,w+.023,.093,.324,0x858176,M.concrete)
    b.cub(q,0,.191,0,w,.605,.297,0x777262,M.granite)
    for(let u=-w/2+.16;u<w/2;u+=3.311)b.cub(q,u,1.191,.093,.296,2.422,.295,0x99938c,M.wall)
    A.fittings.push(site.block(...q(),w,.401,q.a,'wall',2.472))
  }
  wall(g,10.549)
  for(let s of [-1,1])wall(g.sub(s*5.03,-2.671,quarter),4.814)
  const q=g.sub(0,-4.945)
  b.cub(q,0,1.495,0,8.369,3.319,5.719,0x747979,M.panel)
  b.cub(q,0,3.221,0,8.733,.359,6.002,0x394951,M.metal)
  b.cub(q,0,3.429,0,8.861,.09,6.158,0x889294,M.standingSeam)
  A.fittings.push(site.block(...q(),8.379,5.722,g.a,'wall',3.463))
  for(let sign of [-1,1]){
    const long=q.sub(0,2.907*sign,sign<0?Math.PI:0)
    for(let i=0;i<3;i++){
      const u=(i-1)*2.617
      b.cub(long,u,2.725,0,1.376,.432,.061,0x3a444b)
      shades(b,long,u,2.547,.048,1.321,6,.072,.102,0x959c9e)
    }
    const small=q.sub(4.223*sign,0,sign*quarter)
    for(let u of [-1.421,1.421])b.cub(small,u,2.734,0,.699,.318,.027,0xb6bcbc,M.glass)
    b.cub(small,0,1.036,0,1.735,2.397,.105,0x5b6163,M.metal)
    shades(b,small,0,.342,.094,1.509,13,.049,.053,0x888d8f)
  }
  const corner=f.sub(-18.862,51.926,2.286)
  place(ctx,'corner-mirror',corner,-.117,mirror,153)
  A.fittings.push(site.pole(...corner(),.133,'prop',2.851))
  const pole=f.sub(-18.294,7.127,Math.PI)
  place(ctx,'camera-short',pole,-.114,(b,g)=>cameraArm(b,g,true),158)
  A.fittings.push(site.pole(...pole(),.196,'light',6.083))
  firePlug(ctx,f.sub(-23.635,28.944,quarter))
  for(let j=0;j<3;j++){
    const v=f.sub(-6.962+j*.445,56.129,.288*j)
    place(ctx,'red-traffic-cone',v,.012,redCone,105)
    A.fittings.push(site.block(...v(),.373,.373,f.a+.288*j,'prop',.712))
  }
}

function lane(ctx){
  const {b,site}=ctx,A=site.activity
  slab(ctx,-25.773,-16.935,-44.518,-41.196)
  slab(ctx,-11.724,-5.729,-40.115,-35.886)
  slab(ctx,-11.751,-6.167,24.199,32.17)
  // The two curb radii meet a 4.1 m cross street. Keep a continuous
  // concrete return to the tangencies, including the 11 cm road margins.
  slab(ctx,-16.989,-11.327,30.527,33.84)
  slab(ctx,-18.703,-11.327,33.84,38.165)
  slab(ctx,-17.264,-11.327,38.165,47.122)
  // The transverse repair at the head of the garage is black asphalt.
  stripe(b,f(-16.841,-39.096),f(-11.385,-39.096),.803,0x53535a,.012)
  for(let [a,z] of [[-35.902,-26.818],[-23.743,-.548],[6.006,8.994]])kerb(ctx,-11.59,a,-11.59,z)
  kerb(ctx,-16.984,-13.936,-16.984,32.431)
  turn(ctx,-16.984,33.842,-1,-1,1.426)
  turn(ctx,-17.259,38.163,-1,1,1.449)
  kerb(ctx,-17.259,39.602,-17.259,50.533)
  for(let [u,v] of [[-16.573,-11.648],[-16.553,4.731],[-16.569,18.61],[-16.53,29.732],
    [-12.069,-30.981],[-12.075,7.281],[-16.582,46.111],[-12.074,31.748]]){
    const g=f.sub(u,v,quarter)
    b.floor(g.x,.015,g.z,.794,.352,0x505252,g.a,M.drain)
  }
  for(let [x,z,a=0] of [[-10.38,-34.547],[-17.751,-9.945],[-17.693,14.241],[-17.813,32.662],[-17.775,57.516]]){
    globePost(ctx,f.sub(x,z,a))
  }
  A.parked.push(parkedCar(ctx,f.sub(-9.491,-40.062,-.032),-.047,5))
  for(let z of [-42.981,-37.161])stripe(b,f(-11.57,z),f(-7.111,z),.114,amber,-.031)
  for(let [z,v] of [[-13.315,-11.735],[-8.732,-1.841],[-.449,5.579],[8.579,12.357],
    [16.241,21.636],[23.219,27.35],[29.136,31.662],[41.022,44.297],[46.071,50.17],[53.046,55.764]]){
    const g=f.sub(-19.637,(z+v)/2)
    if(z>40&&z<51){
      A.fittings.push(border(ctx,f(-17.892,z),f(-17.892,v),-.12,.966,.683,'laurel'))
      continue
    }
    const n=Math.max(1,Math.ceil((v-z)/2.649)),step=(v-z)/n
    for(let i=0;i<n;i++){
      const q=g.sub(.19*Math.cos(z+i),(i+.5-n/2)*step,-.192*z+i)
      const w=Math.min(step*1.2+.486,3.425)
      topiary(ctx,q,-.059,w,2.791,1.519+.144*Math.cos(i+z),'redtip',true)
      A.fittings.push(site.pole(...q(),Math.min(1.187,.488*step),'hedge',1.437))
    }
  }
  enclosure(ctx)
}

function loading(ctx){
  const {b,site}=ctx,A=site.activity
  const start=-7.843,pitch=2.726
  for(let i=0;i<7;i++){
    const x=start+pitch*i
    stripe(b,f(x,38.934),f(x,44.521),.086,white,-.033)
    if(i>0&&i<6)stripe(b,f(x-.144,38.94),f(x+.144,38.94),.101,white,-.031)
  }
  for(let z of [38.931,44.482])stripe(b,f(start,z),f(start+6*pitch,z),.091,white,-.033)
  for(let z of [41.167,42.236])stripe(b,f(-6.364,z),f(-3.646,z),.108,white,-.022)
  stripe(b,f(-5.166,39.886),f(-5.166,43.217),.107,white,-.024)
  const van=f.sub(7.024,41.649,Math.PI+.036)
  A.parked.push(serviceVan(ctx,van,-.047,true))
  for(let t of [-6.799,-4.63,-2.465,-.294]){
    const [x,z]=f(t,46.801)
    b.floor(x,-.037,z,.637,.637,0x6c6861,f.a,M.hatch,[0,0,1,0,1,1,0,1])
  }
  for(let x of [16.362,64.991]){
    const box=f.sub(x,53.074,-quarter)
    for(let s of [-1,1]){
      stripe(b,box(s*1.624,-1.45),box(s*1.624,1.45),.103,amber,.013)
      stripe(b,box(-1.624,s*1.45),box(1.624,s*1.45),.103,amber,.013)
    }
    for(let [i,title] of ['消防车道','禁止占用'].entries()){
      const a=box.sub(0,i*.887-.443)
      b.floor(a.x,.015,a.z,2.554,.631,amber,a.a,M.sign,b.atlas.text(title,{size:38,space:.249}))
    }
  }
  stripe(b,f(20.013,53.008),f(62.171,53.008),.081,0xc5af76,.009)
}

export function loadingYard(ctx){
  lane(ctx)
  loading(ctx)
}
