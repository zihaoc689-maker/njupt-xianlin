import {M} from './mesh.js'
import {frame,pt,clamp,lerp,dist,segmentDistance} from './math.js'
import {place} from './details.js'
const silver=0xb3bcbc,post=0x65757b,deep=0x205671,cream=0xeeeae2
const names={
  鼎山东路:'DINGSHAN DONG LU',鼎山南路:'DINGSHAN NAN LU',鼎山西路:'DINGSHAN XI LU',鼎山北路:'DINGSHAN BEI LU',
  鼎新大道:'DINGXIN DADAO',文鼎路:'WENDING LU',鼎峰路:'DINGFENG LU',学鼎路:'XUEDING LU',桃李路:'TAOLI LU',
  青春路:'QINGCHUN LU',桂苑路:'GUIYUAN LU',梅兰西街:'MEILAN XI JIE'
}
// Each hint is projected onto a real kerb. Offsets may slide along it to
// avoid trunks, ramps and the swept corner polygons of side roads.
const locations=[
  ['鼎山东路',1377,2413,1],['鼎山东路',1391,2488,-1],['鼎山东路',1373,2165,-1],
  ['鼎山东路',1432,1841,1],['鼎山东路',1472,1581,-1],['鼎山东路',1371,1299,-1],
  ['鼎山西路',837,2939,1],['鼎山西路',840,2541,1],['鼎山西路',838,2183,1],['鼎山西路',630,1517,-1],
  ['鼎山南路',1336,2189,-1],['鼎山南路',1131,2189,1],['鼎山南路',1502,2191,1],
  ['鼎山北路',1168,1082,-1],['鼎山北路',945,1201,1],['鼎山北路',1456,982,-1],
  ['鼎新大道',1180,2838,1],['鼎新大道',1180,2239,-1],['文鼎路',895,2994,1],['文鼎路',1595,2807,-1],
  ['学鼎路',1543,1482,1],['学鼎路',1731,1375,-1],['鼎峰路',672,899,-1],['鼎峰路',821,1152,1],
  ['桃李路',1506,1020,-1],['青春路',1394,1238,1],['桂苑路',1703,1280,1],['桂苑路',1525,1371,-1],['梅兰西街',1425,2496,-1]
]
function base(b){
  b.box(0,.047,0,.362,.129,.362,0x95928a,0,M.rock)
  b.post(0,0,.083,.141,.161,post,10,.137,M.metal)
  b.post(0,0,.123,2.762,.073,post,12,.051,M.metal)
  b.post(0,0,.174,.339,.091,silver,10,.087,M.metal)
  for(let y of [.667,.813,2.112])b.post(0,0,y,y+.063,.073,cream,10,.073,M.metal)
  for(let k=0;k<4;k++)b.post(.112*Math.sin(.785+1.571*k),.112*Math.cos(.785+1.571*k),.109,.152,.023,silver,6)
}
function roadPlate(b,f,name){
  const uv=b.atlas.draw('way:'+name,327,104,(c,w,h)=>{
    c.fillStyle='#115893';c.fillRect(0,0,w,h)
    c.strokeStyle='#f1f5f8';c.lineWidth=2.26;c.beginPath();c.roundRect(5,5,w-10,h-10,8);c.stroke()
    c.textAlign='center';c.fillStyle='#ffffff';c.font='700 52px Microsoft YaHei, sans-serif'
    const gap=name.length===4?65:79
    for(let i=0;i<name.length;i++)c.fillText(name[i],w*.5+(i+.5-name.length/2)*gap,62)
    c.font='600 20px Arial';c.letterSpacing='3px';c.fillText(names[name],w/2,89,w-38)
  })
  base(b)
  b.box(0,2.679,0,2.243,.742,.096,silver,0,M.metal)
  b.box(0,3.057,0,2.271,.038,.145,post,0,M.metal)
  b.box(0,2.287,0,2.262,.064,.118,deep,0,M.metal)
  for(let s of [-1,1]){
    b.face(f.sub(0,0,s<0?Math.PI:0),0,2.679,.059,2.212,.706,0xffffff,M.sign,1,1,uv)
    b.rod([0,2.106,0],[.606*s,2.303,0],.026,post,7,.021,M.metal)
  }
}
export function crossing(b,f){
  const uv=b.atlas.draw('crossing',146,146,(c,w,h)=>{
    c.fillStyle='#155ea7';c.fillRect(0,0,w,h)
    c.fillStyle='#fcfcf8';c.beginPath();c.moveTo(73,11);c.lineTo(12,123);c.lineTo(134,123);c.fill()
    c.fillStyle='#243248';c.lineCap='round';c.strokeStyle=c.fillStyle
    for(let j=0;j<6;j++)c.fillRect(29+j*15,106,10,6)
    c.beginPath();c.arc(68,54,6.4,0,6.284);c.fill()
    const stroke=(x,y,u,v,a)=>{c.lineWidth=a;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()}
    stroke(69,65,76,81,10);stroke(70,66,55,81,5);stroke(72,65,88,75,5)
    stroke(75,80,91,100,7);stroke(74,81,57,100,7)
  })
  base(b)
  b.box(0,2.707,0,.929,.929,.065,cream,0,M.metal)
  b.face(f,0,2.707,.044,.887,.887,0xffffff,M.sign,1,1,uv)
  for(let y of [2.511,2.887])b.box(0,y,-.063,.803,.058,.081,silver,0,M.metal)
}
export function roadFurniture(ctx){
  const {site}=ctx
  site.roadSigns=[]
  const free=(f,r)=>site.valid(...f(),1.214)&&!site.covered(...f(),1.59,3.6)&&
    !site.roadAt(...f(),1.7,r)&&!site.roadSigns.some(t=>dist(t.pos,f())<6.1)
  function mount(f,name,draw){
    const y=site.floor(...f())
    place(ctx,name,f,y,draw,151)
    site.pole(f.x,f.z,.105,'light',y+3.164)
    site.roadSigns.push({pos:f(),angle:f.a,name})
  }
  for(let [name,u,v,s] of locations){
    const [x,z]=pt(u,v)
    const roads=site.roads.at(x,z).filter(q=>q.road.name===name&&q.road.walk)
    roads.sort((a,b)=>segmentDistance(x,z,a)-segmentDistance(x,z,b))
    if(!roads.length)continue
    const q=roads[0],r=q.road
    const t=clamp(((x-q.x)*q.dx+(z-q.z)*q.dz)*q.inv)
    const g=frame(q.x+t*q.dx,q.z+t*q.dz,Math.atan2(q.dx,q.dz))
    const dx=r.width*.5+Math.max(1.158,Math.min(3.06,r.walk-(r.recess&&r.survey(x,z) ? .149 : .329)))
    for(let n of [0,2.31,-2.31,4.61,-4.61,7.06,-7.06]){
      const face=g.sub(dx*s,n,s<0?Math.PI:0)
      if(!free(face,r)||site.crossings.some(c=>dist(face(),c.f())<10.48))continue
      mount(face,name,(b,f)=>roadPlate(b,f,name))
      break
    }
  }
  for(const {f,r} of site.crossings){
    if(r.type==='axis'&&f.z>-95||r.survey?.(...f()))continue
    for(let s of [-1,1]){
      const q=f.sub(s*(r.width/2+(r.walk<2.45?r.walk-.318:.501)),s*4.238,s>0?0:Math.PI)
      if(!free(q,r))continue
      mount(q,'人行横道',crossing)
    }
  }
}
