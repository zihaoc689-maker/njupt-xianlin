'use strict'
const el=id=>document.getElementById(id)
const {walkFrames,walkFilms}=window
const scene=el('scene'), slider=el('slider'), list=el('list'), film=el('film')
const video=film.querySelector('video'), hint=el('helper').textContent
const num=i=>String(i).padStart(2,'0')
const rides=walkFrames.filter(x=>x.clip)
const groups=[true,false].map(c=>walkFrames.filter(x=>!x.clip&&x.compare===c))
const titles=['梅兰一条街夜行','南门内外','校园风景视频合集','校园风景照片合集','鼎山东路骑行','东门与战邮路','事务中心至计算机学科楼','从东门穿过南操','教学楼一层与连廊']
const clips=new Map(walkFilms.map(([id,title,series,key])=>[id,{title,series,key}]))
const teachingShort={file:'teaching-minute.mp4',poster:'t1-portland',title:'教学楼夜游 · 1 分钟'}
const tours={
  track:{key:'walk/track',label:'南操漫步全程',file:'track-walk.mp4',poster:'track-shelter',title:'从东门穿过南操到微型消防站 · 3 分 37 秒'},
  grove:{key:'walk/grove',label:'林间漫步全程',file:'grove-walk.mp4',poster:'cs-span',title:'从事务中心到计算机学科楼 · 3 分 21 秒'},
  east:{key:'walk/east',label:'东门漫步全程',file:'east-walk.mp4',poster:'east-gate',title:'从东门取餐柜到快递服务中心 · 92.1 秒'},
  third:{key:'ride/third',label:'环骑南三全程',file:'third-ride.mp4',poster:'third-south',title:'环骑南三食堂 · 77.1 秒'},
  night:{key:'walk/meilan',label:'梅兰夜行全程',file:'meilan-night.mp4',poster:'burger-corner',title:'从南二经梅兰一条街到南一 · 74.4 秒'},
  ride:{key:'ride/dingshan',label:'鼎山骑行全程',file:'dingshan-ride.mp4',poster:'bridge-cross',title:'从南门经鼎山东路到战邮广场 · 3 分钟'},
  campus:{file:'dingxin-tour.mp4',poster:'dx-ride',title:'鼎新大道与校园外景'}
}
function tourFor(item){
  const clip=clips.get(item.clip)
  if(clip?.series===8){
    const label=clip.key==='link'?'连廊夜行':'教'+' 一二三四'[clip.key.at(-1)]+'夜游'
    return {key:'walk/'+clip.key,label,file:'teaching-night.mp4',poster:'t1-crest',title:'教学楼与连廊 · 8 分 42 秒',short:teachingShort}
  }
  if(clips.get(item.clip)?.series===7)return tours.track
  if(clips.get(item.clip)?.series===6)return tours.grove
  if(clips.get(item.clip)?.series===5)return tours.east
  if(item.id.startsWith('third-'))return tours.third
  if(item.night)return tours.night
  return item.clip?tours.ride:tours.campus
}
const filter=el('runFilter')
let gallery,number=0
const selected=[0,0,0],full=[false,true,true]
function byFilm(key){
  if(!key)return rides
  if(key.startsWith('set'))return rides.filter(x=>clips.get(x.clip).series===Number(key.slice(3)))
  return rides.filter(x=>x.clip===key)
}
filter.add(new Option('全部视频 · '+rides.length+' 景',''))
for(const [series,name] of titles.entries()){
  if(!byFilm('set'+series).length)continue
  const group=document.createElement('optgroup')
  group.label=name
  const key='set'+series
  group.append(new Option(name+' · '+byFilm(key).length+' 景',key))
  for(const [id,{title,series:n}] of clips)if(n===series)group.append(new Option(id+' · '+title,id))
  filter.append(group)
}
filter.value='set0'
groups[2]=byFilm(filter.value)
function filterRides(){
  groups[2]=byFilm(filter.value)
  show(2,0)
}
filter.onchange=filterRides
// References open on demand. No photo or script is fetched from the web.
const sources=[
  ['crest crest-top crest-lit crest-pass exhibit-seal fascia-seal first-sign gate-shield t1-crest','查看提供的校徽原图','../assets/njupt.png'],
  ['dingxin dx-return','校园法桐养护资料','zbb.njupt.edu.cn/zbggfwl/9668.chtml'],
  ['wisteria vine-dusk dx-ride scholar','校方风景照','www.njupt.edu.cn/17229/list.htm'],
  ['lakewalk bank ganlin wendingspan bridge wish','绿色校园摄影','www.njupt.edu.cn/2024/0117/c53a254737/page.htm'],
  ['axis terrace','正门与圆楼实景','jjy.njupt.edu.cn/2021/0504/c14290a192106/page.htm'],
  ['avenue trellis admin college','校园图文导览','www.sohu.com/a/167519158_349987'],
  ['approach east reverse west side merchants ride walk shop hill directory hillside courtway southcourt','校方地图','www.njupt.edu.cn/17230/list.htm'],
  ['south-flowers south round lake materials court lab-entry cs-stairs dusk arbor flower night','校方风景照','www.njupt.edu.cn/17229/list.htm'],
  ['library rainbow','彩虹天梯实景','www.njupt.edu.cn/2016/0418/c215a100652/page.htm'],
  ['square','战邮广场实景','www.njupt.edu.cn/2022/0930/c53a227307/page.htm'],
  ['meiyuan','梅苑外观','hqc.njupt.edu.cn/2022/0831/c4999a225246/page.htm'],
  ['dorms','K 组团实景','jjc.njupt.edu.cn/2026/0901/c6572a307767/page.htm'],
  ['groves','看台外立面参考','sps.njupt.edu.cn/_t164/2025/0512/c2541a283505/page.htm'],
  ['net','网球场实景','tyb.njupt.edu.cn/_t851/2026/0630/c7257a305601/page.htm'],
  ['basket','篮球场实景','ygb.njupt.edu.cn/2023/1121/c3793a250308/page.htm'],
  ['jump','跳远场地实景','psu.njupt.edu.cn/2025/1118/c16192a292202/page.htm'],
  ['stadium track','校运动会照片','tyb.njupt.edu.cn/2026/1102/c7231a310811/page.htm'],
  ['track-high','北区运动场实景','www.njupt.edu.cn/2026/1024/c17117a310288/page.htm'],
  ['meal canteen canteen-sign','食堂改造照片','hqjt.njupt.edu.cn/2022/0831/c4999a225248/page.htm'],
  ['shuttle','校方站点资料','hqc.njupt.edu.cn/2025/0903/c5002a288069/page.htm'],
  ['ting','三好亭实景','jijin.njupt.edu.cn/2023/0504/c14675a240169/page.htm'],
  ['gym materialfront sports-way','基建处照片','jjc.njupt.edu.cn/'],
  ['reading','图书馆照片','lib.njupt.edu.cn/2026/0602/c1428a303193/page.htm'],
  ['class','教室资料','xxb.njupt.edu.cn/2018/0702/c5251a130478/page.htm'],
  ['theatre','剧场改造照片','hqjt.njupt.edu.cn/2022/0905/c4999a225467/page.htm']
]

function divide(){
  const d=slider.valueAsNumber
  scene.style.setProperty('--divider',d+'%')
  const edge=(scene.clientWidth<560?84:120)*100/scene.clientWidth
  scene.querySelector('.prior').hidden=d<edge
  scene.querySelector('.modern').hidden=d>100-edge
  slider.setAttribute('aria-valuetext','更新前 '+Math.round(d)+'%，更新后 '+Math.round(100-d)+'%')
}

function mode(){
  const item=groups[gallery][number],single=full[gallery]||!item.compare
  el('switchView').hidden=!item.compare
  scene.classList.toggle('single',single)
  el('switchView').querySelector('span').textContent=single?'前后对照':'看新版全图'
  const sameSeason=item.clip&&(clips.get(item.clip).series===0||tourFor(item)===tours.third||tourFor(item)===tours.east)
  const teaching=clips.get(item.clip)?.series===8
  const terrain=teaching||[tours.track,tours.grove].includes(tourFor(item))
  const compare=terrain?'左右拖动看更新前后。两边的地图位置、朝向、季节和时段相同，视点高度跟随各自的地面。':sameSeason?'拖动分界线对照同一机位。左侧为本段更新前，右侧为更新后，两侧的季节和时段相同。':'拖动分界线对照同一机位。左侧为更新前的花季，右侧为按视频还原的冬季。'
  el('helper').textContent=item.clip
    ?single?teaching?'点「到这里漫游」从当前机位出发，或选「'+tourFor(item).label+'」按实拍方向走完全程。':item.night?'点「到这里漫游」从当前机位出发，或选「梅兰夜行全程」自动走到南一。':'用左右方向键切换机位。点「到这里漫游」可从画面中的位置出发。':compare
    :single?'用左右方向键切换照片。选择「到这里漫游」可以从照片附近出发。':hint
  divide()
}

function select(n){
  const photos=groups[gallery]
  number=selected[gallery]=(n+photos.length)%photos.length
  const item=photos[number]
  el('current').src='photos/'+item.id+'.jpg'
  el('current').alt='新版'+item.title
  if(item.compare){
    el('older').src='photos/'+item.id+'-old.jpg'
    el('older').alt='旧版'+item.title
  }
  el('clipName').hidden=!item.clip
  const tour=tourFor(item)
  const guide=tour.key&&(tour!==tours.ride||clips.get(item.clip)?.series===4)
  el('depart').href='../index.html'+(guide?'#'+tour.key:'')
  el('depart').querySelector('span').textContent=guide?tour.label:'从南门出发'
  el('playFilm').title='播放实机视频 · '+(tour.short||tour).title
  el('playFilm').querySelector('span').textContent=tour.short?'一分钟集锦':'实机视频'
  if(item.clip){
    const time=item.night?'冬夜':item.dusk?'冬暮':'冬日'
    el('clipName').textContent=time+' · '+(item.cycling?'骑行':'步行')+'　参考视频 '+item.clip
  }
  el('title').textContent=item.title
  el('caption').textContent=item.text
  el('index').textContent=num(number+1)
  el('visit').href='../index.html#visit/'+item.id
  const reference=sources.find(([keys])=>keys.split(' ').includes(item.id))
  el('reference').hidden=!reference
  if(reference){
    el('reference').querySelector('span').textContent=reference[1]
    const local=reference[2].startsWith('../')
    el('reference').title=local?'在新标签页打开本地原图':'在新标签页打开公开资料，需要联网'
    el('reference').href=local?reference[2]:'https://'+reference[2]
  }
  for(const [i,node] of Array.from(list.children).entries()){
    node.setAttribute('aria-current',i===number?'true':'false')
  }
  mode()
  reveal()
  if(location.hash!=='#'+item.id)history.replaceState(null,'','#'+item.id)
}

// The thumbnails move from a vertical list to a horizontal strip when the
// viewport narrows. Scroll only the strip so the large image stays put.
function reveal(){
  const target=list.children[number]
  if(!target)return
  if(target.offsetTop<list.scrollTop)list.scrollTop=target.offsetTop
  if(target.offsetTop+target.offsetHeight>list.scrollTop+list.clientHeight)
    list.scrollTop=target.offsetTop+target.offsetHeight-list.clientHeight
  if(target.offsetLeft<list.scrollLeft)list.scrollLeft=target.offsetLeft
  if(target.offsetLeft+target.offsetWidth>list.scrollLeft+list.clientWidth)
    list.scrollLeft=target.offsetLeft+target.offsetWidth-list.clientWidth
}

function show(group,index=selected[group]){
  gallery=group
  el('pairs').setAttribute('aria-pressed',group===0)
  el('extras').setAttribute('aria-pressed',group===1)
  el('rides').setAttribute('aria-pressed',group===2)
  el('filterBar').hidden=group!==2
  el('total').textContent=num(groups[group].length)
  list.replaceChildren(...groups[group].map((item,i)=>{
    const b=document.createElement('button'),im=document.createElement('img')
    b.className='thumb'
    im.src='photos/thumbs/'+item.id+'.webp'
    im.alt=''
    im.width=320
    im.height=180
    im.loading=i<12||Math.abs(i-index)<6?'eager':'lazy'
    b.append(im,document.createTextNode(item.title))
    b.onclick=()=>select(i)
    return b
  }))
  select(index)
}

function expandState(){
  const expanded=!!document.fullscreenElement||scene.classList.contains('expanded')
  const label=expanded?'退出全屏':'全屏查看'
  el('expandPhoto').setAttribute('aria-label',label)
  el('expandPhoto').title=label
  divide()
}
el('expandPhoto').onclick=async()=>{
  if(document.fullscreenElement)return document.exitFullscreen()
  if(!scene.classList.contains('expanded')&&scene.requestFullscreen){
    try{await scene.requestFullscreen();return}catch{}
  }
  scene.classList.toggle('expanded')
  expandState()
}
el('switchView').onclick=()=>{full[gallery]=!full[gallery];mode()}
slider.oninput=divide
el('rides').onclick=()=>show(2)
el('pairs').onclick=()=>{full[0]=false;show(0)}
el('extras').onclick=()=>show(1)
el('prev').onclick=()=>select(number-1)
el('next').onclick=()=>select(number+1)
function startFilm(tour,at=null){
  const high=location.protocol==='file:'&&new URLSearchParams(location.search).has('hd')
  const {file,poster,title}=tour
  const web='web/'+file
  const url=high?file:web
  const source=path=>{
    video.poster='photos/'+poster+'.jpg'
    video.src=path
    video.querySelector('a').href=path
  }
  // A seek during HAVE_NOTHING becomes the initial playback position.
  // Apply the same point again if the optional high-bitrate copy is absent.
  video.onerror=high?()=>{
    video.onerror=null
    source(web)
    if(at!==null)video.currentTime=at
    if(film.open)video.play().catch(()=>{})
  }:null
  if(video.getAttribute('src')!==url)source(url)
  film.querySelector('strong').textContent=title
  if(!film.open)film.showModal()
  if(at!==null)video.currentTime=at
  video.play().catch(()=>{})
}
el('playFilm').onclick=()=>{
  const item=groups[gallery][number],{night,cue,title}=item
  const tour=tourFor(item)
  const button=el('seekFilm')
  button.hidden=cue===undefined
  button.onclick=null
  if(cue!==undefined){
    const clock=num(Math.floor(cue/60))+':'+num(Math.floor(cue%60))
    if(tour.short){
      // Only load the long film when the visitor asks for this location.
      const choose=long=>{
        button.textContent=long?'返回短片':'长片 · '+clock
        button.title=long?'从头播放一分钟集锦':'在长片中定位到「'+title+'」'
        button.onclick=()=>choose(!long)
        startFilm(long?tour:tour.short,long?cue:0)
      }
      choose(false)
      return
    }
    button.textContent='定位到 '+clock
    button.title='在实机'+(night?'夜行':tour.key?.startsWith('walk/')?'漫步':'骑行')+'中找到「'+title+'」附近'
    button.onclick=()=>{
      video.currentTime=cue
      video.play().catch(()=>{})
    }
  }
  startFilm(tour)
}
el('hideFilm').onclick=()=>film.close()
film.onclose=()=>video.pause()
document.addEventListener('keydown',e=>{
  if(film.open||e.ctrlKey||e.altKey||e.metaKey)return
  if(e.key==='Escape'&&scene.classList.contains('expanded')){
    scene.classList.remove('expanded')
    expandState()
  }
  if(e.target===slider||e.target===filter)return
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault()
    select(number+(e.key==='ArrowLeft'?-1:1))
  }
})
document.addEventListener('fullscreenchange',expandState)
window.addEventListener('resize',divide)
new ResizeObserver(reveal).observe(list)
function start(){
  // Open the full route even if the user previously selected a single clip.
  const sets={'#grove':'set6','#track-walk':'set7','#teaching':'set8'}
  if(sets[location.hash]){
    filter.value=sets[location.hash]
    return filterRides()
  }
  const item=walkFrames.find(x=>x.id===location.hash.slice(1))||walkFrames[0]
  const group=item.clip?2:item.compare?0:1
  if(group===2&&!groups[2].includes(item)){
    filter.value='set'+clips.get(item.clip).series
    groups[2]=byFilm(filter.value)
  }
  show(group,groups[group].indexOf(item))
}
window.addEventListener('hashchange',start)
start()
