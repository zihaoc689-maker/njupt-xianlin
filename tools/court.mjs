import assert from 'node:assert/strict'
import {frame,contains,along} from '../src/math.js'
import {southCourts as f,courtPlan as plan,courtAxis} from '../src/blocks.js'
import {track,axis,gate1,gate2,sole,foot,landing,treads,stairY,terrace,brick,pathY,juEdge,juSteps,juFoot,juRise} from '../src/track-plan.js'
import {plant} from '../src/green.js'
import {layout} from '../src/world-data.js'
import {survey} from './exterior-route.mjs'

const ctx=layout()
plant(ctx)
const {site}=ctx,{left,first,pitch,rows,bay,tennisBay}=plan
const {both,p,report}=survey(ctx)
const walk=site.southCourtWalk
let checks=0
// Follow both full length aisles. The median holds the flag, vending
// machines, bins and seats, so its centre is not a traffic lane.
function check(route,width,context){
  along(route,.083,(x,z,a)=>{
    const plane=frame(x,z,a)
    for(let i=-5;i<=5;i++){
      const q=plane(0,i*width/5)
      assert(site.valid(...q,.336),'Obstruction at '+context+' '+track.local(...q))
      assert(site.floor(...q)>-.072,'Low paving at '+context+' '+track.local(...q))
      checks++
    }
  })
  both(route,{name:context})
  both(route,{bike:true,name:context})
}
assert.equal(walk.stairs.steps,treads)
assert.equal(walk.juSteps.steps,juSteps)
assert.equal(walk.roofs.length,2)
assert.equal(walk.exercise.length,26)
assert.equal(walk.hurdles.length,19)
assert.equal(site.ballGates.length,2)
for(const [i,g] of site.ballGates.entries()){
  const [,v]=f.local(...g())
  assert(Math.abs(track.local(...g())[1]-(i?gate2:gate1))<.001)
  // The south leaf at the volleyball entrance is only partly open.
  const passage=v-(i?.456:0)
  const route=[f(courtAxis,passage),f(left+tennisBay*5-2.063,passage)]
  check(route,i?.751:.88,'net gate '+i)
  for(const sign of [-1,1])assert(site.blocked(...g(sign*2.928,0),.16),'Missing enclosure')
}
for(const [i,n] of rows.entries()){
  const v=first+pitch*(i+.5)
  check([f(left-.479,v),f(left+bay*n-2.063,v)],1.11,'open basketball apron '+i)
}
check([track(axis,-122),track(axis,-62)],1.57,'inclined walk')
check([track(49.494,-62),track(49.494,65)],.243,'track aisle')
check([track(52.425,-62),track(52.425,65)],.526,'court aisle')
check([track(46.553,-64),track(46.553,64)],.79,'outer straight')
check([track(axis,65),track(axis,88.87)],1.559,'approach to Ju 21')
const near=(x,y)=>Math.abs(x-y)<.002
for(let i=-8;i<=8;i++){
  const x=axis+i*.236
  for(const [a,d,n,lo,hi] of [[foot,landing,treads,sole,stairY(landing)],[juFoot,juEdge,juSteps,brick,juRise-.022]]){
    for(let k=0;k<n;k++){
      const q=track(x,a+(d-a)*(k+.5)/n)
      assert(site.valid(...q,.34)&&!site.bikeSurface(...q))
      assert(near(site.floor(...q),lo+(hi-lo)*(k+1)/n),'Wrong tread '+[x,k])
      checks++
    }
  }
  for(let z=landing+.017;z< -62;z+=.065){
    assert(near(site.floor(...track(x,z)),pathY(z)),'Uphill seam at '+[x,z])
    checks++
  }
}
for(const [a,d] of [[foot-3,landing+3],[juFoot-3,juEdge+4]]){
  for(const x of [axis-1.29,axis,axis+1.29]){
    const line=[track(x,a),track(x,d)]
    both(line)
    for(const r of both(line,{bike:true,finish:false}))assert.equal(r.dismount.length,1)
  }
}
const games=site.tracks.filter(t=>t.south)
for(const [type,n] of [['tennis',5],['volleyball',5],['basketball',14]])
  assert.equal(games.filter(t=>t.type===type).length,n)
for(const {f:g,w,d,type} of games){
  for(const s of [-1,1])for(const t of [-1,1]){
    assert(contains(site.limits,...g(s*w/2,t*d/2)))
    assert(!site.roadAt(...g(s*w/2,t*d/2)))
  }
  assert(near(site.floor(...g()),type==='tennis'?terrace+.022:.022))
  if(type!=='basketball'){
    assert(site.blocked(...g(),.116)?.kind==='rail')
    for(const side of [-1,1])assert(site.valid(...g(6.737*side,0),.34))
  }else{
    assert(site.valid(...g(),.34))
    for(const sign of [-1,1])assert(site.blocked(...g(0,sign*14.75))?.kind==='column')
  }
}
const seats=[...site.courtSeats,...ctx.seats.filter(q=>q.trackside||q.courtSide)]
assert.equal(new Set(seats).size,33)
for(const seat of seats){
  const q=frame(seat.x,seat.z,seat.a)
  p.spawn(...q(0,1.14))
  p.findSeat()
  assert(p.nearSeat===seat&&p.seat(),'Court bench must be usable '+track.local(...q()))
  assert(p.stand()&&site.valid(p.pos.x,p.pos.z),'Blocked bench exit')
}
report('South court gates, both aisles and the flights at either end')
console.log(checks,'clearance and grade checks,',seats.length,'bench round trips,',games.length,'playing areas.')
