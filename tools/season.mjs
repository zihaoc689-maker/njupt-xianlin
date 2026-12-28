// Exercise the shipped settings panel and scene together. The winter
// override from a photo must not silently change the next ordinary visit.
import {launch} from './browser.mjs'
import {rideStops} from '../src/visits.js'
import {pt,DEG} from '../src/math.js'
import assert from 'node:assert/strict'
import {pathToFileURL} from 'node:url'
const {page,browser,requests,errors,shot}=await launch({w:1224,h:700})
try{
  const saved=()=>page.evaluate(()=>JSON.parse(localStorage.getItem('NJUPT-xianlin-v1')||'{}').winter)
  const choice=async n=>{
    await page.keyboard.press('o')
    await page.locator('#config [data-do="season'+n+'"]').click()
    assert.equal(await page.locator('#config [data-do="season'+n+'"]').getAttribute('aria-pressed'),'true')
    if(n)await shot('winter-settings')
    await page.locator('#config .primary').click()
    assert.equal(await saved(),!!n)
  }
  const move=async id=>{
    const [u,v,yaw,pitch,,,,,,lower]=rideStops.find(r=>r[0]===id)[3]
    await page.evaluate(([x,z,a,b,feet])=>{
      const g=testGame,p=g.player
      g.manual()
      p.spawn(x,z,a,b,feet?0:Infinity)
      p.first=true
      g.action('time0')
      p.pose(g.t,4);g.render(3)
    },[...pt(u,v),yaw*DEG,pitch*DEG,lower])
  }
  const inspect=async()=>page.evaluate(()=>{
    const g=testGame,p=g.player,w=g.world,gl=g.renderer.getContext()
    g.step(.016,false);g.render(3)
    const geo=w.scene.children.filter(m=>m.userData.dormant).map(m=>m.geometry)
    const treeCount=geo.filter(m=>m.name.includes('-winter-')).length
    const buds=w.parts.filter(o=>o.mesh.geometry.name.startsWith('spring-leaf-'))
    const crowns=buds.filter(o=>o.mesh.visible).map(o=>o.mesh.id)
    const aligned=buds.every(o=>o.flowering&&o.mesh.customDepthMaterial&&o.mesh.material===w.weather.crown)
    const curtain=w.scene.children.find(m=>m.geometry?.name==='library-winter-screens')
    return {winter:w.weather.winter,mode:w.weather.mode,cold:w.weather.u.uWinter.value,curtain:curtain?.visible,
      treeCount,crowns,aligned,reused:geo.map(m=>m.uuid),riding:p.riding,first:p.first,location:p.pos.toArray(),error:gl.getError()}
  })
  await move('library-rainbow')
  const spring=await inspect()
  assert(!spring.winter&&!spring.curtain&&!spring.treeCount)
  assert(spring.crowns.length>0&&spring.aligned)
  await choice(1)
  const winter=await inspect()
  assert(winter.winter&&winter.curtain&&winter.treeCount>=3&&winter.cold===1)
  assert.equal(winter.crowns.length,0)
  assert.deepEqual(winter.location,spring.location)
  await page.keyboard.press('t')
  assert.equal((await inspect()).mode,1)
  await choice(0)
  const again=await inspect()
  assert(!again.curtain&&!again.treeCount&&!again.winter&&again.cold===0)
  assert(again.crowns.length>0&&again.aligned)
  assert.equal(again.mode,1)
  assert.equal(again.error,0)
  // Evening sun adds off-screen shadow casters. Compare the exact set of
  // visible crowns with the same camera AND sun direction as the first draw.
  await page.evaluate(()=>testGame.action('time0'))
  assert.deepEqual((await inspect()).crowns,spring.crowns)
  await move('low-stand')
  assert(await page.evaluate(()=>{testGame.player.toggleBike();testGame.refresh();return testGame.player.riding}))
  const under=await inspect()
  await choice(1)
  const bike=await inspect()
  assert(bike.riding&&bike.first&&bike.error===0&&bike.location[1]<.1)
  assert.deepEqual(bike.reused,winter.reused)
  assert.deepEqual(bike.location,under.location)
  const wait=async()=>{
    await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',null,{timeout:60000})
    await page.locator('#boot').waitFor({state:'hidden'})
  }
  await page.reload();await wait()
  assert((await inspect()).winter)
  const url=pathToFileURL('.test/game.html').href
  await page.goto('about:blank')
  await page.goto(url+'#visit/wisteria');await wait()
  const visit=await inspect()
  assert.equal(visit.winter,false)
  assert.equal(await saved(),true)
  assert.equal(visit.error,0)
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
  console.log('Season persisted. Original location and ride state retained. Winter door screens, '+winter.treeCount+' tree buffers and per-photo override verified.')
}finally{await browser.close()}
