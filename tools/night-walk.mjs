import assert from 'node:assert/strict'
import {launch} from './browser.mjs'
const {browser,page,shot,errors,requests}=await launch({w:1376,h:774})
try{
  await page.evaluate(()=>testGame.manual())
  await page.locator('#mini').click()
  await page.locator('#find').fill('梅兰一条街')
  await page.locator('[data-place="meilan"]').click()
  const control=page.locator('#nightWalk')
  assert(await control.isVisible())
  await shot('night-map')
  await control.click()
  const status=()=>page.evaluate(()=>{
    const g=testGame,{nav:n,player:p}=g
    return {first:p.first,auto:n.auto,winter:g.world.weather.winter,time:g.world.weather.mode,
      route:n.path?.length,goal:n.goal?.id,remaining:n.remaining,here:g.here,index:n.index}
  })
  const start=await status()
  console.log(start)
  assert(start.first&&start.auto&&start.winter&&start.goal==='south1'&&start.time===2)
  assert(Math.abs(start.remaining-359.162)<.12)
  const walk=seconds=>page.evaluate(dt=>{
    const g=testGame
    for(let j=0;j<Math.round(dt*30);j++)g.step(1/30,false)
    g.render(3)
  },seconds)
  let elapsed=0
  for(const time of [2,3.8,6,7.8,9.3,11.1,15.4,17.4,20,21.6,25.4,27.9,33,34.9,37.8,42.5,44.3,45.3,49,51.3,54,55.7,58.75,60.43,62.6,63.8,65.2,67.6,69.5,70.5,71.1,72.2,73.6,75.4]){
    await walk(time-elapsed);elapsed=time
    const s=await status()
    console.log(time,s.here,s.index,Math.round(s.remaining))
    if(time===3.8||time===70.5){
      // The preloaded shadow texture must not show up on the far end of
      // the walk. At the crest the moving riders and player need it again.
      const beam=await page.evaluate(()=>{
        const g=testGame,{u}=g.world.weather
        return {on:u.uShadowDisc.value>0,width:u.uBeamMask.value?.image.width,
          error:g.renderer.getContext().getError()}
      })
      assert.equal(beam.on,time===70.5)
      if(beam.on)assert.equal(beam.width,512)
      assert.equal(beam.error,0)
    }
    await shot('night-walk-'+Math.round(time*10))
    if(time===15.4){
      await page.keyboard.press('g')
      assert(!(await status()).auto)
      await page.keyboard.press('g')
      assert((await status()).auto)
    }
    if(time===44.3){
      await page.keyboard.down('w')
      await walk(.15)
      await page.keyboard.up('w')
      assert(!(await status()).auto)
      await page.keyboard.press('g')
      const resumed=await status()
      assert(resumed.auto&&resumed.remaining<162&&resumed.remaining>118)
    }
  }
  const end=await status()
  assert(!end.goal&&!end.auto&&end.here.includes('南一'),end.here)
  await page.setViewportSize({width:393,height:852})
  await page.keyboard.press('m')
  await page.locator('.mapSearch').click()
  await page.locator('#find').fill('梅兰')
  await page.locator('[data-place="meilan"]').click()
  assert(await control.isVisible())
  await shot('night-map-mobile')
  await control.click()
  await walk(11)
  assert((await status()).auto)
  await shot('night-walk-mobile')
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
}finally{await browser.close()}
