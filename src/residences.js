import {M} from './mesh.js'
import {side,trim,blue,iron,kai} from './architecture.js'
import {place} from './details.js'
import {relief} from './identity.js'
import {northEnd} from './gui-front.js'
import {tiledEnd} from './tao-block.js'
import {acUnit} from './facade.js'

const graphite=0x44484e,stone=0xb3b1ab,muted=0x8b867d,steel=0x67767c
const P=(f,u,y,v)=>{const [x,z]=f(u,v);return [x,y,z]}

function grille(b,f){
  for(let i=0;i<13;i++)b.box(0,i*.18,.082,1.157,.081,.223,0xab895f,0,M.metal)
  for(const x of [-.537,.537])b.box(x,1.094,-.07,.078,2.429,.129,graphite,0,M.metal)
}
function stairGlass(b,f){
  b.face(f,0,0,.02,1.771,2.407,blue,M.glass,2,2)
  for(const x of [-.91,0,.91])b.box(x,0,.089,.059,2.576,.196,graphite,0,M.metal)
  for(const y of [-1.217,-.026,1.237])b.box(0,y,.094,1.86,.046,.109,steel,0,M.metal)
  b.box(0,-1.296,.143,2.03,.126,.326,0xcfcdc4,0,M.panel)
}
function grating(b){
  b.box(0,.953,0,1.51,1.93,.124,0x4d5e62,0,M.soffit)
  for(let j=-5;j<=5;j++)b.box(j*.139,.954,.077,.048,1.93,.14,0x9ca3a4,.4,M.metal)
  for(const x of [-.751,.751])b.box(x,.951,.104,.085,2.023,.182,0xd2d7cb)
}
function medallion(b,f,y,no){
  const out=P(f,0,y,.025),end=P(f,0,y,.168),cap=P(f,0,y,.207)
  b.rod(out,end,.741,steel,28,.716,M.metal)
  b.rod(end,cap,.683,0xfffdf6,28,.661,M.panel)
  b.label(f,0,y,.221,.87,.73,String(no),0x224e79,{size:62,bold:700,space:.01})
}
function stairCap(b,f){
  b.box(0,0,0,4.869,.292,3.755,trim,0,M.slate)
  b.box(0,.178,0,4.977,.079,3.916,0x63686a,0,M.metal)
  b.box(0,-.193,0,4.728,.108,3.679,graphite)
}
function stairHead(b,f){
  b.cub(f,0,.461,.127,3.872,.738,.261,graphite,M.panel)
  b.face(f,0,.476,.282,3.708,.552,0x58686d,M.perforated,3.7,.55)
  for(let j=-2;j<=2;j++)b.cub(f,0,.476+j*.134,.335,3.785,.045,.214,0x9babad,M.metal)
  for(let s of [-1,0,1])b.cub(f,s*1.877,.471,.386,.073,.689,.129,steel,M.metal)
  b.cub(f,0,.115,.286,3.933,.127,.597,0xd6d7d0,M.panel)
}
function stairFin(b,f){
  b.cub(f,0,1.454,.127,.964,2.847,.255,0x434d55,M.slate)
  b.face(f,0,1.857,.264,.825,1.983,0x385a6d,M.glass,1,2)
  b.cub(f,0,1.919,.286,.823,.057,.091,0x8e9999,M.metal)
  b.cub(f,0,.413,.291,.888,.663,.116,0xb2543e,M.panel)
  for(let y of [.087,.788,2.819])b.cub(f,0,y,.314,1.024,.063,.253,graphite,M.metal)
  for(let s of [-1,1])b.cub(f,s*.511,1.454,.212,.102,2.859,.464,0xaaa9a3,M.slate)
}
// At the west end of each block the long staircase windows are set back
// behind small projecting tile returns, continuous fins and painted bars.
function stairRibbon(b,f){
  b.face(f,0,1.791,.037,7.364,1.963,0x4a5a67,M.curtain,8,1)
  for(let j=-4;j<=4;j++)b.box(j*.918,1.794,.107,.069,1.982,.151,0xb7c0c1,0,M.metal)
  for(let y of [.844,1.648,2.385,2.762])
    b.box(0,y,.158,7.428,.064,.122,0xdee0d9,0,M.metal)
  for(let y of [.729,2.953]){
    b.box(0,y,.208,7.832,.159,.543,0xe6e4dd,0,M.concrete)
    b.box(0,y-.081,.391,7.812,.046,.097,0x7c8181)
  }
  for(let x of [-3.776,3.776])b.box(x,1.806,.121,.211,2.397,.397,0xe7e7e1,0,M.mosaic)
}
function stairGuard(b){
  for(let i=-23;i<=23;i++)b.box(i*.156,1.795,.267,.021,1.913,.028,0xb8c0bf,0,M.metal)
  for(let h of [1.11,1.504,2.56])b.box(0,h,.292,7.434,.031,.04,0xd7d9d7,0,M.metal)
}
function hopper(b,f){
  const p=(u,y,z)=>P(f,u,y,z)
  const corners=[p(-.553,-.911,.297),p(.553,-.911,.297),p(.553,0,0),p(-.553,0,0)]
  b.quad(...corners,0x778b93,M.curtain)
  for(let j=0;j<4;j++)b.rod(corners[j],corners[(j+1)%4],.026,0xc1c7c4,5,.026,M.metal)
  for(let s of [-1,1])b.rod(p(.537*s,-.816,.269),p(.537*s,-.569,0),.013,0x52666c,5)
}

function westEnd(ctx,g,no,name,top,floors){
  const {b}=ctx
  b.cub(g,0,.409,.027,13.425,.899,.169,0x999b9a,M.granite)
  for(let s of [-1,1]){
    b.cub(g,s*5.286,top/2,.031,2.638,top,.214,0xd6d8d6,M.mosaic)
    b.post(...g(s*6.311,.227),-.06,top,.071,0xaaaead,8,.071,M.metal)
    for(let i=0;i<floors;i++){
      b.cub(g,5.328*s,3.226+3.34*i,.181,2.763,.079,.142,0xc4c7c5,M.concrete)
      b.cub(g,6.31*s,2.856+3.34*i,.219,.186,.051,.194,0x878d8d,M.metal)
    }
  }
  for(let i=0;i<floors;i++){
    const q=g.sub(-.261,.052),y=3.34*i
    place(ctx,'ju:ribbon',q,y,stairRibbon,243)
    if(i<2||name!=='菊苑')place(ctx,'ju:guard',q,y,stairGuard,68,1,1,1,false)
    else if((i+no)%3!==0)place(ctx,'ju:hopper',q.sub((i%2?1:-1)*1.446,.261),y+2.348,hopper,97)
    if(i!==(name==='菊苑'?1:floors-2))place(ctx,'ac',g.sub(4.726,.364),y+1.821,acUnit,137)
  }
  if(name==='菊苑'){
    const x=4.849,y=5.154
    b.rod(P(g,x,y,.151),P(g,x,y,.239),.437,0x83898a,36,.437,M.metal)
    b.rod(P(g,x,y,.239),P(g,x,y,.252),.396,0xe5e2d9,36,.396,M.panel)
    b.label(g,x,y,.263,.517,.591,String(no),0x52565e,{size:52})
    b.rod(P(g,-5.913,.322,.385),P(g,5.977,.322,.385),.068,0x873c46,12,.068,M.paint)
    b.rod(P(g,-5.913,.322,.385),P(g,-5.913,-.09,.385),.067,0x873c46,10)
    for(let j=0;j<floors;j++){
      const x=-5.108,h=j*3.34
      b.face(g,x,h+1.765,.179,1.972,1.816,0x667983,M.curtain)
      for(let i=-1;i<=1;i++)b.cub(g,x+i*.972,h+1.777,.197,.061,1.839,.162,0xc1c4c1,M.metal)
      for(let y of [.822,1.969,2.718])b.cub(g,x,h+y,.206,2.027,.061,.174,0xc6c8c2,M.metal)
    }
    return
  }
  const p=g.sub(4.839,.274),y=top-4.787
  b.cub(p,0,y,0,2.264,2.137,.22,0xc7c8c2,M.panel)
  b.cub(p,0,y,.124,2.173,2.021,.071,0x25557b,M.panel)
  buildingLabel(b,p,y+.202,.172,1.811,.989,no+' 号',{size:63,bold:600})
  b.label(p,0,y-.551,.172,1.303,.337,name,trim,{size:38,space:.31})
}
// Set the dorm rows with a common set of letters and digits. This keeps
// their full pixel height at the entrance and leaves atlas space for murals.
function buildingLabel(b,f,y,v,w,h,text,options){
  const cells=Array.from(text,c=>({c,advance:c===' '?.46:/[0-9]/.test(c)?.68:1.069}))
  const step=w/cells.reduce((s,q)=>s+q.advance,0)
  let x=-w*.5
  for(const {c,advance} of cells){
    const d=advance*step
    if(c!==' ')b.label(f,x+d*.5,y,v,d+step*.112,h,c,trim,options)
    x+=d
  }
}

export function stairwell(ctx,stair,d,w,f,no,name,accent,top,floors,k,modern,house){
  const {b,site}=ctx,mei=name==='梅苑',south=['梅苑','兰苑','竹苑','菊苑'].includes(name)
  const northern=(no>=39&&no<=49)
  const mat=modern?M.slate:(south||name==='桃苑'||name==='李苑'||northern)?M.mosaic:M.clad
  b.cub(stair,0,(top+1.12)/2,0,4.77,top+1.29,3.34,modern?0x949493:mei?0xbac2b9:accent,mat)
  site.block(stair.x,stair.z,4.77,3.34,stair.a,'building',top+1.22)
  place(ctx,'stair:cap',stair,top+1.226,stairCap,319)
  const front=stair.sub(0,1.678)
  place(ctx,'stair:vent',front,top-.028,stairHead,158)
  for(let s of [-1,1]){
    const q=front.sub(s*2.098,.135)
    b.cub(q,0,top*.5,.01,.121,top-.131,.228,modern?graphite:stone,M.metal)
    b.cub(q,0,.729,.021,.17,1.63,.242,0x666963,M.slate)
    for(let k=0;k<floors;k++)b.cub(q,0,2.413+k*3.34,.145,.16,.039,.116,steel,M.metal)
  }
  b.cub(front,-k*.395,top*.5,.038,1.998,top+.34,.158,modern?graphite:0x758785)
  for(let i=0;i<floors;i++){
    const y=i*3.34
    place(ctx,'landing-light',front.sub(-k*.395,.166),y+1.742,stairGlass,168)
    b.cub(front,0,y+3.135,.177,4.841,.249,.36,modern?graphite:trim,M.panel)
    if(modern){
      b.cub(front,-k*.395,y+.231,.188,1.96,.39,.125,0x9e4638)
      place(ctx,'copper-louvre',front.sub(k*1.424,.154),y+.611,grille,158)
    }else{
      b.cub(front,k*1.614,y+1.668,.153,.173,2.531,.226,0xdbd8ce,M.panel)
      b.cub(front,k*1.004,y+1.668,.153,.124,2.531,.226,0xdbd8ce,M.panel)
    }
  }
  for(const sign of [-1,1]){
    const end=side(f,w,d,sign)
    if(northern&&sign===(no<46?-1:1)){
      northEnd(ctx,end,no,name,top,floors)
      continue
    }
    if(name==='桃苑'||name==='李苑'||northern){
      tiledEnd(ctx,end,no,sign,top,floors)
      continue
    }
    if(sign<0&&south){westEnd(ctx,end,no,name,top,floors);continue}
    const ratio=sign*k
    const label=house?'青 '+no:no+' 号'
    if(modern){
      // The end walls are asymmetric. A slate stair tower projects in front
      // of a pale return wall with a strip of open bronze sun-breakers.
      const m=end.sub(ratio*d*.235,.194)
      b.cub(m,0,top*.5,.014,d*.445,top,.477,0xaaa8a6,M.slate)
      b.cub(m,0,top+1.454,.021,d*.474,.577,1.338,stone,M.slate)
      for(let s of [-1,1])b.cub(m,d*.218*s,top+.7,0,.455,1.518,.681,stone,M.slate)
      for(let i=0;i<floors;i++){
        const y=i*3.34
        b.cub(end,0,y+3.204,.237,d+.159,.314,.626,graphite,M.metal)
        b.cub(end,0,y+3.002,.171,d+.137,.119,.563,trim,M.panel)
        for(let j=0;j<3;j++){
          const x=-ratio*(1.51+j*1.724)
          b.cub(end,x,y+1.534,.139,1.355,2.764,.314,0xd1d0ca,M.slate)
          for(let a of [-1,1])b.cub(end,x+a*.586,y+1.501,.306,.101,2.786,.164,muted,M.panel)
        }
        place(ctx,'stair:inset',end.sub(-ratio*.678,.199),y+.051,stairFin,200)
        b.face(end,ratio*.675,y+1.581,.465,1.339,2.744,0x303d44,M.glass)
        place(ctx,'copper-louvre',end.sub(ratio*.675,.617),y+.39,grille,158)
      }
      medallion(b,end.sub(-ratio*3.73,.511),top-.918,no)
      for(let j=0;j<3;j++){
        const x=-ratio*(1.51+j*1.724)
        place(ctx,'dorm-grate',end.sub(x,.501),top-5.865,grating,144,.496,1.045,.795)
      }
      for(let i=1;i<floors;i++){
        const y=i*3.34+1.927
        b.cub(m,0,y,.253,d*.442,.087,.094,0x838587,M.metal)
        b.cub(m,0,y+.063,.239,d*.443,.037,.074,0xccc9bf,M.metal)
      }
      b.cub(m,0,top+.754,.276,d*.42,.731,.117,0x4c595e,M.perforated)
      for(let j=-2;j<=2;j++)b.cub(m,0,top+.739+j*.135,.398,d*.426,.051,.241,steel,M.metal)
    }else{
      const matCol=mei?0xb9c4bf:house?0xbdb09e:0xc3b297
      b.cub(end,.019,top*.5,.077,d*.3,top-.19,.183,matCol,mat)
      for(const s of [-1,1]){
        b.cub(end,s*d*.448,top*.5,.135,.42,top-.19,.305,accent,mat)
        b.cub(end,s*d*.172,top*.5,.147,.456,top-.09,.39,trim,M.panel)
        const pipe=end(s*d*.394,.231)
        b.post(...pipe,.147,top-.081,.082,0x999992,7,.082,M.metal)
      }
      for(let i=0;i<floors;i++){
        let y=i*3.34
        b.cub(end,0,y+3.228,.14,d+.39,.174,.356,i%2?trim:accent,M.panel)
        if(i!==floors-2)place(ctx,'landing-light',end.sub(0,.181),y+1.814,stairGlass,168,1.166,.827,1)
        for(let s of [-1,1]){
          let vent=end.sub(s*d*.296,.14)
          if(house||i%3===1){
            b.face(vent,0,y+1.822,.024,1.241,1.784,blue,M.window)
            b.cub(vent,0,y+.881,.093,1.39,.17,.322,0xdee3dc,M.panel)
          }else place(ctx,'dorm-grate',vent,y+.764,grating,134,.774,1,1)
        }
      }
      const y=top-4.851
      b.cub(end,0,y,.384,d*.331,2.281,.211,0xdee3db,M.metal)
      b.cub(end,0,y,.501,d*.318,2.124,.061,0x285776,M.panel)
      buildingLabel(b,end,y,.553,house?2.381:2.7,1.248,label,{size:63,bold:600})
      b.label(end,0,y-.727,.553,1.602,.305,name,0xe3e5cf,{size:38,space:.31})
      for(let s of [-1,1])for(let t of [-1,1])b.cub(end,s*d*.141,y+.876*t,.548,.073,.071,.041,0xcbc8be,M.metal)
    }
    if(!house){
      for(let i=0;i<2;i++){
        const p=end.sub(d*.295*(i?1:-1),.424)
        place(ctx,'ac',p,2.23,acUnit,108)
      }
    }
  }
}

// Exterior shelter, recessed soffit, drip tray, access control and door
// hardware. Base facing outwards, anchored to the existing stoop.
function residenceCanopy(b,f){
  const silver=0xc0c6c4
  for(let j=-16;j<=16;j++){
    const x=j*.186
    b.cub(f,x,2.646,2.633,.069,.097,2.031,0x586064,M.metal)
    b.cub(f,x,2.586,2.633,.064,.024,2.037,0xa7b0b1,M.metal)
  }
  b.cub(f,0,2.576,3.704,6.328,.129,.173,steel,M.metal)
  b.cub(f,0,2.627,3.807,6.417,.044,.091,silver,M.metal)
  for(let s of [-1,1]){
    const u=2.622*s
    b.cub(f,u,1.439,1.983,.086,2.271,.136,steel,M.metal)
    b.cub(f,u,1.456,2.041,.256,.412,.104,0x18303a,M.panel)
    b.cub(f,u,1.493,2.097,.174,.093,.021,0x78e1c7,M.light)
    for(let i=0;i<4;i++)b.cub(f,u,1.413-i*.031,2.099,.141,.012,.013,0xa7b8c4,M.metal)
    for(let j=0;j<2;j++){
      b.cub(f,u,2.234+.151*j,2.076,.219,.018,.057,silver,M.metal)
      b.cub(f,s*(2.107-.569*j),2.574,2.645,.439,.029,1.071,0x5a6468,M.metal)
      b.cub(f,s*(2.107-.569*j),2.556,2.645,.372,.013,.983,0xfff0ce,M.light)
    }
    b.cub(f,s*2.822,.52,2.101,.624,.616,.128,0x6e7679,M.granite)
    b.cub(f,s*2.822,.821,2.111,.632,.049,.138,silver,M.metal)
    b.cub(f,s*.38,2.101,1.477,.456,.107,.117,steel,M.metal)
    b.rod([s*.318,2.165,1.533],[s*.479,2.217,1.482],.019,graphite,6)
  }
  for(let k=0;k<5;k++)b.cub(f,0,.239,2.183+k*.063,5.101,.011,.024,0x646968,M.slate)
}
export function dormEntrance(ctx,front,top,name,no,modern){
  const {b,site}=ctx,mei=name==='梅苑'
  const text=name==='K组团'?'K'+(no-55)+' 号楼':name+' '+no+' 舍'
  place(ctx,'residence:entrance',front,0,residenceCanopy,67,1,1,1,false)
  if(mei){
    b.cub(front,0,3.291,3.874,6.492,1.232,.274,0xb1bfb9,M.mosaic)
    b.cub(front,0,3.266,4.033,1.884,1.119,.08,0xb69c60,M.metal)
    b.cub(front,0,3.266,4.084,1.808,1.05,.041,0xf1dda6,M.panel)
    b.label(front,0,3.318,4.112,1.211,.58,'梅 苑',0x8b3525,{size:72,font:kai})
    b.label(front,0,2.942,4.112,1.299,.187,'学生公寓'+no+'号楼',0x3d3528,{size:30})
    b.label(front,-.373,3.676,4.112,.695,.123,'南京邮电大学',0x413928,{size:24,font:kai})
    relief(b,front,-.793,3.676,4.112,.131)
    for(let s of [-1,1]){
      b.cub(front,s*2.162,2.684,3.967,2.219,.067,.227,0x798280,M.metal)
      for(let d of [-1,1])b.cub(front,s*.848,3.263+d*.474,4.117,.021,.021,.026,muted,M.metal)
    }
  }else{
    b.cub(front,0,3.199,3.88,5.817,.986,.204,modern?0x505757:0x315965,M.slate)
    b.cub(front,0,3.654,3.989,5.846,.044,.048,0xd7bb7c,M.metal)
    buildingLabel(b,front,3.235,4.009,3.08,.651,text,{size:51})
  }
  for(let s of [-1,1]){
    b.cub(front,s*2.899,1.443,1.714,.507,2.837,.749,modern?stone:0xc0b8af,M.slate)
    b.cub(front,s*2.899,2.14,2.118,.143,.458,.172,0x3e464a,M.metal)
    b.cub(front,s*2.899,2.146,2.222,.125,.318,.056,0xffedc7,M.light)
  }
  const q=front.sub(3.926,1.105)
  b.cub(q,0,2.06,.121,1.522,.095,.397,0x7c8a8c,M.metal)
  b.cub(q,0,2.011,.29,1.526,.054,.092,0x415156,M.metal)
  for(let s of [-1,1])b.cub(q,s*.581,1.038,.112,.065,1.969,.072,steel,M.metal)
  site.block(q.x,q.z,1.27,.397,q.a,'prop',2.061)
  b.cub(q,0,1.488,.137,1.245,.997,.14,0x40545a,M.metal)
  b.cub(q,0,1.492,.213,1.164,.905,.024,0xc1d2cc)
  b.label(q,0,1.83,.234,.793,.166,'宿舍公告栏',0x213b41,{size:25})
  for(let i=0;i<3;i++){
    b.cub(q,(i-1)*.352,1.413,.236,.305,.493,.013,i===1?0xf1c8ba:0xf5f2df)
    for(let k=0;k<6;k++)b.cub(q,(i-1)*.352,1.544-k*.054,.245,k===0?.15:.211,.008,.009,0x505461)
  }
  // The closed glass and canopy now match their visible projection from
  // the wall. A camera looking back from the door stays clear of the lintel.
  site.block(...front(0,.668),5.883,1.369,front.a,'wall',2.72)
  for(let s of [-1,1])site.block(...front(2.899*s,1.738),.531,.758,front.a,'column',2.775)
  site.block(...front(0,2.656),6.463,2.726,front.a,'canopy',3.747,2.581)
  site.platform(...front(0,1.71),6.37,1.61,front.a,.235)
}
