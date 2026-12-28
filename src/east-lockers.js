import {M} from './mesh.js'
import {middle,dist,rng} from './math.js'
import {place} from './details.js'
import {parkedCar} from './vehicles.js'
import {windblown} from './roadside.js'
import {deliveryTruck} from './delivery.js'
import {serviceTrike} from './shared-cycles.js'
import {E,lockerWall as wall} from './east-plan.js'
import {shelf} from './east-yard.js'
import {point,iron,blue,steel,canopy,carton,notice,brick,slab} from './east-props.js'
import {stripe} from './road-marks.js'

const span=1.759
// Four columns form a replaceable steel module. Use an atlas for the
// gaskets and number tags, actual pressed edge channels for the doors.
function locker(b,f){
  const uv=b.atlas.draw('east:lockers',196,359,(c,w,h)=>{
    const r=rng(6479)
    c.fillStyle='#4a5255';c.fillRect(0,0,w,h)
    c.font='700 6px Arial';c.textAlign='center'
    for(let i=0;i<4;i++)for(let j=0;j<7;j++){
      const x=i*49,y=j*51.3
      c.fillStyle='hsl(48,9%,'+r(80,95)+'%)';c.fillRect(x+.5,y+.7,48,50.1)
      c.fillStyle='#797e7d';c.fillRect(x+6,y+9,37,33)
      c.fillStyle=r()<.09?'#615848':'#1e272c';c.fillRect(x+7,y+10,35,31)
      c.fillStyle='#3c4447';c.fillRect(x+9,y+13,31,1)
      c.fillStyle='#101721';c.fillRect(x+42,y+22,4,6)
      c.fillStyle='#79364a';c.fillRect(x+14,y+1,20,7)
      c.fillStyle='#ffefe4';c.fillText((i+1)+'-'+(7-j),x+24,y+7)
    }
  })
  b.box(0,1.113,0,span,2.226,.733,0xaaaead,0,M.metal)
  b.box(0,.057,0,span,.113,.763,0x616669,0,M.metal)
  for(let s of [-1,1]){
    const g=f.sub(0,0,s>0?0:Math.PI)
    b.face(g,0,1.107,.372,span-.02,1.989,0xffffff,M.sign,1,1,uv)
    b.cub(g,0,2.171,.365,span,.147,.061,0x522432,M.metal)
    for(let j=0;j<8;j++)b.cub(g,0,.11+j*.285,.38,span,.009,.02,0xafb2b0,M.metal)
    for(let i=-2;i<=2;i++)b.cub(g,i*span/4,1.112,.376,.013,1.999,.014,0xc4c7c3,M.metal)
    b.cub(g,0,2.281,.143,span,.078,1.827,0x484d50,M.flutedMetal)
    b.cub(g,0,2.262,1.079,span,.134,.066,0x41484c,M.metal)
    b.cub(g,0,2.215,.764,span*.62,.018,.061,0xf9f6d5,M.light)
    b.rod(point(g,-.859,2,.399),point(g,-.859,2.261,.991),.019,0x7b7e7a,6)
  }
}
function hatches(ctx,f,count){
  const {b,site}=ctx
  for(let j=0;j<count;j++){
    const g=f.sub((j+.5)*span,0)
    place(ctx,'east:locker',g,-.055,locker,126)
    site.eastGate.lockers.push(g)
    site.eastGate.shade.push([g,-.057,2.715,1.856])
    for(let s of [-1,1]){
      const h=g.sub(0,0,s>0?0:Math.PI)
      b.label(h,0,2.112,.412,1.296,.122,'外卖取餐柜  '+String(j+1).padStart(2,'0'),0xf9eee5,{size:20})
      if((s<0||j%2)&&j!==2)continue
      const row=[2,5,3,1,4][j%5],x=.435*((j*3)%4-2)
      const flap=h.sub(x,.382,-.447-(j%4)*.244)
      const y=.202+.285*row
      b.cub(h,x+.218,y,.384,.412,.253,.016,0x181c20)
      b.cub(flap,.213,y,0,.424,.259,.025,0xc6c5be,M.metal)
      b.cub(flap,.213,y,.017,.327,.183,.019,0x263036,M.pane)
      b.cub(flap,.399,y,.03,.027,.058,.032,0x808786,M.metal)
    }
  }
  const g=f.sub(span*count*.5,0)
  site.block(...g(),count*span,.782,g.a,'prop',2.29)
}

function fence(ctx,p,q){
  const f=middle(p,q),l=dist(p,q),n=Math.ceil(l/3.73)
  for(let i=0;i<n;i++){
    const h=f.sub((i+.5-n/2)*l/n,0)
    place(ctx,'east:pickets',h,-.087,(b,g)=>{
      b.cub(g,0,.066,0,3.712,.3,.266,0x89857c,M.concrete)
      for(let y of [.212,1.927])b.cub(g,0,y,0,3.724,.061,.077,0x262b2b,M.metal)
      for(let j=0;j<22;j++)b.cub(g,(j-10.5)*.168,1.111,0,.039,1.988,.045,0x21282b,M.metal)
      b.cub(g,1.846,1.089,0,.256,2.368,.316,0xe8dab5,M.limestone)
      b.cub(g,1.846,2.274,0,.315,.118,.399,0xe9dcbc,M.granite)
    },131,l/n/3.717)
  }
  ctx.site.block(...f(),l,.268,f.a,'wall',2.287)
}
function warning(ctx,g,red){
  const {b,site}=ctx,y=site.floor(...g()),w=red?.916:.641,h=red?1.721:.938
  const uv=b.atlas.draw('east:board-'+red,137,211,(c,W,H)=>{
    const r=rng(491)
    c.fillStyle=red?'#bf2133':'#225e9c';c.fillRect(0,0,W,H)
    c.font='bold 22px Microsoft YaHei';c.textAlign='center';c.fillStyle=red?'#fff8ef':'#fae9a4'
    c.fillText(red?'多多买菜':'警方提示',68,26,117)
    c.fillStyle='#fffbee';c.font='bold 14px Microsoft YaHei';c.fillText(red?'校园自提点':'谨防电信网络诈骗',68,45,122)
    if(red){
      for(let j=0;j<4;j++)for(let i=0;i<3;i++){
        const x=9+40*i,y=56+33*j
        c.fillStyle='#fff8e5';c.fillRect(x,y,36,29)
        c.fillStyle=['#bf6724','#c99344','#80a84c','#aa555c'][(i+j)%4]
        c.beginPath();c.ellipse(x+17,y+12,r(7,14),8,0,0,6.3);c.fill()
        c.fillStyle='#8f7063';c.fillRect(x+5,y+23,25,2)
      }
    }else{
      for(let k=0;k<3;k++){
        c.fillStyle='#f4cd7d';c.fillRect(10,56+47*k,64,5)
        c.fillStyle='#d0e1f1'
        for(let j=0;j<4;j++)c.fillRect(11,66+k*47+j*7,r(71,115),2.8)
      }
    }
    c.fillStyle='#fff3cf';c.fillRect(31,196,74,4)
  })
  const mid=red?.934:1.016
  for(let s of [-1,1]){
    b.cub(g,(w*.5-.044)*s,y+mid*.88,0,.036,mid*1.768,.044,iron)
    b.cub(g,(w*.5-.044)*s,y+.029,0,.042,.046,.547,iron)
  }
  b.cub(g,0,y+mid,0,w,h,.054,red?0xb13237:blue,M.panel)
  b.face(g,0,y+mid,.036,w-.019,h-.02,0xffffff,M.sign,1,1,uv)
  site.block(...g(),w,.092,g.a,'prop',mid+h/2)
}
function pickupNotice(ctx){
  const {site,b}=ctx,g=wall.sub(2.588,3.694,Math.PI+.69),y=site.floor(...g())
  const uv=b.atlas.draw('east:pickup-notice',117,218,(c,W,H)=>{
    c.fillStyle='#deeef7';c.fillRect(0,0,W,H)
    for(let j=0;j<3;j++){
      c.fillStyle=['#4aa3d5','#a1cee7','#2063a3'][j]
      c.beginPath();c.moveTo(0,27-j*8);c.quadraticCurveTo(38,7-j*6,117,17-j*7)
      c.lineTo(117,0);c.lineTo(0,0);c.fill()
    }
    c.fillStyle='#204576';c.font='bold 14px Microsoft YaHei';c.fillText('警方提示',9,45)
    c.font='bold 10px Microsoft YaHei'
    ;['本区域为监控覆盖区','请核对取餐信息','自觉排队，有序取餐','妥善保管个人物品','遇到问题及时求助'].forEach((t,i)=>c.fillText(t,9,67+i*20,101))
    c.fillStyle='#4a96c3';c.fillRect(0,185,W,33)
    c.fillStyle='#26548c';c.fillRect(0,197,W,21)
    c.fillStyle='#ffffff';c.fillText('平 安 校 园',35,211,66)
  })
  b.cub(g,0,y+.834,0,.784,1.583,.052,0x2c5177,M.metal)
  b.face(g,0,y+.836,.034,.764,1.548,0xffffff,M.sign,1,1,uv)
  for(let s of [-1,1])b.cub(g,.316*s,y+.027,0,.085,.053,.446,iron)
  site.block(...g(),.79,.114,g.a,'prop',y+1.637)
  // Shrink-wrapped water packs at the base of the freestanding sign.
  for(const [u,v,a] of [[3.499,3.757,.103],[4.015,3.711,-.078]]){
    const f=wall.sub(u,v,a)
    place(ctx,'east:bottles',f,site.floor(...f()),b=>{
      b.box(0,.025,0,.398,.046,.555,0xc8bcb2)
      for(let i=-1;i<=1;i++)for(let j=-1.5;j<=1.5;j++){
        const x=i*.13,z=j*.134
        b.post(x,z,.042,.249,.062,0xb8cacd,9,.061,M.metal)
        b.post(x,z,.127,.196,.063,0xe9ebeb,9,.063,M.panel)
        b.post(x,z,.196,.211,.064,0xcd3942,9)
        b.post(x,z,.249,.296,.061,0xcfdbdf,9,.02,M.metal)
        b.post(x,z,.296,.323,.023,0xf1e9df,8)
      }
    },37)
    site.block(...f(),.41,.544,f.a,'prop',.34)
  }
}

function outsideBay(ctx){
  const {site,b}=ctx
  const g=wall.sub(7.96,-8.266)
  site.eastGate.bay=g
  site.eastGate.sedan=parkedCar(ctx,g.sub(2.477,.376,.22),-.047,5)
  const pad=site.plaza(...g(),20.59,13.951,g.a,'slab')
  pad.draw=b=>b.floor(g.x,-.047,g.z,20.59,13.951,0x777776,g.a,M.asphalt)
  // Clip each slash to the yellow box so none extend over the paving.
  const p=(x,z)=>g(x,z)
  for(let s of [-1,1]){
    stripe(b,p(s*8.453,-5.241),p(s*8.453,5.241),.174,0xe7bc52,-.035)
    stripe(b,p(-8.47,5.241*s),p(8.47,5.241*s),.172,0xe7bc52,-.035)
  }
  for(let i=-13.21;i<13.54;i+=1.794){
    const a=Math.max(i-5.241,-8.453),d=Math.min(i+5.241,8.453)
    stripe(b,p(a,a-i),p(d,d-i),.156,0xe7bc52,-.032)
  }
  for(let s of [-1,1]){
    const f=E.sub(52.948,14.81*s),r=site.plaza(...f(),30.921,12.614,E.a,'slab')
    r.draw=b=>b.floor(f.x,-.053,f.z,30.921,12.614,0xa19d95,E.a,M.roadSlab)
  }
}


function curbside(ctx){
  const {b,site}=ctx
  site.eastGate.redTruck=deliveryTruck(ctx,E.sub(27.407,4.213,Math.PI/2),.004,true)
  // The two awnings share a single apron. Join the existing brick
  // footway at v=8.25 without drawing a second skin over the pavement.
  const pad=E.sub(17.919,9.394)
  b.cub(pad,0,-.004,0,6.373,.184,2.288,0xb39984,M.herringbone)
  site.platform(...pad(),6.373,2.288,pad.a,.088)
  for(let i=0;i<2;i++){
    const g=E.sub(16.322+i*3.191,8.979)
    canopy(ctx,g,.088,1,1.02)
    if(!i)continue
    for(let k=0;k<2;k++){
      const f=g.sub(k-.5,.163)
      b.cub(f,0,.16,0,.951,.116,1.03,0x175197,M.panel)
      for(let n=-2;n<=2;n++)b.cub(f,0,.229,n*.197,.958,.047,.154,0x29669d)
      for(let j=0;j<3+k;j++){
        const c=j===1?0x93202b:0xb13332
        b.cub(f,0,.355+j*.201,0,.848,.178,.668,c,M.panel)
        b.cub(f,0,.439+j*.201,0,.886,.041,.691,0xda4b40)
        for(let s of [-1,1])b.cub(f,0,.38+j*.201,s*.337,.224,.036,.007,0x472126)
      }
      site.block(...f(),.947,1.062,g.a,'prop',1.066)
    }
  }
  const f=E.sub(23.89,12.01,Math.PI)
  slab(site,24.753,11.936,7.533,7.587)
  b.cub(f,0,2.313,.229,6.447,.122,3.557,0x254b8e,M.standingSeam)
  b.cub(f,0,2.224,2.018,6.447,.269,.049,0x2954a6,M.canvas)
  b.cub(f,0,1.025,-1.339,6.219,2.534,.113,0x666858,M.flutedMetal)
  for(let j=0;j<3;j++){
    const g=f.sub((j-1)*2.101,.077)
    shelf(ctx,g,-.047)
    b.cub(g,0,2.173,.619,1.088,.059,.106,0xfaeec6,M.light)
  }
  for(let s of [-1,1]){
    b.cub(f,3.159*s,1.071,1.951,.063,2.375,.053,steel,M.metal)
    site.pole(...f(3.159*s,1.951),.075,'prop',2.3)
  }
  b.near(59,()=>{
    for(let i=0;i<46;i++){
      const x=(i-22.5)*.15
      b.tri(point(f,x-.076,2.115,2.058),point(f,x,2.019+.034*Math.sin(i*1.922),2.093),
        point(f,x+.075,2.115,2.058),0xe3d9a8,M.canvas)
    }
  })
  site.block(...f(0,-1.344),6.219,.129,f.a,'prop',2.3)
  notice(b,f,.466,1.254,1.619,1.028,1.479,2)
  b.cub(f,.466,1.26,1.594,1.072,1.539,.034,0xe4d9bf,M.canvas)
  b.cub(f,.466,2.077,1.594,1.073,.139,.035,steel)
  site.block(...f(.466,1.594),1.076,.086,f.a,'prop',2.122)
  warning(ctx,E.sub(27.313,9.857,Math.PI-.19),true)
  for(let i=0;i<4;i++)carton(ctx,E.sub(26.396,10.589,.05*i),-.047+i*.361,.684,.36,.546,i)
  site.block(...E(26.396,10.589),.695,.595,E.a,'prop',1.406)
  serviceTrike(ctx,E.sub(22.784,9.096,Math.PI/2-.121),-.047,false,true)
}

export function pickupBay(ctx){
  const {site}=ctx
  curbside(ctx)
  outsideBay(ctx)
  const apron=wall.sub(8.33,1.237)
  brick(ctx,apron,17.88,5.865)
  brick(ctx,E.sub(30.38,9.593),4.327,3.519,-.051)
  hatches(ctx,wall,10)
  const end=wall.sub(18.031,2.139,Math.PI/2)
  hatches(ctx,end.sub(-span,0),2)
  warning(ctx,wall.sub(.427,.942,1.017),false)
  pickupNotice(ctx)
  fence(ctx,wall(3.1,4.192),wall(18.639,4.192))
  fence(ctx,wall(18.639,4.192),wall(18.639,-.096))
  fence(ctx,wall(18.639,-.096),E(30.394,24.865))
  const trees=site.eastGate.trees
  const r=rng(5924)
  for(let i of [5.078,10.393,15.948]){
    trees.push([...wall(i,3.408),1.168,'camphor'])
    ctx.b.cub(wall,i,-.075,3.436,2.842,.065,1.239,0x88725c,M.gravel)
    for(let j=0;j<43;j++){
      const g=wall.sub(i+r(-1.632,1.617),3.43+r(-.916,.586),r(-3.1,3.1))
      windblown(ctx,g,-.036,j,r(.654,1.268))
    }
  }
  for(let i of [1.641,7.918,14.519])trees.push([...wall(i,-2.566),1.119,'camphor'])
  for(let [x,z] of [[39.884,-12.974],[43.976,-11.869],[50.519,-11.961],[57.372,-12.336],[57.24,12.5],[49.23,17.59]]){
    trees.push([...E(x,z),1.228,'camphor'])
  }
  for(let [u,v] of [[33.81,9.43],[28.19,20.11],[41.85,-11.2]]){
    const [x,z]=E(u,v)
    site.lights.push({x,z,r:7.1,y:2.449})
  }
  // A short return behind the readers closes the gap to the service wing.
  fence(ctx,E(26.816,-13.75),E(35.683,-13.75))
  fence(ctx,E(35.683,-13.75),E(55.852,-19.844))
}
