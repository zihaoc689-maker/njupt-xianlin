import assert from 'node:assert/strict'
import {E} from '../src/east-plan.js'
import {dist} from '../src/math.js'
import {launch} from './browser.mjs'

process.env.BENCH='walk/east'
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
  const started=q=>assert(q.auto&&q.goal==='post'&&q.first&&!q.riding&&q.mode===0&&q.winter&&q.left>172&&q.left<=185,JSON.stringify(q))
  started(await status())
  await page.evaluate(()=>testGame.action('eastWalk'))
  let clock=0
  for(const [t,label,place] of [
    [2.7,'lockers','东门取餐柜'],[17.5,'return','东门外'],[24.55,'reader','东门 · 人行自行车通道'],
    [37.2,'gallery','战邮路'],[50.2,'road','战邮路'],[68.7,'post','南邮仙林邮局'],
    [84.3,'awnings','快递服务中心'],[94,'finish','快递服务中心']
  ]){
    await step(t-clock);clock=t
    const q=await status()
    assert(!q.riding&&q.first&&q.winter)
    assert.equal(q.here,place,label+' '+JSON.stringify(q))
    if(t<94)assert(q.auto&&q.fov>50&&q.fov<66,JSON.stringify(q))
    else{
      assert(!q.auto&&!q.goal,JSON.stringify(q))
      assert(dist(q.xy,E(10.438,-35.835))<1.32)
    }
    await shot('east-'+label)
  }
  async function select(){
    await page.keyboard.press('m')
    if(!await page.locator('#find').isVisible())await page.locator('.mapSearch').click()
    await page.locator('#find').fill('学鼎路')
    await page.locator('[data-place="east"]').click()
    assert(await page.locator('#eastWalk').isVisible())
    for(const id of ['#dayRide','#nightWalk','#thirdRide'])assert(await page.locator(id).isHidden())
  }
  await select()
  await shot('east-map')
  await page.locator('#eastWalk').click()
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
  assert(side.look&&side.auto&&!side.riding&&side.left<paused.left-.48,JSON.stringify(side))
  assert(Math.abs(side.heading-paused.heading)>.35)
  await page.keyboard.up('Alt')
  await page.keyboard.press('v')
  await step(1.5)
  assert(!(await status()).look&&!(await status()).first)
  await page.keyboard.down('w')
  await step(.3)
  await page.keyboard.up('w')
  assert(!(await status()).auto)
  await page.setViewportSize({width:390,height:844})
  await select()
  await shot('east-map-mobile')
  await page.locator('#eastWalk').click()
  started(await status())
  await step(7)
  assert((await status()).left<177)
  await shot('east-mobile')
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
  console.log('East Gate walk, approach, reader, post office, pause, Alt, takeover and mobile launch OK.')
}finally{await browser.close()}
