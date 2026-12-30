// Shoot the album's short cut in the game. No camera footage, user data,
// screenshots of the source videos, or UI layers are used in this export.
// Run "node tools/build.mjs --test" once, then this script with --samples
// for selected frames or without arguments for the 1080p60 silent master.
import {launch} from './browser.mjs'
import {chapters,shots,viewAt} from './teaching-minute-path.mjs'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'

const sample=process.argv.includes('--samples')
const width=sample?960:1920,height=width*9/16,rate=60,beat=36
const root='.test/teaching-minute',file=root+'/master.mp4'
const bin='.test/encoder/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const ff=process.env.FFMPEG||(existsSync(bin)?bin:'ffmpeg')
await mkdir(root,{recursive:true})
process.env.BENCH='walk/teach1'
const {page,browser,errors,requests}=await launch({w:sample?1280:2304,h:sample?720:1296,offline:true})
let encoder,done
try{
  const logo='data:image/png;base64,'+(await readFile('assets/njupt.png')).toString('base64')
  await page.evaluate(async({w,h,rate,beat,logo,chapters})=>{
    const g=testGame,q=g.player,{life,weather,site}=g.world,screen=g.renderer.domElement
    g.manual()
    g.action('quality2')
    g.action('hud')
    const cv=document.createElement('canvas'),crest=new Image()
    crest.src=logo
    await crest.decode()
    cv.width=w;cv.height=h
    const c=cv.getContext('2d',{alpha:false})
    c.imageSmoothingQuality='high'
    const pos=q.pos.clone(),camera=g.camera,eye=camera.position.clone(),rot=camera.quaternion.clone()
    const ease=n=>n<=0?0:n>=1?1:n*n*(3-2*n)
    const serif='"Noto Serif SC","Source Han Serif SC","STSong","SimSun",serif'
    const sans='"Microsoft YaHei","Noto Sans SC",sans-serif'
    const white='#fffdf6',gold='#ffda86'
    const text=(msg,x,y,size,spacing,color=white,family=serif,weight=700)=>{
      c.fillStyle=color
      c.font=weight+' '+size+'px '+family
      c.letterSpacing=spacing+'px'
      c.fillText(msg,x,y)
      return c.measureText(msg).width
    }
    // Time the titles separately from the edits so that a label stays
    // still when cutting between different rooms of the same building.
    const labels=chapters.map(([beat,,name,sub],i)=>[i?beat:4,[12,28,44,64,85][i],name,sub])
    labels.push([44,56,'2-100','大型自习教室'])
    function titles(n){
      c.save()
      c.scale(w/1920,w/1920)
      const u=(n+.5)/beat
      const caption=labels.find(a=>u>=a[0]&&u<a[1])
      const opening=u<4,close=u>=95
      if(opening||close||caption){
        const amount=close?ease((u-95.42)/.88):opening?ease(u/.51)*ease((4-u)/.45):
          ease((u-caption[0])/.43)*ease((caption[1]-u)/.49)
        c.globalAlpha=amount
        const glow=c.createRadialGradient(180,1060,50,185,1060,opening?912:766)
        glow.addColorStop(0,'rgba(4,16,29,.83)')
        glow.addColorStop(.6,'rgba(4,15,28,.29)')
        glow.addColorStop(1,'rgba(4,14,27,0)')
        c.fillStyle=glow
        c.fillRect(0,125,1175,955)
        c.translate(0,(1-amount)*10)
        c.shadowBlur=9
        c.shadowColor='rgba(4,10,24,.67)'
        c.shadowOffsetY=2
        if(opening){
          c.fillStyle=gold
          c.fillRect(99,836,61,4)
          text('南京邮电大学 · 仙林校区',182,848,32,4,gold,sans,600)
          text('教学楼夜游',91,967,95,9)
        }else if(close){
          c.save()
          c.translate(90,842)
          c.scale(139/228,139/228)
          // Leave a thin white keyline around the original shield.
          c.beginPath()
          c.moveTo(9,4);c.lineTo(219,4);c.lineTo(214,144)
          c.quadraticCurveTo(188,207,114,224)
          c.quadraticCurveTo(32,206,15,143)
          c.closePath()
          c.fillStyle='#fff'
          c.fill()
          c.clip()
          c.drawImage(crest,0,0,228,228)
          c.restore()
          text('南邮仙林漫游',248,905,61,6)
          text('仙林校区   /   游戏实录',252,960,29,4,gold,sans,500)
        }else{
          const [,,name,subtitle]=caption
          const edge=93+text(name,93,968,65,3)
          c.fillStyle=gold
          c.fillRect(edge+25,918,3,51)
          text(subtitle,edge+56,964,39,3,white,sans,500)
        }
      }
      c.globalAlpha=1-ease((n+1)/13)*ease((rate*60-1-n)/32)
      c.fillStyle='#050b15'
      c.fillRect(0,0,1920,1080)
      c.restore()
    }
    let key,frame=-1,prev,feet
    window.captureShort=(shot,n,view)=>{
      if(shot.key!==key){
        key=shot.key
        g.control.reset()
        for(const a of life.actors){a.side=0;a.rotation=null}
        g.rewind()
        g.action('school-'+key)
        if(!q.first||!weather.winter||q.riding||weather.mode!==2)throw Error('Wrong season or camera')
      }
      const cut=shot.id!==prev
      if(cut&&g.prefs.crowd===shot.clear)g.action('crowd')
      const dt=(n-frame)/rate
      while(frame<n){
        g.step(1/rate,false)
        if(++frame<n&&frame%4===0)life.update(q,g.t,4/rate,g.prefs.crowd,weather.mode,weather.winter)
      }
      const [x,z,yaw,pitch,fov,height]=view
      const floor=site.floor(x,z)
      if(site.blocked(x,z,.307,floor))throw Error('Camera obstructed at '+shot.id+' '+n)
      const field=camera.fov,base=q.yaw
      pos.copy(q.pos);eye.copy(camera.position);rot.copy(camera.quaternion)
      feet=cut?floor:floor+(feet-floor)*Math.exp(-dt*10)
      q.pos.set(x,floor,z)
      q.yaw=yaw*Math.PI/180
      camera.position.set(x,feet+height,z)
      camera.rotation.set(pitch*Math.PI/180,q.yaw,0,'YXZ')
      camera.fov=fov;camera.updateProjectionMatrix()
      g.render(cut?1:dt)
      prev=shot.id
      c.drawImage(screen,0,0,w,h)
      camera.position.copy(eye);camera.quaternion.copy(rot)
      camera.fov=field;camera.updateProjectionMatrix()
      q.pos.copy(pos);q.yaw=base
      titles(n)
      return cv.toDataURL('image/jpeg',.977).split(',')[1]
    }
    console.log('Drawing buffer',screen.width,screen.height)
  },{w:width,h:height,rate,beat,logo,chapters})
  if(!sample){
    encoder=spawn(ff,['-nostdin','-loglevel','error','-y','-f','image2pipe','-framerate','60','-vcodec','mjpeg','-i','pipe:0',
      '-vf','scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
      '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-an','-map_metadata','-1','-c:v','libx264',
      '-crf','12','-threads','4','-preset','veryfast','-g','120','-movflags','+faststart',file],
      {windowsHide:true,stdio:['pipe','ignore','inherit']})
    done=once(encoder,'exit')
    await once(encoder,'spawn')
  }
  let total=0
  const start=Date.now()
  for(const sh of shots){
    const count=(sh.end-sh.from)*beat
    assert.equal(total,sh.from*beat)
    const marks=[.075,.285,.5,.715,.915].map(a=>Math.round((count-1)*a))
    for(let k=0;k<count;k++,total++){
      const m=marks.indexOf(k)
      if(sample&&m<0)continue
      const frame=await page.evaluate(a=>window.captureShort(...a),[sh,total,viewAt(sh,k/(count-1))])
      assert(!errors.length,errors.at(-1))
      const bytes=Buffer.from(frame,'base64')
      if(total>10&&total<3588)assert(bytes.length>width*height*.01,sh.id+' empty')
      if(m>=0)await writeFile(root+'/'+sh.id+'-'+m+'.jpg',bytes)
      if(!sample&&!encoder.stdin.write(bytes))await once(encoder.stdin,'drain')
    }
    console.log(sh.id,total,'/ 3600',Math.round((Date.now()-start)/1000)+'s')
  }
  assert.equal(total,3600)
  assert.deepEqual(requests,[])
  if(!sample){
    encoder.stdin.end()
    assert.equal((await done)[0],0)
  }
  console.log(shots.length,'shots',total/rate,'seconds')
}finally{
  if(encoder&&encoder.exitCode===null)encoder.kill()
  await browser.close()
}
