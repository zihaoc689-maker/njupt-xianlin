import assert from 'node:assert/strict'
import {hall100,halls,northRoom,southRoom,annexRooms,linkFrame,courtDoors,lectureDoors,lectureTarget,lectureCross} from '../src/teaching-plan.js'
import {schoolTrip,schoolTourId} from '../src/teaching-walk.js'
import {northWash,storeWindow,eastCore,westCore,westTurn,terracePortal} from '../src/teaching-plan.js'
import {eastern,western,porchFoot,porchHeight} from '../src/teaching-link.js'
import {Navigation,clearSegment} from '../src/navigation.js'
import {DEG,dist,wrap} from '../src/math.js'
import {walker} from './walk-test.mjs'

export function teachingRoute(ctx,points){
  const site=ctx.site,p=walker(ctx),nav=new Navigation(site),get=id=>points.find(q=>q.id===id)
  const ids=['teach1','teach2','teach3','teach4','link']
  assert.equal(schoolTourId('gym2'),null)
  assert.equal(schoolTourId('between23'),'link')
  let takes=0,peak=0,metres=0,checks=0
  for(const id of ids){
    const tour=schoolTrip(id,get)
    const h=id==='link'?null:halls[Number(id.at(-1))]
    for(let j=1;j<tour.route.length;j++){
      assert(clearSegment(site,tour.route[j-1],tour.route[j],.458),id+' wall at '+tour.route[j])
      checks++
    }
    for(const hz of [12,30,60,120]){
      const dt=1/hz
      p.spawn(...tour.route[0],tour.initialYaw,tour.initialPitch)
      p.first=true
      assert(nav.to(p.pos,tour,true,false))
      assert(nav.remaining>(h?.id===1?152:h?367:267))
      const path=nav.path,start=p.meters,areas=[]
      let tick=0
      while(nav.goal&&tick/hz<176){
        const cmd={x:0,z:0},yaw=p.yaw,y=p.pos.y
        nav.update(p,cmd,dt,true,()=>{})
        p.tick(tick*dt,dt,cmd)
        peak=Math.max(peak,Math.abs(wrap(p.yaw-yaw))/DEG/dt)
        const {x,z}=p.pos,r=site.roomAt(x,z)
        if(r&&r.place?.label!==areas.at(-1))areas.push(r.place.label)
        if(r)assert(!site.bikeSurface(x,z))
        assert(!p.air&&Math.abs(y-p.pos.y)<.2,id+' floor discontinuity at '+[x,z])
        assert(!nav.goal||nav.auto&&nav.path===path&&!p.riding,id+' route diversion at '+[x,z])
        tick++
      }
      assert(!nav.goal&&dist([p.pos.x,p.pos.z],tour.target)<1.32,id)
      assert.equal(site.roomAt(p.pos.x,p.pos.z),undefined)
      assert(p.meters-start>(h?.id===1?149:h?364:264),id+' stopped at the door on the inward leg')
      if(h){
        const right=areas.indexOf(h.name+' · 东院北廊'),end=areas.indexOf(h.name+' · 西厅'),left=areas.indexOf(h.name+' · 东院南廊')
        assert(right>0&&right<end&&end<left&&left<areas.length-1,id+' path reversed')
        assert.equal(areas[0],areas.at(-1))
        if(h.id>2)assert(areas.includes(h.name+' · 健身厅'))
      }
      takes++;metres+=p.meters-start
    }
  }
  assert(peak<86,'Camera jumped during a tour at '+peak+' degrees/s')

  // The two approaches to each bridge, the gate, the service lane, and the
  // western exits remain traversable in both directions under manual control.
  for(const x of [eastern,western])for(let u=-.565;u<=.565;u+=.113){
    const a=halls[2].f(x+u,-11.08),b=halls[3].f(x+u,11.08)
    assert(clearSegment(site,a,b,.36),'Bridge not connected at '+[x,u])
    for(const [start,end,yaw] of [[a,b,0],[b,a,Math.PI]]){
      p.spawn(...start,yaw)
      let j=0
      while(dist([p.pos.x,p.pos.z],end)>.14){
        const y=p.pos.y
        p.tick(j/60,1/60,{x:0,z:-1,run:true})
        assert(!p.air&&Math.abs(p.pos.y-y)<.179&&j++<810,'Bridge step at '+p.pos.toArray())
      }
      checks++
    }
  }
  for(const side of [-1,1])for(let v=-.9;v<=.901;v+=.2){
    p.spawn(...linkFrame(side>0?-199:-26,v-9.6),-side*Math.PI/2)
    p.toggleBike()
    assert(p.riding)
    for(let k=1;k<=910;k++){
      p.tick(k/45,1/45,{x:0,z:-1,run:true})
      assert(p.riding&&!p.air,'Bike lane blocked at '+p.pos.toArray())
      if(p.pos.x*side>(side>0?-28:196))break
      assert(k<910)
    }
    checks++
  }
  for(const h of halls.slice(1)){
    // Check a strip across the aisle as well as the hermetic centreline.
    const x=westTurn(h),turn=h.id===1?-33.062:-39.469
    for(const sign of [-1,1]){
      const z=h.id===1?11.456:11.096
      for(const t of [-.28,0,.28]){
        const a=h.f(x,z*sign+t),b=h.f(turn,z*sign+t)
        assert(clearSegment(site,a,b,.353),h.name+' narrow aisle '+[sign,t])
        checks++
      }
      // In 4 the western through path runs beside the three low panes.
      // The flight is between it and the outer wall, as at 62.9 s.
      if(h.id>1)for(const u of [eastCore+2.15,westCore+(h.id===4?2.246:-2.27)]){
        assert(clearSegment(site,h.f(u,-11.12),h.f(u,11.12),.39),h.name+' cross hall at '+u)
      }
    }
    assert(clearSegment(site,h.f(turn,-11.1),h.f(turn,11.1),.38))
    assert(clearSegment(site,h.f(x,-11.1),h.f(x,11.1),.38))
    assert(clearSegment(site,h.f(turn,0),h.f(-18.6,0),.38))
    assert(clearSegment(site,h.f(x,0),h.f(h.id===1?-84:-201,0),.38))
    p.spawn(...h.f(-21,0),Math.PI/2)
    p.toggleBike()
    assert(p.riding)
    for(let j=0;j<143&&p.riding;j++)p.tick(j/60,1/60,{x:0,z:-1,run:true})
    assert(!p.riding&&!site.roomAt(p.pos.x,p.pos.z)&&p.pos.x>h.front,h.name+' bicycle crossed threshold')
  }
  // Sweep both glass panels from the closed position to the stops.
  // In particular, keep 4's cabinets clear of the second pair of doors.
  assert.equal(site.passageDoors.length,4)
  for(const {g,half,level,title} of site.passageDoors){
    for(const s of [-1,1])for(let i=0;i<=12;i++){
      const a=1.566*i/12
      for(const d of [.256,half*.5,half-.131,half-.021]){
        const [x,z]=g(s*(half-d*Math.cos(a)),-Math.sin(a)*d)
        assert(!site.blocked(x,z,.047,level),title+' leaf clipped at '+[x,z])
        checks++
      }
    }
  }
  for(const h of halls.slice(2))for(const x of [eastCore,westCore]){
    const toward=x===eastCore?-1:1
    for(const z of [terracePortal,11.091]){
      const inside=h.f(x+toward*2.468,-h.side*z),outside=h.f(x+toward*6.598,-h.side*z)
      assert(clearSegment(site,inside,outside,.417),h.name+' terrace doorway '+x+' at '+z)
      assert(site.inTeachingHall(...inside)&&!site.inTeachingHall(...outside))
      assert(Math.abs(site.floor(...inside)-site.floor(...outside))<.01)
      checks++
    }
  }
  for(const h of halls.slice(2,4)){
    const q=h.f,s=h.side,inside=q(-87.911,s*14.029)
    for(const end of [q(-83.158,s*14.029),q(-87.911,s*11.12)]){
      assert(clearSegment(site,inside,end,.402),h.name+' stair access')
      checks++
    }
  }
  // Continue down the broad steps and through the pedestrian gap
  // between parked cars, including the outer two walking lines.
  for(const h of [halls[2],halls[4]])for(const d of [-4.149,-1.542,0,1.542,4.149]){
    const x=(h.id===2?-109.44:-106.88)+d
    assert(clearSegment(site,h.f(x,14.822),h.f(x,41.126),.426),h.name+' terrace crossing '+d)
    checks++
  }
  const second=halls[2].f
  const center=(northWash.lo+northWash.hi)/2
  for(const [x,z,end] of [[center-.21,-11.21,northWash.back-.526],[center,-11.21,northWash.back-.526],[-89.671,12.259,28.733]]){
    const a=second(x,z),b=second(x,end)
    for(const [start,stop] of [[a,b],[b,a]]){
      assert(clearSegment(site,start,stop,.366),'教二 return obstructed at '+[x,z,end])
      checks++
    }
  }
  const lobby=second(center,northWash.back-.661)
  assert(site.inTeachingHall(...lobby)&&!site.bikeSurface(...lobby))
  assert(Math.abs(site.floor(...lobby)-halls[2].level)<.001)
  assert(site.blocked(...second(center,northWash.back),.247,halls[2].level))
  checks+=3
  assert(clearSegment(site,second(-130.514,-13.981),second(-130.514,-7.166),.412),'2-111')
  assert(clearSegment(site,second(storeWindow,11.103),second(storeWindow,17.841),.381),'2 south stair')
  const fourth=halls[4].f
  assert(clearSegment(site,fourth(-136.265,11.09),fourth(-136.265,2.17),.382),'Fourth glazed gallery')
  for(const [x,z,v] of [[-137.812,11.12,17.862],[-82.775,11.12,17.862],[-83.349,-11.12,-17.24],[-132.296,-11.12,-7.389]]){
    assert(clearSegment(site,fourth(x,z),fourth(x,v),.377),'Fourth landing '+x)
    checks++
  }
  for(const z of [14.467,15.196]){
    const entry=fourth(-82.658,z)
    p.spawn(...entry,-Math.PI/2)
    p.findSeat()
    assert(p.nearSeat?.club&&Math.abs(p.nearSeat.z-entry[1])<.056&&p.seat(),'Fourth waiting seats')
    assert(p.stand()&&!p.bench&&dist(entry,[p.pos.x,p.pos.z])<.023)
    checks++
  }
  for(const u of courtDoors.doors){
    const outside=courtDoors.g(u,10.751),inside=courtDoors.g(u,-4.279)
    assert(clearSegment(site,outside,inside,.397),'Fourth court door '+u)
    assert(site.roomAt(...inside)?.place.id==='gym4'&&!site.roomAt(...outside))
    checks++
  }
  for(const u of lectureDoors.doors){
    const start=lectureDoors.g(u,1.653),turn=lectureDoors.g(u,-1.36)
    assert(clearSegment(site,start,turn,.415)&&clearSegment(site,turn,lectureCross,.402)&&clearSegment(site,lectureCross,lectureTarget,.415),'Boya blue doors')
    assert(site.roomAt(...start)?.place.id==='rear3'&&site.roomAt(...turn)===site.roomAt(...lectureTarget))
    checks++
  }
  for(const [point,entrance] of [[lectureTarget,lectureDoors.g(lectureDoors.doors[0],1.653)],...annexRooms.map(s=>[s.target,s.entry])]){
    if(point!==lectureTarget)assert(clearSegment(site,entrance,point,.415),'Threshold obstructed at '+point)
    const room=site.roomAt(...point)
    assert(room&&room!==site.roomAt(...entrance))
    const seats=ctx.seats.filter(q=>q.inside&&site.roomAt(q.x,q.z)===room)
    assert(seats.length>=50,'Missing desks or chairs')
  }
  for(const {g,doors,label,cross,leaves} of annexRooms)for(const u of doors){
    assert(clearSegment(site,g(u,8.892),g(u,cross),.386),label+' side opening')
    for(const s of [-1,1]){
      const start=leaves.g(u,1.011*s),dest=leaves.g(u,-1.01*s)
      assert(clearSegment(site,start,dest,.416))
    }
    checks++
  }
  // Start at both ends of each desk aisle and in the two rear corners.
  // A location beside a seat must work as well as the map's default pin.
  for(const {g,h,id,offset,aisles,cross} of annexRooms)for(const u of aisles){
    assert(clearSegment(site,g(offset,cross),g(u,cross),.373),'Side lobby crossing '+[id,u])
    assert(clearSegment(site,g(u,cross),g(u,-5.978),.359),'Side study aisle '+[id,u])
    if(h.id===4&&Math.abs(u)<4){
      const sign=offset<0?-1:1
      assert(clearSegment(site,g(sign*8.726,4.108),g(sign*5.731,4.108),.387),'Second study entrance')
    }
    for(const v of [cross,1.001,-3.125,-5.928]){
      p.spawn(...g(u,v),0)
      const dest=get('teach'+h.id)
      assert(site.roomAt(p.pos.x,p.pos.z)?.place.id===id)
      assert(dist(g(u,v),[p.pos.x,p.pos.z])<.105,'Side study spawn '+[id,u,v,p.pos.x,p.pos.z])
      if(v===1.001||v===-3.125){
        p.findSeat()
        assert(p.nearSeat?.sideClass&&!p.nearSeat.reading)
        assert(p.seat()&&p.bench&&Math.abs(wrap(p.yaw-g.a-Math.PI))<.02)
        assert(p.stand()&&!p.bench&&dist(g(u,v),[p.pos.x,p.pos.z])<.021)
      }
      assert(nav.to(p.pos,dest,true))
      let t=0
      while(nav.goal&&t++<2200){
        const cmd={x:0,z:0}
        nav.update(p,cmd,1/30,true,()=>{})
        p.tick(t/30,1/30,cmd)
      }
      assert(!nav.goal&&dist([p.pos.x,p.pos.z],dest.target)<1.39,id+' trapped at '+[u,v])
      checks++
    }
  }
  // The brief view through the right-hand door in 2 shows a flat classroom.
  // It has its own cross aisle. The adjacent 2-115 plate belongs to another door.
  for(const flat of [northRoom,southRoom])for(const u of flat.aisles){
    assert.equal(ctx.seats.filter(s=>s.flatClass===flat).length,40)
    const cross=flat.g(flat.doors[0],flat.cross),turn=flat.g(u,flat.cross)
    assert(clearSegment(site,flat.entry,cross,.381))
    assert(clearSegment(site,cross,turn,.375))
    assert(clearSegment(site,turn,flat.g(u,-6.768),.375))
    for(const z of [-2.624,-5.93]){
      const a=flat.g(u,z)
      p.spawn(...a,0)
      assert(site.roomAt(...a)?.study===flat)
      p.findSeat()
      assert(p.nearSeat?.flatClass===flat&&!p.nearSeat.reading,'No empty desk near '+a)
      assert(p.seat()&&p.bench)
      assert(Math.cos(p.yaw-flat.g.a)<-.999,'Desks should face the teaching wall beside the entry')
      assert(p.stand()&&!p.bench&&dist(a,[p.pos.x,p.pos.z])<.01)
      const target=get(z>-3?'teach2':'teach3')
      assert(nav.to(p.pos,target,true))
      for(let n=0;nav.goal&&n<2900;n++){
        const cmd={x:0,z:0}
        nav.update(p,cmd,1/30,true,()=>{})
        p.tick(n/30,1/30,cmd)
        assert(!p.air&&!p.riding)
      }
      assert(!nav.goal&&dist([p.pos.x,p.pos.z],target.target)<1.39,flat.label+' route at '+p.pos.toArray())
      checks++
    }
  }
  // The lane outside has its own flight running westwards. Check the
  // full tread sequence, not just a clear line from bottom to landing.
  const stepY=[]
  const lane=porchFoot(4.837,.698),foot=porchFoot(.061,.698),far=porchFoot(.061,-17.922)
  assert(clearSegment(site,lane,foot,.422)&&clearSegment(site,foot,far,.422),'2-100 side stairs')
  for(let i=0;i<=202;i++){
    const y=site.floor(...porchFoot(.061,-.092*i))
    if(y!==stepY.at(-1))stepY.push(y)
  }
  assert.equal(stepY.length,10)
  assert(Math.abs(stepY.at(-1)-porchHeight)<.0001)
  for(let j=1;j<stepY.length;j++)assert(stepY[j]>stepY[j-1]&&stepY[j]-stepY[j-1]<.172)
  // 2-100 faces the east arcade. Both glass banks have to work, including
  // when the student takes the other exit after crossing between the desks.
  const {g,aisles,doors,id}=hall100
  assert.equal(schoolTourId(id),'link')
  const seats=ctx.seats.filter(q=>q.hall100)
  assert.equal(seats.length,16*3*7)
  assert(seats.some(s=>s.reading))
  for(const b of seats){
    assert.equal(site.roomAt(b.x,b.z)?.place.id,id)
    assert(Math.abs(site.floor(b.x,b.z)-b.y)<.002)
  }
  for(const u of doors)for(const off of [-.534,0,.534]){
    for(const sign of [1,-1]){
      const a=g(u+off,sign>0?2.643:-3.24),b=g(u+off,sign>0?-3.24:2.643)
      assert(clearSegment(site,a,b,.371),'Unreachable 2-100 door '+u)
      p.spawn(...a,-sign*Math.PI/2)
      for(let n=0;dist([p.pos.x,p.pos.z],b)>.107;n++){
        p.tick(n/60,1/60,{x:0,z:-1})
        assert(n<220&&!p.air&&Math.abs(p.pos.y-hall100.level)<.001,'2-100 threshold '+p.pos.toArray())
      }
      assert.equal(site.roomAt(p.pos.x,p.pos.z)?.place.id===id,sign>0)
      checks++
    }
  }
  for(const u of aisles){
    for(const sign of [1,-1]){
      const q=g(u,sign>0?-3.236:-28.408),b=g(u,sign>0?-28.408:-3.236)
      assert(clearSegment(site,q,b,.354),'Interrupted tiered aisle '+u)
      p.spawn(...q,-sign*Math.PI/2)
      p.toggleBike()
      assert(!p.riding)
      let stepped=0
      for(let n=0;dist([p.pos.x,p.pos.z],b)>.115;n++){
        const y=p.pos.y
        p.tick(n/60,1/60,{x:0,z:-1,run:true})
        if(Math.abs(y-p.pos.y)>.001)stepped++
        assert(n<365&&!p.air&&Math.abs(y-p.pos.y)<.091,'Step too high at '+p.pos.toArray())
      }
      assert.equal(stepped,14)
      checks++
    }
    for(const v of [-4.844,-14.067,-19.587,-26.142]){
      const a=g(u,v)
      p.spawn(...a,0)
      p.findSeat()
      assert(p.nearSeat?.hall100&&!p.nearSeat.reading,'No free seat near '+a)
      assert(p.seat()&&p.bench&&Math.abs(wrap(p.yaw-Math.PI/2))<.01)
      assert(p.stand()&&!p.bench&&dist(a,[p.pos.x,p.pos.z])<.01)
      checks++
    }
  }
  for(const start of ['teach2','teach3','between23','study2','rear3']){
    for(const [a,target] of [[get(start).target,id],[g(aisles[3],-28.273),start]]){
      p.spawn(...a,0)
      assert(nav.to(p.pos,get(target),true),'2-100 navigation to '+target)
      let n=0
      while(nav.goal&&n++<3000){
        const cmd={x:0,z:0}
        nav.update(p,cmd,1/30,true,()=>{})
        p.tick(n/30,1/30,cmd)
        assert(!p.air&&!p.riding)
      }
      assert(!nav.goal&&dist([p.pos.x,p.pos.z],get(target).target)<1.39,'2-100 route '+start+' / '+target+' at '+p.pos.toArray())
      checks++
    }
  }
  console.log(takes,'night circuits and passage walks,',Math.round(metres),'m,',checks,'clearance checks, peak turn',peak.toFixed(2),'deg/s.')
}
