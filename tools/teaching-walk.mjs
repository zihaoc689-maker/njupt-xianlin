import {hall100,lectureDoors,courtDoors,halls,northRooms,greenEntry,annexRooms,fourthOpening,fourthBay,eastCore,westCore,terracePortal} from '../src/teaching-plan.js'
import {launch} from './browser.mjs'
import assert from 'node:assert/strict'

process.env.BENCH='walk/teach1'
const {page,browser,shot,errors,requests}=await launch({w:1280,h:720,offline:true})
try{
  const state=()=>page.evaluate(()=>{
    const g=testGame,p=g.player,w=g.world.weather
    return {auto:g.nav.auto,goal:g.nav.goal?.id,remain:g.nav.remaining,xy:[p.pos.x,p.pos.z],
      here:g.here,inside:g.indoor,first:p.first,winter:w.winter,mode:w.mode,free:p.freeLook,
      mirror:w.u.uHallPlane.value.y,ride:p.riding,quality:g.prefs.quality}
  })
  const step=seconds=>page.evaluate(sec=>{
    const g=testGame
    for(let i=0;i<Math.round(sec*30);i++)g.step(1/30,false)
    g.render(1.75)
  },seconds)
  // The route times in the guide are rounded to whole seconds. Measure
  // the actual stop and its position, including the pause/resume runs.
  async function finishWalk(key,elapsed,expected){
    const end=await page.evaluate(limit=>{
      const g=testGame,[x,z]=g.nav.goal.target,p=g.player
      let n=0
      while(g.nav.goal&&n<limit){
        g.step(1/30,false)
        n++
      }
      const distance=Math.hypot(p.pos.x-x,p.pos.z-z)
      for(let j=0;j<15;j++)g.step(1/30,false)
      const rest=p.pos.clone()
      for(let j=0;j<9;j++)g.step(1/30,false)
      g.render(1.75)
      return {distance,drift:rest.distanceTo(p.pos),time:n/30}
    },Math.ceil((expected+1.5-elapsed)*30))
    const total=elapsed+end.time
    assert(Math.abs(total-expected)<1.5,key+' duration '+total)
    assert(end.distance<1.32&&end.drift<.025,key+' did not stop at the exit '+JSON.stringify(end))
    console.log(key,'arrived in',total.toFixed(2),'s,',end.distance.toFixed(3),'m from exit')
  }
  const action=q=>page.evaluate(q=>testGame.action(q),q)
  async function choose(id,search){
    await page.keyboard.press('m')
    if(!await page.locator('#find').isVisible())await page.locator('.mapSearch').click()
    await page.locator('#find').fill(search)
    await page.locator('[data-place="'+id+'"]').click()
    await page.locator('#schoolWalk').waitFor()
  }
  await page.evaluate(()=>testGame.manual())
  const initial=await state()
  assert(initial.auto&&initial.goal==='teach1'&&initial.mode===2&&initial.first)
  await action('quality2')
  for(const [key,id,search,times] of [
    ['teach1','teach1','第一教学楼',[[6,'旗厅'],[22,'北廊'],[36,'西厅'],[50,'南廊'],[72]]],
    ['teach2','teach2','知行楼',[[7,'东厅'],[21,'北廊'],[56,'北廊'],[59,'西梯厅'],[88,'西厅'],[127,'露台'],[160,'东厅'],[175]]],
    ['teach3','class','阶梯教室',[[7,'东厅'],[43,'露台'],[79,'西厅'],[93,'南廊'],[168]]],
    ['teach4','gym4','教学楼四',[[10,'东厅'],[43,'健身厅'],[50,'健身厅'],[57,'北廊'],[63,'西梯厅'],[66,'西梯厅'],[88,'西厅'],[115,'西梯厅'],[117,'西梯厅'],[123,'露台'],[143,'梯厅'],[150,'南廊'],[173]]],
    ['link','between23','教二教三',[[13],[34],[38],[41],[44],[54],[62],[68],[76],[129]]]
  ]){
    await choose(id,search)
    const preview=await page.evaluate(()=>[testGame.map.preview?.key,testGame.map.zoom,
      testGame.map.points.filter(q=>q.p.indoor).map(q=>q.p.id)])
    assert.equal(preview[0],key)
    assert(preview[1]>2.55)
    if(key==='teach2')assert(preview[2].includes('study2')&&preview[2].includes('rear2'))
    await shot('night-map-'+key)
    assert.equal(await page.locator('#schoolWalk').getAttribute('data-do'),'school-'+key)
    await page.locator('#schoolWalk').click()
    const start=await state()
    assert(start.auto&&start.first&&!start.ride&&start.winter&&start.mode===2,key+' start')
    let current=0
    for(const [sec,expected] of times){
      const last=sec===times.at(-1)[0]
      if(last)await finishWalk(key,current,sec)
      else await step(sec-current)
      current=sec
      const s=await state()
      console.log(key,sec,s.here,Math.round(s.remain),s.inside?'inside':'outside')
      if(expected)assert(s.here.includes(expected),s.here+' / '+expected)
      if(expected&&expected!=='露台')assert(s.mirror>.51&&s.inside)
      if(!last)assert(s.auto&&s.first&&!s.ride&&s.mode===2)
      else assert(!s.auto&&!s.goal&&!s.inside)
      await shot(key+'-walk-'+sec)
      if(last){
        await page.keyboard.down('w')
        await step(.43)
        await page.keyboard.up('w')
        const manual=await state()
        assert(!manual.auto&&!manual.goal&&Math.hypot(manual.xy[0]-s.xy[0],manual.xy[1]-s.xy[1])>.25,key+' manual exit')
      }
      if(key==='teach2'&&(sec===7||sec===21)||key==='link'&&(sec===68||sec===76)){
        await page.keyboard.press('g')
        await step(.43)
        assert(!(await state()).auto)
        await page.keyboard.down('Alt')
        await step(.11)
        assert((await state()).free)
        await page.keyboard.up('Alt')
        await page.keyboard.press('g')
        await step(.07)
        const next=await state()
        assert(next.auto&&!next.free&&Math.abs(next.remain-s.remain)<1.25)
      }
    }
  }
  await action('school-teach3');await step(21)
  await page.keyboard.down('w');await step(.13);await page.keyboard.up('w')
  assert(!(await state()).auto)
  await action('cycle');await step(.1)
  assert(!(await state()).ride)
  await action('quality0');await step(.2)
  assert.equal((await state()).mirror,0)
  await action('quality1');await step(.2)
  assert((await state()).mirror>.5)
  for(const [id,name] of [['lobby1','教一'],['study100','2-100'],['study2','自习教室'],['rear3','教三'],['gym4','教四']]){
    await choose(id,name)
    await page.locator('#direct').click()
    await step(.15)
    const s=await state()
    assert(s.inside&&s.here.includes(name)&&!s.ride,JSON.stringify(s))
  }
  // The inset doorway, not a click or a change of viewing angle, opens
  // the two leaves. The other entrance must stay closed throughout.
  await choose('study100','2100')
  assert.equal(await page.locator('#schoolWalk').getAttribute('data-do'),'school-link')
  await page.locator('#direct').click()
  await step(.2)
  assert((await state()).inside)
  await action('first')
  const inspect=([x,z],yaw=-90)=>page.evaluate(([x,z,yaw])=>{
    const g=testGame,p=g.player
    p.spawn(x,z,yaw*Math.PI/180,-.078)
    for(let j=0;j<5;j++)g.step(1/30,false)
    p.pose(g.t,3);g.render(1.6)
    return ['frame -1','frame 1','glass -1','glass 1'].map(name=>{
      const mesh=g.world.scene.getObjectByName('2-100 '+name)
      const matrix=mesh.instanceMatrix.array
      return [Math.abs(matrix[0]),Math.abs(matrix[16])]
    })
  },[x,z,yaw])
  for(const [i,d] of hall100.doors.entries()){
    const outside=hall100.g(d,2.718)
    const shut=await inspect(outside)
    assert(shut.every(([a,b])=>a<.01&&b<.01))
    assert.deepEqual(await inspect(outside,83),shut)
    await inspect(outside)
    await page.keyboard.down('w')
    await step(1.32)
    await page.keyboard.up('w')
    const [x,z]=(await state()).xy
    const opened=await inspect([x,z])
    assert(opened.every(q=>q[i]>.98&&q[1-i]<.01),JSON.stringify({i,x,z,opened}))
    await shot('study100-door-'+i)
    await page.keyboard.down('w')
    await step(2)
    await page.keyboard.up('w')
    const inside=await state()
    assert(inside.inside&&inside.here.includes('2-100'))
    assert.deepEqual(await inspect(inside.xy,90),shut)
  }
  for(const [j,v] of [-4.844,-14.067,-26.142].entries()){
    const xy=hall100.g(hall100.aisles[1],v)
    await inspect(xy)
    await page.keyboard.press('e');await step(.31)
    const occupied=await page.evaluate(()=>testGame.player.bench?.hall100)
    assert(occupied)
    await shot('study100-seat-'+j)
    await page.keyboard.press('e');await step(.23)
    const [x,z]=(await state()).xy
    assert(Math.hypot(x-xy[0],z-xy[1])<.01)
  }
  // Walk straight through both navy doors from the passage. Turning
  // around or opening one pair must not animate its neighbour.
  for(const [i,u] of lectureDoors.doors.entries()){
    const at=async(t,yaw=0)=>{
      await inspect(lectureDoors.g(u,t),yaw)
      return page.evaluate(()=>[-1,1].map(s=>{
        const m=testGame.world.scene.getObjectByName('Boya frame '+s).instanceMatrix.array
        return [Math.abs(m[0]),Math.abs(m[16])]
      }))
    }
    const shut=await at(1.671)
    assert(shut.every(row=>row.every(v=>v>.99)))
    assert.deepEqual(await at(1.671,-91),shut)
    const open=await at(.483)
    assert(open.every(row=>row[i]<.01&&row[1-i]>.99))
    await shot('boya-door-'+i)
    await page.keyboard.down('w');await step(.953);await page.keyboard.up('w')
    const inside=await state()
    assert(inside.inside&&inside.here.includes('教室'),JSON.stringify(inside))
    await at(-1.592,180)
    await page.keyboard.down('w');await step(1.383);await page.keyboard.up('w')
    const back=await state()
    assert(back.inside&&back.here.includes('南廊'),JSON.stringify(back))
  }
  // The three glass pairs between the gym and terrace are independent.
  for(const [i,u] of courtDoors.doors.entries()){
    const at=async(t,yaw=0)=>{
      await inspect(courtDoors.g(u,t),yaw)
      return page.evaluate(()=>['glass -1','glass 1','frame -1','frame 1'].map(n=>{
        const m=testGame.world.scene.getObjectByName('Fourth court '+n).instanceMatrix.array
        return [Math.abs(m[0]),Math.abs(m[16]),Math.abs(m[32])]
      }))
    }
    const shut=await at(2.52)
    assert(shut.every(row=>row.every(v=>v>.99)))
    assert.deepEqual(await at(2.52,73),shut)
    const open=await at(.546)
    assert(open.every(row=>row.every((v,j)=>j===i?v<.01:v>.99)))
    await page.keyboard.down('w');await step(1.361);await page.keyboard.up('w')
    const visit=await state()
    assert(visit.inside&&visit.here.includes('健身厅'),JSON.stringify(visit))
    assert.deepEqual(await at(-3.883,180),shut)
    await at(-1.785,180)
    await page.keyboard.down('w');await step(1.744);await page.keyboard.up('w')
    const leave=await state()
    assert(!leave.inside&&leave.xy[1]>courtDoors.g.z+.5,JSON.stringify(leave))
  }
  for(const v of [14.467,15.338]){
    const xy=halls[4].f(-82.783,v)
    await inspect(xy,-90)
    await page.keyboard.press('e');await step(.31)
    const {z:seatZ,seatDrop}=await page.evaluate(()=>testGame.player.bench||{})
    assert(Math.abs(seatZ-xy[1])<.032&&seatDrop>0)
    await shot(v<15?'night-teach4-seat':'night-teach4-low-seat')
    await page.keyboard.press('e');await step(.19)
    const back=await state()
    assert(!await page.evaluate(()=>!!testGame.player.bench))
    assert(Math.hypot(back.xy[0]-xy[0],back.xy[1]-xy[1])<.012)
  }
  for(const {leaves,extra,h} of annexRooms){
    const yaw=leaves.g.a*180/Math.PI
    for(const [index,u] of leaves.doors.entries()){
      const at=async(t)=>{
        await inspect(leaves.g(u,t),yaw)
        return page.evaluate(([prefix,n])=>['frame -1','glass 1'].map(k=>{
          const a=testGame.world.scene.getObjectByName(prefix+k).instanceMatrix.array
          return Array.from({length:n},(_,j)=>Math.abs(a[j*16]))
        }),['Side '+h.id+(extra?' B ':' A '),leaves.doors.length])
      }
      assert((await at(2.287)).every(row=>row.every(v=>v<.01)))
      assert((await at(.41)).every(row=>row.every((v,j)=>j===index?v>.99:v<.01)))
      await page.keyboard.down('w');await step(.868);await page.keyboard.up('w')
      const visit=await state()
      assert(visit.inside&&visit.here.includes('教室'),JSON.stringify(visit))
      await inspect(leaves.g(u,-1.823),yaw+180)
      await page.keyboard.down('w');await step(1.444);await page.keyboard.up('w')
      const leave=await state()
      assert(leave.inside&&leave.here.endsWith('侧厅'),JSON.stringify(leave))
    }
  }
  // The east foyer glass must not leak its avatar or shadow state into
  // the main scene. Turn away, go to low quality and switch to third person.
  const mirror=async(first,quality,angle)=>page.evaluate(([first,quality,angle])=>{
    const g=testGame,p=g.player,site=g.world.site
    g.action('quality'+quality);g.action(first?'first':'third')
    p.spawn(site.foyerMirror.frame.x-.251,site.foyerMirror.h.z+10.717,angle*Math.PI/180,-.157)
    g.step(1/30,false);p.pose(g.t,3);g.render(2)
    const avatar=p.avatars[p.style].root
    return [g.world.scene.getObjectByName('teaching-foyer-mirror').visible,
      avatar.visible,avatar.parent===g.world.scene,g.renderer.getRenderTarget()===null]
  },[first,quality,angle])
  assert.deepEqual(await mirror(true,2,178),[true,false,true,true])
  await shot('night-teach2-mirror')
  assert.deepEqual(await mirror(true,0,178),[false,false,true,true])
  assert.deepEqual(await mirror(true,1,0),[false,false,true,true])
  assert.deepEqual(await mirror(false,1,178),[true,true,true,true])
  const pane=async(quality,turn)=>page.evaluate(([quality,turn])=>{
    const g=testGame,p=g.player,q=g.world.site.qiushiWindow.frame
    g.action('quality'+quality);g.action('first')
    p.spawn(...q(0,3.136),q.a+turn*Math.PI,-.056)
    g.step(1/30,false);p.pose(g.t,3);g.render(2)
    return ['qiushi-north-window','teaching-foyer-mirror'].map(n=>g.world.scene.getObjectByName(n).visible)
  },[quality,turn])
  assert.deepEqual(await pane(2,0),[true,false])
  await shot('night-teach1-window')
  assert.deepEqual(await pane(1,1),[false,false])
  assert.deepEqual(await pane(0,0),[false,false])
  assert.deepEqual(await mirror(true,2,178),[true,false,true,true])
  // Run both passages under live keyboard input and turn back from the
  // lower stair landing. The frame, jamb and visible door leaves must
  // agree with the walkable width in both directions.
  await action('quality1')
  await action('first')
  const forward=async(from,yaw,sec)=>{
    await inspect(from,yaw)
    await page.keyboard.down('w')
    await step(sec)
    await page.keyboard.up('w')
    return state()
  }
  for(const [i,room] of northRooms.entries()){
    const inside=await forward(room.entry,0,1.457)
    assert(inside.inside&&inside.here.includes(room.label)&&inside.xy[1]<room.door.z-1.135,JSON.stringify(inside))
    await shot('night-teach2-class-'+(i+1))
    const back=await forward(inside.xy,180,1.405)
    assert(back.inside&&back.here.includes('北廊')&&!back.here.includes('教室')&&back.xy[1]>room.door.z+1.03)
  }
  const landing=await forward(greenEntry(-.514,1.873),0,1.403)
  assert(landing.inside&&landing.here.includes('西梯厅'),JSON.stringify(landing))
  const through=await forward(landing.xy,90,1.422)
  assert(through.inside&&through.xy[0]< -130.081,JSON.stringify(through))
  for(const h of halls.slice(2))for(const x of [eastCore,westCore]){
    const s=x===eastCore?-1:1
    for(const k of [terracePortal,11.091]){
      const z=-h.side*k
      const out=await forward(h.f(x+s*2.459,z),-90*s,1.925)
      assert(!out.inside&&s*(out.xy[0]-x)>5.93,'Terrace exit '+[h.id,x,k,out.xy])
      const back=await forward(out.xy,90*s,1.927)
      assert(back.inside&&s*(back.xy[0]-x)<2.892,'Terrace entry '+[h.id,x,k,back.xy])
    }
  }
  for(const h of halls.slice(2,4)){
    const enter=await forward(h.f(-83.318,h.side*14.029),90,2.295)
    assert(enter.inside&&enter.xy[0]< -87.766,h.name+' stair door '+[enter.here,...enter.xy])
    const back=await forward(enter.xy,h.side===1?0:180,1.468)
    assert(back.inside&&Math.abs(back.xy[1]-h.z)<11.67,h.name+' stair turn '+[back.here,...back.xy])
  }
  const threshold=halls[4].z+fourthOpening.z
  const alcove=await forward(halls[4].f(fourthOpening.x,-11.12),180,1.62)
  assert(alcove.inside&&alcove.here.includes('北廊')&&alcove.xy[1]>threshold+.891&&
    alcove.xy[1]<threshold+fourthOpening.depth-.269,'Fourth bright doorway '+JSON.stringify(alcove))
  const return4=await forward(alcove.xy,0,1.26)
  assert(return4.inside&&Math.abs(return4.xy[1]-halls[4].z+11.12)<.47,JSON.stringify(return4))
  // The recess glimpsed at 34.5 s in 4 runs north to a closed pair.
  // Walk up to the glass and back down the same unobstructed strip.
  const axis=fourthBay.left+fourthBay.width/2
  const stop=halls[4].z+fourthBay.front-fourthBay.depth
  const recess=await forward(halls[4].f(axis,-11.12),0,3.54)
  assert(recess.inside&&recess.here.includes('侧廊')&&recess.xy[1]>stop+.27&&recess.xy[1]<stop+.53,
    'Fourth side passage '+JSON.stringify(recess))
  await shot('night-teach4-glass')
  const crossing=await forward(recess.xy,180,2.76)
  assert(crossing.inside&&crossing.here.includes('西梯厅')&&Math.abs(crossing.xy[1]-halls[4].z+11.12)<.502,
    'Fourth side passage return '+JSON.stringify(crossing))
  const stairWindow=async(quality,angle,dist)=>page.evaluate(([quality,angle,dist])=>{
    const g=testGame,p=g.player,q=g.world.site.fourthWindow.frame
    g.action('quality'+quality);g.action('first')
    p.spawn(...q(1.937,dist),q.a+angle*Math.PI,-.044)
    g.step(1/30,false);p.pose(g.t,3);g.render(2)
    return ['fourth-landing-glass','qiushi-north-window','teaching-foyer-mirror'].map(n=>g.world.scene.getObjectByName(n).visible)
  },[quality,angle,dist])
  assert.deepEqual(await stairWindow(2,0,1.663),[true,false,false])
  await shot('night-teach4-window')
  assert.deepEqual(await stairWindow(1,1,1.914),[false,false,false])
  assert.deepEqual(await stairWindow(1,1,-3.066),[false,false,false])
  assert.deepEqual(await stairWindow(0,0,1.793),[false,false,false])
  // The two barred end windows use the same target as the mirror.
  // A player walking past the stair should only see the facing pane.
  const returnWindow=async(hall,distance,turn,quality)=>page.evaluate(([id,dist,angle,level])=>{
    const g=testGame,p=g.player,panes=g.world.site.landingGlass
    const q=panes.find(p=>p.h.id===id).frame
    g.action('quality'+level);g.action('first')
    p.spawn(...q(0,dist),q.a+angle*Math.PI,-.047)
    g.step(1/30,false);p.pose(g.t,3);g.render(2)
    return [2,3].map(i=>g.world.scene.getObjectByName('landing-window-'+i).visible)
  },[hall,distance,turn,quality])
  for(const id of [2,3]){
    assert.deepEqual(await returnWindow(id,7.425,0,2),[id===2,id===3])
    await shot('night-teach'+id+'-landing')
    assert.deepEqual(await returnWindow(id,4.721,1,1),[false,false])
    assert.deepEqual(await returnWindow(id,13.128,0,1),[false,false])
    assert.deepEqual(await returnWindow(id,5.271,0,0),[false,false])
  }
  await action('quality2')
  // The green-striped door and the mat entrance each have one parked
  // panel. At the two doors in 4 both panes are closed until approached.
  const leaves=await page.evaluate(()=>{
    const g=testGame,p=g.player
    return g.world.site.passageDoors.map(({g:door,title,held})=>{
      function observe(v,yaw){
        p.spawn(...door(0,v),door.a+yaw,-.027)
        g.step(1/60,false)
        p.pose(g.t,1)
        g.render(.3)
        return [-1,1].map(s=>{
          const panel=g.world.scene.getObjectByName(title+' frame '+s)
          const glass=g.world.scene.getObjectByName(title+' glass '+s)
          const a=panel.instanceMatrix.array,b=glass.instanceMatrix.array
          if(!panel.visible||!glass.visible||!a.every((x,i)=>x===b[i]))throw Error(title+' detached glass')
          // These four openings face east or west.
          return +Math.abs(a[0]).toFixed(3)
        })
      }
      return {title,held,rest:observe(2.377,0),look:observe(2.377,2.19),
        part:observe(1.157,0),inside:observe(-.315,0),outside:observe(.295,0),
        shut:observe(-3.358,Math.PI)}
    })
  })
  assert.equal(leaves.length,4)
  for(const {title,held,rest,look,part,inside,outside,shut} of leaves){
    assert.deepEqual(rest,look,title+' responds to yaw')
    assert.deepEqual(rest,shut,title+' did not return')
    for(const [j,s] of [-1,1].entries()){
      assert(held===s?rest[j]>.99:rest[j]<.01,title+' initial position')
      assert(held===s?part[j]>.99:part[j]>.12&&part[j]<.99,title+' partial opening')
      assert(inside[j]>.99&&outside[j]>.99,title+' threshold')
    }
  }
  await page.setViewportSize({width:390,height:844})
  await choose('teach3','三教')
  await shot('night-map-mobile')
  await page.locator('#schoolWalk').click()
  await step(14)
  const mobile=await state()
  assert(mobile.auto&&mobile.first&&mobile.here.includes('教三'))
  await shot('night-aisle-mobile')
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
}finally{await browser.close()}
