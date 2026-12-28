import {frame,TAU} from './math.js'
import {M} from './mesh.js'
import {point,curtain,alloy,pinboard} from './route-facade.js'
import {decal} from './identity.js'
import {tent} from './entry-tent.js'
import {electricBike} from './electric-bike.js'
import {place} from './details.js'

const bright=0xd3d8d9,ironColor=0x626769,white=0xe7e6e1,pale=0xd7d9d6,steel=0x879498,ink=0x35414b,glass=0x60798a
const blue=0x296095,red=0xc42b35,sign=0xf8f5e9,amber=0xf0ba45

function notices(b,g){
  // Outdoor display on the north face of the western booth. A cool
  // backlit panel and closely spaced louvres sit under a metal drip hood.
  b.cub(g,0,3.81,.098,2.704,1.593,.186,0x919a9b,M.metal)
  b.cub(g,0,3.81,.203,2.607,1.495,.043,0x243143,M.metal)
  b.cub(g,0,4.65,.206,2.819,.104,.519,alloy,M.metal)
  b.cub(g,0,3.795,.236,2.511,1.39,.041,0x1e4394,M.screen)
  b.cub(g,0,4.24,.26,2.499,.383,.015,0x4278c0,M.panel)
  decal(b,g,-.921,3.75,.28,.503)
  b.label(g,.227,4.185,.275,1.763,.246,'南京邮电大学',sign,{size:37})
  b.label(g,.205,3.741,.268,1.59,.388,'平安校园',0xe0f1fc,{size:46,space:.23})
  b.label(g,.229,3.318,.266,1.914,.151,'文明出行　注意安全',0xc9ecff,{size:22})
  b.near(23,()=>{
    for(let k=-28;k<=28;k++)b.cub(g,0,3.797+k*.024,.29,2.498,.0026,.004,0x1b3151,M.matte)
  })
}
function dropArm(b,g){
  // Stacked yellow barriers held against the outside face after use.
  const c=0xe5b439
  for(let s of [-1,1]){
    b.cub(g,0,.457,s*.109,2.772,.067,.106,c,M.paint)
    for(let j=-2;j<=2;j++){
      b.cub(g,j*.516,.457,s*.109,.226,.072,.115,ink,M.metal)
      for(let d of [-1,1]){
        const a=point(g,j*.515-.23*d,.117,s*.093),p=point(g,j*.515+.233*d,.872,s*.093)
        b.rod(a,p,.026,c,5,.026,M.paint)
      }
      b.cub(g,j*.518,.872,s*.078,.312,.076,.212,0xeadfbf,M.metal)
      b.cub(g,j*.518,.878,s*.187,.204,.057,.017,ink,M.metal)
    }
    for(let x of [-1.274,0,1.274]){
      b.cub(g,x,.486,s*.106,.038,.776,.041,c,M.metal)
      b.cub(g,x,.073,s*.101,.253,.108,.134,ink,M.metal)
      b.post(...g(x,s*.159),.004,.099,.087,0x343c39,7,.068,M.matte)
    }
  }
  b.cub(g,0,.877,0,2.713,.063,.314,c,M.paint)
}
function lantern(b,g){
  b.post(0,0,.172,.518,.014,0x886043,8,.014,M.metal)
  b.ball(0,0,0,.249,.192,.239,0xcc1936,22,14,M.canvas)
  for(let j=0;j<10;j++){
    const a=TAU*j/10
    const p=t=>[Math.sin(a)*.25*Math.cos(t),.193*Math.sin(t),Math.cos(a)*.24*Math.cos(t)]
    for(let k=-4;k<4;k++)b.rod(p(k*.339),p((k+1)*.339),.0037,0xff8248,4,.0037,M.metal,false)
  }
  for(let y of [-.197,.172])b.post(0,0,y,y+.034,.131,amber,12,.119,M.gold)
  b.post(0,0,-.361,-.186,.034,red,8,.023,M.canvas)
  b.post(0,0,-.256,-.228,.044,amber,8,.047,M.gold)
}
function helpDesk(b,g){
  b.cub(g,0,1.306,0,1.283,2.716,1.48,pale,M.metal)
  b.cub(g,0,.1,0,1.416,.258,1.532,ink,M.slate)
  b.cub(g,0,2.65,0,1.646,.141,1.895,ink,M.metal)
  b.cub(g,0,2.751,0,1.687,.099,1.917,white,M.panel)
  for(let j=0;j<4;j++){
    const f=g.sub(0,0,Math.PI*j/2)
    const w=j%2?1.426:1.217,v=j%2?.654:.762
    curtain(b,f,0,.913,v,w,1.403,2,[1.015],0x42617a,steel,.049)
    b.cub(f,0,.876,v+.03,w+.151,.091,.199,alloy,M.metal)
    b.cub(f,0,2.441,v+.063,w+.036,.205,.122,blue,M.panel)
    if(!(j%2))b.label(f,0,2.44,v+.134,.891,.174,'校园安保',sign,{size:30})
  }
}
function room(ctx,s){
  const {b,site}=ctx,{z,fixtures}=site.southGate
  // The low inner corner turns the glass around to the gate. The taller
  // tiled spine behind it is hollow above the observation room.
  const g=frame(18.682*s,z)
  const window=frame(16.961*s,z)
  b.cub(g,.455*s,1.934,0,5.289,4.014,7.669,white,M.smallTile)
  b.cub(g,1.447*s,2.696,0,3.443,5.563,5.569,pale,M.smallTile)
  b.cub(g,2.944*s,2.731,0,.498,5.667,8.157,white,M.smallTile)
  b.cub(g,1.632*s,5.092,0,3.143,.918,8.185,white,M.smallTile)
  b.cub(g,1.632*s,5.571,0,3.227,.071,8.259,alloy,M.metal)
  b.cub(g,.652*s,5.111,0,1.042,.844,8.607,pale,M.smallTile)
  b.cub(g,.09*s,5.068,0,.141,.983,8.703,0x848889,M.metal)
  b.cub(g,2.106*s,.098,0,2.362,.356,8.275,0x9c9991,M.slate)
  b.cub(window,0,1.766,0,2.754,3.693,6.619,0x424e56,M.panel)
  b.cub(window,0,.483,0,2.821,1.115,6.703,0xc8cccb,M.panel)
  b.cub(window,0,3.769,0,3.388,.661,7.372,white,M.smallTile)
  b.cub(window,0,4.14,0,3.439,.089,7.482,0x969c9d,M.metal)
  b.cub(window,0,3.462,0,3.413,.081,7.451,0xaaada7,M.soffit)
  for(let d of [-1,1]){
    const f=g.sub(0,3.792*d,d<0?Math.PI:0),side=d*s,q=f.sub(1.497*side,.303)
    b.cub(q,0,2.743,-.186,3.228,5.621,.449,white,M.smallTile)
    b.cub(q,0,5.581,-.155,3.251,.056,.565,alloy,M.metal)
    b.cub(q,0,.104,.06,3.226,.322,.076,0x8d908e,M.slate)
    b.cub(q,1.317*side,2.346,.056,.117,4.217,.075,0x999c9c,M.metal)
    b.cub(q,1.437*side,2.342,.077,.056,4.204,.037,0x646d73,M.metal)
    const p=f.sub(-1.721*side,-.454)
    curtain(b,p,0,1.023,0,2.735,2.35,4,[.752,1.629],glass,0xc7c9ca,.061)
    b.cub(p,0,.986,.029,2.934,.13,.239,alloy,M.metal)
    b.cub(p,0,.19,.027,2.844,.144,.114,0x818784,M.metal)
    for(let j=-2;j<=2;j++)b.cub(p,j*.52,.621,.027,.014,.719,.029,steel,M.metal)
    b.cub(p,-side*2.097,3.819,-.239,1.664,.441,1.062,pale,M.smallTile)
    b.cub(p,-side*2.897,1.794,-.039,.228,3.756,.381,white,M.smallTile)
    b.cub(p,-side*2.89,.148,-.04,.244,.362,.397,0x767e80,M.slate)
    fixtures.push(site.block(...p(-side*2.897,-.04),.254,.397,p.a,'column',3.873))
    if(d>0){
      place(ctx,'south:lantern',p.sub(-1.967*side,-.117),3.111,lantern,101)
      b.cub(q,-.67*side,2.842,.097,.929,1.703,.116,0x828d95,M.metal)
      b.cub(q,-.67*side,2.836,.163,.866,1.641,.041,blue,M.panel)
      b.label(q,-.67*side,3.194,.191,.741,.561,'南门',sign,{size:43})
      b.label(q,-.67*side,2.791,.19,.749,.186,'SOUTH GATE',sign,{size:18,space:.025})
      b.label(q,-.67*side,2.383,.191,.682,.221,'校园服务',sign,{size:21})
      b.cub(q,-.672*side,4.272,.082,.763,.427,.103,ironColor,M.panel)
      for(let k=0;k<4;k++)b.cub(q,-.67*side,4.172+.074*k,.162,.772,.028,.094,alloy,M.metal)
      const arm=q.sub(.126*side,.689)
      place(ctx,'south:yellow-gates',arm,-.051,dropArm,84)
      fixtures.push(site.block(...arm(),2.782,.398,arm.a,'prop',.907))
    }else if(s<0)notices(b,q)
    else{
      b.cub(q,-.183,3.344,.088,1.238,.487,.126,0x32485a,M.panel)
      b.label(q,-.187,3.334,.161,1.131,.351,'值班室',sign,{size:30})
      b.cub(q,-.941,2.23,.182,.288,.63,.283,0x979d94,M.metal)
    }
  }
  const out=g.sub(s*3.194,0,s*Math.PI/2)
  for(let v of [-1,1]){
    b.cub(out,v*2.912,3.112,.063,.291,3.527,.119,0x3c444e,M.panel)
    for(let k=0;k<4;k++)b.cub(out,v*2.914,1.77+k*.727,.138,.298,.056,.042,steel,M.metal)
  }
  b.cub(out,0,2.611,.092,1.326,1.482,.175,alloy,M.metal)
  b.cub(out,0,2.611,.19,1.25,1.363,.076,blue,M.panel)
  b.label(out,0,2.632,.237,.764,1.124,'P',sign,{size:62})
  b.cub(out,2.058,1.394,.176,1.188,2.925,.281,0x666b6e,M.metal)
  b.face(out,2.06,1.631,.334,1.018,2.011,glass,M.glass,1,2)
  b.cub(out,1.661,1.149,.364,.041,.486,.112,alloy,M.metal)
  const inner=window.sub(-s*1.392,0,-s*Math.PI/2)
  curtain(b,inner,0,1.038,.018,6.621,2.372,9,[.764,1.622],glass,alloy,.051)
  b.cub(inner,0,1.003,.053,6.792,.111,.244,alloy,M.metal)
  for(let j=-4;j<=4;j++)b.cub(inner,j*.736,.57,.048,.033,.858,.091,0xb6b7b6,M.metal)
  b.cub(inner,s*2.021,1.589,.104,1.18,3.289,.205,steel,M.metal)
  b.face(inner,s*2.021,1.766,.223,1.042,2.641,glass,M.glass,1,3)
  b.cub(inner,s*1.61,1.309,.254,.034,.38,.088,bright,M.metal)
  site.block(...window(),2.848,6.878,0,'building',4.067)
  site.block(...g(1.446*s,0),3.572,8.264,0,'building',5.579)
  site.lights.push({x:window.x,z:z+3.699,y:3.113,r:9})
  const bike=frame(s*19.673,z-5.392,Math.PI+.031)
  for(let j=-1;j<=1;j++){
    const q=bike.sub(j*.867,j*.064,s*.215+.163*j)
    fixtures.push(electricBike(ctx,q,-.057,j===0?0:1,1))
  }
  if(s>0){
    const small=g.sub(2.267*s,6.248)
    place(ctx,'south:small-kiosk',small,-.052,helpDesk,145)
    fixtures.push(site.block(...small(),1.421,1.598,0,'prop',2.701))
    const board=g.sub(1.815*s,-6.894,Math.PI)
    pinboard(b,board,0,1.612,0,2.141,.894,5,1)
    for(let v of [-.939,.939])b.cub(board,v,1.009,0,.035,2.149,.054,steel,M.metal)
    fixtures.push(site.block(...board(),2.173,.105,board.a,'prop',2.135))
  }
}

export function checkpoints(ctx){
  for(let side of [-1,1]){
    room(ctx,side)
    tent(ctx,side)
  }
}
