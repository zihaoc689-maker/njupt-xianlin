import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {annex,annexWidth,annexDepth,studies,oppositeStudies} from './teaching-plan.js'
import {partition,skirting,finish,canopy,pool,glassBank,highWindow,china,base,ink,west} from './teaching-kit.js'
import {schoolRow} from './teaching-study.js'
import {fireCase,bin,chalkboard,waterBay} from './teaching-objects.js'

// A second, smaller hall interrupts the wall along the east court. In
// the films the camera pans right into the hall, then passes the *end*
// of the classroom. A straight opening in the long gallery misses the turn.
const half=annexWidth*.5,r=annexDepth*.5
function paint(ctx,g,w,y,edge=true){
  partition(ctx,g.sub(0,-.081),w,.162,y,4.427)
  skirting(ctx.b,g,w,y,edge)
}

function entry(ctx,g,y,light,angle,swing=true){
  const wide=1.891
  const {b}=ctx
  glassBank(ctx,g,wide,y,y+2.432,light?0xa8b0b4:0x334782,wide-.016,swing,angle)
  b.cub(g,0,(4.369+y+2.435)/2,0,wide+.018,4.37-y-2.435,.177,china,M.hallWall)
  b.cub(g,0,y+.009,0,wide+.01,.019,.202,base,M.hallFloor)
  b.cub(g,0,y+2.557,.13,.379,.142,.047,0xab915b,M.metal)
  pool(ctx,g.sub(0,.604),wide+.23,1.726,.874)
}

// The external wall has four glazed sections and three solid piers. It
// is a window at the far end of the side hall, outside the through route.
function lobbyGlass(ctx,end,y){
  const {b,clear,site}=ctx
  const edge=half-.05
  for(const s of [-1,1]){
    for(const u of [3.043,edge])partition(ctx,end.sub(u*s,-.051),u===edge?.231:.407,.337,y,4.438)
    for(const [u,w,n] of [[1.581,2.543,3],[3.946,1.431,2]]){
      const q=end.sub(s*u,0)
      for(const v of [0,2.359,3.182])b.cub(q,0,y+v,-.028,w,.073,.127,0x47535d,M.metal)
      for(let i=0;i<=n;i++)b.cub(q,w*(i/n-.5),y+1.588,-.027,.061,3.157,.114,0x495262,M.metal)
      clear.face(q,0,y+1.601,-.026,w-.066,3.083,0x66778c,M.clear)
      b.cub(q,0,y+.996,0,w,.066,.055,0x8595a0,M.metal)
      if(n===3)b.cub(q,.413*s,y+1.183,.044,.036,.481,.054,alloy,M.metal)
    }
  }
  partition(ctx,end.sub(0,-.052),.661,.344,y,4.44)
  b.cub(end,0,4.021,-.067,annexWidth,.698,.343,china,M.hallWall)
  b.cub(end,0,y+.012,-.054,annexWidth,.082,.403,base,M.granite)
  b.cub(end,0,y+1.679,.131,.214,.29,.04,0xb37434,M.panel)
  b.cub(end,0,y+1.679,.159,.174,.232,.022,0xf1d397,M.panel)
  site.block(...end(),annexWidth,.191,end.a,'wall',4.015)
  pool(ctx,end.sub(0,.238),annexWidth,1.542,.118)
}

// Pale rectangular tops with round metal feet and several items left
// along the wall of building 4. The video shows no seats in this row.
function sideTables(ctx,g,y){
  const {b,site}=ctx
  for(let i=0;i<5;i++){
    const p=g.sub(-half+.498,-1.743+i*1.711,west)
    b.cub(p,0,y+.735,0,1.678,.058,.739,0xd4c595,M.wood)
    b.cub(p,0,y+.607,-.174,1.527,.163,.04,0x51524c,M.metal)
    for(const s of [-1,1]){
      b.post(...p(s*.527,0),y+.041,y+.714,.062,0x323436,8,.061,M.metal)
      b.post(...p(s*.527,0),y+.009,y+.062,.256,0x353536,13,.199,M.metal)
    }
    site.block(...p(),1.68,.731,p.a,'prop',y+.771)
    if(i===0){
      b.cub(p,.279,y+.787,.122,.312,.047,.219,0x222831,M.canvas,.23)
      b.cub(p,.19,y+.822,.039,.426,.042,.214,0xd1b370,M.canvas,-.246)
      b.cub(p,.211,y+.858,.042,.156,.026,.124,0x343634,M.panel,-.223)
    }
    if(i===2||i===3){
      b.cub(p,.175,y+.857,-.015,.451,.197,.341,0x2e2c2e,M.canvas,.119)
      b.ball(...point(p,.182,y+.867,-.023),.31,.168,.219,0x272931,10,5,M.canvas)
      b.cub(p,.181,y+.867,.181,.256,.139,.066,0x343742,M.canvas)
      for(const s of [-1,1])b.rod(point(p,.189+s*.077,y+.986,-.013),point(p,.189,y+1.086,-.013),.017,ink,5)
    }
  }
}

function lobby(ctx,h){
  const {b,site}=ctx,y=h.level,f=annex(h),g=f.sub(0,r)
  finish(ctx,h,g,annexWidth,annexDepth,h.name+' · 侧厅','lobby'+h.id,h.id===4?.24:h.id===3?.371:.486)
  canopy(ctx,g,annexWidth,annexDepth,4.081,4.429)
  for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){
    const p=g.sub(i*3.171,j*4.512)
    const deep=j===0||!i
    b.cub(p,0,4.062,0,2.862,.05,4.083,0xb4b4ae,M.hallCeiling)
    b.cub(p,0,4.035,0,2.448,.044,3.631,0xe5e5df,M.hallCeiling)
    for(const s of [-1,1]){
      b.cub(p,1.513*s,3.946,0,.144,.285,4.489,china,M.hallWall)
      b.cub(p,0,3.941,2.186*s,3.063,.292,.165,china,M.hallWall)
      b.cub(p,1.387*s,4.012,0,.162,.162,4.198,china,M.hallWall)
      b.cub(p,0,4.012,2.051*s,2.715,.162,.17,china,M.hallWall)
    }
    if(deep){
      b.cub(p,0,4.004,0,.593,.057,.593,0xd1d3d3,M.metal)
      b.cub(p,0,3.964,0,.533,.027,.531,0xbcc3c1,M.panel)
    }
  }
  const pier=f.sub(.104,.536)
  b.cub(pier,0,2.278,0,.585,3.578,.588,china,M.hallWall)
  b.cub(pier,0,y+.091,0,.637,.18,.642,base,M.metal)
  b.cub(pier,0,y+.004,0,.965,.009,.977,base,M.hallFloor)
  site.block(...pier(),.643,.648,pier.a,'column',4.081)
  lobbyGlass(ctx,g.sub(0,r-.127,Math.PI),y)
  if(h.id===4)sideTables(ctx,g,y)
}

function front(ctx,plan){
  const {b}=ctx,{g,offset,h,extra}=plan,y=h.level,dir=extra?-1:1
  const door=g.sub(offset,r-.086)
  let start=-r
  for(const u of [...plan.doors,r+.9455]){
    const width=u-.9455-start
    const q=g.sub(start+width/2,r-.001)
    paint(ctx,q,width,y,false)
    skirting(b,q.sub(0,-.165,Math.PI),width,y,false)
    if(u<r)entry(ctx,g.sub(u,r-.086),y,h.id===2&&!extra&&u===offset,1.244,!plan.leaves.doors.includes(u))
    start=u+.9455
  }
  if(h.id!==4&&!extra)chalkboard(b,door.sub(-1.954,.084),y,.847)
  const gallery=annex(h).sub(dir*(half+r),-.149,Math.PI)
  const open=h.id===4
  if(open){
    const gap=4.108*dir
    for(const s of [-1,1]){
      const w=r-.9455-s*gap
      paint(ctx,gallery.sub(gap+s*(.9455+w/2),0),w,y)
    }
    entry(ctx,gallery.sub(gap,-.067),y,false,1.385)
  }else paint(ctx,gallery,annexDepth,y)
  fireCase(ctx,gallery.sub(dir*5.937,0),y)
  // The east bay already opens into the main hall. Its first transom
  // belongs to the hall, well beyond the square pier at the corner.
  const east=h.id===3?extra:!extra
  for(let u of east?[.591]:[-2.977,.591])highWindow(ctx,gallery.sub(u*dir,.004),y,false,1.033,true)
  const opposite=g.sub(dir*(r-.18),0,-dir*west)
  paint(ctx,opposite,annexDepth,y,false)
  for(let i=-1;i<=1;i++){
    const q=opposite.sub(i*3.952,0)
    b.cub(q,0,y+1.957,.077,3.376,2.505,.119,0x52637b,M.metal)
    b.face(q,0,y+1.958,.145,3.204,2.387,0xa8bad3,M.studyGlass)
    b.cub(q,0,y+1.942,.158,.044,2.404,.078,alloy,M.metal)
    b.cub(q,0,y+2.535,.152,3.217,.046,.069,alloy,M.metal)
    for(let k=0;k<8;k++)b.cub(q,.855+k*.109,y+1.852,.217+(k%2)*.071,.132,2.992,.102,k%2?0x6377af:0x465f99,M.canvas)
  }
  // At the very oblique angle from the lobby, the rear door frames
  // the final fold of the blue curtain, rather than a blank reveal.
  if(!extra||h.id===3){
    const last=opposite.sub(dir*6.044,0)
    b.cub(last,0,y+1.731,.073,1.097,3.017,.116,0x556489,M.metal)
    for(let j=-4;j<=4;j++){
      const fold=j%2===0
      b.cub(last,j*.119,y+1.73,fold?.183:.227,.143,2.957,.054,
        fold?0x7288cd:0x8bb0f1,M.studyGlass,fold?.257:-.224)
    }
    // Light transmitted through this door leaves a narrow cool patch
    // at the far end of the otherwise warm lobby floor.
    const side=g.sub(dir*5.492,r+.124)
    pool(ctx,side,1.653,1.447,.706,2)
    pool(ctx,side.sub(.226*dir,1.217),.789,1.663,.429)
  }
  b.cub(opposite,0,y+3.331,.294,13.19,.146,.482,china,M.panel)
  const rear=g.sub(0,-r+.177)
  paint(ctx,rear,annexDepth,y,false)
  b.cub(rear,0,y+2.884,.022,11.312,.641,.031,0xb3352d,M.canvas)
  b.label(rear,0,y+2.89,.047,8.991,.398,'厚德    弘毅    求是    笃行',0xf5e6ce,{size:39})
  b.cub(rear,0,y+2.216,.037,.293,.264,.068,0x696c72,M.metal)
  b.face(rear,0,y+2.222,.074,.249,.221,china,M.panel)
  const p=rear.sub(0,0,.534)
  b.cub(rear,0,y+2.263,.085,.009,.087,.019,0x343433,M.metal)
  b.cub(p,-.023,y+2.223,.074,.099,.009,.019,0x343433,M.metal)
}

function platform(ctx,{g,h,extra}){
  const {b,site}=ctx,y=h.level,s=extra?-1:1
  // Chamfered timber edge just to the right of the open leaves at 78.8 s.
  const face=g.sub(s*1.106,6.621,Math.PI)
  b.cub(face,0,y+1.774,.046,6.212,1.951,.146,0x9a9a91,M.metal)
  b.face(face,0,y+1.774,.123,6.068,1.797,0x325a4c,M.panel)
  b.cub(face,0,y+1.839,.166,3.618,1.965,.077,china,M.panel)
  b.cub(face,0,y+2.879,.144,3.805,.167,.244,0x797e83,M.metal)
  b.cub(face,0,y+.824,.133,6.24,.051,.173,alloy,M.metal)
  b.cub(face,0,y+.077,1.007,6.392,.154,2.206,0x977048,M.wood)
  b.cub(face,0,y+.158,1.007,6.251,.013,2.066,0xd8c8a7,M.wood)
  for(let t of [-1,1]){
    b.cub(face,3.249*t,y+.077,.833,.134,.154,1.872,0xa07c57,M.wood)
    b.cub(face,3.186*t,y+.077,1.927,.098,.154,.363,0x896b4a,M.wood,.426*t)
  }
  site.platform(...face(0,1.007),6.489,2.203,face.a,y+.165)
  b.cub(face,-.841*s,y+.631,1.186,1.76,.937,.739,0xac7950,M.wood)
  b.cub(face,-.841*s,y+1.139,1.186,1.891,.137,.872,0xd0ab7b,M.wood)
  b.cub(face,-.841*s,y+1.231,1.193,.478,.047,.258,0x35383f,M.metal)
  site.block(...face(-.841*s,1.186),1.924,.861,face.a,'prop',y+1.27)
}

function room(ctx,plan){
  const {b,site}=ctx,{h,g,id,label,extra}=plan,y=h.level
  const space=finish(ctx,h,g,annexDepth,annexDepth,label,id,h.id===3?.843:.946)
  space.study=plan
  canopy(ctx,g,annexDepth,annexDepth,4.215,4.427)
  front(ctx,plan)
  platform(ctx,plan)
  for(let n=0;n<7;n++)for(let k=-1;k<=1;k++){
    const f=g.sub(k*4.207,2.588-n*1.23,Math.PI)
    const size=k?.763:1
    place(ctx,'school:class-row',f,y,schoolRow,46,size,1,1,false)
    site.block(...f(0,.205),3.43*size,.807,g.a,'prop',y+.884)
    for(let j=-2;j<=2;j++){
      const [x,z]=f(j*.662*size,.357)
      const reading=!extra&&n>=3&&j!==-2&&j!==2&&
        (h.id===2&&((k===1&&j===0&&n!==4)||(k===0&&(n===3&&j===-1||n===5&&j===1)))||
        h.id===4&&n===6&&k===0&&j===0)
      ctx.seats.push({x,z,y:y-.002,a:g.a,inside:true,sideClass:true,reading})
      if(reading){
        b.cub(f,j*.662*size,y+.771,0,.293,.022,.235,0xf8f2e6,M.panel,.088)
        b.cub(f,j*.662*size+.11,y+.79,.039,.015,.012,.128,0x354372)
        b.cub(f,j*.662*size-.193,y+.785,.059,.088,.045,.131,0x596d81,M.canvas)
      }
    }
  }
  for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
    const q=g.sub(i*2.517,j*3.923)
    b.cub(q,0,3.997,0,1.857,.086,.299,0x969897,M.metal)
    for(const s of [-1,1]){
      b.cub(q,s*.648,4.117,0,.023,.238,.022,alloy,M.metal)
      b.cub(q,0,3.921,s*.067,1.755,.067,.089,0xfffbf0,M.schoolLight)
    }
    pool(ctx,q,1.664,.222,.89,1)
  }
  const projector=g.sub(0,2.299)
  b.cub(projector,0,3.937,0,.061,.572,.061,alloy,M.metal)
  b.cub(projector,0,3.651,0,.621,.152,.436,0xd4d5cf,M.metal)
  b.cub(projector,-.179,3.651,.226,.119,.098,.058,0x333740,M.glass)
  for(let s of [-1,1]){
    const q=g.sub(s*3.484,2.198)
    b.cub(q,0,3.852,0,.051,.691,.043,alloy,M.metal)
    b.cub(q,0,3.59,0,.411,.273,.211,0x46494a,M.metal,.187*s)
  }
}

export function classroomLobby(ctx,h){
  lobby(ctx,h)
  room(ctx,studies[h.id-2])
  const g=annex(h),y=h.level
  room(ctx,oppositeStudies[h.id-2])
  const left=h.id===3?1:-1
  if(h.id!==3){
    // In both return shots the bins are at the floor change, directly
    // under the last column. 4 has the downpipe tied into the red tape.
    const {b}=ctx,p=h.f.sub(-47.732,9.578)
    bin(ctx,p.sub(.346,.609),y)
    if(h.id===2){
      bin(ctx,p.sub(-.159,.623),y)
      b.cub(p,-.326,y+1.167,.014,.057,.281,.262,0x66717c,M.metal)
      b.cub(p,-.359,y+1.167,.014,.022,.219,.212,0xbabcb7,M.panel)
    }else{
      const tube=p.sub(-.376,.076)
      b.post(...tube(),y,3.806,.06,0xe6e4d7,10,.061,M.metal)
      for(const t of [.116,.593,.741,1.866,2.734])
        b.post(...tube(),y+t,y+t+.048,.076,alloy,9,.076,M.metal)
      b.post(...tube(),y+1.139,y+1.211,.079,0x9c2f34,9,.079,M.panel)
      b.rod(point(tube,0,y+.662,0),point(tube,.186,y+.714,0),.046,0xb6bab2,8)
      chalkboard(b,h.f.sub(-52.818,13.158,Math.PI),y,.676)
    }
    const strip=h.f.sub(-47.414,11.348,Math.PI/2)
    b.cub(strip,0,y+.006,0,3.697,.018,.192,base,M.hallFloor)
    const camera=h.f.sub(-47.966,12.838,-1.143)
    b.cub(camera,0,3.625,0,.103,.307,.123,alloy,M.metal)
    b.cub(camera,0,3.431,0,.177,.153,.315,0xd2d1cc,M.metal)
    b.cub(camera,0,3.43,.161,.139,.123,.018,0x353e48,M.metal)
    b.rod(point(camera,0,3.43,.163),point(camera,0,3.43,.192),.046,0x14212c,9)
  }else{
    const p=g.sub(-14.226,-3.325)
    bin(ctx,p,y)
    ctx.b.cub(p,0,y+.667,.019,.374,.231,.299,0xbfc1b6,M.canvas,.134)
    ctx.b.cub(p,.067,y+.773,.028,.142,.084,.122,0x53656b,M.canvas)
  }
  waterBay(ctx,g.sub(12.322*left,-5.191),y,left,h.id,false)
  bin(ctx,g.sub(8.715*left,-3.469),y)
}
