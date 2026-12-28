import {taoyuan as court} from './blocks.js'
import {dist,middle,TAU} from './math.js'
import {place} from './details.js'
import {M} from './mesh.js'
import {point,curtain} from './route-facade.js'
import {blueFence} from './route-court.js'
import {firePlug} from './ju-verge.js'
import {parkedCar} from './vehicles.js'
import {cone} from './shared-cycles.js'
import {waste} from './route-signs.js'

const frost=0xe4e5e3,silver=0xb6bdc2,metal=0x8d9395,blue=0x426d97

function stampedPanel(b,f){
  b.cub(f,0,0,.033,.955,.955,.068,silver,M.metal)
  const n=16
  const p=(i,r,z)=>point(f,r*Math.cos(i*TAU/n),r*Math.sin(i*TAU/n),z)
  for(let i=0;i<n;i++){
    for(const [r,x,s,y] of [[.415,.067,.36,.122],[.36,.122,.246,.165],[.246,.165,.132,.18]]){
      b.quad(p(i,r,x),p(i+1,r,x),p(i+1,s,y),p(i,s,y),silver,M.metal)
    }
    b.tri(p(i,.132,.18),p(i+1,.132,.18),point(f,0,0,.186),0xc3c9ca,M.metal)
  }
  for(let x of [-.471,.471]){
    b.cub(f,x,0,.083,.028,.964,.036,metal,M.metal)
    b.cub(f,0,x,.081,.944,.028,.035,metal,M.metal)
  }
}

function tank(ctx,g,W,H,D){
  const {b}=ctx
  for(let x of [-1,1])b.cub(g,x*(W*.5-.438),.128,0,.44,.505,D+.347,0x959b9b,M.concrete)
  b.cub(g,0,.273,0,W+.064,.138,D+.061,metal,M.metal)
  b.cub(g,0,H*.5+.296,0,W,H,D,0x959da1,M.metal)
  for(const s of [-1,1]){
    for(const [f,n] of [[g.sub(0,s*D/2,s>0?0:Math.PI),W],[g.sub(s*W/2,0,s*Math.PI/2),D]]){
      for(let y=0;y<H;y++)for(let x=0;x<n;x++)
        place(ctx,'tao:tank-panel',f.sub(x-n*.5+.5,0),y+.794,stampedPanel,103)
      for(let k=0;k<=n;k++)b.cub(f,k-n*.5,H*.5+.296,.043,.041,H,.075,0xc8ccce,M.metal)
      for(let k=0;k<=H;k++)b.cub(f,0,k+.291,.039,n,.05,.081,0xb0b3b6,M.metal)
    }
    b.post(...g(s*(W*.5-.493),0),H+.23,H+.38,.409,metal,16,.378,M.metal)
  }
  b.cub(g,0,H+.301,0,W+.12,.085,D+.134,0xd0d3d2,M.metal)
}
function cageSpan(b,f){
  for(let k=1;k<=19;k++)b.cub(f,k/20,1.223,0,.007,2.348,.016,0xa5aaa7,M.metal)
  for(let h of [.122,.414,.835,1.246,1.724,2.197,2.416])b.cub(f,.5,h,0,1,.023,.021,0x939995,M.metal)
}
function yard(ctx){
  const {site,b}=ctx,g=court.sub(53.132,-46.488)
  const w=8.502,d=13.142
  site.plaza(...g(),w+.026,d+.033,g.a,'gravel')
  site.block(...g(),w,d,g.a,'rail',3.454)
  tank(ctx,g.sub(-2.143,.76),3,3,9)
  tank(ctx,g.sub(2.162,.328),3,2,10)
  for(const s of [-1,1]){
    for(let [F,n] of [[g.sub(0,d*.5*s),w],[g.sub(w*.5*s,0,Math.PI/2),d]]){
      const count=Math.ceil(n/2.71)
      for(let k=0;k<=count;k++){
        const x=n*(k/count-.5),q=F.sub(x,0)
        b.cub(q,0,.968,0,.069,2.129,.067,0x8c999c,M.metal)
        b.cub(q,0,.046,0,.139,.174,.132,silver,M.metal)
        if(k<count)place(ctx,'tao:mesh',q,0,cageSpan,124,n/count,.818,1)
      }
      b.cub(F,0,1.986,0,n,.061,.059,silver,M.metal)
    }
  }
  const pipe=(u,h,z)=>point(g,u,h,z)
  for(const x of [-1,1]){
    const a=pipe(x*2.221,.418,-4.301),q=pipe(x*2.221,.418,-5.419)
    b.rod(a,q,.094,0x4477a8,9,.094,M.paint)
    b.rod(q,pipe(x*2.221,-.077,-5.419),.094,0x4477a8,9,.093,M.paint)
  }
  const bin=court.sub(55.89,-54.794,Math.PI)
  place(ctx,'road-recycling',bin,-.105,waste,111)
  site.block(...bin(),1.202,.537,bin.a,'prop',1.223)
  firePlug(ctx,court.sub(45.054,-55.132))
}

function lamphouse(b,f){
  b.post(0,0,-.101,.342,.132,0x3d5264,10,.111,M.paint)
  b.post(0,0,.261,3.683,.063,blue,12,.053,M.paint)
  b.post(0,0,3.247,3.398,.139,silver,14,.123,M.metal)
  b.post(0,0,3.38,3.902,.089,0xffedba,14,.389,M.light)
  b.post(0,0,3.856,3.906,.541,0x335879,18,.491,M.paint)
  b.post(0,0,3.897,4.017,.498,0x44688a,18,.124,M.paint)
  for(let i=0;i<4;i++){
    const t=i*Math.PI*.5
    b.rod(point(f,.061*Math.cos(t),3.407,.061*Math.sin(t)),point(f,.412*Math.cos(t),3.887,.412*Math.sin(t)),.016,blue,6,.019,M.metal)
  }
}

export function dishLamp(ctx,g){
  const {site}=ctx
  if(!site.valid(...g(),.443)||site.roadAt(...g(),.235))return
  const y=site.floor(...g())
  place(ctx,'tao:lamp',g,y,lamphouse,178)
  site.lights.push({x:g.x,z:g.z,y:y+3.624,r:7.832})
  site.southRide.furniture.push(site.pole(...g(),.127,'light',y+4.035))
}

function westGate(ctx){
  const {b,site}=ctx,g=court.sub(-62.576,-.572,-Math.PI/2)
  site.southRide.taoGate=g
  const canopyWidth=11.937
  b.cub(g,0,4.306,.369,canopyWidth,1.251,3.681,frost,M.mosaic)
  b.cub(g,0,3.534,.612,9.931,.216,3.131,0xb1b3b0,M.soffit)
  b.cub(g,0,3.836,2.267,10.037,.289,.314,0xcbcbc8,M.mosaic)
  b.cub(g,0,4.984,.445,canopyWidth+.153,.13,3.719,0xd8d8d6,M.granite)
  site.block(...g(0,.355),canopyWidth,3.74,g.a,'canopy',5.041,3.416)
  for(const s of [-1,1]){
    const f=g.sub(s*5.498,0)
    b.cub(f,0,1.949,.204,1.121,3.978,3.231,frost,M.mosaic)
    b.cub(f,0,.173,.246,1.164,.412,3.271,0xbab9b7,M.granite)
    b.cub(f,0,1.918,1.871,.157,.736,.091,0x744641,M.metal)
    b.cub(f,0,1.925,1.932,.091,.635,.064,0xffefc8,M.light)
    site.block(...f(0,.249),1.156,3.27,g.a,'column',4.085)
    b.cub(f,.487*s,2.204,-.771,1.301,4.467,.317,silver,M.mosaic)
    curtain(b,f,.487*s,.149,-.605,1.177,3.113,2,[1.069,2.453],0x708597,0x979b9d)
    for(let j=0;j<8;j++)b.cub(f,.487*s+(j-3.5)*.154,1.665,-.467,.024,3.155,.037,0xa1a8aa,M.metal)
    const q=g.sub(s*4.61,-.559)
    b.cub(q,0,1.618,0,.538,3.298,.392,0x526071,M.metal)
    b.cub(q,0,1.749,.227,.312,.953,.109,0x34424a,M.panel)
    b.cub(q,0,1.771,.287,.243,.196,.032,0x9adebe,M.light)
    site.block(...q(),.536,.43,g.a,'prop',3.344)
    for(let k=0;k<3;k++)b.cub(g,s*(4.595-k*.514),1.651,-1.288-k*.057,.069,3.242,.088,0x708091,M.metal)
    b.cub(g,s*4.058,.203,-1.344,1.077,.145,.139,0x5e6871,M.metal)
  }
  b.cub(g,0,3.246,-1.091,9.896,.324,.326,0x69747a,M.metal)
  for(let j=-3;j<=3;j++)b.cub(g,j*1.182,3.388,.74,.711,.073,.214,0xffefce,M.light)
  // Preserve the full width of the original lane through the gate.
  site.plaza(...g(0,6.994),10.347,22.512,g.a,'stone')
  site.lights.push({x:g.x,z:g.z,y:3.078,r:7.282})
  firePlug(ctx,court.sub(-78.003,-6.884))
  for(let i=0;i<=5;i++){
    const [x,z]=g(0,11.419+i*.349)
    b.floor(x,-.028,z,8.01,.115,0xf1cc66,g.a,M.stripe)
  }
  for(let s of [-1,1]){
    for(let j=0;j<7;j++){
      const p=k=>g(s*(5.201+2.012*(1-Math.cos(k*Math.PI/14))),13.991+2.841*Math.sin(k*Math.PI/14))
      const a=p(j),d=p(j+1),q=middle(a,d)
      b.cub(q,0,.015,0,dist(a,d)+.029,.211,.199,0xaba89d,M.curb)
    }
  }
}
export function serviceYard(ctx){
  const {b,site}=ctx
  yard(ctx)
  westGate(ctx)
  courtyardParking(ctx)
  for(const [a,d] of [[-54.833,-19.146],[-10.64,46.271]]){
    const z=-53.496
    blueFence(ctx,court(a,z),court(d,z))
    b.cub(court,(d+a)*.5,.546,z-.261,d-a,.167,.171,0x4676a5,M.paint)
    b.cub(court,(d+a)*.5,.322,z,d-a,.763,.59,0xb7b7b4,M.mosaic)
    for(let k=a+.932;k<d;k+=2.176)b.cub(court,k,.542,z-.289,.081,.252,.22,0x9ea5a5,M.metal)
  }
  const g=court.sub(-3.273,-55.18,Math.PI)
  b.post(...g(),-.125,3.908,.062,0xcdcece,8,.051,M.metal)
  b.cub(g,0,3.817,.226,.064,.067,.592,silver,M.metal)
  b.cub(g,0,3.775,.586,.187,.18,.427,0xf6f6f2,M.metal)
  b.cub(g,0,3.76,.818,.144,.132,.046,0x17212a,M.panel)
  site.pole(...g(),.097,'light',4.086)
  for(const x of [-49.7,-33.533,-7.815,16.135,34.137,51.012])dishLamp(ctx,court.sub(x,-55.224))
  for(const z of [-52.819,-30.6,-12.082,14.143,35.475])dishLamp(ctx,court.sub(56.795,z))
  dishLamp(ctx,court.sub(-74.311,-11.581))
}

function kiosk(ctx,g){
  const {site,b}=ctx,w=6.21,d=18.54
  b.cub(g,0,1.357,0,w,2.931,d,0xb9babc,M.standingSeam)
  b.cub(g,0,2.996,0,w+.18,.784,d+.119,0x375282,M.panel)
  b.cub(g,0,3.424,0,w+.235,.099,d+.171,0x536480,M.metal)
  b.cub(g,0,.053,0,w+.211,.236,d+.219,0xb6b8ba,M.concrete)
  site.block(...g(),w,d,g.a,'prop',3.448)
  for(let s of [-1,1]){
    const end=g.sub(0,s*d/2,s===1?0:Math.PI)
    b.cub(end,0,2.998,.078,5.396,.573,.077,0xeeeeec,M.panel)
    b.label(end,0,2.996,.121,4.548,.399,'珍惜粮食  杜绝浪费',0x294576,{size:32,space:.12})
    for(let x of [-1,1])b.cub(end,x*3.057,1.411,.027,.147,2.56,.154,0xecece9,M.panel)
    for(let i=0;i<=5;i++)b.cub(end,0,.152+i*.49,.017,w,.019,.052,0xb1b5ba,M.metal)
  }
  const right=g.sub(w/2,0,Math.PI/2)
  b.cub(right,0,1.356,.034,d,2.652,.239,0x858a8e,M.standingSeam)
  b.cub(right,0,2.635,.129,d+.164,.127,.247,0xe1e3de,M.metal)
  b.label(right,4.082,3.001,.146,9.761,.435,'共创文明校园  共享美好生活',0xf8f5e7,{size:27,space:.214})
  b.cub(right,-5.348,3.006,.094,7.697,.553,.132,0xeee9df,M.panel)
  b.label(right,-5.378,3.01,.171,5.022,.403,'南京邮电大学',0x294372,{size:28,space:.194})
  for(let k=0;k<=8;k++){
    const x=(k-4)*2.299
    b.cub(right,x,1.357,.194,.109,2.614,.141,0xe0e2e2,M.metal)
    if(k===8)break
    const f=right.sub(x+1.15,0)
    if(k===7||k===3){
      b.cub(f,0,1.27,.182,1.173,2.257,.116,frost,M.panel)
      b.cub(f,.417,1.228,.284,.096,.162,.093,metal,M.metal)
      b.cub(f,.356,1.267,.33,.164,.034,.028,silver,M.metal)
    }else{
      b.cub(f,0,1.281,.185,1.648,2.034,.145,frost,M.metal)
      curtain(b,f,0,.398,.275,1.452,1.789,2,[1.341],0x62717b,0xc3c6c7,.046)
      b.cub(f,0,.292,.414,1.743,.152,.636,0xacacac,M.metal)
      b.cub(f,0,2.336,.313,1.689,.091,.356,0xdfe1e2,M.metal)
    }
  }
  const box=g.sub(4.62,d/2+2.767)
  b.cub(box,0,.783,0,1.475,1.705,.61,0xb2b4ad,M.metal)
  b.cub(box,0,.878,.319,1.421,1.398,.126,0xcbc9c1,M.metal)
  b.cub(box,0,1.651,0,1.617,.082,.735,metal,M.metal)
  for(let u of [-.288,.292])for(let j=0;j<9;j++)b.cub(box,u,.468+.051*j,.384,.401,.021,.036,metal,M.metal)
  site.block(...box(),1.532,.696,box.a,'prop',1.71)
}

function courtyardParking(ctx){
  const {site,b}=ctx,R=site.southRide
  R.canteenCars=[]
  kiosk(ctx,court.sub(-40.563,-91.534))
  const g=court.sub(-30.064,-115.53)
  site.plaza(...g(),6.179,92.292,g.a,'parking')
  for(let i=0;i<29;i++){
    const u=-71.151-i*3.069
    const f=court.sub(-30.065,u,i%3===0?-Math.PI*.5:Math.PI*.5)
    if(![3,11,14,17,20,22,23,24].includes(i)){
      const id=[0,5,2,3,4,6,0,1,5,6,0,7][i%12]
      const body=parkedCar(ctx,f,-.058,id)
      R.canteenCars.push({car:f,body})
    }
    if(i===22||i===23)continue
    const p=f(1.522,0)
    b.floor(p[0],-.052,p[1],.075,5.368,0xf9f6e8,f.a,M.stripe)
  }
  for(let k=0;k<3;k++){
    const f=court.sub(-20.343,-75.312-k*3.132,-Math.PI/2)
    const body=parkedCar(ctx,f,-.058,k===1?5:0)
    R.canteenCars.push({car:f,body})
  }
  for(let i=0;i<3;i++){
    const g=court.sub([-13.73,21.416,52.981][i],-69.011)
    site.plaza(...g(),3.536,2.428,g.a,'parking')
  }
  for(let s of [-1,1]){
    const z=-62.762+s*5.172
    for(let i=0;i<11;i++){
      const f=court.sub(-31.791-4.38*i,z+.019*i*s)
      const body=cone(ctx,f,site.floor(...f()))
      R.cones.push({f,body})
    }
  }
  for(let p of [-18.321,-16.163,-13.927,-11.718]){
    const [x,z]=court(p,-56.894)
    b.post(x,z,-.113,.067,.251,0xa6a4a1,14,.208,M.granite)
    b.ball(x,.295,z,.285,.285,.285,0xb6b6af,15,8,M.granite)
    site.pole(x,z,.264,'prop',.581)
  }
  for(let j=0;j<6;j++){
    const f=court.sub(-22.381+j*.441,-62.762)
    const [x,z]=f()
    b.floor(x,.013,z,.131,5.14,0xf0ca75,f.a,M.stripe)
  }
  // Low painted pickets protecting the magnolia strip at the T junction.
  const garden=court.sub(-10.419,-70.714)
  for(let i=-13;i<=13;i++){
    const f=garden.sub(i*.285,0,i%2?.083:0)
    const h=i%5===0?.757:.63
    b.cub(f,0,h*.5-.06,0,.073,h,.066,0xf3f0e9,M.paint)
    b.post(...f(),h-.066,h+.015,.067,0xf3f0e9,4,.001,M.paint)
  }
  for(let y of [.099,.43])b.cub(garden,0,y,0,7.719,.051,.059,0xe9e8e2,M.paint)
  site.block(...garden(),7.76,.089,garden.a,'rail',.72)
}
