import assert from 'node:assert/strict'
import {frame,dist} from '../src/math.js'
import {offset} from '../src/math.js'
import {fixtures,survey} from './exterior-route.mjs'

// South gate, Wending Road, Dingshan West, the roundabout at the labs
// and Dingshan North. Retain both arcs, including the cycle wheel probes.
export function westRoute(ctx){
  const s=ctx.site,W=s.westRide,Q=s.teachingLink,{p,trip,both,report}=survey(ctx)
  const range=(a,b,h,f)=>Array.from({length:Math.ceil((b-a)/h)},(_,i)=>f(a+i*h)())
  const ride=[
    ...range(14,194,5,t=>W.wend(t,2.286)),
    ...range(17,-85,-6,a=>W.ring(a,18.48)),
    ...range(24,1196,5,t=>W.west(t,2.298)),
    ...range(143,-34,-6,a=>W.nw(a,18.56)),
    ...range(24,233,4,t=>W.north(t,2.298))
  ]
  for(let {high} of both(ride,{bike:true,dt:1/30}))assert(high<.03)
  trip(ride,{dt:1/30})
  const w=Q.f
  for(let z of [-1.812,0,2.083,8.51,9.798,11.036]){
    const line=[w(2,z),w(47,z),w(107,z)]
    trip(line)
    trip(line.reverse(),{bike:true})
  }
  for(let x of [5.62,12.4,14.08,15.71,43.888,64.051,83.515,102.11])
    both([w(x,-2.4),w(x,10.527)],{bike:true})
  // Neither side of the double entrance should have a raised footway
  // through its mouth. Test the narrow middle strip between them too.
  for(let v=-3.37;v<14.3;v+=.11)for(let u=5.81;u<7.452;u+=.125)
    assert(s.floor(...w(u,v))<.008,'Walkway intrusion on the west drive')
  const {k,fourthPortal:door,fourthRise:stair}=s.westSide
  for(let v of [-35.851,35.851]){
    const a=trip([k(v,10.81),k(v,5.887),k(v,3.05),k(v,1.997)],{bike:true,finish:false})
    assert(a.high>.96)
  }
  for(let u of [-1.329,-3.96,1.315,3.964]){
    const line=[stair(u,12.52),stair(u,8.07),stair(u,5.19),stair(u,1.381)]
    assert(trip(line,{bike:true,finish:false}).high>4.5)
    trip(line.reverse())
  }
  for(let u of [-9.11,-6.667,-1.43,0,1.43,6.666,9.11]){
    const line=[door(u,12.501),door(u,5.883),door(u,.828)]
    assert(trip(line,{bike:true,finish:false}).high>1)
    trip(line.reverse())
  }
  const {kWalk,tricycles}=s.westSide
  for(const x of [-3.722,0,kWalk.u,6.519,8.312]){
    const center=[k(x,9.943),...kWalk.walk.map(p=>k(x,k.local(...p)[1])),k(x,-15.182)]
    for(const route of both(center,{bike:true,finish:false}))assert(Math.abs(route.high-kWalk.y)<.01)
  }
  // The entrance remains accessible by bike around the terrace.
  both([k(-4.121,21.04),...s.kLane.path.slice(1).reverse(),k(-24.216,-30)],{bike:true})
  assert.equal(fixtures(s,tricycles,-.01),2)
  const {gardenWalk:g,gardenLength:len,cross,posts,stepside}=s.westSide
  assert(posts.length>=12&&stepside.length)
  fixtures(s,[...posts,...stepside],-.02)
  for(let v of [-.628,0,.636]){
    const path=[g(-3,v),g(.67,v),g(22,v),g(len,v)]
    both(path,{bike:true})
    both(path)
  }
  both(cross,{bike:true})
  both(cross)
  for(let u of [-3.811,0,1.715,6.482]){
    const line=[W.flex(u,27.591),W.flex(u,23.61),W.flex(u,7.452)]
    assert(trip(line,{bike:true,finish:Math.abs(u)<2}).high>.33)
    trip(line.reverse())
  }
  const tunnel=W.opticPass,drive=s.westOptic
  assert(fixtures(s,drive.fixtures,-.008)>=8)
  for(const bike of [false,true]){
    for(let u of [-2.396,-.814,1.238,2.371])
      both([tunnel(u,22.77),tunnel(u,10.226),tunnel(u,0),tunnel(u,-29.36)],{bike})
    for(let v of [-2.198,0,2.151]){
      const line=drive.path.map(q=>drive.at(drive.at.project(...q),v)())
      both(line,{bike})
    }
  }
  // Walk through to the oblique carriageway, including the longer
  // western edge of the stone approach to the optics passage.
  for(let x=-3.156;x<3.161;x+=.143)for(let z=13;z<25.2;z+=.081)
    assert(s.floor(...tunnel(x,z))>=-.057,'Break in the optics forecourt')
  const A=s.scienceFront
  assert.equal(A.bikes.length,4)
  assert.equal(fixtures(s,A.fixtures,-.005),9)
  assert.equal(fixtures(s,A.parked,-.005),11)
  for(let road of [A.inner,A.fork,A.cross,A.court,A.north]){
    for(let v of [-1.034,0,1.038])both(offset(road.path,v),{bike:true})
    both(road.path)
  }
  for(let u of [-2.5,-1,0,1,2.5]){
    const route=[14.329,9.939,5.583,3.392,1.729].map(z=>A.doors(u,z))
    assert(trip(route,{bike:true,finish:false}).high>.677)
    trip(route.reverse())
  }
  const {f:peach,route,solids,benches}=s.peach
  assert(fixtures(s,solids,-.009)>=11)
  assert.equal(benches.length,3)
  for(let seat of benches){
    const g=frame(seat.x,seat.z,seat.a),from=g(0,1.028)
    p.spawn(...from)
    p.findSeat()
    assert(p.nearSeat===seat&&p.seat()&&p.stand()&&dist([p.pos.x,p.pos.z],from)<.01)
  }
  // On the opposite side of the west gate, the lawn's kerb and the walk
  // are continuous, even where the drive's end cap used to lower them.
  for(let d=563.4;d<595;d+=.342)for(const v of [5.311,6.919,7.827])
    assert(s.floor(...W.west(d,v)())>.081,'Broken pavement by the lawn at '+d)
  const gate=s.streets.find(r=>r.name==='西门')
  for(let bike of [false,true]){
    both([peach(-3.083,3.77),...route.path],{bike})
    for(let side of [-1,1])both(gate.path.map(([x,z])=>[Math.max(x,-301.87),z+side*2.386]),{bike})
    both(range(535,649,2.286,t=>W.west(t,7.092)),{bike})
  }
  const {g:shelter,bodies}=W.shelter
  assert(fixtures(s,bodies,-.011)>=19)
  for(const v of [-5.147,-3.459,.813,1.506,3.331,6.184]){
    for(let bike of [true,false])both([shelter(-13,v),shelter(13,v)],{bike,name:'West gate shelter'})
  }
  assert(W.bins.length>7)
  fixtures(s,[W.fallen,...W.bins],-.01)
  const cars=fixtures(s,s.objects.filter(a=>a.parkedAxle),-.005)
  const objects=fixtures(s,[...W.bays.map(b=>b.body),...W.cones,...W.cycles.map(c=>c.body),
    ...Q.cars,...Q.lights,...Q.trees,...A.parked,...A.fixtures],-.005)
  assert(cars>=419&&objects>=257)
  report('West ride, teaching drives, fourth canteen, K and labs')
  console.log(cars+' campus cars and '+objects+' west district fixtures checked.')
}
