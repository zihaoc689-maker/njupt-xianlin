import assert from 'node:assert/strict'
import {launch} from './browser.mjs'

// Exercise the live colour and shadow passes. In particular, a
// low-quality frame must never pull stale texels from a disposed sun map.
const {page,browser,errors,requests}=await launch({w:976,h:576})
try{
  const {steps,maxTextureSize}=await page.evaluate(()=>{
    const g=testGame,r=g.renderer,{scene,weather}=g.world,gl=r.getContext()
    g.manual()
    const run=(q,winter,night)=>{
      const elapsed=performance.now()
      g.action('quality'+q)
      g.action('season'+winter)
      g.action('time'+(night?2:0))
      g.step(.016,false)
      let calls=0
      const original=r.renderBufferDirect
      r.renderBufferDirect=function(camera,scene,geo,material,...rest){
        if(material.isMeshDepthMaterial)calls++
        return original.call(this,camera,scene,geo,material,...rest)
      }
      try{
        g.render(4)
      }finally{
        r.renderBufferDirect=original
      }
      let receivers=0
      scene.traverse(obj=>{if(obj.isMesh&&obj.receiveShadow)receivers++})
      const buffer=new Uint8Array(4)
      gl.readPixels(10,8,1,1,gl.RGBA,gl.UNSIGNED_BYTE,buffer)
      return {q,winter,night,elapsed:Math.round(performance.now()-elapsed),
        cached:r.info.programs.length,draws:r.info.render.calls,calls,
        shadow:weather.sun.shadow.map?.width||0,receivers,auto:r.shadowMap.autoUpdate,
        error:gl.getError(),pixel:[...buffer],reflection:g.world.lake.userData.reflect,
        textures:r.info.memory.textures}
    }
    const steps=[]
    for(const [cold,late] of [[0,0],[1,1],[0,0]]){
      for(const q of [2,1,0,0,1,2])steps.push(run(q,cold,late))
    }
    return {steps,maxTextureSize:r.capabilities.maxTextureSize}
  })
  console.log('Quality, winter, night, programs, textures, shadow draws, wall ms')
  for(const [i,row] of steps.entries()){
    const {q,winter,night,cached,draws,calls,shadow,receivers,auto,error,reflection,pixel,elapsed,textures}=row
    console.log(q,winter,night,cached,textures,calls,elapsed)
    assert.equal(error,0)
    assert(draws>30&&pixel[3]>0&&pixel.slice(0,3).some(v=>v>0))
    assert.equal(!!calls,q>0)
    assert.equal(auto,q>0)
    assert.equal(reflection,q>0)
    assert.equal(shadow,q?Math.min(maxTextureSize,q===1?2048:3072):0)
    assert.equal(receivers,q===0?0:steps[i-i%6].receivers)
    if(q>0)assert(receivers>5)
    // The low preset may add one full-screen copy program on first use.
    if(i%6>0)assert(cached<=steps[i-i%6].cached+1,'Recompiled outdoor materials on quality change')
    if(i>=12)assert(cached<=steps[11].cached,'Unbounded shader cache')
  }
  assert(steps.at(-1).textures<=steps[5].textures+2,'Unbounded target allocation')
  const look=await page.evaluate(()=>{
    const g=testGame,r=g.renderer,gl=r.getContext(),draw=r.render
    const views=[],targets=new Set()
    const two=fmt=>gl.getInternalformatParameter(gl.RENDERBUFFER,fmt,gl.SAMPLES)?.includes(2)
    r.render=function(scene,camera){
      if(camera===g.camera){
        const target=r.getRenderTarget()
        targets.add(target)
        views.push({aa:target?.samples??0,w:gl.drawingBufferWidth,h:gl.drawingBufferHeight})
      }
      return draw.apply(this,arguments)
    }
    try{
      g.action('quality1')
      g.step(1)
      const turn=()=>{g.player.look(.117,0);g.step(.016)}
      turn();g.step(.016)
      for(let i=0;i<13;i++)g.step(.016)
      g.control.active.add('KeyW')
      for(let i=0;i<18;i++)g.step(1/60,i===17)
      const walking=views.at(-1),speed=g.player.speed
      g.control.active.delete('KeyW')
      for(let i=0;i<40;i++)g.step(1/60,i>=25)
      turn()
      g.action('camera');turn();g.action('camera')
      return {views,walking,speed,targets:targets.size,canSwitch:two(gl.SRGB8_ALPHA8)&&two(gl.DEPTH_COMPONENT24),
        error:gl.getError()}
    }finally{r.render=draw}
  })
  const still=look.views[0],fast=look.canSwitch&&still.aa>2?2:still.aa
  assert.equal(look.error,0)
  assert(look.views.every(s=>s.w===still.w&&s.h===still.h),'Resized while turning')
  assert.equal(look.targets,fast===still.aa?1:2,'Reallocated during turns')
  assert.deepEqual(look.views.slice(1,3).map(s=>s.aa),[fast,fast])
  assert(look.speed>.65)
  assert.equal(look.walking.aa,fast)
  assert.deepEqual(look.views.slice(-3).map(s=>s.aa),[still.aa,fast,still.aa])
  console.log('Still / turning / photo samples',still.aa,fast,look.views.at(-1).aa)
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
  console.log('Shadow rendering, receivers, targets and programs stable across '+steps.length+' quality transitions.')
}finally{await browser.close()}

