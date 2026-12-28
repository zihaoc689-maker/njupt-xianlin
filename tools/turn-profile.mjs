// Run on the actual animation loop, including skipped draws, simulation,
// mouse handlers and the HUD. Use the same machine, browser and viewport
// for both builds. Fence completion is a queue proxy, not display latency.
import {launch} from './browser.mjs'
import {writeFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

const spots=process.argv.slice(2)
if(!spots.length)spots.push('track1','south','south3','wisteria','lake','library')
const {page,browser,errors}=await launch({w:+process.env.W||1920,h:+process.env.H||1280,
  source:process.env.PROFILE_SOURCE,offline:true})
try{
  const device=await page.evaluate(()=>{
    const g=testGame,gl=g.renderer.getContext(),ext=gl.getExtension('WEBGL_debug_renderer_info')
    window.addEventListener('mousemove',e=>{if(e.isTrusted)e.stopImmediatePropagation()},true)
    g.manual()
    return {gpu:ext?gl.getParameter(ext.UNMASKED_RENDERER_WEBGL):'unknown'}
  })
  console.log(device.gpu)
  const samples={}
  for(const spot of spots){
    const result=await page.evaluate(async spot=>{
      const g=testGame,p=g.player,r=g.renderer,gl=r.getContext(),el=r.domElement
      const [id,...flags]=spot.split(','),has=s=>flags.includes(s)
      const frames=180,rows=[],pending=[]
      const next=()=>new Promise(requestAnimationFrame)
      g.travel(g.get(id))
      g.action('quality'+(has('low')?0:has('fine')?2:1))
      g.action('time'+(has('night')?2:0))
      g.action('season'+Number(has('winter')))
      g.action(has('first')?'first':'third')
      g.rewind()
      const angle=4*Math.PI/frames
      const pixels=angle*Math.max(610,Math.min(1120,innerHeight))/2.58
      function turn(n){
        const dx=Math.round((n+1)*pixels)-Math.round(n*pixels)
        el.dispatchEvent(new MouseEvent('mousemove',{bubbles:true,movementX:dx}))
      }
      // Exercise all directions and both post-processing paths before timing.
      for(let i=0;i<46;i++){
        await next()
        if(i>0&&!has('still'))p.look(Math.PI*2/45,0)
        g.step(i?1/60:1)
      }
      gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
      const tick=p.tick,update=g.world.update
      let current=null,stamp=0,started=0,ticks=0,prior=p.viewYaw,sweep=0
      function poll(now){
        while(pending.length){
          const row=pending[0],status=gl.clientWaitSync(row.sync,0,0)
          if(status===gl.TIMEOUT_EXPIRED)break
          if(status===gl.WAIT_FAILED)throw Error('Failed to read GPU fence')
          row.lag=now-row.start
          gl.deleteSync(row.sync)
          delete row.sync
          pending.shift()
        }
      }
      p.tick=function(...args){
        stamp=performance.now()
        poll(stamp)
        return tick.apply(this,args)
      }
      g.world.update=function(...args){
        const d=prior-p.viewYaw
        sweep+=Math.atan2(Math.sin(d),Math.cos(d))
        prior=p.viewYaw
        current={start:stamp,frame:stamp-started,depth:pending.length}
        started=stamp
        return update.apply(this,args)
      }
      const size=()=>gl.drawingBufferWidth+'×'+gl.drawingBufferHeight
      const startSize=size()
      g.manual(false)
      if(!has('still'))turn(0)
      while(rows.length<frames){
        await next()
        if(++ticks>frames*15)throw Error('Timed out waiting for draws')
        if(!current)continue
        current.cpu=performance.now()-current.start
        current.tri=r.info.render.triangles
        current.calls=r.info.render.calls
        current.sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
        pending.push(current)
        rows.push(current)
        current=null
        if(rows.length<frames&&!has('still'))turn(rows.length)
      }
      g.manual()
      p.tick=tick
      g.world.update=update
      while(pending.length){
        await next()
        poll(performance.now())
        if(performance.now()-started>3000)throw Error('GPU did not finish')
      }
      if(!has('still')&&Math.abs(sweep-4*Math.PI)>.05)throw Error('Mouse sweep '+sweep)
      return {rows,ticks,startSize,endSize:size(),sweep}
    },spot)
    const rows=result.rows.slice(1),stats={}
    for(const key of ['frame','lag','depth','cpu','tri','calls']){
      const a=rows.map(row=>row[key]).sort((a,b)=>a-b)
      const mean=a.reduce((s,v)=>s+v,0)/a.length
      if(key==='frame')stats.fps=+(1000/mean).toFixed(1)
      stats[key]=[mean,a[Math.floor(.95*a.length)],a.at(-1)].map(n=>+n.toFixed(2))
    }
    samples[spot]={...result,stats}
    console.log(spot,result.startSize,result.endSize,JSON.stringify(stats))
    if(process.env.PROFILE_OUT)await writeFile(process.env.PROFILE_OUT,JSON.stringify({device,samples}))
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
