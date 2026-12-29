import assert from 'node:assert/strict'
import {stairExits} from './stair-exits.mjs'
import {survey,fixtures} from './exterior-route.mjs'

export function activityRoute(ctx){
  const s=ctx.site,Z=s.services,A=s.activity,f=A.frame
  const {trip,both,p,report}=survey(ctx)
  for(let leg of [Z.stair,...Z.ramps,Z.east]){
    for(let {high} of both(leg))assert(Math.abs(high-.963)<.005)
    if(leg!==Z.stair)trip(leg,{bike:true})
    trip(leg.slice().reverse(),{bike:true,finish:leg===Z.east})
  }
  for(let path of A.paths){
    for(let bike of [true,false])for(let r of both(path,{bike}))assert(r.high>1.17&&r.high<1.29)
  }
  for(let bike of [true,false]){
    both([[29.881,-72],[30.28,-46.916],[-14.301,-46.85],[-14.301,53],
      [90.635,53],[90.635,10.227],[73.847,10.227]].map(([x,z])=>f(x,z)),{bike})
    for(let u of [-4.035,0,4.111]){
      both([f(30.281,-72.61),f(30.281+u,-49.988),f(30.281+u,-42.281),f(30.281+u,-37.71)],{bike,finish:false})
    }
    for(let x of [89.875,90.743,90.968])both([f(x,-40),f(x,114.791)],{bike})
    for(let v of [9.965,10.227,11.146])both([f(99,v),f(73.845,v)],{bike})
    const g=A.ramp.frame
    for(let u of [-3,-1.5,0,1.5,3]){
      // Approach the closed shutter. The front wheel must not pass
      // through it. Back up on foot to the original street level.
      const r=trip([g(u,-5.5),g(u,26.117),g(u,.614),g(u,-5.48)],{bike,finish:false})
      assert(r.low< -3.47&&r.high<.12&&r.p.pos.y>-.12)
    }
  }
  const stairs=[f(3,41.113),f(3,34.821),f(7.334,34.804),...A.stair.legs.map(o=>o.pos)]
  const climb=trip([...stairs,...stairs.slice(0,-1).reverse()])
  assert.equal(climb.high,A.stair.top)
  assert.equal([...climb.heights].filter(y=>y>0).length,84)
  assert(climb.p.pos.y<.1)
  const clinic=fixtures(s,[...Z.cycles,...Z.fittings,...Z.parked,...Z.palms],-.016)
  const plaza=fixtures(s,[...A.parked,...A.lights,...A.fittings,...A.trees,...A.cycles],-.025)
  assert(clinic>=70&&plaza>=241)
  report('Services, clinic, theatre, garage and fire stair')
  stairExits(s,p,s.activity.stair,{left:-6.663,right:4.648,near:.512,far:4,turn:-2.631,count:3,target:[-3.6,14.254],min:700})
}
