import {M} from './mesh.js'
import {rng,TAU} from './math.js'
import {place} from './details.js'
import {stripe,arrow} from './road-marks.js'
import {curbing} from './service-garden.js'
import {parkedCar} from './vehicles.js'
import {topiary} from './topiary.js'
import {bareTree} from './route-grove.js'
import {windblown} from './roadside.js'

const ivory=0xe4e3dd
function gardenLamp(b){
  const metal=0x96aaac
  b.post(0,0,0,.127,.164,0x989998,10,.159,M.concrete)
  b.post(0,0,.081,.528,.125,metal,10,.106,M.metal)
  b.post(0,0,.478,3.402,.071,metal,9,.055,M.metal)
  b.post(0,0,3.381,3.553,.082,0x4a585e,10,.146,M.metal)
  b.post(0,0,3.544,3.923,.129,0xffedd1,14,.318,M.light)
  b.post(0,0,3.891,3.958,.374,0x45555e,15,.366,M.metal)
  b.post(0,0,3.945,4.047,.366,0x425059,15,.088,M.metal)
  for(let k=0;k<7;k++){
    const a=k*TAU/7,p=(r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r]
    b.rod(p(.128,3.509),p(.353,3.944),.014,0x3e484c,4,.012,M.metal,false)
  }
}

// The first junction in the ride after the striped hatchback. On the
// far side of the through path a white car is parked at the nose of the
// dividing strip. The two asphalt lanes continue on either side of it.
export function teachingDrive(ctx){
  const {b,site}=ctx,Q=site.teachingLink,{f}=Q
  const r=rng(53871),mask=0x777a7e
  function surface(a,c,l,h,tone=mask,y=-.048){
    const w=c-a,d=h-l,g=f.sub((a+c)/2,(l+h)/2)
    const pad=site.plaza(...g(),w,d,g.a,'parking')
    pad.draw=b=>b.floor(g.x,y,g.z,w,d,tone,g.a,M.asphalt,[0,0,1,0,1,d,0,d])
    pad.motors=true
  }
  function paint(a,v,u,z,y=-.018,tone=ivory){
    stripe(b,f(a,v),f(u,z),.098,tone,y)
  }
  // Full breadth of the mouth, with a transverse tar repair beyond
  // the walkway, a pair of inspection lids and a continuation of both bays.
  surface(4.03,22.963,3.479,7.681)
  // Flush apron across the N-S footway. Keep a single finish over the
  // underlying pavers and leave the two pedestrian curb cuts open.
  surface(4.352,17.227,-3.513,14.322,0x7a7d80,-.019)
  surface(7.612,103.891,11.884,14.387)
  surface(17.212,18.318,-3.51,14.283,0x57585f,-.014)
  for(const [u,v] of [[12.864,9.941],[23.337,11.374],[46.25,8.579],[74.809,-2.256]]){
    const [x,z]=f(u,v)
    b.floor(x,-.009,z,.723,.723,0x575451,f.a,M.hatch)
  }
  // The asphalt return connects to the old avenue, without covering
  // any grass outside the radius at the south corner.
  const corner=(u,v,h)=>{
    const radius=2.448,g=f.sub(u,v)
    let old
    for(let k=0;k<=10;k++){
      const a=k*Math.PI/20
      const p=g(radius*(1-Math.cos(a)),h*radius*(1-Math.sin(a)))
      if(old){
        curbing(b,old,p,.041,.159)
        const v=([x,z])=>[x,-.029,z]
        b.tri(v(g()),v(old),v(p),mask,M.asphalt,1,[0,0,0,1,1,1])
      }
      old=p
    }
  }
  corner(5.679,14.307,1)
  corner(5.571,-3.465,-1)
  for(let [a,c] of [[8.119,11.773],[16.385,99.451]]){
    curbing(b,f(a,14.307),f(c,14.307),.041,.162)
    curbing(b,f(a,-3.522),f(c,-3.522),.044,.164)
  }
  for(let [x,z,sgn] of [[10.78,8.637,1],[10.78,10.877,-1],[10.76,4.498,1],[10.76,6.812,-1]]){
    paint(x,z,x+4.6,z,-.008,0xc5ac64)
    paint(x,z,x,z+sgn*.429,-.008,0xc5ac64)
  }
  for(const v of [4.266,6.934])paint(16.831,v,22.763,v,-.012)
  paint(22.763,4.266,22.763,6.934)
  const stop=f.sub(20.213,5.597,-Math.PI/2+.011)
  site.westRide.sideEV=parkedCar(ctx,stop,-.046,'electric')
  Q.cars.push(site.westRide.sideEV)

  for(const x of [21.581,45.291,82.336]){
    arrow(b,f.sub(x,9.741),3.453,-.017)
    arrow(b,f.sub(x,-.051,Math.PI),3.587,-.019)
  }
  for(let i=0;i<13;i++){
    const x=19.231+i*6.309
    paint(x,11.938,x,14.264,-.017)
    if(i===12)break
    paint(x,11.926,x+6.309,11.926,-.017)
    const id=({4:3,5:0,8:5,10:2})[i]
    if(id!=null){
      const car=f.sub(x+2.987,13.151,Math.PI*.5+r(-.018,.021))
      Q.cars.push(parkedCar(ctx,car,-.047,id))
    }
  }
  const y=.043
  for(const [a,c] of [[22.933,42.138],[45.644,62.257],[65.731,81.465],[85.516,99.273]]){
    const g=f.sub((a+c)/2,5.614)
    site.platform(...g(),c-a,4.018,f.a,y)
    b.floor(g.x,y,g.z,c-a,4.016,0x9c955d,g.a,M.winterSward)
    for(const v of [3.553,7.649])curbing(b,f(a,v),f(c,v),.084,.166)
    for(const u of [a,c])curbing(b,f(u,3.61),f(u,7.601),.082,.166)
    for(let k=0;k<2;k++){
      const x=a+(.193+k*.493)*(c-a),q=f.sub(x,5.864,r(0,TAU))
      bareTree(ctx,q,r(.944,1.212),false,true)
      Q.trees.push(site.objects.at(-1))
    }
    for(let i=0;i<9;i++){
      const x=r(a+.711,c-.711),z=i%2?4.416:6.726
      topiary(ctx,f.sub(x,z,r(0,TAU)),y,1.242,1.341,r(.427,.768),i%3?'dormant':'privet',true)
    }
    for(let i=0;i<53;i++){
      const q=f.sub(r(a+.176,c-.217),r(3.796,7.395),r(0,TAU))
      windblown(ctx,q,y+.003,i,r(.68,1.213))
    }
  }
  for(let x of [43.898,64.022,83.428,101.679]){
    surface(x-2.297,x+2.283,3.479,7.682)
  }
  // Lanterns bound the bays but leave the N–S route by the classrooms
  // open. Both of the service lanes meet the inner cross path.
  for(let v of [14.578,-3.828])for(let x of [18.491,41.791,63.191,84.23]){
    const g=f.sub(x,v)
    if(!site.valid(...g(),.236))continue
    place(ctx,'teaching:garden-lamp',g,-.111,gardenLamp,148)
    Q.lights.push(site.pole(...g(),.134,'light',4.058))
    site.lights.push({x:g.x,z:g.z,y:3.792,r:6.991})
  }
}
