// Record real frames of the simulation. The control stream is replayed at
// a fixed rate, with an optional caption layer only in the exported video.
import {launch} from './browser.mjs'
import {prepareExterior} from './outdoor.mjs'
import {spawn} from 'node:child_process'
import {existsSync} from 'node:fs'
import {mkdir,writeFile,copyFile} from 'node:fs/promises'
import {once} from 'node:events'
import assert from 'node:assert/strict'

const samples=process.argv.includes('--samples'),exterior=!process.argv.includes('--classic')
const w=samples?800:1920,h=w*9/16,fps=30
const ffmpeg=process.env.FFMPEG|| (existsSync('.test/encoder/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe')?'.test/encoder/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe':'ffmpeg')
const {browser,page:p,errors,requests}=await launch({w,h})
let enc
try{
 await mkdir('docs',{recursive:true})
 if(exterior)await p.evaluate(prepareExterior)
 const shots=await p.evaluate(({w,h,fps})=>{
   const g=testGame,q=g.player,world=g.world,orbit=g.orbit
   g.manual()
   g.action('quality2')
   const screen=g.renderer.domElement
   const canvas=document.createElement('canvas')
   canvas.width=w;canvas.height=h
   const c=canvas.getContext('2d',{alpha:false})
   c.imageSmoothingQuality='high'
   const ease=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t))
   const classic=[
     [90,'南门','单击画面锁定鼠标，移动鼠标直接转向','south'],
     [150,'南门广场','B 骑车　·　Shift 加速　·　按住 Alt 自由观察','ride'],
     [102,'求是楼与圆楼','W 前进　·　A / D 转弯　·　空格刹车','gate'],
     [90,'中博湖','V 切换第一人称','lake'],
     [195,'鼎山东路','沿栗子山东坡骑行，经过梅苑和梅兰西街','east'],
     [87,'大草坪','W A S D 移动　·　Shift 跑步','lawn'],
     [174,'图书馆','从七彩台阶走进阅览室','library'],
     [99,'战邮广场花架','沿花架步行至战邮广场','vine'],
     [96,'安恒青春剧场','靠近空座按 E 就座','theatre'],
     [85,'南三食堂','沿中央过道走向取餐区','dining'],
     [88,'北区运动场','沿红色跑道前往看台','field'],
     [96,'材料学科楼','从空中看学科楼群','material'],
     [78,'西区花田','T 切换时段','flowers'],
     [86,'梅兰西街','沿街看看店铺的橱窗','shop'],
     [94,'鼎新大道','骑行车灯随天色亮起','night'],
     [84,'中博湖夜景','P 保存无界面照片','reflection'],
     [106,'南邮仙林漫游','M 校园地图　·　X 俯瞰校区','end']
   ]
   let view=null
   const buttons=(...keys)=>{g.control.active=new Set(keys)}
   const spawn=(u,v,yaw,pitch)=>q.spawn((u-1180)*.64,(v-3000)*.64,yaw*Math.PI/180,pitch*Math.PI/180)
   const tour=window.exteriorSequence?.({g,q,ease,buttons,spawn,fps})
   const timeline=tour?.timeline||classic
   function setup(id){
     g.control.reset()
     q.first=['lake','library','vine','theatre','dining','field','material','shop','reflection'].includes(id)
     q.boom=6.6
     switch(id){
       case 'south':g.travel(g.get('south'));break
       case 'ride':g.action('cycle');break
       case 'gate':q.boom=7.9;q.pitch=.119;break
       case 'lake':g.travel(g.get('lake'));break
       case 'east':spawn(1387,2461,7,-13);g.action('cycle');break
       case 'lawn':g.action('style1');g.travel(g.get('lawn'));break
       case 'library':q.spawn(14.97,-590.08,-Math.PI/2,.173);break
       case 'vine':g.travel(g.get('arbor'));break
       case 'theatre':g.travel(g.get('audience'));break
       case 'dining':g.travel(g.get('dining3'));break
       case 'field':spawn(867,892,121,2);break
       case 'material':spawn(982,1405,73,-13);break
       case 'flowers':g.action('time1');g.travel(g.get('westflowers'));break
       case 'shop':spawn(1405,2215,213,3);break
       case 'night':g.action('time2');g.travel(g.get('gallery'));g.action('cycle');q.pitch=-.108;break
       case 'reflection':g.travel(g.get('lake'));break
       case 'end':
         g.action('time0')
         g.action('overview')
         view={x:orbit.x,z:orbit.z,yaw:orbit.yaw,pitch:orbit.pitch,dist:orbit.distance}
         break
     }
   }
   const caption=(name,hint)=>{
     c.save()
     c.setTransform(w/1600,0,0,h/900,0,0)
     const shade=c.createLinearGradient(0,705,0,900)
     shade.addColorStop(0,'rgba(5,19,33,0)')
     shade.addColorStop(1,'rgba(4,20,35,.55)')
     c.fillStyle=shade;c.fillRect(0,705,1600,195)
     c.textAlign='left';c.textBaseline='middle'
     c.shadowColor='rgba(3,20,35,.58)';c.shadowBlur=7;c.shadowOffsetY=2
     c.fillStyle='#ffdd93';c.fillRect(56,779,4,18)
     const family='"Microsoft YaHei UI","Microsoft YaHei",sans-serif'
     c.font='600 16px '+family;c.fillStyle='#fff'
     c.fillText('南京邮电大学  ·  仙林校区',72,788)
     c.font='bold 42px '+family;c.fillText(name,54,837)
     c.shadowBlur=c.shadowOffsetY=0
     c.font='500 19px '+family
     const width=c.measureText(hint).width+48
     c.fillStyle='rgba(13,39,56,.78)'
     c.beginPath();c.roundRect(1544-width,807,width,49,25);c.fill()
     c.textAlign='center';c.fillStyle='#fff';c.fillText(hint,1544-width*.5,831.5)
     c.restore()
   }
   window.recordShot=(j,i,draw)=>{
     const [count,place,hint,id]=timeline[j],f=i/(count-1),r=ease(f)
     if(!i){if(tour)tour.start(j);else setup(id)}
     if(tour)tour.input(j,f,r)
     else if(id==='south'){
       if(i>8)buttons('KeyW')
       q.pitch=-.025+.039*r
     }else if(id==='ride'){
       buttons('KeyW','ShiftLeft')
       const off=ease((f-.05)*3.6)-ease((f-.54)*3.35)
       q.freeLook=true;q.orbitYaw=off*1.57;q.orbitPitch=-off*.122
       q.pitch=.015+.036*r
     }else if(id==='gate'){
       buttons('KeyW','ShiftLeft')
       q.pitch=.094+.075*r
     }else if(id==='lake'){
       q.yaw=2.223-.56*r;q.pitch=-.059+.109*r
     }else if(id==='east'){
       buttons('KeyW','ShiftLeft')
       q.yaw=.122*(1-ease((f-.48)*2.5))
       q.pitch=-.201+.138*r
       q.freeLook=true;q.orbitYaw=.217*Math.sin(f*Math.PI*2)*Math.sin(f*Math.PI)
     }else if(id==='lawn'){
       buttons('KeyW','ShiftLeft')
       q.pitch=-.058+.028*r
       q.freeLook=true;q.orbitYaw=-.068+.141*r
     }else if(id==='library'){
       buttons(...(f>.697?['KeyW']:['KeyW','ShiftLeft']))
       q.pitch=.198-.225*ease((f-.215)*3.06)
     }else if(id==='vine'){
       buttons('KeyW')
       q.pitch=.172-.105*r
       q.freeLook=true;q.orbitYaw=.207-.412*r
     }else if(id==='theatre'){
       buttons('KeyW')
       q.pitch=-.092+.14*r
     }else if(id==='dining'){
       buttons('KeyW')
       q.pitch=.065-.1*r
       q.freeLook=true;q.orbitYaw=-.43+.728*r
     }else if(id==='field'){
       buttons('KeyW','ShiftLeft')
       q.freeLook=true;q.orbitYaw=-.235+.506*r
       q.pitch=.019+.067*r
     }else if(id==='flowers'){
       buttons('KeyW')
       q.freeLook=true;q.orbitYaw=-.23+.415*r;q.orbitPitch=-.073
     }else if(id==='shop'){
       buttons('KeyW')
       q.freeLook=true;q.orbitYaw=.198-.525*r
       q.pitch=.071-.102*r
     }else if(id==='night'){
       buttons('KeyW','ShiftLeft')
       q.pitch=-.108+.095*r
       q.freeLook=true;q.orbitYaw=-.497*(1-r)
     }else if(id==='reflection'){
       q.yaw=1.758+.444*r;q.pitch=-.146+.161*r
     }else if(id==='end'){
       orbit.yaw=view.yaw+.235*(1-r)
       orbit.pitch=view.pitch-.09*(1-r)
       orbit.distance=orbit.ideal=view.dist*(.81+.19*r)
     }
     if(!i&&!orbit.active)q.pose(g.t,1)
     g.step(1/fps,false)
     if(!tour&&['ride','gate','east','night'].includes(id)&&!q.riding)throw Error('Dismount in '+id+' at '+i)
     if(!draw&&i>0){
       if(i%3===0)g.world.life.update(q,g.t,3/fps,!orbit.active,g.world.weather.mode)
       return
     }
     if(tour)tour.camera(j,f,r)
     else if(id==='material'){
       const yaw=1.14+.335*f,radius=87-6*r
       g.camera.position.set(-208+Math.sin(yaw)*radius,33-6*f,-1042.56+Math.cos(yaw)*radius)
       g.camera.rotation.set(-.262+.058*f,yaw-.027,0,'YXZ')
     }
     g.render(i===0?3:1/fps)
     if(!draw)return
     c.drawImage(screen,0,0,w,h)
     caption(id==='library'&&g.indoor?'图书馆 · 阅览室':place,hint)
     const opacity=j===0?1-ease(i/14):j===timeline.length-1?ease((i-count+18)/17):0
     if(opacity>.002){c.fillStyle='rgba(10,32,49,'+opacity+')';c.fillRect(0,0,w,h)}
     return canvas.toDataURL('image/jpeg',.94).split(',')[1]
   }
   return timeline.map(a=>a.slice(0,2))
 },{w,h,fps})
 if(!samples){
   enc=spawn(ffmpeg,['-y','-nostdin','-loglevel','error','-f','image2pipe','-framerate',String(fps),'-vcodec','mjpeg','-i','pipe:0','-an','-c:v','libx264','-preset',exterior?'medium':'fast','-threads','6','-pix_fmt','yuv420p','-crf',exterior?'20':'18','-movflags','+faststart','.test/tour.mp4'],{stdio:['pipe','ignore','inherit'],windowsHide:true})
   await once(enc,'spawn')
 }
 let total=0
 for(let j=0;j<shots.length;j++){
   const [count,name]=shots[j]
   const indices=samples?[Math.floor(count*.17),Math.floor(count*.48),Math.floor(count*.91)]:Array.from({length:count},(_,i)=>i)
   let from=0
   for(const i of indices){
     const frame=await p.evaluate(([j,i,from])=>{
       for(let k=from;k<i;k++)recordShot(j,k,false)
       return recordShot(j,i,true)
     },[j,i,from])
     const data=Buffer.from(frame,'base64')
     if(samples)await writeFile('.test/film-'+j+'-'+indices.indexOf(i)+'.jpg',data)
     else if(!enc.stdin.write(data))await once(enc.stdin,'drain')
     from=i+1;total++
   }
   if(samples)await p.evaluate(([j,from,count])=>{for(let i=from;i<count;i++)recordShot(j,i,false)},[j,from,count])
   console.log(name,total,await p.evaluate(()=>{let g=testGame;return [g.player.riding,g.player.pos.toArray().map(x=>+x.toFixed(2)),g.indoor]}))
 }
 if(!samples){
   const final=once(enc,'close')
   enc.stdin.end()
   assert.equal((await final)[0],0)
   assert.equal(total,60*fps)
   assert.deepEqual(errors,[])
   await copyFile('.test/tour.mp4',exterior?'docs/dingxin-tour.mp4':'docs/campus-tour.mp4')
 }
 assert.deepEqual(requests,[])
 console.log('Tour recorded',total)
}finally{
 if(enc&&!enc.stdin.writableEnded)enc.stdin.end()
 await browser.close()
}
