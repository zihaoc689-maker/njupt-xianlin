import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {china,pool,base,partition,skirting} from './teaching-kit.js'
import {annex} from './teaching-plan.js'
import {fireCase,utilityDoor} from './teaching-objects.js'

const silver=0x979da1,iron=0x43494f

function fountain(ctx,g,y){
  place(ctx,'school:tap',g,y,(b,f)=>{
    // Flush stainless basin with a rolled rim and separate wall-fed taps.
    for(const x of [-1.093,1.093]){
      b.cub(f,x,.366,0,.087,.728,.476,0xd8d9ce,M.smallTile)
      b.cub(f,x,.357,-.127,.039,.629,.041,0xe5e4dd)
      b.cub(f,x,.061,0,.092,.126,.48,0x797e78,M.metal)
    }
    b.cub(f,0,.696,0,2.428,.137,.556,0x999d9c,M.metal)
    b.cub(f,0,.789,.028,2.334,.053,.476,0x646f73,M.metal)
    b.cub(f,0,.795,.291,2.466,.147,.043,0xcacfce,M.metal)
    b.cub(f,0,.856,.287,2.471,.026,.069,0xe3e7e6,M.metal)
    for(let s of [-1,1])b.cub(f,s*1.201,.809,0,.068,.121,.579,alloy,M.metal)
    b.cub(f,0,.907,-.243,2.439,.292,.094,0xa5acae,M.metal)
    b.cub(f,0,1.051,-.243,2.447,.021,.099,0xdadedc,M.metal)
    for(let x of [-.791,0,.791]){
      b.post(x,-.155,.804,1.038,.018,alloy,9,.018,M.metal)
      for(let j=0;j<7;j++){
        const a=i=>[x,1.036+.119*Math.sin(i*Math.PI/7),-.04-.113*Math.cos(i*Math.PI/7)]
        b.rod(a(j),a(j+1),.014,0xb7c1c7,6,.014,M.metal)
      }
      b.post(x,.073,.998,1.039,.023,0xd1d4d5,7,.019,M.metal)
      b.rod([x,1.011,-.16],[x+.088,1.014,-.127],.012,0x797c80,6)
      b.post(x,.043,.817,.824,.044,0x343c3b,9)
    }
    b.post(.896,-.079,.199,.648,.047,0xd5d5cc,8)
    b.rod([.896,.207,-.079],[.896,.207,-.366],.047,0xdfdedb,8)
    for(const v of [.226,.581])b.post(.896,-.079,v,v+.044,.052,0xd2d0ca,8)
    b.cub(f,0,.655,.267,2.404,.044,.069,0x737979,M.metal)
    for(const d of [-.137,.16])b.cub(f,0,.819,d,2.317,.005,.016,0x939897,M.metal)
  },46,1,1,1,false)
  ctx.site.block(...g(),2.459,.609,g.a,'prop',y+1.16)
}

// A red tray and a loose bucket can be seen from the other end of
// the aisle in 3. Only the eastern boiler in 4 has the three cups.
function beaker(b,g,y,h,r,shade,lid,handle=false){
  const foot=y+1.434
  b.post(...g(),foot,foot+h,r,shade,10,r+.003,M.metal)
  b.post(...g(),foot+h-.024,foot+h+.008,r+.005,lid,10,r+.005,M.panel)
  if(handle){
    b.post(...g(),foot+h+.008,foot+h+.01,r-.006,iron,10)
    for(let k=0;k<5;k++){
      const v=i=>point(g,r+.043*Math.sin(i*Math.PI/5),foot+h/2+.044*Math.cos(i*Math.PI/5),0)
      b.rod(v(k),v(k+1),.009,shade,5)
    }
  }
}

function pail(b,g,y,green){
  const band=green?0x98bf2e:0xb95533
  b.post(...g(),y+.009,y+.277,.114,0x363635,13,.156,M.metal)
  b.post(...g(),y+.265,y+.298,.154,band,13,.168,M.panel)
  b.post(...g(),y+.298,y+.301,.145,green?0x505c22:0x4d2d21,13)
  b.ball(g.x,y+.302,g.z,.053,.009,.042,green?0x676342:0x633127,7,4)
}

// Standing boilers with an elevated pair of taps and a low drain pan.
function dispenser(ctx,q,y,hall,rear,end){
  const {b,site}=ctx,x=hall===3?.321:.293
  const eastFour=hall===4&&!rear,blue=hall===4&&rear
  const steel=0xa8ada8,trim=0xcccecb
  b.cub(q,0,y+.733,-.033,x*2,1.387,.508,steel,M.metal)
  b.cub(q,0,y+1.42,-.031,x*2+.027,.03,.524,trim,M.metal)
  b.cub(q,0,y+1.214,.227,.339,blue?.29:.123,.024,blue?0x303239:0x38567f,M.panel)
  b.cub(q,0,y+1.211,.241,.164,.089,.012,0x242637,M.panel)
  if(eastFour)b.label(q,0,y+1.211,.25,.11,.058,'100',0xf26558,{size:23,space:.13})
  else for(let j=-1;j<=1;j++)b.cub(q,j*.033,y+1.21,.25,.021,.023,.01,0x9796ed,M.panel)
  if(eastFour){
    b.cub(q,0,y+1.04,.231,.213,.133,.014,china,M.panel)
    b.tri(point(q,-.044,y+1.022,.244),point(q,.044,y+1.022,.244),point(q,0,y+1.098,.244),0xf0b527,M.panel)
    b.label(q,0,y+1.047,.248,.017,.04,'!',0x3a3027,{size:19})
  }
  const pan=hall===3||hall===2&&rear||eastFour?0x995044:blue?steel:0x423735
  b.cub(q,0,y+.199,.379,x*2,.291,.336,steel,M.metal)
  b.cub(q,0,y+.344,.381,x*2-.034,.02,.292,pan,M.metal)
  b.post(...q(0,.368),y+.354,y+.357,.044,0x3b3934,10)
  for(const s of [-1,1]){
    const at=q.sub(s*x*.536,.216)
    for(const v of [.439,-.157])b.cub(q,s*(x-.054),y+.039,v,.068,.078,.101,iron,M.metal)
    b.cub(q,s*x,y+.339,.38,.022,.05,.351,trim,M.metal)
    b.rod(point(at,0,y+.871,0),point(at,0,y+.871,.163),.021,alloy,8)
    b.post(...at(0,.149),y+.792,y+.909,.023,alloy,9)
    b.cub(at,0,y+.935,.144,.033,.089,.05,0x302c2a,M.metal)
  }
  b.near(24,()=>{
    for(const v of [.376,.578,1.396])b.cub(q,0,y+v,.225,x*2-.016,.008,.007,silver,M.metal)
    b.cub(q,.181,y+1.359,.233,.121,.041,.009,china,M.panel)
    b.cub(q,0,y+.571,.234,.104,.025,.008,trim,M.panel)
    if(eastFour){
      beaker(b,q.sub(-.196,-.021),y,.156,.053,china,china)
      beaker(b,q.sub(-.009,-.104),y,.192,.063,0xc3bd82,0x47624e)
      beaker(b,q.sub(.139,.112),y,.251,.049,0x767771,iron)
    }else if(hall===3&&!rear)beaker(b,q.sub(.106,.128),y,.131,.049,0x354564,0x43536e,true)
  })
  if(!eastFour){
    const box=q.sub(.104*end,-.347)
    b.cub(box,0,y+1.834,0,.339,.313,.103,0xbcbcae,M.panel)
    b.cub(box,0,y+1.827,.053,.31,.131,.011,0xc59b58,M.panel)
    b.near(24,()=>{
      b.rod(point(box,0,y+1.684,.014),point(box,.018,y+1.526,.052),.009,iron,7)
      b.rod(point(box,.018,y+1.526,.052),point(q,.011,y+1.396,-.127),.009,iron,7)
      for(let i=0;i<6;i++)b.cub(box,.123-i*.048,y+1.932,.059,.027,.015,.023,i===1?0xb22d1d:0x656863,M.panel)
    })
  }
  if(hall===3||hall===4){
    const bucket=q.sub(-end*(x+.114),.562)
    pail(b,bucket,y,hall===4)
    const feed=q.sub(-end*x,-.082)
    for(let j=0;j<7;j++){
      const at=i=>point(feed,-end*.256*i/7,y+1.337+.127*Math.sin(i*Math.PI/7),-.309*i/7)
      b.rod(at(j),at(j+1),.012,china,6)
    }
    b.cub(feed,-end*.256,y+1.337,-.3,.067,.075,.048,iron,M.metal)
  }
  site.block(...q(0,.127),x*2+.053,.897,q.a,'prop',y+1.476)
}

// On the court edge, before the open lobby when walking east. In 3
// the opposite walk reaches the blue door, trough and cabinet in reverse.
export function washPlan(h,rear){
  const mirrored=h.id===3,wide=rear&&!mirrored
  const end=mirrored===rear?-1:1
  const g=rear?h.f.sub(h.id===2?-145.766:-145.724,mirrored?-8.109:h.id===2?8.132:8.114,mirrored?Math.PI:0)
    :annex(h).sub(12.322*end,-5.191)
  return {g,end,wide,w:wide?5.673:6.015,d:1.452}
}

export function waterBay(ctx,h,rear){
  const {g,end,wide,w,d}=washPlan(h,rear)
  const {b}=ctx,hall=h.id,y=h.level,face=g.sub(0,d)
  partition(ctx,g.sub(0,-.098),w,.197,0,3.921,china,M.hallWall)
  b.cub(g,0,3.854,.664,w,.161,1.377,china,M.hallCeiling)
  b.near(34,()=>{
    for(let i=1;i<=10;i++)b.cub(g,0,y+i*.308,.004,w,.005,.009,0xc1c0b4,M.panel)
    for(let i=-4;i<=4;i++)b.cub(g,i*.616,y+1.621,.004,.004,3.241,.011,0xc4c4ba,M.panel)
  })
  const tile=(u,width)=>{
    const f=face.sub(end*u,-d/2)
    partition(ctx,f,width,d,0,3.898,china,M.hallWall)
    skirting(b,face.sub(end*u,.014),width,y,false)
  }
  const left=wide?-.331:0
  tile(w/2-.579,1.158)
  tile(-w/2+(wide?.133:.744),wide?.266:1.488)
  fireCase(ctx,face.sub((w/2-.561)*end,.011),y)
  if(!wide){
    const tone=hall===2?0x688da6:rear?0x353e3b:hall===4?0x30394e:0x323944
    utilityDoor(b,face.sub(end*(-w/2+.744),.016),y,tone,hall===2?-1:1,hall!==4)
  }
  b.cub(g,0,y-.008,.719,w,.023,1.563,0xe4dfc8,M.hallFloor)
  pool(ctx,g.sub(0,.717),w-.139,1.47,.604)
  b.cub(g,0,y+.003,1.463,w,.014,.179,base,M.hallFloor)
  const tap=g.sub(-end*(.172-left),.364)
  fountain(ctx,tap,y)
  for(let x of [-.791,0,.791])b.cub(tap,x,y+1.267,-.349,.171,.084,.037,0x355684,M.panel)
  const q=g.sub((wide?1.207:1.455)*end,.399)
  dispenser(ctx,q,y,hall,rear,end)
  if(hall===3&&rear||hall===4&&!rear){
    // Green pump bottle in the west court at Boya. In the east
    // court of 4 the pale cylinder with a black cap is much taller.
    const p=tap.sub(1.026,-.109),green=hall===3
    const color=green?0x3ba456:0xe0e4dd
    b.post(...p(),y+.82,y+.994,.069,color,10,.07,M.panel)
    b.post(...p(),y+.994,y+1.078,.07,color,10,green?.033:.071,M.panel)
    b.post(...p(),y+1.078,y+1.112,green?.026:.072,green?0xddddcb:0x262a31,9)
    if(green)b.cub(p,.023,y+1.122,.006,.098,.018,.023,china)
    else b.ball(...point(tap,1.048,y+.834,.118),.103,.025,.056,iron,7,4,M.canvas)
  }
  const note=g.sub(.207*end,.022)
  if(hall!==2||!rear){
    b.cub(note,0,y+1.792,0,.249,.171,.026,0xf1efe7,M.panel)
    for(let i=-1;i<=1;i++)b.face(note,0,y+1.79+i*.037,.014,.177-i*.019,.014,i?0x5f5d58:0x894439)
  }
  b.cub(note,0,y+1.498,0,.469,.216,.03,0xa58040,M.panel)
  b.label(note,0,y+1.499,.02,.408,.109,'节约用水',0x37332b,{size:23})
}
