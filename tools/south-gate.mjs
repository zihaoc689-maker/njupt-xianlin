import assert from 'node:assert/strict'
import {survey,fixtures} from './exterior-route.mjs'
import {wenyuan as w,streetProfile,streetLimits} from '../src/perimeter.js'
import {contains,dist} from '../src/math.js'

const W=(u,v)=>w(u,v)()
export function southGate(ctx){
  const {site:s}=ctx,g=s.southGate,{pass:x,flag}=g,{trip,both,report}=survey(ctx)
  let samples=0
  assert.equal(g.rings.length,6)
  assert.equal(g.cabs.length,2)
  assert.equal(g.pools.length,2)
  assert.equal(g.tents.length,2)
  assert.equal(g.planters.length,6)
  assert.equal(s.axisStops.filter(o=>o.z> -20).length,16)
  assert(g.bus.d>5&&g.bus.w>1.2)
  assert(flag.z>g.z+60)
  for(let {f,w,d,y} of g.pools){
    assert(s.blocked(...f(),.1)&&y>.06)
    for(let u of [-1,1])for(let v of [-1,1])assert.equal(s.blocked(...f(u*(w/2-.01),v*(d/2-.217)),.05).kind,'basin')
  }
  const all=[...g.fixtures,...g.cars,...g.stones]
  const n=fixtures(s,all,-.012,(b,a)=>!(b.kind==='canopy'&&a.kind==='column'||b.kind==='edge'&&a.kind==='island'))
  // Sample the real front and rear wheel probes. The two plaque ends and
  // all painted globes are solid, even at the kerb ramp and pergola.
  for(let d of [-1,1]){
    for(let u=11.428;u<12.447;u+=.0625)for(let z=-88;z<109;z+=.173){
      assert(s.canRide(u*d,z,0)&&s.canRide(u*d,z,Math.PI),'South gate cycle slot '+[u*d,z])
      samples++
    }
    for(let u of [13.516,14.612])for(let z=19;z<36;z+=.067){
      assert(s.valid(u*d,z,.351),'Reader clearance '+[u*d,z])
      samples++
    }
  }
  const [west,east,back]=streetLimits
  for(let u=west+1;u<east-1;u+=.487)for(let v=-12.67;v<back-.153;v+=.334){
    const p=W(u,v),q=w.local(...p)
    assert(dist([u,v],q)<.001,'Kerb offset inversion '+[u,v])
    assert(contains(s.playable,...p),'Gap in playable border '+[u,v])
    if(v<streetProfile.far-.21)assert(Math.abs(s.floor(...p)+.021)<.001,'Street surface gap '+[u,v])
    samples++
  }
  const travel=(line,name,dt=1/30)=>{
    for(const bike of [false,true])both(line,{bike,dt,name})
  }
  for(let hz of [12,60])for(let d of [-1,1]){
    const dt=1/hz
    const t=d>0?g.crossings[1]:g.crossings[0]
    for(let u of [11.444,x,12.428])travel([[u*d,110.612],[u*d,-89]],'canopy',dt)
    travel([[d*x,108],[d*x,-501.112]],'uninterrupted avenue',dt)
    for(let u of [13.516,14.612])both([[d*u,36],[d*u,17.01]],{dt,name:'pedestrian gates'})
    travel([[d*x,72],[d*x,106.56],[d*x,115.634-d*4.091],W(d>0?t:-12.614,-12.481),
      W(t,-8.903),W(t,27.232),W(2.815,27.373)],'gate to opposite sidewalk',dt)
    travel([[1.15,12.49],[9.881*d,13.317],[x*d,15.864],[x*d,44],[x*d,72]],'pool and tent',dt)
    travel([[x*d,72],[x*d,44],[8.183*d,34.134],[2.643*d,31.91]],'pool and lawn',dt)
    travel([[d*6.539,82.186],[d*4.982,91.647],[d*1.747,102.928]],'stepping stones',dt)
    for(let u of [-1.197,0,1.197])travel([W(t+u,27.292),W(t+u,-14.639)],'zebra',dt)
  }
  for(let v of [26.85,27.602])travel([W(-78,v),W(-27.313,v),W(21.36,v),W(70,v)],'opposite walk')
  travel([W(-78,-15.229),W(-48,-15.229),W(-35.883,-15.229)],'west sidewalk')
  travel([W(48.134,-15.229),W(72,-15.229)],'east sidewalk')
  travel([[7.748,86.313],[5.546,89],[2.05,102.831],[4.54,104.684],[4.621,109.01]],'flags')
  trip([[x,72],[x,90.163],[x,111.113],W(g.crossings[1],-11.201),W(g.crossings[1],26.201),W(2.815,26.309)],{bike:true,name:'direct crossing'})
  report('South checkpoint, lawn, flags and Wenyuan')
  console.log(n+' fixtures, '+samples+' checks at the twin portals and the south intersection.')
}
