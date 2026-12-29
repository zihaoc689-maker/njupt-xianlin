import assert from 'node:assert/strict'
import {walker} from './walk-test.mjs'
import {track,axis as trackAxis} from '../src/track-plan.js'
import {layout} from '../src/world-data.js'
import {plant} from '../src/green.js'
import {outskirts} from '../src/outskirts.js'
import {along,arc,TAU,dist,frame,S,offset,contains,segmentDistance} from '../src/math.js'
import {tactileOffset,walkingLine} from '../src/pavement.js'
import {inLake,inRect} from '../src/site.js'
import {atGate} from '../src/wall.js'
import {connections} from './connections.mjs'
import {traffic} from './walkers.mjs'
import {arena,libraryEntry} from '../src/blocks.js'

const ctx=layout()
plant(ctx)
const {site}=ctx
connections(site)
traffic(ctx)

// Check the full-width central approach across all 36 painted steps. A
// person starting at either edge of the clear opening must never catch
// the stepped bases of the potted shrubs or accidentally touch the doors.
function libraryFlight(ctx){
  const f=libraryEntry,student=walker(ctx)
  const [mid,toe]=f.local(...ctx.site.libraryWalk.path[1])
  assert(Math.abs(mid)<.00001&&Math.abs(toe-14.28)<.00001)
  let flights=0
  for(const sign of [-1,1])for(let j=-13;j<=13;j++){
    const u=j*.398,up=sign<0,start=up?16.84:1.38,end=up?1.38:16.84
    student.spawn(...f(u,start),up?f.a:f.a+Math.PI)
    const heights=new Set()
    let count=0
    while((end-f.local(student.pos.x,student.pos.z)[1])*sign>0){
      const h=student.pos.y
      student.tick(count/60,1/60,{x:0,z:-1})
      const [a,t]=f.local(student.pos.x,student.pos.z)
      assert(++count<550&&!student.air&&Math.abs(a-u)<.003,'Library staircase blocked '+[a,t])
      assert((h-student.pos.y)*sign>=-.0001&&Math.abs(student.pos.y-h)<.21)
      if(t>2.04&&t<14.28)heights.add(Math.round(student.pos.y*1000))
    }
    assert.equal(heights.size,36)
    flights++
  }
  for(const u of [-4.25,0,4.25]){
    student.spawn(...f(u,22.6),f.a)
    student.toggleBike()
    assert(student.riding)
    for(let k=0;k<240&&student.riding;k++)student.tick(k/60,1/60,{x:0,z:-1})
    const [,v]=f.local(student.pos.x,student.pos.z)
    assert(!student.riding&&v>toe&&v<toe+2.1,'Dismount before first painted step')
  }
  console.log(flights,'library stair traversals and 3 automatic dismounts.')
}
libraryFlight(ctx)

const loc=(x,z)=>[Math.round(x/S+1180),Math.round(z/S+3000)].join(',')
// Sweep the width up to every closed residence door and check that the
// columns and door leaf stop a player where their geometry starts.
let doorChecks=0
const dorms=site.pads.filter(p=>p.kind==='dorm')
assert.equal(dorms.length,61)
for(const pad of dorms){
  const f=frame(...pad.target,pad.a)
  for(let u=-2.08;u<2.081;u+=.208){
    for(let v=-3.04;v<.15;v+=.078){
      assert(site.valid(...f(u,v),.317),'Blocked porch '+pad.id)
      doorChecks++
    }
    assert.equal(site.blocked(...f(u,-3.822),.126)?.kind,'wall',pad.id)
  }
  for(const s of [-1,1])assert.equal(site.blocked(...f(s*2.85,-3.294),.12)?.kind,'column',pad.id)
}
console.log(doorChecks,'porch checks at',dorms.length,'residences.')
// Sample the occupied footprint including the narrow gap to a charger.
// The vehicle's own box cannot mask another object behind the bumper.
assert.equal(site.stops.length,9)
assert(site.vehicles.some(({lot})=>lot.layby))
for(const {car,lot} of site.vehicles){
  const vehicle=site.objects.find(o=>o.x===car.x&&o.z===car.z&&o.kind==='prop')
  assert(vehicle)
  for(let i=0;i<=20;i++)for(let j=0;j<=58;j++){
    const [x,z]=car((i/10-1)*vehicle.w,(j/29-1)*vehicle.d)
    const [u,v]=lot.f.local(x,z)
    assert(Math.abs(u)<lot.w*.5&&Math.abs(v)<lot.d*.5&&!site.roadAt(x,z),'Vehicle outside bay '+loc(x,z))
    assert(Math.abs(site.floor(x,z)+.057)<.006,'Vehicle sinking or floating '+loc(x,z))
    for(const q of site.solids.at(x,z)){
      if(q===vehicle)continue
      const hit=q.radius?Math.hypot(q.x-x,q.z-z)<q.radius+.027:inRect(x,z,q,.027)
      assert(!hit,'Vehicle touches '+q.kind+' at '+loc(x,z))
    }
  }
}
console.log(site.vehicles.length,'parked vehicles clear of roads and fixtures.')
let sunflower=0
for(const {x,z,sunflower:sun} of ctx.blooms){
  assert(!site.roadAt(x,z,.56)&&!site.squares.some(q=>inRect(x,z,q,.44)),'Plant on paving '+loc(x,z))
  assert(site.valid(x,z,.36),'Plant under a fixture '+loc(x,z))
  if(sun)sunflower++
}
assert(sunflower>3000&&ctx.blooms.length-sunflower>3000)
console.log(sunflower,'sunflowers and',ctx.blooms.length-sunflower,'violet clusters clear of paving.')
let checks=0
const obstructions=new Set()
const border=site.limits.map(([x,z],i)=>{
  const [u,v]=site.limits[(i+1)%site.limits.length],dx=u-x,dz=v-z
  return {x,z,dx,dz,inv:1/(dx*dx+dz*dz)}
})
let verge=0
for(const [index,road] of site.streets.entries()){
  const edge=road.width*.5
  const label=(road.name||road.type)+' #'+index
  // The actual mitred verge can extend further than the nominal radius at
  // bends. Sweep both edges, including endpoints, against the perimeter.
  const limit=(x,z)=>{
    verge++
    if(atGate(x,z,road))return
    if(!contains(site.limits,x,z)||border.some(g=>segmentDistance(x,z,g)<.57))
      obstructions.add(label+' reaches perimeter near '+loc(x,z))
  }
  for(const side of [-1,1]){
    const line=offset(road.path,side*(edge+road.walk+(road.type==='path'||road.type==='trail'?.12:0)))
    along(line,.24,limit)
    for(const point of line)limit(...point)
  }
  const overlap=new Map()
  along(road.path,.28,(x,z,yaw)=>{
    const f=frame(x,z,yaw)
    for(const g of site.roads.at(x,z)){
      if(g.road===road||g.road.type==='round'||road.type==='round')continue
      const t=((x-g.x)*g.dx+(z-g.z)*g.dz)*g.inv
      if(t<0||t>=1||segmentDistance(x,z,g)>Math.max(edge,g.road.width*.5))continue
      if(Math.abs(Math.cos(yaw)*g.dx-Math.sin(yaw)*g.dz)*Math.sqrt(g.inv)<.975)continue
      overlap.set(g.road,(overlap.get(g.road)||0)+.28)
    }
    const test=(p,q,r,side=false)=>{
      // Court approaches cross under the east balcony of the stadium.
      const b=site.blocked(p,q,r,site.ground(p,q,0))
      checks++
      // Count fixtures only in their own marked strip, never in another
      // road, on a crossover, or in either of the two moving lanes.
      const marked=road.type==='axis'&&site.axisStops.includes(b)
      let fitted=false
      if(b&&road===site.southCourtWalk&&road.fittings.has(b)){
        const [u,v]=track.local(p,q)
        // The bleachers, flag, lockers and two crown lights occupy the
        // central strip and the west kerb. Sweep both aisles in court.mjs.
        fitted=Math.abs(v)<60.2&&(Math.abs(u-trackAxis)<1.11||
          Math.abs(u-48.501)<.57&&(Math.abs(v+26.007)<.57||Math.abs(v-24.26)<.57))
      }
      if(b&&road.type==='axis'&&(road.barriers.has(b)||road.parked.has(b))){
        const u=Math.abs(p)
        // The temporary fencing and bikes stay in marked side bays.
        fitted=u>=6.885&&u<9.722&&road.bays.some(({s,a,c})=>s*p>0&&-q>=a-.229&&-q<=c+.229)
      }
      if(b&&road.type==='axis'&&road.monument.has(b)){
        // Square bronze vessel at the walk-through gallery. Both bypasses,
        // including the university shuttle-bike circuit, remain open.
        fitted=Math.abs(p)<2.37&&Math.abs(q-site.gatewayDing.z)<2.031
      }
      if(road.type==='axis'&&b===site.southGate.display){
        // The free-standing sign south of the Ding does not span the whole
        // avenue. south-gate.mjs sweeps both bypasses with a real bicycle.
        fitted=Math.abs(p)<4.023&&Math.abs(q-b.z)<.88
      }
      if(b&&road.survey&&road.type!=='round'){
        const u=Math.abs(f.local(p,q)[1]),R=site.southRide
        const bay=R.parking.find(k=>k.body===b)
        if(bay&&u>=3.80&&road===bay.road)fitted=true
        if(road===R.dingSouth&&u>=4.22&&site.libraryStops.includes(b))fitted=true
        if(road===R.main&&u>=3.8&&R.kerbParking.has(b))fitted=true
        if(u<=.51&&R.dividers.includes(b))fitted=true
        // The stone balls across Qingchun Road deliberately close the
        // sides to cars. Never exempt the central lane or the pavement.
        if(road===site.northeastRide.qingchun&&road.bollards.has(b)&&
          Math.abs(f.local(b.x,b.z)[0])<.46&&u>1&&u<2.73)fitted=true
        if(road.cycleRail?.has(b)&&u>=3.036&&u<3.543)fitted=true
        // Only the known median and kerb fixtures at the east checkpoint.
        // east-gate.mjs sweeps the two traffic lanes and all four readers.
        const gate=site.eastGate
        if(road===gate.main){
          if(u>=3.16&&site.southCourtWalk.cars.includes(b))fitted=true
          if(gate.rails.includes(b)&&(u<.51||u>4.39))fitted=true
          if(gate.kerb.includes(b)&&u>3.34)fitted=true
          if(b===gate.redTruck&&u>2.97)fitted=true
        }
      }
      if(b&&!marked&&!fitted&&b.kind!=='edge'&&b.kind!=='island'&&
         !(side&&['light','tree','prop'].includes(b.kind))&&
         !(side&&road.type==='axis'&&b.kind==='column'&&road.walk>6))
        obstructions.add(label+' '+b.kind+' near '+loc(b.x,b.z))
      if(inLake(p,q))obstructions.add(label+' in water at '+loc(p,q))
    }
    test(x,z,.43)
    for(const sign of [-1,1]){
      // Sweep both lanes with a margin at the kerb, including the outer edge.
      for(let k=.18;k<edge-.18;k+=.31)test(...f(0,k*sign),.15)
      test(...f(0,(edge-.12)*sign),.108)
      if(road.walk)for(const t of [.33,.66,1])test(...f(0,(edge+road.walk*t-.15)*sign),.137,true)
    }
  })
  for(const [other,len] of overlap)if(len>10)obstructions.add(label+' duplicates '+site.streets.indexOf(other)+' by '+len.toFixed(1)+' m')
}
// Sample the separate stone promenade where the bridge meets Zhongbo Lake.
// This is an access strip laid out as adjoining plazas, outside the road grid.
let promenade=0
along(site.quay,.14,(x,z,a)=>{
  const f=frame(x,z,a)
  for(let k=-5;k<=5;k++){
    const p=f(0,k*.149)
    const b=site.blocked(...p,.322,site.floor(...p))
    if(b||inLake(...p))obstructions.add('quay meets '+(b?.kind??'water')+' at '+loc(...p))
    promenade++
  }
})
console.log(promenade,'quay checks from the pavilion to the bridge.')
assert.deepEqual([...obstructions],[])
console.log(verge,'verge checks clear of the perimeter outside gate approaches. No duplicated lanes.')

// Trace a continuous path with a larger radius than the player (.33 m).
// Follow the tactile centre even on ramps. In tighter streets take the
// inside of the walkway. The connecting outer rings of roundabouts are
// swept separately like every other road, never straight through an island.
let walks=0,footsteps=0
for(const r of site.streets)for(const {strip,side} of r.walks||[]){
  const line=walkingLine(r,strip)
  for(const [i,p] of line.entries())assert(dist(p,strip[i].a)>.54&&dist(p,strip[i].b)>.54)
  along(line,.097,(x,z)=>{
    footsteps++
    const object=site.blocked(x,z,.406,site.floor(x,z))
    if(object&&object.kind!=='island'&&object.kind!=='edge')
      obstructions.add(r.name+' sidewalk '+side+' meets '+object.kind+' near '+loc(object.x,object.z))
    if(inLake(x,z))obstructions.add(r.name+' sidewalk in water near '+loc(x,z))
  })
  walks++
}
assert.deepEqual([...obstructions],[])
console.log(walks,'footways,',footsteps,'clearance checks along the walking lines.')

// Follow the actual tactile guidance strips. Sidewalk fixtures are allowed
// beside a strip but must not overlap it, even on a bevelled approach.
let tactile=0
for(const r of site.streets)for(const {strip} of r.walks||[]){
  for(let i=1;i<strip.length;i++){
    const a=strip[i-1],b=strip[i]
    if(Math.min(a.level,b.level)<=.08||tactileOffset(r,a)===null)continue
    const point=o=>o.a.map((x,j)=>x+(o.b[j]-x)*(tactileOffset(r,o)+.177)/(r.walk-o.shift))
    along([point(a),point(b)],.098,(x,z)=>{
      tactile++
      const o=site.blocked(x,z,.177,site.ground(x,z))
      if(o&&o.kind!=='edge')obstructions.add(r.name+' tactile strip hits '+o.kind+' at '+loc(o.x,o.z))
    })
  }
}
for(const o of site.objects){
  if(!['tree','light'].includes(o.kind))continue
  if(site.covered(o.x,o.z,.097,o.height-.02))obstructions.add(o.kind+' crosses a roof at '+loc(o.x,o.z))
}
assert.deepEqual([...obstructions],[])
assert(site.roadSigns.some(p=>p.name==='鼎山东路'))
console.log(tactile,'tactile paving checks, no obstacles or poles through roofs.')

// Exercise both physical lanes from one end roundabout to the other, following
// the right-hand semicircle around the traffic island by the memorial.
function itinerary(road,reverse){
  const track=offset(reverse?road.path.slice().reverse():road.path,road.width*.193)
  if(road.width<10)return track
  const route=[]
  along(track,.57,(x,z)=>route.push([x,z]))
  for(const o of site.objects.filter(o=>o.kind==='island')){
    const near=p=>dist(p,[o.x,o.z])<o.radius+6.4
    const i=route.findIndex(near),j=route.findLastIndex(near)
    if(i<0)continue
    const bearing=p=>Math.atan2(p[1]-o.z,p[0]-o.x)
    if(!i||j===route.length-1)route.splice(i,j-i+1)
    else{
      const a=bearing(route[i-1]),b=bearing(route[j+1])
      route.splice(i,j-i+1,...arc(o.x,o.z,o.radius+6.4,90,a,b>a?b-TAU:b))
    }
  }
  return route.filter((p,i)=>i%4===0||i===route.length-1)
}
const east=site.streets.filter(r=>r.name==='鼎山东路')
assert.equal(east.length,2)
let total=0
for(const road of east)for(const riding of [true,false])for(const reverse of [true,false]){
  const pl=walker(ctx)
  const route=itinerary(road,reverse)
  pl.spawn(...route[0],Math.atan2(route[0][0]-route[1][0],route[0][1]-route[1][1]))
  if(riding)pl.toggleBike()
  let t=0
  for(const point of route.slice(1)){
    while(dist([pl.pos.x,pl.pos.z],point)>.39){
      const y=pl.pos.y
      pl.tick(t/30,1/30,{x:0,z:0,guide:point,follow:true})
      assert(++t<24000,'stuck on 鼎山东路 at '+loc(pl.pos.x,pl.pos.z))
      assert(pl.riding===riding&&!pl.air,'interrupted on 鼎山东路')
      const grade=road.rise?.(pl.pos.x,pl.pos.z)??0
      assert(Math.abs(pl.pos.y-grade)<.025&&Math.abs(pl.pos.y-y)<.025,
        'height discontinuity on 鼎山东路 near '+loc(pl.pos.x,pl.pos.z)+' '+[y,pl.pos.y,grade])
    }
  }
  total+=pl.meters
}
assert(total>5200)
console.log(checks+' clearance checks, 鼎山东路 '+Math.round(total)+' m on foot and by bicycle in both directions.')

// Inspect the route to both new gates across their width. Straight paths
// at an angle to the end curve can leave a small triangle of grass.
const [sideGate,mainGate]=site.trackGates
const stadium=site.tracks.filter(t=>t.type==='track').at(-1).f
const passages=[
  [arena(14.91,37.8),arena(14.91,-42.7),arena(16.03,-48.41),mainGate(0,2),mainGate(0,-5)],
  [arena(59.36,-35.24),arena(59.34,-46),sideGate(0,2),sideGate(0,-5)]
]
for(const [i,{path}] of site.northSportsWalks.entries()){
  const route=path.slice()
  if(i===0||i===3)route.unshift(site.northGates[i===0?0:1](0,-6.71))
  else route.unshift(stadium(64,stadium.local(...route[0])[1]))
  if(i<3)route.push(stadium(151.4,stadium.local(...route.at(-1))[1]))
  passages.push(route)
}
// Both sand trays and their flush kerbs lie outside the oval drain.
passages.push([stadium(50.431,-40),stadium(50.431,40)])
for(const s of [-1,1])for(const v of [-1,1]){
  const lamp=stadium(48.122*s,61.732*v)
  assert(!site.solids.at(...lamp).some(b=>b.kind==='rail'&&inRect(...lamp,b,.416)),'Light pier on track fence')
}
let count=0
for(const [i,via] of passages.entries()){
  along(via,.076,(x,z,a)=>{
    const g=frame(x,z,a)
    for(let v=-1;v<=1;v+=.125){
      const p=g(0,v)
      // Two of the landings are above the stadium route. Sweep the
      // full lower strip at foot height, including its solid ceiling.
      const y=site.floor(...p,0)
      assert(site.valid(...p,.32,0),'Track gate '+i+' blocked '+p)
      assert(y>-.088&&y<.128,'Stadium approach not flush '+i+' '+arena.local(...p)+' y='+y)
      if(site.gymPass.soffit(...p)&&site.gymPass.spans.some(([a,c])=>{const v=arena.local(...p)[1];return v>=a&&v<=c}))assert(site.floor(...p,5)>5,'Missing upper landing')
      count++
    }
  })
  for(const riding of [false,true])for(const sign of [-1,1]){
    const route=sign===1?via:via.slice().reverse(),player=walker(ctx)
    const [a,b]=route
    player.spawn(...a,Math.atan2(a[0]-b[0],a[1]-b[1]),0,0)
    if(riding)player.toggleBike()
    for(const goal of route.slice(1)){
      let t=0
      while(dist([player.pos.x,player.pos.z],goal)>.224){
        player.tick(t/60,1/60,{x:0,z:0,guide:goal,follow:true})
        assert(++t<3000&&riding===player.riding,'Interrupted at gym '+i+' '+arena.local(player.pos.x,player.pos.z))
      }
    }
  }
}
console.log(count,'clearance samples and',passages.length*4,'trips at the track, courts and long jump runway.')

// Sweep a pedestrian's radius along both edges and actually walk the
// diagonals. The two aisles behind the planting must stay accessible.
assert.equal(ctx.labBorders.length,8)
let paths=0
for(const {path:q,width,len} of ctx.labBorders){
  const rows=Math.ceil(len/.097),cols=Math.ceil((width-.64)/.161)
  for(let j=0;j<=rows;j++)for(let k=0;k<=cols;k++){
    const p=q((j/rows-.5)*len,(k/cols-.5)*(width-.64))
    assert(site.valid(...p,.316)&&site.floor(...p)>-.088,'Lab walk obstructed at '+loc(...p))
    paths++
  }
  for(const d of [-1,1]){
    const p=walker(ctx),a=q(-d*len*.5),b=q(d*len*.5)
    p.spawn(...a,Math.atan2(a[0]-b[0],a[1]-b[1]))
    let t=0
    while(dist([p.pos.x,p.pos.z],b)>.16){
      p.tick(t/60,1/60,{x:0,z:0,guide:b,follow:true})
      assert(++t<1300,'Lab hedge blocking passage near '+loc(p.pos.x,p.pos.z))
    }
  }
}
console.log(paths,'clearance samples and sixteen walking trips outside the computing block.')

let stands=0,seatVisits=0
const p1=walker(ctx)
for(const bank of site.stands){
  const {f,walk,level,front,span,entry,sections,rows,west}=bank
  const tour=(route,sit=-1,startY=Infinity)=>{
    const p=p1
    p.spawn(...route[0],f.a,0,startY)
    assert(dist(route[0],[p.pos.x,p.pos.z])<.01,'Unreachable stand start '+f.local(...route[0]))
    for(const [i,goal] of route.slice(1).entries()){
      let t=0
      while(dist([p.pos.x,p.pos.z],goal)>.031){
        p.tick(t/60,1/60,{x:0,z:0,guide:goal,follow:true})
        assert(++t<4200,'Stand blocked near '+f.local(p.pos.x,p.pos.z)+' at '+p.pos.y+' toward '+f.local(...goal))
        assert(p.pos.y>-.086&&!p.air,'Gap beneath stand at '+loc(p.pos.x,p.pos.z))
      }
      p.stop()
      if(i===sit){
        const y=p.pos.y
        p.findSeat()
        assert(p.nearSeat?.sport&&p.seat()&&p.stand(),'No seat at '+loc(...goal))
        assert(Math.abs(p.pos.y-y)<.017&&dist([p.pos.x,p.pos.z],goal)<.074,'Incorrect seat exit '+[west,f.local(...goal),y,f.local(p.pos.x,p.pos.z),p.pos.y])
        seatVisits++
      }
    }
    stands++
  }
  const v=front+.777
  // Every bank, including both halves of every row split by a portal.
  for(let {row,u,from,to} of sections){
    const z=walk(row),end=f(from,v)
    tour([end,f(from,z),f(u,z),f(to,z),f(to,v)],1)
    assert(Math.abs(p1.pos.y-bank.base)<.015)
  }
  for(let k=-2;k<=2;k++)for(let side of [-1,1]){
    const u=k*span+side*.7
    tour([f(u,v),f(u,walk(rows-1)),f(u,v)])
  }
  for(const stairs of entry){
    tour(stairs);assert(Math.abs(p1.pos.y-bank.base)<.015)
    tour(stairs.slice().reverse());assert(p1.pos.y<.09)
  }
  if(!west){
    assert.equal(bank.tunnels.length,4)
    for(const line of bank.tunnels){
      tour(line)
      assert(Math.abs(p1.pos.y-bank.base)<.016)
      tour(line.slice().reverse())
      assert(Math.abs(p1.pos.y-site.eastPass.deck)<.016)
    }
  }
  const back=west?-21.364:bank.rear-2.22,apron=front+4.49
  const westEnd=west?[f(-63.94,back),f(-63.94,1.121),f(-49.45,1.121)]:[f(-51.24,back)]
  tour([f(0,apron),f(west?49.45:51.24,apron),f(west?49.45:51.24,back),...westEnd,f(west?-49.45:-51.24,apron),f(0,apron)])
  if(west){
    tour(bank.side)
    assert(Math.abs(p1.pos.y-bank.deck)<.006)
    tour(bank.side.slice().reverse())
    assert(p1.pos.y<.1)
  }
  if(west)for(let side of [-1,1]){
    const {grand:g}=bank,u=side*4.188,x=side*11.55
    const route=[f(u,g.foot-4),f(u,g.rest),f(u,g.top+2.641),f(x,g.top+2.641),f(x,walk(5)),f(.755,walk(5)),
      f(.755,walk(3)),f(.755,v),entry[1].at(-1),...entry[1].slice(0,-1).reverse()]
    tour(route);tour(route.slice().reverse())
    assert(p1.pos.y<.091&&level(5)>5.9)
  }
}
assert.equal(seatVisits,116)
assert.equal(stands,160)
console.log(stands,'stand trips including',seatVisits,'seat returns, four flights by the track, both perimeters and the east and west portals.')
for(const {f,type} of site.tracks)if(type==='track'){
  for(let sign of [-1,1])for(let i=0;i<=400;i++){
    const t=Math.PI*i/400
    for(const p of [f(47.695*sign,(i-200)*42.2/200),f(47.695*sign*Math.cos(t),sign*(42.2+47.695*Math.sin(t)))]){
      assert(!site.roadAt(...p,.15)&&site.floor(...p)>.03&&site.valid(...p,.4),'Track drainage '+p)
    }
  }
}

// Include the out-of-bounds scenery seen through the gates. Trees, residential
// blocks and approach roads are added after the walkable street graph.
outskirts(ctx.b,ctx)
assert.equal(site.approaches.length,7)
for(const road of site.approaches){
  const [p,q]=road.path
  assert(road.from.path.some(v=>dist(v,p)<.1),'Missing connection to '+road.name)
  assert.equal(site.outerRoadAt(...q,-road.to.width*.49,road),road.to,'Missed gate exit from '+road.name)
}
for(const r of site.outside)for(const side of [-1,1]){
  along(offset(r.path,side*(r.width/2+r.walk)),.245,(x,z)=>{
    assert(!contains(site.limits,x,z),'Exterior road encroaches on campus near '+loc(x,z))
  })
}
for(const {x,z} of ctx.forest)assert(!site.outerRoadAt(x,z,.64),'Tree on exterior road near '+loc(x,z))
for(const {f,w,d} of site.blocksBeyond){
  assert(!site.outerRoadAt(f.x,f.z,Math.hypot(w,d)*.5+2),'Block on exterior road')
}
console.log(site.approaches.length,'gate connections,',ctx.forest.length,'trees and',site.blocksBeyond.length,'exterior blocks checked.')
