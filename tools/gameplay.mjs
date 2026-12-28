import {launch} from './browser.mjs'
const {page,browser,shot}=await launch({touch:!!process.env.TOUCH})
try{
  await page.evaluate(()=>testGame.manual())
  const go=async id=>page.evaluate(id=>{
    const g=testGame
    g.travel(g.get(id));g.step(.048)
    document.querySelector('#notice').classList.remove('show')
    document.querySelector('#notice').style.opacity=0
  },id)
  for(let arg of (process.argv.length>2?process.argv.slice(2):['south','map','library','reading'])){
    const [id,style='0',mode='0',first='0']=arg.split(',')
    if(['map','help','book','settings'].includes(id)){
      await page.evaluate(id=>testGame.action(id),id)
      await page.waitForTimeout(315)
      await shot('play-'+id)
      await page.evaluate(()=>testGame.open())
    }else if(id==='fps'){
      console.log('fps',await page.evaluate(async()=>{
        const g=testGame,r=g.renderer.getContext()
        const id=r.getExtension('WEBGL_debug_renderer_info')
        const fps=[]
        let last=performance.now()
        for(let i=0;i<80;i++){
          await new Promise(requestAnimationFrame)
          g.step(.016)
          const next=performance.now()
          if(i>4)fps.push(next-last)
          last=next
        }
        return {name:id?r.getParameter(id.UNMASKED_RENDERER_WEBGL):'unknown',ms:fps.reduce((a,b)=>a+b,0)/fps.length,perf:g.renderer.info.render,buffer:[r.drawingBufferWidth,r.drawingBufferHeight]}
      }))
    }else{
      await go(id)
      const result=await page.evaluate(([style,mode,first])=>{
        const g=testGame
        g.action('style'+style)
        g.action('time'+mode)
        g.action(Number(first)?'first':'third')
        g.player.pose(g.t,5)
        g.step(.05,false)
        g.render(3)
        return [g.here,g.player.pos.toArray().map(n=>Math.round(n*100)/100),g.player.range,g.renderer.info.render.triangles]
      },[style,mode,first])
      console.log(id,...result)
      await shot('play-'+arg.replaceAll(',','-'))
    }
  }
}finally{await browser.close()}
