import assert from 'node:assert/strict'
import {walker} from './walk-test.mjs'
import {along,frame,dist,contains} from '../src/math.js'
import {southCourts as f,courtPlan as plan,courtAxis as axis} from '../src/blocks.js'
import {plant} from '../src/green.js'
import {layout} from '../src/world-data.js'
const ctx=layout()
plant(ctx)
const {site}=ctx,{left,rows,bay,tennisBay}=plan
const {path,width}=site.southCourtWalk
const routes=[path]
const check=(v,w,context)=>{
  let total=0
  along(v,.083,(x,z,a)=>{
    const plane=frame(x,z,a)
    for(let u=-w;u<w+.00001;u+=.137){
      const p=plane(0,u)
      assert(site.valid(...p,.329),'Obstruction at '+context+' '+f.local(...p))
      assert(site.floor(...p)>-.072,'Low paving at '+context+' '+f.local(...p))
      total++
    }
  })
  return total
}
let checks=check(path,width/2-.263,'south court approach')
for(const [i,g] of site.ballGates.entries()){
  const [,z]=f.local(...g())
  const span=i===0?tennisBay*5:bay*rows[i-1]
  const route=[f(axis,z),f(left+span-2.063,z)]
  checks+=check(route,1.107,'entry '+i)
  routes.push(route)
  for(const sign of [-1,1])assert(site.blocked(...g(sign*2.928,0),.16),'Missing enclosure')
}
assert.equal(site.ballGates.length,6)
const player=walker(ctx)
for(const riding of [false,true])for(const sign of [1,-1])for(const [start,finish] of routes){
  const [a,b]=sign>0?[start,finish]:[finish,start]
  player.spawn(...a,Math.atan2(a[0]-b[0],a[1]-b[1]))
  if(riding)player.toggleBike()
  const limit=Math.ceil(60*(dist(a,b)/(riding?4:1.92)+3))
  let k=0
  while(dist([player.pos.x,player.pos.z],b)>.232){
    player.tick(k/60,1/60,{x:0,z:0,guide:b,follow:true})
    assert(++k<limit&&riding===player.riding&&!player.air,'Interrupted at '+f.local(player.pos.x,player.pos.z))
    assert(player.pos.y>-.082&&player.pos.y<.055)
  }
}
const south=site.tracks.filter(t=>t.f.z>f.z-40)
const games=south.filter(t=>['tennis','basketball'].includes(t.type))
assert.equal(games.filter(t=>t.type==='tennis').length,10)
assert.equal(games.filter(t=>t.type==='basketball').length,14)
for(const {f:g,w,d,type} of games){
  for(const s of [-1,1])for(const t of [-1,1]){
    assert(contains(site.limits,...g(s*w/2,t*d/2)))
    assert(!site.roadAt(...g(s*w/2,t*d/2)))
  }
  if(type==='tennis'){
    assert(site.blocked(...g(),.116)?.kind==='rail')
    for(const side of [-1,1])assert(site.valid(...g(6.737*side,0),.34))
  }else{
    assert(site.valid(...g(),.34))
    for(const sign of [-1,1])assert(site.blocked(...g(0,sign*14.75))?.kind==='column')
  }
}
assert.equal(site.courtSeats.length,5)
for(const seat of site.courtSeats){
  const q=frame(seat.x,seat.z,seat.a)
  player.spawn(...q(0,1.14))
  player.findSeat()
  assert(player.nearSeat===seat&&player.seat(),'Court bench must be usable')
  assert(player.stand()&&site.valid(player.pos.x,player.pos.z),'Blocked bench exit')
}
console.log(checks,'checks on the south court walk and 6 gates,',routes.length*4,'trips,',Math.round(player.meters),'m, 5 bench round trips,',games.length,'playing areas.')
