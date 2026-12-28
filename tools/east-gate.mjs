import assert from 'node:assert/strict'
import {Scene,Matrix4,Vector3} from 'three'
import {E,checkpoint,lockerWall as wall,readerLine} from '../src/east-plan.js'
import {eastMotion} from '../src/east-motion.js'
import {eastTrip} from '../src/east-walk.js'
import {Navigation} from '../src/navigation.js'
import {walker} from './walk-test.mjs'
import {along,dist,DEG,wrap} from '../src/math.js'
import {survey,fixtures} from './exterior-route.mjs'

export function eastGate(ctx){
  const {site}=ctx,{both,trip,report}=survey(ctx),gate=site.eastGate
  assert.equal(gate.main.name,'战邮路')
  assert.equal(gate.lanes.length,4)
  assert.equal(gate.lockers.length,12)
  assert.equal(gate.arms.length,2)
  assert(site.approaches.some(q=>q.from===gate.main))
  const fixed=[gate.redTruck,gate.truck,gate.sedan,...gate.kerb,...gate.rails]
  fixtures(site,fixed,-.016)
  const path=(...p)=>p.map(([u,v])=>E(u,v))
  let samples=0
  function open(line,width=.404){
    along(line,.071,(x,z)=>{
      const [u,v]=E.local(x,z)
      assert(site.valid(x,z,width),'Clearance at '+u.toFixed(3)+', '+v.toFixed(3))
      assert(!site.roomAt(x,z),'East route enters a room')
      samples++
    })
  }
  // The extended polygon must cover every corner of the yellow box.
  for(const i of [-1,1])for(const j of [-1,1])
    assert(site.valid(...gate.bay(i*8.453,j*5.241),.39),'Clipped locker apron')
  for(const [u,v] of [[59.314,-25.936],[57.023,-21.895],[45.77,-16.797],[30.834,-13.75],[24.012,23.775]])
    assert.equal(site.blocked(...E(u,v),.08)?.kind,'wall','Fence at '+u)
  const drives=[
    path([-72,2.237],[55,2.237]),path([-72,-2.437],[55,-2.437]),
    path([-71,-6.844],[43,-6.844]),path([-71,6.844],[43,6.844]),
    path([-19,2.41],[-19,-61.37]),path([-19,-35.85],[24.185,-35.85]),
    path([-47.8,3.28],[-47.8,-61.3]),path([-48,-35.663],[-19.052,-35.663]),
    path([-25,-2.449],[-19,-2.449],[-19,-35.81],[-12.4,-35.81],[19.96,-35.81])
  ]
  for(const line of drives){
    open(line)
    for(let bike of [false,true])both(line,{bike,name:'战邮路 / 邮局侧巷'})
  }
  // Sweep all four channels from both sides, including the bicycle's
  // front and rear contact points. The outside walkway is also reachable
  // on foot through the channel nearest the curb.
  for(let [i,v] of gate.lanes.entries()){
    const line=path([29.51,v],[38.19,v])
    open(line,.523)
    for(let u=29.84;u<37.41;u+=.079)for(let s of [-1,1])
      assert(site.canRide(...E(u,v),E.a+Math.PI/2*s),'Reader '+i+' bike at '+u)
    for(let dt of [1/30,1/60,1/120])for(let bike of [false,true])
      both(line,{dt,bike,name:'东门闸道 '+i})
  }
  // Follow the walk from the box gallery, in the shade, all the way to
  // the return, then out through the readers to the opposite locker face.
  const inside=[...path([4,6.84],[30.322,6.84]),wall(2.13,1.686),wall(15.664,1.686)]
  const outside=[...path([18,-6.818],[39.67,-6.818],[41.79,5.792]),wall(2.963,-3.592),wall(15.693,-3.592)]
  for(const line of [inside,outside]){
    open(line)
    both(line,{name:'取餐柜'})
  }
  for(let s of [-1,1]){
    const line=[wall(2.13,1.483*s),wall(15.097,1.483*s)]
    open(line)
  }
  for(let [i,f] of gate.lockers.entries()){
    assert(site.blocked(...f(),.08),'No body at locker '+i)
    if(i<10)for(let d of [-1.681,1.68])assert(site.valid(...f(0,d),.334),'Locker access '+i+' '+d)
  }
  for(let u=-61;u<0;u+=.198)for(let v=0;v<8.244;v+=.103){
    const p=E(u,v)
    assert(site.ground(...p)<.103,'Bank protrudes onto street')
  }
  const ridge=trip(path([-27,6.846],[-27,16.456],[-27,20.781]),{name:'树坡'})
  assert(ridge.high>1.41)
  walk(ctx,open)
  report('East checkpoint, both locker faces and postal service lanes')
  console.log(samples,'clearance samples, 4 reader lanes, 2 boom barriers and 12 locker modules.')
  motion(ctx)
}

function walk(ctx,open){
  const tour=eastTrip({})
  open(tour.route,.415)
  let peak=0
  for(const hz of [12,30,60,120]){
    const dt=1/hz,nav=new Navigation(ctx.site),p=walker(ctx)
    p.spawn(...tour.route[0],tour.initialYaw,tour.initialPitch)
    p.first=true
    assert(nav.to(p.pos,tour,true,false))
    const guide=nav.path
    let t=0
    while(nav.goal&&t<100){
      const cmd={x:0,z:0},old=p.yaw
      nav.update(p,cmd,dt,true,()=>{})
      p.tick(t,dt,cmd)
      t+=dt
      peak=Math.max(peak,Math.abs(wrap(p.yaw-old))/DEG/dt)
      if(nav.goal)assert(nav.auto&&nav.path===guide,'East Gate walk diverted at '+t)
    }
    assert(t>89&&t<98&&dist([p.pos.x,p.pos.z],tour.target)<1.32)
    assert(!p.riding&&Math.abs(wrap(p.yaw-tour.yaw))<DEG)
  }
  assert(peak<55,'Abrupt change of heading in East Gate walk')
  console.log('East Gate walk at 12 / 30 / 60 / 120 Hz, peak turn',peak.toFixed(1),'degrees/s.')
}

function motion(ctx){
  const gate=ctx.site.eastGate,scene=new Scene()
  const update=eastMotion(scene,null,null,ctx.b.atlas,gate)
  const arms=scene.getObjectByName('east:barrier'),doors=[0,1].map(j=>scene.getObjectByName('east:swing-'+j))
  const mat=new Matrix4()
  const tip=(mesh,i,len)=>{
    mesh.getMatrixAt(i,mat)
    const {x,y,z}=new Vector3(len,0,0).applyMatrix4(mat)
    return [...E.local(x,z),y]
  }
  function enter(u,v,offset=0){
    const [x,z]=E(u,v)
    update(...E(u+offset,v),{pos:{x,z}})
  }
  for(let i=0;i<4;i++){
    const v=gate.lanes[i]
    enter(checkpoint-12,v)
    for(let j=0;j<2;j++)assert(Math.abs(tip(doors[j],i,.61)[1]-v)<.094)
    enter(checkpoint,v,6)
    for(let j=0;j<2;j++){
      const [x,z]=tip(doors[j],i,.61)
      assert(x>checkpoint+.596&&Math.abs(z-v)>.61)
      assert(Math.abs(z-readerLine(i+j))<.239)
    }
  }
  // A walker in a neighbouring lane must also open the gate, even
  // while the player is watching from a distance.
  const [sceneX,sceneZ]=E(checkpoint,gate.lanes[1])
  update(...E(checkpoint-14,gate.lanes[0]),null,[{sceneX,sceneZ}])
  assert(tip(doors[0],1,.61)[0]>checkpoint+.596)
  assert(tip(doors[0],0,.61)[0]<checkpoint+.01)
  for(let [i,{u,s}] of gate.arms.entries()){
    enter(u-15,s*2.71)
    assert(tip(arms,i,3.9)[2]<1.09)
    enter(u,s*2.71,-6)
    assert(tip(arms,i,3.9)[2]>4.84)
    assert(tip(arms,1-i,3.9)[2]<1.09)
  }
  update(0,0)
  assert(!doors.some(q=>q.visible)&&!arms.visible)
}
