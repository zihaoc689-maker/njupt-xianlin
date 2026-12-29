import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {fireCase,bin,waterBay,chalkboard} from './teaching-objects.js'
import {umbrella,access,chipped,couplet} from './teaching-zhixing.js'
import {west,china,base,endDoors,blueDoor,doorLeaf,exitPanel,highWindow,pool} from './teaching-kit.js'

const navy=0x283e5f,sky=0x516fa4,steel=0x87959e
function doorFrame(b,g,y,w){
  b.cub(g,0,y+1.153,.034,w+.12,2.309,.072,0x202738,M.metal)
  for(let s of [-1,1])b.cub(g,s*(w/2+.028),y+1.142,.071,.071,2.304,.102,0x334567,M.metal)
  b.cub(g,0,y+2.278,.081,w+.168,.079,.094,0x304367,M.metal)
}
function propped(ctx,g,y,angle,lit=true){
  const {b,site}=ctx
  doorFrame(b,g,y,1.792)
  b.face(g,0,y+1.124,.076,1.768,2.193,lit?0xfaf7ef:0x333849,M.studyGlass)
  b.cub(g,0,y+.009,.131,1.836,.023,.26,base,M.hallFloor)
  for(const s of [-1,1]){
    const q=g.sub(.89*s,.087,s*angle).sub(-s*.447,0)
    place(ctx,'school:four-ajar'+s+lit,q,y,(b,f)=>{
      doorLeaf(b,f,-s,lit,navy)
      const back=f.sub(0,0,Math.PI)
      b.face(back,0,1.628,-.02,.22,.661,lit?0xefecda:0x898d9d,M.studyGlass)
      b.cub(back,s*.292,1.051,.027,.154,.037,.047,alloy,M.metal)
    },56)
    site.block(...q(0,.043),.886,.144,q.a,'prop',y+2.222)
  }
  if(lit)pool(ctx,g.sub(0,.673),1.706,.934,.558)
}
function stripe(b,g,y){
  b.cub(g,0,y+2.424,.03,.973,.214,.052,0xab2a23,M.panel)
  b.label(g,0,y+2.423,.062,.837,.172,'新春如意',0x56281e,{size:30,space:.117,font:'KaiTi, serif'})
}
function locker(ctx,g,y,color,fu=false){
  const {b}=ctx
  doorFrame(b,g,y,1.761)
  for(const s of [-1,1]){
    const p=g.sub(s*.439,.076)
    b.cub(p,0,y+1.114,0,.872,2.222,.052,color,M.schoolDoor)
    b.cub(p,-s*.351,y+.991,.043,.074,.346,.047,0xbfa66f,M.metal)
    b.cub(p,-s*.296,y+1.032,.091,.175,.035,.076,0xe4cc86,M.metal)
    b.cub(p,-s*.349,y+.942,.074,.019,.051,.021,0x31302a,M.metal)
    if(fu){
      b.quad(point(p,0,y+1.498,.038),point(p,.236,y+1.734,.038),point(p,0,y+1.97,.038),point(p,-.236,y+1.734,.038),0xc52c21,M.panel)
      b.label(p,0,y+1.738,.054,.231,.239,'福',s<0?0xddad53:0x372522,{size:45,font:'KaiTi, serif'})
    }else{
      for(const t of [.655,1.761]){
        b.cub(p,0,y+t,.038,.64,.583,.026,color,M.schoolDoor)
        for(const v of [-1,1])b.cub(p,0,y+t+.284*v,.056,.626,.034,.027,0x596e78,M.metal)
      }
    }
  }
  if(fu){
    stripe(b,g,y)
    couplet(b,g.sub(-.79,0),y,'年年有余')
    couplet(b,g.sub(.79,0),y,'岁岁平安')
  }
}

// Violet curtains in the high windows are drawn in two different amounts.
// Leave some uncurtained glazing visible between the folds.
function purple(ctx,q,y,offset=0){
  const {b}=ctx,t=y+2.438
  b.cub(q,0,t,.043,2.644,.769,.091,0x333e55,M.metal)
  for(let i of [-1,1]){
    const x=.646*i
    b.face(q,x,t,.091,1.225,.672,i===offset?0xf5ecdb:0x7466d5,M.studyGlass)
    if(i===offset)continue
    b.near(42,()=>{
      for(let j=-6;j<=6;j++){
        const k=x+j*.093
        const shade=j%2?0x6459ac:0x9183d6
        b.cub(q,k,t+.01*Math.sin(j*2.31),.099,.097,.636,.017,shade,M.studyGlass,j%2?.179:-.183)
      }
    })
  }
}
function passSign(b,g,y){
  b.cub(g,0,y+2.411,.044,.364,.136,.081,0xac8d5f,M.metal)
  b.cub(g,0,y+2.414,.089,.305,.067,.011,0x655549,M.metal)
}
function monitor(b,g,y){
  b.cub(g,0,y+2.464,.239,.925,.609,.488,0x252d37,M.metal)
  b.cub(g,0,y+2.454,.486,.831,.512,.04,0x17212b,M.glass)
  for(let x of [-.29,.29])b.cub(g,x,y+2.117,.245,.069,.047,.487,steel,M.metal)
  b.cub(g,0,y+.358,.194,.551,.707,.331,0x858683,M.metal)
  b.cub(g,0,y+.56,.368,.359,.068,.024,0x383634,M.panel)
}
function notice(b,g,y){
  b.cub(g,0,y+1.682,.018,.447,.431,.04,0xd0cfbd,M.panel)
  b.near(26,()=>{
    for(let j=0;j<6;j++)b.face(g,0,y+1.813-.053*j,.042,j===5?.255:.39,.018,j%3?0x828179:0xa34e3a,M.panel)
  })
}

export function eastDoors(ctx,h,g){
  const y=h.level,{b}=ctx,q=x=>g.sub(x-g.x,0)
  for(const x of [-48.711,-60.437,-68.064,-70.796,-76.902]){
    const p=q(x)
    blueDoor(ctx,p,y,true,'',x!==-76.902,navy,.766)
    passSign(b,p,y)
  }
  for(const [x,open] of [[-51.933,0],[-55.072,-1],[-62.809,1],[-65.603,0],[-73.758,-1]])
    purple(ctx,q(x),y,open)
  chalkboard(b,q(-51.286),y,.706)
  chalkboard(b,q(-65.81),y,.79)
  const p=q(-57.892)
  propped(ctx,p,y,.576)
  exitPanel(b,p.sub(0,.076),y+2.461)
  umbrella(ctx,q(-69.412).sub(0,.243,.157),y,0x23262a)
  const curb=h.f.sub(-70.983,-8.027)
  for(let k=0;k<3;k++)b.cub(curb,.368+k*.861,y-.131,0,.789,.054,1.196,0xa29d8b,M.granite)
  bin(ctx,h.f.sub(-67.226,-9.957),y)
}

// The central north passage has one set of details on the 18–22 s
// approach, and a different set after crossing the bright exercise room.
export function northDoors(ctx,g,y,width,outer){
  const {b}=ctx,q=(x,d=0)=>g.sub((x-g.x)*(outer?1:-1),d)
  if(outer&&width<2)return
  if(g.x> -110){
    if(outer){
      highWindow(ctx,q(-91.563),y,false,.915)
      monitor(b,q(-92.852),y)
      chipped(ctx,q(-94.183),y)
      access(b,q(-95.281),y,true)
      access(b,q(-96.107),y,true)
      notice(b,q(-95.692),y)
      const leaf=q(-97.281)
      blueDoor(ctx,leaf,y,true,'',false,0x273c5d)
      for(let s of [-1,1])couplet(b,leaf.sub(.696*s,0),y,s<0?'迎春接福':'万事如意')
      stripe(b,leaf,y)
      b.cub(leaf,0,y+2.226,.133,1.323,.164,.052,0xede5ce,M.panel)
      locker(ctx,q(-100.017),y,0x4b61a5,true)
      return
    }
    blueDoor(ctx,q(-87.664),y,true,'',false)
    blueDoor(ctx,q(-89.438),y,false,'',true)
    for(let x of [-91.61,-94.604,-97.581])highWindow(ctx,q(x),y,false,.936,true)
    umbrella(ctx,q(-90.398,.186),y,0x31363d)
    umbrella(ctx,q(-90.786,.303),y,0x714634)
    chalkboard(b,q(-97.733),y,.746)
    bin(ctx,q(-98.465,.294),y)
    propped(ctx,q(-100.021),y,.672)
    return
  }
  if(outer){
    locker(ctx,q(-120.629),y,0x496064)
    for(const x of [-123.177,-126.122])highWindow(ctx,q(x),y,true,.96)
    blueDoor(ctx,q(-128.542),y,true,'',false)
    return
  }
  blueDoor(ctx,q(-120.831),y,true,'',false)
  for(const x of [-123.422,-126.853])highWindow(ctx,q(x),y,false,1.116,true)
  chalkboard(b,q(-126.192),y,.778)
  const binAt=q(-126.701,.291)
  bin(ctx,binAt,y)
  for(let i=0;i<4;i++)b.ball(...point(binAt,.084*Math.sin(4*i),y+.624,.072*Math.cos(4*i)),.091,.094,.085,i%2?0xc2b796:0xe9e2ca,7,4,M.canvas)
  propped(ctx,q(-128.603),y,.655,false)
}

// A plain north wall with no continuous ribbon of glazing. Stones are
// visible at the far end, opposite the return near the west doors.
export function westGarden(ctx,h,g,north,niche){
  const {b}=ctx,y=h.level,q=x=>g.sub((x-g.x)*(north?1:-1),0)
  if(north){
    blueDoor(ctx,q(-144.757),y,false,'',false,0x394255)
    blueDoor(ctx,q(-147.216),y,false,'',false)
    bin(ctx,h.f.sub(-155.347,-9.821),y)
    blueDoor(ctx,q(-156.267),y,true,'',false)
    blueDoor(ctx,q(-159.744),y,true,'',false,sky)
    blueDoor(ctx,q(-163.87),y,true,'',false)
    fireCase(ctx,q(-166.531),y)
    locker(ctx,q(-174.349),y,0x465b7b)
    endDoors(ctx,q(-180.413),y)
    return
  }
  // 50.3 s. The arrow is under the 115 (5)–115 (1) text, not next
  // to the room number. On this wall positive local u points west.
  const sign=q(-181.394)
  b.cub(sign,0,y+1.843,.029,.866,.563,.055,0x273e8b,M.panel)
  b.label(sign,0,y+1.953,.061,.763,.134,'115 (5) – 115 (1)',0xffffff,{size:25})
  b.face(sign,.043,y+1.743,.066,.617,.036,china,M.panel)
  b.tri(point(sign,-.351,y+1.742,.067),point(sign,-.195,y+1.65,.067),point(sign,-.195,y+1.84,.067),china)
  b.cub(sign,.198,y+1.277,.027,.217,.271,.061,0x9c3934,M.panel)
  const dark=q(-179.965)
  blueDoor(ctx,dark,y,true,'',false,0x25394b,.697)
  passSign(b,dark,y)
  b.cub(dark,0,y+1.718,.128,.292,.35,.036,china,M.panel)
  b.label(dark,0,y+1.76,.148,.189,.181,'⚠',0x926416,{size:32})
  access(b,q(-178.759),y)
  notice(b,q(-178.317),y)
  b.label(q(-177.831),0,y+1.659,.041,.357,.421,'禁烟',china,{size:27,fg:'#eae6d7',bg:'#b43738',vert:true})
  locker(ctx,q(-175.093),y,sky)
  chipped(ctx,q(-165.247),y)
  // Four sheets with coloured header lines above a pair of plain pages
  // occupy the wall between the scuffed door and the navy double doors.
  const notes=q(-163.489)
  for(let i=0;i<2;i++)for(let j=0;j<3;j++){
    const p=notes.sub((i-.5)*.344,.022)
    const v=y+2.022-j*.409
    b.cub(p,0,v,0,.318,.397,.018,j===2?0xdcdacb:0xf3f1e4,M.panel)
    b.near(22,()=>{
      for(let k=0;k<9;k++){
        const width=k===8?.159:.257-.011*((i+j+k)%3)
        b.face(p,(width-.257)*.5,v+.122-k*.034,.015,width,.01,j===2?0xb6b6a9:0x747570,M.panel)
      }
      if(j!==2)b.face(p,0,v+.156,.016,.277,.036,i===j?0x697eaf:0xc3a44d,M.panel)
    })
  }
  locker(ctx,q(-161.778),y,0x264265)
  fireCase(ctx,q(-160.264),y)
  blueDoor(ctx,q(-157.381),y,false,'',false)
  blueDoor(ctx,q(-153.93),y,true,'',false,0x405580)
  blueDoor(ctx,q(-150.642),y,true,'',false)
  propped(ctx,niche,y,1.249,true)
  const turn=h.f.sub(-149.382,9.467)
  b.cub(turn,0,y+1.632,0,2.072,3.276,.314,china,M.smallTile)
  ctx.site.block(...turn(),2.072,.323,turn.a,'wall',3.832)
  blueDoor(ctx,turn.sub(0,.165),y,false,'',false,0x323e48)
  waterBay(ctx,h.f.sub(-145.724,8.114),y,1,h.id,true)
  for(let i=0;i<5;i++){
    const stone=h.f.sub(-155.435+i*.839,7.96,.018*Math.cos(i))
    b.cub(stone,0,y-.118,0,.801,.059,.637,i%2?0x8c8c82:0x818580,M.granite)
  }
  const shade=h.f.sub(-150.437,8.079,west)
  b.cub(shade,0,y+1.593,0,2.657,3.233,.167,china,M.smallTile)
  b.cub(shade,0,y+1.522,-.106,1.77,2.722,.091,0x404954,M.metal)
  b.face(shade.sub(0,0,Math.PI),0,y+1.518,.163,1.649,2.593,0xd8d1aa,M.studyGlass)
  for(let h of [.742,2.314])b.cub(shade,0,y+h,-.164,1.779,.047,.045,0x505358,M.metal)
  b.cub(shade,.171,y+1.535,-.157,.037,2.61,.049,0x373e41,M.metal)
}
