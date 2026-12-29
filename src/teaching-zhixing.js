import {M} from './mesh.js'
import {northWash} from './teaching-plan.js'
import {place} from './details.js'
import {pinboard,point,alloy} from './route-facade.js'
import {china,ink,base,west,finish,canopy,partition,skirting,hallCamera,serviceLeaf,blueDoor,doorLeaf,highWindow,luminaire,vents,grate,pool} from './teaching-kit.js'
import {eyeWash,bin,chalkboard,classArrow,directory,fireCase,waterBay,fireBox,washTools} from './teaching-objects.js'

// 26.5–26.9 s. The ajar blue double door is on the left. The classroom
// on the right has an unobstructed doorway with cream desks beyond it.
// Preserve the continuous longitudinal aisle beneath the bright lights.
const navy=0x374c72,metal=0x969a97
export const northSpan=[-121.686,-110.286]
// Kicked-in paint on the navy doors and small items by the skirting
// distinguish the junctions without adding obstructions to the route.
export function chipped(ctx,q,y){
  blueDoor(ctx,q,y,true,'',true,navy)
  const {b}=ctx
  b.near(25,()=>{
    for(let i=0;i<61;i++){
      const x=Math.sin(5.187*i)*.787,t=.121+.375*(.5+.5*Math.cos(i*5.478))**2
      const d=.007+.028*(1+Math.sin(i*7.25))
      b.face(q,x,y+t,.079,d*1.17,d,i%3?0x70849a:0x8293a6,M.panel)
    }
    b.face(q,.483,y+1.652,.119,.378,.254,china,M.panel)
    for(let k=0;k<6;k++)b.face(q,.483,y+1.709-k*.027,.124,k===5?.206:.302,.007,0x727479,M.panel)
  })
}
function openPair(ctx,q,y,red){
  const {b,site}=ctx
  const w=.896
  b.cub(q,0,y+1.138,.031,1.94,2.277,.066,0x1d2535,M.metal)
  b.face(q,.435,y+1.109,.069,.875,2.186,0xf1ece0,M.studyGlass)
  b.cub(q,0,y+.014,.122,1.848,.028,.241,base,M.metal)
  const open=q.sub(w,.036,red?.314:.839).sub(-w/2,0)
  place(ctx,'school:half-door',open,y,(b,f)=>doorLeaf(b,f,-1,true,navy),55)
  place(ctx,'school:closed-door',q.sub(-w/2,.036),y,(b,f)=>doorLeaf(b,f,1,false,navy),55)
  site.block(...open(0,.056),.889,.119,open.a,'prop',y+2.254)
  b.cub(q,-1.061,y+1.278,.071,.091,.162,.062,0x353537,M.metal)
  b.face(q,-1.061,y+1.326,.105,.031,.021,0xce3425,M.schoolLight)
  if(!red)return
  b.cub(q,0,y+2.387,.027,1.007,.198,.051,0xa12522,M.panel)
  for(const [i,p] of [open,q.sub(-.448,.036)].entries()){
    b.cub(p,0,y+1.343,.101,.229,1.376,.014,0xbb3024,M.panel)
    b.label(p,0,y+1.344,.115,.164,1.211,i?'岁岁平安':'新春如意',0x442724,{size:28,vert:true,space:.31,font:'KaiTi'})
    for(let k=0;k<4;k++)b.cub(p,.09*(k%2?1:-1),y+1.398+.322*k,.119,.112,.032,.015,k===3?0xdddbce:0xe67c52)
    b.face(p,-.068,y+1.042,.124,.087,.074,china,M.panel)
  }
}

export function umbrella(ctx,g,y,c){
  const {b}=ctx
  b.near(24,()=>{
    b.rod(point(g,-.279,y+.04,0),point(g,.205,y+.067,0),.025,c,9,.093,M.canvas)
    b.rod(point(g,.205,y+.067,0),point(g,.29,y+.055,0),.015,0x393837,6)
    for(let j=-2;j<=2;j++)
      b.rod(point(g,-.199,y+.064,.014*j),point(g,.205,y+.107,.043*j),.008,c,5,.021)
    for(let i=0;i<7;i++){
      const at=t=>point(g,.298+.056*Math.cos(t),y+.082+.044*Math.sin(t),.016)
      b.rod(at(i*.812),at((i+1)*.812),.009,0x252932,5)
    }
  })
}
// 23.4–24.3 s. The tiled return and the blue bin become visible as
// soon as the scuffed double door passes. The camera does not enter.
export function washEntry(ctx,h,g){
  const {b}=ctx,{lo,hi,back}=northWash,y=h.level,span=hi-lo
  const jamb=-9.536,depth=back-jamb
  const inside=h.f.sub((lo+hi)/2,(back+jamb)/2,Math.PI)
  finish(ctx,h,inside,span,depth,'教二 · 北廊','lobby2',.376)
  canopy(ctx,inside,span,depth,3.614,4.711)
  const end=h.f.sub((lo+hi)/2,back,Math.PI)
  partition(ctx,end.sub(0,-.081),span,.162,y)
  skirting(b,end,span,y,false)
  for(let s of [-1,1]){
    const side=inside.sub(s*span/2,0,-s*west)
    partition(ctx,side.sub(0,-.083),depth,.166,y)
    skirting(b,side,depth,y,false)
  }
  bin(ctx,h.f.sub(hi-.329,jamb+.446),y)
  const tag=g.sub(g.x-lo+.399,0)
  b.cub(tag,0,y+1.934,.029,.565,.253,.038,0xccc8b2,M.metal)
  const uv=b.atlas.draw('school:wash:2',196,86,(c,w,h)=>{
    c.fillStyle='#f3f2e8';c.fillRect(0,0,w,h)
    c.fillStyle='#36479d';c.fillRect(0,53,w,33)
    c.textAlign='center';c.font='bold 33px Microsoft YaHei'
    c.fillStyle='#292c33';c.fillText('洗手间',124,38)
    c.fillStyle='#fff';c.font='24px Arial';c.fillText('Toilet',w/2,78)
    for(const [i,x] of [18,46].entries()){
      c.fillStyle=i?'#b03834':'#254381'
      c.beginPath();c.arc(x,11,5,0,Math.PI*2);c.fill()
      c.fillRect(x-6,17,12,16)
      if(i){c.beginPath();c.moveTo(x,15);c.lineTo(x-10,36);c.lineTo(x+10,36);c.fill()}
      for(const s of [-1,1])c.fillRect(x+s*3-2,31,4,15)
    }
    c.fillStyle='#c46843';c.fillRect(72,42,105,3)
  })
  b.face(tag,0,y+1.934,.051,.554,.244,0xffffff,M.sign,1,1,uv)
}

export function northWall(ctx,g,y,width,outside){
  const {b}=ctx
  const pos=(x,v=0)=>g.sub((x-g.x)*(outside?1:-1),v)
  const inside=x=>Math.abs(x-g.x)<width/2-.001
  if(outside){
    // Brass labels count down towards 2-111 by the west lift.
    for(const [x,n] of [[-96.413,''],[-102.433,'2-116'],[-105.711,''],[-107.128,'2-115'],[-113.826,''],[-123.497,'']]){
      if(inside(x))blueDoor(ctx,pos(x),y,false,n,true)
    }
    for(const x of [-93.131,-100.198,-104.049,-111.631,-119.163]){
      if(!inside(x))continue
      highWindow(ctx,pos(x),y,false,x===-104.049?.627:1.037,true)
      if(x!==-104.049)chalkboard(b,pos(x),y)
    }
    if(inside(-126.517)){
      fireCase(ctx,pos(-126.517),y)
      bin(ctx,pos(-127.987,.329),y)
    }
    if(inside(-111.214)){
      umbrella(ctx,pos(-111.214,.187).sub(0,0,-.372),y,0xa7b99a)
      umbrella(ctx,pos(-116.978,.237).sub(0,0,.41),y,0x505879)
    }
    return
  }
  if(!inside(-112.213))return
  for(const x of [-88.565,-92.963,-96.988,-119.093,-123.372,-125.069]){
    highWindow(ctx,pos(x),y,true,x> -98?1.331:1.207,false)
    if(x<=-119)pinboard(b,pos(x),0,y+1.419,.033,1.844,1.088,3,2)
  }
  chipped(ctx,pos(-100.741),y)
  const pair=pos(-106.384)
  blueDoor(ctx,pair,y,true,'',false,navy)
  const paper=(x,v)=>point(pair,x,y+2.437+v,.035)
  b.quad(paper(-.197,0),paper(0,-.19),paper(.197,0),paper(0,.19),0xb03827,M.panel)
  b.label(pair,0,y+2.435,.041,.162,.149,'福',0x6b3016,{size:26,font:'KaiTi,serif'})
  for(const x of [-108.414,-110.343])highWindow(ctx,pos(x),y,true,.638,false)
  openPair(ctx,pos(-112.213),y,true)
  openPair(ctx,pos(-116.184),y,false)
  blueDoor(ctx,pos(-126.821),y,true,'',true,navy)
  directory(b,pos(-128.058),y+1.767,'← 西厅',.715)
  bin(ctx,pos(-114.567,.261),y)
  umbrella(ctx,pos(-114.981,.146),y,0x2b2d36)
  umbrella(ctx,pos(-113.634,.137).sub(0,0,.334),y,0x2b2d36)
}
export function northLights(ctx,g,w){
  for(let i=0;i<11;i++){
    const q=g.sub(w*((i+.5)/11-.5),0)
    // A short row of coffered bays interrupts the tiled ceiling at
    // the washroom turn. The grilles and lights stay in the recesses.
    if(i>=4&&i<=7){
      const pitch=w/11,drop=3.566
      for(const s of [-1,1])ctx.b.cub(q,0,drop,1.192*s,pitch,.103,.753,china,M.hallCeiling)
      ctx.b.cub(q,-pitch/2+.153,drop,0,.306,.103,1.633,china,M.hallCeiling)
      if(i===7)ctx.b.cub(q,pitch/2-.153,drop,0,.306,.103,1.633,china,M.hallCeiling)
    }
    if(i===4||i===6||i===7)vents(ctx.b,q,3.605)
    else luminaire(ctx,q,3.603,.843,i===5||i===8)
    if(i===3||i===9){
      const post=q.sub(-1.498,.937)
      ctx.b.post(...post(),3.422,3.611,.058,0xe7e9e1,9,.036,M.metal)
      ctx.b.ball(post.x,3.419,post.z,.056,.049,.055,0x2e3441,8,4,M.glass)
    }
  }
}

// Handwritten paper strips. Keep the legible ends of the inscriptions.
// The partly torn and foreshortened upper strokes are left indistinct.
export function couplet(b,g,y,text,v=.117){
  b.cub(g,0,y+1.463,v,.211,1.342,.007,0xbe3a24,M.panel)
  const uv=b.atlas.draw('school:couplet:'+text,49,292,(c,w,h)=>{
    c.fillStyle='#c6442c'
    c.fillRect(0,0,w,h)
    c.fillStyle='#45211e';c.textAlign='center'
    c.font='33px KaiTi, STKaiti, serif'
    c.strokeStyle='#743323';c.lineWidth=2.1
    for(let i=0;i<7;i++){
      const Y=i*40+6
      if(i>=7-text.length)c.fillText(text[i-7+text.length],23+2*Math.sin(i*7),Y+32)
      else for(let j=0;j<8;j++){
        const t=j*1.441+i*2.87
        c.beginPath()
        c.moveTo(23+Math.sin(t)*11,Y+14+Math.cos(3*t)*11)
        c.quadraticCurveTo(25,Y+11,21+Math.sin(t+1.7)*11,Y+18+Math.cos(t+2.5)*13)
        c.stroke()
      }
    }
    c.fillStyle='#e6b99966'
    for(let j=0;j<3;j++)c.fillRect(j?31:1,6+j*113,j?18:15,5)
  })
  b.face(g,0,y+1.462,v+.005,.209,1.334,0xffffff,M.sign,1,1,uv)
  b.cub(g,.087,y+1.113,v+.006,.063,.019,.002,0xd29272,M.panel,.118)
}

export function access(b,q,y,lit=false){
  b.cub(q,0,y+1.29,.043,.101,.171,.079,0x242835,M.metal)
  b.face(q,0,y+1.333,.086,.037,.022,0xf33834,M.schoolLight)
  if(lit)for(let j=0;j<3;j++)b.face(q,0,y+1.311-j*.027,.085,.071,.014,0x627bff,M.schoolLight)
}

export function steelDoor(ctx,g,y,c=0xa2a59f,number=false){
  const {b}=ctx
  b.cub(g,0,y+1.154,.032,1.192,2.312,.084,0x737778,M.metal)
  b.cub(g,0,y+1.116,.077,1.096,2.222,.035,c,M.schoolDoor)
  b.cub(g,-.425,y+.968,.103,.054,.212,.027,metal,M.metal)
  b.cub(g,-.353,y+.991,.149,.196,.046,.046,alloy,M.metal)
  for(let t of [.183,.334,1.754,1.968])b.cub(g,.528,y+t,.102,.041,.118,.039,alloy,M.metal)
  b.cub(g,0,y+1.519,.102,.439,.175,.019,0x535965,M.panel)
  for(let i=0;i<4;i++)b.face(g,(i-1.5)*.068,y+1.531,.114,.047,.034,0xab7365,M.panel)
  if(number){
    b.rod(point(g,0,y+1.328,.094),point(g,0,y+1.328,.115),.094,0x9c2d2a,16)
    b.label(g,0,y+1.326,.117,.142,.082,'121',0xeaeae6,{size:26})
  }
  b.cub(g,0,y+2.428,.043,.337,.094,.077,0x8d2925,M.panel)
}

// 38.3 s in 87293d1a. A second, pale pair with two square vision
// panels follows the fire cabinet. The box and the green plate are
// on its west side. The printing on both notices is indistinct.
function paleDoors(b,g,y){
  const rim=0x748486
  b.cub(g,0,y+1.164,.026,1.988,2.328,.064,rim,M.metal)
  for(let s of [-1,1]){
    const q=g.sub(s*.471,0)
    b.cub(q,0,y+1.144,.074,.93,2.249,.046,0xb2c1bf,M.schoolDoor)
    b.cub(q,0,y+1.66,.101,.408,.486,.023,rim,M.metal)
    b.face(q,0,y+1.658,.114,.353,.437,0x9babae,M.studyGlass)
    b.cub(q,0,y+1.421,.123,.438,.021,.061,alloy,M.metal)
    b.near(28,()=>{
      for(let v of [.18,1.166,2.068])b.cub(q,.465*s,y+v,.109,.028,.114,.041,alloy,M.metal)
      b.cub(q,-s*.157,y+1.666,.127,.024,.437,.012,0x717676,M.metal)
    })
  }
  b.cub(g,-.089,y+1.025,.12,.049,.243,.048,0x485553,M.metal)
  b.cub(g,-.089,y+1.061,.164,.041,.031,.095,alloy,M.metal)
  b.cub(g,-.168,y+1.061,.203,.194,.032,.038,0xd2d8d1,M.metal)
  b.cub(g,0,y+2.441,.024,.428,.191,.041,0x869183,M.metal)
  for(let tag of [g.sub(-1.213,0),g.sub(2.569,0)]){
    doorNotices(b,tag,y)
  }
  const hood=g.sub(-1.784,0)
  b.cub(hood,0,y+2.438,.252,.927,.546,.504,0x363938,M.metal)
  b.near(33,()=>{
    for(let i=-4;i<=4;i++)b.cub(hood,0,y+2.439+i*.048,.512,.825,.019,.037,0x4c5152,M.metal)
    for(let u of [-.31,.31])b.cub(hood,u,y+2.817,.255,.043,.207,.061,alloy,M.metal)
  })
}
function doorNotices(b,tag,y){
  for(let v of [1.967,1.567]){
    b.cub(tag,0,y+v,.02,.322,.365,.039,v>1.8?0xb9b09b:0xe1e0d4,M.panel)
    b.near(23,()=>{
      for(let j=0;j<5;j++)b.face(tag,-.065,y+v+.093-j*.044,.045,.118,.012,0x727f74,M.panel)
    })
  }
  b.face(tag,.073,y+1.565,.045,.155,.296,0x317254,M.panel)
}

export function rinseBay(ctx,h,g){
  const {b}=ctx,y=h.level,wall=h.f.sub(-145.619,-9.626,Math.PI)
  partition(ctx,wall.sub(0,-.865),6.118,1.73,0,4.393)
  skirting(b,wall,6.118,y)
  serviceLeaf(ctx,wall.sub(-1.692,0),y,false)
  serviceLeaf(ctx,wall.sub(1.69,0),y,true)
  eyeWash(ctx,h.f.sub(-149.684,-9.854,Math.PI),y)
  fireCase(ctx,g.sub(-1.043,0),y)
  // Narrow stripes of light fall across the floor from the doors
  // on the right. The actual overhead fittings here are switched off.
  for(const [u,tone] of [[-3.768,0x788987],[6.241,0x6688a1],[12.935,0x395676],[17.633,0x445f82]]){
    blueDoor(ctx,g.sub(u,0),y,u>0,'',true,tone)
    pool(ctx,g.sub(u,1.548),u<0?.694:1.219,2.971,u>8?.528:.389)
  }
  serviceLeaf(ctx,g.sub(2.864,0),y,false)
  paleDoors(b,g.sub(-7.134,0),y)
  serviceLeaf(ctx,g.sub(-13.727,0),y)
  serviceLeaf(ctx,g.sub(-18.016,0),y)
  hallCamera(b,g.sub(-19.54,1.57,1.413))
}

export function southReturn(ctx,h,g){
  const {b,site}=ctx,y=h.level,q=x=>g.sub(g.x-x,0)
  const alarm=x=>{
    const f=q(x)
    b.cub(f,0,y+1.379,.046,.143,.14,.091,0xaa332b,M.panel)
    b.face(f,0,y+1.381,.096,.088,.089,china,M.panel)
    b.cub(f,0,y+1.987,.027,.366,.519,.049,china,M.panel)
    for(let j=0;j<8;j++)b.face(f,0,y+2.149-j*.047,.056,.273,.011,j?0x777879:0xab3531,M.panel)
  }
  alarm(-181.074)
  const hazard=q(-180.39)
  b.cub(hazard,0,y+1.839,.017,.421,.613,.034,0xb7352e,M.panel)
  b.label(hazard,0,y+1.83,.04,.208,.447,'禁烟',0xffffff,{size:31,vert:true})
  fireBox(ctx,q(-176.851).sub(0,.137),y)
  alarm(-171.321)
  steelDoor(ctx,q(-170.046),y,0xa5aaa8,true)
  blueDoor(ctx,q(-167.824),y,true,'',false,navy)
  access(b,q(-166.691),y,true)
  fireBox(ctx,q(-165.937).sub(0,.152),y)
  fireCase(ctx,q(-163.121),y)
  chalkboard(b,q(-159.841),y)
  for(let u of [-.279,.279])bin(ctx,h.f.sub(-157.289+u,9.786,-.185),y)
  blueDoor(ctx,q(-155.413),y,true,'',false,navy)
  const p=q(-153.198)
  const leaf=p.sub(.433,.018,.424).sub(-.437,0)
  b.cub(p,0,y+1.132,.036,1.039,2.288,.079,0x334466,M.metal)
  b.face(p,0,y+1.109,.081,.927,2.186,0xede7d6,M.studyGlass)
  b.cub(p,0,y+2.413,.033,.867,.219,.049,0xb83a25,M.panel)
  place(ctx,'school:south-open',leaf,y,(b,f)=>doorLeaf(b,f,-1,true,navy),46)
  site.block(...leaf(0,.061),.888,.132,leaf.a,'prop',y+2.247)
  couplet(b,leaf,y,'山建奇功')
  access(b,p.sub(-.697,0),y)
  fireBox(ctx,q(-152.09).sub(0,.131),y)
  waterBay(ctx,h.f.sub(-145.766,8.132),y,1,h.id,true)
  blueDoor(ctx,h.f.sub(-149.346,9.611),y,false,'',false,0x42556a)
  partition(ctx,h.f.sub(-149.361,9.388),1.618,.431,y,3.823)
  const door=q(-144.788)
  blueDoor(ctx,door,y,true,'',false,navy)
  couplet(b,door.sub(.263,0),y,'平安贺新春')
  couplet(b,door.sub(-.263,0),y,'年添福寿')
  access(b,door.sub(1.105,0),y)
  b.cub(door,0,y+2.418,.041,.884,.194,.036,0xc53624,M.panel)
  for(let u of [1.556,2.47,-1.467]){
    b.cub(door,u,y+2.143,.041,.874,.683,.036,0xb49e61,M.metal)
    b.face(door,u,y+2.141,.063,.819,.636,0xc1aa74,M.metal)
    for(let j=0;j<5;j++)b.face(door,u,y+2.319-.085*j,.066,j?.608:.247,.014,0x816a47,M.panel)
  }
  b.cub(door,-1.393,y+1.534,.021,.541,.418,.047,0xb4b5ae,M.panel)
  b.face(door,-1.393,y+1.655,.05,.499,.065,0x315387,M.panel)
  for(let j=0;j<4;j++)b.face(door,-1.387,y+1.579-j*.063,.052,.486,.021,0x898d91,M.panel)
  const lens=h.f.sub(-144.584,10.439)
  b.post(...lens(),3.523,3.779,.045,0xd0d3ce,8,.024,M.metal)
  b.ball(lens.x,3.506,lens.z,.084,.079,.084,0x39404b,8,5,M.glass)
}

export function westExhibit(ctx,g,y){
  const {b,site}=ctx
  for(const s of [-1,1]){
    const wall=g.sub(s*3.071,0)
    partition(ctx,wall.sub(0,-2.061),1.386,4.134,y,3.943)
    skirting(b,wall,1.392,y,false)
    if(s<0){
      classArrow(b,wall.sub(.299,0),y,'119-121',false)
      partition(ctx,wall.sub(-1.092,-.171),.814,.346,y,3.917)
      steelDoor(ctx,wall.sub(-.781,.011),y)
      fireCase(ctx,wall.sub(.699,-1.471,west),y)
    }else{
      blueDoor(ctx,wall,y,false,'',false,0x23283b)
      access(b,wall.sub(.568,0),y,true)
    }
  }
  const q=g.sub(.531,.151)
  // An easel, a leaning line drawing and red stems at the foot of the stairs.
  site.block(...q(),1.088,.484,q.a,'prop',y+1.895)
  for(let s of [-1,1]){
    b.rod(point(q,s*.341,y,-.011),point(q,s*.027,y+1.495,-.181),.031,0xb7884b,6)
    b.rod(point(q,s*.336,y+.993,-.091),point(q,s*.453,y+1.736,-.15),.021,0x6e4732,6)
  }
  b.cub(q,0,y+.776,-.073,.692,.044,.093,0xad733f,M.wood)
  b.cub(q,0,y+.354,.153,1.042,.703,.057,0xe0dfd3,M.panel)
  const sketch=b.atlas.draw('school:sketch',232,157,(c,w,h)=>{
    c.fillStyle='#eae9df';c.fillRect(0,0,w,h)
    c.lineWidth=1.1;c.strokeStyle='#565861'
    c.strokeRect(3,3,w-6,h-6)
    for(let j=0;j<10;j++){
      const x=9+20*j,t=63+Math.sin(j*2.319)*23
      c.strokeRect(x,t,19,121-t)
      for(let n=0;n<6;n++)if(t+6+n*9<119)c.strokeRect(x+2,t+3+n*9,14,3)
    }
    for(let k=0;k<5;k++){
      c.beginPath();c.moveTo(12,121+k*8)
      c.quadraticCurveTo(110,127,221,109+7*k);c.stroke()
    }
    c.fillStyle='#43474c';c.font='15px KaiTi';c.fillText('南京邮电大学',125,26)
  })
  b.face(q,0,y+.354,.184,1.032,.689,0xffffff,M.sign,1,1,sketch)
  b.near(29,()=>{
    for(let k=0;k<17;k++){
      const x=.346+.627*Math.sin(k*1.541),t=1.42+.383*Math.cos(k*2.031)
      const z=-.327+.221*Math.cos(k*11.481)
      b.rod(point(q,.247,y+.497,-.221),point(q,x,y+t,z),.012,0x573a2b,5,.006)
      for(let n=0;n<5;n++){
        const p=(x-.247)*(1-n*.083)+.247+Math.sin(k+1.67*n)*.071
        b.ball(...point(q,p,y+t-n*.081,z),.058,.084,.039,n%2?0xb34121:0x893518,5,3)
      }
    }
  })
}

// Clockwise routes in 2 and 4 turn past a tall window at the end of the
// garden. The mop rests against the short return, before the utility doors.
export function eastService(ctx,h,g){
  const {b}=ctx,y=h.level,f=h.f,two=h.id===2
  const face=f.sub(-71.965,-9.513,Math.PI)
  const core=face.sub(3.101,-2.225)
  partition(ctx,core,6.199,4.416,0,4.282,china,M.smallTile)
  skirting(b,face.sub(3.099,.001),6.166,y)
  const mop=f.sub(-71.963,-8.059,west)
  washTools(ctx,mop,y)
  const pane=f.sub(-71.967,-6.327,west)
  b.cub(pane,0,y+1.545,.048,1.856,2.934,.101,ink,M.metal)
  b.face(pane,0,y+1.546,.107,1.727,2.831,0xc6c6ab,M.studyGlass)
  b.cub(pane,0,y+1.584,.119,.038,1.997,.046,0x3b4452,M.metal)
  for(let j of [.733,2.526])b.cub(pane,0,y+j,.119,1.802,.048,.046,0x3b4452,M.metal)
  grate(b,mop.sub(0,.613),y+.022,2.873,.279)
  for(let x of [1.045,2.721,4.234]){
    const q=face.sub(x,.01)
    blueDoor(ctx,q,y,false,'',false,two&&x===4.234?0x8e5339:0x587695)
    b.cub(q,0,y+1.954,.105,.314,.148,.019,0xc3b489,M.panel)
    if(x<2){
      b.cub(q,0,y+1.594,.114,.282,.938,.036,0x556982,M.schoolDoor)
      b.cub(q,-.037,y+1.941,.145,.309,.124,.038,0xe2d2a0,M.panel)
    }
  }
  fireCase(ctx,face.sub(5.513,.024),y)
  const board=x=>g.sub(x-g.x,0)
  if(two){
    const p=face.sub(-.419,.271)
    bin(ctx,p,y)
    b.ball(...point(p,-.04,y+.541,.024),.13,.097,.092,0xecebd9,7,4,M.canvas)
    b.cub(p,-.079,y+.558,.053,.133,.138,.123,0xead39d,M.panel,.32)
    b.rod(point(face,.609,y+.139,.267),point(face,.757,y+1.198,.166),.014,0x383c40,6)
    b.cub(face,.608,y+.073,.233,.258,.112,.258,0x34363a,M.panel)
    b.cub(face,.608,y+.186,.224,.213,.149,.049,0x373637,M.panel)
  }
  if(!two)return
  for(const x of [-49.511,-51.726,-65.93,-76.957]){
    blueDoor(ctx,board(x),y,false,'',x!==-76.957)
    if(x===-65.93)access(b,board(x-.728),y,true)
    else b.cub(board(x),0,y+2.445,.04,.322,.121,.046,0xa79762,M.metal)
  }
  for(const x of [-54.386,-58.382,-62.49,-69.278,-73.476])highWindow(ctx,board(x),y,false,1.128,true)
  for(const x of [-53.482,-71.356])chalkboard(b,board(x),y)
}
