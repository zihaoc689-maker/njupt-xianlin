import * as T from 'three'
import {frame,clamp,smooth} from './math.js'
import {Batch,M} from './mesh.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {decal,schoolScript} from './identity.js'
import {doorLeaf,classroomStrip} from './teaching-kit.js'
import {hall100 as room,zone,lectureDoors,courtDoors,annexRooms} from './teaching-plan.js'
import {china,west,partition,slab,skirting,canopy,pool,luminaire,vents} from './teaching-kit.js'

// The raised, single-storey volume on the east side of the first passage.
// At 18.8 s in 6178eb23 the front door looks up the rake, towards blue
// panels at the rear. The two front entrances share one continuous floor.
const {g,w,d,level:y,doors}=room
const half=1.136,lintel=2.548,ceiling=4.739,blue=0x367acd,steel=0x59616a
const seatPitch=.594,bank=5.758,rows=16,pitch=1.313,rise=.087
const distance=j=>4.714+j*pitch+(j>=8?1.616:0)
const level=j=>y+Math.max(0,j-1)*rise

function entrance(ctx,u){
  const {b}=ctx,q=g.sub(u,0)
  for(const s of [-1,1]){
    b.cub(q,s*(half+.037),y+lintel/2,-.099,.089,lintel,.213,alloy,M.metal)
    b.cub(q,s*half,y+lintel/2,-.027,.044,lintel,.073,steel,M.metal)
  }
  b.cub(q,0,y+lintel,-.093,2*half+.168,.105,.213,alloy,M.metal)
  b.cub(q,0,y+.012,-.062,2*half+.071,.024,.263,steel,M.metal)
  b.cub(q,0,(y+lintel+ceiling)/2,-.108,2*half+.126,ceiling-y-lintel,.215,china,M.smallTile)
  b.cub(q,1.647,y+2.391,.033,.497,.185,.061,alloy,M.metal)
  b.cub(q,1.647,y+2.391,.067,.466,.159,.014,0xf6f4e7,M.panel)
  b.label(q,1.647,y+2.396,.082,.412,.151,'2-100',0x222835,{size:41})
  // Bell above a manual call point, alongside the nearer door.
  if(u<0){
    b.rod(point(q,-1.946,y+2.615,.002),point(q,-1.946,y+2.615,.081),.131,0x962c31,18)
    b.cub(q,-1.933,y+1.471,.057,.187,.154,.109,0xae3934,M.metal)
    b.face(q,-1.933,y+1.477,.117,.091,.055,0xf1e4d1)
    const box=q.sub(-3.313,0)
    b.cub(box,0,y+1.113,.044,.774,1.837,.089,alloy,M.metal)
    b.cub(box,0,y+.545,.092,.654,.545,.017,0x303739,M.glass)
    b.cub(box,0,y+1.402,.092,.654,1.014,.017,0x212a2c,M.glass)
    b.cub(box,0,y+.853,.113,.715,.036,.036,0x95978d,M.metal)
    b.cub(box,-.339,y+1.312,.119,.036,.128,.054,0x4b5356,M.metal)
    b.cub(box,0,y+1.961,.096,.221,.043,.014,0xecefe6,M.panel)
    // Another small dark bundle is visible at the left edge of the
    // lower steps. Keep it against the return, clear of the tread.
    const folded=q.sub(-5.144,.24,.153)
    b.cub(folded,0,.342,0,.381,.183,.323,0x272a30,M.canvas)
    b.cub(folded,.043,.414,.059,.344,.116,.268,0x1c222c,M.canvas)
    b.rod(point(folded,-.194,.388,.132),point(folded,.182,.456,.177),.012,0xaba799,7)
    ctx.site.block(...folded(),.414,.391,folded.a,'prop',.47)
    // A folded umbrella and a dark bag at the foot of the tiled wall.
    b.cub(q,2.874,y+.108,.255,.424,.209,.302,0x27303e,M.canvas,-.108)
    b.cub(q,2.915,y+.092,.415,.342,.141,.094,0x31394a,M.canvas)
    b.cub(q,2.866,y+.221,.251,.269,.057,.235,0x222d3c,M.canvas,.241)
    b.cub(q,2.879,y+.254,.273,.144,.032,.056,0x1c222c)
    b.rod(point(q,2.339,y+.071,.355),point(q,2.766,y+.069,.296),.058,0x233245,7,.083)
    ctx.site.block(...q(2.762,.266),.713,.471,q.a,'prop',y+.271)
  }
  const inside=q.sub(0,-.231,Math.PI)
  b.cub(inside,0,y+2.785,.052,.527,.213,.067,0x238551,M.panel)
  b.label(inside,0,y+2.79,.089,.439,.144,'安全出口',0xffffff,{size:21})
  // Daylight-colour spill runs across the landing. Keep a dark span
  // between the doors and a concentrated reflection at each threshold.
  pool(ctx,q.sub(0,.881),2.027,1.647,.621)
  pool(ctx,q.sub(0,2.89),2.831,2.631,.353)
  pool(ctx,q.sub(0,.357),1.808,.561,.462,2)
}

function leaf(b,glass,sign){
  const f=frame(0,0),height=lintel-.083
  // A mirrored hinge placement, not a mirrored wordmark.
  const q=f.sub(-sign*half*.5,0)
  glass.face(q,0,height/2+.031,0,half-.071,height-.092,0xa6bdd6,M.clear)
  for(const s of [-1,1]){
    b.cub(q,s*(half/2-.022),height/2+.031,0,.041,height,.054,steel,M.metal)
    b.cub(q,0,height/2+.031+s*(height/2-.033),0,half-.014,.066,.062,steel,M.metal)
    const pane=q.sub(0,0,s<0?Math.PI:0)
    const latch=-s*sign*(half/2-.079)
    b.cub(pane,latch,1.113,.042,.133,.309,.077,0x394556,M.metal)
    b.cub(pane,latch,1.124,.115,.034,.264,.044,alloy,M.metal)
    b.face(pane,0,1.09,.008,half-.055,.167,blue,M.panel)
    for(const u of [-.241,.193]){
      decal(b,pane,u-.142,1.09,.014,.084)
      schoolScript(b,pane,u+.041,1.09,.014,.238)
    }
  }
}

// The recording shows closed glass leaves. Keep that view along the
// arcade. Open both leaves inward as the player approaches from either
// side. The angle depends on the player's position, never on camera yaw.
function courtLeaf(b,glass,s,plan){
  const r=plan.half,q=frame(-s*r/2,0)
  const stripe=plan.stripe??(plan.side?0x334782:0xb5c0c1)
  if(plan.side)for(const k of [-1,1]){
    b.cub(q,k*(r*.5-.018),1.188,0,.037,2.371,.062,0x474d54,M.metal)
    classroomStrip(b,q,0,k)
  }
  glass.face(q,0,1.189,0,r-.021,2.303,0x98abba,M.clear)
  for(const v of [.064,2.344])b.cub(q,0,v,0,r-.018,.067,.069,alloy,M.metal)
  b.cub(q,0,1.166,0,r-.021,.103,.019,stripe,M.panel)
  b.cub(q,0,1.081,0,r-.021,.017,.022,stripe)
  const u=-s*(r*.5-.131)
  for(const k of [-1,1])b.cub(q,u,1.161,k*.089,.036,.793,.041,alloy,M.metal)
  for(const t of [.864,1.448])b.cub(q,u,t,0,.04,.042,.219,alloy,M.metal)
}

function hinges(scene,weather,atlas,plan,title,navy){
  const passage=plan.stripe!=null,court=plan===courtDoors||plan.side||passage
  const {g,level:y,doors,half}=plan
  const models=[],matrix=new T.Matrix4()
  for(const s of [-1,1]){
    const b=new Batch(atlas,true),clear=new Batch(atlas,true)
    if(navy){
      const face=frame(0,0).sub(-s*half*.5,-.034)
      doorLeaf(b,face,-s,false,0x2d4262)
      const back=face.sub(0,.017,Math.PI)
      b.face(back,0,1.636,.004,.207,.677,0x818bab,M.studyGlass)
      b.cub(back,s*.351,1.057,.034,.034,.041,.081,alloy,M.metal)
      b.cub(back,s*.284,1.057,.079,.167,.034,.038,alloy,M.metal)
    }else if(court)courtLeaf(b,clear,s,plan)
    else leaf(b,clear,s)
    for(const [batch,material] of [[b,weather.material],[clear,weather.glazing]]){
      if(navy&&batch===clear)continue
      const mesh=new T.InstancedMesh(batch.bake(),material,doors.length)
      mesh.name=title+' '+(batch===clear?'glass':'frame')+' '+s
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
      mesh.boundingSphere=new T.Sphere(new T.Vector3(g.x,y+1.316,g.z),8.51)
      mesh.castShadow=false;mesh.receiveShadow=true
      scene.add(mesh)
      models.push({mesh,s})
    }
  }
  const angles=doors.map(()=>-1)
  const radiusSq=navy?38*38:plan.side||passage?45*45:88*88
  return (x,z)=>{
    const visible=(x-g.x)**2+(z-g.z)**2<radiusSq
    for(const {mesh} of models)mesh.visible=visible
    if(!visible)return
    const [u,v]=g.local(x,z)
    for(const [j,k] of doors.entries()){
      const lateral=Math.max(0,Math.abs(u-k)-half+.121)
      const depth=Math.max(0,v,-v-half)
      const radius=Math.hypot(lateral,depth)
      // Keep the leaves closed while passing the dark doors in the
      // main lane. Allow enough lead to clear the player on approach.
      const approach=passage?(1.738-radius)/1.125:navy?(1.353-radius)/.821:(2.183-radius)/1.558
      const angle=1.566*smooth(clamp(approach))
      if(angle===angles[j])continue
      angles[j]=angle
      for(const {mesh,s} of models){
        const hinge=g.sub(k+s*half,navy||court?0:-.075,-s*(plan.held===s?1.566:angle))
        mesh.setMatrixAt(j,matrix.makeRotationY(hinge.a).setPosition(hinge.x,y,hinge.z))
        mesh.instanceMatrix.needsUpdate=true
      }
    }
  }
}

export function studyDoors(scene,weather,atlas,passages=[]){
  const glass=hinges(scene,weather,atlas,{...room,half},'2-100',false)
  const blue=hinges(scene,weather,atlas,lectureDoors,'Boya',true)
  const court=hinges(scene,weather,atlas,courtDoors,'Fourth court',false)
  const annex=annexRooms.filter(q=>q.leaves.doors.length).map(({h,leaves,extra})=>
    hinges(scene,weather,atlas,leaves,'Side '+h.id+(extra?' B':' A'),false))
  const entries=passages.map(p=>hinges(scene,weather,atlas,p,p.title,false))
  return (x,z)=>{
    glass(x,z);blue(x,z);court(x,z)
    for(const update of entries)update(x,z)
    for(const update of annex)update(x,z)
  }
}

function seatBank(b,f){
  const wood=0xd4b46e,frame=0x565959,ivory=0xf4ead0
  // Seat backs are split by a narrow slit. The short return on either
  // side catches light around the curved upper corners.
  b.cub(f,0,.744,.264,4.138,.047,.361,wood,M.wood)
  b.cub(f,0,.54,.369,4.076,.345,.04,0xe5d3a6,M.panel)
  b.cub(f,0,.357,-.181,4.147,.063,.064,frame,M.metal)
  for(let k=-3;k<=3;k++){
    const u=k*seatPitch
    b.cub(f,u,.441,-.127,.543,.057,.392,ivory,M.panel)
    b.cub(f,u,.659,-.311,.527,.361,.062,ivory,M.panel)
    b.cub(f,u,.889,-.338,.505,.128,.067,ivory,M.panel)
    b.cub(f,u,.945,-.339,.459,.049,.067,ivory,M.panel)
    b.cub(f,u,.806,-.369,.158,.025,.016,0xd3c8ac,M.metal)
  }
  for(let i=-3.5;i<4;i++){
    const x=i*seatPitch
    b.cub(f,x,.366,.267,.034,.724,.058,frame,M.metal)
    b.cub(f,x,.288,-.184,.039,.561,.068,frame,M.metal)
    b.cub(f,x,.042,.024,.078,.06,.827,frame,M.metal)
    b.cub(f,x,.585,-.169,.042,.043,.344,0x8d744b,M.wood)
  }
}

function tiers(ctx){
  const {site,b,seats}=ctx
  for(let j=0;j<rows;j++){
    const x=distance(j),top=level(j)
    if(j>1){
      const a=x-.625,z=j===rows-1?d-.11:distance(j+1)-.625
      const p=g.sub(0,-(a+z)*.5)
      b.cub(p,0,(y+top)*.5,0,w-.152,top-y,z-a,0xd3deda,M.hallFloor)
      site.platform(...p(),w-.122,z-a,p.a,top)
      b.cub(p,0,top+.003,(z-a)*.5-.042,w-.179,.008,.066,0x849896,M.metal)
    }
    for(let k=-1;k<=1;k++){
      const q=g.sub(k*bank,-x)
      place(ctx,'lecture100:bank',q,top,seatBank,59,1,1,1,false)
      // A small blue item stands out against the pale front rows at 18.8 s.
      if(j===0&&k===0)b.near(28,()=>{
        const bag=q.sub(-3*seatPitch,.264,.071)
        b.cub(bag,0,top+.928,0,.313,.334,.204,0x2f72ac,M.canvas)
        b.cub(bag,0,top+1.102,0,.267,.048,.183,0x3978aa,M.canvas)
        b.cub(bag,0,top+.876,.129,.267,.169,.071,0x367cb1,M.canvas)
        b.cub(bag,0,top+.962,.156,.254,.011,.012,0x91aeca,M.metal)
        b.cub(bag,0,top+1.134,0,.124,.027,.046,0x214668,M.canvas)
      })
      site.block(...q(0,.016),4.176,.861,q.a,'prop',top+.981,top-.04)
      for(let n=-3;n<=3;n++){
        const [px,pz]=q(n*seatPitch,-.128)
        // Retain aisle-end seats for the player and the quieter front rows
        // seen from the two doors. Only a subset of seats are occupied.
        const reading=j>=2&&Math.abs(n)<3&&((j*17+k*11+n*7+47)%13===1)
        seats.push({x:px,z:pz,y:top,a:q.a,inside:true,hall100:true,reading})
        if(reading||j>0&&((n*3+j+2*k)%29===0)){
          const book=q.sub(n*seatPitch,.253,.062*(n+1))
          b.cub(book,0,top+.779,0,.288,.019,.219,0xe9e5dd,M.panel)
          b.cub(book,-.044,top+.795,.041,.137,.011,.013,0x344e73)
          if(j%3===1)b.post(...book(.202,.046),top+.767,top+1.005,.039,0x456775,7,.04,M.metal)
        }
      }
    }
  }
}

function sideWindow(b,p){
  b.cub(p,0,1.852,.026,2.737,2.563,.107,steel,M.metal)
  for(let j=-1;j<=1;j++){
    b.face(p,j*.888,1.852,.083,.843,2.437,0x7a8bb1,M.studyGlass)
    b.cub(p,j*.888,2.457,.105,.876,.046,.069,alloy,M.metal)
    b.cub(p,j*.888,1.19,.105,.876,.046,.069,alloy,M.metal)
  }
  b.cub(p,0,.538,.087,2.924,.086,.261,0xcecfc8,M.metal)
  b.cub(p,0,3.208,.125,3.213,.121,.245,china,M.panel)
  // The pale horizontal rail is visible across the dark right-hand
  // panes just above the rear rows in the turn at 18.8 s.
  for(const s of [-1,1])b.cub(p,s*1.324,.991,.165,.038,.892,.044,alloy,M.metal)
  b.cub(p,0,1.418,.181,2.719,.04,.043,0xd9dfdf,M.metal)
  for(let j=0;j<7;j++){
    const v=j*.072-1.619
    b.cub(p,v,1.791,.187+(j%2)*.065,.091,2.772,.067,j%2?0x39467c:0x4d63a3,M.canvas)
  }
}

// North return. At 11 s from the lane the tops of desks and the lit
// ceiling are visible through the high windows over the short side flight.
// Keep one piece of collision, but leave real openings in the visual wall.
function porchWindows(ctx,inside){
  const {site,b,clear}=ctx,f=inside.sub(0,-.086,Math.PI)
  const wall=(a,z,bottom,top)=>{
    const q=f.sub((a+z)/2,-.086)
    b.cub(q,0,(bottom+top)/2,0,z-a,top-bottom,.172,china,M.smallTile)
    if(bottom===0&&top===ceiling&&z-a>3)
      b.walls?.push({x:q.x,y:top/2,z:q.z,w:z-a,h:top,d:.172,a:q.a})
  }
  // The high windows and their folds project into the tiered side aisle.
  site.block(...inside(0,.079),d,.33,inside.a,'wall',ceiling)
  skirting(b,inside.sub(0,.091),d-.246,y,false)
  const bays=[-52.233,-54.766,-57.299,-59.832,-62.365,-64.898,-68.471,-72.122,-75.773]
  let edge=-d/2
  for(const [j,x] of bays.entries()){
    const u=f.x-x,q=f.sub(u,0),w=j<6?1.722:2.119
    const bottom=j<2?2.376:j<6?2.156:1.966,top=j<6?4.451:4.114
    const h=top-bottom,mid=(top+bottom)/2
    wall(edge,u-w/2,0,ceiling)
    wall(u-w/2,u+w/2,0,bottom)
    wall(u-w/2,u+w/2,top,ceiling)
    edge=u+w/2
    b.cub(q,0,bottom-.036,.023,w+.138,.081,.385,0xaaa9a2,M.granite)
    for(const v of [bottom,bottom+.481,top-.552,top])
      b.cub(q,0,v,-.092,w+.035,.053,.093,steel,M.metal)
    for(const s of [-1,1])b.cub(q,s*w/2,mid,-.092,.068,h+.073,.104,steel,M.metal)
    b.cub(q,0,mid-.27,-.092,.047,h-.541,.089,steel,M.metal)
    clear.face(q,0,mid,-.098,w-.053,h-.034,0x93acc9,M.clear)
    if(j<2)b.face(q,0,bottom+.237,-.073,w-.066,.447,0x7790a1,M.panel)
    // Curtains are gathered on the room side. Only the small western
    // windows behind the high tiled parapet are drawn shut.
    const folds=j<6?4:24
    for(let k=0;k<folds;k++){
      const v=k*.091-w/2+.017
      b.cub(q,v,mid,-.292+.055*(k%2),.099,h+.168,.114,k%2?0x275499:0x3c78be,M.canvas)
    }
    b.cub(q,0,top+.138,-.286,w+.353,.107,.243,china,M.panel)
    if(j<6)pool(ctx,q.sub(0,1.149),1.593,2.16,.357)
  }
  wall(edge,d/2,0,ceiling)
  for(const x of [-56.033,-61.098,-66.635,-74.128]){
    const p=inside.sub(x-inside.x,.113)
    b.cub(p,0,2.55,0,.541,4.373,.378,china,M.hallWall)
    b.cub(p,0,3.971,.27,.267,.451,.179,0x686e70,M.metal)
    b.face(p,0,3.971,.37,.239,.416,0x373d42,M.perforated)
  }
}

function walls(ctx){
  const {b}=ctx
  let from=-w/2
  for(const u of [...doors,w/2+half+.061]){
    const to=u-half-.061
    partition(ctx,g.sub((from+to)/2,-.108),to-from,.216,0,ceiling,china,M.smallTile)
    skirting(b,g.sub((from+to)/2,-.221,Math.PI),to-from,y,false)
    from=u+half+.061
  }
  // Continuous tile around the corner next to the lower flight.
  partition(ctx,g.sub(-10.681,-1.13),2.589,2.26,-.056,4.424,china,M.smallTile)
  const end=g.sub(0,-d+.093),top=level(rows-1)
  partition(ctx,end,w,.187,0,ceiling)
  skirting(b,end.sub(0,.099),w-.27,top,false)
  // At 18.9 s each blue bay has two broad centre panes flanked
  // by narrower split lights. The white wall shows between bays.
  for(let j=-1;j<=1;j++){
    const p=end.sub(6.316*j,0)
    b.cub(p,0,top+1.511,.141,5.346,1.754,.091,0xf3f6f4,M.panel)
    for(const s of [-1,1]){
      b.face(p,s*.878,top+1.509,.192,1.635,1.569,0x248ffa,M.studyGlass)
      b.face(p,s*2.184,top+1.903,.192,.768,.777,0x2689f1,M.studyGlass)
      b.face(p,s*2.184,top+1.059,.192,.768,.662,0x347de1,M.studyGlass)
    }
    b.cub(p,0,top+2.411,.176,5.513,.118,.246,china,M.panel)
    b.cub(p,0,top+.598,.176,5.485,.095,.204,0xe0e2dc,M.metal)
  }
  for(const s of [-1,1]){
    const side=g.sub(s*(w/2-.086),-d/2,-s*west)
    if(s<0){porchWindows(ctx,side);continue}
    partition(ctx,side,d,.172,0,ceiling,china,M.smallTile)
    for(let j=0;j<7;j++){
      const x=3.684+3.772*j,a=side.sub(-s*(x-d/2),.091)
      const sill=y+.188+Math.max(0,x-8)*.052
      // Sills climb with the tiers but all curtain boxes stop at
      // the same head height, including the last one by the back wall.
      const head=ceiling-.389
      place(ctx,'lecture100:window',a,sill,sideWindow,68,.79,(head-sill)/3.269,1,false)
      ctx.site.block(...a(0,.141),3.346,.29,a.a,'prop',head)
    }
    for(let i=0;i<4;i++){
      const p=side.sub(s*(5.57+7.544*i-d/2),.117)
      b.cub(p,0,2.55,0,.629,4.373,.379,china,M.hallWall)
      b.cub(p,0,3.971,.27,.267,.451,.179,0x686e70,M.metal)
      b.face(p,0,3.971,.37,.239,.416,0x373d42,M.perforated)
    }
  }
}

function lectern(ctx){
  const {b,site}=ctx,p=g.sub(0,-.217,Math.PI)
  b.cub(p,0,y+.079,.982,9.611,.158,1.966,0xe0d9bf,M.hallFloor)
  site.platform(...p(0,.982),9.611,1.966,p.a,y+.158)
  site.platform(...p(0,1.941),9.644,.106,p.a,y+.17)
  b.cub(p,0,y+.161,1.941,9.644,.019,.106,0x8a8d91,M.metal)
  b.cub(p,0,y+1.932,.109,9.236,2.474,.171,alloy,M.metal)
  for(const s of [-1,1]){
    b.face(p,s*2.308,y+1.95,.201,4.561,2.32,0x285953,M.panel)
    b.cub(p,s*2.308,y+.787,.256,4.592,.071,.145,0x959ea0,M.metal)
  }
  // Include the tray and the lowered projection screen at the front.
  site.block(...p(0,.17),9.236,.32,p.a,'prop',y+3.31)
  b.cub(p,0,y+3.271,.239,4.769,.137,.17,0x939798,M.metal)
  b.cub(p,0,y+2.086,.269,4.488,2.247,.039,0xf0f0ea,M.panel)
  const desk=p.sub(-2.88,1.28)
  b.cub(desk,0,y+.644,0,1.913,.971,.742,0x977f60,M.wood)
  b.cub(desk,0,y+1.136,0,2.073,.089,.839,0xd4bb84,M.wood)
  b.cub(desk,0,y+.699,.38,1.505,.542,.079,0xe6e2d8,M.panel)
  b.label(desk,.107,y+.712,.428,1.012,.217,'南京邮电大学',0x304787,{size:28})
  decal(b,desk,-.541,y+.714,.429,.207)
  b.cub(desk,-.418,y+1.221,.141,.39,.078,.333,0x525860,M.panel)
  b.cub(desk,-.418,y+1.383,.183,.048,.322,.056,0x323b46,M.metal)
  b.cub(desk,-.418,y+1.557,.183,.592,.357,.043,0x34383e,M.panel)
  site.block(...desk(),2.073,.852,desk.a,'prop',y+1.724)
  b.cub(p,0,4.485,7.521,.081,.519,.076,alloy,M.metal)
  b.cub(p,0,4.16,7.521,.72,.201,.647,0xefeee7,M.panel)
  b.cub(p,.195,4.155,7.171,.146,.132,.079,0x505962,M.glass)
}

export function largeStudy(ctx){
  const center=g.sub(0,-d/2),{b}=ctx
  slab(ctx,center,w,d,y,0xe0e5e7,M.hallFloor)
  zone(ctx.site,room,center,w,d,room.label,room.id).study=room
  // Inset the wash by the light map's falloff. The tiled arcade is dark
  // except for the two narrow patches cast by the classroom doors.
  pool(ctx,center,w-1.737,d-2.804,1.142)
  canopy(ctx,center,w+.48,d+.324,ceiling,ceiling+.409)
  b.cub(center,0,ceiling+.424,0,w+.61,.086,d+.445,alloy,M.metal)
  walls(ctx)
  for(const u of doors)entrance(ctx,u)
  lectern(ctx)
  tiers(ctx)
  for(let i=0;i<9;i++){
    const p=g.sub(0,-(2.041+3.211*i))
    for(let j=-2;j<=2;j++)luminaire(ctx,p.sub(j*3.717,0),ceiling,.852,true)
    if(i%2===1)for(let s of [-1,1])vents(b,p.sub(5.575*s,0),ceiling)
  }
}
