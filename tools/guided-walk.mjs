import assert from 'node:assert/strict'
import {dist} from '../src/math.js'
import {launch} from './browser.mjs'

export async function walkTest({id,goal,point,search,length,views,end}){
  process.env.BENCH='walk/'+id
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
    const started=q=>assert(q.auto&&q.goal===goal&&q.first&&!q.riding&&q.mode===0&&q.winter&&q.left>length-8&&q.left<length+.25,JSON.stringify(q))
    started(await status())
    await page.evaluate(action=>testGame.action(action),id+'Walk')
    let clock=0
    for(const [t,label,place] of views){
      await step(t-clock);clock=t
      const q=await status()
      assert(!q.riding&&q.first&&q.winter)
      assert.equal(q.here,place,label+' '+JSON.stringify(q))
      if(t<views.at(-1)[0])assert(q.auto&&q.fov>50&&q.fov<66,JSON.stringify(q))
      else{
        assert(!q.auto&&!q.goal,JSON.stringify(q))
        assert(dist(q.xy,end)<1.32)
      }
      await shot(id+'-'+label)
    }
    async function select(){
      await page.keyboard.press('m')
      if(!await page.locator('#find').isVisible())await page.locator('.mapSearch').click()
      await page.locator('#find').fill(search)
      await page.locator('[data-place="'+point+'"]').click()
      assert(await page.locator('#'+id+'Walk').isVisible())
      for(const other of ['dayRide','nightWalk','thirdRide','eastWalk','groveWalk','trackWalk']){
        const shown=other===id+'Walk'||point==='east'&&other==='trackWalk'
        assert.equal(await page.locator('#'+other).isVisible(),shown,other)
      }
    }
    await select()
    if(id==='track'){
      const labels=await page.evaluate(()=>{
        const map=testGame.map,c=map.canvas.getContext('2d'),names=[]
        const draw=c.fillText
        c.fillText=function(text,...rest){
          names.push(text.replaceAll(' ',''))
          draw.call(this,text,...rest)
        }
        try{map.draw()}finally{c.fillText=draw}
        return names
      })
      assert(labels.includes('战邮路')&&!labels.includes('学鼎路'),'East gate map disagrees with the road sign')
    }
    await shot(id+'-map')
    await page.locator('#'+id+'Walk').click()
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
    await shot(id+'-map-mobile')
    await page.locator('#'+id+'Walk').click()
    started(await status())
    await step(7)
    assert((await status()).left<length-6)
    await shot(id+'-mobile')
    assert.deepEqual(errors,[])
    assert.deepEqual(requests,[])
    console.log(id+' walk, route labels, pause, Alt, takeover and mobile launch OK.')
  }finally{await browser.close()}
}
