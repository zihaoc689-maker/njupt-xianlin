import * as T from 'three'
import {shadowProjector} from './projector.js'
import {Player} from './player.js'
import {Controls} from './input.js'
import {marketTrip} from './meilan-walk.js'
import {schoolTrip} from './teaching-walk.js'
import {trackTrip} from './track-walk.js'
import {groveTrip} from './grove-walk.js'
import {eastTrip} from './east-walk.js'
import {thirdTrip} from './third-ride.js'
import {dingshanTrip} from './dingshan-ride.js'
import {Navigation} from './navigation.js'
import {Trail} from './trail.js'
import {prepareDraws} from './prepare-draws.js'
import {balancedResolution,frameQueue} from './frame-pacing.js'
import {sceneOutput} from './ambient-occlusion.js'
import {makeWorld} from './world.js'
import {clocks} from './weather.js'
import {icon,decorate} from './icons.js'
import {CampusMap} from './map.js'
import {nearest,formatDistance} from './places.js'
import {exteriorLabel} from './exterior-places.js'
import {arrive} from './visits.js'
import {clamp,dist,wrap,smooth} from './math.js'
import {Ambience} from './ambience.js'
import {Overlook} from './overlook.js'
import {installUpdates} from './updates.js'

const $=selector=>document.querySelector(selector)
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
const canvas=$('#scene')
const storageKey='NJUPT-xianlin-v1'
const controlsList=[
  ['前后左右移动','W A S D'],['跑步','按住 Shift'],['跳跃','空格'],['坐下或起身','E'],
  ['人物转向','移动鼠标'],['自由观察','按住 Alt'],['锁定或释放鼠标','L'],['释放鼠标','Esc'],['拉近或拉远','滚轮'],['切换人称','V'],
  ['前进与后退','↑ ↓'],['转向与抬头低头','← → / Q F'],['校园地图','M'],['自动跑步或骑行','G'],['鸟瞰与返回漫游','X'],['在鸟瞰准星处落地','Enter'],
  ['骑自行车或下车','B'],['骑行刹车','空格'],['切换时段','T'],['开关环境声','N'],['查看漫游手册','J'],['显示或隐藏界面','H'],
  ['拍照模式','C'],['保存照片','P'],['回到南门','R'],['设置','O'],['查看操作说明','?'],['返回漫游','Esc']
]
let noticeId
function notify(txt){
  const e=$('#notice')
  clearTimeout(noticeId)
  e.textContent=txt;e.classList.add('show')
  noticeId=setTimeout(()=>e.classList.remove('show'),2440)
}
function safeRead(){
  try{return JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{return {}}
}
function failure(error){
  console.error(error)
  $('#boot').hidden=false;$('#boot').classList.remove('done')
  $('#failure').hidden=false
  $('#loading').textContent='场景载入遇到问题'
  $('#failure p').textContent='请使用新版 Chrome 或 Edge 打开，并在浏览器设置中开启图形加速。'+(error?.message||'')
}
async function progress(v,msg){
  $('#fill').style.width=(v*100)+'%'
  $('#percent').textContent=Math.round(v*100)+'%'
  $('#loading').textContent=msg
  await nextFrame()
}
async function start(){
  decorate()
  $('#controlsTable').innerHTML=controlsList.map(([label,key])=>'<div>'+label+'<kbd>'+key+'</kbd></div>').join('')
  const saved=safeRead(),touch=matchMedia('(pointer:coarse)').matches
  let prefs={winter:saved.winter===true,style:saved.style===1?1:0,quality:[0,1,2].includes(saved.quality)?saved.quality:touch?0:1,keys:saved.keys!==false,crowd:saved.crowd!==false}
  const visited=new Set(Array.isArray(saved.visited)?saved.visited:[])
  function store(){
    try{localStorage.setItem(storageKey,JSON.stringify({...prefs,visited:[...visited]}))}catch{}
  }
  await progress(.04,'准备三维画面')
  const bench=__TEST__?location.hash:''
  // The post-processing path already resolves MSAA before its full-screen triangle.
  const antialias=!touch&&!bench.includes('aa0')
  const post=antialias&&!bench.includes('ao0')&&!bench.includes('log')
  const renderer=new T.WebGLRenderer({canvas,alpha:false,antialias:antialias&&!post,logarithmicDepthBuffer:bench.includes('log'),powerPreference:'high-performance'})
  const queue=frameQueue(renderer.getContext())
  renderer.shadowMap.type=T.PCFSoftShadowMap
  renderer.shadowMap.enabled=true
  const camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.145,2300)
  const world=await makeWorld(renderer,progress)
  const {scene,site,weather}=world
  weather.winter=prefs.winter
  const output=sceneOutput(renderer,scene,camera,weather,post)
  await progress(.79,'放置校园路标')
  const player=new Player(world,camera)
  const castShadows=shadowProjector(renderer,world,player)
  weather.lightActors()
  const nav=new Navigation(site),trail=new Trail(scene,site)
  const audio=new Ambience()
  const points=world.ctx.points,stamps=points.filter(q=>q.stamp).sort((a,b)=>a.stamp-b.stamp)
  const get=id=>points.find(p=>p.id===id)
  const outdoor=points.filter(p=>!p.indoor)
  nav.anchors=outdoor
  for(const p of points)if(p.indoor)site.roomAt(...p.target).place=p
  const control=new Controls(canvas,player,action)
  function sensitivity(value){
    const n=Math.round(clamp(value,40,190)/5)*5
    prefs.sensitivity=n
    control.sensitivity=n/100
    $('#sensitivity').value=n
    $('#senseValue').textContent=n+'%'
  }
  sensitivity(Number.isFinite(saved.sensitivity)?saved.sensitivity:100)
  $('#sensitivity').addEventListener('input',e=>{sensitivity(+e.target.value);store()})
  const orbit=control.orbit=new Overlook(camera,site)
  orbit.labels(get)
  player.setStyle(prefs.style)
  let modal='',photoMode=false,showHud=true,local=points[0],indoor=false,label='南门'
  let map=null,t=0,manual=false,tickHud=-1,last=0,pausedAt=0,qualityFactor=1
  await progress(.86,'绘制校园地图')
  map=new CampusMap(world.ctx,points,player,nav,visited,action)
  const dimensions=new T.Vector2(),budget=balancedResolution()
  function size(){
    const w=innerWidth,h=innerHeight
    const q=prefs.quality
    const ceiling=[1040000,2470000,5260000][q]
    const ratio=Math.min(devicePixelRatio*(q===0?.8:q===1?1:1.32),Math.sqrt(ceiling/(w*h)))*qualityFactor
    const scale=Math.max(.48,Math.min(2,ratio))
    renderer.getSize(dimensions)
    if(dimensions.x!==w||dimensions.y!==h||scale!==renderer.getPixelRatio()){
      renderer.setDrawingBufferSize(w,h,scale)
      queue.reset()
    }
    camera.aspect=w/h;camera.updateProjectionMatrix()
    if(modal==='atlas')map.draw()
    else if(!modal)map.mini(t,true)
  }
  function quality(level){
    prefs.quality=level;qualityFactor=1;budget.reset()
    world.lake.userData.reflect=level>0
    world.weather.u.uReflectionSteps.value=[9,14,16][level]
    world.ctx.detail=level
    weather.shadowQuality(level,renderer.capabilities.maxTextureSize)
    // The low preset omits shadow rendering and receiving. Switching
    // USE_SHADOWMAP itself would recompile every outdoor shader.
    renderer.shadowMap.autoUpdate=level>0
    renderer.shadowMap.needsUpdate=false
    size()
  }
  quality(prefs.quality)
  window.addEventListener('resize',size)
  window.addEventListener('fullscreenchange',refresh)
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();queue.reset();failure(Error('图形上下文丢失，请重新载入。'))})
  function counter(){
    const n=stamps.filter(p=>visited.has(p.id)).length
    $('#progress').textContent='漫游印章  '+n+' / '+stamps.length
    $('#total').textContent=n+' / '+stamps.length
    return n
  }
  function journal(){
    $('#stampInfo').textContent='本次已经走了 '+formatDistance(player.meters)+'，累计收集了 '+counter()+' 枚印章。'
    const images=['home','leaf','book','leaf','school','north','star','meal','pin','run','star','school','leaf','leaf','home','home']
    $('#stamps').innerHTML=stamps.map((p,i)=>{
      const found=visited.has(p.id)
      const tone=['#157168','#326698','#a65a3c','#71609b'][i%4]
      return '<button data-poi="'+p.id+'" class="'+(found?'inked':'')+'" style="--tone:'+tone+'" title="'+(found?'已到访':'查看位置')+'"><small>'+String(i+1).padStart(2,'0')+'</small><i>'+icon(images[i],23)+'</i>'+p.short+'</button>'
    }).join('')
  }
  function refresh(){
    const mode=weather.mode,s=audio.on
    $('#hud').hidden=!showHud||photoMode||!!modal||orbit.active
    $('#backHud').hidden=showHud||photoMode||!!modal||orbit.active
    $('#survey').hidden=!orbit.active||!!modal||!showHud
    document.body.classList.toggle('surveying',orbit.active)
    $('#cameraMode').hidden=!photoMode||!!modal
    $('#sound').innerHTML=icon(s?'sound':'mute')
    $('#full').innerHTML=icon(document.fullscreenElement?'unfull':'full')
    $('#clock').innerHTML=icon(['sun','sunset','moon'][mode])+'<span>'+(weather.winter?['冬日','冬暮','冬夜'][mode]:clocks[mode])+'</span>'
    $('#hotbar').hidden=!prefs.keys
    $('#switchView').textContent=player.first?'第三人称':'切换视角'
    $('#moveText').textContent=player.riding?'骑行':'移动'
    $('#fastText').textContent=player.riding?'加速':'跑步'
    $('#mouseLock span').textContent=control.captured?'转向 · Esc 释放':control.cursorFree?'单击重新锁定':'单击画面锁定鼠标'
    $('#mouseLock').setAttribute('aria-pressed',control.captured)
    $('#rideKey span').textContent=player.riding?'下车':'骑车'
    $('#route span').textContent=player.riding?'骑行引导':'步行引导'
    $('#leap').setAttribute('aria-label',player.riding?'刹车':'跳跃')
    $('#leap').innerHTML=player.riding?'<span>刹车</span>':icon('jump')
    $('#dash').setAttribute('aria-label',player.riding?'加速开关':'跑步开关')
    $('#rideBtn').setAttribute('aria-pressed',player.riding)
    $('#rideBtn').classList.toggle('active',player.riding)
    $('#speed').hidden=!player.riding
    $('#speed strong').textContent=Math.round(player.speed*3.6)
    for(let button of document.querySelectorAll('.choices button')){
      const val=button.dataset.do
      const match=['time'+mode,'season'+Number(weather.winter),'quality'+prefs.quality,'style'+prefs.style,player.first?'first':'third'].includes(val)
      button.classList.toggle('active',match);button.setAttribute('aria-pressed',match)
    }
    for(const [id,value] of [['toggleSound',s],['toggleKeys',prefs.keys],['togglePeople',prefs.crowd],['dash',control.holdRun]]){
      $('#'+id).classList.toggle('active',value);$('#'+id).setAttribute('aria-pressed',value)
    }
    counter();tickHud=-1
  }
  function open(panel='',p=null){
    if(orbit.active&&panel)endOrbit()
    if(panel){showHud=true;photoMode=false;$('#notice').classList.remove('show')}
    const was=modal
    modal=panel
    $('#cover').hidden=!panel
    for(const el of document.querySelectorAll('.panel'))el.hidden=el.id!==panel
    control.pause(!!panel)
    if(!panel){
      document.activeElement?.blur()
      if(was)canvas.focus({preventScroll:true})
    }else{
      player.stop()
      if(panel==='atlas')map.open(p||nav.goal||local)
      if(panel==='journal')journal()
      if(panel!=='atlas')$('#'+panel+' .sheetBody').scrollTop=0
      $('#'+panel+' .x').focus({preventScroll:true})
    }
    refresh()
  }
  function travel(p){
    if(orbit.active)endOrbit()
    nav.cancel()
    player.spawn(...p.target,p.yaw,p.pitch)
    open()
    identify(false)
    player.pose(t,1)
    map.mini(t,true)
    notify('已到达 · '+p.label)
  }
  function beginOrbit(wide){
    $('#notice').classList.remove('show')
    const f=modal==='atlas'?map.focus:null
    const [x,z]=f?f.pos:[player.pos.x,player.pos.z]
    orbit.begin(x,z,player.yaw,wide)
    if(document.pointerLockElement)document.exitPointerLock()
    player.stop();player.resetLook()
    photoMode=false;showHud=true
    for(const av of player.avatars)av.root.visible=false
    player.bike.root.visible=false
    player.shadow.visible=false
    open()
  }
  function endOrbit(){
    orbit.end()
    player.bike.root.visible=player.riding
    control.reset()
    showHud=true
    weather.boost=1;weather.u.uSurvey.value=0
    player.pose(t,1)
    control.cursorFree=false
    if(control.hadLock)control.engage()
    refresh()
  }
  function recordedTrip(trip,startup=false){
    const track=trip==='trackWalk',grove=trip==='groveWalk',third=trip==='thirdRide',east=trip==='eastWalk',cycling=third||trip==='dayRide'
    if(orbit.active)endOrbit()
    const school=/^school-(teach[1-4]|link)$/.exec(trip)?.[1]
    const goal=school?schoolTrip(school,get):track?trackTrip(get('fire-station')):grove?groveTrip(get('computer-south')):east?eastTrip(get('post')):third?thirdTrip(get('south3')):cycling?dingshanTrip(site,get('square')):marketTrip(site,get('south1'))
    nav.cancel()
    player.spawn(...goal.route[0],goal.initialYaw,goal.initialPitch)
    player.first=true
    if(cycling)player.toggleBike()
    weather.mode=school||trip==='nightWalk'?2:0
    weather.winter=true
    if(trip==='nightWalk')world.life.startWalk(t)
    control.lastLook=-1e6
    if(!startup)open()
    nav.to(player.pos,goal,true,cycling)
    tickHud=-1
    identify(false)
    player.pose(t,1)
    if(!startup)map.mini(t,true)
    refresh()
    const tour=school?goal.label:track?'南操漫步':grove?'林间漫步':east?'东门漫步':third?'环骑南三':cycling?'鼎山骑行':'梅兰夜行'
    notify(tour+(touch?' · 推动摇杆接管':' · G 暂停或继续，WASD 接管'))
    return school?goal.label:track?'东门':grove?'学生事务服务中心':east?'东门':third?'南三食堂':cycling?'南门':'梅兰一条街'
  }
  function startGuide(){
    const p=map.focus
    player.stand()
    if(!p)return
    if(nav.to(player.pos,p,false,player.riding)){
      open();notify(player.riding?'沿箭头骑行，或按 G 自动骑行':'沿箭头步行，或按 G 自动跑步')
    }else notify('通路暂不可达，可以试试直接前往')
  }
  async function action(cmd){
    if(!cmd)return
    if(cmd==='aerial'||cmd==='overview'){
      if(orbit.active){if(cmd==='overview')orbit.full();else endOrbit()}
      else beginOrbit(cmd==='overview')
      return
    }
    if(orbit.active){
      if(cmd==='north'){orbit.yaw=0;orbit.pose();return}
      if(cmd==='close'||cmd==='view'){endOrbit();return}
      if(cmd==='land'||cmd==='enter'){
        const landing=orbit.landing(nav)
        if(landing)travel(landing)
        else notify('请将准星移到校区内')
        return
      }
      if(cmd==='orbitIn'||cmd==='orbitOut'){orbit.zoom(cmd==='orbitIn'?-260:260);return}
      if(['lock','interact','guide','jump','camera','cycle'].includes(cmd))return
    }
    if(modal&&['jump','dash','guide','interact','lock','hud','camera','photo','cycle'].includes(cmd))return
    if(cmd==='map'){open(modal==='atlas'?'':'atlas');return}
    if(cmd==='list'){$('#atlas').classList.toggle('listing');map.search.focus();return}
    if(cmd==='help'){open(modal==='instructions'?'':'instructions');return}
    if(cmd==='sharing'){open('sharing');return}
    if(cmd==='settings'){open(modal==='config'?'':'config');return}
    if(cmd==='book'){open(modal==='journal'?'':'journal');return}
    if(cmd==='close'){
      if(modal==='atlas'&&$('#atlas').classList.contains('listing')){
        $('#atlas').classList.remove('listing');document.activeElement.blur();map.draw();return
      }
      if(modal)open()
      else if(photoMode||!showHud){photoMode=false;showHud=true;refresh()}
      else if(nav.goal){nav.cancel();notify('已结束引导')}
      return
    }
    if(cmd==='home'){travel(points[0]);return}
    if(cmd==='direct'||(cmd==='enter'&&modal==='atlas')){travel(map.focus);return}
    if(cmd==='route'){startGuide();return}
    if(/^school-(teach[1-4]|link)$/.test(cmd)||cmd==='nightWalk'||cmd==='dayRide'||cmd==='thirdRide'||cmd==='eastWalk'||cmd==='groveWalk'||cmd==='trackWalk'){recordedTrip(cmd);return}
    if(cmd==='near'){map.near();return}
    if(cmd==='fit'){map.fitAll();return}
    if(cmd==='plus'||cmd==='minus'){map.scaleBy(cmd==='plus'?1.46:1/1.46);return}
    if(cmd==='cancel'){nav.cancel();player.stop();tickHud=-1;return}
    if(cmd==='guide'){
      if(!nav.goal){open('atlas');return}
      if(nav.auto){nav.auto=false;player.stop();notify(player.riding?'已暂停自动骑行':'已暂停自动跑步')}
      else{
        player.stand()
        if(!nav.to(player.pos,nav.goal,true,player.riding)){notify('请在地图上重新选点');return}
        control.lastLook=-1e6
        notify((player.riding?'自动骑行':'自动跑步')+'中，按 WASD 接管')
      }
    }
    if(cmd==='camera'){photoMode=!photoMode;showHud=true}
    if(cmd==='frame')$('#reticle').hidden=!$('#reticle').hidden
    if(cmd==='hud'){if(photoMode)photoMode=false;else showHud=!showHud}
    if(cmd==='photo'){capture();return}
    if(cmd==='jump'){
      if(player.riding){player.stop();nav.auto=false}
      else control.jump=true
    }
    if(cmd==='cycle'){
      const wasRiding=player.riding,msg=player.toggleBike()
      if(nav.goal?.route&&wasRiding!==player.riding)nav.auto=false
      if(player.riding&&!touch)control.engage()
      notify(player.riding&&touch?'开始骑行 · 推动摇杆，点跑步图标加速':msg)
    }
    if(cmd==='dash')control.holdRun=!control.holdRun
    if(cmd==='interact'&&!player.seat())notify('靠近长椅或室内座位后按 E')
    if(cmd==='view'||cmd==='first'||cmd==='third'){
      const old=player.first
      if(cmd==='view')player.toggleView()
      else player.first=cmd==='first'
      if(old!==player.first&&!modal)notify(player.first?'第一人称':'第三人称')
    }
    if(cmd==='lock'){
      try{await control.toggleLock();if(document.pointerLockElement)notify('已锁定鼠标 · 按 Esc 释放')}
      catch{action('lockError')}
    }
    if(cmd==='lockError')notify(canvas.requestPointerLock?'浏览器暂未锁定鼠标，请稍后再单击画面':'当前浏览器无法锁定鼠标，可用方向键转身')
    if(cmd==='full'){
      try{if(document.fullscreenElement)await document.exitFullscreen()
      else await document.documentElement.requestFullscreen()}
      catch{notify('当前浏览器未启用全屏，可按 F11 切换')}
    }
    if(cmd==='sound'){
      try{await audio.enable(!audio.on)}catch{notify('当前浏览器未启用音频')}
    }
    if(cmd==='time')weather.mode=(weather.mode+1)%3
    else if(cmd.startsWith('time'))weather.mode=Number(cmd.slice(-1))
    if(cmd==='season0'||cmd==='season1')prefs.winter=weather.winter=cmd==='season1'
    if(cmd==='keys')prefs.keys=!prefs.keys
    if(cmd==='senseReset')sensitivity(100)
    if(cmd==='crowd')prefs.crowd=!prefs.crowd
    if(cmd.startsWith('quality'))quality(Number(cmd.slice(-1)))
    if(cmd.startsWith('style')){prefs.style=Number(cmd.slice(-1));player.setStyle(prefs.style)}
    if(modal)store()
    refresh()
  }
  document.addEventListener('click',e=>{
    const button=e.target.closest('button')
    if(button){
      if(button.dataset.pan){
        const [x,z]=button.dataset.pan.split(',').map(Number)
        orbit.move(.33,{x,z,turn:0,tilt:0})
      }else if(button.dataset.do)action(button.dataset.do)
      else if(button.dataset.poi)open('atlas',get(button.dataset.poi))
      if(e.detail)button.blur()
    }else if(e.target===$('#cover'))open()
  })
  function identify(announce=true){
    const p=player.pos
    const here=nearest(outdoor,p.x,p.z)
    const room=site.roomAt(p.x,p.z)?.place
    indoor=!!room
    local=room?(get(room.id)||room):here||null
    const street=site.roadAt(p.x,p.z,1.46)
    label=exteriorLabel(site,p.x,p.y,p.z,room||local,street)||(p.y>10?'鼎山':p.z< -1115?'北区':p.x< -170&&p.z< -650?'学科楼群':p.x>136?'生活区':'仙林校区')
    if(label!==$('#here').textContent)$('#here').textContent=label
    $('#inside').hidden=!indoor
    for(let landmark of stamps){
      if(visited.has(landmark.id))continue
      const xy=[p.x,p.z]
      if(Math.min(dist(xy,landmark.target),dist(xy,landmark.pos))>Math.min(landmark.radius,24))continue
      visited.add(landmark.id);counter();store()
      if(announce)notify('收集印章 · '+landmark.short)
    }
  }
  function updateHud(){
    identify()
    if(!showHud||modal||photoMode)return
    map.mini(t)
    const seat=player.bench||player.nearSeat
    $('#seatHint').hidden=!seat||player.riding
    if(player.riding)$('#speed strong').textContent=Math.round(player.speed*3.6)
    if(seat)$('#seatHint span').textContent=player.bench?'起身':'坐下'
    $('#directions').hidden=!nav.goal
    if(nav.goal){
      const p=nav.path[nav.index]
      const a=Math.atan2(player.pos.x-p[0],player.pos.z-p[1])
      $('#heading').style.transform='rotate('+wrap(player.viewYaw-a)+'rad)'
      $('#routeName').textContent=nav.goal.label
      $('#remaining').textContent='剩余 '+formatDistance(nav.remaining)
      const tag=nav.auto?'pause':player.riding?'cycle':'play'
      if($('#guide').dataset.state!==tag){
        $('#guide').innerHTML=icon(tag,13)+(nav.auto?'暂停':player.riding?'自动骑行':'自动跑步')
        $('#guide').dataset.state=tag
      }
    }
  }

  const previousView=new T.Quaternion()
  let movingFor=0
  function render(dt){
    // Quaternion distance has no discontinuity at ±π. Keep the faster
    // target through brief gaps in mouse events, with no camera smoothing.
    const angle=2*Math.acos(Math.min(1,Math.abs(previousView.dot(camera.quaternion))))
    previousView.copy(camera.quaternion)
    if(modal||photoMode||prefs.quality!==1||dt>.12||dt<=0)movingFor=0
    else if(angle>Math.max(.006,dt*.85)||!orbit.active&&player.speed>.65)movingFor=.18
    else movingFor=Math.max(0,movingFor-dt)
    const riding=player.riding&&!orbit.active
    weather.u.uBike.value.set(-Math.sin(player.yaw),player.bike.tilt-.164,-Math.cos(player.yaw),riding?1:0)
    if(orbit.active){
      weather.boost=clamp(34/orbit.distance,.019,.4)
      weather.u.uSurvey.value=clamp((orbit.distance-289)/535)
      world.update(orbit.x,orbit.ground(),orbit.z,t,dt,true,camera,player)
    }else{
      weather.boost=1-.46*smooth((camera.position.y-8)/67)
      world.update(player.pos.x,player.pos.y,player.pos.z,t,dt,false,camera,player)
    }
    trail.update(nav,player,t,!photoMode&&showHud&&!orbit.active&&!(nav.auto&&nav.goal?.glance))
    world.life.update(player,t,dt,prefs.crowd&&!orbit.active,weather.mode,weather.winter,
      !!(nav.auto&&nav.goal?.glance&&!player.riding&&!orbit.active&&!modal))
    world.checkpoint(orbit.active?orbit.x:player.pos.x,orbit.active?orbit.z:player.pos.z,player,world.life.nearby)
    weather.walkerShadows(world.life.nearby)
    const polish=!orbit.active&&prefs.quality!==0
    world.floor.update(camera,polish)
    world.mirror(camera,player,polish)
    castShadows(orbit.active)
    output(prefs.quality,orbit.active?orbit.distance:0,movingFor>0?'motion':'still')
    if(orbit.active&&showHud)orbit.showLabels()
  }
  function cleanFrame(){
    trail.mesh.visible=false
    output(prefs.quality,orbit.active?orbit.distance:0)
    return canvas
  }
  function capture(){
    cleanFrame()
    const where=orbit.active?'鸟瞰':label
    const name='南邮仙林·'+where+'·'+(weather.winter?'冬季·':'')+clocks[weather.mode]+'-'+Date.now()+'.png'
    canvas.toBlob(blob=>{
      if(!blob){notify('浏览器未能导出照片');return}
      const a=document.createElement('a')
      a.href=URL.createObjectURL(blob);a.download=name
      document.body.appendChild(a);a.click();a.remove()
      setTimeout(()=>URL.revokeObjectURL(a.href),30000)
      notify('已导出照片 · '+where)
    },'image/png')
    $('#flash').animate([{opacity:.65},{opacity:0}],{duration:320,easing:'ease-out'})
  }
  function step(dt,draw=true){
    // On slow graphics devices sample turns on guided routes at least
    // thirty times a second even if multiple samples feed a single frame.
    if(!orbit.active&&!modal&&nav.auto&&dt>1/30){
      const count=Math.ceil(30*dt)
      for(let i=0;i<count;i++)step(dt/count,false)
      if(draw)render(dt)
      return
    }
    t+=dt
    if(orbit.active){
      orbit.move(dt,control.getDrive())
    }else if(!modal){
      const input=control.getDrive()
      nav.update(player,input,dt,performance.now()-control.lastLook>2700,notify)
      const landed=player.tick(t,dt,input)
      if(player.rideNote){notify(player.rideNote);player.rideNote='';refresh()}
      audio.update(player,t,landed,indoor,weather.mode===2)
      if(t-tickHud>.085||tickHud===-1){updateHud();tickHud=t}
    }else player.pose(t,dt)
    if(draw)render(dt)
  }
  let elapsed=0
  function animate(now){
    requestAnimationFrame(animate)
    if(manual||document.hidden)return
    if(modal&&now-pausedAt<112)return
    pausedAt=now
    const delta=clamp((now-last)/1000,.0001,.104)
    last=now
    elapsed+=delta
    step(delta,false)
    if(!queue.available(now))return
    const frame=Math.min(elapsed,.104)
    elapsed=0
    render(frame)
    queue.submitted(now)
    // Allow the balanced preset to lower the render resolution on slower
    // graphics devices, without ever changing the simulation clock.
    if(prefs.quality===1&&t>2&&!modal&&!photoMode){
      const scale=budget.sample(frame,qualityFactor)
      if(scale!==qualityFactor){qualityFactor=scale;size()}
    }else budget.reset()
  }
  document.addEventListener('visibilitychange',()=>{
    queue.reset();budget.reset();elapsed=movingFor=0
    control.reset();last=performance.now()
    audio.pause(document.hidden)
  })
  const route=/^#walk\/(teach[1-4]|link)$/.exec(location.hash)
  const visit=route?recordedTrip('school-'+route[1],true):location.hash==='#walk/track'?recordedTrip('trackWalk',true):
    location.hash==='#walk/grove'?recordedTrip('groveWalk',true):
    location.hash==='#walk/east'?recordedTrip('eastWalk',true):
    location.hash==='#walk/meilan'?recordedTrip('nightWalk',true):
    location.hash==='#ride/dingshan'?recordedTrip('dayRide',true):
    location.hash==='#ride/third'?recordedTrip('thirdRide',true):arrive(location.hash,get,player,weather,world.life)
  await progress(.89,'准备光照与材质')
  const ready=output(prefs.quality,0,'compile')
  refresh()
  player.pose(0,1)
  identify(false);updateHud()
  await ready
  await progress(.91,visit?'前往'+visit:'站在南门前')
  render(visit?3:.016)
  // The budget includes parsing and shader work, measured from navigation.
  // Reserve the last six seconds for the first visible frame on slower GPUs.
  if(!touch&&navigator.deviceMemory>=8&&performance.now()<24000){
    const deadline=Math.min(24000,performance.now()+5000)
    await prepareDraws(renderer,camera,world,deadline,progress)
    if(performance.now()<deadline)castShadows.preload()
    // Queue the night post-process in daylight too if there is time left.
    output(prefs.quality,0,performance.now()<deadline?'preload':'still')
  }
  await progress(1,'准备出发')
  await nextFrame()
  $('#boot').classList.add('done')
  setTimeout(()=>$('#boot').hidden=true,540)
  if(__TEST__){
    window.testGame={world,player,camera,renderer,map,nav,control,points,prefs,step,action,open,travel,get,render,capture,identify,refresh,orbit,
      manual(flag=true){manual=flag;queue.reset();budget.reset();elapsed=0;last=performance.now()},
      rewind(){if(manual){t=0;tickHud=-1}},
      get t(){return t},get here(){return label},get indoor(){return indoor},get panel(){return modal}}
  }
  installUpdates({notify,autostart:!__TEST__,getPhoto:cleanFrame})
  document.documentElement.dataset.ready='true'
  last=performance.now()
  requestAnimationFrame(animate)
}
start().catch(failure)

