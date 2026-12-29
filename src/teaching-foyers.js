import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy,pinboard,stoneSteps} from './route-facade.js'
import {rails,notice} from './teaching-wing.js'
import {names,westNames,westernPassage,westInset} from './teaching-plan.js'
import {pillar,canopy,finish,skirting,partition,blueDoor,luminaire,west,exitPanel,base,china,pool,glassBank} from './teaching-kit.js'
import {westScreen,westStairs,fireDoor} from './teaching-boya.js'
import {fourthHonours} from './teaching-displays.js'
import {westExhibit} from './teaching-zhixing.js'
import {coolers,bin,noBikes,chalkboard,classArrow,bench,mirror,caution,fireCase,discussion} from './teaching-objects.js'

function clock(b,g){
  b.cub(g,0,0,0,.694,.593,.133,0x1b1e21,M.schoolDoor)
  const uv=b.atlas.draw('school:dial',136,136,(p,w,h)=>{
    p.fillStyle='#efefe7';p.fillRect(0,0,w,h)
    p.translate(w/2,h/2)
    p.fillStyle='#1d2027'
    for(let i=0;i<60;i++){
      p.fillRect(-1,-62,i%5?1:4,i%5?2:10)
      p.rotate(Math.PI/30)
    }
    p.rotate(-.43);p.fillRect(-3,-44,6,53);p.rotate(-1.83);p.fillRect(-4,-33,8,42)
    p.fillStyle='#9d392a';p.rotate(.46);p.fillRect(-1,-51,2,59)
  })
  b.face(g,0,0,.068,.605,.517,0xffffff,M.sign,1,1,uv)
}

// An exposed upper gallery around a 2-storey void. Keep the back and both
// returns open at eye level. The lobby here faces east, into Dingxin Avenue.
export function atrium(ctx,h,q,level,bright=false){
  const {b}=ctx,top=bright?8.94:8.44
  const w=bright?6.94:6.21,d=4.468
  for(const s of [-1,1]){
    const side=q.sub(s*(13.325+w)/2,0,-s*west),end=q.sub(0,s*(d+8.52)*.5,s<0?0:Math.PI)
    for(const [edge,a,depth] of [[side,17.04,13.325-w],[end,w*2,8.52-d]]){
      canopy(ctx,edge,a,depth,level-.683,level)
      const lip=edge.sub(0,depth/2)
      b.cub(lip,0,level-.435,0,a+.099,.967,.159,0xdbdedb,M.panel)
      b.cub(lip,0,level+.033,.093,a,.074,.09,alloy,M.metal)
      b.near(71,()=>rails(b,lip.sub(0,-.067),level+.047,a,Math.ceil(a/1.37)))
      for(let u of [-.317,0,.317]){
        if(bright||s===1)luminaire(ctx,edge.sub(a*u,-.073),level-.686,bright?.88:.23,true)
        b.cub(edge,a*u,top-.098,0,.697,.07,.699,bright?0xffffff:0xe8e9e6,bright?M.schoolLight:M.panel)
      }
    }
    // The edge of the double-height flag hall is a clear span. No piers
    // interrupt the sight lines from its carpet to the side galleries.
    if(!bright)for(let z of [-d,d])pillar(ctx,q.sub(s*w,z),h.level,top,.666)
    // The outer classrooms overlook the upper gallery.
    const lining=q.sub(10.77*s,0,-s*west)
    b.cub(lining,0,(top+level)/2,.013,16.95,top-level,.047,china,M.hallWall)
    for(let u of [-5.191,0,5.191])b.face(lining,u,level+1.88,.039,3.463,2.37,0x7992a2,M.window,3)
    for(let u of [-.5,.5])b.cub(q,s*w,top-.257,u*d*2,.774,.693,.839,0xc6c8c6,M.panel)
  }
  b.cub(q,0,top+.006,0,26.638,.184,17.003,china,M.hallCeiling)
  for(let j=-2;j<=2;j++){
    const u=j*w*.5
    b.cub(q,u,top-.203,0,.279,.419,8.99,0xc9cac9,M.panel)
    if(j===2)continue
    for(const v of [-2.845,0,2.845]){
      b.cub(q,u+w*.25,top-.224,v,2.96,.231,.168,0xd9dad7,M.panel)
      if(bright)luminaire(ctx,q.sub(u+w*.25,v+1.271),top-.096,.75,true)
    }
  }
}

function seal(b,g,y){
  const uv=b.atlas.draw('school:ai',192,192,(p,w,h)=>{
    p.translate(96,96)
    p.fillStyle='#243d84'
    p.beginPath();p.arc(0,0,95,0,Math.PI*2);p.fill()
    p.fillStyle='#f7f8f6';p.beginPath();p.arc(0,0,67,0,Math.PI*2);p.fill()
    p.strokeStyle='#243d84'
    p.fillStyle='#243d84';p.textAlign='center'
    p.font='bold 83px Georgia';p.fillText('AI',0,32)
    p.lineWidth=2
    p.beginPath();p.arc(0,0,63,0,Math.PI*2);p.stroke()
    p.font='bold 14px sans-serif';p.fillStyle='#f7f8f6'
    const text='SCHOOL OF ARTIFICIAL INTELLIGENCE  ·  NJUPT  ·  '
    for(const c of text){p.fillText(c,0,-75);p.rotate(2*Math.PI/text.length)}
  })
  b.face(g,0,y,.08,1.005,1.005,0xffffff,M.sign,1,1,uv)
}
function soffit(b,q,y,x,width,top,depth){
  const l=x-width*.5,r=x+width*.5
  const bottom=(u,t,h=0)=>point(q,u,y+top-(top-1.607)*t/depth+h,-t)
  b.quad(bottom(l,0),bottom(l,depth),bottom(r,depth),bottom(r,0),china,M.panel)
  for(const [u,t,v] of [[l,depth,0],[r,0,depth]])
    b.quad(bottom(u,t),bottom(u,v),bottom(u,v,.255),bottom(u,t,.255),0xbec1bf,M.panel)
  b.cub(q,x,y+top+.114,-.005,width,.229,.035,china,M.panel)
}
function entranceStair(ctx,g,y,side,hand){
  const {b,site}=ctx
  // Above the landing the next flight returns over the first. The stair
  // opening is recessed into the wing, just beyond the last blue door.
  const q=g.sub(side*4.633,.012)
  for(const s of [-1,1]){
    partition(ctx,q.sub(s*1.914,-2.589),.119,5.229,y,4.461)
    b.cub(q,s*1.842,y+.091,-2.557,.044,.176,5.19,base,M.metal)
  }
  partition(ctx,q.sub(0,-5.061),3.87,.216,y,4.377)
  b.cub(q,0,4.363,-2.516,3.851,.208,5.068,china,M.hallCeiling)
  for(let j=0;j<12;j++){
    const t=j*.294+.153,h=(j+1)*.151
    b.cub(q,hand*.926,y+h/2,-t,1.788,h,.297,0xb3b5b2,M.granite)
    b.cub(q,hand*.926,y+h-.012,-t+.146,1.803,.036,.052,0x6f7174,M.granite)
    b.cub(q,-.929*hand,y+3.698-h,-t,1.808,.166,.299,0xaaaead,M.granite)
    if(j%2===0)b.post(...q(.014,-t),y+h-.09,y+h+.891,.024,alloy,6,.024,M.metal)
  }
  b.cub(q,0,y+1.71,-4.217,3.791,.205,1.493,0xa8abab,M.granite)
  for(let j=0;j<4;j++){
    const k=j*.214
    b.rod(point(q,.019,y+.298+k,-.051),point(q,.019,y+2.152+k,-3.578),
      j===3?.043:.016,j===3?0x705036:alloy,7)
  }
  b.cub(q,0,y+.003,-1.808,3.753,.031,3.623,0xc0c1bc,M.granite)
  site.block(...q(0,-2.321),3.82,4.712,0,'wall',4.42)
  pool(ctx,q.sub(0,-2.287),3.809,5.146,.475)
  // A continuous plaster soffit under the return flight. The lower
  // landing of 2 and 3 faces the blank recess, without the red cabinet.
  soffit(b,q,y,-.929*hand,1.846,3.419,3.526)
  b.cub(q,0,y+.101,-4.937,3.675,.206,.039,base,M.metal)
  if(hand>0)b.cub(q,-.836,y+.292,-1.248,.611,.573,.269,0x873127,M.schoolDoor)
}
// Two sliding panes in each high opening. The ends of the curtains show
// which way we are facing on the walk back out of the hall.
function foyerWindow(b,q,y,w,left=0,right=0){
  const t=y+2.398,frame=0x59616c,a=w*.25,d=a-.048
  b.cub(q,0,t,.031,w,.737,.066,frame,M.metal)
  for(const s of [-1,1]){
    const x=a*s,curtain=s<0?left:right
    const edge=x+s*d,cut=edge-s*d*2*curtain
    if(curtain<1){
      const clear=d*2*(1-curtain),u=cut-s*clear/2
      b.face(q,u,t,.071,clear,.64,0xf2eee0,M.studyGlass)
      b.cub(q,u,t-.209,.075,clear,.012,.009,0xc1c3b8,M.metal)
      if(s<0)b.face(q,x-d*.68,t-.217,.082,.068,.192,0xc0bdab,M.studyGlass)
    }
    if(curtain>0){
      b.face(q,(edge+cut)/2,t,.078,d*2*curtain,.64,0x7881c8,M.studyGlass)
      b.cub(q,cut,t,.082,.017,.641,.012,0x595f9f,M.canvas)
    }
    b.cub(q,s*.021,t,.082,.023,.675,.052,frame,M.metal)
    b.cub(q,s*.012,t-.011,.12,.024,.126,.024,alloy,M.metal)
  }
  b.cub(q,0,t-.354,.089,w+.062,.038,.109,0xb3b5b1,M.metal)
}
function classroomWall(ctx,id,q,y,north){
  const {b}=ctx,two=id===2
  if(north){
    if(two){
      foyerWindow(b,q.sub(-7.225,0),y,1.464,0,.58)
      chalkboard(b,q.sub(-7.239,0),y,.677)
      for(const x of [-5.884,-4.162,1.416])
        blueDoor(ctx,q.sub(x,0),y,false,'',true,x>0?0x506984:0x232b42,.895)
      foyerWindow(b,q.sub(-2.338,0),y,2.103,.839,.109)
      foyerWindow(b,q.sub(-.083,0),y,2.064,.831,0)
      chalkboard(b,q.sub(.175,0),y,.67)
      for(const x of [-5.884,1.416])b.cub(q,x,y+2.403,.03,.384,.138,.049,0x9b906e,M.metal)
    }else{
      foyerWindow(b,q.sub(-6.578,0),y,1.929,.352,0)
      foyerWindow(b,q.sub(-3.125,0),y,1.929,0,.246)
      foyerWindow(b,q.sub(.287,0),y,1.929,1,1)
      b.cub(q,2.45,y+1.449,.041,.228,.263,.082,0x8399bf,M.metal)
      pool(ctx,q.sub(-1.178,1.521),14.056,3.553,.559)
    }
    classArrow(b,q.sub(two?2.287:1.876,0),y+.144,'教室',false)
  }else{
    foyerWindow(b,q.sub(3.094,0),y,2.265,two?.181:.383,two?.381:.294)
    foyerWindow(b,q.sub(6.318,0),y,2.246)
    if(two){
      b.cub(q,-2.255,y+1.587,.087,.247,.352,.179,0x647c9e,M.metal)
      b.face(q,-2.26,y+1.616,.185,.144,.147,0xc1ced3,M.panel)
    }else{
      blueDoor(ctx,q.sub(.639,0),y,false,'',true)
      classArrow(b,q.sub(-.373,0),y+.154,'教室',true)
    }
  }
}

function aiWall(ctx,g,y){
  const {b}=ctx,c=0x273d85
  for(const x of [-7.094,-5.135,1.46]){
    const right=x>0,q=g.sub(x,0)
    blueDoor(ctx,q,y,right,'',!right,right?0x466193:0x202e47,right?.585:1)
    // Paired vision strips in the dark leaves. The first has a brass
    // number plate, the middle one has a notice taped below the pane.
    if(!right){
      b.cub(q,0,y+1.635,.092,.37,.775,.057,0x202e47,M.schoolDoor)
      for(const s of [-1,1]){
        b.cub(q,.196*s,y+1.633,.118,.183,.625,.041,0x222836,M.metal)
        b.face(q,.196*s,y+1.631,.141,.148,.592,0xf4eee3,M.studyGlass)
      }
      if(x< -6)b.cub(q,0,y+2.398,.024,.277,.126,.043,0x908767,M.metal)
      else{
        b.cub(q,-.753,y+2.142,.021,.359,.168,.038,0xb7a16f,M.metal)
        b.cub(q,.194,y+1.185,.087,.306,.173,.019,0xe2dfd0,M.panel)
        for(const v of [1.224,1.188,1.151])b.face(q,.194,y+v,.099,.216,.009,0x6e6c65,M.panel)
      }
    }else{
      b.cub(q,.779,y+2.115,.027,.38,.167,.039,0xd6be48,M.metal)
      b.cub(q,0,y+2.419,.023,.286,.131,.041,0x938666,M.metal)
      b.cub(q,0,y+1.169,.19,.044,.417,.043,0x242d41,M.metal)
    }
  }
  g=g.sub(-2.092,0)
  for(const x of [-1.184,1.441]){
    b.cub(g,x,y+2.339,.049,2.173,.668,.095,0x525966,M.metal)
    for(let s of [-1,1]){
      const u=x+s*.527
      if(x<0)b.face(g,u,y+2.34,.103,.979,.566,0xfaf3e7,M.studyGlass)
      else{
        const sash=g.sub(u,0)
        const p=(a,d)=>point(sash,.489*a,y+2.61-.541*d,.113+.145*d)
        b.quad(p(-1,1),p(1,1),p(1,0),p(-1,0),0x333e51,M.studyGlass)
        for(const side of [-1,1])b.rod(p(side,1),p(side,0),.024,alloy,5)
        b.cub(sash,0,y+2.07,.261,1.026,.036,.037,0x444f65,M.metal)
      }
    }
  }
  const t=y+1.058
  b.tri(point(g,-2.529,y+.026,.043),point(g,-1.684,t,.043),point(g,-2.529,y+2.19,.043),c)
  b.face(g,.648,t,.056,4.866,.083,c)
  seal(b,g.sub(-.528,0),t+.119)
  b.face(g,-2.854,y+1.244,.152,.328,.228,0xe9e4d3,M.panel)
  classArrow(b,g.sub(4.357,0),y+.174,'教室',false)
  b.label(g,1.163,t+.336,.061,2.299,.362,'人工智能学院',c,{size:44})
  b.label(g,1.079,t-.156,.062,2.126,.147,'School of Artificial Intelligence',c,{size:21,space:.003})
}

function display(ctx,h,g){
  const {b}=ctx,y=h.level
  partition(ctx,g.sub(0,-.369),7.073,.742,y,4.59,china,M.panel)
  b.cub(g,0,2.36,.024,5.424,2.885,.068,0x2a3134,M.metal)
  b.face(g,0,2.36,.062,5.334,2.817,0x242528,M.panel)
  for(const s of [-1,1]){
    const column=g.sub(3.821*s,-.097)
    pillar(ctx,column,y,8.44,.754,.793)
    if(h.id<=3&&s>0){
      b.cub(column,0,2.366,.411,.479,1.014,.02,0xa2def0,M.panel)
      b.label(column,0,2.712,.427,.344,.084,'温馨提示',0xa43529,{size:20})
      for(let j=0;j<7;j++)b.cub(column,-.03,2.553-j*.067,.425,.329-j%3*.052,.013,.01,0x486172,M.panel)
    }else notice(b,column,0,2.387,.401,s>0?1:2)
    b.cub(g,3.007*s,1.89,.052,.139,.381,.067,alloy,M.metal)
  }
  place(ctx,'school:clock',g.sub(0,.179),4.218,clock,68,1,1,1,false)
}

export function eastHall(ctx,h){
  const {b,site}=ctx,y=h.level,g=h.door,center=g.sub(0,-7.498)
  finish(ctx,h,center,26.64,16.962,names[h.id],'lobby'+h.id,h.id===4?.319:.206,true)
  pool(ctx,g.sub(0,-11.813),9.047,1.653,.468)
  if(h.id===4)pool(ctx,g.sub(0,-1.437),17.026,3.091,.559)
  for(let k of [-1,1])for(let j of [-1,1]){
    b.cub(center,k*4.966,y+.003,j*3.873,.812,.011,.811,0x3b3c3c,M.hallFloor)
    b.cub(center,k*8.744,y+.003,j*3.873,.812,.011,.811,0x3b3c3c,M.hallFloor)
  }
  stoneSteps(ctx,g.sub(0,1.791),18.598,1.616,.585,4,-.057)
  atrium(ctx,h,center,4.605)
  display(ctx,h,g.sub(0,-11.827))
  for(let s of [-1,1]){
    const post=g.sub(8.933*s,-.401)
    pillar(ctx,post,y,4.447,.862,.871)
    notice(b,post,0,y+1.433,.437,s<0?0:1)
    const railing=g.sub(s*11.247,.949)
    rails(b,railing,y,4.028,4)
    site.block(...railing(),4.036,.149,railing.a,'rail',y+1.12)
    const closing=g.sub(s*13.012,.037,west)
    rails(b,closing,y,1.802,2)
    site.block(...closing(),1.854,.149,closing.a,'rail',y+1.119)
    const entry=g.sub(2.928*s,-.377)
    pillar(ctx,entry,y,4.509,.741,.774)
    b.cub(entry,0,y+.005,0,1.043,.014,1.077,base,M.hallFloor)
    notice(b,entry,0,y+1.521,.393,s>0?3:1)
    const side=entry.sub(0,0,-s*west)
    b.label(side,0,y+1.529,.377,.294,.404,'禁烟',0xffffff,{size:26,fg:'#b23522',bg:'#f8eee5',vert:true})
    const c=g.sub(11.455*s,-.924,Math.PI)
    partition(ctx,c.sub(0,-.021),3.771,.148,y,4.424,china,M.smallTile)
    b.cub(c,0,2.344,.08,3.586,3.432,.079,0x95a5a6,M.glassBrick)
    b.cub(c,0,.633,.146,3.614,.183,.121,base,M.metal)
    // The wall is just inside the old wing face. Only the northern wall
    // of building 4 carries the blue AI band.
    const wall=g.sub(13.194*s,-7.96,-s*west)
    const chamber=wall.sub(-s*2.644,0)
    partition(ctx,chamber.sub(0,-.064),10.722,.128,y,4.409)
    skirting(b,chamber,10.686,y,false)
    partition(ctx,wall.sub(s*7.284,-.064),1.493,.128,y,4.409)
    entranceStair(ctx,wall,y,s,s===1&&h.id!==4?-1:1)
    if(h.id===4&&s===1)aiWall(ctx,wall,y)
    else classroomWall(ctx,h.id,wall,y,s===1)
    // The opposite bank is visible during the glance to the right at
    // the start of the loop. Six lit doors, in groups of three.
    coolers(ctx,g.sub(s*10.987,-1.586,Math.PI),y,h.id!==4||s>0)
    if(h.id===2||h.id===3&&s<0)bin(ctx,g.sub(s*8.474,-2.431),y)
    for(let z of [-3.355,-8.351,-13.347])luminaire(ctx,g.sub(s*10.062,z),3.916,.39)
  }
  b.cub(g,0,4.264,-.429,18.909,.627,.872,0xdcdedc,M.panel)
  if(h.id===2){
    mirror(ctx,g.sub(-12.739,-7.318,west-.097),y)
    discussion(ctx,h)
  }
  if(h.id===3){
    caution(ctx,g.sub(1.678,-2.852,.41),y)
    const sign=center.sub(6.21,-4.468)
    b.cub(sign,0,y+1.796,.343,.589,1.311,.018,0x91d4de,M.panel)
    b.label(sign,-.141,y+2.231,.356,.208,.074,'禁烟',0x9c3131,{size:29})
    for(let j=0;j<4;j++)
      b.cub(sign,0,y+1.512-j*.061,.356,.426,.012,.014,0xf0ece4,M.panel)
    for(const s of [-1,1]){
      b.cub(center,s*6.21,y+.007,0,.506,.009,9.86,0x676962,M.hallFloor)
      for(const v of [-4.468,4.468])b.cub(center,s*6.21,y+.012,v,.998,.012,1.001,base,M.hallFloor)
    }
  }
  if(h.id===3)b.label(g,0,4.756,.304,2.24,.46,'博雅楼',0x19527a,{size:47})
}

// Recessed stainless landing doors, two-part reveals and an illuminated
// indicator. This is a first-floor walk-through, there is no lift transition.
export function elevator(ctx,g,y){
  const {b}=ctx
  b.cub(g,0,y+1.187,.037,1.752,2.374,.132,0x36383d,M.metal)
  for(let s of [-1,1]){
    b.cub(g,.327*s,y+1.112,.112,.643,2.228,.071,0x96968e,M.metal)
    b.cub(g,.75*s,y+1.192,.158,.164,2.378,.179,0x606368,M.metal)
    b.cub(g,.606*s,y+1.093,.148,.095,2.149,.009,0x999c9d,M.metal)
  }
  b.cub(g,0,y+2.317,.162,1.66,.223,.183,0x5f6061,M.metal)
  b.cub(g,0,y+2.323,.253,.258,.143,.026,0x171820,M.metal)
  b.face(g,0,y+2.324,.27,.136,.123,0x494292,M.schoolLight)
  b.label(g,0,y+2.326,.274,.066,.108,'1',0xf0eeff,{size:23})
  b.cub(g,1.053,y+1.167,.057,.118,.401,.077,alloy,M.metal)
  b.face(g,1.053,y+1.281,.103,.079,.129,0x413666,M.panel)
  b.label(g,1.053,y+1.284,.108,.049,.095,'1',0xe0d0ff,{size:17})
  b.cub(g,1.053,y+1.102,.119,.054,.049,.046,0x555167,M.metal)
  notice(b,g,-1.174,y+1.48,.017,2)
  b.cub(g,0,y+.006,.298,1.68,.012,.302,0x86888c,M.metal)
}

// 29.9–31.9 s. The single door and lift are on the left while walking
// west. Looking back north, the green fire doors are on the right and
// the glazed exit to the second bridge is straight ahead.
export function westLiftTwo(ctx,h){
  const {b}=ctx,y=h.level,x=westernPassage
  const lobby=h.f.sub(x,-7.456),g=h.f.sub(x,-5.572,Math.PI)
  finish(ctx,h,lobby,5.14,3.987,'教二 · 西电梯厅','rear2',.741)
  canopy(ctx,lobby,5.14,3.987,3.614,4.518)
  partition(ctx,g.sub(0,-.074),5.144,.223,0)
  skirting(b,g.sub(0,.04),5.123,y)
  blueDoor(ctx,g.sub(-1.404,.046),y,false,'2-111',true,0x3a4c6d)
  elevator(ctx,g.sub(.894,.039),y)
  for(const s of [-1,1]){
    const edge=lobby.sub(2.482*s,0,-s*west)
    partition(ctx,edge,4.063,.182,0)
    skirting(b,edge.sub(0,.097),4.04,y)
    if(s>0){
      notice(b,edge,-.872,y+1.528,.102,1)
      notice(b,edge,.434,y+1.534,.103,2)
    }
  }
  luminaire(ctx,lobby,3.605,.784,true)
  const jamb=h.f.sub(x+2.581,-11.095,west)
  for(const s of [-1,1])b.cub(jamb,1.554*s,y+1.54,0,.137,3.116,.243,0x767b77,M.metal)
  b.cub(jamb,0,3.248,0,3.167,.737,.345,0x808582,M.metal)
  b.cub(jamb,0,y+.007,0,3.152,.014,.206,0x414745,M.hallFloor)
  const stair=h.f.sub(x+1.952,-15.188,-west)
  stairsBay(ctx,stair,y,3.867,'window',true)
  const door=stair.sub(1.013,0)
  fireDoor(ctx,door,y,0x779996)
  for(const [u,w]of [[2.215,.21],[-1.266,2.363]]){
    partition(ctx,stair.sub(u,-.068),w,.159,0,3.891)
    skirting(b,stair.sub(u,.021),w,y)
  }
  pool(ctx,stair.sub(0,-2.026),4.688,4.028,.11)
  pool(ctx,door.sub(0,.437),2.417,1.332,.198)
}

// 4, crossing the lift lobby heading west. The yellow corner belongs on
// the left, before the solid stretch opens onto the garden of rocks.
export function yellowCorner(ctx,h,panel){
  const {b}=ctx,y=h.level
  const edge=9.926,depth=edge-6.439,w=5.87
  const east=panel.sub(edge-4.616,.107),north=east.sub(0,0,west)
  partition(ctx,north.sub(w/2,-depth/2),w,depth,y,4.452)
  skirting(b,east.sub(-depth/2,0),depth,y,false)
  skirting(b,north.sub(w/2,0),w,y)
  // The glass partition continues south of the return wall.
  const span=edge-depth-.012
  glassBank(ctx,panel.sub(span/2-4.604,0),span,y,3.836,0xb5c0c1,0,false)
  const uv=b.atlas.draw('school:turn',74,283,(c,w,h)=>{
    c.translate(w*.52,h*.5);c.rotate(-Math.PI/2)
    c.font='900 68px Arial';c.textAlign='center';c.textBaseline='middle'
    c.fillStyle='#fffee8';c.fillText('TOILET',0,0,h)
  })
  for(const [q,s] of [[east,-1],[north,1]]){
    b.cub(q,s*.975,y+1.645,.014,2.018,2.96,.037,0xe5de64,M.panel)
    // One rotated word bends around the two faces.
    const half=uv.map((v,k)=>k%2?v:(v+uv[s<0?0:2])*.5)
    b.face(q,s*.181,y+1.387,.041,.444,2.332,0xffffff,M.sign,1,1,half)
  }
  const q=north.sub(1.143,0)
  b.cub(q,0,y+1.409,.08,.932,1.454,.135,0xc7b17f,M.wood)
  for(const s of [-1,1])b.rod(point(q,0,y+1.412+s*.716,.023),point(q,0,y+1.412+s*.716,.143),.464,0xc7b17f,21)
  for(const v of [1.184,1.692])b.cub(q,0,y+v,.19,.719,.049,.256,0xa08556,M.wood)
  for(let i=-1;i<=1;i++)b.cub(q,i*.102,y+1.844,.185,.092,.27,.107,[0xcb7337,0x95513c,0xe8e9b6][i+1],M.canvas,-i*.057)
  const icon=east.sub(-1.244,0)
  b.ball(icon.x+.078,y+1.919,icon.z,.029,.103,.103,0x595954,10,6)
  b.face(icon,0,y+1.59,.069,.216,.417,0x595954)
  for(const s of [-1,1])b.face(icon,s*.066,y+1.227,.069,.087,.303,0x595954)
  b.cub(north,2.343,y+1.451,.057,.148,.151,.084,0x932f26,M.metal)
  const windows=north.sub(4.332,0)
  b.cub(windows,0,y+1.533,.031,2.699,2.55,.062,alloy,M.metal)
  for(const u of [-.888,0,.888]){
    b.face(windows,u,y+1.582,.069,.822,2.356,0xb6bfbb,M.glassBrick)
    b.cub(windows,u,y+2.197,.094,.86,.054,.08,alloy,M.metal)
  }
}

export function stairsBay(ctx,g,y,top=3.78,guard=true,reverse=false){
  const hand=reverse?-1:1,sideDoor=guard==='side'
  const {b,site}=ctx
  // Two return flights seen from the bottom landing. The upper storeys
  // are outside this route. The landing rail closes off the stair volume.
  b.cub(g,0,y-.055,-2.12,4.476,.108,4.296,0xbbb6a6,M.hallFloor)
  b.cub(g,0,top+.16,-2.1,4.622,.342,4.23,china,M.panel)
  for(let s of [-1,1]){
    if(sideDoor&&s===hand){
      partition(ctx,g.sub(2.304*s,-3.353),.207,1.876,y,top+.03)
      b.cub(g,s*2.18,y+.103,-3.348,.09,.209,1.857,base,M.metal)
    }else{
      partition(ctx,g.sub(2.304*s,-2.14),.207,4.303,y,top+.03)
      b.cub(g,s*2.18,y+.103,-2.142,.09,.209,4.278,base,M.metal)
    }
  }
  partition(ctx,g.sub(0,-4.265),4.722,.186,y,top+.042)
  if(guard)b.cub(g,.995*hand,y+1.599,-4.153,1.85,2.803,.071,0x879598,M.glassBrick)
  else b.cub(g,.995*hand,y+.891,-4.152,2.199,1.77,.068,0x898989,M.hallWall)
  for(let j=0;j<11;j++){
    const h=.164*(1+j),v=-.166-j*.294
    b.cub(g,-1.05*hand,y+h*.5,v,2.134,h,.296,0x989a99,M.granite)
    b.cub(g,-1.05*hand,y+h-.056,v+.146,2.152,.107,.059,0xbebdb5,M.granite)
    b.cub(g,-1.05*hand,y+h+.003,v+.094,2.137,.008,.036,0x525354,M.metal)
    b.cub(g,1.11*hand,y+3.648-h,v,2.097,.216,.31,0xbec1bd,M.granite)
    if(j%2===0)b.post(...g(.025*hand,v),y+h-.14,y+h+.888,.027,alloy,7,.027,M.metal)
  }
  soffit(b,g,y,1.11*hand,2.105,3.351,3.25)
  b.cub(g,0,y+1.69,-3.686,4.41,.225,.911,0xaaa9a5,M.granite)
  for(const s of [-1,1]){
    const u=(-1.056+s*1.093)*hand
    if(guard||s>0)for(let i=0;i<3;i++)b.rod(point(g,u,y+.367+i*.334,.032),point(g,u,y+2.15+i*.334,-3.238),i===2?.046:.018,i===2?0x563c30:alloy,8)
  }
  if(sideDoor){
    site.platform(...g(0,-2.12),4.476,4.296,g.a,y)
    // The flat floor under the return flight also has its own door.
    // End the walkable patch where the headroom starts to fall away.
    site.block(...g(-1.072*hand,-2.054),2.368,4.118,g.a,'wall',top)
    site.block(...g(1.136*hand,-3.287),2.267,1.803,g.a,'wall',top)
  }else site.block(...g(0,-2.054),4.511,4.118,g.a,'wall',top)
  // Restrict movement at the first riser with a low guard rail.
  if(guard===true)b.rod(point(g,-2.126*hand,y+.79,0),point(g,.073*hand,y+.79,0),.027,alloy,7)
}

function exhibit(ctx,q,y,i){
  const {b}=ctx
  b.cub(q,0,y+1.1,0,1.061,2.187,.052,0xa94e35,M.metal)
  b.cub(q,0,y+.019,0,1.083,.036,.398,0x696867,M.metal)
  const uv=b.atlas.draw('school:expo'+i,135,280,(c,w,h)=>{
    c.scale(1.25,1.5)
    const gradient=c.createLinearGradient(0,0,25,193)
    gradient.addColorStop(0,'#eda561');gradient.addColorStop(.48,'#d57535')
    gradient.addColorStop(1,'#ac3f24')
    c.fillStyle=gradient;c.fillRect(0,0,108,187)
    c.strokeStyle='#f9b974';c.lineWidth=.5
    for(let j=0;j<10;j++){
      c.beginPath();c.moveTo(0,172+j*2.2);c.quadraticCurveTo(54,156+j*3,108,175+j);c.stroke()
    }
    c.fillStyle='#fff2d7';c.textAlign='left';c.font='6px Microsoft YaHei'
    c.fillText('南京邮电大学',13,11)
    c.strokeStyle='#ffeccd';c.strokeRect(5,5,5,6)
    c.fillStyle='#e9b672';c.fillRect(37,25,33,2.5)
    // The layout is visible, names and faces are not legible. Use
    // anonymous colour silhouettes and leave the last panel sparse.
    const count=[15,15,7,10][i]
    for(let k=0;k<count;k++){
        const x=18+(k%3)*35,y=53+Math.floor(k/3)*26
        c.fillStyle='#e3c48d';c.fillRect(x-9,y-9,18,19)
        c.fillStyle=['#a28c79','#768b9c','#836453'][(k+i)%3];c.fillRect(x-8,y-8,16,17)
        c.fillStyle='#eac4a1';c.beginPath();c.arc(x,y-2,3.7,0,6.284);c.fill()
        c.fillStyle=k%3?'#442f2e':'#242225';c.beginPath();c.arc(x,y-3,3.9,Math.PI,6.28);c.fill()
        c.fillStyle=['#2f414e','#783c26','#ead8b3','#3c302d'][k%4];c.beginPath();c.arc(x,y+9,7,Math.PI,6.28);c.fill()
        c.fillStyle='#efb960';c.fillRect(x-5,y+12,10,1)
    }
  })
  b.face(q,0,y+1.102,.03,1.055,2.176,0xffffff,M.sign,1,1,uv)
  ctx.site.block(...q(),1.076,.417,q.a,'prop',y+2.204)
}

// 44–50 s. The screen between the two gardens remains transparent.
// No columns interrupt the view across the middle to the south stair.
function fourthWest(ctx,h,g,y){
  const {b}=ctx
  const glass=g.sub(7.424,0,-west)
  glassBank(ctx,glass,11.579,y,3.854,0xb5c0c1,0,false)
  fourthHonours(b,glass,y)
  pool(ctx,glass.sub(2.151,.523),7.911,1.707,.458)
  for(const s of [-1,1]){
    const p=glass.sub(s*7.598,0)
    partition(ctx,p,3.637,.214,y,4.284,china,M.smallTile)
    skirting(b,p.sub(0,.119),3.608,y)
    const shift=s<0?-westInset:0
    const q=h.f.sub(-188.52,8.172*s+shift,s>0?Math.PI:0)
    stairsBay(ctx,q,y,3.89,false,s<0)
    const end=h.f.sub(-183.948,12.358*s,q.a)
    if(s<0)partition(ctx,end.sub(0,-westInset*.5-.086),4.158,westInset+.174,y)
    else partition(ctx,end.sub(0,-.086),4.158,.174,y)
    skirting(b,end,4.158,y,false)
    if(s<0)blueDoor(ctx,end.sub(1.243,0),y,false,'',false,0x314460)
    // Solid blue door with a scuffed bottom to the west of each stair.
    // Viewed from within the hall it is on the right at the southern end.
    const room=h.f.sub(-193.924,8.174*s+shift,q.a)
    partition(ctx,room.sub(0,-2.182),6.067,4.364,y)
    skirting(b,room,6.035,y,false)
    const door=room.sub(-s*1.532,.015)
    blueDoor(ctx,door,y,true,'',false,0x2d3b58,.741)
    b.cub(door,0,y+2.437,.022,.372,.159,.044,0x9f875d,M.metal)
    b.near(34,()=>{
      for(let k=0;k<46;k++){
        const x=Math.sin(k*21.545)*.553
        const ht=.287+.089*Math.sin(12.46*x)+.088*Math.cos(5.39*k)
        b.face(door,x,y+ht*.658,.079+k*.000071,.025+.044*(k%3),ht,k%3?0x627390:0x8391a2,M.panel)
      }
    })
    const side=q.sub(-s*2.422,-1.924,-s*west)
    if(s<0){
      // Just beyond the scratched blue door. The sign belongs inside
      // the stair on the return wall, alongside the descending handrail.
      const back=q.sub(-2.195,-1.015,west)
      noBikes(b,back,y)
      b.cub(back,-.512,y+1.289,.048,.115,.099,.091,0xa03126,M.metal)
      b.cub(back,-.747,y+1.358,.037,.192,.077,.051,0xded4b2,M.panel)
      b.rod(point(back,-.519,y+2.309,.013),point(back,-.519,y+2.309,.093),.078,0x973632,12)
      b.rod(point(back,-.853,y+3.116,.107),point(back,2.207,y+1.564,.107),.038,0x624439,9)
      rails(b,g.sub(-7.419,-6.464,west),y,2.951,3)
    }else{
      const panel=side.sub(-1.432,0)
      classArrow(b,panel.sub(1.852,0),y,'教室',false)
      b.cub(panel,1.857,y+1.032,.027,.261,.345,.061,0x9c3736,M.metal)
      b.face(panel,1.857,y+1.091,.059,.187,.153,0xf6dfce,M.panel)
      fireCase(ctx,side.sub(-1.037,.013),y)
      b.cub(side,1.214,y+1.637,.039,.681,.612,.057,0x857d6a,M.metal)
      b.face(side,1.214,y+1.636,.071,.627,.562,0xe1ddca,M.panel)
      for(let k=0;k<9;k++)b.face(side,1.217,y+1.811-.043*k,.081,k===8?.266:.549,.009,0x887d74,M.panel)
    }
    const rim=h.f.sub(-181.933,10.973*s)
    b.cub(rim,0,y+.007,0,.122,.019,3.103,base,M.hallFloor)
    b.post(...rim(-.107,.451*s),y+.013,y+.021,.146,0x4e4e45,12,.146,M.metal)
    b.post(...rim(-.107,.451*s),y+.021,y+.026,.116,0x777161,12,.116,M.drain)
    for(let x of [-189.54,-184.272])luminaire(ctx,h.f.sub(x,7.142*s),3.892,x< -186?.397:.592)
    luminaire(ctx,h.f.sub(-184.283,10.847*s),3.892,.571)
    pool(ctx,h.f.sub(-184.214,s*10.24),4.442,4.315,.567)
    pool(ctx,h.f.sub(-189.536,s*7.073),8.29,2.811,s<0?.618:.674)
    pool(ctx,q.sub(0,-1.735),4.549,3.484,s<0?.649:.628)
    if(s<0){
      pool(ctx,g.sub(-.449,-10.391),13.748,4.423,.523)
      luminaire(ctx,g.sub(.187,-10.747),3.89,.687)
      classArrow(b,end.sub(1.559,.012),y,'教室',true)
    }
    pool(ctx,g.sub(-6.274,4.8*s),2.561,3.192,s<0?.334:.08)
    if(s>0){
      // The bright spot on the tile is from the lamp under the beam
      // just left of the stair. The doorway side stays in shadow.
      const glow=h.f.sub(-186.181,6.191)
      luminaire(ctx,glow,3.626,1.139)
      pool(ctx,h.f.sub(-186.736,5.964),6.673,3.724,.775)
      pool(ctx,h.f.sub(-188.784,2.232),10.683,4.71,.298)
    }
    b.cub(g,0,3.765,s*6.193,14.979,.277,.438,0xe4e3db,M.hallCeiling)
    // Paired metal plates on the two tiled piers beside the west doors.
    const pier=g.sub(-6.968,s*4.262,west)
    pillar(ctx,pier,y,3.905,1.254,1.136)
    for(const u of [-.221,.221])b.cub(pier,u,y+1.274,.603,.229,.375,.068,0xaaa699,M.metal)
  }
  // Back-to-back tubular frames and a bench beside the north door.
  for(const s of [-1,1])bench(ctx,g.sub(-4.938,-4.293-westInset+s*.366,s<0?Math.PI:0),y,'tube')
  bench(ctx,g.sub(-4.219,-7.667-westInset),y,'tube')
  bench(ctx,g.sub(-6.951,6.307,west),y,true)
  const sign=g.sub(-6.172,5.515,west-.459)
  b.cub(sign,0,y+.356,-.102,.524,.731,.113,0x2e3234,M.metal)
  b.face(sign,0,y+.359,-.038,.447,.623,0xcab684,M.panel)
  ctx.site.block(...sign(),.576,.297,sign.a,'prop',y+.753)
  caution(ctx,g.sub(-6.457,-2.637,west+.21),y)
  exitPanel(b,g.sub(-7.193,0,west),3.331)
  // The visible soffit runs perpendicular to the stairs, with two
  // recessed ventilation slots. Keep the centre free for the crossing.
  for(const s of [-1,1]){
    const q=g.sub(-.049,s*4.575)
    b.cub(q,0,3.796,0,11.438,.195,.349,0xdddcd5,M.hallCeiling)
    for(const u of [-3.4,.112,3.624])b.cub(q,u,3.869,-s*.653,2.054,.054,.212,0x394247,M.metal)
  }
}

// From the end of the dark north gallery the 124–128 sign can be
// read before entering the window bay. At the other end the easel is
// framed by the stair and the grey store door.
function westEnd(ctx,g,y,s,two){
  const {b}=ctx
  const q=g.sub(-.512,s*8.172-(s<0?westInset:0),s>0?Math.PI:0)
  const back=q.sub(0,-4.262)
  partition(ctx,back.sub(0,-.036),13.821,.156,y)
  skirting(b,back.sub(0,.047),13.801,y,false)
  stairsBay(ctx,q,y,3.89,false,s<0)
  if(s<0){
    // The camera sees the window between the seats from the north
    // gallery. Keep the first riser behind the wall with the blue arrow.
    const stop=q.sub(5.906,0)
    partition(ctx,stop.sub(0,-2.161),4.087,4.336,y)
    skirting(b,stop,4.082,y,false)
    classArrow(b,q.sub(7.528,.011),y,two?'124-128':'教室',true)
    // The sign and the red alarm face the aisle, on the far side of
    // the flight. Both can be seen before turning into the staircase.
    const wall=q.sub(-2.195,-1.083,west)
    skirting(b,wall.sub(1.017,0),4.193,y,false)
    noBikes(b,wall,y)
    b.cub(wall,-.541,y+1.321,.034,.117,.116,.064,0xac3629,M.metal)
    b.cub(wall,-.757,y+1.37,.021,.167,.082,.041,0xe8dfcb,M.panel)
    b.rod(point(wall,-.664,y+2.249,.013),point(wall,-.664,y+2.249,.076),.084,0x912b23,10)
    b.rod(point(wall,-.808,y+2.398,.096),point(wall,2.717,y+1.361,.096),.036,0x604034,9)
    pool(ctx,g.sub(.413,-10.016),13.796,4.896,two?.204:.077)
    pool(ctx,q.sub(0,-1.562),4.418,3.29,two?.191:.066)
  }
  // Short fascia, a light well and steel-framed panes above the landing.
  b.cub(q,0,3.65,0,4.817,.589,.306,0xe3e3db,M.hallWall)
  for(let u of [-.661,-.151,.359])for(let t of [2.329,2.85]){
    b.cub(q,u,y+t,-4.119,.38,.411,.074,0x626867,M.metal)
    b.face(q,u,y+t,-4.077,.328,.362,0x8f999e,M.studyGlass)
  }
  const flank=q.sub(s*5.357,0)
  partition(ctx,flank.sub(0,-2.122),3.124,4.263,y,3.946)
  skirting(b,flank,3.124,y,false)
  if(!two)westStairs(ctx,q,y,s)
  else if(s>0){
    westExhibit(ctx,q,y)
    pool(ctx,q.sub(-.219,.787),6.268,2.026,.489)
    pool(ctx,q.sub(0,-1.911),4.178,3.689,.231)
  }else{
    for(const u of [-3.083,3.053]){
      const f=q.sub(u,0)
      partition(ctx,f.sub(0,-2.103),1.439,4.231,y,3.89)
      skirting(b,f,1.448,y)
      if(u<0)blueDoor(ctx,f,y,false,'',false,0x2d3546)
    }
  }
  // Fill in the two small service hatches in the pier by the glass.
  const pier=g.sub(-7.182,3.972*s,west)
  partition(ctx,pier.sub(0,-.231),1.367,.447,.319,3.852,china,M.smallTile)
  skirting(b,pier,1.355,y,false)
  for(let u of [-.322,.322]){
    b.cub(pier,u,y+1.118,.057,.403,.451,.059,0x90928e,M.metal)
    b.cub(pier,u,y+1.118,.093,.361,.402,.026,0xd3d3c6,M.panel)
  }
  b.cub(g,0,3.742,s*4.678,14.977,.322,.563,0xdfdfdc,M.panel)
}

export function westHall(ctx,h){
  const {b}=ctx,g=h.f.sub(-189.43,0),y=h.level
  const landing=g.sub(0,-westInset/2)
  finish(ctx,h,landing,15.06,25.05+westInset,westNames[h.id],'rear'+h.id,h.id===4?.139:h.id===3?.04:.126,true)
  canopy(ctx,landing,15.059,25.049+westInset,3.895,4.548)
  if(h.id===4)return fourthWest(ctx,h,g,y)
  for(let s of [-1,1]){
    for(let u of [-3.064,2.745]){
      // The dark squares run across the floor. The tiled piers are
      // beside the exterior glass; keep the central sight line open.
      for(let j of [-1,0,1]){
        const q=g.sub(u+(u<0?.38:-.12),s*3.965+j*5.978)
        b.cub(q,0,y+.002,0,1.248,.008,1.245,0x484a49,M.hallFloor)
        if(j===0&&h.id===2)luminaire(ctx,q,3.891,.229,true)
      }
    }
    westEnd(ctx,g,y,s,h.id===2)
    if(h.id===2&&s>0){
      glassBank(ctx,g.sub(7.412,0,-west),18.772,y,3.817,0xb5c0c1,0,false)
      for(let k=0;k<4;k++)exhibit(ctx,g.sub(6.874,-2.891+1.93*k,-west+.008*k),y,k)
    }
  }
  if(h.id===3)westScreen(ctx,h,g)
  if(h.id===2)caution(ctx,g.sub(-5.608,-1.414,west+.382),y)
  if(h.id===2){
    caution(ctx,g.sub(6.729,-4.586,-west-.267),y)
    for(const [x,z,a] of [[-5.409,-7.41,0],[-5.396,-5.761,Math.PI],[-5.378,-4.889,0],
      [-4.121,-3.061,Math.PI],[-5.396,6.636,Math.PI],[-5.349,5.012,0],[-5.388,4.219,Math.PI]]){
      bench(ctx,g.sub(x,z<0?z-westInset:z,a),y,'tube')
    }
  }
  exitPanel(b,g.sub(-7.193,0,west),3.331)
}
