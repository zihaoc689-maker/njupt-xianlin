import {firstFloor,previewTrip} from './teaching-map.js'
import {schoolTourId} from './teaching-walk.js'
import {halls,linkFrame} from './teaching-plan.js'
import {E,checkpoint,readerLine} from './east-plan.js'
import {track,coverRuns,axis} from './track-plan.js'
import {wenyuan,streetProfile} from './perimeter.js'
import {walkBoundary as boundary,lakes,inLake} from './site.js'
import {X,Z,pt,TAU,clamp,contains,dist,frame,rng} from './math.js'
import {markerColor,shortDistance,formatDistance,categories} from './places.js'
import {dx,promenadeEdge} from './dingxin.js'
import {icon,categoryIcon} from './icons.js'
const get=s=>document.querySelector(s)
const x0=-705,z0=-1742,width=1200,height=2010,scale=2
const face=' "Microsoft YaHei UI","PingFang SC",sans-serif'
const base='#dfe7e6',ink='#244153',teal='#097769',blue='#266beb',gold='#fcad33'
function circle(c,x,y,r,fill,stroke=null,lw=1){
  c.beginPath();c.arc(x,y,r,0,TAU)
  if(fill){c.fillStyle=fill;c.fill()}
  if(stroke){c.lineWidth=lw;c.strokeStyle=stroke;c.stroke()}
}
function rect(c,x,z,w,d,a,color,border=null,stroke=.75){
  c.save();c.translate(x,z);c.rotate(-a)
  c.fillStyle=color;c.fillRect(-w,-d,2*w,2*d)
  if(border){
    c.lineWidth=stroke;c.strokeStyle=border;c.strokeRect(-w,-d,w*2,d*2)
  }
  c.restore()
}
function line(c,points,color,stroke=0,loop=false){
  c.beginPath()
  for(let i=0;i<points.length;i++)c.lineTo(...points[i])
  if(loop)c.closePath()
  if(stroke){c.lineWidth=stroke;c.strokeStyle=color;c.stroke()}
  else if(color){c.fillStyle=color;c.fill()}
}
function makePaper(ctx){
  const {site}=ctx
  const canvas=document.createElement('canvas')
  canvas.width=width*scale;canvas.height=height*scale
  const c=canvas.getContext('2d',{willReadFrequently:true})
  c.scale(scale,scale);c.translate(-x0,-z0)
  c.lineCap=c.lineJoin='round'
  const border=[...boundary,boundary[0]]
  line(c,boundary,'#d2e5ce')
  c.save()
  const r=rng(4451)
  // A lightly shaded contour wash retains legibility even with no labels.
  for(let x=-342;x<189;x+=3)for(let z=-1040;z<210;z+=3){
    const y=site.elevation(x,z)
    if(y<.42)continue
    c.fillStyle='rgba(62,152,94,'+Math.min(.39,.07+.05*Math.ceil(y/6))+')'
    c.fillRect(x,z,3.07,3.07)
  }
  rect(c,-82,-582,80,55,0,'#b4d7a8')
  for(const [f,w,d,kind] of ctx.flowers)rect(c,f.x,f.z,w*.5,d*.5,f.a,kind==='sun'?'#ebd184':'#d0b6df')
  for(const tree of site.treeMap){
    const {x,z,s,species}=tree
    const col=species==='cherry'?'#d6bdb5':species==='ginkgo'?'#acc681':'#8abc8a'
    circle(c,x,z,s*r(3.1,4.4),col)
    circle(c,x-1,z-.9,s*2.8,species==='cherry'?'#ead5c8':'#9ac99b')
  }
  for(const {x,z,w,d,angle,outline} of site.squares){
    if(outline)line(c,outline,'#e8e7da')
    else rect(c,x,z,w,d,angle,'#e8e7da')
  }
  for(const p of site.courtGardens)line(c,p,'#85ae71')
  for(const lake of lakes){
    line(c,lake,'#83cbdc')
    line(c,lake,'#61bace',1.6,true)
  }
  for(const {path,width:w,type,walk} of site.streets){
    line(c,path,'#fbfdf8',w+walk*2+1.5)
    if(type==='bridge')line(c,path,'#ccd2cc',w+2)
  }
  for(const {path,width:w,type} of site.streets){
    if(type==='path'||type==='trail'){line(c,path,'#fcf9eb',w);continue}
    line(c,path,w>7?'#e7ddbf':'#f5f2e9',w)
    if(w>7)line(c,path,'#fffdf6',.82)
  }
  // Both explorable exits keep their street connection on the minimap.
  for(let {path,width,walk} of [...site.approaches.filter(a=>a.name==='南门'||a.from===site.eastGate.main),site.southStreet,site.outside[0],site.outside[2]]){
    line(c,path,'#f9fbfa',width+2*walk)
    line(c,path,'#d1d8d9',width)
    line(c,path,'#f6faf8',.84)
  }
  for(let t of site.southGate.crossings||[]){
    const f=wenyuan(t)
    for(let z=-12;z<=streetProfile.far-.4;z+=2)rect(c,...f(0,z),2.436,.481,f.a,'#fbfcfb')
  }
  const edge=wenyuan(streetProfile.branch,streetProfile.far+3.287)
  for(let x=-10;x<=10;x+=2)rect(c,...edge(x,0),.477,2.419,edge.a,'#fbfcfb')
  for(let {f,w,d} of site.southGate.pools)rect(c,...f(),w/2,d/2,f.a,'#71b0c4')
  for(let f of site.southGate.tents)rect(c,...f(),3.5,3.5,f.a,'#568cc4','#e6f2ff',.56)
  rect(c,0,site.southGate.z,7.931,.652,0,'#556873')
  rect(c,0,76.9,8.31,31.15,0,'#b9d592')
  rect(c,0,site.southGate.flag.z,3.3,.87,0,'#77858c')
  for(let z of [48.62,56.217,63.769,71.692,78.559,88.678])
    circle(c,0,z,2.32,'#688c63')
  for(let q of site.southGate.hedges)rect(c,q.x,q.z,q.w,q.d,q.angle,'#739d63')
  for(const segment of site.promenade){
    const edge=promenadeEdge(segment)
    line(c,[[dx.left,edge[0][1]],...edge,[dx.left,edge.at(-1)[1]]],'#f5e3cb')
    line(c,edge,'#f9faf5',.78)
  }
  for(const {f,w,d,type,south} of site.tracks){
    if(type==='track'){
      c.save();c.translate(f.x,f.z);c.rotate(-f.a)
      c.beginPath();c.roundRect(-w/2,-d/2,w,d,w/2);c.fillStyle='#d7977d';c.fill()
      if(f.x===track.x)for(const s of [-1,1])c.fillRect(s*42-5.75,-65,11.5,130)
      c.beginPath();c.roundRect(-w/2+10,-d/2+10,w-20,d-20,w/2-10)
      c.fillStyle='#84c39a';c.fill();c.strokeStyle='#fff7da';c.lineWidth=1.3;c.stroke()
      c.strokeRect(-33,-52,66,104);c.strokeRect(-33,-.5,66,1)
      circle(c,0,0,9,null,'#faf8ee')
      c.restore()
    }else{
      const tennis=type==='tennis',hand=type==='handball',volley=type==='volleyball'
      rect(c,...f(),w/2,d/2,f.a,tennis?'#a2c4c9':volley?'#84ac9d':hand?'#80bac5':south?'#6486b9':'#db9786','#fcf7df')
      rect(c,...f(),tennis?5.485:volley?4.5:hand?9.14:7.5,tennis?11.885:volley?9:hand?18.6:14,f.a,tennis?'#7faebe':volley?'#c69ea6':'#8dbe97','#fff9e9')
      line(c,[f(-w*.44,0),f(w*.44,0)],'#fff9e9',.56)
      if(volley){
        for(const s of [-1,1])line(c,[f(-4.5,s*3),f(4.5,s*3)],'#fff9e9',.53)
      }else if(tennis){
        rect(c,...f(),4.12,6.4,f.a,'#ffffff06','#fff9e9',.5)
        line(c,[f(0,-6.4),f(0,6.4)],'#fff9e9',.55)
      }else{
        circle(c,...f(),hand?2.9:1.8,null,'#fff9e9',.54)
        if(!hand)for(const s of [-1,1])rect(c,...f(0,s*11.4),2.45,2.6,f.a,'#d19684','#fff9e9',.58)
      }
    }
  }
  for(const [z,n,d] of coverRuns)rect(c,...track(axis,z+n*d/2),1.87,n*d/2,0,'#438d91','#f5f4ea',.62)
  for(const o of site.objects)if(o.kind==='island'&&o.radius)circle(c,o.x,o.z,o.radius,'#7eae76','#f4eee0',1.6)
  for(const f of site.eastGate.lockers)rect(c,...f(),.89,.713,f.a,'#517e93')
  for(let i=0;i<5;i++)rect(c,...E(checkpoint,readerLine(i)),.99,.283,E.a,'#65808b')
  for(const r of site.eastGate.rails)rect(c,r.x,r.z,r.w,.21,r.angle,'#91a1a6')
  rect(c,...E(checkpoint,0),3.2,.93,E.a,'#cfac69')
  for(let j=0;j<2;j++)for(const r of site.footprints){
    const {x,z,w,d,angle,radius}=r
    const fill=j?'#adbfce':'#758da3',border=j?'#f8faf9':null
    if(radius)circle(c,x+2-j*2,z+3-j*3,radius,fill,border)
    else rect(c,x+2-j*2,z+3-j*3,w,d,angle,fill,border,.83)
  }
  // Keep the two passages and the routes around the open courts visible
  // when the player zooms in on the teaching quarter.
  for(const r of site.hallFloors)rect(c,r.x,r.z,r.w,r.d,r.angle,'#e5edf4','#d1dfe7',.24)
  for(const r of site.terraces)rect(c,r.g.x,r.g.z,r.w/2,r.d/2,r.g.a,'#eee4d6','#eae1cb',.41)
  for(const [x,d] of [[-83.07,18.72],[-130.514,25.1]])rect(c,...linkFrame(x,0),2.96,d,0,'#ebf1f6','#a3b7c7',.42)
  for(const p of site.pads){
    const f=site.blocked(...p.pos)
    if(f&&f.kind==='building')rect(c,...p.pos,f.w-.75,f.d-.75,p.a,'#b4b7cb')
  }
  for(const u of [ctx.lots[0],frame(...pt(1458,2824)),frame(...pt(1142,1656)),frame(...pt(1293,2253)),frame(...pt(881,2911))])circle(c,u.x,u.z,5.55,'#e4924b','#ffffff',1.1)
  for(const {f,w,d,mask} of ctx.beds){
    if(mask)line(c,mask.map(p=>f(...p)),'#b65b58',0,true)
    else rect(c,...f(),w*.5,d*.5,f.a,'#689e73')
  }
  // A narrow band down the hill side marks the flower-covered bays.
  const span=dx.bays*dx.pitch
  rect(c,dx.right-.78,-dx.trellis-span/2,2.47,span/2,0,'#b4a7d6','#8b86b3',.56)
  for(let j=0;j<=dx.bays;j++){
    const z=-dx.trellis-dx.pitch*j
    line(c,[[dx.right-2.93,z],[dx.right+1.41,z]],'#e7dfed',.56)
  }
  // Clip the finished layer once. Keeping a full-campus clip active for
  // every tree, contour and tile makes a very slow first minimap upload.
  c.globalCompositeOperation='destination-in'
  line(c,boundary,'#ffffff')
  c.globalCompositeOperation='destination-over'
  line(c,border,'#c9d6d8',22)
  line(c,border,'#f9fbf9',46)
  c.restore()
  line(c,border,'#94afa4',1.68)
  return canvas
}
function playerMark(c,u,v,heading,size=1){
  c.save();c.translate(u,v);c.rotate(-heading);c.scale(size,size)
  const g=c.createRadialGradient(0,0,4,0,0,52)
  g.addColorStop(0,'rgba(34,104,224,.48)');g.addColorStop(1,'rgba(34,104,224,0)')
  c.beginPath();c.moveTo(0,0);c.arc(0,0,52,-2.28,-.86);c.fillStyle=g;c.fill()
  c.shadowColor='#18457a66';c.shadowBlur=3
  c.beginPath();c.moveTo(0,-12);c.lineTo(8.6,8.7);c.lineTo(0,5.48);c.lineTo(-8.6,8.7);c.closePath()
  c.fillStyle=blue;c.fill();c.strokeStyle='white';c.lineWidth=2.56;c.lineJoin='round';c.stroke()
  c.restore()
}
function fit(el,amount=2){
  const w=el.clientWidth,h=el.clientHeight
  if(!w||!h)return null
  const ratio=Math.min(2.5,Math.max(amount,devicePixelRatio))
  if(el.width!==Math.round(w*ratio)||el.height!==Math.round(h*ratio)){
    el.width=Math.round(w*ratio);el.height=Math.round(h*ratio)
  }
  const c=el.getContext('2d')
  c.setTransform(el.width/w,0,0,el.height/h,0,0)
  c.lineJoin=c.lineCap='round';c.textAlign='center';c.textBaseline='middle'
  return [c,w,h]
}
function drawGround(c,w,h,paper,x,z,k,grid){
  c.fillStyle=base;c.fillRect(0,0,w,h)
  const px=w*.5-x*k,py=h*.5-z*k
  if(grid){
    const unit=(k<.62?200:k<1.35?100:50)*k
    c.fillStyle='#ccdad9'
    for(let i=(px%unit);i<w;i+=unit)c.fillRect(i,0,.74,h)
    for(let j=(py%unit);j<h;j+=unit)c.fillRect(0,j,w,.74)
  }
  const sx=clamp((x-w*.5/k-x0)*scale,0,paper.width),sy=clamp((z-h*.5/k-z0)*scale,0,paper.height)
  const u=clamp((x+w*.5/k-x0)*scale,0,paper.width)-sx,v=clamp((z+h*.5/k-z0)*scale,0,paper.height)-sy
  if(u>0&&v>0)c.drawImage(paper,sx,sy,u,v,px+(x0+sx/scale)*k,py+(z0+sy/scale)*k,u/scale*k,v/scale*k)
  return ([x,z])=>[px+x*k,py+z*k]
}
function drawNavigation(c,nav,player,project,w){
  if(!nav.goal)return
  const points=[[player.pos.x,player.pos.z],...nav.path.slice(nav.index)].map(project)
  line(c,points,'#ffffffdd',w+2.5)
  line(c,points,blue,w)
  circle(c,...points.at(-1),w+2.2,'#f49231','#fff',2)
}
function smallLabel(c,txt,x,y,size=12,color=ink){
  c.font='bold '+size+'px'+face
  c.strokeStyle='#ffffffee';c.lineWidth=3.1;c.strokeText(txt,x,y)
  c.fillStyle=color;c.fillText(txt,x,y)
}
const normalize=s=>s.trim().toLowerCase().replace(/[ ·及号栋舍楼、]/g,'')
export class CampusMap{
  cat='精选';focus=null;points=[];last=-1000
  center=[-102,-740];zoom=1;drag=null
  constructor(ctx,places,player,nav,visited,action){
    this.site=ctx.site;this.places=places;this.player=player;this.nav=nav;this.visited=visited;this.action=action
    this.paper=makePaper(ctx)
    this.firstFloor=firstFloor(this.site)
    this.small=get('#radar');this.canvas=get('#chart')
    this.search=get('#find');this.list=get('#list');this.tabs=get('#categories')
    this.tabs.innerHTML=categories.map(t=>'<button data-cat="'+t+'">'+t+'</button>').join('')
    this.tabs.addEventListener('click',e=>{
      const cat=e.target.closest('button')?.dataset.cat
      if(!cat)return
      this.cat=cat;this.search.value=''
      this.populate()
      this.draw()
    })
    this.list.addEventListener('click',e=>{
      const id=e.target.closest('button')?.dataset.place
      if(!id)return
      this.select(this.byId(id),true)
    })
    this.search.addEventListener('input',()=>this.populate())
    this.search.addEventListener('keydown',e=>{
      if(e.key==='Enter'&&this.list.firstElementChild?.dataset.place){
        e.preventDefault()
        this.select(this.byId(this.list.firstElementChild.dataset.place),true)
        this.search.blur()
      }
    })
    this.bind()
  }
  byId(id){return this.places.find(p=>p.id===id)}
  distance(p){return dist([this.player.pos.x,this.player.pos.z],p.target)}
  populate(){
    let what=normalize(this.search.value)
    const school=/^(?:第?([1-4一二三四])教学|教学([1-4一二三四])|([一二三四1-4])教)(.*)$/.exec(what)
    if(school){
      const n=school[1]||school[2]||school[3]
      what='教'+(' 一二三四'[Number(n)]||n)+school[4]
    }
    const raw=this.search.value.trim()
    if(raw&&!what)what=raw
    this.tabs.querySelectorAll('button').forEach(e=>e.classList.toggle('active',!what&&e.dataset.cat===this.cat))
    const filtered=this.places.filter(p=>{
      if(what){
        const text=normalize([p.label,p.alias||'',p.short,p.kind].join(' '))
        if(/^\d+$/.test(what)&&p.flat)return p.id==='dorm'+what||p.id==='faculty'+what
        return text.includes(what)||p.label.includes(raw)||p.kind.includes(raw)
      }
      return this.cat==='精选'?p.stamp:p.kind===this.cat
    })
    if(!what&&this.cat==='精选')filtered.sort((a,b)=>a.stamp-b.stamp)
    else if(!what&&this.cat==='宿舍'){
      const order=p=>p.id==='k-court'?55.5:(p.id.startsWith('faculty')?100:0)+Number(p.id.replace(/\D/g,''))
      filtered.sort((a,b)=>order(a)-order(b))
    }
    this.list.innerHTML=filtered.map(p=>
      '<button class="place '+(this.focus===p?'active':'')+'" data-place="'+p.id+'"><i style="--tone:'+markerColor[p.kind]+'">'+icon(p.indoor?'enter':categoryIcon[p.kind],17)+'</i>'+
      '<span>'+p.label+(this.visited.has(p.id)?'<em>'+icon('check',12)+'</em>':'')+'</span><small>'+formatDistance(this.distance(p))+'</small></button>').join('')||'<div class="nothing">没找到这个地点<br>可以搜索楼名、苑名或宿舍号</div>'
    this.list.scrollTop=0
  }
  select(p,center=false){
    if(!p)return
    this.focus=p
    const c=markerColor[p.kind]
    get('#placeName').textContent=p.label
    get('#placeDesc').textContent=p.blurb
    get('#dayRide').hidden=!['south','dingshan-east','square','school-spirit','south-flag'].includes(p.id)
    get('#thirdRide').hidden=p.id!=='south3'&&p.id!=='dining3'
    get('#groveWalk').hidden=!['clinic','security','outpatient','grove','arts','police','cs-vines','computer','computer-south','training'].includes(p.id)
    get('#eastWalk').hidden=!['east','post','mail','east-lockers','east-boxes'].includes(p.id)
    get('#trackWalk').hidden=!['east','track1','fitness','court1','volley1','basket1','trackside','dorm21','fire-station'].includes(p.id)
    const walk=get('#schoolWalk'),id=schoolTourId(p.id)
    walk.hidden=!id
    if(!id)this.preview=null
    else if(this.preview?.key!==id)this.preview=previewTrip(id,key=>this.byId(key))
    if(id){
      walk.dataset.do='school-'+id
      walk.querySelector('span').textContent=id==='link'?'连廊夜行':halls[id.at(-1)].name+'夜游'
      walk.querySelector('b').textContent=id==='link'?'鼎新大道 → 两处连廊':'正门 → 右廊 → 西厅 → 左廊返回'
    }
    get('#nightWalk').hidden=!['meilan','mei-coffee','street','south1','south2'].includes(p.id)
    get('#placeKind').textContent=p.indoor?'室内':p.kind
    get('#placeKind').style.color=c
    get('#distance').textContent='直线 '+shortDistance(this.distance(p))
    get('#direct').disabled=false
    get('#route').disabled=this.distance(p)<1.35
    for(let el of this.list.children)el.classList.toggle('active',el.dataset.place===p.id)
    get('#atlas').classList.remove('listing')
    if(this.preview&&(center||this.zoom<1.16)){
      const w=this.canvas.clientWidth
      if(center&&p.indoor){
        this.center=p.pos.slice()
        this.zoom=clamp(w/146,3.38,5.16)
      }else{
        this.center=this.preview.center.slice()
        this.zoom=this.preview.fit(w)
      }
    }else if(center){
      this.center=p.pos.slice()
      this.zoom=Math.max(this.zoom,p.flat?1.67:1.11)
    }
    this.draw()
  }
  open(focus){
    get('#atlas').classList.remove('listing')
    this.search.value=''
    this.cat='精选';this.center=[-105,-741];this.zoom=1
    this.focus=focus||this.nav.goal||this.places[0]
    // A guide goal contains the *end* of a tour. The selected marker
    // should retain the real entrance as its direct travel destination.
    if(this.focus.route&&schoolTourId(this.focus.id))this.focus=this.byId(this.focus.id)
    this.populate()
    this.fitAll()
    this.select(this.focus,false)
  }
  fitAll(){
    this.center=[-105,-741]
    this.zoom=clamp(Math.min((this.canvas.clientHeight-68)/1890,(this.canvas.clientWidth-82)/1110),.095,1.5)
    this.draw()
  }
  near(){
    this.center=[this.player.pos.x,this.player.pos.z]
    this.zoom=Math.max(this.zoom,1.75)
    this.draw()
  }
  move(dx,dz){
    this.center[0]=clamp(this.center[0]+dx,-700,483)
    this.center[1]=clamp(this.center[1]+dz,-1742,266)
    this.draw()
  }
  scaleBy(ratio,x=0,y=0){
    const k=this.zoom
    this.zoom=clamp(k*ratio,.105,6)
    this.move(x*(1/k-1/this.zoom),y*(1/k-1/this.zoom))
  }
  pick(x,y){
    const hit=this.points.find(r=>x>r.l&&x<r.r&&y>r.t&&y<r.b)
    if(hit){this.select(hit.p);return}
    const [u,v]=this.center
    const a=u+(x-this.canvas.clientWidth/2)/this.zoom,b=v+(y-this.canvas.clientHeight/2)/this.zoom
    if(!contains(boundary,a,b))return
    let closest=null,range=Math.max(7,14/this.zoom)
    for(const p of this.places){
      if(p.flat&&this.zoom<.69)continue
      const d=dist([a,b],p.pos)
      if(d<range){closest=p;range=d}
    }
    if(closest){this.select(closest);return}
    const target=this.nav.landing(a,b)
    this.select({label:'自选地点',short:'自选地点',id:'point',kind:'标记',pos:target,target,yaw:this.player.yaw,pitch:-.12,blurb:dist(target,[a,b])>1?'已把落点移到附近可步行的位置。':'已标记地图上的位置。可以跟着地面箭头步行，也可以直接到达。'})
  }
  bind(){
    const canvas=this.canvas
    let pointers=new Map(),span=0
    const separation=()=>dist(...pointers.values())
    canvas.addEventListener('pointerdown',e=>{
      pointers.set(e.pointerId,[e.clientX,e.clientY])
      canvas.setPointerCapture(e.pointerId)
      this.drag={x:e.clientX,y:e.clientY,d:0}
      if(pointers.size===2){span=separation();this.drag.d=50}
    })
    canvas.addEventListener('pointermove',e=>{
      if(!this.drag||!pointers.has(e.pointerId))return
      pointers.set(e.pointerId,[e.clientX,e.clientY])
      if(pointers.size===2){
        let next=separation()
        if(span>2)this.scaleBy(next/span)
        span=next;this.drag.d=50;return
      }
      const d=this.drag,dx=e.clientX-d.x,dy=e.clientY-d.y
      d.x=e.clientX;d.y=e.clientY;d.d+=Math.hypot(dx,dy)
      if(d.d>3)this.move(-dx/this.zoom,-dy/this.zoom)
    })
    const end=e=>{
      if(!pointers.has(e.pointerId))return
      pointers.delete(e.pointerId)
      if(this.drag?.d<6&&e.type==='pointerup'){
        const r=canvas.getBoundingClientRect()
        this.pick(e.clientX-r.left,e.clientY-r.top)
      }
      if(pointers.size===0)this.drag=null
      else {let [x,y]=pointers.values().next().value;this.drag={x,y,d:50}}
    }
    for(const key of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(key,end)
    canvas.addEventListener('wheel',e=>{
      e.preventDefault()
      this.scaleBy(Math.exp(-e.deltaY*.0026),e.offsetX-canvas.clientWidth/2,e.offsetY-canvas.clientHeight/2)
    },{passive:false})
  }

  mini(time,force=false){
    const q=this.player,p=q.pos
    if(!force&&time-this.last<.081&&Math.abs(this.lastDir-q.viewYaw)<.08)return
    this.last=time;this.lastDir=q.viewYaw
    const set=fit(this.small)
    if(!set)return
    const [c,w,h]=set
    const project=drawGround(c,w,h,this.paper,p.x,p.z,w/173,false)
    drawNavigation(c,this.nav,q,project,3)
    for(const place of this.places){
      if(place.indoor||place.flat)continue
      const [u,v]=project(place.pos)
      if((u-w/2)**2+(v-h/2)**2>(w*.49)**2)continue
      circle(c,u,v,3.9,markerColor[place.kind],'#fff',1.52)
    }
    if(this.nav.goal){
      const [u,v]=project(this.nav.goal.target),dx=u-w/2,dy=v-h/2
      const t=Math.min(1,(w*.5-9)/Math.hypot(dx,dy))
      circle(c,w/2+t*dx,h/2+t*dy,5.15,'#f59c24','#fff',2)
    }
    playerMark(c,w/2,h/2,q.viewYaw,1)
  }
  draw(){
    const set=fit(this.canvas,1)
    if(!set)return
    const [c,w,h]=set,k=this.zoom,selected=this.focus
    const project=drawGround(c,w,h,this.paper,...this.center,k,true)
    this.firstFloor(c,project,k)
    if(this.preview&&!this.nav.goal)this.preview.draw(c,project,k)
    drawNavigation(c,this.nav,this.player,project,3)
    const points=this.points=[]
    const p=this.player.pos,yaw=this.player.viewYaw
    const [playerX,playerY]=project([p.x,p.z])
    const byOrder=[...this.places].sort((a,b)=>
      (a===selected?-1:b===selected?1:(a.stamp||a.flat&&70||35)-(b.stamp||b.flat&&70||35)))
    if(selected?.id==='point')byOrder.unshift(selected)
    if(k>.59){
      for(const [u,v,name,angle] of [[1140,3150,'文 鼎 路',-.31],[1180,2530,'鼎 新 大 道',Math.PI*.5],[1084,2189,'鼎 山 南 路',0],[1375,2320,'鼎 山 东 路',Math.PI*.5],[835,2520,'鼎 山 西 路',Math.PI*.5],[988,1190,'鼎 山 北 路',-.51],[1630,1434,this.site.eastGate.main.name.split('').join(' '),-.51],[773,1064,'鼎 峰 路',1.07]]){
        const p=project(pt(u,v))
        c.save();c.translate(...p);c.rotate(angle);smallLabel(c,name,0,0,10,'#84928e');c.restore()
      }
    }
    for(const p of byOrder){
      const chosen=selected===p
      const sameFloor=p.indoor&&this.preview&&schoolTourId(p.id)===this.preview.key
      if(!chosen&&((p.flat&&k<1.09)||(p.indoor&&k<(sameFloor?1.57:2.5))||(!p.stamp&&p.kind!=='校门'&&k<.318)))continue
      const [u,v]=project(p.pos)
      if(u<-10||u>w+10||v<-10||v>h+10)continue
      const tone=markerColor[p.kind],txt=p.short
      const fs=chosen?14:(k<.53||p.flat?11:12)
      c.font='bold '+fs+'px'+face
      let lw=c.measureText(txt).width
      const Xs=[u,u+lw*.5+19,u-lw*.5-19,u],Ys=[v+20,v,v,v-20]
      let box
      for(let i=0;i<4;i++){
        const x=Xs[i],y=Ys[i]
        if(Math.abs(x-playerX)<lw/2+16&&Math.abs(y-playerY)<19)continue
        const r={p,l:Math.min(x-lw/2-5,u-7),r:Math.max(x+lw/2+5,u+7),t:Math.min(y-fs/2-4,v-7),b:Math.max(y+fs/2+4,v+7)}
        if(r.l<2||r.r>w-2||r.t<2||r.b>h-2)continue
        if(points.some(q=>q.l<r.r&&q.r>r.l&&q.t<r.b&&q.b>r.t))continue
        box={x,y,r};break
      }
      if(box){
        const {x,y,r}=box
        points.push(r)
        if(chosen){
          circle(c,u,v,15,'#146e772c')
          circle(c,u,v,8,'#0f6b67','#ffffff',2.5)
          circle(c,u,v,2.55,'#ffffff')
          c.beginPath();c.roundRect(x-lw/2-8,y-10,lw+16,22,6);c.fillStyle='#125c59';c.fill()
          c.fillStyle='#fff';c.fillText(txt,x,y+1)
        }else{
          smallLabel(c,txt,x,y,fs,p.flat?'#525c78':ink)
          circle(c,u,v,p.stamp?5:3.7,tone,'#fff',1.55)
          if(this.visited.has(p.id))circle(c,u,v,1.86,'#fdd788')
        }
      }else if(chosen||k>.56||p.stamp)circle(c,u,v,chosen?7:3,tone,'#fff',1.56)
    }
    playerMark(c,...project([p.x,p.z]),yaw,.95)
    const unit=[1,2,5,10,20,50,100,200,500].filter(n=>n*k<89).at(-1)||1
    c.fillStyle=ink;c.fillRect(23,h-26,unit*k,2);c.fillRect(23,h-29,1.43,4);c.fillRect(21.57+unit*k,h-29,1.43,4)
    smallLabel(c,unit+' m',23+unit*k/2,h-38,11)
    c.save();c.translate(32,43);smallLabel(c,'N',0,-24,11);c.beginPath();c.moveTo(0,-15);c.lineTo(6,11);c.lineTo(0,6);c.lineTo(-6,11);c.closePath()
    c.fillStyle=ink;c.fill();c.fillStyle='#ec7562';c.beginPath();c.moveTo(0,-15);c.lineTo(-6,11);c.lineTo(0,6);c.fill()
    c.restore()
  }
}

