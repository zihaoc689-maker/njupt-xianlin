import assert from 'node:assert/strict'
import {groveAxis as F,groveLine as at,labStreet,walkWidth,vergeAt} from '../src/grove-plan.js'
import {places,nearest} from '../src/places.js'
import {exteriorLabel} from '../src/exterior-places.js'
import {groveTrip} from '../src/grove-walk.js'
import {groveViews} from '../src/grove-views.js'
import {Navigation} from '../src/navigation.js'
import {DEG,wrap,dist,pt} from '../src/math.js'
import {survey,fixtures} from './exterior-route.mjs'
import {stairExits} from './stair-exits.mjs'

function checkLabels(site,pins,route){
  const outdoor=pins.filter(q=>!q.indoor)
  const label=(x,z,y=site.floor(x,z))=>exteriorLabel(site,x,y,z,nearest(outdoor,x,z),site.roadAt(x,z,1.46))
  const groups=[
    ['学生事务服务中心','service-start service-lot service-fins service-turn'],
    ['保卫处','service-red'],
    ['林间小路','grove-entry grove-water grove-lamp grove-bend grove-field grove-straight grove-row grove-materials grove-end arts-square'],
    ['文科楼东侧广场','arts-stair'],
    ['文科楼','arts-west arts-bays police-way'],
    ['仙林大学城中心警务室','police-room police-bike'],
    ['文科楼南侧','police-trees'],
    ['计算机学科楼南侧','cs-bridge cs-span cs-lane cs-cross cs-glass cs-south'],
    ['学科楼花架','cs-vine cs-tower']
  ]
  const views=new Map(groups.flatMap(([name,ids])=>ids.split(' ').map(id=>[id,name])))
  assert.equal(views.size,groveViews.length)
  for(const [id,,,[u,v]] of groveViews)assert.equal(label(...pt(u,v)),views.get(id),id)
  const names=new Set(views.values())
  for(const q of route)assert(names.has(label(...q)),'Unexpected route label near '+F.local(...q))
  for(const {pos,y} of site.grove.stair.legs.slice(1))assert.equal(label(...pos,y),'文科楼室外楼梯')
  assert.equal(label(...pt(1368.1,1327.8)),'桃苑西侧','Taoyuan hedge path')
  console.log(views.size,'album positions and',route.length,'tour labels checked.')
}

export function groveRoute(ctx){
  const s=ctx.site,G=s.grove,{p,both,report}=survey(ctx)
  let checks=0
  const near=(x,y)=>Math.abs(x-y)<.002
  assert(G.hydrant&&G.hydrant.kind==='prop')
  assert.equal(G.lamps.length,11)
  assert(G.trees.length>=32&&G.cycles.length>=26&&G.parked.length>=9)
  fixtures(s,[G.hydrant,...G.lamps,...G.parked,...G.cycles,...G.trees,...G.hedges])
  fixtures(s,[...G.fixtures,...G.pergola.columns,...G.streetLights].filter(r=>r.kind!=='canopy'),
    -.01,(b,a)=>b.kind!=='canopy'&&!(a.kind==='island'&&b.kind==='tree'))
  const crossing=G.pergola.frame
  assert(G.bridge.base>19&&G.pergola.columns.length===20)
  for(let x=-17.93;x<18.7;x+=.174)for(const z of [-.944,0,.944]){
    assert(s.valid(...crossing(x,z),.37),'Blocked aisle along the trellis '+[x,z])
  }
  for(let z=-7.82;z<12.58;z+=.156)for(const x of [-.642,0,.642]){
    assert(s.valid(...crossing(x,z),.37),'Blocked entrance between the cars '+[x,z])
  }
  for(const [line,range] of [[at,walkWidth/2],[labStreet,2.091]]){
    for(let i=0,n=Math.ceil(line.lengthM/.15);i<=n;i++){
      const d=line.lengthM*i/n
      for(let j=-5;j<=5;j++){
        const g=line(d,range*j/5),pad=j===5||j===-5?.106:.33
        assert(s.valid(...g(),pad),'Walk blocked '+[d,j,F.local(...g())])
        assert(s.elevation(...g())<.003)
        if(line===at&&Math.abs(j)<5&&d>4&&d<line.lengthM-4)assert(near(s.floor(...g()),-.036),'Paving lost at '+d)
        checks++
      }
    }
  }
  for(const {rows} of [G.swale,G.meadow]){
    for(let i=1;i<rows.length-1;i++)for(const [u,v,y] of rows[i].slice(1,5)){
      assert(near(s.floor(...F(u,v)),y),'Ditch height '+[u,v,y,s.floor(...F(u,v))])
    }
  }
  const tour=groveTrip({id:'computer-south'})
  // Preserve momentum through the service apron turns and both changes of
  // paving as well as testing each individual section from a standing start.
  const whole=tour.route.filter((q,i)=>i%3===0||i===tour.route.length-1)
  for(const dt of [1/12,1/30,1/60]){
    for(const bike of [false,true]){
      const opts={bike,dt,reach:bike?.932:.305}
      const line=[...at.cuts(0,at.lengthM).filter((v,i)=>i%4===0).map(d=>at(d)()),at(at.lengthM)()]
      both(whole,{...opts,name:'full route'})
      both(line,{...opts,name:'grove'})
      both([crossing(0,12.51),crossing(0,-12.1),F(-348.518,-24.82)],{...opts,name:'trellis crossing'})
      both([crossing(-17.92,0),crossing(18.696,0)],{...opts,name:'trellis'})
      both([F(-197.627,17.212),F(-305.512,17.212),labStreet(108)(),labStreet(18)()],{...opts,name:'south lane'})
    }
  }
  stairExits(s,p,G.stair,{left:-3.756,right:3.521,near:.578,far:3.135,turn:-1.927,count:2,target:[-3.13,10.943],min:200})
  for(const [i,q] of tour.route.entries()){
    assert(s.valid(...q,.464)&&!s.roomAt(...q),'Recorded route obstructed '+F.local(...q))
    if(i>0)assert(dist(q,tour.route[i-1])<1.22)
  }
  let peak=0,duration=0
  for(const hz of [12,30,60,120]){
    const nav=new Navigation(s),dt=1/hz
    p.spawn(...tour.route[0],tour.initialYaw,tour.initialPitch)
    p.first=true
    assert(nav.to(p.pos,tour,true,false))
    const guide=nav.path
    let t=0
    while(nav.goal&&t<287){
      const cmd={x:0,z:0},old=p.yaw
      nav.update(p,cmd,dt,true,()=>{})
      p.tick(t,dt,cmd)
      t+=dt
      peak=Math.max(peak,Math.abs(wrap(p.yaw-old))/DEG/dt)
      if(nav.goal)assert(nav.auto&&nav.path===guide&&!p.air,'Grove walk diverted '+t)
    }
    assert(!nav.goal&&t>150&&t<243&&dist([p.pos.x,p.pos.z],tour.target)<1.32,'Grove travel time '+t)
    assert(!p.riding&&Math.abs(wrap(p.yaw-tour.yaw))<DEG)
    duration=t
  }
  console.log('Grove walk at 12 / 30 / 60 / 120 Hz, duration',duration.toFixed(2),'s, peak turn',peak.toFixed(2),'deg/s')
  assert(peak<48,'Sudden change of heading on the grove route')
  // Exercise ordinary map routing separately. A clear path between pins
  // could otherwise cut across the grass and the drainage hollow.
  const pins=places(ctx),pin=id=>pins.find(v=>v.id===id),nav=new Navigation(s)
  checkLabels(s,pins,tour.route)
  const ends=[pin('clinic'),pin('computer-south')]
  const pairs=[ends,[pin('security'),ends[1]]].flatMap(([a,b])=>[[a,b],[b,a]])
  const visits=groveViews.flatMap(([id,,,[u,v,yaw]])=>ends.map(b=>[{id,target:pt(u,v),yaw:yaw*DEG},b]))
  for(const group of [pairs,visits]){
    let drift=0,trips=0
    for(const hz of [12,30,60])for(const bike of [false,true])for(const [a,b] of group){
      p.spawn(...a.target,a.yaw)
      if(bike)p.toggleBike()
      assert(nav.to(p.pos,b,true,bike))
      const planned=nav.path
      let samples=0
      for(let i=0;i<hz*192&&nav.goal;i++){
        const cmd={x:0,z:0}
        nav.update(p,cmd,1/hz,true,()=>{})
        p.tick(i/hz,1/hz,cmd)
        assert(p.riding===bike&&(!nav.goal||nav.path===planned),'Grove directions interrupted '+a.id+' to '+b.id)
        const [u,v]=F.local(p.pos.x,p.pos.z)
        if(u< -51&&u> -196){
          samples++
          drift=Math.max(drift,Math.abs(v-vergeAt(u)))
        }
      }
      if(group===pairs)assert(samples>hz*7,'Skipped the grove')
      assert(!nav.goal&&dist([p.pos.x,p.pos.z],b.target)<1.41,a.id+' to '+b.id)
      trips++
    }
    console.log(trips,group===pairs?'map routes':'album departures','peak displacement from grove centreline',drift.toFixed(3),'m')
    assert(drift<walkWidth/2-.36)
  }
  report('Service centre to Computer Science')
  console.log(checks+' verge and lane checks, '+G.trees.length+' evergreens, '+G.lamps.length+' path lights')
}
