import {launch} from './browser.mjs'
const {page,browser}=await launch()
try{
 await page.evaluate(()=>testGame.manual())
 for(const option of process.argv.slice(2).length?process.argv.slice(2):['south','south,nolake','south,nolake,noshadow','south,nolake,noshadow,nocrowd','library','reading','lake','peak','track1']){
  console.log(option,await page.evaluate(async argv=>{
    const g=testGame,r=g.renderer,w=g.world
    const [place,...opts]=argv.split(',')
    const has=x=>opts.includes(x)
    g.travel(g.get(place))
    g.action('quality'+(has('low')?'0':has('ultra')?'2':'1'))
    w.lake.userData.reflect=!has('nolake')&&!has('low')
    g.prefs.crowd=!has('nocrowd')
    const ui=document.getElementById('hud')
    ui.style.display=has('noui')?'none':''
    if(has('quarter'))r.setPixelRatio(.5)
    if(has('empty'))r.setScissorTest(true)
    if(has('empty'))r.setScissor(0,0,64,64)
    if(has('noshadow')){
      w.weather.shadowQuality(0,r.capabilities.maxTextureSize)
      r.shadowMap.autoUpdate=false
    }
    let after=0,st=0,count=0,stats=[],last=performance.now()
    const samples=has('long')?106:45
    for(let i=0;i<samples;i++){
      await new Promise(requestAnimationFrame)
      g.step(1/60)
      const next=performance.now()
      if(i>8)stats.push(next-last)
      last=next
    }
    stats.sort((a,b)=>a-b)
    const a=stats.reduce((a,b)=>a+b,0)/stats.length
    r.setScissorTest(false)
    return {fps:Math.round(1000/a),ms:+a.toFixed(1),p50:Math.round(stats[Math.floor(stats.length*.5)]*10)/10,p90:Math.round(stats[Math.floor(stats.length*.9)]*10)/10,calls:r.info.render.calls,tri:r.info.render.triangles}
  },option))
 }
}finally{await browser.close()}
