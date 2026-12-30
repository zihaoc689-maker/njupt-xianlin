// Examine all five routes from fixed, first-person night views. Moving
// camera checks in window-stability.mjs deliberately exercise a different
// case. Here a crossing student or breathing motion must not look like a
// lamp going dark for a frame.
import assert from 'node:assert/strict'
import {launch} from './browser.mjs'
import {teachingViews} from '../src/teaching-views.js'
import {pt} from '../src/math.js'
import {halls} from '../src/teaching-plan.js'

const {browser,page,errors,requests}=await launch({w:800,h:450,offline:true})
try{
  await page.evaluate(()=>{
    const g=testGame
    g.manual()
    g.nav.cancel()
    g.action('first')
    g.action('time2')
    g.action('season1')
    if(g.prefs.crowd)g.action('crowd')
    g.action('hud')
  })
  for(const preset of [0,1,2]){
    await page.evaluate(q=>testGame.action('quality'+q),preset)
    const results=[]
    for(const [key,,,pose] of teachingViews){
      const metrics=await page.evaluate(([x,z,yaw,pitch])=>{
        const g=testGame,p=g.player,cam=g.camera,gl=g.renderer.getContext(),dt=1/30
        p.spawn(x,z,yaw*Math.PI/180,pitch*Math.PI/180)
        g.step(.26,false)
        p.pose(g.t,4)
        g.render(4)
        const eye=cam.position.clone(),rotation=cam.quaternion.clone()
        const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
        const raw=new Uint8Array(w*h*4),size=Math.ceil(h/3)*Math.ceil(w/3)
        const ring=Array.from({length:3},()=>new Uint8Array(size))
        let low=255,high=0,pulse=0
        // Allow three frames for doors and reflection targets to settle.
        // Check every third pixel over nine rendered frames.
        for(let i=-3;i<9;i++){
          g.step(dt,false)
          cam.position.copy(eye)
          cam.quaternion.copy(rotation)
          g.render(dt)
          if(i<0)continue
          gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,raw)
          const c=ring[i%3],b=ring[(i+2)%3],a=ring[(i+1)%3]
          let t=0,total=0,flicker=0
          for(let row=0;row<h;row+=3)for(let j=0;j<w;j+=3,t++){
            const k=4*(row*w+j)
            const y=(raw[k]*54+raw[k+1]*183+raw[k+2]*19)>>8
            c[t]=y
            total+=y
            // Count only a large change followed by the opposite change.
            if(i<2)continue
            const enter=b[t]-a[t],leave=y-b[t]
            if(enter*leave<0&&Math.min(Math.abs(enter),Math.abs(leave))>48)flicker++
          }
          low=Math.min(low,total/size)
          high=Math.max(high,total/size)
          pulse=Math.max(pulse,flicker/size)
        }
        return {low,change:high-low,pulse,error:gl.getError()}
      },[...pt(...pose),pose[2],pose[3]])
      const where=key+' on preset '+preset
      assert.equal(metrics.error,0,where)
      assert(metrics.low>2,'Blank image at '+where)
      assert(metrics.change<4,'Exposure changed at '+where)
      assert(metrics.pulse<.005,'Repeated brightness spikes at '+where)
      results.push(metrics)
    }
    // Walk from the return pier to the two banks of lit refrigerators.
    // The shelf detail changes with distance. Average the visible glass
    // region only, so a bright floor cannot mask a sudden dark cabinet.
    for(const i of [2,4]){
      const {low,peak,error}=await page.evaluate(z=>{
        const g=testGame,p=g.player,cam=g.camera,gl=g.renderer.getContext(),dt=1/30
        let low=255,peak=0,previous
        for(let j=0;j<=168;j++){
          p.spawn(-56.76+j*.119,z,-Math.PI/2,0)
          g.step(dt,false)
          p.pose(g.t,4)
          g.render(j?dt:5)
          const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
          const scale=cam.projectionMatrix.elements[5]*h*.5/(-33.533-cam.position.x)
          const left=Math.round(w*.5-1.865*scale),bottom=Math.round(h*.5+(.94-cam.position.y)*scale)
          const width=Math.round(3.73*scale),height=Math.round(1.369*scale)
          const pixels=new Uint8Array(width*height*4)
          gl.readPixels(left,bottom,width,height,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
          let sum=0
          for(let k=0;k<pixels.length;k+=4)sum+=(pixels[k]*54+pixels[k+1]*183+pixels[k+2]*19)>>8
          const light=sum/(width*height)
          low=Math.min(low,light)
          if(j)peak=Math.max(peak,Math.abs(light-previous))
          previous=light
        }
        return {low,peak,error:gl.getError()}
      },halls[i].z+10.987)
      assert.equal(error,0)
      assert(low>90&&peak<22,'Refrigerator lighting at Hall '+i+' on preset '+preset+' min '+low+' peak '+peak)
      console.log('Hall',i,'preset',preset,'169 moving frames, largest refrigerator luma change',peak.toFixed(2))
    }
    console.log('Preset',preset,results.length,'night views. Largest luma change',
      Math.max(...results.map(p=>p.change)).toFixed(3),'peak flicker fraction',
      Math.max(...results.map(p=>p.pulse)).toFixed(6))
  }
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
}finally{await browser.close()}
