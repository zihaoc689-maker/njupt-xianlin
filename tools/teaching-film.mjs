// Capture the game, offline. Only public game assets go into this reel.
import {launch} from './browser.mjs'
import {cuts,teachingCue,duration} from './teaching-reel.mjs'
import {teachingViews} from '../src/teaching-views.js'
import {copyFile,mkdir,writeFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'

const sample=process.argv.includes('--samples'),fps=30
const w=sample?960:1920,h=w*9/16
const folder='.test/teaching-night',file=folder+'.mp4'
const local='.test/encoder/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const ff=process.env.FFMPEG||(existsSync(local)?local:'ffmpeg')
const points=new Map(teachingViews.map(([id])=>[teachingCue[id]*fps,id]))
assert.equal(points.size,teachingViews.length)
assert([...points.keys()].every((t,i,a)=>t>(a[i-1]??0)&&t<duration*fps))
await mkdir(folder,{recursive:true})
process.env.BENCH='walk/teach1'
const {page,browser,errors,requests}=await launch({w,h,offline:true})
let enc,exit
try{
  await page.evaluate(({w,h,fps})=>{
    const g=testGame,q=g.player,{life,weather}=g.world,screen=g.renderer.domElement
    g.manual()
    g.action('quality2')
    g.action('hud')
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    const c=canvas.getContext('2d',{alpha:false})
    c.imageSmoothingQuality='high'
    const pos=q.pos.clone(),camera=g.camera,eye=camera.position.clone(),rotation=camera.quaternion.clone()
    let key,frame,lastShot,feet
    // Use the same player and scene as the walk, including hinges, mirrors
    // and dynamic detail. A cutaway must not move the navigation cursor.
    function detail(shot,n,dt){
      const path=shot.pose,progress=n*(path.length-1)/((shot.to-shot.from)*fps)
      const leg=Math.floor(progress),a=path[leg],b=path[leg+1]
      const u=progress-leg,t=u*u*(3-2*u),mix=i=>a[i]+(b[i]-a[i])*t
      const x=mix(0),z=mix(1),yaw=mix(2)*Math.PI/180,pitch=mix(3)*Math.PI/180
      const site=g.world.site,y=site.floor(x,z)
      if(site.blocked(x,z,.266,y))throw Error(shot.label+' intersects a solid at '+[x,z])
      const fov=camera.fov
      pos.copy(q.pos);eye.copy(camera.position);rotation.copy(camera.quaternion)
      feet=lastShot!==shot.from?y:y+(feet-y)*Math.exp(-dt*17)
      q.pos.set(x,y,z)
      camera.position.set(x,feet+1.615,z)
      camera.rotation.set(pitch,yaw,0,'YXZ')
      camera.fov=67
      camera.updateProjectionMatrix()
      g.render(lastShot!==shot.from?1:dt)
      camera.position.copy(eye);camera.quaternion.copy(rotation)
      camera.fov=fov;camera.updateProjectionMatrix()
      q.pos.copy(pos)
    }
    window.walkFrame=(shot,n)=>{
      if(key!==shot.key){
        key=shot.key;frame=0;lastShot=null
        g.control.reset()
        for(const a of life.actors){a.side=0;a.rotation=null}
        g.rewind()
        g.action('school-'+key)
        if(!q.first||!weather.winter||q.riding||weather.mode!==2)throw Error(key+' wrong start')
      }
      // Clear the line of sight only on cuts where a passing student
      // crosses the lens. Restore the crowd at the next cut.
      if(lastShot!==shot.from&&g.prefs.crowd===shot.clear)g.action('crowd')
      const next=fps*shot.from+n+1,cut=next!==frame+1,dt=(next-frame)/fps
      if(next<=frame)throw Error('Timeline goes backwards')
      while(frame<next){
        g.step(1/fps,false)
        if(++frame<next&&frame%3===0)life.update(q,g.t,3/fps,true,weather.mode,weather.winter)
      }
      if(!g.nav.auto||q.air||q.riding)throw Error('Stopped in '+key+' at '+frame/fps)
      if(shot.pose)detail(shot,n,dt)
      else g.render(cut||frame===1||lastShot!==shot.from?1:1/fps)
      lastShot=shot.from
      c.drawImage(screen,0,0,w,h)
      c.save()
      c.scale(w/1920,h/1080)
      // Keep the building name stable across cuts. Fade each smaller
      // caption in and out over six frames, leaving the walkway clear.
      const shade=c.createRadialGradient(136,1030,60,143,1021,689)
      shade.addColorStop(0,'rgba(3,20,34,.79)')
      shade.addColorStop(1,'rgba(3,20,34,0)')
      c.fillStyle=shade
      c.fillRect(0,321,873,759)
      c.fillStyle='#f7d17d'
      c.fillRect(77,887,6,110)
      c.shadowColor='#011c26'
      c.shadowBlur=7
      c.font='bold 34px "Microsoft YaHei",sans-serif'
      c.fillText(shot.chapter,105,917)
      c.fillStyle='#fff'
      c.font='bold 47px "Microsoft YaHei",sans-serif'
      c.globalAlpha=Math.min(1,(n+1)/6,((shot.to-shot.from)*fps-n)/6)
      c.fillText(shot.label,103,990)
      c.restore()
      return [canvas.toDataURL('image/jpeg',.95).split(',')[1],g.here]
    }
  },{w,h,fps})
  if(!sample){
    enc=spawn(ff,['-hide_banner','-loglevel','error','-nostdin','-y','-f','image2pipe',
      '-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-map_metadata','-1','-an',
      '-c:v','libx264','-pix_fmt','yuv420p','-preset','veryfast','-threads','4','-crf','17',
      '-g','60','-movflags','+faststart',file],{windowsHide:true,stdio:['pipe','ignore','inherit']})
    exit=once(enc,'exit')
    await once(enc,'spawn')
  }
  const start=Date.now()
  let total=0
  for(const shot of cuts){
    for(let n=0;n<(shot.to-shot.from)*fps;n++,total++){
      const at=points.get(total)
      if(sample&&!at&&n!==0&&n%30!==15&&n!==(shot.to-shot.from)*fps-1)continue
      const [jpeg,here]=await page.evaluate(([a,b])=>window.walkFrame(a,b),[shot,n])
      assert(!errors.length,errors.at(-1))
      const bytes=Buffer.from(jpeg,'base64')
      assert(bytes.length>w*h*.018,'Empty frame '+total)
      if(at||sample)await writeFile(folder+'/'+(at||total)+'.jpg',bytes)
      if(!sample&&!enc.stdin.write(bytes))await once(enc.stdin,'drain')
      if(at)console.log(at,total+'/'+fps*duration,here,Math.round((Date.now()-start)/1000)+'s')
    }
  }
  assert.equal(total,duration*fps)
  assert.deepEqual(requests,[])
  if(!sample){
    enc.stdin.end()
    assert.equal((await exit)[0],0)
    await copyFile(file,'docs/teaching-night.mp4')
  }
  console.log(duration+' s',total+' frames',points.size+' cues')
}finally{
  if(enc&&enc.exitCode===null)enc.kill()
  await browser.close()
}
