import assert from 'node:assert/strict'
import {launch} from './browser.mjs'
import {dx} from '../src/dingxin.js'
const {page,browser,shot,errors}=await launch({w:Number(process.env.W)||1600,h:Number(process.env.H)||900})
try{
  await page.evaluate(()=>{testGame.manual();document.querySelector('#notice').style.opacity=0})
  for(const arg of process.argv.slice(2).length?process.argv.slice(2):['1','2','0']){
    const result=await page.evaluate(async ([quality,promenade,arc])=>{
      const g=testGame,p=g.player
      g.action('quality'+quality)
      const road=g.world.site.streets.find(r=>r.name==='鼎山东路'&&r.width>10)
      const path=promenade?[[19.5,-61.25],[19.5,-146],[21,-181],[21,-512]]:
        road.path.filter(([x,z])=>z>=(2100-3000)*.64&&z<=(2780-3000)*.64).reverse()
      p.spawn(...path[0],Math.atan2(path[0][0]-path[1][0],path[0][1]-path[1][1]))
      p.toggleBike()
      const start=p.meters
      const samples=[],stats=[],canopy=[],open=[]
      let t=g.t,last=performance.now(),steps=0
      for(let point of path.slice(1)){
        while(Math.hypot(point[0]-p.pos.x,point[1]-p.pos.z)>.46){
          await new Promise(requestAnimationFrame)
          for(let k=0;k<5;k++){
            if(Math.hypot(point[0]-p.pos.x,point[1]-p.pos.z)<.45)break
            t+=1/60;p.tick(t,1/60,{x:0,z:0,guide:point,follow:true})
          }
          g.render(.083)
          if(!p.riding||p.air||Math.abs(p.pos.y)>.025||++steps>1400)throw Error('Blocked at '+p.pos.toArray())
          const now=performance.now()
          if(steps>7){
            samples.push(now-last)
            stats.push(g.renderer.info.render.triangles)
            if(promenade){
              const z=-p.pos.z
              const group=z>=arc.trellis-12&&z<=arc.trellis+arc.pitch*arc.bays+7?canopy:open
              group.push(now-last)
            }
          }
          last=now
        }
      }
      function summary(times){
        const mean=times.reduce((a,x)=>a+x,0)/times.length
        times.sort((a,b)=>a-b)
        return {framesPerSecond:Math.round(1000/mean),p95ms:+times[Math.floor(times.length*.95)].toFixed(1)}
      }
      if(promenade&&canopy.length<50)throw Error('Did not reach the trellis')
      return {quality,metres:Math.round(p.meters-start),draws:steps,...summary(samples),
        maxTriangles:Math.max(...stats),...(promenade?{canopy:summary(canopy),open:summary(open)}:{})}
    },[Number(arg),process.env.DINGXIN==='1',dx])
    console.log(result);assert(result.metres>422)
    await shot('ride-profile-'+arg)
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
