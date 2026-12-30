import {M} from './mesh.js'
import {place} from './details.js'
import {fourthOpening,halls} from './teaching-plan.js'
import {point,alloy} from './route-facade.js'
import {fireCase,bin,utilityDoor,chalkboard} from './teaching-objects.js'
import {waterBay} from './teaching-water.js'
import {umbrella,access,chipped,couplet} from './teaching-zhixing.js'
import {west,china,base,finish,canopy,partition,skirting,luminaire,endDoors,blueDoor,doorLeaf,exitPanel,highWindow,pool} from './teaching-kit.js'

const navy=0x283e5f,sky=0x516fa4,steel=0x87959e
function doorFrame(b,g,y,w){
  b.cub(g,0,y+1.153,.034,w+.12,2.309,.072,0x202738,M.metal)
  for(let s of [-1,1])b.cub(g,s*(w/2+.028),y+1.142,.071,.071,2.304,.102,0x334567,M.metal)
  b.cub(g,0,y+2.278,.081,w+.168,.079,.094,0x304367,M.metal)
}
// These two openings have one brass lever on the meeting stile.
export function fourthPair(ctx,p,y,room=false){
  const {b}=ctx,tone=room?0x536989:0x415f94
  doorFrame(b,p,y,1.791)
  b.cub(p,0,y+.012,.114,1.824,.024,.173,base,M.hallFloor)
  for(const s of [-1,1]){
    const leaf=p.sub(s*.447,0)
    b.cub(leaf,0,y+1.111,.073,.884,2.211,.063,tone,M.schoolDoor)
    b.cub(leaf,0,y+1.601,.106,.26,.724,.029,0x243351,M.metal)
    b.face(leaf,0,y+1.603,.123,.208,.673,room?0xd9dccb:0xffffed,M.studyGlass)
    b.cub(leaf,0,y+1.249,.137,.253,.022,.043,0x77839b,M.metal)
    for(const t of [.212,1.162,2.004])b.cub(leaf,.442*s,y+t,.124,.027,.111,.029,alloy,M.metal)
  }
  b.cub(p,.071,y+1.037,.123,.067,.284,.042,0xcbac69,M.metal)
  b.cub(p,.071,y+.996,.149,.017,.019,.012,0x454341,M.metal)
  b.cub(p,.07,y+1.086,.17,.04,.039,.063,0xd0b67b,M.metal)
  b.cub(p,.117,y+1.086,.2,.148,.029,.024,0xe4c785,M.metal)
  if(room){
    b.cub(p,0,y+2.42,.031,.472,.168,.059,0xc5ab6c,M.metal)
    b.label(p,0,y+2.42,.064,.454,.15,'4-111',0xffffff,{bg:'#d9c896',fg:'#292822',size:32,space:.057})
  }
}

// At 21.7–22 s the camera passes close enough to see a return in
// the white wall, a grey skirting board and the floor past the sill.
function brightReturn(ctx,g,y){
  const {width,depth}=fourthOpening,h=halls[4]
  const mid=g.sub(0,-depth/2)
  finish(ctx,h,mid.sub(0,-.043),width,depth-.086,'教四 · 北廊','lobby4',.89)
  canopy(ctx,mid,width,depth,3.617,4.506)
  luminaire(ctx,mid,3.611,.843,true)
  const lintel=y+2.319
  ctx.b.cub(g,0,(lintel+3.771)/2,-.102,width,3.771-lintel,.229,china,M.hallWall)
  ctx.site.block(...g(0,-.102),width,.229,g.a,'ceiling',3.771,lintel)
  const end=g.sub(0,-depth)
  skirting(ctx.b,end,width,y,false)
  for(const s of [-1,1]){
    const side=mid.sub(s*(width/2+.063),0,-s*west)
    partition(ctx,side,depth,.126,0)
    skirting(ctx.b,side.sub(0,.069),depth,y,false)
  }
}

function propped(ctx,g,y,angle,lit=true,recess=false){
  const {b,site}=ctx
  if(recess){
    brightReturn(ctx,g,y)
    for(const s of [-1,1])b.cub(g,s*.89,y+1.152,.024,.053,2.301,.143,navy,M.metal)
    b.cub(g,0,y+2.288,.025,1.82,.078,.149,navy,M.metal)
  }else{
    doorFrame(b,g,y,1.792)
    b.face(g,0,y+1.124,.076,1.768,2.193,lit?0xfaf7ef:0x333849,M.studyGlass)
  }
  b.cub(g,0,y+.009,.131,1.836,.023,.26,base,M.hallFloor)
  for(const s of [-1,1]){
    const q=g.sub(.89*s,recess?.018:.087,s*angle).sub(-s*.447,0)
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
    if(!fu||s===-1){
      b.cub(p,-s*.351,y+.991,.043,.074,fu?.204:.346,.047,fu?alloy:0xbfa66f,M.metal)
      b.cub(p,-s*.296,y+1.032,.091,.175,.035,.076,fu?steel:0xe4cc86,M.metal)
      b.cub(p,-s*.349,y+.942,.074,.019,.051,.021,0x31302a,M.metal)
    }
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
    for(const s of [-1,1])b.cub(g,.944*s,y+1.177,.071,.134,2.354,.074,china,M.hallWall)
  }
}

// Violet curtains in the high windows are drawn in two different amounts.
// Leave some uncurtained glazing visible between the folds.
function purple(ctx,q,y,offset=0){
  const {b}=ctx,t=y+2.438
  b.cub(q,0,t,.043,2.098,.769,.091,0x333e55,M.metal)
  for(let i of [-1,1]){
    const x=.513*i
    b.face(q,x,t,.091,.956,.672,i===offset?0xf5ecdb:0x5366d5,M.studyGlass)
    if(i===offset)continue
    b.near(42,()=>{
      for(let j=-6;j<=6;j++){
        const k=x+j*.073
        const shade=j%2?0x5057af:0x7783d9
        b.cub(q,k,t+.01*Math.sin(j*2.31),.107,.076,.636,.017,shade,M.studyGlass,j%2?.179:-.183)
      }
    })
  }
}
function passSign(b,g,y){
  b.cub(g,0,y+2.411,.044,.364,.136,.081,0xac8d5f,M.metal)
  b.cub(g,0,y+2.414,.089,.305,.067,.011,0x655549,M.metal)
}
function monitor(ctx,g,y){
  const {b}=ctx
  b.cub(g,0,y+2.464,.239,.925,.609,.488,0x252d37,M.metal)
  b.cub(g,0,y+2.454,.486,.831,.512,.04,0x17212b,M.glass)
  for(let x of [-.29,.29])b.cub(g,x,y+2.117,.245,.069,.047,.487,steel,M.metal)
  b.near(32,()=>{
    for(const k of [-1,1]){
      const side=g.sub(.463*k,.268,k*west)
      for(let j=0;j<7;j++)b.cub(side,0,y+2.559-.027*j,.007,.239,.011,.012,0x101216,M.panel)
    }
    b.cub(g,.313,y+2.185,.495,.018,.009,.01,0xbd3b29,M.panel)
  })
  const bin=g.sub(0,.194)
  b.cub(bin,0,y+.358,0,.551,.707,.331,0x949893,M.metal)
  b.cub(bin,0,y+.56,.174,.359,.068,.024,0x383634,M.panel)
  b.cub(bin,0,y+.696,.006,.564,.048,.358,0xbabbb3,M.metal)
  b.cub(bin,0,y+.041,.005,.569,.08,.349,0x515151,M.metal)
  ctx.site.block(...bin(),.563,.358,g.a,'prop',y+.721)
}
// 20.3–21.0 s. Two readers with blue screens, green scan slots and
// a set of three small pictograms above the second pair of doors.
function accessPair(ctx,g,y){
  const {b}=ctx
  blueDoor(ctx,g,y,true,'',false,0x273c5d)
  for(const s of [-1,1]){
    const f=g.sub(.693*s,.119)
    b.cub(f,0,y+1.496,.002,.194,1.407,.018,0xc5272d,M.panel)
    b.near(35,()=>{
      const uv=b.atlas.draw('school:four-papers',48,310,(c,w,h)=>{
        c.fillStyle='#b51a24';c.fillRect(0,0,w,h)
        c.strokeStyle='#ffd9a3';c.lineWidth=2
        c.strokeRect(3,3,w-6,h-6)
        for(let j=0;j<7;j++){
          c.beginPath();c.arc(w/2,41+38*j,17.8,0,2*Math.PI);c.stroke()
        }
        c.fillStyle='#f4d472'
        for(const v of [13,297])for(let j=0;j<7;j++){
          c.beginPath();c.arc(w/2+Math.cos(j*.9)*7,v+Math.sin(j*.9)*5,3.1,0,2*Math.PI);c.fill()
        }
      })
      b.face(f,0,y+1.496,.014,.188,1.402,0xffffff,M.sign,1,1,uv)
    })
  }
  stripe(b,g,y)
  const uv=b.atlas.draw('school:four-stickers',211,88,(c,w,h)=>{
    c.fillStyle='#f6f6f4';c.fillRect(0,0,w,h)
    for(const [i,col] of ['#275294','#aa262b','#a87921'].entries()){
      const x=36+69*i
      c.fillStyle=col;c.fillRect(x-26,64,52,6);c.fillRect(x-18,74,36,2)
      c.strokeStyle='#bec3c5';c.lineWidth=1;c.strokeRect(x-34,1,67,85)
      c.fillStyle='#24252a'
      if(!i){
        c.beginPath();c.fillStyle=col;c.arc(x,32,24,0,2*Math.PI);c.fill()
        c.fillStyle='white';c.fillRect(x-5,19,10,23);c.fillRect(x-5,46,10,6)
      }else if(i===1){
        c.fillRect(x-15,37,29,4);c.fillRect(x+12,26,2,9)
        c.strokeStyle=col;c.lineWidth=5;c.beginPath();c.arc(x,32,22,0,2*Math.PI)
        c.moveTo(x-16,16);c.lineTo(x+16,48);c.stroke()
      }else{
        c.beginPath();c.moveTo(x-26,54);c.lineTo(x,8);c.lineTo(x+26,54);c.closePath()
        c.fillStyle='#edc248';c.fill();c.strokeStyle='#373328';c.lineWidth=3;c.stroke()
        c.fillStyle='#252320';c.fillRect(x-3,24,6,15);c.fillRect(x-3,43,6,5)
      }
    }
  })
  b.face(g,0,y+2.063,.116,.81,.321,0xffffff,M.sign,1,1,uv)
}

// The film resolves the number but only the spacing of the two rows
// on the higher plaque. Keep the lettering indistinct at close range.
function doorPlaque(b,g,y){
  const uv=b.atlas.draw('school:four-plaque',176,76,(c,w,h)=>{
    c.fillStyle='#303337';c.fillRect(0,0,w,h)
    c.strokeStyle='#a6a598';c.lineWidth=2
    c.strokeRect(2,2,w-4,h-4)
    c.fillStyle='#c4c0b7'
    for(let j=0;j<3;j++){
      const x=24+49*j
      for(let i=0;i<6;i++){
        const u=x+(i*7+j*3)%15
        c.fillRect(u,15+i*4,11+(i+j)%4*2,2.5)
        c.fillRect(x+2+i*5,14+(9*j+i*5)%15,2,9)
      }
    }
    c.fillStyle='#8e908d'
    for(let j=0;j<28;j++)c.fillRect(19+j*5,50,3,6+j%5)
  })
  b.cub(g,0,y+2.558,.04,.654,.284,.045,0xb3b0a4,M.metal)
  b.face(g,0,y+2.558,.066,.623,.258,0xffffff,M.sign,1,1,uv)
}

function notice(b,g,y){
  b.cub(g,0,y+1.682,.018,.447,.431,.04,0xd0cfbd,M.panel)
  b.near(26,()=>{
    for(let j=0;j<6;j++)b.face(g,0,y+1.813-.053*j,.042,j===5?.255:.39,.018,j%3?0x828179:0xa34e3a,M.panel)
  })
}

export function eastDoors(ctx,h,g){
  const y=h.level,{b}=ctx,q=x=>g.sub(x-g.x,0)
  // 8.4–16.0 s, walking west from the college sign. Two curtain
  // windows precede the first two doors. The green exit marker is
  // over the second door of the middle pair, just beyond the board.
  for(const x of [-53.132,-54.84,-61.253,-69.842,-71.692,-76.902]){
    const p=q(x)
    blueDoor(ctx,p,y,true,'',x!==-76.902,navy,.766)
    passSign(b,p,y)
  }
  for(const [x,open] of [[-48.648,0],[-51.03,0],[-56.865,-1],[-59.252,1],
    [-65.39,1],[-67.791,-1],[-74.122,-1]])purple(ctx,q(x),y,open)
  for(const x of [-48.251,-56.531,-65.171])chalkboard(b,q(x),y,.706)
  const p=q(-63.147)
  propped(ctx,p,y,.576)
  exitPanel(b,p.sub(0,.076),y+2.461)
  umbrella(ctx,q(-68.962).sub(0,.243,.157),y,0x23262a)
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
      // 18.9–20.5 s. Two short windows, a pale protective strip,
      // then the box monitor directly over the metal receptacle.
      for(const x of [-90.654,-91.706])highWindow(ctx,q(x),y,false,.346)
      const strip=q(-91.643)
      b.cub(strip,0,y+1.032,.039,3.018,.425,.083,0xe4e0d5,M.hallWall)
      b.cub(strip,0,y+.813,.059,3.018,.022,.067,0xc2bdb1,M.metal)
      monitor(ctx,q(-92.731),y)
      chipped(ctx,q(-94.183),y,true)
      const tag=q(-93.548)
      b.cub(tag,0,y+2.424,.039,.477,.195,.04,0xc69e51,M.metal)
      b.label(tag,0,y+2.424,.064,.436,.158,'4-114',0xfffdf6,{size:32,bg:'#cfa957',fg:'#372717'})
      doorPlaque(b,q(-94.197),y)
      notice(b,q(-93.026),y)
      access(b,q(-95.281),y,true)
      access(b,q(-96.107),y,true)
      notice(b,q(-95.692),y)
      accessPair(ctx,q(-97.281),y)
      highWindow(ctx,q(-98.701),y,false,.274)
      locker(ctx,q(-100.017),y,0x385db0,true)
      return
    }
    blueDoor(ctx,q(-87.664),y,true,'',false)
    blueDoor(ctx,q(-89.438),y,false,'',true)
    for(let x of [-91.61,-94.604,-97.581])highWindow(ctx,q(x),y,false,.936,true)
    umbrella(ctx,q(-90.398,.186),y,0x31363d)
    umbrella(ctx,q(-90.856,.215),y,0x714634)
    chalkboard(b,q(-97.733),y,.746)
    bin(ctx,q(-98.465,.294),y)
    propped(ctx,q(fourthOpening.x),y,1.566,true,true)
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

// 49.9–50.7 s. Both narrow panes sit either side of one brass
// handle. Only the 4-115 part of the small brass sign is legible.
function warningDoor(ctx,g,y){
  const {b}=ctx
  doorFrame(b,g,y,1.127)
  for(const s of [-1,1]){
    const p=g.sub(s*.282,.064)
    b.cub(p,0,y+1.119,.012,.56,2.232,.048,0x233a50,M.schoolDoor)
    b.cub(p,-s*.039,y+1.624,.044,.192,.668,.023,0x27343d,M.metal)
    b.face(p,-s*.039,y+1.624,.058,.16,.636,0x394551,M.studyGlass)
    b.cub(p,-s*.04,y+1.304,.059,.187,.014,.018,alloy,M.metal)
  }
  b.cub(g,0,y+2.411,.041,.436,.155,.059,0x9f824c,M.metal)
  b.label(g,0,y+2.411,.075,.403,.133,'4-115',0xffffff,{size:32,fg:'#292b21',bg:'#d4bd86'})
  b.near(38,()=>{
    b.cub(g,.052,y+.969,.116,.057,.297,.034,0xbaa278,M.metal)
    b.cub(g,.115,y+1.008,.153,.159,.022,.047,0xd0b984,M.metal)
    b.cub(g,.051,y+.889,.136,.013,.044,.009,0x45413a,M.metal)
    b.cub(g,.363,y+2.184,.123,.246,.057,.107,0xada68e,M.metal)
    b.rod(point(g,.276,y+2.218,.163),point(g,.057,y+2.289,.141),.011,alloy,6)
    const p=g.sub(.061,.115)
    b.cub(p,0,y+1.729,.001,.132,.219,.008,0xfbfae6,M.panel)
    const decal=b.atlas.draw('school:triangle',76,112,(c,w,h)=>{
      c.fillStyle='#fcfbde';c.fillRect(0,0,w,h)
      c.lineWidth=5;c.strokeStyle='#312e25';c.fillStyle='#f3c127'
      c.beginPath();c.moveTo(38,11);c.lineTo(7,72);c.lineTo(69,72);c.closePath();c.fill();c.stroke()
      c.fillStyle='#2f2d25';c.fillRect(34,34,8,17);c.fillRect(34,55,8,7)
      for(let j=0;j<4;j++)c.fillRect(14+j*13,82,9,8)
      c.fillRect(19,98,38,3)
    })
    b.face(p,0,y+1.729,.007,.129,.215,0xffffff,M.sign,1,1,decal)
    const control=g.sub(-.913,.022)
    b.cub(control,0,y+1.324,.036,.164,.311,.068,0x949594,M.metal)
    b.face(control,0,y+1.324,.072,.141,.291,0x20262a,M.panel)
    b.cub(control,.195,y+1.443,.024,.115,.086,.041,0xc9bfa8,M.panel)
    b.face(control,0,y+1.21,.074,.132,.008,0x99a1a5,M.panel)
    b.cub(control,0,y+1.756,0,.486,.245,.021,0xe1ddc4,M.panel)
    for(const s of [-1,1]){
      b.face(control,.113*s,y+1.818,.014,.2,.028,s<0?0x566c85:0xa99148,M.panel)
      for(let k=0;k<6;k++)b.face(control,.113*s,y+1.772-k*.021,.014,.175,.007,0x8b8f89,M.panel)
    }
    b.cub(control,.114,y+2.096,.013,.264,.151,.027,china,M.panel)
    for(const v of [-.047,.047])b.face(control,.114,y+2.096+v,.028,.253,.018,0x585b56,M.panel)
    const board=g.sub(-1.804,.021)
    b.cub(board,0,y+1.554,0,.884,.621,.035,0xb7b4a5,M.metal)
    b.face(board,0,y+1.554,.02,.869,.61,0xece5d8,M.panel)
    b.face(board,-.306,y+1.554,.024,.256,.608,0x943842,M.panel)
    b.rod(point(board,-.306,y+1.48,.026),point(board,-.306,y+1.48,.03),.102,0xf4e7db,21)
    b.label(board,-.306,y+1.48,.032,.164,.073,'HFC',0x98343f,{size:29})
    for(let j=0;j<9;j++)b.face(board,.106,y+1.787-j*.054,.023,.49-(j%3)*.088,j===1?.029:.012,0xa9625f,M.panel)
  })
}

// A plain north wall with no continuous ribbon of glazing. Stones are
// visible at the far end, opposite the return near the west doors.
export function westGarden(ctx,h,g,north,niche){
  const {b}=ctx,y=h.level,q=x=>g.sub((x-g.x)*(north?1:-1),0)
  if(north){
    bin(ctx,h.f.sub(-155.347,-9.821),y)
    blueDoor(ctx,q(-156.267),y,true,'',false)
    blueDoor(ctx,q(-159.744),y,true,'',false,sky)
    blueDoor(ctx,q(-163.87),y,true,'',false)
    fireCase(ctx,q(-166.531),y)
    locker(ctx,q(-174.349),y,0x465b7b)
    endDoors(ctx,q(-180.413),y)
    return
  }
  // The first door and the left arrow stand on the lobby side of
  // the garden glass, immediately to the east of the stair reveal.
  const sign=q(-185.574)
  b.cub(sign,0,y+1.843,.041,.866,.563,.055,0x244692,M.panel)
  b.label(sign,0,y+1.953,.071,.763,.134,'115 (5) – 115 (1)',0xffffff,{size:25})
  b.face(sign,.043,y+1.743,.072,.617,.036,china,M.panel)
  b.tri(point(sign,-.351,y+1.742,.073),point(sign,-.195,y+1.65,.073),point(sign,-.195,y+1.84,.073),china)
  for(const s of [-1,1]){
    b.cub(sign,.194*s,y+1.304,.023,.332,.413,.029,0xbfb496,M.metal)
    b.face(sign,.194*s,y+1.304,.04,.311,.396,s<0?0x943745:0xece4d6,M.panel)
    b.face(sign,.194*s,y+1.462,.043,.236,.017,china,M.panel)
  }
  b.face(sign,-.194,y+1.302,.043,.168,.174,china,M.panel)
  for(let i=0;i<7;i++)for(let j=0;j<7;j++)if((i*3+j*5+i*j)%7<3)
    b.face(sign,-.258+i*.021,y+1.241+j*.021,.045,.016,.016,0x6a6364,M.panel)
  warningDoor(ctx,q(-184.345),y)
  locker(ctx,q(-179.033),y,sky)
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
  utilityDoor(b,turn.sub(0,.165),y,0x323e48,-1,true)
  waterBay(ctx,h,true)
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
