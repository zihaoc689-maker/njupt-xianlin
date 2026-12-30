import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import {rideStops,pairs,extras} from '../src/visits.js'
import {teachingViews} from '../src/teaching-views.js'
import {duration,teachingCue} from './teaching-reel.mjs'
import {films,paired} from './gallery-data.mjs'

// Confirm the exported flower masks too. Correct dimensions alone would
// accept opaque white quads and blank foliage after a material regression.
for(const id of ['wisteria','vine-dusk','dx-ride','trellis']){
 const {data,info}=await sharp('docs/photos/'+id+'.jpg').removeAlpha().raw().toBuffer({resolveWithObject:true})
 let flowers=0,edges=0
 for(let i=0;i<data.length/2;i+=3){
   const r=data[i],g=data[i+1],b=data[i+2]
   if(b>88&&b-r>17&&b-g>22&&Math.abs(r-g)<23){
     flowers++
     if(Math.abs(b-data[i+5])>28)edges++
   }
 }
 assert(flowers>info.width*info.height*.008&&edges>info.width*info.height*.001,'Missing flowers in '+id)
}
const browser=await chromium.launch({headless:true,channel:process.env.CAMPUS_BROWSER||'chrome',
  args:process.argv.includes('--ui')?['--disable-gpu']:[]})
try{
 await mkdir('.test',{recursive:true})
 const p=await browser.newPage({offline:true,viewport:{width:1440,height:900}})
 const errors=[],network=[]
 p.on('pageerror',e=>{console.error(e);errors.push(e.stack)})
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('request',r=>{if(/^https?:/.test(r.url()))network.push(r.url())})
 p.setDefaultTimeout(8000)
 const url=pathToFileURL('docs/walk.html').href
 const game=pathToFileURL('index.html').href+'#visit/'
 const click=selector=>p.locator(selector).click()
 const shot=async name=>{
   await p.evaluate(async()=>Promise.all(Array.from(document.querySelectorAll('.thumb img[loading=eager],#current')).map(im=>im.decode())))
   await p.screenshot({path:'.test/album'+name+'.jpg',quality:93,fullPage:true})
 }
 const text=selector=>p.locator(selector).textContent()
 const checkSize=async(w,h)=>{
   await p.setViewportSize({width:w,height:h})
   await p.waitForTimeout(100)
   const {width,within}=await p.evaluate(()=>({width:document.documentElement.scrollWidth,
      within:Array.from(document.querySelectorAll('header button, .legend button, footer a, #visit')).every(n=>n.getBoundingClientRect().right<=window.innerWidth)}))
   assert(width<=w&&within,'Layout at '+w)
   const visible=await p.locator('#list [aria-current=true]').evaluate(el=>{
     const item=el.getBoundingClientRect(),list=el.parentNode.getBoundingClientRect()
     return item.top>=list.top-1&&item.bottom<=list.bottom+1&&item.left>=list.left-1&&item.right<=list.right+1
   })
   assert(visible,'Selected thumbnail outside viewport at '+w)
 }
 await p.goto(url)
 await checkSize(1440,900)
 await shot('desktop')
 assert.equal(await text('#title'),rideStops[0][1])
 assert.equal(await text('#total'),String(rideStops.filter(r=>films.find(([n])=>n===r[4])[2]===0).length))
 assert(!await p.locator('#slider').isVisible())
 await click('#switchView')
 assert(await p.locator('#slider').isVisible())
 await click('#switchView')
 for(const [id,,series,key] of films){
   await p.selectOption('#runFilter',id)
   const stops=rideStops.filter(row=>row[4]===id)
   assert(stops.length)
   assert.equal(await p.locator('#list button').count(),stops.length)
   assert.equal(await text('#title'),stops[0][1])
   assert((await text('#clipName')).includes(id))
   const night=stops[0][3][4]===2
   assert.equal((await text('#clipName')).includes('冬夜'),night)
   assert.equal(await p.locator('#depart').getAttribute('href'),'../index.html'+(series===8?'#walk/'+key:night?'#walk/meilan':stops[0][0].startsWith('third-')?'#ride/third':series===4?'#ride/dingshan':series===5?'#walk/east':series===6?'#walk/grove':series===7?'#walk/track':''))
   assert(await p.locator('#reference').isHidden())
   await click('#prev')
   assert.equal(await text('#title'),stops.at(-1)[1])
 }
 await p.selectOption('#runFilter','')
 assert.equal(await p.locator('#list button').count(),rideStops.length)
 await p.goto(url+'#activity-east')
 await p.waitForFunction(()=>document.querySelector('#title').textContent==='大学生活动中心东门')
 for(const [w,h] of [[1920,1080],[1450,780],[980,640],[960,740],[600,780],[359,716],[320,704],[420,881]]){
   await checkSize(w,h)
   if(w===420||w===1450)await shot('-route'+w)
 }
 await checkSize(1440,900)
 await click('#pairs')
 await shot('-pairs')
 const box=await p.locator('#slider').boundingBox()
 await p.mouse.move(box.x+box.width*.39,box.y+box.height*.55)
 await p.mouse.down()
 await p.mouse.move(box.x+box.width*.8,box.y+box.height*.55,{steps:6})
 await p.mouse.up()
 const value=()=>p.locator('#slider').evaluate(e=>e.valueAsNumber)
 assert(Math.abs(await value()-80)<2)
 const n=await value()
 await p.keyboard.press('ArrowRight')
 assert(await value()>n)
 await click('#switchView')
 assert(!await p.locator('#slider').isVisible())
 await click('#switchView')
 await click('#prev')
 assert.equal(await text('#title'),pairs.at(-1)[1])
 await p.keyboard.press('ArrowRight')
 assert.equal(await text('#title'),pairs[0][1])
 await click('#expandPhoto')
 await p.waitForFunction(()=>document.fullscreenElement||document.querySelector('#scene.expanded'))
 await click('#expandPhoto')
 await p.waitForFunction(()=>!document.fullscreenElement&&!document.querySelector('#scene.expanded'))
 for(const [mode,items] of [['#rides',rideStops],['#pairs',pairs],['#extras',extras]]){
   await click(mode)
   const thumbs=p.locator('#list button')
   assert.equal(await thumbs.count(),items.length)
   for(const [i,[id,title,caption]] of items.entries()){
     await thumbs.nth(i).click()
     const data=await p.evaluate(async([ride,compare])=>{
       const relevant=['#current']
       const source=document.querySelector('#reference')
       const ref=new URL(source.href||'about:blank')
       const guide='https://www.sohu.com/a/167519158_349987'
       const shield=['#crest','#crest-lit','#crest-top','#crest-pass','#exhibit-seal','#fascia-seal','#first-sign','#gate-shield','#t1-crest'].includes(location.hash)
       const correct=shield?ref.href===new URL('../assets/njupt.png',location.href).href:
         ref.protocol==='https:'&&(ref.hostname.endsWith('.njupt.edu.cn')||ref.href===guide)
       if(!ride&&(source.hidden||!correct))throw Error('Missing campus reference for '+location.hash)
       if(ride&&(shield?(source.hidden||!correct):!source.hidden))throw Error('Incorrect shield link for '+location.hash)
       if(ride&&document.querySelector('#clipName').hidden)throw Error('Missing reference video for '+location.hash)
       if(compare)relevant.push('#older')
       if(compare===document.querySelector('#switchView').hidden)throw Error('Wrong switch visibility for '+location.hash)
       const thumb=document.querySelector('#list [aria-current=true] img')
       await thumb.decode()
       if(thumb.naturalWidth!==320||thumb.naturalHeight!==180)throw Error('Wrong thumb size '+location.hash)
       for(const sel of relevant){
         const img=document.querySelector(sel)
         await img.decode()
         if(img.naturalWidth!==1920||img.naturalHeight!==1080)throw Error('Wrong size '+img.src)
       }
       return ['#title','#caption','#visit'].map(s=>{const n=document.querySelector(s);return n.href||n.textContent})
     },[items===rideStops,items!==extras&&paired(items[i])])
     assert.deepEqual(data,[title,caption,game+id])
     assert.equal(p.url(),url+'#'+id)
   }
 }
 if(!process.argv.includes('--ui')&&!process.argv.includes('--links'))for(const mode of ['#pairs','#rides','#third','#east','#grove','#track-walk','#teaching','#night']){
 if(mode==='#night'){
   await p.selectOption('#runFilter','37e2371b')
   const [,name]=rideStops.find(([id])=>id==='crest-pass')
   await p.locator('#list').getByRole('button',{name,exact:true}).click()
   assert.equal(p.url(),url+'#crest-pass')
 }
 else if(mode==='#teaching'){
   await p.goto(url+mode)
   await p.waitForURL(url+'#'+teachingViews[0][0])
   assert.equal(await p.inputValue('#runFilter'),'set8')
   assert.equal(await text('#total'),String(teachingViews.length))
   const cues=await p.evaluate(()=>{
     const clips=new Set(window.walkFilms.filter(f=>f[2]===8).map(f=>f[0]))
     return window.walkFrames.filter(v=>clips.has(v.clip)).map(v=>v.cue)
   })
   assert.deepEqual(cues,teachingViews.map(([id])=>teachingCue[id]))
   assert(cues.every((t,i)=>t>(cues[i-1]??0)&&t<duration),'Teaching film cues out of order')
   assert(await p.locator('#switchView').isVisible())
   await p.goto(url+'#t3-red')
   await p.waitForFunction(()=>document.querySelector('#title').textContent==='红灯下的门')
   assert(await p.locator('#switchView').isHidden())
   assert.equal(await p.locator('#depart').getAttribute('href'),'../index.html#walk/teach3')
   assert.match(await text('#helper'),/教三夜游/)
   await checkSize(390,844)
   await shot('-teaching-mobile')
   await checkSize(1440,900)
   await shot('-teaching')
 }
 else if(mode==='#track-walk'){
   await p.goto(url+mode)
   await p.waitForURL(url+'#track-post')
   assert.equal(await p.inputValue('#runFilter'),'set7')
   assert.equal(await text('#total'),'52')
   const cues=await p.evaluate(()=>{
     const clips=new Set(window.walkFilms.filter(f=>f[2]===7).map(f=>f[0]))
     return window.walkFrames.filter(v=>clips.has(v.clip)).map(v=>v.cue)
   })
   assert.equal(cues.length,52)
   assert(cues.every((t,i)=>t>(cues[i-1]??0)&&t<216.6),'South track film cues out of order')
   await p.locator('#list').getByRole('button',{name:'看台下的饮料机',exact:true}).click()
   assert.equal(p.url(),url+'#track-cold')
   assert.equal(await p.locator('#depart').getAttribute('href'),'../index.html#walk/track')
   await click('#switchView')
   assert((await text('#helper')).includes('视点高度跟随各自的地面'))
   await shot('-track')
   await checkSize(390,844)
   await shot('-track-mobile')
   await checkSize(1440,900)
   await click('#switchView')
 }
 else if(mode==='#grove'){
   await p.goto(url+'#grove')
   await p.waitForURL(url+'#service-start')
   assert.equal(await p.inputValue('#runFilter'),'set6')
   assert.equal(await text('#total'),'30')
   await p.locator('#list').getByRole('button',{name:'计算机学科楼连廊',exact:true}).click()
   assert.equal(p.url(),url+'#cs-span')
   assert.equal(await p.locator('#depart').getAttribute('href'),'../index.html#walk/grove')
   await click('#switchView')
   assert((await text('#helper')).includes('视点高度跟随各自的地面'))
   await shot('-grove')
   await checkSize(390,844)
   await shot('-grove-mobile')
   await checkSize(1440,900)
   await click('#switchView')
 }
 else if(mode==='#east'){
   await p.selectOption('#runFilter','set5')
   await p.locator('#list').getByRole('button',{name:'南邮仙林邮局',exact:true}).click()
   assert.equal(p.url(),url+'#east-post')
   assert.equal(await p.locator('#depart').getAttribute('href'),'../index.html#walk/east')
   await click('#switchView')
   assert((await text('#helper')).includes('季节和时段相同'))
   await shot('-east')
   await click('#switchView')
 }
 else if(mode==='#third'){
   await p.selectOption('#runFilter','88a6d926')
   await p.locator('#list').getByRole('button',{name:'南邮时光餐厅',exact:true}).click()
   assert.equal(p.url(),url+'#third-east')
   assert.equal(await p.locator('#depart').getAttribute('href'),'../index.html#ride/third')
   await click('#switchView')
   assert((await text('#helper')).includes('季节和时段相同'))
   await shot('-third')
   await click('#switchView')
 }
 else await click(mode)
 if(mode==='#rides')await p.selectOption('#runFilter','141809')
 await click('#playFilm')
 await p.waitForFunction(()=>{
   const v=document.querySelector('video')
   return v.readyState>=2&&!v.seeking&&!v.paused&&v.currentTime>.05
 })
 const info=await p.locator('video').evaluate(v=>[v.videoWidth,v.videoHeight,v.duration])
 console.log('MP4',info)
 assert.deepEqual(info.slice(0,2),[1280,720])
 assert.equal(info[2],({'#pairs':60,'#night':74.4,'#east':92.1,'#grove':200.7,'#track-walk':216.6,'#teaching':60,'#third':77.1,'#rides':180})[mode])
 assert.equal(await p.locator('#seekFilm').isVisible(),mode!=='#pairs')
 if(mode==='#teaching'){
   assert.match(await text('#playFilm'),/一分钟集锦/)
   assert.match(await text('#seekFilm'),/长片/)
   assert.equal(await p.locator('video').getAttribute('src'),'web/teaching-minute.mp4')
   await click('#seekFilm')
   await p.waitForFunction(t=>{
     const v=document.querySelector('video')
     return v.readyState>=2&&!v.seeking&&v.currentTime>=t-.02&&v.currentTime<t+2&&!v.paused
   },teachingCue['t3-red'])
   assert.equal(await p.locator('video').evaluate(v=>v.duration),duration)
   assert.equal(await text('#seekFilm'),'返回短片')
   await click('#seekFilm')
   await p.waitForFunction(()=>{
     const v=document.querySelector('video')
     return v.readyState>=2&&v.duration===60&&v.currentTime>.05&&v.currentTime<3&&!v.paused
   })
   assert.equal(await p.locator('video').getAttribute('src'),'web/teaching-minute.mp4')
 }
 if(mode==='#rides'){
   assert.equal(await text('#seekFilm'),'定位到 00:15')
   await click('#seekFilm')
   await p.waitForFunction(()=>{
     const v=document.querySelector('video')
     return !v.seeking&&v.currentTime>=15&&v.currentTime<18&&!v.paused
   })
 }
 if(mode==='#grove'){
   assert.equal(await text('#seekFilm'),'定位到 02:36')
   await click('#seekFilm')
   await p.waitForFunction(()=>{
     const v=document.querySelector('video')
     return !v.seeking&&v.currentTime>=156.49&&v.currentTime<160&&!v.paused
   })
 }
 if(mode==='#track-walk'){
   assert.equal(await text('#seekFilm'),'定位到 02:01')
   await click('#seekFilm')
   await p.waitForFunction(()=>{
     const v=document.querySelector('video')
     return !v.seeking&&v.currentTime>=121.19&&v.currentTime<125&&!v.paused
   })
 }
 if(mode==='#east'){
   assert.equal(await text('#seekFilm'),'定位到 01:08')
   await click('#seekFilm')
   await p.waitForFunction(()=>{
     const v=document.querySelector('video')
     return !v.seeking&&v.currentTime>=68.29&&v.currentTime<71&&!v.paused
   })
 }
 if(mode==='#third'){
   assert.equal(await text('#seekFilm'),'定位到 00:25')
   await click('#seekFilm')
   await p.waitForFunction(()=>{
     const v=document.querySelector('video')
     return !v.seeking&&v.currentTime>=25.39&&v.currentTime<28&&!v.paused
   })
 }
 if(mode==='#night'){
   assert.equal(await text('#seekFilm'),'定位到 01:10')
   await click('#seekFilm')
   await p.waitForFunction(()=>{
     const v=document.querySelector('video')
     return !v.seeking&&v.currentTime>=70.57&&v.currentTime<73&&!v.paused
   })
   await p.setViewportSize({width:360,height:780})
   await p.screenshot({path:'.test/album-seek.jpg',quality:93})
   assert(await p.locator('#film').evaluate(d=>d.scrollWidth<=d.clientWidth))
   await p.setViewportSize({width:1440,height:900})
 }
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>document.querySelector('video').paused)
 }
 await p.goto(url+'#approach')
 await p.reload()
 for(const [w,h] of [[1366,768],[1024,768],[920,700],[320,720],[360,740],[390,844]]){
   await checkSize(w,h)
   if(w===390||w===1366)await shot(w===390?'mobile':'compact')
 }
 await click('#extras')
 await click('#next')
 assert.equal(await text('#title'),extras[1][1])
 await click('#prev')
 await checkSize(1320,744)
 if(!process.argv.includes('--ui')&&!process.argv.includes('--media'))for(const id of ['evening-start','burger-corner','cargo-bike','divider-lane','crest-lit','first-lit','third-east','third-side','third-west','gate-shield','spirit','lawn-lights','wenyuan-bus','flags-near','crest','bronze','wend','low-stand','return-stair','library-rainbow','services-sunset','lion-dance','zhanyou-front','dingxin','wisteria','dx-ride','southcourt','basket','ride','approach','east','east-gate','east-post','east-shade','east-parcels','service-start','grove-bend','grove-field','grove-row','arts-stair','police-room','cs-span','cs-vine','cs-glass','track-stairs','track-door','track-cold','track-numbers','track-fire','theatre','t1-crest','t2-tower','t3-red','t4-ai','link-pillars']){
   await p.goto(url+'#'+id)
   await p.waitForFunction(href=>document.querySelector('#visit').href===href,game+id)
   await click('#visit')
   await p.waitForFunction(()=>document.documentElement.dataset.ready==='true',null,{timeout:60000})
   await p.locator('#boot').waitFor({state:'hidden'})
   const here=await text('#here')
   console.log(id,'opened',here)
   assert.equal(p.url(),game+id)
   assert.equal(await p.locator('#speed').isVisible(),id==='ride'||id==='dx-ride'||!!rideStops.find(r=>r[0]===id)?.[3][6])
   if(rideStops.some(r=>r[0]===id))assert.match(await text('#clock'),/冬/)
   if(id==='third-east')assert.equal(here,'南三食堂 · 桃李路')
   if(id==='third-side')assert.equal(here,'南三食堂 · 鼎山北路')
   if(id==='third-west')assert.equal(here,'南三食堂 · 西侧停车场')
   if(id==='dingxin')assert.equal(here,'鼎新大道东侧步道')
   if(id==='wisteria'||id==='dx-ride')assert.match(here,/长廊/)
   if(id==='approach'||id==='east')assert.equal(here,'鼎山东路')
   if(id==='east-gate')assert.equal(here,'战邮路')
   if(id==='service-start')assert.equal(here,'学生事务服务中心')
   if(['grove-bend','grove-field','grove-row'].includes(id))assert.equal(here,'林间小路')
   if(id==='arts-stair')assert.equal(here,'文科楼东侧广场')
   if(id==='police-room')assert.equal(here,'仙林大学城中心警务室')
   if(id==='cs-vine')assert.equal(here,'学科楼花架')
   if(['cs-span','cs-glass'].includes(id))assert.equal(here,'计算机学科楼南侧')
   if(id==='east-post')assert.equal(here,'南邮仙林邮局')
   if(id==='east-shade')assert.equal(here,'东门取餐柜')
   if(id==='east-parcels')assert.equal(here,'快递服务中心')
   if(id==='southcourt')assert.equal(here,'南区网球场')
   if(/^t[1-4]-/.test(id))assert(here.includes('教'+' 一二三四'[id[1]]),here)
   if(id==='link-pillars')assert.match(here,/连廊/)
   if(id==='track-cold')assert.equal(here,'南操 · 补给点')
   if(id==='track-door')assert.equal(here,'南区排球场')
   if(id==='track-fire')assert.equal(here,'微型消防站')
   if(id==='basket')assert.equal(here,'南区篮球场')
   if(id==='theatre')assert(here.includes('剧场'))
   await shot('-'+id)
 }
 assert.deepEqual(errors,[])
 assert.deepEqual(network,[])
 console.log(rideStops.length,'ride stops,',films.length,'clips,',pairs.length,'comparisons +',extras.length,'scenes, controls, responsive layout and local links OK')
}finally{await browser.close()}
