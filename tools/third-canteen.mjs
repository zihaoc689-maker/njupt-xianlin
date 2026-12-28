// The optional guided ride uses the same collision, wheel and steering
// code as free play. Verify both, including the real entrance and the
// west service lane where the old dining-room marker used to be.
import assert from 'node:assert/strict'
import {diningThree as T,thirdEntry,thirdNorth,thirdSouth} from '../src/blocks.js'
import {thirdTrip} from '../src/third-ride.js'
import {Navigation,clearSegment} from '../src/navigation.js'
import {wrap,dist} from '../src/math.js'
import {fixtures,survey} from './exterior-route.mjs'

export function thirdCanteen(ctx,places){
  const s=ctx.site,{both,trip,p,report}=survey(ctx)
  const dining=places.find(p=>p.id==='south3'),room=places.find(p=>p.id==='dining3')
  assert.equal(s.southRide.flights.length,4)
  assert.equal(s.northeastRide.qingchun.bollards.size,4)
  assert(fixtures(s,[...s.third.parked,...s.third.bollards],-.002)>60)
  for(const ball of s.northeastRide.qingchun.bollards){
    const [x,z]=T.local(ball.x,ball.z)
    assert(Math.abs(x+17.916)<.015&&Math.abs(z-54.838)>=1.404)
    assert.equal(s.blocked(ball.x,ball.z,.23),ball)
  }
  // Sidewalk tests sweep the edges separately. Cross the central gap
  // with the full wheelbase and repeat on both sides of the centreline.
  for(let bike of [false,true])for(let v of [-.681,0,.681]){
    const line=[[-41.43,54.83+v],[48.1,54.83+v],[53.72+v,52.4],[55.6+v,47.53],
      [55.6+v,31.1],[52.25+v,-63.26],[50.5+v,-68.405],[46.565,-70.44-v],
      [26.3,-70.118-v],[-34.5,-67.116-v],[-39.123,-65.536-v],[-41.43-v,-60.917],
      [-41.43-v,49],[-38,54.83+v]].map(a=>T(...a))
    for(const q of both(line,{bike,name:'Third canteen perimeter'}))assert(q.high-q.low<.18)
  }
  assert(dist(dining.target,thirdEntry(0,20.98))<.001)
  for(const u of [-.91,0,.91]){
    const walk=[thirdEntry(u,20.98),thirdEntry(u,-8.29)]
    const [into]=both(walk,{name:'Third canteen public door'})
    const end=into.points.at(-1)
    assert(s.roomAt(end.x,end.z)&&s.roomAt(end.x,end.z)===s.roomAt(...room.target))
    assert(into.high>.29&&into.high<.36)
    trip(walk,{bike:true,finish:false,name:'East forecourt dismount'})
  }
  for(const [g,rise] of [[thirdSouth,.139],[thirdNorth,.678]]){
    for(const r of both([g(0,14.7),g(0,1.79)],{name:'End porch'}))assert(Math.abs(r.high-rise)<.012)
  }
  const goal=thirdTrip(dining),{route}=goal,nav=new Navigation(s)
  for(let i=1;i<route.length;i++)assert(clearSegment(s,route[i-1],route[i],.346,true))
  for(const hz of [20,30,60,120]){
    p.spawn(...route[0],goal.initialYaw,goal.initialPitch)
    p.toggleBike()
    p.first=true
    assert(p.riding&&nav.to(p.pos,goal,true,true))
    const original=nav.path
    assert(Math.abs(nav.remaining-484.61)<.3)
    let time=0,dt=1/hz
    const seen=new Set()
    while(nav.goal&&time<80){
      const input={x:0,z:0},heading=p.yaw,head=p.viewYaw
      nav.update(p,input,dt,true,()=>{})
      if(nav.goal){
        assert.equal(nav.path,original)
        assert(input.slow>0&&input.slow<=9.12)
        assert(Number.isFinite(input.routeYaw)&&Number.isFinite(input.bearing))
      }
      p.tick(time,dt,input)
      assert(p.riding&&!p.air&&!s.roomAt(p.pos.x,p.pos.z))
      assert(Math.abs(wrap(p.yaw-heading))<1.3*dt,'Abrupt steering')
      assert(Math.abs(wrap(p.viewYaw-head))<1.4*dt,'Abrupt camera turn')
      const [x,z]=T.local(p.pos.x,p.pos.z)
      if(z>53&&z<57&&x>6&&x<13&&time<16)seen.add('south')
      if(x>50&&Math.abs(z)<4)seen.add('east')
      if(z< -65&&x>4&&x<14)seen.add('north')
      if(x< -40&&Math.abs(z)<5)seen.add('west')
      time+=dt
    }
    assert.deepEqual([...seen],['south','east','north','west'])
    assert(!nav.goal&&time>76.6&&time<77.2)
    assert(dist([p.pos.x,p.pos.z],goal.target)<1.32)
  }
  report('Third canteen')
  console.log('Four complete guided loops past all four elevations, 20–120 Hz.')
}
