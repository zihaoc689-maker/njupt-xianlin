// Record the playable guides from the offline build. Keep physics,
// bicycle steering, traffic and the walkers running at 30 Hz throughout.
import {launch} from './browser.mjs'
import {E} from '../src/east-plan.js'
import {groveTrip} from '../src/grove-walk.js'
import {trackTrip} from '../src/track-walk.js'
import {thirdSouth} from '../src/blocks.js'
import {checkFilmWindows,windowDetail} from './window-samples.mjs'
import {mkdir,writeFile,copyFile,stat} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import assert from 'node:assert/strict'

const sample=process.argv.includes('--samples'),night=process.argv.includes('--night')
const third=process.argv.includes('--third'),east=process.argv.includes('--east')
const grove=process.argv.includes('--grove'),track=process.argv.includes('--track')
if([night,third,east,grove,track].filter(Boolean).length>1)throw Error('Choose one tour')
const id=track?'track-walk':grove?'grove-walk':east?'east-walk':night?'meilan-night':third?'third-ride':'dingshan-ride'
const w=sample?960:1920,h=w*9/16,fps=30,folder='.test/'+id
const executable='.test/encoder/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const ffmpeg=process.env.FFMPEG||(existsSync(executable)?executable:'ffmpeg')
const file='.test/'+id+'.mp4'
await mkdir(folder,{recursive:true})
process.env.BENCH=track?'walk/track':grove?'walk/grove':east?'walk/east':night?'walk/meilan':third?'ride/third':'ride/dingshan'
const {page,browser,errors,requests}=await launch({w,h})
let enc
try{
  const frames=await page.evaluate(({w,h,fps,night,third,east,grove,track})=>{
    const g=testGame,q=g.player,{weather,life}=g.world,screen=g.renderer.domElement
    g.manual()
    const walk=night||east||grove||track
    if(!g.nav.auto||!q.first||!weather.winter||q.riding===walk||weather.mode!==(night?2:0))throw Error('Broken guide link')
    g.action('quality2')
    g.action('hud')
    g.control.reset()
    for(const a of life.actors){a.side=0;a.rotation=null}
    g.rewind()
    g.action(track?'trackWalk':grove?'groveWalk':east?'eastWalk':night?'nightWalk':third?'thirdRide':'dayRide')
    const canvas=document.createElement('canvas')
    canvas.width=w;canvas.height=h
    const c=canvas.getContext('2d',{alpha:false})
    c.imageSmoothingQuality='high'
    let last=-1
    const count=Math.round((track?216.6:grove?200.7:east?92.1:night?74.4:third?77.1:180)*fps)
    const captions=track?[
      [0,6,'南操漫步','南京邮电大学  ·  仙林校区'],
      [13,18.5,'战邮路','从东门向西，经过邮局和手球场'],
      [38,43.5,'南操北台阶','从路边的宣传栏向南上十二级台阶'],
      [46.7,51.6,'南区网球场','围网内是五片蓝色场地'],
      [56.7,62.4,'健身区','树下的爬梯和低杠'],
      [67.7,73.3,'南区排球场','从坡下的第二道门往里看'],
      [80.7,86.2,'南操东看台','弧形顶棚旁是蓝绿相间的篮球场'],
      [101.4,106.6,'南区运动场','从八道外沿望向足球场'],
      [118.9,124.5,'看台下的补给点','三台饮料机和蓝色寄存柜'],
      [139.7,145.5,'菊苑 21 舍','七级台阶通往鼎山东路'],
      [150.4,155.4,'起跑线','直道上的数字和短划线'],
      [174.1,179.6,'南弯道','沿排水槽穿过内圈'],
      [191.9,197.1,'南操西南角','越过草地，从跨栏架之间走进树林'],
      [211.7,216.6,'微型消防站','南操漫步  ·  约 449 米']
    ]:grove?[
      [0,6,'林间漫步','南京邮电大学  ·  仙林校区'],
      [13,18,'学生事务服务中心','灰砖立面与竖向遮阳板'],
      [22.9,28.3,'保卫处','玻璃雨棚下的双扇门'],
      [41.3,47,'林间小路','从停车区向西转入树林'],
      [61.7,67.1,'草坪边的弯道','隔着浅沟远望材料学科楼'],
      [80,85.9,'常绿树列','沿折臂灯继续向西'],
      [101.8,108.4,'文科楼东侧广场','露天钢楼梯与红砖窗间墙'],
      [128.6,134.9,'仙林大学城中心警务室','沿砖路经过车棚和咖啡亭'],
      [153.2,159.1,'计算机学科楼','连廊两端的红砖楼梯间'],
      [165.2,170.6,'学科楼花架','藤蔓覆盖的十跨长廊'],
      [194.3,200.7,'计算机学科楼南侧','林间漫步  ·  约 458 米']
    ]:east?[
      [0,4.9,'东门漫步','南京邮电大学  ·  仙林校区'],
      [9.8,15.6,'东门取餐柜','树荫下的双面柜墙'],
      [20.3,25.3,'东门','人行与自行车通道'],
      [35.8,41.4,'信箱廊','战邮路南侧'],
      [51.5,56.8,'战邮路','共享单车与邮筒'],
      [64.4,69.8,'南邮仙林邮局','邮局西侧入口'],
      [85.4,92.1,'快递服务中心','东门漫步  ·  约 181 米']
    ]:third?[
      [0,4.8,'南三食堂','南京邮电大学  ·  仙林校区'],
      [7,11.6,'青春路','超市与南侧入口'],
      [20,26,'桃李路','南邮时光餐厅'],
      [38,43.6,'鼎山北路','北入口与临街餐厅'],
      [54.5,60.5,'西侧停车场','后勤长廊与服务亭'],
      [72,77.1,'柚子能量餐厅','环骑南三  ·  全程 485 米']
    ]:[
      [0,6,'南门','南京邮电大学  ·  仙林校区'],
      [16,22,'文鼎路桥','中博湖'],
      [51,56,'鼎山东路','文鼎路东转盘'],
      [62,68,'第一食堂','鼎山东路南段'],
      [79,85,'梅兰一条街','梅苑'],
      [98,104,'梅兰一条街','兰苑'],
      [113,119,'第二食堂','鼎山南路口'],
      [129,135,'菊苑','鼎山东路中段'],
      [146,152,'南区运动场','鼎山东路北段'],
      [175,180,'战邮广场','南门出发  ·  全程 1.28 公里']
    ]
    function caption(t){
      const cue=captions.find(([start,end])=>t>=start&&t<end)
      if(!cue)return
      const [start,end,title,sub]=cue
      c.save()
      c.scale(w/1920,h/1080)
      c.globalAlpha=Math.min(1,(t-start)*2,(end-t)*2)
      const bg=c.createRadialGradient(75,995,40,83,994,561)
      bg.addColorStop(0,'rgba(6,23,38,.64)')
      bg.addColorStop(1,'rgba(6,23,38,0)')
      c.fillStyle=bg
      c.fillRect(0,408,652,672)
      c.fillStyle='#f8d78a'
      c.fillRect(75,902,5,98)
      c.shadowColor='#091e36'
      c.shadowBlur=6
      c.fillStyle='#fff'
      c.font='bold 50px "Microsoft YaHei", sans-serif'
      c.fillText(title,103,948)
      c.font='26px "Microsoft YaHei", sans-serif'
      c.fillText(sub,106,996)
      c.restore()
    }
    window.movieFrame=(n,draw=true)=>{
      if(n!==last+1)throw Error('Broken time sequence')
      last=n
      if(n)g.step(1/fps,false)
      if(q.riding===walk||g.indoor||(!g.nav.auto&&n<count-(night?4:9)))throw Error('Unexpected stop '+n+' '+g.here)
      if(!draw){
        if(n%3===0)life.update(q,g.t,3/fps,true,weather.mode,weather.winter)
        return
      }
      g.render(n?1/fps:4)
      c.drawImage(screen,0,0,w,h)
      if(!night)caption(n/fps)
      const close=life.nearby[0]
      return [
        canvas.toDataURL('image/jpeg',.965).split(',')[1],g.here,
        g.nav.remaining,+Math.sqrt(close?.distance2??999).toFixed(3),
        [q.pos.x,q.pos.z,q.viewYaw,q.viewPitch,g.camera.position.y,g.camera.fov].map(x=>+x.toFixed(4))
      ]
    }
    return count
  },{w,h,fps,night,third,east,grove,track})
  console.log(id,w,h,frames,'frames')
  let exit
  if(!sample){
    enc=spawn(ffmpeg,['-hide_banner','-loglevel','error','-nostdin','-y',
      '-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0',
      '-an','-c:v','libx264','-pix_fmt','yuv420p','-preset','medium','-threads','6','-crf','18',
      '-movflags','+faststart',file],{windowsHide:true,stdio:['pipe','ignore','inherit']})
    exit=once(enc,'exit')
    await once(enc,'spawn')
  }
  const log=[],start=Date.now(),ends=frames-1
  let at=0,next=0
  for(let n=0;n<frames;n++){
    const selected=n%15===0||night&&n>2070&&n%5===0
    if(sample&&!selected&&n!==ends)continue
    const [image,here,left,nearest,pose]=await page.evaluate(([a,b])=>{
      for(let i=a;i<b;i++)window.movieFrame(i,false)
      return window.movieFrame(b)
    },[at,n])
    at=n+1
    const bytes=Buffer.from(image,'base64')
    assert(bytes.length>w*h*.024,'Empty frame '+n)
    if(sample||selected)await writeFile(folder+'/'+n+'.jpg',bytes)
    if(!sample&&!enc.stdin.write(bytes))await once(enc.stdin,'drain')
    log.push([n,here,+left.toFixed(3),nearest,...pose])
    if(n>=next||n===ends){
      console.log(n+' / '+frames,here,Math.round((Date.now()-start)/1000)+' s')
      next+=300
    }
    if(errors.length)throw Error(errors.at(-1))
  }
  if(!sample)enc.stdin.end()
  if(night)await page.evaluate(()=>{
    testGame.step(.16,false)
    if(testGame.nav.goal||!testGame.here.includes('南一'))throw Error('Missed first canteen')
  })
  else if(track)await page.evaluate(([x,z])=>{
    const {nav,player,here}=testGame
    if(nav.goal||player.riding||Math.hypot(player.pos.x-x,player.pos.z-z)>1.32||here!=='微型消防站')throw Error('Missed south track finish')
  },trackTrip({}).target)
  else if(grove)await page.evaluate(([x,z])=>{
    const {nav,player,here}=testGame
    if(nav.goal||player.riding||Math.hypot(player.pos.x-x,player.pos.z-z)>1.32||here!=='计算机学科楼南侧')throw Error('Missed Computer Science finish')
  },groveTrip({}).target)
  else if(east)await page.evaluate(([x,z])=>{
    const {nav,player,here}=testGame
    if(nav.goal||player.riding||Math.hypot(player.pos.x-x,player.pos.z-z)>1.32||here!=='快递服务中心')throw Error('Missed East Gate finish')
  },E(10.438,-35.835))
  else if(third)await page.evaluate(([x,z])=>{
    const {nav,player}=testGame
    if(nav.goal||!player.riding||Math.hypot(player.pos.x-x,player.pos.z-z)>1)throw Error('Missed canteen porch')
  },thirdSouth(0,8.52))
  else await page.evaluate(()=>{
    const {nav,player,world}=testGame
    const v=world.site.southRide.memorial.local(player.pos.x,player.pos.z)
    if(nav.goal||!player.riding||Math.hypot(v[0],v[1]-27.3)>1.33)throw Error('Missed Zhanyou Square')
  })
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
  await writeFile(folder+'/frames.json',JSON.stringify(log))
  if(!sample){
    const [code]=await exit
    assert.equal(code,0)
    assert((await stat(file)).size>2e6)
    const detail='.test/meilan-windows.mp4'
    if(night){
      checkFilmWindows(ffmpeg,file,log)
      windowDetail(ffmpeg,file,detail)
    }
    await mkdir('docs',{recursive:true})
    await copyFile(file,'docs/'+id+'.mp4')
    if(night)await copyFile(detail,'docs/meilan-windows.mp4')
    console.log('Recorded docs/'+id+'.mp4')
  }
}finally{
  if(enc?.exitCode==null)enc?.kill()
  await browser.close()
}
