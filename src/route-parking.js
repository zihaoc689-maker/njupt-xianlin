import {routeLamp} from './route-light.js'
import {courtBikes} from './first-court.js'
import {forecourtBin} from './forecourt-bin.js'
import {M} from './mesh.js'
import {dist,middle,rng} from './math.js'
import {sharedCycle,serviceTrike,cone} from './shared-cycles.js'
import {diningOne,taoyuan} from './blocks.js'

// Keep a continuous strip for pedestrians between these pads and the kerb.
// Entries list the occupied intervals, not a random scattering over the lawn.
// The last two lampposts are inside the bays, just beyond the last
// handlebars, and the pale trunks stand between successive groups.
const cornerTrees=[119.479,129.983,138.382,154.891]
const stencils=[124.814,141.331]
const posts=[116.853,150.119]
const leaveFree=d=>d<117.36||posts.some(p=>Math.abs(d-p)<.577)||
  cornerTrees.some(t=>Math.abs(d-t)<.796)||stencils.some(t=>Math.abs(d-t)<1.265)
const racks=[
  [79,101,9.011,.18],[115.34,132,9.114,.27],[133.79,145.61,9.059,.44],
  [149.531,157.362,9.088,.47],[171.169,186.115,9.157,.33],[188,213,9.18,.47],
  [215,225.56,9.215,.17],[240,256.983,9.238,.23],[259.19,282.665,9.226,.47],
  [304.512,323.278,9.183,.387],[324.83,350.644,9.208,.337],[352.379,364.72,9.193,.251],
  [382.797,402.685,9.216,.309],[404.236,420.127,9.241,.193],
  [457.161,487.97,10.041,.151],[508.528,552.681,10.401,.246],
  [468.158,487.787,-9.405,.334],[517.771,547.892,-9.443,.473]
]
// South of the Ju courtyard the forecourt becomes a shared-bike lane.
// Interrupt both rows at the same station to leave a cross aisle.
const sideRacks=[[9.13,26.53,-3.811],[30.53,54.44,-3.811],[57.132,69.994,-3.811],[8.54,18.72,3.811],[21.52,30.611,3.811],[37.487,51.693,3.811],[54.46,66.732,3.811]]
// Qingchun Road and the short links to the east and west. Positive
// offsets run south. Keep the vestibule and the two outside stairs open.
const northernRows=[
  [-19.42,-69.011,8.012,3],[-5.49,-69.011,13.339,4],[10.821,-69.011,8.716,4],
  [40.194,-69.011,18.502,4],[-1.626,-56.514,11.087,5],[15.43,-56.514,18.246,5],
  [38.551,-56.514,22.142,4],[53.356,-56.514,6.524,6],
  [58.652,-43.872,23.291,8],[58.652,-20.236,16.604,9],[58.652,19.714,18.419,9],
  [65.335,-42.913,24.374,8],[65.335,-16.718,19.976,8],
  [82.881,-56.522,8.228,4],[98.271,-56.522,17.317,5],[84.722,-69.011,9.927,3],
  [-71.143,-24.423,15.473,0],[-74.251,-24.423,15.473,0]
]
const northPad=(x,z,t)=>taoyuan.sub(x,z,t>=8||t===0?-Math.PI*.5:0)
const to3=([x,z],h)=>[x,h,z]
const base=.07,ink=0xefece4
export function bikePads(site){
  const {east,juSouth}=site.southRide
  const pads=site.southRide.pads=[]
  for(const [x,z,len,t] of northernRows){
    const g=northPad(x,z,t)
    const s=site.plaza(...g(),len,2.429,g.a,'parking')
    s.draw=b=>{
      b.cub(g,0,-.082,0,len,.192,2.429,0x979797,M.concrete)
      b.floor(g.x,.019,g.z,len,2.429,t===0?0xbeb7a8:0xaaa9a7,g.a,M.paving)
      for(let k of [-1,1])b.cub(g,0,.021,k*1.144,len,.006,.066,t===0?0xffce56:0xe4e4df,M.stripe)
    }
    site.platform(...g(),len,2.429,g.a,.019)
  }
  for(const [a,d,v] of sideRacks){
    const g=juSouth((a+d)*.5,v),len=d-a,depth=2.635
    const pad=site.plaza(...g(),len,depth,g.a,'parking')
    pad.draw=b=>{
      b.cub(g,0,base-.111,0,len,.208,depth,0x8c8982,M.concrete)
      b.floor(g.x,base,g.z,len,depth,0xa6a29a,g.a,M.paving)
      b.cub(g,0,base-.018,Math.sign(v)*1.27,len,.134,.133,0xb7b4a8,M.curb)
    }
    site.platform(...g(),len,depth,g.a,base)
    pads.push({start:a,end:d,near:Math.sign(v)*2.5,far:Math.sign(v)*5.128,side:true})
  }
  // Split at mitres even on the tighter bend south of Meiyuan. The surface
  // under the tyres, curb footing and paint are in the same metric frame.
  for(const [a,d,v] of [...racks,[63.15,73.821,9.225],[284.77,293.112,10.612],[450.196,456.974,10.72]]){
    const sign=Math.sign(v),near=sign*7.924,far=v+1.234*sign
    const lines=east.cuts(a,d)
    for(let i=1;i<lines.length;i++){
      const start=lines[i-1],end=lines[i]
      const p=east(start,near)(),q=east(end,near)(),u=east(end,far)(),t=east(start,far)()
      const span=(near+far)/2,centres=[east(start,span)(),east(end,span)()]
      const g=middle(...centres),len=dist(...centres),depth=Math.abs(far-near)
      const square=site.plaza(...g(),len+.02,depth,g.a,'parking')
      square.draw=b=>{
        const pts=[to3(p,base),to3(q,base),to3(u,base),to3(t,base)]
        if(sign>0)pts.reverse()
        const byHall=start>114&&end<159&&sign>0
        b.quad(...pts,byHall?0x716e68:0xb0a48f,M.paving,[0,0,len,0,len,depth,0,depth])
        for(let [x,z] of [[u,t],[p,q],[q,u],[t,p]]){
          b.quad(to3(x,-.14),to3(z,-.14),to3(z,base),to3(x,base),0x858785,M.granite)
        }
        b.beam(t,u,base-.048,.077,.149,0xb1b1a9,M.curb)
      }
      site.platform(...g(),len+.057,depth,g.a,base)
      pads.push({start,end,near,far})
    }
  }
}

function boundaries(b,east,a,d,v,y,color=ink){
  const sign=Math.sign(v),p=(t,w)=>to3(east(t,v+w*sign)(),y+.007)
  const marks=east.cuts(a+.051,d-.051)
  for(let i=1;i<marks.length;i++){
    const l=marks[i-1],r=marks[i]
    for(const k of [-.969,.979])b.quad(p(l,k-.044),p(l,k+.044),p(r,k+.044),p(r,k-.044),color,M.stripe)
  }
  for(let t of [a+.09,d-.09]){
    b.quad(p(t-.04,-.969),p(t-.04,.975),p(t+.04,.975),p(t+.04,-.969),color,M.stripe)
  }
  for(let t=a+.91;t<d-.4;t+=.83){
    b.quad(p(t-.023,.708),p(t-.023,.946),p(t+.023,.946),p(t+.023,.708),color,M.stripe)
  }
}
export function rackFleet(ctx){
  const {site,b}=ctx,R=site.southRide,{east,main}=R,r=rng(7407)
  const trees=[...ctx.trees,...R.trees]
  const legal=(f,y,road)=>{
    for(let t of [0,-.722,.722]){
      const p=f(0,t)
      if(!site.valid(...p,.28))return false
      if(Math.abs(site.floor(...p)-y)>.035||site.roadAt(...p,.255,road?main:undefined))return false
      if(trees.some(([x,z,h])=>(x-p[0])**2+(z-p[1])**2<(.351+h*.269)**2))return false
    }
    return true
  }
  function park(f,id,y,onRoad=false,reserved=false){
    if(!legal(f,y,onRoad))return
    const size=r(.956,1.031)
    if(reserved)return
    const body=site.block(...f(),.536*size,1.658*size,f.a,'prop',y+1.104*size)
    sharedCycle(ctx,f,y,size,id)
    R.cycles.push({f,body,id,y,onRoad,size})
    if(onRoad)R.kerbParking.add(body)
  }
  for(const [d,v,angle,closed] of [[68.191,9.189,.078,true],[289.918,10.739,-.204,false],[454.126,10.121,.25,true]]){
    const f=east(d,v).sub(0,0,-Math.PI*.5+angle)
    if(!legal(f,base,false))continue
    const body=serviceTrike(ctx,f,base,closed)
    R.cycles.push({f,body,id:'cargo',onRoad:false,y:base})
  }
  for(const [a,d,v,empty] of racks){
    const nearDoor=a>=115&&d<159
    boundaries(b,east,nearDoor&&a<117?117.257:a,d,v,base,nearDoor?0xc6c0ad:ink)
    const ordinary=a>164&&d<431
    for(let u=a+.563;u<d-.502;u+=r(.775,.905)){
      if(r()<empty)continue
      const g=east(u,v+r(-.069,.056))
      const id=Math.floor(ordinary?r(1.048,11.857):r()<.717?r(0,3):r(3,12))
      const type=nearDoor&&u>156.3?1:nearDoor&&u>121&&u<147&&Math.sin(u*3)<.45?(u<130?3:4):id
      // Reserve after sampling to keep the other racks in place.
      park(g.sub(0,0,(r()<.44?Math.PI:0)+r(-.113,.117)),type,base,false,nearDoor&&leaveFree(u))
    }
  }
  // There is a second, much denser lane in the two recessed portions of
  // roadway at Canteen 2. A yellow hatched buffer separates each end.
  for(const [a,d] of [[462.62,485.839],[512.363,541.56]]){
    const n=Math.round((d-a)/.729)
    for(let j=0;j<n;j++){
      if(r()<.084)continue
      const t=a+(d-a)*(j+.5)/n
      // Set front wheels behind the line of cones, still inside the
      // 6.33 m recess at full wheelbase with the handlebar turned.
      const g=east(t,5.327+r(-.047,.055))
      park(g.sub(0,0,Math.PI+r(-.139,.079)),r()<.644?0:r()<.816?1:2,.006,true)
    }
    for(let j=0;j<=4;j++){
      const f=east(a-2.09+(d-a+4.18)*j/4,4.195)
      const body=cone(ctx,f)
      R.kerbParking.add(body);R.cones.push({f,body})
    }
  }
  // Fill the larger empty bays opposite Canteen 1, stopping at the
  // three transverse pedestrian aisles. Bikes face both ways as in the
  // evening walk. Keep the other streets' seeded layout independent.
  const extra=rng(57799)
  for(const [a,d,v] of racks.slice(1,4)){
    for(let t=a+.366;t<d-.337;t+=.056){
      if(leaveFree(t))continue
      const f=east(t,v)
      if(!site.valid(...f(),.348))continue
      const pivot=f.sub(0,0,(extra(0,1)<.52?0:Math.PI)+extra(-.041,.038))
      if(!legal(pivot,base,false))continue
      const id=t>149?1:t<128?[3,4,6,1,3,4][Math.floor(extra(0,6))]:[1,3,4,9,0,0,6,9][Math.floor(extra(0,8))]
      const body=site.block(...pivot(),.514,1.61,pivot.a,'prop',base+1.093)
      sharedCycle(ctx,pivot,base,.971,id)
      R.cycles.push({f:pivot,body,id,y:base,onRoad:false})
      t+=.55
    }
  }
  // Two mint front baskets and an orange bike across the service
  // opening. Their rack is skew to the long row on the street.
  for(const [u,v,a,id] of [[-.831,-.071,-.092,0],[-.01,.009,.114,0],[.859,.042,-.218,1]]){
    const f=R.turnPad.sub(u,v,a),y=.016,size=.967
    const body=site.block(...f(),.518,1.625,f.a,'prop',y+1.107)
    sharedCycle(ctx,f,y,size,id)
    R.cycles.push({f,body,id,y,onRoad:false,size})
  }
  // One orange bicycle stands at an angle outside the marked row,
  // tucked inside the turn without taking space on the through road.
  const corner=east(166).sub(-6.598,8.827,Math.PI+.234)
  const cornerBody=site.block(...corner(),.533,1.598,corner.a,'prop',1.089)
  sharedCycle(ctx,corner,.022,.959,1)
  R.cycles.push({f:corner,body:cornerBody,id:1,y:.022,onRoad:false})
  R.bayTrees=cornerTrees.map(t=>[...east(t,9.237)(),1.103,'camphor'])
  for(const t of cornerTrees){
    const f=east(t,9.237)
    b.cub(f,0,.065,0,1.117,.052,.96,0x62543c,M.gravel)
    for(const j of [-1,1]){
      b.cub(f,.546*j,.079,0,.069,.065,1.072,0xb0afa7,M.curb)
      b.cub(f,0,.079,j*.486,1.024,.065,.072,0x979795,M.curb)
    }
  }
  for(const t of stencils)wheelMark(b,east(t,9.63))
  for(const t of posts)routeLamp(ctx,east(t,8.749),1,base)
  const bin=east(115.595,9.181).sub(0,0,.474)
  forecourtBin(ctx,bin)
  // The service-lane mouth and the noticeboards sit further back from
  // the road. Leave the full five-and-a-half metre through path clear.
  const g=diningOne.sub(0,21.8)
  for(let i=0;i<10;i++){
    const p=g.sub(-17.287-i*.791,5.434,Math.PI+r(-.137,.139))
    park(p,r()<.647?1:0,site.floor(...p()))
  }
  for(const [a,d,v] of sideRacks){
    boundaries(b,R.juSouth,a,d,v,base,0xf7cd61)
    for(let t=a+.636;t<d-.585;t+=r(.748,.863)){
      if(r()<.133)continue
      const g=R.juSouth(t,v+r(-.152,.151))
      const yaw=(v>0?Math.PI:0)+r(-.312,.286)
      const share=v<0?.258:t<25?.684:.39
      park(g.sub(0,0,yaw),r()<share?1:Math.floor(r(0,12)),base)
    }
  }
  for(const [x,z,len,type] of northernRows){
    const g=northPad(x,z,type)
    for(let u=.53;u<len-.524;u+=r(.76,.937)){
      if(r()<(type===0?.048:.183))continue
      const id=type===0?0:r()<.09?1:r()<.102?0:Math.floor(r(3,12))
      park(g.sub(u-len*.5,r(-.106,.063),(r()<.6?0:Math.PI)+r(-.163,.146)),id,.019)
    }
  }
  for(const [x,z,a] of [[-13.632,-69.027,.131],[-14.422,-72.504,-.231],[53.032,-68.979,.286]]){
    const f=taoyuan.sub(x,z,-Math.PI/2+a)
    if(!site.valid(...f(),1.345))continue
    const y=site.floor(...f()),body=serviceTrike(ctx,f,y,false)
    R.cycles.push({f,body,id:'cargo',y,onRoad:false})
  }
  courtBikes(ctx,g)
}

// Recessed, scuffed white bicycle silhouettes on the brick bays.
function wheelMark(b,f){
  const y=.081
  function stripe(x,z,u,v,w=.049){
    const a=f(x,z),d=f(u,v),g=middle(a,d)
    b.floor(g.x,y,g.z,dist(a,d)+.008,w,0xece9d9,g.a,M.wornPaint)
  }
  for(let x of [-.477,.477]){
    const p=t=>[x+.254*Math.sin(t*Math.PI/10),.119+.254*Math.cos(t*Math.PI/10)]
    for(let i=0;i<20;i++)stripe(...p(i),...p(i+1),.047)
  }
  for(const [a,d] of [
    [[-.477,.119],[-.161,-.227]],[[-.211,-.321],[-.023,.119]],
    [[-.477,.119],[-.023,.119]],[[-.023,.119],[.347,-.199]],
    [[.246,-.427],[.477,.119]],[[.21,-.427],[.473,-.427]],
    [[-.332,-.324],[-.094,-.324]],[[-.164,-.214],[.325,-.214]]
  ])stripe(...a,...d)
}

