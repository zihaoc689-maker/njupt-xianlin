import {halls,zone,boyaRecess,boyaPier,northRecess,westernPassage,boyaLanding,lectureDoors,gymThree,terracePortal,landingPanes} from './teaching-plan.js'
import {M} from './mesh.js'
import {point,alloy} from './route-facade.js'
import {finish,canopy,luminaire,partition,skirting,west,china,base,endDoors,hallCamera,blueDoor,springDoor,highWindow,glassBank,passageGlass,pool} from './teaching-kit.js'
import {bench,bin,fireBox,fireCase,caution,storage} from './teaching-objects.js'
import {waterBay} from './teaching-water.js'

const trim=0x343d4e,blue=0x2e4662
// West hall viewed back towards the north staircase. There is a dark
// screen *inside* the blue exhibition frame on the courtyard side.
export function westScreen(ctx,h,g){
  const {b}=ctx,y=h.level,display=g.sub(6.924,0,-west)
  partition(ctx,display.sub(0,-.197),7.916,.399,0,3.912,0xc1c4c1,M.smallTile)
  skirting(b,display,7.918,y,false)
  // The garden face to the north of the display is opaque and glossy
  // below the first beam. Only the upper floors look into the atrium.
  const back=display.sub(-6.714,-.196)
  partition(ctx,back,5.53,.395,y,3.923,0xd6d8d4,M.smallTile)
  skirting(b,back.sub(0,.201),5.519,y,false)
  const skin=back.sub(0,-.201,Math.PI)
  for(let i=-1;i<=1;i++){
    b.face(skin,i*1.836,y+1.604,.012,1.821,3.127,0xb1bcc0,M.panel)
    b.face(skin,i*1.836,y+1.735,.014,1.815,.067,0xc0c9cb,M.panel)
  }
  b.cub(display,0,y+1.641,.054,7.439,2.728,.116,trim,M.metal)
  const uv=b.atlas.draw('school:west-3',404,157,(c,w,h)=>{
    c.fillStyle='#294775';c.fillRect(0,0,w,h)
    c.lineWidth=1.3;c.strokeStyle='#8ea1b8';c.strokeRect(4,4,w-8,h-8)
    c.fillStyle='#c6d4e0';c.fillRect(12,12,w-24,h-24)
    c.font='bold 9px Microsoft YaHei';c.textAlign='center'
    c.fillText('南京邮电大学',202,10)
    for(let x of [17,301]){
      c.fillStyle='#466682';c.fillRect(x,19,85,31);c.fillRect(x,84,85,5)
      for(let j=0;j<5;j++){
        c.fillStyle='#698099';c.fillRect(x,56+5*j,j===4?51:83,1.8)
      }
      for(let j=0;j<2;j++){
        c.fillStyle='#7595ad';c.fillRect(x+j*43,92,41,31)
        c.fillStyle='#405669';c.fillRect(x+j*43,113,41,12)
        for(let k=0;k<7;k++){
          c.fillStyle=k%2?'#3d516b':'#bfcbd4'
          c.fillRect(x+j*43+k*5,101+(k%2)*3,4,12)
        }
      }
    }
    c.fillStyle='#2b4877';c.fillRect(17,132,w-34,8)
    for(let j=0;j<5;j++){
      c.fillStyle='#c8d1db';c.fillRect(183+j*9,133,6,6)
    }
  })
  b.face(display,0,y+1.641,.117,7.361,2.675,0xffffff,M.sign,1,1,uv)
  b.cub(display,0,y+1.689,.124,3.728,2.018,.108,0x939ba8,M.metal)
  b.cub(display,0,y+1.689,.168,3.534,1.884,.096,0xc3c5bc,M.metal)
  b.face(display,0,y+1.688,.221,3.389,1.774,0x11151c,M.glass)
  bench(ctx,g.sub(-4.512,-6.439,Math.PI),y,true)
  const box=g.sub(-7.282,-7.938,west)
  b.cub(box,0,y+1.297,.076,.316,.318,.096,0x8d9187,M.metal)
  b.face(box,0,y+1.302,.128,.242,.227,0xb3b7af,M.panel)
  // At 45.5 s two tiled piers are visible at once. The far one has
  // another pair of hatches; the folding sign is in the glass bay.
  const pier=g.sub(-7.194,boyaPier.z,west)
  partition(ctx,pier.sub(0,-.303),boyaPier.span,.611,.319,3.892,china,M.smallTile)
  skirting(b,pier,boyaPier.span-.002,y,false)
  for(const u of [-.354,.354]){
    b.cub(pier,u,y+1.129,.029,.354,.37,.063,0x636564,M.metal)
    b.cub(pier,u,y+1.129,.067,.297,.319,.027,0x999991,M.panel)
    b.cub(pier,u-.108,y+1.136,.086,.016,.046,.012,0x50534e,M.metal)
  }
  b.cub(g,0,3.756,boyaPier.z,14.972,.291,.464,0x235980,M.metal)
  caution(ctx,g.sub(-6.851,6.142,west-.136),y)
  windowSeats(ctx,g.sub(-5.531,10.338),y)
  // Reflected patches from the glass end. Keep this hall much darker
  // than the bright plaque corridor, even if the camera turns quickly.
  pool(ctx,g.sub(-3.933,1.219),4.747,9.276,.074)
  pool(ctx,g.sub(-5.85,10.517),2.719,2.679,.373)
  pool(ctx,g.sub(-6.27,6.286),1.99,2.631,.229)
}

// The side view at 48.5 s shows a narrow shared top, two white feet
// and two facing plinths. Each plinth carries two round seat pads.
function windowSeats(ctx,g,y){
  const {b,site}=ctx
  b.cub(g,0,y+.733,0,1.402,.049,.626,0xeae8df,M.panel)
  b.cub(g,0,y+.698,0,1.309,.036,.519,0x9b9d99,M.metal)
  site.block(...g(),1.402,.626,g.a,'prop',y+.758)
  for(const s of [-1,1]){
    const leg=g.sub(s*.527,0)
    b.cub(leg,0,y+.028,0,.229,.052,.557,china,M.metal)
    b.cub(leg,0,y+.358,0,.064,.659,.121,china,M.metal)
    b.cub(leg,0,y+.655,0,.149,.071,.511,china,M.metal)
    const row=g.sub(0,s*.817,s>0?Math.PI:0)
    b.cub(row,0,y+.034,0,1.256,.063,.437,0x73726c,M.metal)
    b.cub(row,0,y+.213,0,1.373,.342,.543,0xece9df,M.panel)
    site.block(...row(),1.373,.543,row.a,'prop',y+.451)
    for(const u of [-.334,.334]){
      const [x,z]=row(u,.016)
      b.post(x,z,y+.38,y+.432,.229,0x2f3445,18,.233,M.canvas)
      b.post(x,z,y+.431,y+.45,.233,0x454a5a,18,.221,M.canvas)
      ctx.seats.push({x,z,a:row.a,y:y+.017,inside:true,club:true})
    }
  }
}
export function westStairs(ctx,g,y,s){
  const {b}=ctx
  const side=s>0?1:-1
  const door=g.sub(3.041*side,0)
  partition(ctx,door.sub(0,-2.117),1.451,4.242,y,3.915)
  blueDoor(ctx,door,y,false,'',false,0x24374d)
  if(s<0){
    const gallery=g.sub(3.145,0)
    partition(ctx,gallery.sub(0,-2.117),1.684,4.242,y,3.915)
    skirting(b,gallery,1.681,y)
    pool(ctx,g.sub(.483,.926),7.843,2.862,.234)
    return
  }
  // 49.8 s, before the plaque wall. There is a continuous white
  // return alongside the stair, with the double door in that wall.
  const wall=g.sub(-5.121,0)
  partition(ctx,wall.sub(0,-2.117),5.842,4.242,y,3.915)
  skirting(b,wall,5.842,y)
  blueDoor(ctx,g.sub(-4.071,.009),y,true,'3-118',false,0x264865,.858)
  const note=g.sub(-2.867,.013)
  b.cub(note,0,y+1.97,.011,.379,.368,.023,0xdfdbc6,M.panel)
  b.face(note,0,y+2.06,.026,.345,.041,0x3c506f,M.panel)
  for(let i=0;i<4;i++)b.face(note,0,y+1.999-i*.046,.026,.339-i*.026,.012,0x78726b,M.panel)
  const lens=g.sub(-3.627,1.209,-.713)
  hallCamera(b,lens)
  b.near(24,()=>{
    b.post(...lens(),3.769,3.889,.023,alloy,7)
    b.post(...lens(0,.156),3.294,3.317,.019,0xe17c9e,7,.024,M.schoolLight)
  })
  const reader=g.sub(-5.086,0)
  b.cub(reader,0,y+1.436,.039,.123,.284,.074,0x172027,M.metal)
  for(const s of [-1,1])b.face(reader,s*.039,y+1.55,.079,.024,.017,0xec7c9a,M.schoolLight)
  b.face(reader,0,y+1.321,.079,.035,.012,0xe5ebeb,M.schoolLight)
  b.cub(reader,-.156,y+1.456,.021,.083,.118,.044,0xc8bb90,M.panel)
  for(const s of [-1,1]){
    const reveal=g.sub(s*2.29,-boyaRecess/2,-s*west)
    partition(ctx,reveal,boyaRecess,.186,y,3.933)
    skirting(b,reveal.sub(0,.098),boyaRecess,y,false)
  }
  fireCase(ctx,g.sub(-2.17,-.832,west),y)
  b.rod(point(g,-2.201,y+2.386,-.812),point(g,-2.132,y+2.386,-.812),.143,0x465069,16)
  const flight=g.sub(0,-boyaRecess)
  canopy(ctx,flight.sub(0,-2.163),4.968,4.32,3.892,4.487)
  pool(ctx,g.sub(1.451,.319),10.302,3.279,.336)
  pool(ctx,g.sub(.086,-2.387),4.417,2.651,.191)
  // The first ceiling light is already visible above the reader at
  // 50 s, one bay before the regular lights in the south gallery.
  luminaire(ctx,g.sub(-5.283,1.529),3.89,.768)
  pool(ctx,g.sub(-5.84,1.197),5.316,2.238,.523)
  const board=g.sub(2.157,-.837,-west)
  b.cub(board,0,y+1.513,.03,1.561,2.283,.069,0x985954,M.wood)
  b.cub(board,0,y+1.521,.081,1.482,2.18,.048,0xcec7b7,M.panel)
  for(let k=0;k<4;k++){
    const u=(k-1.5)*.353
    b.cub(board,u,y+1.513,.116,.316,1.827,.018,0xe8e5d8,M.panel)
    b.cub(board,u,y+1.973,.129,.249,.391,.013,k%2?0x6a808a:0x9f8264,M.panel)
    for(let j=0;j<8;j++)b.face(board,u,y+1.586-j*.094,.13,.213,.017,0x958575,M.panel)
  }
  for(let i=0;i<4;i++){
    b.cub(flight,1.071,y+.343+i*.352,-2.477,1.898,.081,.422,0xbabbb4,M.metal)
    for(let n=0;n<6;n++)b.cub(flight,.217+.275*n,y+.461+i*.352,-2.492,.164,.172,.215,
      (i+n)%3?0x495461:0x8b5243,M.panel)
  }
  for(let p of [.145,1.985])b.cub(flight,p,y+.81,-2.511,.036,1.622,.457,alloy,M.metal)
  // The rack has a white header. The inscription is too blurred to read.
  b.cub(flight,1.071,y+1.763,-2.322,1.893,.371,.041,0xe5e2d6,M.panel)
  b.near(27,()=>{
    for(let j=0;j<5;j++)b.face(flight,.498+j*.278,y+1.787,-2.298,.151,.103,0x825856,M.panel)
  })
}

// The return through the west garden begins with a wash station, not a
// run of transom windows. A few utility doors punctuate the long wall.
// At 31.7 s in 56e1a3ac the double doors on the right stand just
// beyond a dark return, with two red call points on its side wall.
export function northLanding(ctx,h,end){
  const {b}=ctx,y=h.level
  const room=h.f.sub(northRecess+2.455,-15.741)
  finish(ctx,h,room,4.91,6.432,'教三 · 西梯厅','rear3',.071)
  canopy(ctx,room,4.91,6.432,3.829,4.456)
  const at=u=>room.sub(u,0,-Math.sign(u)*west)
  for(let sign of [-1,1]){
    const side=at(2.286*sign)
    partition(ctx,side.sub(0,-.083),6.472,.17,y)
    skirting(b,side,6.415,y)
  }
  const alarm=at(-2.286)
  b.post(...room(),3.785,3.824,.176,0x7c7d77,12,.168,M.metal)
  b.cub(alarm,-2.453,y+1.357,.036,.132,.121,.074,0xa2352c,M.panel)
  b.rod(point(alarm,-2.487,y+2.62,.034),point(alarm,-2.487,y+2.62,.117),.089,0x9c372a,11)
  b.cub(alarm,2.239,y+1.813,.041,.459,.554,.097,0x94948c,M.metal)
  b.face(alarm,2.239,y+1.813,.091,.341,.449,0x5e6863,M.metal)
  const back=room.sub(0,-3.076)
  partition(ctx,back.sub(1.186,-.071),2.573,.169,y)
  skirting(b,back.sub(1.186,.023),2.557,y)
  const glass=back.sub(-1.229,0)
  glassBank(ctx,glass,2.26,y,3.824,0xb5c0c1,0,false)
  ;(ctx.site.landingGlass??=[]).push({h,frame:glass.sub(0,.024),gap:y+1.598,width:2.192,height:3.149})
  b.cub(glass,0,y+2.442,.068,2.309,.089,.112,trim,M.metal)
  b.cub(glass,0,y+1.583,.076,.062,3.242,.119,trim,M.metal)
  for(let sign of [-1,1]){
    b.cub(glass,1.189*sign,2.211,-1.53,.121,4.389,3.14,china,M.hallWall)
    b.cub(glass,1.131*sign,y+1.593,.043,.079,3.293,.19,trim,M.metal)
  }
  for(let i=0;i<4;i++)b.cub(glass,0,y+.185+i*.229,.146,2.263,.029,.029,alloy,M.metal)
  b.cub(glass,0,y+.992,.148,2.267,.061,.044,trim,M.metal)
  b.cub(glass,0,y-.021,-1.454,2.288,.064,2.891,0x696763,M.schoolCourt)
  b.cub(glass,0,3.995,-1.454,2.286,.369,2.898,china,M.hallCeiling)
  b.cub(glass,0,2.181,-2.82,2.287,4.363,.062,0x5b636b,M.metal)
  b.face(glass,.309,2.173,-2.784,1.469,2.538,0x414758,M.glassBrick)
  b.face(glass,-.779,2.173,-2.777,.561,2.541,0x667e9d,M.studyGlass)
  const door=end.sub(.398,.016)
  blueDoor(ctx,door,y,true,'',false)
  b.cub(door,0,y+2.46,.034,.469,.163,.062,0x9d8562,M.metal)
  const box=end.sub(-1.028,.163)
  fireBox(ctx,box,y)
  floorFrame(b,box,y)
}

export function northGarden(ctx,h,g){
  const {b}=ctx,y=h.level,pos=x=>g.sub(x-g.x,0)
  waterBay(ctx,h,true)
  bin(ctx,h.f.sub(-149.613,-9.832),y)
  fireBox(ctx,pos(-143.922).sub(0,.135),y)
  blueDoor(ctx,pos(-156.324),y,false,'',false,0x34383d)
  blueDoor(ctx,pos(-158.594),y,true,'',false,0x283140)
  b.cub(pos(-158.594),0,y+1.585,.118,.539,.246,.036,0xc9b87a,M.panel)
  for(let s of [-1,1]){
    const p=pos(-158.594)
    b.rod(point(p,0,y+1.204,.164),point(p,.249*s,y+.967,.165),.012,alloy,6)
    b.cub(p,s*.196,y+1.027,.174,.049,.074,.027,0xa78245,M.metal)
  }
  fireCase(ctx,pos(-168.541),y)
  blueDoor(ctx,pos(-174.549),y,true,'',false,0x384666)
  // 40.9–41.6 s in 56e1a3ac. The floor box precedes the pair of
  // solid doors. The camera bracket hangs just inside the dark hall.
  fireBox(ctx,pos(-178.012).sub(0,.144),y)
  const door=pos(-180.32)
  endDoors(ctx,door,y)
  hallCamera(b,door.sub(-1.474,.523,1.235))
}

// Two fire doors side by side at the exit from the western landing in 3.
// The transit opening uses both hinged leaves and solid collision against
// their actual open profiles. The adjacent stair is a first-floor sightline.
export function fireDoor(ctx,q,y,steel=0x63686b,reverseLeft=false){
  const {b,site}=ctx,w=1.096,leaves=[]
  for(let s of [-1,1]){
    b.cub(q,w*s,y+1.211,0,.084,2.429,.185,trim,M.metal)
    const dir=reverseLeft&&s<0?-1:1
    const leaf=q.sub(s*(w-.018),dir*.043,dir*s*1.633).sub(-s*.518,0)
    leaves.push(leaf)
    b.cub(leaf,0,y+1.191,0,1.046,2.377,.066,steel,M.schoolDoor)
    b.cub(leaf,-s*.427,y+1.063,.039,.076,.231,.024,alloy,M.metal)
    b.cub(leaf,-s*.426,y+1.036,0,.046,.068,.123,alloy,M.metal)
    for(let d of [-1,1])b.cub(leaf,-s*.356,y+1.049,d*.078,.163,.029,.043,0xc2b087,M.metal)
    for(let t of [.174,1.088,2.198])b.cub(leaf,s*.523,y+t,.034,.033,.124,.036,alloy,M.metal)
    b.rod(point(q,.808*s,y+2.405,dir*.069),point(leaf,.255*s,y+2.362,.043),.019,alloy,6)
    site.block(...leaf(),1.061,.106,leaf.a,'prop',y+2.372)
  }
  b.cub(q,0,y+2.419,0,2.282,.095,.202,trim,M.metal)
  b.cub(q,0,y+.005,0,2.199,.012,.174,base,M.hallFloor)
  b.cub(q,0,(y+2.462+3.855)/2,0,2.289,3.855-y-2.462,.158,china,M.hallWall)
  for(let k of [-1,1])b.cub(q,0,y+.009,k*.148,2.174,.014,.041,trim,M.metal)
  return leaves
}

export function exitLanding(ctx,h,east){
  const {b,site}=ctx,y=h.level
  const q=h.f.sub(east?-86.211:boyaLanding,11.12,east?west:-west)
  fireDoor(ctx,q,y,east?0x748e84:0x63686b,east)
  if(east)return
  // At 60.5 s the stairs are on the left when looking due south
  // through the glazed doors into the long, dark western arcade.
  const stair=q.sub(2.851,0),alcove=h.f.sub(westernPassage,15.15)
  finish(ctx,h,alcove,4.53,4.72,'教三 · 西梯厅','rear3',.578)
  canopy(ctx,alcove,4.53,4.72,3.777,4.52)
  luminaire(ctx,alcove.sub(0,-.413),3.771,.738)
  const side=alcove.sub(-2.169,-.13,west)
  partition(ctx,side.sub(0,-.076),4.987,.168,y)
  skirting(b,side,4.867,y)
  b.cub(side,-.176,y+2.23,.035,.394,.514,.088,0xcac5af,M.metal)
  b.cub(side,-.069,y+2.231,.089,.044,.063,.018,trim,M.metal)
  b.near(23,()=>{
    for(let i of [-1,0,1])for(let j of [-1,1])
      b.cub(side,-.226+.054*i,y+2.234+j*.063,.084,.021,.028,.019,0x575846,M.metal)
  })
  const rear=h.f.sub(westernPassage,17.51),opening=2.327
  const flank=(4.53-opening)/2
  for(const s of [-1,1]){
    const jamb=rear.sub(s*(opening+flank)/2,0)
    partition(ctx,jamb,flank,.182,y)
    skirting(b,jamb.sub(0,-.094,Math.PI),flank,y)
    skirting(b,jamb.sub(0,.094),flank,y,false)
  }
  const lintel=y+2.419
  b.cub(rear,0,(lintel+4.518)/2,0,opening,4.518-lintel,.178,china,M.hallWall)
  glassBank(ctx,rear,opening,y,lintel,0xb5c0c1,opening)
  b.cub(rear,0,y+.004,0,opening,.013,.167,base,M.hallFloor)
  const stop=stair.sub(2.832,0)
  partition(ctx,stop.sub(0,-.084),2.491,.177,y)
  skirting(b,stop,2.476,y)
  fireDoor(ctx,stair,y)
  partition(ctx,q.sub(1.425,-.119),.607,.241,y,3.856)
  partition(ctx,q.sub(-1.358,-.111),.456,.248,y,3.856)
  partition(ctx,stair.sub(0,-1.93),2.533,.156,y,3.89)
  b.cub(stair,0,y-.067,-.946,2.51,.134,1.899,0xbdb9a6,M.hallFloor)
  b.cub(stair,0,4.185,-.958,2.678,.801,1.912,china,M.hallCeiling)
  for(let s of [-1,1]){
    partition(ctx,stair.sub(1.23*s,-.959),.163,1.918,y,3.876)
    b.cub(stair,1.164*s,y+.081,-.937,.046,.157,1.864,base,M.metal)
  }
  for(let j=0;j<8;j++){
    const u=j*.285-1.003,t=(j+1)*.154
    b.cub(stair,u,y+t/2,-1.206,.286,t,1.287,0x737b7a,M.granite)
    b.cub(stair,u,y+t-.026,-.561,.298,.054,.053,0xb8b6ac,M.granite)
    if(j%2===0)b.post(...stair(u,-.641),y+t-.015,y+t+.823,.019,trim,6)
  }
  for(let i=0;i<3;i++){
    const a=y+.427+i*.266
    b.rod(point(stair,-1.119,a,-.641),point(stair,1.13,a+1.215,-.641),i===2?.039:.017,i===2?0x63462e:trim,7)
  }
  site.block(...stair(0,-1.188),2.379,1.372,stair.a,'wall',3.896)
  const alcoveEnd=h.f.sub(-136.894,7.881)
  partition(ctx,alcoveEnd.sub(0,-.076),4.569,.166,y)
  skirting(b,alcoveEnd,4.519,y)
  const turn=h.f.sub(-134.612,8.701,-west)
  partition(ctx,turn,1.707,.164,y)
  skirting(b,turn.sub(0,.086),1.698,y)
  const supply=h.f.sub(boyaLanding-.527,9.585)
  const water=supply.sub(0,.108)
  b.post(...water(),y,3.797,.071,0xe2e4dd,9,.069,M.metal)
  for(let t of [.079,.62,1.381,2.574])b.post(...water(),y+t,y+t+.052,.094,alloy,9,.093,M.metal)
  b.rod(point(water,0,y+.941,0),point(water,-.352,y+.941,0),.061,0xd4cdb0,8)
  b.rod(point(water,-.203,y+.941,.028),point(water,-.203,y+.941,.148),.092,0xaa3832,9)
  fireCase(ctx,supply.sub(-.891,0),y)
  b.near(34,()=>{
    const mount=q.sub(-.864,.194)
    b.cub(mount,0,y+2.711,0,.046,.183,.328,alloy,M.metal)
    const c=mount.sub(0,.144,.492)
    b.cub(c,0,y+2.593,0,.154,.145,.297,0xd9dad2,M.metal)
    b.cub(c,0,y+2.593,.153,.123,.116,.027,0x283038,M.metal)
    b.rod(point(c,0,y+2.593,.161),point(c,0,y+2.593,.19),.036,0x161e23,8)
  })
  const trimFace=h.f.sub(-145.184,9.553)
  partition(ctx,trimFace.sub(0,-.044),3.526,.114,y)
  skirting(b,trimFace,3.53,y)
  for(const u of [-1.173,.016])blueDoor(ctx,trimFace.sub(u,0),y,false,'',false,0x343e4b)
  fireCase(ctx,trimFace.sub(1.114,0),y)
}

// The return shot in all three films shows two separate doors, with
// three low windows in between. +v points into the landing. At the
// other end the jambs, sills and the slit of light mirror together.
export function landingWindows(ctx,h,g,east){
  const {b,site,clear}=ctx,y=h.level,s=east?1:-1
  const face=g.sub(-s*3.939,0,s*west),at=z=>face.sub(h.side*s*z,0)
  if(h.id===4&&!east){
    site.fourthWindow={frame:at(landingPanes[1]).sub(0,.002),gap:2.325,width:5.103,height:1.848,h}
  }
  const opening=2.326,lo=terracePortal-opening/2,hi=terracePortal+opening/2
  const end=9.258,band=at((hi+end)/2),w=end-hi
  partition(ctx,at(lo/2).sub(0,-.064),lo+.031,.162,0,4.547)
  skirting(b,at(lo/2),lo,y)
  const door=at(terracePortal)
  if(h.id===4&&!east)passageGlass(ctx,door,opening,y,3.823,0xb5c0c1,2.141,'Fourth inner terrace')
  else glassBank(ctx,door,opening,y,3.823,0xb5c0c1,2.141,true)
  b.cub(door,0,4.156,-.035,opening,.719,.172,china,M.hallWall)
  b.cub(door,0,y+.005,0,opening,.012,.205,base,M.granite)
  partition(ctx,band.sub(0,-.048),w,.153,0,y+.855)
  b.cub(band,0,3.927,-.033,w,1.224,.169,china,M.hallWall)
  skirting(b,band,w,y)
  // Keep the outside tiles in shade, independently of the light behind
  // the panes. Continue the courses up the reveals on either side.
  const tile=0x77796f
  b.cub(band,0,.684,-.136,w,1.387,.02,tile,M.smallTile)
  b.cub(band,0,3.928,-.136,w,1.224,.02,tile,M.smallTile)
  b.cub(at(lo/2),0,2.276,-.151,lo,4.562,.022,tile,M.smallTile)
  b.cub(door,0,4.156,-.135,opening,.719,.022,tile,M.smallTile)
  let edge=hi
  const jamb=next=>{
    const p=at((edge+next)/2)
    b.cub(p,0,2.352,-.049,next-edge+.006,2.001,.154,china,M.hallWall)
    b.cub(p,0,2.354,-.136,next-edge,1.929,.02,tile,M.smallTile)
  }
  for(const z of landingPanes){
    const q=at(z)
    jamb(z-.687)
    edge=z+.687
    const frame=h.id===4?0x445a82:trim
    for(const k of [-1,1]){
      b.cub(q,k*.664,2.33,-.034,.073,2.022,.205,frame,M.metal)
      b.cub(q,0,2.333+k*.959,-.044,1.367,.089,.191,frame,M.metal)
      b.cub(q,k*.611,2.134,.019,.023,1.137,.041,alloy,M.metal)
    }
    clear.face(q,0,2.331,-.033,1.276,1.882,0x87a1b7,M.clear)
    b.cub(q,0,2.764,-.022,1.319,.053,.091,frame,M.metal)
    if(h.id===4)b.cub(q,0,2.047,.017,.038,1.313,.056,frame,M.metal)
    b.cub(q,0,1.37,-.134,1.492,.095,.417,base,M.granite)
    b.cub(q,0,1.373,.094,1.446,.061,.159,china,M.granite)
    pool(ctx,q.sub(0,-1.147),1.084,2.507,h.id===4?.339:.114)
  }
  jamb(end)
  site.block(...band(),w,.231,face.a,'wall',3.931)
  const glow=h.id===2&&east?.264:h.id===4?.941:.639
  pool(ctx,band.sub(0,1.981),w+.436,2.96,glow)
  pool(ctx,door.sub(0,-.93),1.911,2.251,h.id===2&&east?.088:.248)
}

// The lower flight fits *between* the two through paths. A full depth
// stair here used to seal the doorway on the terrace side of the hall.
export function spineFlight(ctx,g,y){
  const {b,site}=ctx,depth=1.637
  for(let j=0;j<12;j++){
    const u=-2.079+j*.298,rise=(j+1)*.154
    b.cub(g,u,y+rise/2,-depth/2,.299,rise,depth,0x928f89,M.granite)
    b.cub(g,u-.142,y+rise-.023,-depth/2,.042,.046,depth+.022,0xc5c3b9,M.granite)
    if(j%2===0)for(const v of [-.054,.054-depth])
      b.post(...g(u,v),y+rise-.011,y+rise+.914,.022,trim,7)
  }
  b.cub(g,1.803,y+.925,-depth/2,.979,1.85,depth,0x999891,M.granite)
  for(const v of [-.054,.054-depth])for(const t of [.248,.519,.901]){
    const r=t>.8?.042:.016,c=t>.8?0x695243:alloy
    b.rod(point(g,-2.197,y+t+.103,v),point(g,1.341,y+t+1.913,v),r,c,7)
    b.rod(point(g,1.341,y+t+1.913,v),point(g,2.258,y+t+1.913,v),r,c,7)
  }
  b.cub(g,0,3.718,-.82,4.572,.311,1.718,china,M.panel)
  site.block(...g(0,-depth/2),4.582,depth+.055,g.a,'wall',3.864)
}
export function eastStairHall(ctx,h,g){
  const {b}=ctx,y=h.level
  landingWindows(ctx,h,g,true)
  const outside=g.sub(-3.98,-11.112,-west)
  glassBank(ctx,outside,3.741,y,3.804,0xb5c0c1,2.289,true)
  for(const s of [-1,1]){
    const jamb=outside.sub(s*1.912,-.108)
    partition(ctx,jamb,.389,.541,y,3.917,china,M.smallTile)
    b.cub(jamb,0,y+.093,0,.457,.181,.608,base,M.metal)
  }
  const wing=g.sub(1.552,-13.191)
  partition(ctx,wing.sub(0,-.064),4.927,.166,y)
  skirting(b,wing,4.923,y)
  const east=g.sub(3.913,0,-west)
  glassBank(ctx,east,18.384,y,3.84,0xb5c0c1,0,false)
  const core=g.sub(-.013,.175)
  partition(ctx,core,2.418,17.671,y)
  for(let s of [-1,1]){
    const side=core.sub(1.219*s,0,s*west)
    skirting(b,side,17.688,y)
    blueDoor(ctx,side.sub(2.092*s,0),y,false,'',false)
    const end=core.sub(0,s*8.844,s===1?Math.PI:0)
    skirting(b,end,2.379,y)
    if(s===1)b.cub(end,0,y+1.467,.062,.294,.344,.091,0x656f77,M.metal)
  }
  storage(ctx,g.sub(3.617,6.111,-west),y,4)
  storage(ctx,g.sub(3.615,2.477,-west),y,2)
  storage(ctx,g.sub(3.615,-3.411,-west),y,3)
  // The link door begins just behind this short return.
  partition(ctx,g.sub(3.164,13.214),1.768,.196,y)
  const dark=g.sub(-3.943,4.828,west)
  partition(ctx,dark.sub(0,-.056),9.927,.151,y)
  skirting(b,dark,9.878,y)
  b.cub(dark,0,2.28,-.159,7.627,3.137,.106,0x728187,M.glassBrick)
  blueDoor(ctx,dark.sub(-1.866,0),y,false,'',false)
  const gap=g.sub(-3.861,11.144,west)
  for(let u of [-1.069,1.069])b.cub(gap,u,y+.016,.094,.129,.039,.376,base,M.granite)
  pool(ctx,g.sub(2.59,-11.318),2.653,3.774,.203)
  pool(ctx,g.sub(2.392,11.314),2.694,3.671,.179)
}

// At 62 s the windows on both sides have bars. The main light is
// through the fire doors behind the camera. At 69 s a second passage
// begins with a reader, then a pair of tall red couplets, on the left.
function reader(b,g,y){
  b.cub(g,0,y+1.327,.044,.116,.211,.078,0x1e2529,M.metal)
  b.face(g,0,y+1.367,.086,.078,.062,0x686bae,M.schoolLight)
  b.face(g,0,y+1.298,.086,.034,.028,0x6bdd90,M.schoolLight)
}
function classEntrance(ctx){
  const {b}=ctx,{g,doors:[l,r],half,level:y}=lectureDoors
  for(const [x,z] of [[-9,l-half],[l+half,r-half],[r+half,9]]){
    const p=g.sub((x+z)/2,-.021),w=z-x
    partition(ctx,p,w,.163,.015,4.573)
    skirting(b,p.sub(0,.085),w,y)
    skirting(b,p.sub(0,-.085,Math.PI),w,y)
  }
  for(const u of [l,r]){
    const face=g.sub(u,0)
    b.cub(face,0,y+.009,-.015,half*2,.022,.183,base,M.metal)
    b.cub(face,0,y*.5,-.015,half*2,y,.181,china,M.hallWall)
    ctx.site.platform(...face(0,-.013),1.836,.18,face.a,y)
    zone(ctx.site,halls[3],face,half*2,.18,'教三 · 南廊','rear3')
    for(let k of [-1,1]){
      b.cub(face,k*(half+.027),y+1.144,.028,.065,2.289,.196,trim,M.metal)
      b.cub(face,k*(half+.083),y+1.136,.106,.028,2.269,.036,blue,M.metal)
    }
    b.cub(face,0,y+2.254,.017,1.982,.094,.207,trim,M.metal)
    b.cub(face,0,3.693,-.026,half*2,1.777,.171,china,M.hallWall)
  }
  for(let j of [1,3])highWindow(ctx,g.sub(l+half+(r-l-2*half)*j/4,.063),y,true,1.022)
}
function floorFrame(b,q,y){
  // The yellow and black stripe wraps three sides of the extinguisher.
  b.near(24,()=>{
    for(const p of [q.sub(0,.243),q.sub(-.467,.014,west),q.sub(.467,.014,west)]){
      const n=p.a===q.a?16:7
      for(let j=0;j<n;j++)
        b.cub(p,(j-(n-1)*.5)*.059,y+.012,0,.059,.008,.042,j%2?0x3a3631:0xe1bc34,M.panel)
    }
  })
}
export function boyaWall(ctx,q,y,width,outer){
  const {b}=ctx,westBay=q.x<gymThree
  if(!outer&&westBay)return classEntrance(ctx)
  partition(ctx,q.sub(0,-.102),width,.222,y)
  skirting(b,q,width,y)
  const at=(x,v=0)=>q.sub((x-q.x)*(outer?-1:1),v)
  if(westBay){
    // A narrow door opposite each pair of leaves. Only the glass
    // in the first door catches the warm light in the recording.
    const near=at(boyaLanding+.873),far=at(-120.071)
    blueDoor(ctx,near,y,false,'',true)
    blueDoor(ctx,far,y,false,'',false,0x343e4b)
    b.cub(far,.741,y+1.921,.046,.371,.148,.048,0x977b46,M.metal)
    b.cub(near,.724,y+1.569,.041,.286,.39,.023,0xe3e4d8,M.panel)
    const meter=at(-119.164)
    b.cub(meter,0,y+1.665,.099,.38,.526,.206,0xadb0a9,M.metal)
    b.face(meter,0,y+1.665,.204,.319,.462,0x54605d,M.panel)
    b.near(23,()=>{
      for(let i of [-1,0,1]){
        b.face(meter,0,y+1.709+.102*i,.208,.227,.051,0x828c84,M.panel)
        b.cub(meter,-.098,y+1.725+.102*i,.218,.027,.034,.025,alloy,M.metal)
      }
      b.cub(meter,.128,y+1.556,.224,.019,.043,.039,0x384038,M.metal)
      const c=at(-118.899,.253).sub(0,0,1.014)
      b.cub(meter,-.268,y+2.766,.139,.059,.181,.286,alloy,M.metal)
      b.cub(c,0,y+2.603,0,.146,.141,.294,0xd7d8d2,M.metal)
      b.cub(c,0,y+2.603,.148,.126,.112,.015,trim,M.metal)
    })
    const box=at(-124.126,.179)
    fireBox(ctx,box,y)
    floorFrame(b,box,y)
    const note=at(-126.039)
    b.cub(note,0,y+1.622,.052,1.071,.591,.041,alloy,M.metal)
    b.face(note,0,y+1.622,.079,1.032,.553,0xe6e7df,M.panel)
    b.cub(note,.146,y+1.308,.099,.487,.032,.106,alloy,M.metal)
    b.label(note,.123,y+2.025,.053,.693,.143,'请保持安静',0xffffff,{size:22,fg:'#32291b',bg:'#dfc155'})
    for(let x of [-124.485,-121.922,-118.137])highWindow(ctx,at(x),y,true,.846)
    return
  }
  if(outer){
    for(let x of [-96.451,-92.999])highWindow(ctx,at(x),y,false,1.191,true)
    b.cub(at(-92.384),0,y+1.675,.034,1.358,.728,.052,alloy,M.metal)
    b.face(at(-92.384),0,y+1.675,.064,1.316,.676,0x607167,M.panel)
    return
  }
  blueDoor(ctx,at(-96.596),y,true,'',false)
  reader(b,at(-97.724),y)
  for(const x of [-94.184,-91.576])highWindow(ctx,at(x),y,true,.831,true)
  springDoor(ctx,at(-89.038),y)
  reader(b,at(-90.099),y)
  b.cub(at(-90.616),0,y+1.779,.036,.819,.227,.064,0x91734a,M.metal)
  b.cub(at(-87.44),0,y+1.728,.022,.492,.696,.046,0xd4d9ce,M.panel)
  for(let j=0;j<7;j++)b.face(at(-87.44),0,y+1.941-j*.064,.049,.401,.022,j%3?0x737672:0x496b98)
}
