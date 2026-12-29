// End-to-end motion on the regular animation loop. Count actual scene
// draws, including the first visit to each location and delayed frames.
import assert from 'node:assert/strict'
import {writeFile} from 'node:fs/promises'
import {launch} from './browser.mjs'

const cases=process.argv.slice(2)
if(!cases.length)cases.push('walk','bike','thirdRide','nightWalk','eastWalk','groveWalk','trackWalk')
const {browser,page,readyMs,bootMs,errors}=await launch({
  offline:true,source:process.env.PROFILE_SOURCE,w:+process.env.W||3120,h:+process.env.H||2080
})
try{
  const results={readyMs,bootMs,cases:{}}
  console.log('Loading screen hidden in '+bootMs+' ms')
  // A desktop mouse can enter headless Chromium while a run is active.
  // Replay only the prescribed mouse packets through the game handler.
  await page.evaluate(()=>window.addEventListener('mousemove',e=>{
    if(e.isTrusted)e.stopImmediatePropagation()
  },true))
  for(const name of cases){
    const bike=name==='bike',manual=bike||name==='walk'
    await page.evaluate(name=>{
      const g=testGame,p=g.player
      g.manual()
      g.control.reset()
      g.rewind()
      if(name==='walk'||name==='bike'){
        g.nav.cancel()
        g.action('time0');g.action('season0')
        p.spawn(21,-313,0,-.117)
        g.action('third')
        if(name==='bike')p.toggleBike()
        g.refresh()
      }else g.action(name)
      g.step(1,false)
    },name)
    if(bike)await page.keyboard.down('Alt')
    if(manual)await page.keyboard.down('w')
    if(bike)await page.keyboard.down('Shift')
    const data=await page.evaluate(async({bike,manual,seconds})=>{
      const g=testGame,w=g.world,p=g.player,r=g.renderer,el=r.domElement
      const frames=[],update=w.update,initial=p.meters
      const programs=r.info.programs.length,geometries=r.info.memory.geometries
      const per=2.58/Math.max(610,Math.min(1120,innerHeight))
      let start=0,last=0,turn=0,drift=0,draw=0,current=null
      w.update=function(...args){
        current={time:performance.now(),width:el.width,height:el.height}
        return update.apply(this,args)
      }
      const next=()=>new Promise(requestAnimationFrame)
      await next()
      start=performance.now()
      g.manual(false)
      while(performance.now()-start<seconds*1000){
        await next()
        if(current){
          current.calls=r.info.render.calls
          current.tri=r.info.render.triangles
          if(draw)current.ms=current.time-draw
          draw=current.time
          frames.push(current)
          current=null
        }
        if(!manual)continue
        if(!!p.riding!==bike||!!p.freeLook!==bike)throw Error('Unexpected movement mode')
        drift=Math.max(drift,Math.abs(p.yaw),Math.abs(p.pos.x-21))
        if(!bike)continue
        const desired=Math.round(4*Math.PI*Math.min(1,(performance.now()-start)/(1000*seconds))/per)
        while(desired>last){
          const dx=Math.min(desired-last,72),before=p.viewYaw
          el.dispatchEvent(new MouseEvent('mousemove',{bubbles:true,movementX:dx}))
          turn+=Math.atan2(Math.sin(before-p.viewYaw),Math.cos(before-p.viewYaw))
          last+=dx
        }
      }
      g.manual()
      w.update=update
      const gl=r.getContext()
      return {frames,turn,drift,metres:p.meters-initial,error:gl.getError(),
        newPrograms:r.info.programs.length-programs,newGeometries:r.info.memory.geometries-geometries}
    },{bike,manual,seconds:+process.env.SECONDS_PER_ROUTE||6})
    if(bike){await page.keyboard.up('Shift');await page.keyboard.up('Alt')}
    if(manual)await page.keyboard.up('w')
    assert.equal(data.error,0)
    assert(data.drift<.0001&&data.metres>0,name+' drift '+data.drift+' distance '+data.metres)
    if(bike)assert(Math.abs(data.turn-4*Math.PI)<.01)
    const ms=data.frames.slice(1).map(f=>f.ms).sort((a,b)=>a-b)
    assert(ms.length>0&&ms.every(n=>Number.isFinite(n)&&n>0))
    const at=t=>+ms[Math.ceil(ms.length*t)-1].toFixed(2)
    const fps=+(1000*ms.length/ms.reduce((a,b)=>a+b,0)).toFixed(1)
    const summary={fps,p95:at(.95),p99:at(.99),max:at(1),over33:ms.filter(n=>n>1000/30).length,
      metres:+data.metres.toFixed(1),sizes:[...new Set(data.frames.map(f=>f.width+'×'+f.height))],
      newPrograms:data.newPrograms,newGeometries:data.newGeometries}
    console.log(name,JSON.stringify(summary))
    results.cases[name]={...data,summary}
    if(process.env.PROFILE_OUT)await writeFile(process.env.PROFILE_OUT,JSON.stringify(results))
  }
  assert.deepEqual(errors,[])
  assert(bootMs<=30000,'Loading screen still open at 30 s ('+bootMs+' ms)')
}finally{await browser.close()}
