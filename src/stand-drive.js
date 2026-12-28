import {M} from './mesh.js'
import {place} from './details.js'
import {barrier} from './axis-bays.js'
import {parkedCar,coach} from './vehicles.js'
import {sharedCycle,serviceTrike,cone} from './shared-cycles.js'
import {electricBike} from './electric-bike.js'
import {topiary} from './topiary.js'
import {trafficSign} from './route-signs.js'
import {shadeTree} from './route-grove.js'
import {stripe,line,arrow,diamond} from './road-marks.js'
import {point} from './route-facade.js'
import {rng} from './math.js'

const yellow=0xe5bf55,silver=0x8a9292

function inspection(b,g){
  b.post(0,0,-.036,.008,.376,0x545858,24,.377,M.metal)
  b.post(0,0,.008,.011,.313,0x848484,24,.312,M.metal)
  for(let j=-3;j<=3;j++)for(let k=-3;k<=3;k++){
    if(j*j+k*k>=12)continue
    b.cub(g,j*.078,.013,k*.078,.057,.006,.021,0x57585a,M.metal,(j+k)%2?.644:-.644)
  }
}

// The raised court and the concrete access lane share XY. All the
// parked vehicles beneath it belong to the ground level only.
function lower(ctx,g){
  const {site,b}=ctx,pass=site.standPass
  const park=pass.parked=[]
  const keep=body=>{
    body.belowFlight=true
    park.push(body)
  }
  for(let i=-2;i<=2;i++){
    const v=-21.472+i*2.263
    b.cub(g,0,-.046,v,111.274,.003,.014,0x686562,M.panel)
  }
  for(let i=-10;i<=10;i++)b.cub(g,5.171*i,-.047,-21.114,.013,.004,8.369,0x6f6b66,M.panel)
  for(const [x,z] of [[-48.269,-21.427],[-21.86,-21.284],[-4.142,-22.313],[16.142,-21.544],[29.035,-24.589],[30.258,-49.798]]){
    const q=g.sub(x,z)
    place(ctx,'stand:shaft',q,site.floor(...q(),0),inspection,69)
  }
  for(let x of [-35.687,8.623,16.349]){
    const q=g.sub(x,-21.494)
    b.cub(q,0,-.052,0,1.406,.012,1.189,0xadaea6,M.concrete)
    for(let i=-8;i<=8;i++)b.cub(q,i*.042,-.044,0,.031,.011,.501,0x4a4d4b,M.metal)
  }
  for(let [x,k,a] of [[-11.813,1,-.024],[-8.729,0,.012],[-5.611,5,-.056],[3.158,3,.036],
    [6.319,5,.013],[9.171,2,.089],[21.104,5,.261]]){
    const q=g.sub(x,-25.822,a)
    keep(parkedCar(ctx,q,-.057,k))
  }
  for(let [x,v,t,c] of [[-42.771,-18.314,0,0],[-29.633,-18.219,1,0],[-23.003,-18.382,1,1],[-15.994,-18.322,0,1],[10.072,-18.341,0,0]]){
    const q=g.sub(x,v,Math.PI/2+.031*x%1*.142)
    keep(serviceTrike(ctx,q,-.057,!!t,!!c))
  }
  for(let [u,z,a] of [[-36.359,-17.837,.851],[-20.608,-18.114,-.229],[-13.281,-18.043,.216],[-3.486,-18.12,.37],[3.471,-18.046,-.698],[16.259,-18.034,.99],[23.122,-18.211,.38]]){
    const q=g.sub(u,z,a)
    keep(electricBike(ctx,q,-.057,Math.abs(Math.round(u))%4))
  }
  for(const u of [-10.235,-9.226,-8.189,-5.461,-4.526,4.587,5.688,12.504]){
    const q=g.sub(u,-18.11,Math.PI*.898)
    sharedCycle(ctx,q,-.057,.976,Math.abs(Math.round(u))%5)
    keep(site.block(...q(),.572,1.652,q.a,'prop',1.091))
  }
  // Buses and the pair of stone bollards just before the turn.
  keep(coach(ctx,g.sub(39.271,-23.445,-Math.PI/2),-.057))
  for(const [x,z] of [[33.063,-25.742],[32.226,-23.976],[25.923,-23.53],[26.356,-27.604]]){
    const q=g.sub(x,z)
    b.ball(...point(q,0,.241,0),.374,.368,.374,0xd6d4cc,17,11,M.granite)
    b.post(...q(),-.116,.061,.243,0x9e9d97,12,.221,M.frostStone)
    keep(site.pole(...q(),.353,'prop',.599))
  }
}

function parking(ctx,f){
  const {b,site}=ctx,r=rng(63815)
  const park=site.standPass.parked
  const row=(x,z,a,ids,step=2.802)=>{
    const g=f.sub(x,z,a)
    for(let j=0;j<ids.length;j++){
      const q=g.sub(j*step,0),y=site.floor(...q())
      if(site.roadAt(...q(),2.692)||!site.valid(...q(),1.392,0))continue
      for(let s of [-1,1]){
        b.cub(q,0,y+.009,s*2.451,step-.056,.006,.058,0xe4dcba,M.stripe)
        b.cub(q,s*step/2,y+.009,0,.057,.006,4.961,0xe4dcba,M.stripe)
      }
      if(ids[j]==='-')continue
      const car=q.sub(r(-.124,.121),r(-.05,.048),(r()<.319?Math.PI:0)+r(-.047,.061))
      park.push(parkedCar(ctx,car,y,Number(ids[j])))
    }
  }
  // Cars stand perpendicular to the straight approach, leaving the
  // discoloured full-width stone apron at the foot of the steps free.
  for(let s of [-1,1]){
    const q=f.sub(s*16.927,-49.824,-s*Math.PI/2)
    for(let i=-3;i<=3;i++){
      const g=q.sub(i*2.918,0)
      place(ctx,'axis:buffer',g,-.054,barrier,183)
      site.block(...g(),2.917,.148,g.a,'rail',.948)
    }
    row(s*20.277,-49.371-10*s,-s*Math.PI/2,s>0?'03-0502-':'2-305623')
    for(const z of [-62.05,-53.91,-43.518,-37.031]){
      const p=f.sub(15.716*s,z)
      if(site.valid(...p(),.518)&&!site.roadAt(...p(),.563))cone(ctx,p,site.floor(...p()))
    }
  }
  row(-49.028,-28.827,0,'75--24530-3')
  row(-47.619,-35.004,0,'-0035-200')
  row(-18.843,-34.537,-Math.PI/2,'20-')
  row(19.432,-35.114,Math.PI/2,'0-52')
  row(-57.721,-56.808,0,'-0255-032')
  row(-57.723,-45.331,0,'2507-3020')
  row(39.192,-55.571,0,'75-003-6')
  row(39.195,-39.169,0,'2305-13')
  for(let j=-2;j<=2;j++)b.cub(f,j*7.495,-.041,-50.629,.352,.006,27.576,0x868381,M.frostStone)
  b.cub(f,0,-.044,-61.478,33.726,.007,.443,0x959391,M.frostStone)
  for(let [x,v,w,d] of [[-41.22,-24.311,31.022,1.82],[-49.137,-51.123,25.665,1.651],[39.839,-60.623,8.728,1.588],[36.866,-50.365,1.32,9.966]]){
    const q=f.sub(x,v,w<d?Math.PI/2:0),len=Math.max(w,d),wide=Math.min(d,w)
    b.cub(q,0,.024,0,len,.269,wide,0xaba7a1,M.concrete)
    topiary(ctx,q,.134,len-.116,wide-.192,.931,'redtip')
    site.block(...q(),len,wide,q.a,'hedge',1.021)
  }
  for(let i=0;i<6;i++){
    const g=f.sub(-56.147+4.682*i,-51.111)
    if(!site.roadAt(...g(),1.864))topiary(ctx,g,.68,2.294,1.884,1.881,'laurel',true)
  }
  for(let k=-16;k<=16;k+=4){
    const a=f.sub(k,-55.93)
    b.cub(a,0,-.043,0,.024,.004,16.431,0x968b7a,M.panel)
  }
}

function northCycleway(ctx){
  const {site,b}=ctx,{feng}=site.westRide,st=feng.road,r=rng(6541)
  const items=site.standPass.bikes=[]
  const rails=st.cycleRail=new Set()
  for(let [a,c] of [[233.048,252.182],[262.725,269.377],[284.338,293.882]]){
    const n=Math.round((c-a)/2.958),span=(c-a)/n
    for(let j=0;j<n;j++){
      const q=feng(a+(j+.5)*span,3.29)
      place(ctx,'axis:buffer',q,.006,barrier,183,span/2.92)
      rails.add(site.block(...q(),span+.01,.172,q.a,'divider',1.02))
    }
    stripe(b,feng(a,3.31)(),feng(c,3.31)(),.168,0xede8d9)
  }
  for(let [a,c] of [[232.603,254.355],[263.818,269.188],[284.728,294.901]]){
    const q=feng((a+c)/2,9.451)
    site.plaza(...q(),c-a,2.462,q.a,'parking')
    b.cub(q,0,-.04,0,c-a,.104,2.37,0xada69b,M.herringbone)
    site.platform(...q(),c-a,2.389,q.a,.012)
    b.cub(q,0,.009,1.154,c-a,.085,.143,0xb7b5ac,M.granite)
  }
  const lip=[233.993,242.69,251.233,264.152,269.726,284.487,291.994]
  for(let t of lip){
    const g=feng(t,6.167)
    if(!site.valid(...g(),.536)||site.roadAt(...g(),.68,st))continue
    shadeTree(ctx,g,1.191,'platanus',true)
  }
  function add(t,v,id,orange){
    const q=feng(t,v).sub(0,0,Math.PI+(orange?r(-.312,.177):r(-.204,.213)))
    if(!site.valid(...q(),.677)||site.roadAt(...q(),.956,st)||lip.some(d=>Math.abs(d-t)<.948))return
    const y=site.floor(...q())
    if(!orange)items.push(electricBike(ctx,q,y,id%4))
    else{
      sharedCycle(ctx,q,y,1,1)
      items.push(site.block(...q(),.558,1.717,q.a,'prop',1.217))
    }
    b.cub(q,-.403,y+.006,0,.036,.006,1.494,0xdcd9cc,M.stripe)
  }
  for(let j=0;j<7;j++)add(233.206+j*.932,9.351,j,true)
  for(let j=0;j<6;j++)add(233.061,11.674+j*1.986,j,true)
  for(let [a,c] of [[240.294,253.621],[262.732,270.192],[284.37,294.737]]){
    for(let t=a;t<c;t+=r(.924,1.23))add(t,9.361,r()<.7?1:0,r()<.14)
  }
  for(let [a,c] of [[182.645,189.261],[204.634,215.33],[232.448,252.15],[262.621,270.153],[284.344,293.234]]){
    for(let t=a;t<c;t+=4.172){
      const p=feng(t,-6.173)
      if(site.valid(...p(),.631)&&!site.roadAt(...p(),.714,st))shadeTree(ctx,p,1.141,'platanus',true)
    }
  }
  trafficSign(ctx,feng(232.954,8.674),'fire',Math.PI+.14)
  arrow(b,feng(242.343,1.879))
  diamond(b,feng(264.612,1.736))
  for(let [t,c] of [[247.531,251.714],[286.311,291.524]]){
    for(let v of [3.763,5.419])stripe(b,feng(t,v)(),feng(c,v)(),.088,yellow)
    for(let j=0;j<3;j++)for(let s of [1,-1]){
      const d=(c-t)/3
      stripe(b,feng(t+d*j,4.593+s*.825)(),feng(t+d*j+d,4.593-s*.825)(),.091,yellow)
    }
  }
  let prior
  for(let d of [174,195,215,237.117,260.754,283.138]){
    const q=feng(d,10.99)
    if(!site.valid(...q(),.681)||site.roadAt(...q(),.614))continue
    b.post(...q(),-.244,10.073,.166,0xa5a198,12,.111,M.concrete)
    b.cub(q,0,9.204,0,.118,.114,1.262,0x605f56,M.metal)
    for(let z of [-.46,0,.46])b.post(...q(0,z),9.206,9.601,.055,0x464943,8,.054,M.metal)
    if(prior)for(let z of [-.46,0,.46]){
      let prev=point(prior,0,9.621,z)
      for(let i=1;i<=12;i++){
        const t=i/12,x1=point(q,0,9.621,z),x0=point(prior,0,9.621,z)
        const p=x1.map((v,j)=>j===1?v-1.586*t*(1-t):v*t+x0[j]*(1-t))
        b.rod(prev,p,.016,0x42474b,5,.016,M.metal,false);prev=p
      }
    }
    prior=q
    site.pole(...q(),.187,'light',10.084)
  }
}

// Two different painted areas precede the turn below the west stand.
// The smaller panel is oriented for traffic leaving the stand. The long
// yellow hatch runs parallel to the toe of the exterior stairs.
function keepClear(ctx,f){
  const {b,site}=ctx,lane=site.gymPass.laneRoad
  const t=lane.project(...f(-75.19,-14.964))
  const paint=lane(t).sub(0,0,Math.PI/2),tone=0xe2bc5b
  const border=(g,w,d,y,width)=>{
    for(let s of [-1,1]){
      stripe(b,g(-w,s*d),g(w,s*d),width,tone,y)
      stripe(b,g(w*s,-d),g(w*s,d),width,tone,y)
    }
  }
  border(paint,1.801,1.582,.018,.137)
  border(paint,.984,.772,.019,.115)
  for(let s of [-1,1]){
    const side=(a,z,c,v)=>stripe(b,paint(a*s,z),paint(c*s,v),.101,tone,.017)
    side(.011,1.539,1.779,-.237)
    side(.011,-1.539,1.779,.237)
    side(.949,1.542,1.799,.701)
    side(.949,-1.542,1.799,-.701)
    side(1.748,1.531,.961,.758)
    side(1.748,-1.531,.961,-.758)
    for(const a of [-1,1])side(.773,.779*a,.025,1.548*a)
  }
  for(let [i,title] of ['消防车道','禁止占用'].entries()){
    const p=paint.sub(0,i*.664-.331)
    b.floor(p.x,.023,p.z,1.693,.475,tone,p.a,M.sign,b.atlas.text(title,{size:38,space:.249}))
  }
  line(b,lane,t-12.244,t-1.58,0,.129,tone)
  line(b,lane,t+1.586,115.314,0,.129,tone)
  line(b,lane,122.238,145.284,0,.129,tone)
  arrow(b,lane(t+6.214,-.905).sub(0,0,Math.PI),2.382)
  const turn=f.sub(-64.181,-17.597)
  const w=2.046,d=7.015
  ;(site.trackLane.forecourts??=[]).push({f:turn.sub(0,0,Math.PI/2),w:14.881,d:4.793})
  site.plaza(...turn(),w*2+.52,d*2+.857,turn.a,'parking').draw=surface=>{
    surface.floor(turn.x,.005,turn.z,w*2+.52,d*2+.857,0x70747b,turn.a,M.asphalt,[0,0,1,0,1,d*2,0,d*2])
  }
  site.platform(...turn(),w*2+.52,d*2+.857,turn.a,.006)
  border(turn,w,d,.023,.117)
  for(let i=-10;i<=10;i++){
    const z=i*1.954
    if(Math.abs(z)>w+d)continue
    for(let s of [-1,1]){
      const u=Math.max(-w,-d-z),v=Math.min(w,d-z)
      stripe(b,turn(u,s*(u+z)),turn(v,s*(v+z)),.111,tone,.022)
    }
  }
  for(let [u,v] of [[-61.084,-16.237],[-57.219,-23.416],[-49.385,-23.03]]){
    const q=f.sub(u,v,u*.059)
    if(site.valid(...q(),.38,0)&&!site.roadAt(...q(),.341))site.standPass.parked.push(cone(ctx,q,site.floor(...q(),0)))
  }
}

export function standDrive(ctx){
  const f=ctx.site.standPass.frame
  lower(ctx,f)
  parking(ctx,f)
  keepClear(ctx,f)
  northCycleway(ctx)
}
