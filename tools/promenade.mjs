import assert from 'node:assert/strict'
import {walker} from './walk-test.mjs'
import {dx} from '../src/dingxin.js'
import {along,frame,dist} from '../src/math.js'
import {layout} from '../src/world-data.js'
import {plant} from '../src/green.js'
import {clearSegment} from '../src/navigation.js'

const ctx=layout()
plant(ctx)
const {site}=ctx
// Plane trees also line the north gate. Identify the original avenue by
// its 81 surveyed pits, so a missing tree cannot be replaced by another.
const rows=site.treeMap.filter(t=>t.species==='platanus'&&ctx.avenue.planes.some(p=>p.x===t.x&&p.z===t.z))
assert.equal(rows.length,81)
for(const {x,z} of rows){
  assert(site.streets[0].crossings.every(f=>Math.abs(f.z-z)>3.7),'Plane at a crossing')
  assert.equal(site.floor(x,z),.151)
}
assert.equal(site.promenade.length,2)
const seats=ctx.seats.filter(s=>s.promenade)
assert.equal(seats.filter(s=>s.x>dx.right).length,dx.bays)
const player=walker(ctx)
for(const q of seats){
  const [x,z]=frame(q.x,q.z,q.a)(0,1.52)
  player.spawn(x,z,0)
  player.findSeat()
  assert.equal(player.nearSeat,q)
  assert(player.seat()&&player.bench===q)
  const dot=-Math.sin(player.facing)*(x-q.x)-Math.cos(player.facing)*(z-q.z)
  assert(dot>1.51,'Facing into the planting')
  assert(player.stand()&&site.valid(player.pos.x,player.pos.z,.42))
  assert(Math.hypot(x-player.pos.x,z-player.pos.z)<.001)
}
const stops=site.axisStops
assert.equal(stops.length,26)
let gaps=0
for(let z of new Set(stops.map(s=>s.z))){
  const row=stops.filter(s=>s.z===z).sort((a,b)=>a.x-b.x)
  assert.equal(row.length,z< -100?10:16)
  for(const [i,s] of row.entries()){
    assert.equal(site.blocked(s.x,z,.02),s)
    assert.equal(s.kind,'bollard')
    if(!i)continue
    const a=row[i-1],x=(a.x+s.x)*.5
    assert(s.x-a.x-s.radius-a.radius>1.45)
    for(let u=x-.258;u<x+.259;u+=.086)for(let v=z-1.5;v<=z+1.5;v+=.13){
      assert(site.valid(u,v,.41)&&site.canRide(u,v,0)&&site.canRide(u,v,Math.PI))
    }
    gaps++
  }
}
assert.equal(gaps,24)
let gates=0,trails=0
for(const f of site.streets[0].crossings){
  if(f.z> -dx.start)continue
  for(const d of [-1.59,0,1.59])assert(clearSegment(site,[8.55,f.z+d],[20.96,f.z+d],.36,true),'Zebra crossing '+f.z)
  gates++
}
for(const r of site.streets.filter(r=>r.type==='trail')){
  let through=false
  along(r.path,.088,(x,z,a)=>{
    if(x<9||x>36||z> -dx.start||z< -dx.end)return
    through=true
    for(const side of [-1,0,1]){
      const [u,v]=frame(x,z,a)(0,side*1.159)
      assert(site.valid(u,v,.355),'Obstructed trail '+r.name+' '+[u,v])
    }
  })
  if(through)trails++
}
assert.equal(gates,6)
assert.equal(trails,5)
// Cover the full walking width, both ways including the longitudinal lap,
// with the actual rider volume. Compare both feet and the headroom with all
// encoded obstacles, including low structural elements over the path.
let samples=0
for(const road of site.promenade){
  for(let z=road.path[0][1];z>road.path[1][1];z-=.15){
    const edge=road.promenade.edge?.(z)??road.promenade.right
    for(let x=dx.left+.435;x<edge-.382;x+=.146){
      assert(site.valid(x,z,.377)&&site.canRide(x,z,0)&&site.canRide(x,z,Math.PI),'Pinch '+[x,z])
      assert(!site.blocked(x,z,.29,2.235,true),'Low soffit '+[x,z])
      assert(Math.abs(site.floor(x,z)-road.promenade.level)<.008,'Paving mismatch '+[x,z])
      samples++
    }
  }
}
for(const riding of [false,true])for(const d of [-1,1]){
  const route=[[19.6,-dx.start-.78],[19.6,-dx.flare+1.41],[20.84,-165],[20.84,-dx.end+1.273]]
  if(d>0)route.reverse()
  player.spawn(...route[0],d>0?Math.PI:0)
  if(riding)player.toggleBike()
  let n=0
  for(const target of route.slice(1)){
    while(dist([player.pos.x,player.pos.z],target)>.392){
      player.tick(n/60,1/60,{x:0,z:0,guide:target,follow:true})
      assert(++n<16000,'No through route')
      assert.equal(player.riding,riding)
      assert(!player.air&&Math.abs(player.pos.y-dx.y)<.01,'Unexpected height change')
    }
  }
}
assert(player.meters>1790)
const perch=ctx.avenue.lookout,step=site.platforms.find(p=>p.steps===6&&Math.hypot(p.x-perch.x,p.z-perch.z)<4)
assert(perch&&step)
const route=[[24.62,step.z],[28.449,step.z],[28.449,perch.z]]
for(const riding of [false,true]){
  player.spawn(...route[0],-Math.PI*.5)
  if(riding)player.toggleBike()
  assert.equal(player.riding,riding)
  const approach=dest=>{
    let ticks=0
    while(dist([player.pos.x,player.pos.z],dest)>.11){
      player.tick(ticks/60,1/60,{x:0,z:0,guide:dest,follow:true})
      assert(++ticks<360,'Stuck below hillside bench '+[player.pos.x,player.pos.z,player.pos.y])
    }
  }
  approach(route[1])
  assert(!player.riding&&Math.abs(player.pos.y-step.top)<.05)
  approach(route[2])
  player.findSeat()
  assert(player.nearSeat===perch&&player.seat())
  assert(player.stand()&&!player.bench)
  approach(route[1])
  approach(route[0])
  assert(player.pos.y<.01)
}
console.log(samples,'east promenade samples,',gaps,'avenue gaps,',gates,'zebra crossings,',trails,'trails,',seats.length,'seat round trips plus hillside seat on foot and dismount,',Math.round(player.meters),'m on foot and by bicycle.')
