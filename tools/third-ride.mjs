import assert from 'node:assert/strict'
import {thirdEntry,thirdSouth} from '../src/blocks.js'
import {dist} from '../src/math.js'
import {launch} from './browser.mjs'

process.env.BENCH='ride/third'
const {browser,page,shot,errors,requests}=await launch({w:1360,h:765,offline:true})
try{
  await page.evaluate(()=>testGame.manual())
  const status=()=>page.evaluate(()=>{
    const {nav,player:p,world,here,camera}=testGame
    return {first:p.first,mode:world.weather.mode,winter:world.weather.winter,
      here,look:p.freeLook,riding:p.riding,heading:p.viewYaw,fov:camera.fov,
      auto:nav.auto,goal:nav.goal?.id,left:nav.remaining,speed:p.speed,xy:[p.pos.x,p.pos.z]}
  })
  const step=seconds=>page.evaluate(t=>{
    const g=testGame
    for(let j=0;j<Math.round(t*30);j++)g.step(1/30,false)
    g.render(1.2)
  },seconds)
  const started=q=>assert(q.auto&&q.goal==='south3'&&q.first&&q.riding&&q.mode===0&&q.winter&&q.left>465&&q.left<=485,JSON.stringify(q))
  started(await status())
  await page.evaluate(()=>testGame.action('thirdRide'))
  let clock=0
  for(const [t,label] of [[5,'market'],[9.6,'south'],[25.4,'east'],[42,'north'],[45.8,'arches'],[47.7,'turn'],[54.3,'pickup'],[58.6,'west'],[77.35,'finish']]){
    await step(t-clock);clock=t
    const q=await status()
    assert(q.riding&&q.first&&q.winter)
    if(t===25.4)assert.equal(q.here,'南三食堂 · 桃李路')
    if(t>=42&&t<=47.7)assert.match(q.here,/鼎山北路/)
    if(t===58.6)assert.equal(q.here,'南三食堂 · 西侧停车场')
    if(t<77)assert(q.auto&&q.fov>53&&q.fov<61,JSON.stringify(q))
    else{
      assert(!q.auto&&!q.goal&&q.here.includes('青春路入口'),JSON.stringify(q))
      assert(dist(q.xy,thirdSouth(0,8.52))<1)
    }
    await shot('third-'+label)
  }
  async function select(){
    await page.keyboard.press('m')
    if(!await page.locator('#find').isVisible())await page.locator('.mapSearch').click()
    await page.locator('#find').fill('南三食堂')
    await page.locator('[data-place="south3"]').click()
    assert(await page.locator('#thirdRide').isVisible())
    for(const id of ['#dayRide','#nightWalk'])assert(await page.locator(id).isHidden())
  }
  await select()
  await shot('third-map')
  await page.locator('#thirdRide').click()
  started(await status())
  await step(9.35)
  await page.keyboard.press('g')
  const paused=await status()
  assert(!paused.auto&&paused.speed===0)
  await step(.5)
  assert.deepEqual(paused.xy,(await status()).xy)
  await page.keyboard.press('g')
  await page.keyboard.down('Alt')
  await page.evaluate(()=>testGame.player.look(.93,.13))
  await step(.5)
  const side=await status()
  assert(side.look&&side.auto&&side.riding&&side.left<paused.left-1)
  assert(Math.abs(side.heading-paused.heading)>.35)
  await page.keyboard.up('Alt')
  await page.keyboard.press('v')
  await step(1.5)
  assert(!(await status()).look&&!(await status()).first)
  await page.keyboard.down('w')
  await step(.3)
  await page.keyboard.up('w')
  assert(!(await status()).auto)
  // The winter windbreak should open on both sides without swallowing
  // the avatar, then fold back into place. In spring it is removed.
  const screens=await page.evaluate(({arrival,yaw})=>{
    const g=testGame,p=g.player
    g.travel(g.get('south3'))
    const mesh=g.world.scene.getObjectByName('third-winter-screens')
    const spacing=()=>{
      g.step(.1)
      if(!mesh.visible)return null
      const a=mesh.instanceMatrix.array
      return Math.hypot(a[44]-a[92],a[46]-a[94])
    }
    const closed=spacing()
    p.spawn(...arrival,yaw,0)
    const open=spacing()
    g.travel(g.get('south3'))
    const again=spacing()
    g.action('season0')
    return {closed,open,again,spring:spacing()}
  },{arrival:thirdEntry(0,1.53),yaw:thirdEntry.a})
  assert(screens.closed>.54&&screens.closed<.56&&screens.open>3.7&&screens.closed===screens.again&&screens.spring===null,JSON.stringify(screens))
  await page.setViewportSize({width:390,height:844})
  await select()
  await shot('third-map-mobile')
  await page.locator('#thirdRide').click()
  started(await status())
  await step(7)
  assert((await status()).left<453)
  await shot('third-mobile')
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
  console.log('Third Canteen ride, four facades, pause, Alt, takeover, winter screens and mobile launch OK.')
}finally{await browser.close()}
