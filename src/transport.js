import {M} from './mesh.js'
import {frame,pt,segmentDistance,rng,TAU,clamp} from './math.js'
import {parkedCar,coach} from './vehicles.js'
import {sweep} from './spline.js'
import {place} from './details.js'

// The public transport notice names the stops. Lay-bys, individual parking
// bays, vehicle designs and route boards are illustrative, in metres.
const zones=[
  // Map hint inside the forecourt, adjacent street, number of stalls, charging.
  [950,2973,'文鼎路',8,true],[741,3015,'文鼎路',6],
  [917,2209,'鼎山南路',7],[656,899,'鼎峰路',6,true],
  [955,1217,'鼎山北路',0],
  [708,1647,'',9],[816,1609,'',7,true],[730,1750,'',7],
  [925,1331,'',12,true],[978,1431,'',8],
  [777,1446,'',6],[1010,1354,'',8],[1036,1067,'',8],
  [343,1116,'',6],[503,1029,'',6],[601,1193,'',7]
]
export function planTraffic(site){
  site.motorLots=[]
  for(const [u,v,name,count,charging] of zones){
    const p=pt(u,v)
    const options=site.roads.at(...p).filter(g=>g.road.type==='street'&&g.road.name===name)
    const seg=options.sort((a,b)=>segmentDistance(...p,a)-segmentDistance(...p,b))[0]
    const a=Math.atan2(-seg.dz,seg.dx),g=frame(seg.x,seg.z,a)
    const [x,z]=g.local(...p)
    const r=seg.road,layby=!count
    const d=layby?6.34:r.walk?9.59:6.08,w=layby?24.18:count*2.652+.64
    const f=g.sub(clamp(x*Math.sqrt(seg.inv))/Math.sqrt(seg.inv),Math.sign(z)*(seg.radius+d*.5-.05),z<0?Math.PI:0)
    const pad=site.plaza(f.x,f.z,w,d,f.a,'parking')
    pad.motors=true
    const lot={f,w,d,count,charging,layby,road:r}
    ;(r.forecourts??=[]).push(lot)
    site.motorLots.push(lot)
  }
}

function plinth(b){
  b.box(0,.055,0,.72,.118,.161,0x313235)
  for(const s of [-1,1]){
    b.box(s*.219,.059,0,.112,.118,.168,0xf2b724)
    b.post(s*.309,0,.11,.127,.018,0xb1b6ae,8)
  }
}
function charger(b){
  b.box(0,.059,0,.684,.136,.633,0x9a9689,0,M.rock)
  b.box(0,.81,0,.443,1.417,.349,0xe2e3de,0,M.metal)
  b.box(0,1.387,0,.467,.296,.371,0x217d76)
  b.box(0,1.386,.191,.417,.238,.044,0x233a40)
  b.box(0,1.399,.226,.258,.152,.032,0x4898a6,0,M.light)
  b.box(0,1.086,.173,.32,.127,.024,0x1a7758)
  b.label(frame(0,0),0,1.088,.189,.279,.092,'充电',0xffffff,{size:24})
  for(let j=0;j<6;j++)b.box(0,.34+.042*j,.179,.318,.013,.014,0x6a7779)
  for(const s of [-1,1]){
    const x=t=>s*t
    b.box(x(.24),1.084,.01,.115,.224,.147,0x242c34)
    const line=[[x(.201),.588,0],[x(.314),.38,.044],[x(.419),.265,.085],[x(.534),.292,.102],[x(.594),.427,.093],
      [x(.592),.781,.082],[x(.535),.92,.062],[x(.407),1.041,.01]]
    sweep(b,line,line.map(()=>.021),0x292d32,0,7)
    b.rod(line.at(-1),[x(.263),1.113,0],.063,0x206956,8,.041)
  }
}
function parking(ctx,lot,index){
  const {site,b}=ctx,{f,w,d,count,charging}=lot
  const r=rng(77364+index*313),y=-.058
  const stripe=(u,v,dx,dz,c=0xe4e2cf)=>b.floor(...point(f,u,v,y+.008),dx,dz,c,f.a,M.stripe)
  const depth=d/2
  b.cub(f,0,y-.034,depth-.071,w,.167,.145,0xb9b7ae,M.curb)
  let previous=-1
  for(let i=0;i<=count;i++){
    const u=(i-count/2)*2.652
    stripe(u,depth-3.086,.094,5.46)
    stripe(u,depth-5.801,.384,.071)
    if(i===count)break
    const center=u+1.326
    stripe(center,depth-.357,2.64,.088)
    if(charging&&i<2){
      // The green inlay is below the white borders, with a lightning bolt.
      const p=f(center,depth-3.069)
      b.floor(p[0],y+.003,p[1],2.521,5.298,0x428a78,f.a,M.paving)
      const glyph=b.atlas.draw('charger',80,96,c=>{
        c.beginPath()
        for(const [x,z] of [[37,5],[63,5],[44,38],[65,38],[21,93],[32,52],[14,52]])c.lineTo(x,z)
        c.fillStyle='#ffffff';c.fill()
      })
      b.floor(p[0],y+.009,p[1],.738,.925,0xeef3da,f.a,M.sign,glyph)
      const q=f.sub(center,depth-.465,Math.PI)
      place(ctx,'charge',q,y,charger,93)
      site.block(q.x,q.z,1.115,.615,q.a,'prop',1.49)
    }
    for(const sign of [-1,1]){
      const g=f.sub(center+.726*sign,depth-1.337)
      place(ctx,'wheelstop',g,y,plinth,52)
    }
    if(charging&&i===1||i>1&&r()<.273)continue
    const car=f.sub(center+r(-.109,.109),depth-(charging&&i===0?r(3.238,3.268):r(3.026,3.173)),r(-.04,.04)+(r()>.214?Math.PI:0))
    let variant=Math.floor(r(0,8))
    if(variant===previous)variant=(variant+3)%8
    if(!charging&&variant===7)variant=previous===0?2:0
    parkedCar(ctx,car,y,variant)
    previous=variant
    site.vehicles.push({car,lot})
  }
}
function point(f,u,v,y){
  const [x,z]=f(u,v)
  return [x,y,z]
}
export function transport(ctx){
  const {site}=ctx
  site.vehicles=[]
  for(const [i,lot] of site.motorLots.entries()){
    if(lot.layby){
      const {f,d,w}=lot,y=-.058,car=f.sub(.126,-.384,-Math.PI*.5)
      coach(ctx,car,y)
      site.vehicles.push({car,lot})
      const b=ctx.b
      for(const sign of [-1,1]){
        b.floor(...point(f,0,-.384+sign*1.821,y+.009),15,.107,0xe5b451,f.a,M.stripe)
        b.floor(...point(f,7.491*sign,-.384,y+.009),.109,3.592,0xe5b451,f.a,M.stripe)
        for(let k=-2;k<=2;k++)b.floor(...point(f,sign*(9.513+k*.6),-.384,y+.009),.115,3.83,0xe5b451,f.a+sign*.312,M.stripe)
      }
      b.cub(f,0,y-.034,d*.5-.087,w,.212,.174,0xb9b7ae,M.curb)
      continue
    }
    parking(ctx,lot,i)
  }
}

// Model the notice boards as individual double-sided signs. They carry no
// departure times: the parked coach is scenery, not a live timetable.
const stops=[
  ['教学1号楼','文鼎路',1098,2994,-1],
  ['行政楼','文鼎路',913,2994,1],
  ['教学2号楼','鼎山西路',837,2798,1],
  ['教学5号楼','鼎山西路',841,2362,1],
  ['西门配电房','鼎山西路',825,2141,-1],
  ['二食堂','鼎山东路',1375,2082,-1],
  ['青春剧场转盘','鼎山北路',1197,1064,1],
  ['学科楼转盘'],['青教公寓','鼎峰路',546,1071,1]
]
function stopBoard(b,f,i){
  const deep=0x17435a,pole=0x6c7982
  for(const s of [-1,1]){
    const x=.522*s
    b.box(x,.042,0,.231,.108,.267,0x9e9c96,0,M.granite)
    b.post(x,0,.094,2.705,.043,pole,10,.043,M.metal)
    b.post(x,0,.118,.371,.057,deep,10)
    b.ball(x,2.712,0,.046,.05,.046,0xb5c1c5)
  }
  b.box(0,1.893,0,1.088,1.559,.106,deep,0,M.metal)
  b.box(0,2.71,0,1.182,.077,.244,deep,0,M.metal)
  b.box(0,2.656,0,1.042,.047,.178,0xf8ebd9,0,M.light)
  const uv=b.atlas.draw('traffic-stop:'+i,156,226,(c,w,h)=>{
    c.fillStyle='#fbfaf4';c.fillRect(0,0,w,h)
    c.fillStyle='#115483';c.fillRect(0,0,w,61)
    c.fillStyle='#dbf3f6';c.fillRect(7,8,41,36)
    c.fillStyle='#14537e';c.fillRect(11,15,33,16)
    c.fillStyle='#edf8ff'
    for(let x of [14,40]){
      c.fillRect(x-4,43,8,6)
      c.fillStyle='#12507a'
      c.beginPath();c.arc(x,38,3.8,0,TAU);c.fill();c.fillStyle='#e7f6ff'
    }
    c.fillRect(19,9,16,4)
    c.textAlign='center'
    c.font='bold 20px Microsoft YaHei';c.fillText('交通车站',101,28)
    c.font='bold 12px Arial';c.fillText('CAMPUS BUS',100,47)
    c.fillStyle='#154467';c.font='bold 25px Microsoft YaHei';c.fillText(stops[i][0],78,95,144)
    c.fillStyle='#db9d42';c.fillRect(8,110,140,3)
    c.fillStyle='#557485';c.font='bold 15px Microsoft YaHei';c.fillText('仙林校区',78,142)
    c.fillStyle='#245d75';c.fillRect(10,167,136,3)
    for(let j=0;j<9;j++){
      c.fillStyle=i===j?'#e55b29':'#1f6578'
      c.beginPath();c.arc(11+16.7*j,168,i===j?6:3.5,0,TAU);c.fill()
    }
    c.fillStyle='#184659';c.font='bold 13px Arial';c.fillText('N J U P T',78,206)
    c.fillStyle='#2c8d8e';c.fillRect(0,218,156,8)
  })
  for(const a of [0,Math.PI])b.face(f.sub(0,0,a),0,1.894,.059,1.017,1.474,0xffffff,M.sign,1,1,uv)
}
export function stopSigns(ctx){
  const {site}=ctx
  site.stops=[]
  for(const [i,[text,name,u,v,side]] of stops.entries()){
    const mount=f=>{
      const y=site.floor(...f())
      place(ctx,'bus-stop:'+i,f,y,(b,g)=>stopBoard(b,g,i),130)
      site.block(...f(),1.161,.255,f.a,'prop',y+2.76)
      site.stops.push({text,f})
    }
    if(!name){
      const lot=site.motorLots.find(o=>o.layby)
      mount(lot.f.sub(-6.962,-2.589,Math.PI))
      continue
    }
    const p=pt(u,v)
    const seg=site.roads.at(...p).filter(s=>s.road.name===name).sort((a,b)=>segmentDistance(...p,a)-segmentDistance(...p,b))[0]
    const {road:r}=seg,g=frame(seg.x,seg.z,Math.atan2(-seg.dz,seg.dx))
    const x=g.local(...p)[0]
    for(let step of [0,2,-2,4,-4,6,-6,8,-8,10,-10,13,-13]){
      const f=g.sub(x+step,side*(seg.radius+.595),side>0?Math.PI:0)
      if(!site.valid(...f(),1.21)||site.roadAt(...f(),.23)||site.covered(...f(),1,3))continue
      if(site.reserved.at(...f()).some(o=>o.motors&&Math.abs((f.x-o.x)*o.c-(f.z-o.z)*o.s)<o.w+.72&&Math.abs((f.x-o.x)*o.s+(f.z-o.z)*o.c)<o.d+.22))continue
      mount(f)
      break
    }
  }
}
