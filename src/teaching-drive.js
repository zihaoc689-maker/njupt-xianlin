import {M} from './mesh.js'
import {rng,TAU} from './math.js'
import {place} from './details.js'
import {cycleRow} from './quad-cycles.js'
import {stripe,arrow} from './road-marks.js'
import {curbing} from './service-garden.js'
import {parkedCar} from './vehicles.js'
import {topiary} from './topiary.js'
import {bareTree} from './route-grove.js'
import {windblown} from './roadside.js'

const ivory=0xe4e3dd

// 70.9 s in 87293d1a, looking out from the east doorway. These
// markings are at grade, below the broad steps. Leave the central walk
// and the entrance beside the tower clear in both directions.
function eastApron(ctx,h){
  const {b}=ctx,f=h.f,ochre=0xc5a547
  const line=(a,c,v,z,y=-.026)=>stripe(b,f(a,v),f(c,z),.107,ochre,y)
  const lo=-98.66,hi=-87.82,top=25.656,base=27.924
  for(const x of [lo,hi])line(x,x,top,base)
  for(const z of [top,base])line(lo,hi,z,z)
  for(let i=0;i<5;i++){
    const a=lo+(hi-lo)*i/5,z=lo+(hi-lo)*(i+1)/5
    line(a,z,top,base,-.03)
    line(a,z,base,top,-.034)
  }
  const hatch=f.sub(hi-.625,base-.462)
  b.floor(hatch.x,-.02,hatch.z,.598,.598,0x4c4d4e,0,M.hatch,[0,0,1,0,1,1,0,1])
  // White bicycle bays continue across the former empty end stall.
  const start=-92.902,end=-87.715,mid=(start+end)/2
  for(let i=0;i<7;i++){
    const x=start+i*(end-start)/6
    stripe(b,f(x,29.29),f(x,31.889),.063,ivory,-.032)
  }
  cycleRow(ctx,f.sub(mid,30.531),6,(end-start)/6,627,true,.043)
  cycleRow(ctx,f.sub(-96.927,26.79),4,.887,334,false,.06)
  cycleRow(ctx,f.sub(-92.113,26.79),3,1.071,951,true,.03)
}

// On the two south-facing decks the camera looks straight along the
// pedestrian crossing. The parked cars on either side face the walk.
// End the bays before the east-west drive and keep both footways clear.
export function terraceParking(ctx,h){
  const {site,b}=ctx,f=h.f.sub(h.id===2?-109.44:-106.88,0)
  const second=h.id===2,rows=second?4:3,pitch=2.684
  const lo=29.253,hi=lo+rows*pitch
  const stalls=second?[[0,1,-1,5],[-1,3,2,6],[0,2,5,-1],[1,-1,3,0]]:
    [[-1,0,3],[3,2,-1],[2,0,5],[-1,1,3]]
  for(let side of [-1,1]){
    const mid=f.sub(side*13.767,(lo+hi)/2)
    const pad=site.plaza(...mid(),17.364,hi-lo+1.073,mid.a,'parking')
    pad.draw=mesh=>mesh.floor(mid.x,-.048,mid.z,17.364,hi-lo+1.073,0x76787b,mid.a,M.asphalt)
    for(let j=0;j<2;j++){
      const shift=side*(j?19.132:9.361),a=shift-2.593,z=shift+2.593
      for(let i=0;i<=rows;i++){
        const v=lo+pitch*i
        stripe(b,f(a,v),f(z,v),.087,ivory,-.039)
        if(i===rows)continue
        const id=stalls[(side<0?2:0)+j][i]
        if(id<0)continue
        const yaw=side*Math.PI/2+(j?Math.PI:0)+.019*Math.sin(shift+i)
        parkedCar(ctx,f.sub(shift+.059*Math.sin(v),v+pitch/2,yaw),-.047,id)
      }
      const back=shift+(j?-side:side)*2.583
      stripe(b,f(back,lo),f(back,hi),.086,ivory,-.038)
    }
    const lamp=f.sub(12.84*side,hi-.647)
    place(ctx,'teaching:garden-lamp',lamp,-.078,gardenLamp,148)
    site.pole(...lamp(),.143,'light',4.061)
    site.lights.push({x:lamp.x,z:lamp.z,y:3.821,r:7.833})
  }
  if(second)eastApron(ctx,h)
}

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
