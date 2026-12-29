import assert from 'node:assert/strict'
import {dingshanTrip} from '../src/dingshan-ride.js'
import {clearSegment,Navigation} from '../src/navigation.js'
import {frame,pt,dist,DEG,wrap} from '../src/math.js'
import {diningOne,diningTwo} from '../src/blocks.js'
import {fixtures,survey} from './exterior-route.mjs'

// One continuous route through both traffic islands, so corner-cutting
// cannot be hidden by separate starts at the video boundaries.
function route(R,lateral){
  const end=frame(...pt(1468,1522)),radius=lateral+16.4
  function range(a,b,h,at){
    const n=Math.ceil(Math.abs(b-a)/h)
    return Array.from({length:n+1},(_,i)=>at(a+(b-a)*i/n))
  }
  return [
    ...range(13,218,5.55,d=>R.bridge(d,lateral)()),
    ...range(149,-108,6,t=>R.ring(t,radius)()),
    ...range(26,851,4,d=>R.east(d,lateral)()),
    ...range(69,-157,6,t=>end(radius*Math.cos(t*DEG),radius*Math.sin(t*DEG))),
    R.memorial(0,27.3)
  ]
}

// Exercise the playable route as one uninterrupted ride, including the
// very first gate reader and the stop at the steps. An authored glance
// must never turn the front wheel or teleport the student onto a ramp.
function guidedRide(s,p){
  const goal=dingshanTrip(s,{}),{route}=goal
  for(let j=1;j<route.length;j++)assert(clearSegment(s,route[j-1],route[j],.346,true))
  const nav=new Navigation(s)
  for(let hz of [30,60,120]){
    p.spawn(...route[0],goal.initialYaw,goal.initialPitch)
    p.toggleBike()
    p.first=true
    assert(p.riding&&nav.to(p.pos,goal,true,true))
    assert(Math.abs(nav.remaining-1279.087)<.12)
    const initial=nav.path
    let seconds=0,largest=0,dt=1/hz
    while(nav.goal&&seconds<183){
      const input={x:0,z:0},yaw=p.yaw,head=p.viewYaw
      nav.update(p,input,dt,true,()=>{})
      if(nav.goal){
        assert.equal(nav.path,initial)
        assert(input.slow>0&&input.slow<=9.12)
        assert(Number.isFinite(input.routeYaw))
      }
      p.tick(seconds,dt,input)
      assert(p.riding&&!p.air&&!s.roomAt(p.pos.x,p.pos.z))
      assert(Math.abs(wrap(p.yaw-yaw))<2*dt,'Front wheel snap')
      assert(Math.abs(wrap(p.viewYaw-head))<1.34*dt,'Camera jump')
      largest=Math.max(largest,Math.abs(p.orbitYaw))
      seconds+=dt
    }
    assert(largest>1.35)
    assert(!nav.goal&&Math.abs(seconds-179.82)<.125)
    assert(dist([p.pos.x,p.pos.z],goal.target)<1.33)
    for(const i of [7,91,173,363,475]){
      p.spawn(...route[i])
      assert(nav.to(p.pos,goal,true,true))
      assert.equal(nav.path[1],route[i+1])
    }
    nav.cancel()
  }
  console.log('Three guided Dingshan rides to Zhanyou Square, 1279 m each.')
}

export function southRide(ctx){
  const s=ctx.site,R=s.southRide,{p,trip,both,report}=survey(ctx)
  guidedRide(s,p)
  for(let bike of [false,true]){
    for(let lane of [1.64,2.318,3.12]){
      const tests=both(route(R,lane),{bike,dt:1/30})
      for(let a of tests)assert(a.high<.1&&a.low>-.025)
    }
    for(let line of [R.juSouth,R.juCourt,R.fieldRoad])for(let u of [-1.65,0,1.61])
      both([line(3,u)(),line(line.lengthM-2,u)()],{bike})
  }
  // Cross the shopping strip from the road. Include the skew passages
  // on both sides of the first dining hall and the seven short paved
  // gaps between bicycle racks. A grass sliver used to drop to -.116.
  assert.equal(R.meilanLinks.length,7)
  const alleys=[[148.72,14.09],[102.512,15.4],[114.289,14.71]]
  for(const {l,r,out} of R.meilanLinks)for(let dx of [-.233,0,.233])
    alleys.push([(l+r)*.5+dx,out+1.641])
  const links=alleys.map(([d,v])=>[R.east(d,7.06)(),R.east(d,v)()])
  for(const [d,lane] of [[61.311,s.canteenSouthLane],[168.692,s.canteenNorthLane]]){
    const f=R.east(d),[[a,u],[c,v]]=lane.path.slice(0,2).map(p=>f.local(...p))
    const at=z=>f(a+(c-a)*(z-u)/(v-u),z)
    links.push([f(0,2.61),f(0,5.9),at(14.04),at(33.201)])
  }
  for(let link of links)for(let bike of [false,true])for(let t of both(link,{bike}))
    assert(t.low>=-.06&&t.high<=.092)
  for(let f of [diningOne.sub(0,21.8),diningTwo.sub(0,21.35)])for(let x of [-1.64,0,1.64]){
    const line=[f(x,11.473),f(x,.914)]
    for(let r of both(line))assert(r.high>.25&&r.high<.32)
    trip(line,{bike:true,finish:false})
  }
  for(let {g} of R.flights)for(let v of [1.294,2.142,3.125]){
    const line=[g(-10.9,v),g(.93,v)]
    for(let r of both(line))assert(r.high>4.55)
    trip(line,{bike:true,finish:false})
  }
  for(let x of [-8,-3.25,0,2.4,9.4]){
    const line=[R.memorial(x,27.3),R.memorial(x,7.39)]
    for(let r of both(line))assert(Math.abs(r.high-.374)<.002)
    if(Math.abs(x)<4)trip(line,{bike:true,finish:false})
  }
  const seats=ctx.seats.filter(q=>q.memorial||q.trackside)
  assert.equal(seats.filter(q=>q.memorial).length,60)
  assert.equal(seats.filter(q=>q.trackside).length,23)
  for(let q of seats){
    const f=frame(q.x,q.z,q.a)
    const ok=[.839,1.19,.656,1.406,-.884,-1.21].some(v=>{
      const [x,z]=f(0,v)
      if(!s.valid(x,z,.37)||Math.abs(s.floor(x,z)-q.y)>.118)return false
      p.spawn(x,z)
      p.findSeat()
      return p.nearSeat===q&&p.seat()&&p.stand()&&dist([x,z],[p.pos.x,p.pos.z])<.01
    })
    assert(ok,'Blocked seat '+[q.x,q.z])
  }
  const parking=fixtures(s,[...R.cycles,...R.cones,...R.parking].map(q=>q.body),-.002)
  fixtures(s,[...R.dividers,...R.furniture],-.005)
  let n=0
  for(const {f,body:b,onRoad} of R.cycles)if(onRoad){
    for(let u of [-b.w,b.w])for(let v of [-b.d,b.d]){
      const pt=f(u,v),d=R.east.project(...pt)
      const side=R.east(d).local(...pt)[1]
      assert(side>4.37&&side<6.33)
    }
    n++
  }
  assert(n>=60&&parking>=1840)
  // Raised planters at the archive contain the tree at their centre.
  const trees=s.objects.filter(b=>b.kind==='tree')
  fixtures(s,trees,-.02,(b,t)=>b.kind!=='island'&&b.kind!=='hedge'&&
    !(b.kind==='prop'&&Math.hypot(b.x-t.x,b.z-t.z)<.012&&b.w>.8))
  report('South gate, canteens, Juyuan and Zhanyou Square')
  console.log(parking+' vehicles and cones, '+trees.length+' trees and '+seats.length+' seat interactions.')
}
