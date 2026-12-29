import {storeOffset} from './teaching-plan.js'
import {rails} from './teaching-wing.js'
import {M} from './mesh.js'
import {point,alloy} from './route-facade.js'
import {canopy,china,base,finish,pillar,partition,skirting,pool,west,blueDoor,glassBank,passageGlass,luminaire} from './teaching-kit.js'
import {directory,fireCase,caution,noBikes} from './teaching-objects.js'
import {fireDoor,landingWindows,spineFlight} from './teaching-boya.js'
import {stairsBay,elevator,yellowCorner} from './teaching-foyers.js'

// Film 2ef2ebef. The two northern stair openings are not symmetric.
// The first turns away from the walk. The second is beside the through
// door, opposite a lift and a shut pair of blue doors in a wider bay.
const grey=0x959f9e,black=0x3f4343
function wall(ctx,g,w,y){
  partition(ctx,g.sub(0,-.082),w,.177,y)
  skirting(ctx.b,g,w-.014,y)
}
function plate(b,g,y){
  b.cub(g,0,y+1.382,.034,.322,.337,.085,0xc2beb0,M.metal)
  b.cub(g,0,y+1.376,.082,.247,.261,.019,0xd9d7cc,M.panel)
  b.cub(g,.069,y+1.382,.095,.019,.031,.019,0x8b8278,M.metal)
}
function shut(b,f,y){
  b.cub(f,0,y+1.179,.039,1.911,2.37,.106,black,M.metal)
  for(const s of [-1,1]){
    b.cub(f,.462*s,y+1.159,.079,.892,2.297,.052,0x5b696b,M.schoolDoor)
    b.cub(f,.114*s,y+1.096,.161,.047,.573,.046,alloy,M.metal)
  }
}
function glazedEnd(b,f,y){
  b.cub(f,0,y+1.206,.014,2.086,2.421,.078,0x313a44,M.metal)
  for(const s of [-1,1]){
    b.face(f,.499*s,y+1.233,.057,.955,2.323,0x3f4b62,M.studyGlass)
    b.cub(f,.144*s,y+1.11,.131,.041,.771,.04,alloy,M.metal)
    for(const t of [.781,1.436])b.cub(f,.144*s,y+t,.098,.04,.046,.083,alloy,M.metal)
  }
  b.cub(f,0,y+1.156,.071,1.992,.099,.027,0x445696,M.panel)
}

function valve(b,p,y){
  b.post(...p(),y,3.822,.078,0xd7d2bd,9,.074,M.metal)
  for(const h of [.178,.682,.922,1.938,2.88]){
    b.post(...p(),y+h,y+h+.05,.099,0xa29b8f,9,.099,M.metal)
    b.cub(p,0,y+h+.029,.071,.04,.033,.16,alloy,M.metal)
  }
  b.rod(point(p,.046,y+.853,0),point(p,.311,y+.853,0),.064,0xd7c9b4,7)
  b.near(26,()=>{
    const centre=point(p,.33,y+.853,0)
    const wheel=t=>point(p,.33,y+.853+Math.cos(t)*.125,Math.sin(t)*.125)
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6
      b.rod(wheel(a),wheel(a+Math.PI/6),.015,0xc0382c,7)
      if(i%3===0)b.rod(centre,wheel(a),.01,0xa53224,6)
    }
    for(let j=0;j<34;j++){
      const u=Math.sin(3.163*j)*.062
      b.face(p,u,y+.149+Math.abs(Math.sin(j*4.413))*2.257,-.081,.019,.028+j%5*.018,j%3?0x968879:0x5a5348,M.panel)
    }
  })
}

export function northStairs(ctx,h){
  const {b}=ctx,y=h.level
  // 18.4 s. The first stair goes north at right angles to the corridor.
  const q=h.f.sub(-88.992,-12.907)
  stairsBay(ctx,q.sub(.327,-.034),y,3.856)
  fireDoor(ctx,q,y,grey)
  for(const u of [-1.424,1.482])b.cub(q,u,y+1.164,.014,.278,2.393,.071,0xedece1,M.hallWall)
  pool(ctx,q.sub(0,-1.717),4.568,3.424,.221)

  // 30.6–32.9 s. The lift is visible to the left before the grey
  // doors. There is a second, separate flight beyond the right jamb.
  const x=-132.192,x0=-134.56,x1=-129.824
  for(const [z,d] of [[-7.976,2.948],[-14.332,3.084]]){
    const f=h.f.sub(x,z)
    finish(ctx,h,f,4.736,d,'教四 · 西电梯厅','rear4',.516)
    canopy(ctx,f,4.736,d,3.614,4.518)
    wall(ctx,h.f.sub(x1-.011,z,-west),d+.014,y)
  }
  const lift=h.f.sub(x,-6.519,Math.PI)
  wall(ctx,lift,4.774,y)
  elevator(ctx,lift.sub(.899,0),y)
  b.cub(lift,.9,y+2.451,.117,.248,.217,.05,0x626a94,M.metal)
  b.label(lift,.9,y+2.456,.147,.199,.19,'1',0xe1e5ed,{size:22})
  blueDoor(ctx,lift.sub(-1.224,0),y,true,'',true,0x455987)
  const back=h.f.sub(x0,-8.301,west)
  wall(ctx,back,3.792,y)
  valve(b,back.sub(.602,.153,Math.PI),y)
  const drain=h.f.sub(-131.367,-11.951)
  b.post(...drain(),y+.002,y+.014,.129,0x49473a,15,.129,M.metal)
  b.post(...drain(),y+.014,y+.017,.106,0x675f4d,15,.106,M.drain)
  wall(ctx,h.f.sub(x,-15.86),4.739,y)
  fireCase(ctx,h.f.sub(x1-.047,-14.152,-west),y)
  luminaire(ctx,h.f.sub(x,-8.677),3.609,.612)
  const stair=h.f.sub(x0,-14.157,west)
  stairsBay(ctx,stair.sub(.946,-.022),y,3.861)
  fireDoor(ctx,stair,y,grey)
  wall(ctx,stair.sub(-1.457,0),.746,y)
  wall(ctx,stair.sub(1.408,0),.564,y)
  wall(ctx,h.f.sub(x0+.019,-12.374,west),.341,y)
  pool(ctx,stair.sub(.463,-1.966),3.751,3.711,.132)
  pool(ctx,h.f.sub(x,-11.142),4.732,3.613,.702)
}

// Two moulded seats standing against the east wall in the darker recess.
function waitingSeat(ctx,f,y){
  const {b,site}=ctx
  for(const s of [-1,1]){
    b.rod(point(f,.261*s,y+.02,-.256),point(f,.209*s,y+.446,.105),.023,alloy,7)
    b.rod(point(f,.257*s,y+.02,.244),point(f,.216*s,y+.443,-.174),.023,alloy,7)
  }
  for(let j=-3;j<=3;j++){
    const u=j*.092,k=.012*Math.abs(j)
    b.cub(f,u,y+.431+k,0,.095,.061,.468,0xdad7c2,M.panel)
    b.rod(point(f,u,y+.426,-.187),point(f,u,y+.899,-.332),.053,0xd4d0be,8,.056,M.panel)
  }
  b.cub(f,0,y+.918,-.327,.526,.131,.112,0xd4caa6,M.panel)
  b.cub(f,0,y+.935,-.271,.193,.033,.018,0x726a52,M.metal)
  site.block(...f(),.667,.521,f.a,'prop',y+.987)
  ctx.seats.push({x:f.x,z:f.z,a:f.a,y:y-.029,inside:true,club:true})
}

// On the return there is a dark bay beside each terrace threshold.
// Leave enough depth for the turn and the chair interaction, while
// the first flight terminates at the same ceiling as the main hall.
export function southBay(ctx,h,east){
  const {b,site}=ctx,y=h.level,s=east?1:-1
  const start=east?13.32:12.525,x=east?-83.755:-137.015
  const extra=h.id===2?storeOffset:0,width=4.91+extra
  const g=h.f.sub(x,start),bay=g.sub(-extra/2,3.216)
  finish(ctx,h,bay,width,6.432,h.name+(east?' · 东梯厅':' · 西梯厅'),(east?'lobby':'rear')+h.id,extra?.364:.107)
  canopy(ctx,bay,width,6.432,3.842,4.443)
  for(const k of [-1,1])wall(ctx,bay.sub(k*(width/2-.084),0,-k*west),6.444,y)
  const end=g.sub(-extra,6.302,Math.PI)
  const glass=end.sub(-s*.911,0)
  const depth=east?7.418:2.718
  for(const [u,span] of [[1.326+extra/2,2.219+extra],[-2.238,.416]])wall(ctx,end.sub(u*s,0),span,y)
  // The far end is a barred window, not another entrance. Behind it
  // the recess catches the outside light and continues to the facade.
  glassBank(ctx,glass,2.25,y,3.81,0xb5c0c1,0,false)
  rails(b,glass.sub(0,.136),y,2.219,2)
  b.cub(glass,0,y-.046,-depth/2,2.251,.095,depth,0x747367,M.granite)
  b.cub(glass,0,4.09,-depth/2,2.251,.61,depth,0x94928c,M.hallCeiling)
  for(const k of [-1,1])b.cub(glass,1.156*k,2.16,-depth/2,.083,4.335,depth,0x686d6c,M.hallWall)
  if(east){
    const rear=glass.sub(0,-depth,Math.PI)
    glassBank(ctx,rear,2.266,y,3.984,0xb5c0c1,0,false)
    b.cub(rear,0,2.138,.074,.055,3.47,.076,grey,M.metal)
  }else{
    const back=glass.sub(0,-depth)
    b.cub(back,0,2.16,0,2.25,4.335,.103,0x30383b,M.metal)
    for(const k of [-1,1])b.face(back,.537*k,2.29,.058,1.034,2.377,0x4d565b,M.glassBrick)
  }
  const flight=g.sub(-s*1.366,1.292,Math.PI)
  for(let j=0;j<12;j++){
    const z=-j*.295-.146,rise=(j+1)*.155
    b.cub(flight,0,y+rise/2,z,1.978,rise,.297,0xa6a6a1,M.granite)
    b.cub(flight,0,y+rise-.023,z+.144,1.978,.042,.031,0x6e726d,M.granite)
    if(!(j%2))b.post(...flight(-s*.892,z),y+rise,y+rise+.988,.023,black,6)
  }
  for(const t of [.361,.659,.992])
    b.rod(point(flight,-s*.892,y+t+.08,0),point(flight,-s*.892,y+t+1.948,-3.552),t>.9?.044:.021,black,7)
  b.cub(flight,0,y+.94,-4.264,1.988,1.88,1.489,0x939494,M.granite)
  site.block(...flight(0,-2.506),2.07,5.024,flight.a,'wall',3.899)
  if(east){
    for(let z of [1.147,1.876])waitingSeat(ctx,g.sub(1.981,z,-west),y)
    b.cub(g,1.856,y+.522,2.037,.334,.152,.321,0x323436,M.canvas,-.152)
    const side=g.sub(2.251,0,-west)
    b.cub(side,.446,y+1.453,0,.11,.103,.092,0x94372b,M.panel)
    b.cub(side,-.068,y+2.214,0,.363,.217,.248,0xbaa47b,M.metal)
    b.rod(point(side,2.524,y+2.422,.015),point(side,2.524,y+2.422,.094),.168,0x57616b,20)
    b.label(side,2.524,y+2.422,.103,.142,.236,'1',0xe8e6d6,{size:24})
    pool(ctx,g.sub(1.577,1.254),1.437,2.187,.397)
  }
  const wallSign=g.sub(-s*2.337,.517,s*west)
  if(h.id===4)noBikes(b,wallSign,y)
  if(h.id===2){
    ;(site.landingGlass??=[]).push({h,frame:glass.sub(0,.021),gap:y+1.598,width:2.193,height:3.151})
    // 58 s, looking south. The blue notice is on the front of
    // the stair enclosure. The brown door faces the window aisle.
    const corner=g.sub(-.973,1.781,Math.PI),width=1.374
    const front=corner.sub(-width/2,0)
    partition(ctx,front.sub(0,-2.274),width,4.548,y,4.413)
    skirting(b,front,width,y)
    noBikes(b,front.sub(.178,0),y)
    const store=corner.sub(0,-.608,west)
    b.cub(store,0,y+1.163,.022,1.084,2.326,.058,0x292c30,M.metal)
    b.cub(store,0,y+1.131,.061,.972,2.252,.043,0x4c4241,M.schoolDoor)
    b.cub(store,0,y+1.537,.087,.427,.348,.016,0xd9ca9e,M.panel)
    b.cub(store,-.397,y+1.047,.092,.046,.203,.033,0x353233,M.metal)
    b.cub(store,-.353,y+1.098,.148,.156,.028,.042,alloy,M.metal)
    const pier=corner.sub(.126,-1.42)
    partition(ctx,pier,.292,.39,y,4.388)
    skirting(b,pier.sub(0,.196),.293,y)
    b.cub(pier,0,y+1.11,.211,.178,.289,.037,0x747666,M.metal)
    skirting(b,corner.sub(0,-3.064,west),2.921,y)
    const frame=glass.sub(-1.292,.158)
    partition(ctx,frame,.294,.49,y,4.391)
    skirting(b,frame.sub(0,.246),.292,y)
    const alarm=g.sub(-4.176,4.208,west)
    b.cub(alarm,0,y+1.598,.022,.154,.141,.057,0x97362d,M.metal)
    b.cub(alarm,.711,y+2.468,.052,.318,.452,.174,0xbebfab,M.metal)
    // The return runs into the space above the recessed store.
    const underside=(x,a,lift=0)=>point(g,x,y+(a?2.391:3.232)+lift,a?1.8:-.025)
    const u=-.972,v=.419
    b.quad(underside(v,0),underside(v,1),underside(u,1),underside(u,0),china,M.panel)
    for(const [x,a] of [[u,0],[v,1]])
      b.quad(underside(x,a),underside(x,1-a),underside(x,1-a,.245),underside(x,a,.245),0xb6b6ad,M.panel)
    for(let j=0;j<6;j++){
      const z=.172+j*.295
      b.cub(g,-.277,y+3.419-j*.132,z,1.372,.254,.298,0x979892,M.granite)
    }
    for(let i=0;i<8;i++){
      const t=1.355+i*.421,rise=y+.257+i*.22
      b.post(...g(.478,t),rise-.229,rise+.861,.019,black,6)
    }
    b.rod(point(g,.468,y+1.058,1.28),point(g,.468,y+2.896,4.835),.051,0x46372f,7)
    pool(ctx,g.sub(-1.718,1.878),4.769,3.587,.571)
  }else if(!east){
    b.cub(wallSign,2.537,y+2.384,.032,3.877,.877,.079,0x272d37,M.metal)
    for(let j=0;j<5;j++)b.face(wallSign,1.018+j*.762,y+2.385,.077,.719,.796,0x353c47,M.studyGlass)
  }
}

// In 2ef2ebef the camera passes the first glass door and follows the
// three windows. A second flight rises to the left opposite the other
// door. The undersides are open; the steel tubes catch the corridor light.
function crossStair(ctx,h,g){
  const {b,site}=ctx,y=h.level
  const f=g.sub(1.084,1.877,west),r=1.036
  const panel=f.sub(1.972,-2.516,-west)
  wall(ctx,panel,4.978,y)
  b.cub(panel,0,2.185,.021,4.954,3.299,.049,0xb4b2a8,M.smallTile)
  b.cub(panel,0,y+.103,.059,4.941,.207,.043,base,M.metal)
  noBikes(b,panel.sub(1.872,.052),y)
  b.cub(panel,-.501,y+2.261,.072,3.22,.876,.057,0x262d33,M.metal)
  for(let j=-2;j<=2;j++)
    b.face(panel,j*.62-.51,y+2.271,.104,.591,.813,0x303738,M.glass)
  for(let i=0;i<12;i++){
    const v=-(i+.5)*.29,t=y+.153*(i+1)
    b.cub(f,0,t-.121,v,2*r,.24,.312,0x7e817e,M.granite)
    b.cub(f,0,t-.029,v+.136,2*r+.014,.055,.043,0xbebfba,M.granite)
    b.cub(f,0,t+.002,v+.089,2*r,.008,.034,0x464743,M.metal)
    b.cub(f,-2.183,y+3.624-.15*i,v,2.117,.216,.318,0xafaead,M.granite)
    if(i%3===0)for(const s of [-1,1]){
      const p=f(r*s,v)
      b.post(...p,t-.114,t+.973,.027,alloy,8)
      b.post(...p,t-.041,t+.037,.049,0x484b48,9)
    }
  }
  // A continuous inclined soffit closes off the undersides of the steps.
  const a=point(f,-3.243,y+3.558,.04),e=point(f,-1.123,y+3.558,.04)
  const c=point(f,-3.243,y+1.676,-3.526),d=point(f,-1.123,y+1.676,-3.526)
  b.quad(a,c,d,e,0xafaead,M.hallWall)
  b.quad(a,e,d,c,0xafaead,M.hallWall)
  b.cub(f,0,y+.036,-.088,2.1,.072,.176,0x373937,M.granite)
  b.cub(f,-1.078,y+1.712,-4.137,4.329,.244,1.319,0x858685,M.granite)
  for(const s of [-1,1]){
    const p=(t,v)=>point(f,s*r,t,v)
    for(const [t,radius]of [[-.067,.077],[.488,.019],[.699,.018],[.91,.019],[1.05,.043]]){
      const c=t<0?0x434542:alloy
      b.rod(p(y+t,.023),p(y+1.839+t,-3.48),radius,c,8)
      if(t>0)b.rod(p(y+1.839+t,-3.48),p(y+1.839+t,-4.706),radius,c,8)
    }
  }
  site.block(...f(-.743,-2.374),5.049,4.82,f.a,'wall',3.873)
  // The buttress ends before the window, leaving the walking path to
  // the north doors and the yellow return wall fully open.
  for(const [a,z] of [[-8.956,-6.844],[5.198,8.956]]){
    const face=g.sub(.124,(a+z)/2)
    partition(ctx,face,2.198,z-a,y)
    for(const k of [-1,1])skirting(b,face.sub(k*1.106,0,k*west),z-a,y)
  }
  pool(ctx,f.sub(-.386,-2.46),4.491,4.747,.156)
}

export function fourthLanding(ctx,h,g,east){
  const {b}=ctx,y=h.level,s=east?1:-1
  const opening=g.sub(-s*3.942,11.104,-s*west)
  landingWindows(ctx,h,g,east)
  if(east)glassBank(ctx,opening,3.741,y,3.828,0x3854ab,2.527,true)
  else passageGlass(ctx,opening,3.741,y,3.828,0xb5c0c1,2.527,'Fourth outer terrace')
  for(const side of [-1,1])pillar(ctx,opening.sub(1.904*side,-.145),y,4.046,.373,.697)
  const panel=g.sub(s*3.941,-4.616,-s*west)
  if(!east)yellowCorner(ctx,h,panel)
  else wall(ctx,panel,9.198,y)
  wall(ctx,g.sub(s*3.931,4.611,-s*west),9.293,y)
  const centre=g.sub(.124,0)
  if(east){
    spineFlight(ctx,centre.sub(.819,1.447,west),y)
    for(const [a,z] of [[-8.953,-.835],[3.729,8.953]])partition(ctx,centre.sub(0,(a+z)/2),2.198,z-a,y)
  }else crossStair(ctx,h,g)
  for(let side of [-1,1]){
    const sideWall=centre.sub(side*1.106,0,side*west)
    if(east){
      for(const [a,z] of [[-8.95,-.835],[3.729,8.95]])skirting(b,sideWall.sub(-side*(a+z)/2,0),z-a,y)
      plate(b,sideWall.sub(4.691,0),y)
    }else plate(b,sideWall.sub(7.694,0),y)
    const face=centre.sub(0,side*8.963,side>0?0:Math.PI)
    skirting(b,face,2.192,y)
    if(side>0)directory(b,face,y+1.693,'一层教室 →',1.139)
    else b.cub(face,.64,y+1.438,.04,.151,.162,.086,0xb13e2e,M.metal)
  }
  const north=g.sub(-s*3.969,-11.111,west)
  fireDoor(ctx,north,y,grey,!east)
  for(const k of [-1,1])wall(ctx,north.sub(k*1.41,0),.592,y)
  wall(ctx,g.sub(-s*3.93,-4.686,s*west),9.404,y)
  if(east){
    const end=g.sub(-1.575,-15.778)
    finish(ctx,h,end,4.91,4.916,'教四 · 东梯厅','lobby4',.091)
    canopy(ctx,end,4.91,4.916,3.846,4.518)
    for(const k of [-1,1])wall(ctx,end.sub(k*2.348,0,-k*west),4.974,y)
    const furthest=end.sub(0,-2.361)
    wall(ctx,furthest,4.853,y)
    glazedEnd(b,furthest,y)
    shut(b,end.sub(-2.338,.353,west),y)
    wall(ctx,g.sub(2.428,-13.236),3.223,y)
    wall(ctx,g.sub(2.428,13.236,Math.PI),3.223,y)
  }else{
    wall(ctx,g.sub(0,-12.411),8.052,y)
    blueDoor(ctx,g.sub(-1.979,-12.406),y,false,'',false,0x374766)
    wall(ctx,g.sub(-2.458,12.407,Math.PI),3.146,y)
    caution(ctx,g.sub(-1.399,9.379,-.325),y)
  }
  southBay(ctx,h,east)
  for(let z of [-10.808,11.13])luminaire(ctx,g.sub(0,z),3.85,.69,true)
  for(let u of [-2.457,2.454])for(let d of [-5.063,3.935])
    if(east||d<0||u>0)luminaire(ctx,g.sub(u,d),3.855,.372)
}
