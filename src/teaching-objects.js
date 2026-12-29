import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {china,ink,pool,base,partition,skirting,blueDoor,grate} from './teaching-kit.js'
import {halls} from './teaching-plan.js'

const iron=0x43494f,silver=0x979da1

function furnishing(ctx,name,g,y,w,d,h,draw,range=46){
  place(ctx,'school:'+name,g,y,draw,range,1,1,1,false)
  ctx.site.block(...g(),w,d,g.a,'prop',y+h)
}
// 87293d1a, just behind the clock wall. The open side looks into the
// planted court and a single chair can be used from either side.
function clubChair(b,f){
  const dark=0x30343b
  for(const s of [-1,1]){
    b.rod([s*.248,.044,-.193],[s*.248,.437,.192],.019,alloy,7)
    b.rod([s*.248,.044,-.193],[s*.248,.044,.196],.019,alloy,7)
    b.rod([s*.248,.428,-.175],[s*.248,.69,-.194],.017,alloy,7)
  }
  b.rod([-.245,.044,.196],[.245,.044,.196],.019,alloy,7)
  b.post(0,0,.386,.461,.264,dark,18,.277,M.canvas)
  const arc=(i,r,v)=>point(f,Math.sin(i*.326)*r,v,-Math.cos(i*.326)*r)
  for(let i=-4;i<4;i++){
    const a=arc(i,.299,.837),z=arc(i+1,.299,.837)
    const p=arc(i,.277,.584),q=arc(i+1,.277,.584)
    b.quad(p,q,z,a,dark,M.canvas)
    b.quad(a,z,q,p,0x383b41,M.canvas)
    b.rod(a,z,.018,dark,5)
    b.rod(p,q,.018,alloy,5)
  }
}
export function discussion(ctx,h){
  const {site,b}=ctx,y=h.level
  for(let j=-1;j<=1;j++){
    const g=h.f.sub(-45.439,j*3.25)
    place(ctx,'school:cafe',g,y,(b)=>{
      b.post(0,0,.019,.059,.298,0x343537,12,.263,M.metal)
      b.post(0,0,.052,.726,.059,alloy,9,.052,M.metal)
      b.post(0,0,.687,.734,.537,0x464846,20,.541,M.metal)
      b.post(0,0,.732,.768,.543,0x353738,20,.543,M.panel)
    },47,1,1,1,false)
    site.pole(...g(),.542,'prop',y+.77)
    for(const [k,a] of [0,Math.PI,-Math.PI/2].entries()){
      const q=g.sub(0,0,a).sub(0,-.846)
      const chair=q.sub(0,0,.083*Math.sin(j*6+k))
      furnishing(ctx,'club-chair',chair,y,.578,.558,.848,clubChair)
      ctx.seats.push({x:q.x,z:q.z,a:chair.a,y:y-.015,inside:true,club:true,reading:j===-1&&k!==0})
    }
    if(j!==1){
      b.cub(g,.156,y+.782,.071,.282,.026,.239,china,M.panel,-.141)
      b.cub(g,.139,y+.799,.041,.142,.019,.014,0x192655,M.metal)
      b.post(...g(-.113,-.178),y+.772,y+.977,.038,0x627677,9,.037,M.metal)
      b.post(...g(-.113,-.178),y+.977,y+.998,.04,alloy,9,.039,M.metal)
    }
  }
}

export function washTools(ctx,g,y){
  const {b}=ctx
  partition(ctx,g.sub(0,-.104),2.86,.222,0,3.775,china,M.smallTile)
  b.cub(g,0,y-.024,.331,2.818,.056,.682,0x79766c,M.granite)
  grate(b,g.sub(0,.581),y+.021,2.797,.176)
  for(const u of [-.759,.24]){
    b.rod(point(g,u,y+.594,.014),point(g,u,y+.594,.229),.027,alloy,7)
    b.post(...g(u,.224),y+.49,y+.608,.024,alloy,8,.032,M.metal)
    b.post(...g(u,.105),y+.621,y+.688,.018,alloy,8,.016,M.metal)
    b.cub(g,u,y+.698,.111,.124,.022,.035,alloy,M.metal)
  }
  b.rod(point(g,-.345,y+.033,.467),point(g,-.276,y+1.53,.076),.024,0xb58d47,9)
  b.rod(point(g,-.345,y+.033,.467),point(g,-.329,y+.316,.393),.029,0xb64439,8)
  b.rod(point(g,-.276,y+1.474,.064),point(g,-.274,y+1.573,.068),.065,0x495048,8)
  for(let i=-6;i<=6;i++){
    const p=-.273+.017*i
    b.rod(point(g,p,y+1.511,.115),point(g,p+i*.013,y+1.097+.069*Math.sin(i*3.519),.139),.027,
      i%2?0x34363b:0x5e5e56,5,.013)
  }
  b.rod(point(g,.886,y+.068,.455),point(g,.93,y+1.38,.073),.017,0x909795,7)
  b.cub(g,.887,y+.062,.443,.386,.073,.136,0xb7c7bb,M.metal)
  b.cub(g,.891,y+.026,.485,.407,.04,.103,0x50635a,M.panel)
}

// A pale metal cabinet runs beside the dark stair landing. Individual
// locks and the perforations belong to one reusable section.
export function storage(ctx,g,y,n){
  for(let i=0;i<n;i++){
    const q=g.sub((i-(n-1)/2)*1.191,0)
    pool(ctx,q.sub(0,.232),1.342,.754,.235)
    furnishing(ctx,'locker'+(i%2),q,y,1.184,.483,1.897,(b,f)=>{
      b.cub(f,0,.948,0,1.179,1.886,.468,0x818879,M.metal)
      b.cub(f,0,.079,.239,1.179,.067,.022,0xb7bdb4,M.metal)
      for(const s of [-1,1]){
        b.cub(f,s*.569,.947,.257,.026,1.876,.029,0xf1efe2,M.metal)
        b.cub(f,s*.48,.032,.243,.104,.064,.053,0x424644,M.metal)
      }
      for(let j=0;j<23;j++){
        const x=.543*Math.sin(j*83.37+i*1.541),w=.048+.031*Math.sin(j*1.58)
        const t=.117+.086*Math.pow(Math.cos(j*5.68),5)
        b.face(f,x,t,.272+j*.00013,w,.043+.031*Math.sin(j*1.294),j%2?0x63473a:0x70594b,M.panel)
      }
      for(let j=-1;j<=1;j++)for(let k=0;k<5;k++){
        const p=f.sub(.388*j,.249),t=.291+k*.351
        const tint=[0xd2d4c6,0xbfc5b9,0xdfdfca,0xc8c9bf][(i*2+j+5+k*3)%4]
        b.cub(p,0,t,0,.378,.341,.028,tint,M.metal)
        for(const y of [-.087,.087])b.cub(p,.178,t+y,.022,.022,.061,.02,0x73766d,M.metal)
        b.cub(p,-.113,t+.107,.02,.098,.046,.016,0x588f7b,M.panel)
        b.cub(p,-.133,t-.005,.033,.026,.143,.041,0x43464a,M.metal)
        b.cub(p,-.133,t-.004,.055,.018,.024,.012,alloy,M.metal)
        for(const a of [-1,0,1])b.cub(p,.043,t-.079+.016*a,.017,.158,.009,.007,0x666f68,M.metal)
      }
    },46)
  }
}

// Stainless emergency eyewash at the garden edge, including the pull
// handle below the shower head. The eye cups face the passage.
export function eyeWash(ctx,q,y){
  furnishing(ctx,'rinse',q,y,.454,.433,2.48,(b,f)=>{
    const yellow=0xe1b026
    b.post(0,-.078,0,.093,.131,alloy,9,.129,M.metal)
    b.post(0,-.078,.088,2.452,.032,yellow,8,.031,M.metal)
    b.rod([0,2.427,-.079],[0,2.427,.511],.033,yellow,8)
    b.post(0,.51,2.259,2.43,.146,yellow,11,.041,M.metal)
    b.post(0,.085,.712,.847,.066,yellow,14,.224,M.metal)
    b.post(0,.085,.849,.873,.224,yellow,14,.226,M.metal)
    b.rod([0,.597,-.079],[0,.597,.086],.032,yellow,7)
    b.post(0,.086,.593,.717,.031,yellow,7,.031,M.metal)
    for(const s of [-1,1]){
      b.rod([0,.866,.087],[s*.124,.977,.097],.014,yellow,7)
      b.post(s*.124,.094,.944,.996,.034,yellow,7,.047,M.metal)
      b.rod([.135,1.713,.037],[.135+.094*s,1.54,.037],.01,yellow,6)
    }
    b.rod([.135,1.716,.037],[.135,2.416,.037],.008,alloy,6)
    b.cub(f,.135,1.54,.037,.197,.037,.026,yellow,M.metal)
  })
}

export function bin(ctx,g,y){
  furnishing(ctx,'waste',g,y,.394,.395,.545,(b,f)=>{
    b.post(0,0,0,.471,.154,0x365dac,12,.218)
    b.post(0,0,.424,.517,.22,0x232528,12,.233)
    b.post(0,0,.518,.524,.189,0x101619,12)
    for(let a=-1;a<=1;a++)b.ball(a*.077,.521,a*.04,.056,.035,.049,a?0x585c58:0xcac8bc,6,3)
  },35)
}
export function fireCase(ctx,g,y){
  place(ctx,'hydrant',g,y,(b,f)=>{
    b.cub(f,0,1.028,.051,.716,1.796,.107,0xb4b1a3,M.metal)
    b.face(f,0,1.022,.109,.64,1.683,0x812b21,M.schoolDoor)
    b.face(f,0,1.169,.115,.579,.82,0x632623,M.panel)
    for(let j=0;j<4;j++)b.rod([-.047,1.146,.117+j*.005],[-.047,1.146,.121+j*.005],.237-.036*j,j%2?0x903529:0xb4694c,18)
    b.rod([.174,1.077,.144],[.223,1.368,.144],.03,alloy,6,.054,M.metal)
    b.cub(f,.043,.507,.113,.472,.195,.011,0x73140e)
    b.label(f,0,1.679,.123,.635,.153,'消火栓',0xffffff,{size:27,bg:'#e8ca66',fg:'#271d14'})
    b.label(f,0,.677,.123,.635,.149,'灭 火 器',0xffffff,{size:24,bg:'#e8ca66',fg:'#271d14'})
    for(let j of [-1,1]){
      b.cub(f,.134*j,.38,.118,.131,.319,.018,0xbe473a)
      b.cub(f,.134*j,.421,.13,.103,.062,.01,0xdcbf86)
    }
    b.cub(f,-.277,1.17,.141,.033,.185,.036,alloy,M.metal)
  },58,1,1,1,false)
}
export function fireBox(ctx,g,y){
  furnishing(ctx,'firebox',g,y,.671,.217,.61,(b,f)=>{
    b.cub(f,0,.301,0,.662,.593,.209,0x9b3325,M.schoolDoor)
    b.cub(f,0,.585,0,.684,.056,.222,0xa6422d,M.metal)
    b.label(f,0,.373,.107,.467,.133,'灭火器箱',0xe9bd68,{size:24})
  })
}
export function fountain(ctx,g,y){
  furnishing(ctx,'tap',g,y,2.459,.609,1.131,(b,f)=>{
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
    b.post(.896,-.079,.199,.648,.054,0xd5d5cc,7)
    b.rod([.896,.207,-.079],[.896,.207,-.366],.052,0xdfdedb,8)
  })
}

// Standing stainless water boiler. Taps empty over a perforated tray,
// with the breaker and flex above it and a separate floor drain.
function dispenser(ctx,q,y,hall,rear,end){
  const {b,site}=ctx,silver=0xbabcb6
  const x=hall===3?.341:.313
  const led=hall===3&&rear?0x322831:0x293578
  b.cub(q,0,y+.439,-.015,x*2,.831,.557,silver,M.metal)
  b.cub(q,0,y+1.128,-.088,x*2,.564,.412,0xa8ada9,M.metal)
  b.cub(q,0,y+1.421,-.063,2*x+.023,.029,.481,0xd0d2cd,M.metal)
  b.cub(q,0,y+.832,.284,2*x+.026,.061,.351,alloy,M.metal)
  b.cub(q,0,y+.867,.298,2*x-.021,.013,.268,0x4c5251,M.metal)
  b.cub(q,0,y+1.238,.135,.287,.137,.043,led,M.panel)
  b.label(q,0,y+1.242,.162,.163,.082,'98°',hall===3&&rear?0xf99475:0xbcc7ff,{size:23})
  for(const s of [-1,1]){
    b.cub(q,s*(x-.061),y+.036,-.023,.068,.072,.455,iron,M.metal)
    b.rod(point(q,s*.171,y+1.085,.111),point(q,s*.171,y+1.085,.28),.022,alloy,8)
    b.post(...q(s*.171,.28),y+1.009,y+1.176,.021,alloy,9)
    b.cub(q,s*.171,y+1.178,.293,.073,.087,.044,s<0?0x992f29:0x334154,M.metal)
  }
  const box=q.sub(.046,-.339)
  b.cub(box,0,y+1.865,0,.339,.278,.103,0xbcbcae,M.panel)
  b.cub(box,0,y+1.859,.053,.311,.081,.011,0xd69a4d,M.panel)
  b.near(24,()=>{
    for(let j=-7;j<=7;j++)b.cub(q,j*.037,y+.876,.296,.021,.008,.258,0xaeb4b1,M.metal)
    for(const side of [-1,1]){
      b.cub(q,side*(x-.006),y+.444,.269,.012,.768,.014,0x757872,M.metal)
      b.cub(q,side*(x-.022),y+.853,.288,.013,.069,.351,0xd3d5d0,M.metal)
    }
    b.cub(q,0,y+.431,.268,x*2-.06,.676,.019,0xabb0ae,M.metal)
    b.cub(q,.16,y+.65,.282,.163,.027,.021,iron,M.metal)
    b.rod(point(box,0,y+1.744,.014),point(box,.018,y+1.558,.052),.009,iron,7)
    b.rod(point(box,.018,y+1.558,.052),point(q,.011,y+1.436,-.098),.009,iron,7)
    for(let i=0;i<6;i++)b.cub(box,.123-i*.048,y+1.942,.059,.027,.015,.023,i===1?0xb22d1d:0x656863,M.panel)
  })
  if(hall===3){
    b.cub(q,.079*end,y+.171,.692,.409,.343,.282,0x73726d,M.metal)
    b.cub(q,.079*end,y+.346,.692,.416,.026,.291,0xae4c33,M.panel)
  }
  if(hall===3||hall===4&&rear){
    const green=hall===4,p=q.sub((green?-.184:-.347)*end,green?.804:.672)
    b.post(...p(),y+.011,y+.307,.126,0x2e3537,12,.168,M.metal)
    b.post(...p(),y+.286,y+.337,.176,green?0x9ecd27:0x9b2c25,13,.179,M.panel)
    b.post(...p(),y+.337,y+.343,.148,green?0x374027:0x79261e,12)
  }
  if(hall===3&&!rear){
    b.rod(point(q,-.196,y+1.411,.07),point(q,-.393,y+1.609,-.043),.014,china,8)
    b.rod(point(q,-.393,y+1.609,-.043),point(q,-.605,y+1.553,-.268),.014,china,8)
  }
  site.block(...q(0,.246),.796,1.148,q.a,'prop',y+1.476)
}

// On the court edge, before the open lobby when walking east. In 3
// the opposite walk reaches the blue door, trough and cabinet in reverse.
export function waterBay(ctx,g,y,end,hall,rear){
  const wide=rear&&hall!==3
  const {b}=ctx
  const w=wide?5.673:6.015,d=1.452,face=g.sub(0,d)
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
  if(!wide)blueDoor(ctx,face.sub(end*(-w/2+.744),0),y,false,'',false,0x546572)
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
  }
  const note=g.sub(.483*end,.022)
  b.cub(note,0,y+1.498,0,.469,.216,.03,0xa58040,M.panel)
  b.label(note,0,y+1.499,.02,.408,.109,'节约用水',0x37332b,{size:23})
}
// A row of pressed brown seats on a continuous tubular sled base.
// Leave the open ends of the metal arms visible from the west glass.
function waitingRow(b,g){
  for(let s of [-1,1]){
    const p=(y,z)=>point(g,s*1.061,y,z)
    const path=[[.453,-.234],[.139,-.289],[.056,-.281],[.034,-.225],[.034,.193],
      [.041,.261],[.099,.289],[.557,.289],[.603,.248],[.611,-.188],[.581,-.243],[.429,-.281]]
    for(let i=1;i<path.length;i++)b.rod(p(...path[i-1]),p(...path[i]),.024,alloy,8,.024,M.metal)
    b.rod(p(.042,-.194),p(.042,.211),.03,iron,8,.03,M.metal)
    b.rod(p(.61,-.152),p(.61,.183),.027,0x785133,9,.027,M.wood)
  }
  for(const z of [-.165,.161])b.cub(g,0,.368,z,2.143,.074,.056,iron,M.metal)
  for(let j=-1;j<=1;j++){
    const q=g.sub(j*.691,0)
    const path=[[.443,.247],[.404,.096],[.408,-.136],[.427,-.196],[.498,-.232],[.762,-.29],[.878,-.346]]
    for(let k=0;k<path.length-1;k++){
      const [v,t]=path[k],[w,u]=path[k+1]
      const p=(x,y,z)=>point(q,x,y,z)
      const c=k%2?0x9f6434:0x935d33
      const a=p(-.334,v,t),d=p(.334,v,t),e=p(.334,w,u),f=p(-.334,w,u)
      b.quad(a,d,e,f,c,M.wood)
      b.quad(f,e,d,a,0x654433,M.wood)
      for(let s of [-1,1])b.rod(p(.334*s,v,t),p(.334*s,w,u),.012,0x624229,6,.012,M.wood)
    }
    b.cub(q,0,.874,-.342,.684,.021,.024,0xbb8552,M.wood)
    b.cub(q,0,.443,.247,.674,.026,.023,0x7b4e2d,M.wood)
  }
}
export function bench(ctx,g,y,wood=false){
  furnishing(ctx,'chairs'+wood,g,y,2.228,.604,.889,(b,f)=>{
    if(wood==='tube')return waitingRow(b,f)
    for(const s of [-1,1]){
      b.cub(f,s*.835,.21,.005,.071,.376,.069,silver,M.metal)
      b.cub(f,s*.835,.046,0,.116,.067,.584,iron,M.metal)
      b.cub(f,s*1.084,.505,0,.031,.286,.043,alloy,M.metal)
      b.cub(f,s*1.084,.635,0,.056,.047,.379,alloy,M.metal)
    }
    b.cub(f,0,.354,-.075,2.162,.079,.103,iron,M.metal)
    if(wood){
      for(let i=0;i<5;i++){
        b.cub(f,0,.423,i*.103-.185,2.161,.067,.09,0x976644,M.wood)
        if(i<4)b.cub(f,0,.528+i*.105,-.243,2.165,.087,.061,0xb08051,M.wood)
      }
      for(let s of [-1,1])b.cub(f,.826*s,.625,-.282,.043,.496,.057,iron,M.metal)
    }else for(let s of [-1,0,1]){
      b.cub(f,s*.716,.421,.019,.674,.056,.494,alloy,M.metal)
      b.cub(f,s*.716,.646,-.225,.676,.486,.038,alloy,M.metal)
      b.face(f,s*.716,.65,-.201,.601,.384,0x737d84,M.perforated)
    }
  },63)
  for(const i of [-1,0,1]){
    const [x,z]=g(i*.71,.079)
    ctx.seats.push({x,z,y:y-.024,a:g.a,inside:true})
  }
}
export function chalkboard(b,g,y,scale=1,debate=false){
  b.cub(g,0,y+1.517,.042,1.916*scale,.869,.083,0xb2b4ab,M.metal)
  b.face(g,0,y+1.517,.087,1.84*scale,.792,0x455953,M.panel)
  b.cub(g,0,y+1.112,.087,1.906*scale,.042,.103,alloy,M.metal)
  b.near(29,()=>{
    const v=debate?3:Math.abs(Math.floor(g.x*.56))%3
    const uv=b.atlas.draw('school:chalk'+v,248,104,(c,w,h)=>{
      c.fillStyle='#455b52';c.fillRect(0,0,w,h)
      c.lineWidth=4.2;c.lineCap='round';c.strokeStyle='rgba(216,224,211,.045)'
      for(let k=0;k<26;k++){
        c.beginPath()
        c.moveTo(4+7*k,38+Math.sin(k)*31)
        c.quadraticCurveTo(27+7*k,52,46+7*k,58+Math.cos(k)*31)
        c.stroke()
      }
      for(let i=0;i<66;i++){
        const x=119+114*Math.sin(i*23.821+v),y=61+39*Math.cos(i*1.437+v)
        c.strokeStyle=i%6?'#c8d1c226':'#dcd7c8a5';c.lineWidth=i%3?.83:1.37
        c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(i)*4,y+2*Math.cos(i*3));c.stroke()
      }
      if(v===1){
        c.save();c.translate(41,32);c.rotate(.269);c.fillStyle='#909b89'
        c.fillRect(-14,0,29,14);c.fillStyle='#c4c8b9';c.fillRect(-13,0,27,11)
        c.restore()
      }
      if(v===2){
        c.fillStyle='#ccd7c557';c.font='14px KaiTi';c.fillText('自习',59,52)
        c.strokeStyle='#e9ebe36f';c.beginPath();c.moveTo(54,55);c.lineTo(99,57);c.stroke()
      }
      if(debate){
        // The last board on the return to the flag hall, 33.9 s.
        c.save();c.translate(22,49);c.rotate(-.028)
        c.fillStyle='#e6eee2be';c.font='21px KaiTi'
        c.fillText('校辩论队面试',0,0)
        c.font='italic 16px KaiTi';c.fillText('12.6  2:00~4:00',7,23)
        c.restore()
      }
      c.fillStyle='#263771';c.fillRect(0,0,w,17)
      c.textAlign='center';c.fillStyle='#f0f2f4';c.font='bold 11px Microsoft YaHei'
      // Clear on the board after 2-115, at 25.66 s in 87293d1a.
      c.fillText('随手关灯一小步  节约电能一大步',w/2,13,w-13)
      for(let x of [9,51,231]){c.fillStyle=x===51?'#b9c8bc':'#ceb777';c.fillRect(x,22,3,3)}
    })
    b.face(g,0,y+1.517,.091,1.836*scale,.789,0xffffff,M.sign,1,1,uv)
    b.cub(g,.183,y+1.146,.1,.116,.038,.062,0xc59e6a,M.wood)
    for(let j=0;j<3;j++)b.cub(g,.427+j*.068,y+1.138,.115,.052,.013,.013,j?china:0xdbb086)
  })
}
export function noBikes(b,g,y){
  b.cub(g,0,y+1.611,.021,.72,.441,.039,0x35478f,M.panel)
  b.label(g,0,y+1.703,.044,.603,.104,'楼内禁止停放',0xfcfeff,{size:27,space:.13})
  b.label(g,0,y+1.527,.045,.606,.093,'电动车、自行车',0xf3f7ff,{size:26,space:.054})
}
export function classArrow(b,g,y,numbers,right){
  const w=.663
  b.cub(g,0,y+1.523,.022,w,.416,.043,0x4359a0,M.panel)
  b.label(g,0,y+1.599,.047,.429,.106,numbers,0xf1f4ff,{font:'Georgia, Microsoft YaHei, serif',size:25})
  const s=right?1:-1
  b.cub(g,-s*.046,y+1.455,.046,.46,.03,.008,0xe9eff9,M.panel)
  const p=(u,v)=>point(g,s*u,y+1.455+s*v,.051)
  b.tri(p(.152,-.059),p(.283,0),p(.152,.059),0xe9eff9,M.panel)
}

export function directory(b,g,y,msg,w=1.344){
  b.cub(g,0,y,.033,w,.41,.061,ink,M.metal)
  b.label(g,0,y+.056,.068,w*.927,.208,msg,0xf0f4ff,{size:31,space:.041})
  b.face(g,0,y-.086,.071,w-.139,.009,0x9fb2cf)
  b.label(g,0,y-.14,.07,w*.517,.057,'N J U P T    /    1 F',0xe0efff,{size:14})
}
export function caution(ctx,g,y){
  furnishing(ctx,'caution',g,y,.328,.412,.63,(b,f)=>{
    for(let s of [-1,1]){
      const q=f.sub(0,0,s<0?Math.PI:0)
      b.quad(point(q,-.186,0,.21),point(q,.186,0,.21),point(q,.132,.633,.016),point(q,-.132,.633,.016),0xf2ba26,M.panel)
      b.cub(q,0,.412,.107,.16,.193,.019,0xedbd4a)
      b.label(q,0,.411,.119,.137,.168,'!',0x2b2421,{size:32})
      b.label(q,0,.206,.162,.282,.084,'小心地滑',0x312b21,{size:18})
    }
    b.cub(f,0,.64,0,.297,.037,.082,0xe0a926)
  },38)
}

function vendingModel(b,f,type){
  b.cub(f,0,1,0,.974,1.968,.803,0x303846,M.metal)
  b.cub(f,0,1.094,.412,.932,1.718,.062,0xe2e5e5,M.metal)
  b.face(f,-.074,1.133,.448,.725,1.428,0xf3fbff,M.schoolLight)
  b.face(f,-.071,1.121,.453,.676,1.347,0x8fa5b7,M.schoolLight)
  b.cub(f,.375,1.122,.448,.137,.586,.064,0x2b3034,M.metal)
  b.face(f,.375,1.243,.482,.104,.194,0x50cad6,M.schoolLight)
  b.cub(f,.372,1.014,.492,.092,.053,.029,0x101415)
  b.cub(f,-.076,.16,.431,.642,.158,.054,0x151a1e)
  b.cub(f,-.076,.158,.456,.579,.073,.017,0x454a4b,M.metal)
  const colors=[0xee6545,0x5595cc,0x71b25a,0xe09a45,0xfce9ad,0xa995bf,0x455074,0xd24853]
  for(let i=0;i<6;i++){
    const y=.465+i*.218
    b.cub(f,-.077,y,.466,.662,.025,.061,0xe1e5eb,M.schoolLight)
    for(let j=0;j<7;j++){
      const x=(j-3)*.09-.074,c=colors[(type*3+i+(j>>1))%8]
      b.cub(f,x,y+.084,.474,.066,.137,.029,c,M.panel)
      b.cub(f,x,y+.079,.494,.064,.039,.009,i%2?0xfff6d7:0xcbdfed,M.schoolLight)
      b.cub(f,x,y+.166,.477,.035,.031,.026,c,M.metal)
    }
  }
  b.cub(f,-.078,1.875,.461,.694,.052,.027,0xf6fbff,M.schoolLight)
}
export function coolers(ctx,g,y,split){
  const size=split?.638:.677,b=ctx.b
  // Dark fascia above the refrigerators. Keep the six pools of light
  // separate so the vertical highlights remain visible on the stone.
  b.cub(g,0,y+2.628,-.455,4.167,1.294,.121,0x283344,M.metal)
  for(let j=-2;j<=2;j++)b.cub(g,j*1.022,y+2.617,-.368,.038,1.28,.079,0x404d5a,M.metal)
  b.cub(g,0,y+2.002,-.121,4.222,.059,.741,0x3d4758,M.metal)
  for(const s of [-1,1])b.cub(g,s*2.083,y+1.017,-.085,.05,2.011,.714,0x273445,M.metal)
  for(let j=0;j<6;j++){
    const q=g.sub((j-2.5)*1.017*size+(split?(j<3?-.102:.102):0),0)
    place(ctx,'school:drinks'+(j%2),q,y,(b,f)=>vendingModel(b,f,j%2),48,size,1,1,false)
    ctx.site.block(...q(),.978*size,.929,q.a,'prop',y+2.05)
    pool(ctx,q.sub(0,.62),.497,.217,.509,2)
  }
}
export function mirror(ctx,g,y){
  // Lettering is printed on the room side of the reflective glass.
  ctx.site.foyerMirror={frame:g.sub(0,.036),gap:y+1.115,height:1.719,width:2.17,h:halls[2]}
  ctx.b.near(29,()=>{
    const opts={font:'Microsoft YaHei, sans-serif',size:32,space:.048}
    ctx.b.label(g,-.383,y+1.757,.044,1.186,.167,'赠 南邮仙林校区',0xe6e6d6,opts)
    ctx.b.label(g,.579,y+.589,.044,.616,.114,'南京制镜厂',0xc5c5b0,opts)
    ctx.b.label(g,.592,y+.427,.044,.735,.089,'二〇〇三年十二月',0xc5c5b0,opts)
  })
  furnishing(ctx,'mirror',g,y,2.254,.628,2.054,(b,f)=>{
    for(const s of [-1,1]){
      b.cub(f,1.104*s,1.039,0,.057,2.003,.065,0xc3c8c5,M.metal)
      b.cub(f,1.104*s,.112,0,.064,.051,.613,silver,M.metal)
      for(const i of [-1,1]){
        b.cub(f,1.104*s,.053,.231*i,.051,.093,.082,iron,M.metal)
        b.rod([s*1.104,.118,.286*i],[s*1.104,.502,0],.026,silver,7)
      }
      b.cub(f,0,1.116+s*.887,0,2.201,.045,.079,silver,M.metal)
    }
    b.cub(f,0,1.115,0,2.18,1.734,.058,0x929a9e,M.metal)
  })
}
