import assert from 'node:assert/strict'
import {DEG,dist,pt,wrap,along,frame} from '../src/math.js'
import {track as f,axis,foot,landing,juPathY,juToe,juBack} from '../src/track-plan.js'
import {trackTrip} from '../src/track-walk.js'
import {trackViews} from '../src/track-views.js'
import {E} from '../src/east-plan.js'
import {places,nearest} from '../src/places.js'
import {exteriorLabel} from '../src/exterior-places.js'
import {Navigation} from '../src/navigation.js'
import {survey,fixtures} from './exterior-route.mjs'

export function trackRoute(ctx){
  const s=ctx.site,approach=s.southCourtWalk
  const pins=places(ctx).filter(q=>!q.indoor)
  const {p,both,report}=survey(ctx)
  const goal=id=>pins.find(p=>p.id===id)
  const nav=new Navigation(s),tour=trackTrip(goal('fire-station'))
  const label=(x,z)=>exteriorLabel(s,x,s.floor(x,z),z,nearest(pins,x,z),s.roadAt(x,z,1.46))
  const names=['战邮路','南操北台阶','南区网球场','南区排球场','南操东侧步道',
    '南操东看台','南区运动场','南操 · 补给点','南操西南角','微型消防站']
  const seen=new Set()
  assert.equal(approach.cars.length,15)
  fixtures(s,approach.cars)
  fixtures(s,approach.hurdles)
  assert.equal(trackViews.length,52)
  assert.equal(new Set(trackViews.map(r=>r[4])).size,10)
  for(const [id,,,[u,v]] of trackViews){
    const q=pt(u,v)
    assert(s.valid(...q,.36),id+' camera obstructed')
    assert(names.includes(label(...q))||['南区篮球场','南操健身区'].includes(label(...q)),id+' '+label(...q))
  }
  for(const [i,q] of tour.route.entries()){
    assert(s.valid(...q,.433),'Narrow passage at '+f.local(...q))
    if(i)assert(dist(q,tour.route[i-1])<1.21)
    seen.add(label(...q))
  }
  assert.deepEqual(seen,new Set(names))
  // Sweep the car doors on Zhanyou Road and follow the sloping paving
  // past the dormitory, across both changes of grade at the gable.
  let samples=0
  for(let u=-149;u< -43;u+=.188)for(let k=-6;k<=6;k++){
    const q=E(u,.453*k)
    assert(s.valid(...q,.384),'Obstruction in moving lane '+[u,k])
    samples++
  }
  along(s.juTrackPath.path,.107,(x,z,a)=>{
    const g=frame(x,z,a)
    for(const side of [-1.281,0,1.281]){
      const q=g(0,side),[,v]=f.local(...q)
      if(v<=juBack+.042||v>juToe+2)continue
      assert(s.valid(...q,.335)&&Math.abs(s.floor(...q)-juPathY(...q)+.036)<.003,'Rear walk '+[f.local(...q),s.floor(...q)])
      samples++
    }
  })
  for(const bike of [false,true]){
    for(const z of [-2.03,2.03])both([E(-149,z),E(-48,z)],{bike})
    both(s.juTrackPath.path.slice(0,8),{bike,reach:bike?.611:.234})
  }
  let peak=0,min=Infinity,max=0,routes=0
  const stops=['east','fitness','court1','volley1','trackside','basket1','track1','dorm21','fire-station'].map(goal)
  for(const hz of [12,30,60,120]){
    const dt=1/hz
    p.spawn(...tour.route[0],tour.initialYaw,tour.initialPitch)
    p.first=true
    assert(nav.to(p.pos,tour,true,false))
    assert(Math.abs(nav.remaining-449)<.4)
    const guide=nav.path
    let t=0
    while(nav.goal&&t<235){
      const cmd={x:0,z:0},yaw=p.yaw,y=p.pos.y
      nav.update(p,cmd,dt,true,()=>{})
      p.tick(t,dt,cmd)
      peak=Math.max(peak,Math.abs(wrap(p.yaw-yaw))/DEG/dt)
      assert(Math.abs(y-p.pos.y)<.25&&!p.air,'Height discontinuity at '+t)
      if(nav.goal)assert(nav.auto&&nav.path===guide&&!p.riding,'Tour diverted at '+t)
      t+=dt
    }
    assert(!nav.goal&&t>215&&t<218&&dist([p.pos.x,p.pos.z],tour.target)<1.32)
    assert(Math.abs(wrap(tour.yaw-p.yaw))<.01)
    min=Math.min(min,t);max=Math.max(max,t)
    // Send the student between every pair of public pins. The ordinary
    // planner must choose a different entrance on a bike and never need
    // to dismount or silently replace a blocked route halfway through.
    for(const a of stops)for(const b of stops)if(a!==b)for(const bike of [false,true]){
      p.spawn(...a.target,a.yaw)
      if(bike)p.toggleBike()
      assert(nav.to(p.pos,b,true,bike))
      const line=nav.path,limit=Math.ceil(hz*(nav.remaining/1.9+6))
      const context=a.id+' to '+b.id+' at '+hz+' Hz '+(bike?'by bike':'on foot')
      let climbed=false
      for(let i=0;i<limit&&nav.goal;i++){
        const cmd={x:0,z:0}
        nav.update(p,cmd,dt,true,()=>{})
        p.tick(i*dt,dt,cmd)
        assert(p.riding===bike&&(!nav.goal||nav.path===line),context)
        const [x,z]=f.local(p.pos.x,p.pos.z)
        if(Math.abs(x-axis)<2.423&&z>foot&&z<landing)climbed=true
      }
      if(a.id==='east'||b.id==='east')assert.equal(climbed,!bike,context)
      assert(!nav.goal&&dist([p.pos.x,p.pos.z],b.target)<1.41,context)
      routes++
    }
  }
  assert(peak<50&&max-min<.21,'Inconsistent south track camera motion')
  report('Zhanyou Road, Ju 21 and the walk down from the crossing')
  console.log(samples,'clearance samples,',routes,'pin-to-pin trips,',trackViews.length,'album views')
  console.log('South track 12 / 30 / 60 / 120 Hz',min.toFixed(2),'-',max.toFixed(2),'s, peak turn',peak.toFixed(2),'deg/s')
}
