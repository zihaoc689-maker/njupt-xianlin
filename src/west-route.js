import {rainbowJunction} from './north-circle.js'
import {deliveryTruck} from './delivery.js'
import {teachingDrive} from './teaching-drive.js'
import {parkedFlatbed} from './flatbed.js'
import {chain} from './route-profile.js'
import {pt,frame,dist,smooth,DEG} from './math.js'
import {M} from './mesh.js'
import {decorateBays,slow,stripe,line,hatch,arrow,diamond,divider} from './road-marks.js'
import {trafficSign} from './route-signs.js'
import {routeLamp} from './route-light.js'
import {cone} from './shared-cycles.js'
import {rock} from './stone.js'

// The street, rather than the oblique staff courtyard grid, fixes the
// two apartment fronts and the tall dining room at the bend.
export function westernBlocks(road){
  const at=chain(road.path),k=at(957,-18.886),food=at(859,-19.67)
  return {k,food,summer:k.sub(-80.882,-41.44)}
}

// Stations measured from the south axis, the western turning circle, then
// the north-west junction. Each section has its own forward tangent.
const end=(a,row,step)=>a+row.length*step
export function planWest(site){
  const road=(name,w,reverse=false)=>{
    const r=site.streets.find(r=>r.name===name&&r.width===w)
    const at=chain(reverse?[...r.path].reverse():r.path)
    at.road=r
    at.runs=[]
    r.bonded=true
    r.survey=()=>true
    r.recess=(x,z,s)=>{
      const sign=reverse?-s:s,t=at.project(x,z)
      let v=0
      for(const {side,a,c} of at.runs){
        if(sign===side&&t>a-4.22&&t<c+4.22)v=Math.max(v,smooth((Math.min(t-a,c-t)+4.22)/3.54))
      }
      return (6.34-r.width/2)*v
    }
    return at
  }
  const wend=road('文鼎路',11.4,true),west=road('鼎山西路',10.2),feng=road('鼎峰路',11.4)
  const north=road('鼎山北路',10.5)
  const nw=(a,r=16.4)=>frame(...frame(...pt(871,1243),-a*DEG)(r,0),Math.PI/2-a*DEG)
  const rotary=site.streets.find(r=>r.type==='round'&&dist(pt(871,1243),r.path[0])<20)
  rotary.survey=()=>true
  const point=pt(835,2994),turn=site.streets.find(r=>r.type==='round'&&dist(point,r.path[0])<20)
  const ring=(a,r=16.4)=>frame(...frame(...point,-a*DEG)(r,0),Math.PI/2-a*DEG)
  turn.survey=()=>true
  const w=site.westRide={wend,west,feng,north,nw,rotary,ring,turn,crossings:[],cones:[],cycles:[],trees:[],bays:[]}
  // Electric-bike shelter at the corner of the west gate. Grade the
  // complete forecourt before the retaining bank and the kerb are made.
  const shelter=w.shelter={g:west(558.385,-16.839),bodies:[]}
  site.plaza(...shelter.g(-.442,.921),30.932,16.328,shelter.g.a,'slab').motors=true
  function zebra(at,...stations){
    for(let t of stations)w.crossings.push({f:at(t).sub(0,0,-Math.PI/2),r:at.road})
  }
  // The administrative drive has a stripe on each approach, leaving the
  // central apron clear. The third stripe follows the blue median rail.
  zebra(wend,102.368,115.486,191.73)
  zebra(west,32.341,187.644,238.29,467.317,601.82,814.656,944.625,1023.209,1116.4)
  zebra(feng,145.6,216.41)
  zebra(north,28.748,142.84)
  const park=(at,side,a,ids,step=5.857)=>{
    const row=[...ids].map(n=>n==='-'?null:n==='s'?'stripes':n==='b'?'reverse':n==='c'?'crossover':Number(n)),c=end(a,row,step)
    at.runs.push({side,a,c,row,step})
  }
  park(wend,1,44.14,'02-751-30')
  park(wend,-1,44.33,'3335016-0')
  park(wend,1,119.03,'24-0-05')
  park(wend,-1,118.97,'-06--7-1')
  park(west,1,59.721,'1-0')
  park(west,-1,58.819,'-2-')
  park(west,1,121.71,'20-70--')
  park(west,-1,128.36,'3---')
  // Northbound from Teaching 3: crossing, striped hatch, raised strip,
  // then a dark crossover facing the camera, before the side entrance.
  park(west,1,195.344,'--04-00-s--b')
  park(west,-1,197.06,'03--2---2--')
  park(west,1,296.42,'----01--6--')
  west.runs.push({side:-1,a:296.65,c:307.371,freight:'lorry'})
  park(west,1,379.267,'-063-0--27-')
  park(west,-1,381.687,'2------0')
  park(west,1,475.163,'32--')
  park(west,-1,477.716,'-1---')
  park(west,1,757.78,'c---',5.608)
  west.runs.push({side:1,a:780.872,c:797.69,freight:true})
  park(west,1,820.968,'46--5-')
  park(west,1,871.559,'---4--------')
  park(west,1,981.104,'-')
  park(west,1,996.128,'-----5')
  park(west,-1,997.267,'--0--')
  // The double rows of stayed trees run on the kerb side. Ease the
  // walking line out onto the broad clear band behind the grates.
  west.road.outerWalk=z=>.573*smooth((-z-525)/11)*smooth((655+z)/12)
  west.road.walkFinish=(x,z)=>{
    if(z< -1000||z> -861)return
    const [u,v]=site.westSide.k.local(x,z)
    if(v>19||u< -53.319||u>48.533)return
    return u< -8.713||u>-.751?0xba8671:0xc7c6bc
  }
  west.road.apron=(x,z)=>{
    // Lower the entire mouth of the teaching drive. The two parallel
    // paths alone would leave a short raised kerb across the centre.
    if(Math.abs(z-site.teachingLink.f.z)<20){
      const [u,v]=site.teachingLink.f.local(x,z)
      if(u>0)return Math.max(-3.988-v,v-14.719)
    }
    if(z> -884||z< -970)return 6
    const [u,v]=site.westSide.k.local(x,z)
    return v<16.83?Math.min(6,Math.abs(u+4.934)-3.877):6
  }
  park(west,1,1055.83,'-0-----')
  park(west,1,1129.59,'------')
  park(north,-1,33.651,'0-005206-',5.573)
  park(north,1,37.647,'--230-07')
  park(north,-1,94.472,'2507-60',5.781)
  park(north,1,94.724,'1342-56',5.791)
  park(north,1,157.194,'-0470',5.852)
  park(north,-1,154.246,'1-22--43',5.752)
  park(north,1,199.226,'-0-05',5.817)
  park(feng,-1,38.241,'-02--0--')
  park(feng,1,35.19,'0632------7---1-0')
  park(feng,-1,114.48,'5---')
  park(feng,-1,172.745,'01-')
  park(feng,1,172.91,'-6-')
}

const chalk=0xecebdc,ochre=0xf6cf63
function fork(b,g,s){
  arrow(b,g,5.083)
  const p=(x,z)=>g(x,z*s)
  stripe(b,p(-1.313,0),p(-.681,.855),.253)
  stripe(b,p(-.696,.879),p(.393,.879),.258)
  const pt=(x,z)=>{const [u,v]=p(x,z);return [u,.018,v]}
  b.tri(pt(.172,.53),pt(.172,1.22),pt(1.36,.88),chalk,M.stripe)
}
function centre(b,at,solid,dash=[]){
  for(const [a,c] of solid)line(b,at,a,c,0,.143,ochre)
  for(const [a,c] of dash)for(let u=a;u<c-.85;u+=6.38)line(b,at,u,Math.min(u+3.12,c),0,.126,ochre)
}

function bayMarks(ctx,at){
  const {b,site}=ctx,W=site.westRide
  for(const {a,c,row,step,side,freight} of at.runs){
    const t=site.southRide.parking.length
    if(freight==='lorry'){
      const d=(a+c)/2,car=at(d,-5.156).sub(0,0,-Math.PI/2)
      const body=deliveryTruck(ctx,car)
      line(b,at,a,c,-4.069,.108,chalk)
      for(let x of [a,c])stripe(b,at(x,-4.069)(),at(x,-6.128)(),.111)
      site.southRide.parking.push({car,body,at,d,side,variant:freight,road:at.road})
    }else if(freight){
      line(b,at,a,c,4.069,.106,chalk)
      stripe(b,at(c,4.069)(),at(c,6.128)(),.111)
      const d=(a+c)/2,car=at(d,5.162).sub(0,0,-Math.PI/2)
      const body=parkedFlatbed(ctx,car)
      site.southRide.parking.push({car,body,at,d,side,variant:'flatbed',road:at.road})
    }else decorateBays(ctx,at,side,a,row,step)
    W.bays.push(...site.southRide.parking.slice(t))
    if(c-a>20&&!(at===W.west&&a>=750&&a<856)){
      const sign=at(side>0?a-.5:c+.5,side*(at.road.width*.5+at.road.walk-.144))
      if(site.valid(...sign(),.4)&&!site.roadAt(...sign(),.631,at.road))trafficSign(ctx,sign,'park',side<0?Math.PI:0)
    }
    for(let i=0;!freight&&i<row.length;i++)if(row[i]===null){
      const g=at(a+i*step+.561,side*4.542),y=.018
      b.floor(g.x,y,g.z,.398,.07,chalk,g.a,M.stripe)
      for(let j of [-1,1])stripe(b,g(.163,0),g(.028,.132*j),.06,chalk)
      if(i%3===0&&i!==0&&!(at===W.west&&Math.abs(a+(i+.5)*step-251)<2))hatch(b,at,side,a+i*step+.796,a+i*step+2.949)
    }
  }
}
function clearance(b,g){
  const p=(u,v)=>g(u,v)
  for(let s of [-1,1]){
    stripe(b,p(s*2.727,-1.249),p(s*2.727,1.249),.108,ochre)
    stripe(b,p(-2.727,s*1.243),p(2.727,s*1.243),.104,ochre)
  }
  const uv=b.atlas.text('消防车道',{size:37,space:.21}),uv2=b.atlas.text('禁止占用',{size:37,space:.21})
  for(let [z,u] of [[-.513,uv],[.519,uv2]]){
    const [x,v]=g(0,z)
    b.floor(x,.019,v,3.786,.643,ochre,g.a,M.sign,u)
  }
}

export function westTraffic(ctx){
  const {b,site}=ctx,W=site.westRide,{wend,west,feng,ring,north}=W
  rainbowJunction(ctx)
  for(let at of [wend,west,feng,north])bayMarks(ctx,at)
  centre(b,wend,[[46,98.12],[119.213,134.2],[152.167,176.525],[247.34,285.73]],[[134,151.6]])
  centre(b,west,[[36,76],[92.302,110.011],[121,158],[191.8,234.6],[242,273.6],[292,363.515],[375.7,447],
    [472.1,502.3],[526,572.774],[603.97,696.979],[712.23,723.66],[756.8,790.381],
    [815.82,856.36],[874,920],[995.198,1032.83],[1060.67,1099.64],[1121.592,1167.3]],
    [[160,181.704],[283,286.172],[456,464.3],[697,708],[924,964],[978,988.5],[573.993,598.292],[1170,1190]])
  centre(b,north,[[32.367,84.147],[94.241,138.271],[149.478,177.623],[204.595,228.923]],[[178.62,206.138]])
  centre(b,feng,[[34.53,142.65],[150.69,161.552],[171,187.326],[204.932,212.38],[233.815,254],[265.523,272.22]])
  for(const [at,t] of [[wend,27.653],[wend,183.91],[west,28.046],[west,314.3],[west,443.126],
    [west,732.238],[west,872.017],[west,1088.003],[feng,137.71],[north,36.918],[north,114.672]])arrow(b,at(t,2.212))
  for(const [at,t,s] of [[wend,94.942,1],[west,69.33,1],[west,159.357,1],[west,264.352,1],
    [west,351.387,1],[west,496,1],[west,568.75,-1],[west,689.16,1],[west,831.573,1],[west,1026.35,-1]]){
    fork(b,at(t,2.23),s)
  }
  for(const [at,t] of [[wend,161.977],[west,102.413],[west,152.747],[west,219.431],[west,288.913],[west,346.624],
    [west,421.634],[west,790.345],[west,920.552],[west,1070.459],[feng,128.743],[north,126.788]]){
    diamond(b,at(t,2.132));diamond(b,at(t+20.354,-2.16))
  }
  for(const [at,row] of [[wend,[105.276,179.151,248.04]],[west,[38.316,146.471,251.103,294.248,383.115,471.813,557.269,606.118,777.839,823.114,986.437,1122.251]],
    [feng,[139.85,271.072]],[north,[135.161,231.781]]])for(const t of row)slow(ctx,at,t,at.road.width-.592,0,true)
  diamond(b,west(965.822,-2.14))
  fork(b,west(763.287,-2.298).sub(0,0,Math.PI),1)
  line(b,west,757.361,774.327,-4.054,.111,chalk)
  for(let d of [767.936,771.736])stripe(b,west(d,-4.039)(),west(d,-5.061)(),.109,ochre)
  for(let j=0;j<4;j++)stripe(b,west(767.983+j*.918,-4.142)(),west(768.757+j*.918,-5.064)(),.089,ochre)
  line(b,west,780.212,795.881,-4.076,.109,chalk)
  line(b,west,780.207,780.893,4.069,.106,chalk)
  for(let d=794.623;d<810;d+=5.721)line(b,west,d,d+2.885,0,.119,ochre)
  fork(b,west(504.841,2.315),1)
  arrow(b,west(546.12,-2.23).sub(0,0,Math.PI))
  for(let [a,c] of [[289.043,293.957],[259.421,265.824]]){
    for(let s of [4.085,6.043])line(b,west,a,c,s,.127,ochre,.023)
    for(let [u,v] of [[a,c],[c,a],[a,a],[c,c]])stripe(b,west(u,4.085)(),west(v,6.043)(),.124,ochre,.024)
  }
  teachingDrive(ctx)
  divider(ctx,wend,177.525,188.353,176.713)
  divider(ctx,wend,256.23,269.937,270.468)
  divider(ctx,west,38.851,48.121)
  divider(ctx,feng,266.568,271.131)
  divider(ctx,west,1165.445,1189.941,1164.714)
  trafficSign(ctx,north(33.218,7.788),'slow')
  clearance(b,west(953.828,-3.306))
  clearance(b,west(1069.382,-3.364))
  for(let t of [29.324,33.461,38.214,43.22,48.349]){
    const g=west(t,5.613)
    W.cones.push(cone(ctx,g,site.floor(...g())))
  }
  for(let t of [-13,167,256])trafficSign(ctx,ring(t,9.221),'ring',Math.PI*.5)
  for(const [t,kind] of [[42.578,'quiet'],[89.34,'camera-short'],[183.13,'cross'],[365.041,'camera'],
    [458.581,'slow'],[546.434,'park'],[603.908,'quiet'],[597.811,'camera'],[567.132,'camera-short'],[919.745,'slow'],[1082.94,'fire']]){
    const f=west(t,7.854)
    if(site.valid(...f(),.472)&&!site.roadAt(...f(),.46,west.road))trafficSign(ctx,f,kind)
  }
  trafficSign(ctx,west(572.812,-5.968),'camera',Math.PI)
  for(const [at,total] of [[wend,201.26],[west,1198.84],[feng,287.038],[north,234.601]])for(let side of [-1,1]){
    for(let u=side>0?34.336:50.39;u<total;u+=31.89){
      if(at===feng&&side>0&&u>158&&u<282)continue
      const g=at(u,side*(at.road.width*.5+at.road.walk-.136))
      if(!site.valid(...g(),.895)||site.roadAt(...g(),1.61,at.road)||site.covered(...g(),1.012))continue
      // The blue/red banners along Wending continue on the construction
      // side. The teaching fronts and the lawn have unadorned white poles.
      const paired=at===wend||at===feng||at===west&&side<0&&u<793||
        at===north&&side<0&&u>172
      routeLamp(ctx,g,side,site.floor(...g()),paired?at===west&&side<0&&u>570&&u<625:null)
    }
  }
  // The west end of the cross-campus lawn, opposite the fifth building.
  const stone=W.motto=west(536.478,14.467).sub(0,0,Math.PI)
  rock(ctx,stone,7.818,2.214,1.994,'信达天下 自强不息',false,0xefeef1)
}
