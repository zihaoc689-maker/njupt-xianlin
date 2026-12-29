import assert from 'node:assert/strict'
import {survey,fixtures} from './exterior-route.mjs'
import {diningOne} from '../src/blocks.js'
import {ankle,mountPose,crankAngle} from '../src/forecourt-pose.js'
import {chain} from '../src/route-profile.js'
import {marketTrip,marketWalk} from '../src/meilan-walk.js'
import {clearSegment,Navigation} from '../src/navigation.js'
import {places} from '../src/places.js'
import {dist,wrap,DEG} from '../src/math.js'
import {arcadeLights,arcadeShade,shadowLamps,shadowWalkers} from '../src/arcade-light.js'
import {schedule,position,walkClock,passGroup} from '../src/walkers.js'
import {Vector4} from 'three'
import {exteriorLabel} from '../src/exterior-places.js'

export function meilan(ctx){
  const {site:s}=ctx,[L,E]=s.southRide.arcades
  const {p,both,report}=survey(ctx)
  assert.equal(s.lanFlags.length,16)
  for(const a of s.lanFlags){
    assert(Math.abs(s.floor(a.x,a.z)-a.top)<.002,'Stepping stone below grade')
    for(const k of [-.738,.738])for(const m of [-.738,.738]){
      const x=a.x+k*a.w*a.c+m*a.d*a.s,z=a.z+m*a.d*a.c-k*a.w*a.s
      assert(Math.abs(s.floor(x,z)-a.profile(x,z))<.002,'Mismatched flag slope')
    }
  }
  for(const offset of [-.21,0,.21]){
    const stones=[[-16.918,2.56],[-15.184,1.447],[-13.927,.003],[-12.337,-.381],[-9.19,-.489]]
      .map(([u,v])=>L.g(u,v+offset))
    for(const bike of [false,true])for(const {low,high} of both(stones,{bike,rise:.175,name:'Lan stepping stones'}))
      assert(low<-.036&&high>.064&&high<.092)
  }
  const goal=marketTrip(s,places(ctx).find(q=>q.id==='south1'))
  const {route}=goal,nav=new Navigation(s)
  assert(route.every(q=>s.valid(...q,.365)))
  assert.equal(s.badgeProjector.length,4)
  const {tex,bounds,fieldWidth,fieldHeight:height}=arcadeLights(s),{data,width}=tex.image
  assert.equal(tex.image.height,height*2)
  assert.equal(width,fieldWidth*2)
  const sample=([x,z],directions=false)=>{
    const u=Math.floor((x-bounds.x)/bounds.z*fieldWidth),v=Math.floor((z-bounds.y)/bounds.w*height)
    assert(u>=0&&u<fieldWidth&&v>=0&&v<height)
    const k=4*(u+v*width+(directions?fieldWidth:0))
    return data.slice(k,k+3)
  }
  const pink=sample(L.g(-1.85,2.7)),warm=sample(E.g(32,2.43))
  assert(pink[0]>pink[1]*1.5&&pink[2]>pink[1]*2)
  assert(warm[0]>warm[2]*2.4)
  assert(sample(L.g(68,2.65)).every(k=>k>sample(L.g(10,2.65))[2]+21))
  assert(sample(E.g(-.52,1.98))[0]>6*sample(E.g(-7.7,1.9))[0])
  for(const u of [17.6,68,82.2]){
    const [x,y,z]=sample(L.g(u,3.1),true)
    // Overhead light plus a strong horizontal component towards the shops.
    assert(y>153&&Math.sin(L.g.a)*(x-128)+Math.cos(L.g.a)*(z-128)<-21)
  }
  tex.dispose()
  const people=schedule(ctx),pair=people.filter(a=>a.friend)
  const riders=people.filter(a=>a.paired)
  assert.equal(riders.length,2)
  assert(s.firstLens[1]>4&&s.firstLens[1]<4.8)
  const period=riders[0].d/riders[0].speed
  assert(Math.abs(period-riders[1].d/riders[1].speed)<.001)
  const wheel=([x,z,yaw],k)=>[x+Math.sin(yaw)*k,z+Math.cos(yaw)*k]
  // Sample both wheelbases and the handlebar line through a full lap.
  for(let t=0;t<period;t+=1/60){
    const [a,b]=riders.map(r=>position(r,t))
    for(const i of [-.677,0,.604])for(const j of [-.677,0,.604])
      assert(dist(wheel(a,i),wheel(b,j))>1.22,'Companions crossed at '+t)
  }
  for(const r of riders){
    assert.equal(r.frame,1)
    for(const t of [70.4,70.56,70.73]){
      const p=position(r,t)
      for(const k of [-.528,.522])assert(dist(s.badgeProjector,wheel(p,k))<2.823)
    }
  }
  // Two front baskets face the camera. The crank cannot turn with the
  // bicycle stationary and the leading shoe has to clear the lowered bar.
  assert.equal(riders.filter(a=>a.stand).length,1)
  for(const a of riders){
    const stopped=position(a,70.65),turn=crankAngle(a)
    const facing=(p)=>Math.cos(p[2]-diningOne.a)
    assert(facing(stopped)<-.956,'Basket faces away from the street')
    for(let i=0;i<2;i++){
      const t=70+i*period
      assert(dist(stopped,position(a,t))<1e-6,'Wheel rolling while a foot is planted')
      assert(Math.cos(crankAngle(a)-turn)>.99999)
      assert(dist(stopped,position(a,t+2.69))>1.69)
    }
    let cross=false,last=-Infinity
    for(let j=6720;j<=7300;j++){
      position(a,j*.01)
      assert(a.travel>=last-1e-7,'Rolling backwards during launch')
      last=a.travel
      const p=mountPose(a)
      if(!p)continue
      for(const s of [-1,1]){
        const [x,y,z]=ankle(p,crankAngle(a),s)
        assert(y>=.095,'Foot below pavement')
        assert(Math.hypot(x-p.x-.133*s,y-p.y,z-p.z)<.81,'Ankle out of reach')
        const shoulder=p.y+.409*Math.cos(p.tilt)-1.052
        assert(Math.hypot(.035*s-p.x,shoulder,p.z+.409*Math.sin(p.tilt)+.284)<.591,'Grip out of reach')
        if(Math.abs(x)<.066){
          assert(y>.683,'Shoe clipped the step-through frame')
          cross=true
        }
      }
    }
    assert.equal(cross,a.stand)
  }
  const corner=people.filter(a=>a.cornerRider)
  assert.equal(corner.length,2)
  assert(dist(position(corner[0],.48),L.g(-26.92,4.131))<.4)
  assert(dist(position(corner[1],3.168),L.g(-20.897,.073))<.4)
  const bikes=people.filter(a=>a.crossing),feet=people.filter(a=>a.zebra)
  assert.equal(bikes.length,2)
  assert.equal(feet.length,3)
  const east=s.southRide.east
  const grove=chain(s.canteenGrove.path)
  assert.equal(s.canteenGrove.lamps.length,4)
  const baskets=s.southRide.cycles.filter(q=>dist(q.f(),east(105.836,-8.69)())<.68)
  assert.deepEqual(baskets.map(q=>q.id),[1,1],'Orange baskets below the banner')
  // Walk through the opening from the hatched crossing in both directions.
  // Check the outer margins too. A shrub can conceal the entrance even
  // when the shortest line down the centre is collision-free.
  for(let a of [-.869,0,.869])for(let t=-.89;t<grove.lengthM;t+=.082)
    assert(s.valid(...grove(t,a)(),.366),'Closed path beside the banner at '+[t,a])
  for(let bike of [true,false])for(let hz of [30,60]){
    const line=[east(109.41,14.136)(),east(109.41,4)(),...s.canteenGrove.path]
    for(let {low,high} of both(line,{name:'Canteen 1 to lake loop',bike,rise:.141,dt:1/hz}))
      assert(high-low<.146,'Rough transition at the banner')
  }
  const {turnPad,cycles}=s.southRide
  const skew=cycles.filter(q=>dist(q.f(),turnPad())<1.36)
  assert.deepEqual(skew.map(q=>q.id),[0,0,1])
  for(const q of skew)for(const d of [-.719,0,.719]){
    const p=q.f(0,d)
    assert(!s.roadAt(...p,.225)&&Math.abs(s.floor(...p)-q.y)<.003,'Service bay wheel')
  }
  const pass=people.find(a=>a.aisle),crossing=people.find(a=>a.mouth)
  assert(pass?.book&&pass.pack&&crossing?.parka)
  assert(dist(position(crossing,63.96),east(166)(1.389,7.043))<.23)
  assert(dist(position(pass,67.02),east(138.6,11.023)())<.44)
  for(const a of [pass,crossing])for(let i=0;i<=1200;i++){
    const [x,z]=position(a,i*a.d/(600*a.speed))
    assert(s.valid(x,z,.296),'Blocked approach by the bicycle racks')
  }
  for(const a of bikes){
    const [t,d]=a.crossing>0?[69.912,109.352]:[74.028,106.822]
    assert.equal(a.frame,0)
    assert(dist(position(a,t),east(d,2.74*a.crossing)())<.58)
  }
  // The three through riders and the three walkers must clear the
  // turning pair. Test their actual front/rear contact points, too.
  const mate=people.find(a=>a.crossingMate),lead=bikes.find(q=>q.crossing===-1)
  assert(mate&&mate.frame===0&&Math.abs(mate.d/mate.speed-lead.d/lead.speed)<.001)
  assert(dist(position(mate,74.028),east(107.586,-2.009)())<.29)
  for(let t=0;t<mate.d/mate.speed;t+=1/60){
    const a=position(mate,t),b=position(lead,t)
    for(let u of [-.655,0,.571])for(let v of [-.655,0,.571])
      assert(dist(wheel(a,u),wheel(b,v))>.6,'Crossing pair too close at '+t)
  }
  const crosswalk=[...feet,...bikes,...riders,mate]
  for(let j=65*60;j<=75*60;j++){
    const t=j/60
    for(const [i,a] of crosswalk.entries()){
      const p=position(a,t)
      for(const b of crosswalk.slice(i+1)){
        const q=position(b,t)
        if(dist(p,q)>2.31)continue
        for(let k of a.cycle?[-.655,0,.571]:[0])for(let l of b.cycle?[-.655,0,.571]:[0])
          assert(dist(wheel(p,k),wheel(q,l))>.585,'Crossing traffic overlap at '+t)
      }
    }
  }
  assert.equal(pair.length,2)
  const group=people.filter(a=>a.cues),local=people.filter(a=>a.supper&&!a.cycle)
  assert.equal(group.length,4)
  assert.equal(group.filter(a=>a.earbuds&&a.book).length,1)
  // Replay each actual shop passage, including the turn between arcades.
  // Tapping a direction or G releases the clock without a teleport.
  for(let a of group)for(let [time] of a.cues){
    const t=walkClock(a,time)
    assert.equal(walkClock(a,time,time),t)
    assert(Math.abs(walkClock(a,time+3.25,time)-t-3.25)<.0001)
    assert(dist(position(a,t),position(a,walkClock(a,time+.01)))<.084)
  }
  for(let i=300;i<1935;i++){
    const t=i/30
    for(let a of local){
      const [x,z,rotation]=position(a,walkClock(a,t))
      Object.assign(a,{sceneX:x,sceneZ:z,rotation})
    }
    for(let a of local){
      passGroup(s,group,a,null,1/30)
      for(let h of group){
        if(a===h)continue
        const gap=Math.hypot(a.sceneX-h.sceneX,a.sceneZ-h.sceneZ)
        assert(gap>.541,'Overlapping companions '+t+' '+gap)
      }
    }
    for(let h of group)assert(s.valid(h.sceneX,h.sceneZ,.306),'Clipped shoulder '+t)
  }
  const lamps=shadowLamps(s),cast=pair.map(()=>new Vector4()),steps=cast.map(()=>new Vector4())
  const details=s.southRide.arcadeProps
  assert.equal(fixtures(s,details,-.006),4)
  const occlusion=arcadeShade(s,bounds,lamps)
  const shadowAt=(x,z)=>{
    const {data,width,height}=occlusion.image
    const u=Math.floor((x-bounds.x)/bounds.z*width),v=Math.floor((z-bounds.y)/bounds.w*height)
    return data[v*width+u]
  }
  for(const o of details)assert(shadowAt(o.x,o.z)>21)
  assert(shadowAt(...E.g(34,2.445))<44)
  occlusion.dispose()
  const at=seconds=>{
    for(let a of pair){
      a.stepTime=walkClock(a,seconds)
      const [x,z,yaw]=position(a,a.stepTime)
      Object.assign(a,{sceneX:x,sceneZ:z,rotation:yaw,distance2:24})
      assert(s.valid(x,z,.312),'Pedestrian clips parked vehicle')
    }
    const [a,b]=pair
    assert(Math.hypot(a.sceneX-b.sceneX,a.sceneZ-b.sceneZ)>.566,'Overlapping pair')
  }
  for(let j=0;j<900;j++)at(29+j/45)
  at(36.5)
  assert.equal(shadowWalkers(lamps,pair,cast,steps,36.5),2)
  assert(cast.every(q=>q.w< -1.51)&&steps.every(q=>q.w>.464))
  assert.equal(shadowWalkers(lamps,[],cast,steps,36.5),0)
  assert.equal(steps[0].w,0,'Phantom after hiding the crowd')
  const pickup=s.southRide.pickup
  assert.deepEqual(pickup.map(q=>q.count),[96,112])
  for(const {body,tray,lit,count} of pickup){
    assert(lit>16&&lit<count/2)
    assert(s.blocked(body.x,body.z,.079,.32))
    assert(s.blocked(tray.x,tray.z,.079,.32))
    for(const q of [body,tray])assert(Math.abs(s.floor(q.x,q.z)-.318)<.01)
  }
  const hall=E.g.sub(E.gate,0)
  for(let u of [-1.881,-.833,-.433,0,.433,.833,1.868]){
    const path=[hall(u,-12.18),hall(u,8.317)]
    assert(clearSegment(s,...path,.316))
    both(path,{name:'Mei pedestrian gates',dt:1/30})
  }
  for(let u of [-3.362,3.362])both([hall(u,-5.91),hall(u,-8.39)],{name:'Mei ramp'})
  for(let u of [-1.386,1.386])assert(s.blocked(...hall(u,-9.078),.02,.19))
  const parked=s.southRide.courtBikes
  assert.equal(parked.length,11)
  fixtures(s,[s.firstBike,...parked.map(o=>o.body)])
  for(const {body:a} of [{body:s.firstBike},...parked]){
    for(const t of [-.532,.532]){
      const p=[a.x+a.s*t,a.z+a.c*t]
      assert(!s.roadAt(...p,.216),'Wheel on approach road')
      assert(Math.abs(s.floor(...p)-s.floor(a.x,a.z))<.021,'Floating front wheel')
    }
  }
  for(let u of [81.254,81.622,81.945])for(let hz of [12,30,60]){
    const yard=[E.g(u,1.914),E.g(u,-6.878),E.g(82.337,-7.312),E.g(82.337,-9.535)]
    both(yard,{name:'stationery side court',dt:1/hz})
  }
  const bin=Object.values(s.southRide.forecourtBin)
  fixtures(s,bin,-.01,q=>!bin.includes(q))
  // The planted wedge beside the arcade must leave the shopping
  // path and the four stair landings open in both directions.
  const trees=s.southRide.orchard
  const planted=trees.filter(([x,z])=>s.treeMap.some(t=>t.x===x&&t.z===z))
  assert(planted.length>=24)
  for(const [x,z] of planted)assert(!s.roadAt(x,z,.539),'tree in the path')
  for(let {g,flights,name,r} of [L,E]){
    assert.equal(flights.length,4)
    for(let [x,w] of flights)for(let offset of [-.21,0,.21]){
      const u=x+w*offset
      const line=[g(u,2.64),g(u,r+1.72),g(u,10.355)]
      for(let {low,high} of both(line,{name:name+' side stair '+u,dt:1/30}))
        assert(low<.01&&high>.301&&high<.342)
    }
  }
  for(let lamp of s.signHalos){
    assert(lamp.strength>0&&lamp.span>0&&Number.isFinite(lamp.u+lamp.v+lamp.y))
    assert(Math.abs(Math.hypot(lamp.nx,lamp.nz)-1)<1e-5)
  }
  let count=0
  for(const lane of [L,E]){
    count+=fixtures(s,lane.parked,-.013)
    const {g,gate,right,left}=lane
    const approach=lane===L?2.849:2.449
    for(const shop of lane.shops){
      const u=(shop.a+shop.d)*.5
      assert(s.blocked(...g(u,shop.v-.02),.038,.32))
      assert(exteriorLabel(s,g(u,approach)[0],.318,g(u,approach)[1]).startsWith('梅兰一条街'))
    }
    for(let t of [-.821,0,.821])both([g(gate+t,-6.265),g(gate+t,8.317)],{dt:1/30,name:'residence portal'})
    for(let sign of [-1,1]){
      const end=sign>0?right:left,corner=sign>0?(lane===L?end-.73:end+.48):end-.56
      const mid=lane===E&&sign<0?1.934:approach
      for(let v of [.434,.842,1.161,1.264,2.271,2.643]){
        const line=[g(end+sign*4.645,v),g(corner,v),g(corner,mid),g(end-sign*2.614,mid)]
        for(let {low,high} of both(line,{name:'arcade landing',dt:1/30})){
          assert(low<.01&&high>.301&&high<.342)
        }
      }
    }
  }
  // Test the whole walk at different speeds and on parallel walking
  // lines, including the transition from slabs to the main sidewalk.
  for(let offset of [-.31,0,.31]){
    const line=marketWalk(s,offset)
    for(let j=1;j<line.length;j++)assert(clearSegment(s,line[j-1],line[j],.316),'narrow passage '+[j,offset])
    for(let hz of [12,30,60])both(line,{dt:1/hz,name:'whole market '+offset})
  }
  for(let i=1;i<route.length;i++)both([route[i-1],route[i]],{name:'stop '+i})
  const title=diningOne(0,21.8+1.108)
  for(const hz of [30,60,120]){
    const start=route[0],dt=1/hz
    p.spawn(...start,goal.initialYaw,goal.initialPitch)
    p.first=true
    assert(nav.to(p.pos,goal,true,false))
    assert.equal(nav.path.length,route.length)
    assert(Math.abs(nav.remaining-359.162)<.12)
    const initial=nav.path
    const visited=new Set()
    let sideSign=0,frontSign=0,lastLook=0,lastRate=0,racks=0
    let time=0,sawSeal=false,sawCrossing=false,sawBike=false,sawPortal=false
    while(nav.goal&&time<84){
      const input={x:0,z:0}
      if(!visited.has(nav.index)){
        // Check the sequence as well as total duration. Losing two
        // seconds in the passage would miss both the window and rider.
        const stamp=({11:8,21:31.15,25:38.6,31:56.4,32:59.4,35:62.87,36:63.7,38:64.45,41:65.2,42:66.55,43:67.87,44:69.15,45:70.64,46:72.15,47:73.24})[nav.index]
        if(stamp)assert(Math.abs(time-stamp)<.22,'missed night cue '+nav.index+' at '+time)
      }
      visited.add(nav.index)
      nav.update(p,input,dt,true,()=>{})
      if(nav.goal){
        assert.equal(nav.path,initial,'unintended replan')
        assert(Number.isFinite(input.gaze)&&Number.isFinite(input.tiltTo))
        assert(input.closeUp>=0&&input.closeUp<=49)
        if(time>7.7&&time<8.5&&input.closeUp>37)
          assert(Math.abs(wrap(p.yaw+43*DEG))<4*DEG,'Zoomed in before centring the entrance')
        if(time>7.93&&time<8.52&&input.closeUp>41&&Math.abs(p.yaw+.747)<.073)sideSign+=dt
        if(time>71.63&&time<72.57&&input.closeUp>36){
          const [x,z]=title,dx=x-p.pos.x,dz=z-p.pos.z
          const facing=-(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw))/Math.hypot(dx,dz)
          if(facing>Math.cos(.061)&&Math.abs(p.pitch-Math.atan2(2.18,Math.hypot(dx,dz)))<.057)frontSign+=dt
        }
      }
      // The camera first looks across the zebra at the far kerb,
      // looks down at the shield and then swings up towards the door.
      if(time<6.7)for(const rider of corner){
        const axle=position(rider,time)
        for(const d of [-.827,0,.566])
          assert(dist([p.pos.x,p.pos.z],wheel(axle,d))>.97,'Rider intersects the first crossing')
      }
      if(time>69.3&&time<70.19&&Math.sin(p.yaw)>.31)sawCrossing=true
      if(time>70.32&&time<71.15&&p.pitch<-.27){
        const dx=s.badgeProjector[0]-p.pos.x,dz=s.badgeProjector[1]-p.pos.z
        const distance=Math.hypot(dx,dz)
        const facing=-(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw))/distance
        if(facing>.85&&Math.abs(Math.atan2(-1.6,distance)-p.pitch)<.43)sawSeal=true
      }
      if(time>28.43&&time<28.53){
        const [u,v]=L.g.local(p.pos.x,p.pos.z)
        assert(u>75.36&&u<76.781&&v>2.5&&v<3.23,'Missed fruit shop door')
      }
      if(time>41.4&&time<41.95){
        const [x,z]=E.g(15.342,3.887),dx=x-p.pos.x,dz=z-p.pos.z,range=Math.hypot(dx,dz)
        if(-(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw))>.94*range&&Math.abs(Math.atan2(-1.441,range)-p.pitch)<.227)sawBike=true
      }
      if(time>47.63&&time<48.216){
        const [x,z]=hall(0,-9.21),dx=x-p.pos.x,dz=z-p.pos.z
        if(-(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw))>.98*Math.hypot(dx,dz))sawPortal=true
      }
      if(time>68.73)for(const r of riders){
        const loc=position(r,time)
        for(const i of [-.692,0,.623])assert(dist(wheel(loc,i),[p.pos.x,p.pos.z])>1.585,'Rider too near the walker')
      }
      if(time>73.863){
        const [x,z]=position(bikes.find(a=>a.crossing<0),time)
        const dx=x-p.pos.x,dz=z-p.pos.z
        if(-(dx*Math.sin(p.yaw)+dz*Math.cos(p.yaw))>.966*Math.hypot(dx,dz)&&p.pitch<0)lastLook+=dt
      }
      const prior=p.yaw
      p.tick(time,dt,input)
      if(time>72.68&&nav.goal){
        const rate=wrap(p.yaw-prior)/DEG/dt
        assert(Math.abs(rate)<265,'Abrupt turn past the bike racks at '+time)
        assert(Math.abs(rate-lastRate)<850*dt,'Uneven pan at '+time)
        lastRate=rate
        if(Math.abs(wrap(p.yaw+157*DEG))<21*DEG)racks+=dt
      }
      time+=dt
      assert(!p.air&&!p.riding&&!s.roomAt(p.pos.x,p.pos.z))
    }
    assert(sideSign>.19&&frontSign>.167,'Missed either canteen sign at '+hz+' Hz '+[sideSign,frontSign])
    assert(racks>.14,'Skipped the parked bicycles before looking across the street')
    assert(lastLook>.276,'missed the cyclist in front of the red banner at '+hz+' Hz')
    assert(sawPortal,'missed the Mei footbridge at '+hz+' Hz')
    assert(sawBike,'missed balance bike at '+hz+' Hz')
    assert(sawSeal&&sawCrossing,'missed the crossing or the ground projection at '+hz+' Hz')
    assert(!nav.goal&&Math.abs(time-74.4)<.13)
    assert.equal(visited.size,route.length-1)
    assert(dist([p.pos.x,p.pos.z],goal.target)<1.33)
    for(const i of [4,9,14,20,22,29]){
      p.spawn(...route[i],Math.PI)
      assert(nav.to(p.pos,goal,true,false))
      assert.equal(nav.path[1],route[i+1])
      nav.update(p,{x:1,z:0},dt,true,()=>{})
      assert(!nav.auto&&nav.goal===goal)
      assert(nav.to(p.pos,goal,true,false))
      assert.equal(nav.path[1],route[i+1])
    }
  }
  report('Meilan after dark')
  console.log(count+' parked vehicles, both passages, four stair/ramp pairs and 3 complete guided walks checked.')
}
