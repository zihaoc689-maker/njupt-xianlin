import {M} from './mesh.js'
import {fourth} from './fourth.js'
import {canteenWings} from './canteen-three.js'
import {firstCanteen} from './canteen-one.js'
import {secondCanteen} from './canteen-two.js'
import {diningThree} from './blocks.js'
import {column,hall,iron,kai,trim} from './architecture.js'
import {glazing,visor} from './public-facade.js'
import {castLetter} from './lettering.js'
import {foodRoom,foyer,lobby} from './refectory.js'
import {plantPot} from './interior.js'
import {bed} from './south.js'
import {relief} from './identity.js'

const brass=0xc69c5e,brown=0x754737,tile=0xe7decc,slate=0x3d515a,glass=0x416577
const silver=0xc9cfcc,jade=0x217457,navy=0x18495e,copper=0xae6649
// Each entrance leaf is hinged off the walking line. Keep the transom and
// the slab out of the aperture even when seen at a grazing angle.
function leaf(ctx,g,width,height){
  const {b,site}=ctx
  for(let s of [-1,1]){
    const pivot=g.sub(s*(width*.5-.114),.073,s*1.224)
    const f=pivot.sub(-s*.582,0)
    for(let z of [-1,1]){
      b.cub(f,z*.572,height*.5,0,.052,height-.079,.082,slate,M.metal)
      b.cub(f,0,height*.5+z*(height*.5-.073),0,1.156,.067,.081,slate,M.metal)
      b.cub(f,-s*.461,1.266,z*.121,.032,.737,.031,brass,M.metal)
      for(let y of [.974,1.543])b.cub(f,-s*.461,y,z*.062,.027,.024,.126,brass,M.metal)
    }
    ctx.clear.face(f,0,height*.5,0,1.108,height-.151,0x8cabba,M.clear)
    b.cub(f,0,1.121,0,1.105,.107,.014,0x93ae66,M.panel)
    site.block(...f(),1.126,.101,f.a,'wall',height)
  }
}
function outsideTrim(ctx,g){
  const {b}=ctx,edge=0x9d8e77,green=0x215858
  relief(b,g,-2.316,4.332,.764,.294)
  b.cub(g,-1.412,4.199,.764,1.407,.013,.027,0xfff1df,M.metal)
  b.near(122,()=>{
    for(const s of [-1,1]){
      for(const v of [2.451,2.749,2.997])b.cub(g,v*s,1.475,.993,.034,3.192,.053,silver,M.metal)
      for(let j=1;j<5;j++){
        b.cub(g,2.858*s,j*.898,.978,.49,.018,.023,brown,M.metal)
      }
      b.cub(g,s*3.695,2.277,.531,.831,4.646,.866,green,M.panel)
      for(let j=1;j<6;j++){
        b.cub(g,s*3.695,j*.791,.967,.845,.013,.012,0x153f36,M.metal)
        b.cub(g,s*3.695,j*.791-.014,.966,.845,.009,.01,0x83a586,M.metal)
      }
      for(const x of [3.271,4.108])b.cub(g,s*x,2.249,.97,.028,4.617,.045,0x317052,M.metal)
      for(const x of [2.474,3.674])b.cub(g,s*x,4.531,1.98,.024,.054,2.762,edge,M.metal)
    }
    for(let j=-3;j<=3;j++){
      const x=j*1.362
      for(const u of [-1,1]){
        const d=x+u*.616
        b.cub(g,d,4.507,2.816,.026,.046,.789,edge,M.metal)
        b.cub(g,d,4.889,3.608,.019,.411,.026,edge,M.metal)
      }
      b.post(...g(x,2.566),4.445,4.538,.134,slate,16,.132,M.metal)
      b.post(...g(x,2.566),4.436,4.447,.09,0xfff5d6,16,.094,M.light)
    }
    for(const h of [4.662,5.116]){
      b.cub(g,0,h,3.54,10.023,.038,.217,edge,M.metal)
      b.cub(g,0,h-.024,3.641,10.026,.014,.036,silver,M.metal)
    }
    // Drain outside the door swing and darker stone inlays in the paving.
    for(let i=-4;i<=4;i++){
      const [x,z]=g(.549*i,1.759)
      b.floor(x,-.044,z,.541,.189,0x778282,g.a,M.drain,[0,0,1,0,1,1,0,1])
    }
  })
  for(let s of [-1,1]){
      for(let k=0;k<2;k++)b.cub(g,(3.387+k*.283)*s,-.061,4.334,k?.11:.207,.013,8.315,k?0xb9a99b:0x978c81,M.slate)
      for(let i=0;i<3;i++){
        const v=2.573+i*2.46
        b.cub(g,s*1.642,-.061,v,3.284,.013,.115,0xafa397,M.slate)
        b.cub(g,s*5.551,-.061,v,3.652,.013,.115,0xafa397,M.slate)
      }
    // Low beds between the piers stay well behind the pedestrian street.
    const x=13.128
    bed(ctx,g.sub(s*x,4.366),6.184,1.427,'green',.284,.406)
    for(let j=-2;j<=2;j++)ctx.topiary.push([...g(s*x+j*1.21,4.366),.536,.636,.603])
  }
}
function openings(ctx,front){
  const {b,site}=ctx,warm=0x226356,accent=0x286757
  const name='第三食堂'
  leaf(ctx,front,5.096,3.134)
  outsideTrim(ctx,front)
  b.cub(front,0,3.894,.281,5.68,1.528,.928,warm,M.panel)
  b.cub(front,0,3.123,.211,5.822,.164,.919,slate,M.metal)
  b.cub(front,0,3.073,.483,4.981,.137,.113,silver,M.metal)
  castLetter(b,front,0,3.823,.839,3.95,.883,.071,name,0xfff7e4,brass,{font:kai,size:65,space:.164})
  b.label(front,-1.414,4.338,.766,1.432,.19,'南京邮电大学',trim,{size:26,font:kai})
  b.label(front,1.814,4.354,.759,1.47,.127,'CANTEEN 03',trim,{size:23,font:'Arial',space:.116})
  b.cub(front,0,4.767,1.651,9.796,.277,3.547,accent,M.panel)
  b.cub(front,0,4.892,3.473,9.979,.417,.254,silver,M.metal)
  b.cub(front,0,4.571,1.928,8.771,.097,2.727,0xab744c,M.panel)
  for(let s of [-1,1]){
    b.cub(front,2.852*s,2.267,.539,.52,4.632,.873,0xbda273,M.panel)
    b.cub(front,3.218*s,2.332,.417,.173,4.752,.62,0x1e5545,M.panel)
    b.cub(front,3.494*s,2.326,.271,.456,4.643,.473,jade,M.panel)
    site.block(...front(3.263*s,.49),1.719,.991,front.a,'column',4.614)
    glazing(ctx,front.sub(7.829*s,.186),8.148,.501,3.537,6,3,0,glass,slate)
    b.cub(front,7.879*s,.221,.275,8.489,.524,.727,navy,M.panel)
    b.cub(front,7.843*s,4.286,.341,8.363,.421,.721,navy,M.panel)
    plantPot(ctx,front.sub(s*3.019,1.478),-.056)
  }
  site.block(...front(0,1.731),9.81,3.547,front.a,'canopy',5.17,4.451)
  site.lights.push({x:front.x,z:front.z,r:6.8})
}

function thirdCanteen(ctx){
  const {b,site}=ctx,f=diningThree
  const w=85.7,d=48.04,g=f.sub(0,d*.5)
  const col=0xe1e1db
  hall(ctx,f,w,d,3,'meal',{skip:[0,1],color:col,foyer})
  canteenWings(ctx)
  foodRoom(ctx,lobby(f,d),true)
  openings(ctx,g)
  const n=10,pitch=(w-1.46)/n
  const tint=0xaea9a0
  for(let j=0;j<n;j++){
    const u=pitch*(j+.5-n*.5),outside=Math.abs(u)>12.09
    const panel=g.sub(u,0)
    if(outside){
      const x=Math.max(12.17,Math.abs(u)-pitch*.5+.461),end=Math.abs(u)+pitch*.5-.456
      glazing(ctx,g.sub(Math.sign(u)*(x+end)*.5,.057),end-x,.673,3.33,6,3,0,glass,iron)
      b.cub(panel,0,.246,.172,pitch+.179,.725,.374,0x8b8073,M.slate)
    }
    for(let k of [1,2]){
      const y=k*4.55
      glazing(ctx,panel.sub(0,.083),pitch-.694,y+.816,3.128,6,3,0,glass,slate)
      b.cub(panel,0,y+.526,.272,pitch-.366,.465,.688,0xece8db,M.limestone)
      b.cub(panel,0,y+3.977,.338,pitch-.366,.174,.872,trim,M.metal)
      b.cub(panel,0,y+1.365,.616,pitch-.5,.061,.069,silver,M.metal)
      for(let x of [-2,0,2])b.cub(panel,x,y+1.061,.603,.039,.583,.051,iron,M.metal)
    }
  }
  for(let j=0;j<=n;j++){
    const x=(j-n/2)*pitch
    if(j===n/2){
      b.cub(g,0,9.301,.189,.613,8.582,.511,col,M.limestone)
      continue
    }
    const u=1.735
    column(ctx,g,x,u,-.071,13.796,.376,0xacaca7,true)
    for(let t of [-1,1])b.cub(g,x+t*.317,7.115,u+.397,.052,12.967,.068,tile,M.panel)
    b.cub(g,x,6.852,.126,.709,13.435,.313,col,M.limestone)
    b.cub(g,x,1.195,1.758,.812,2.382,.81,0x8f8576,M.slate)
    b.cub(g,x,2.381,1.763,.83,.112,.829,silver,M.metal)
  }
  for(let k=1;k<=3;k++){
    const y=k*4.55-.226,overhang=2.773
    const sill=x=>b.cub(g,x,y,overhang*.5,w*.5-(k===1?4.955:0),.623,overhang,tint,M.brick)
    for(let s of [-1,1])sill(s*(w*.25+(k===1?2.478:0)))
    if(k!==1)b.cub(g,0,y+.339,overhang-.034,w+.162,.093,.319,trim,M.metal)
    for(let j=0;j<n;j++)if(k!==1||Math.abs(j+.5-n/2)>1)
      b.cub(g,(j+.5-n/2)*pitch,y-.339,overhang*.74,1.683,.07,.144,0xffdfae,M.light)
  }
  b.cub(g,0,13.814,1.455,w+1.527,.415,3.33,tile,M.limestone)
  for(let s of [-1,1]){
    const wing=g.sub(s*32.7,0)
    visor(ctx,wing,3.734,12.509,4.372,12,iron)
    for(let j=-2;j<=2;j++){
      const z=wing.sub(j*3.437,2.282)
      for(let k=-1;k<=1;k++)b.cub(z,k*.274,9.054,0,.121,8.408,.562,0x787b78,M.metal,.243*s)
    }
    bed(ctx,g.sub(s*31.572,5.997),12.275,1.772,'lime',.27,.498)
  }
  site.plaza(...g(0,10.04),91.64,21.58,g.a)
  for(let s of [-1,1])ctx.bikes.push([g.sub(s*19,11),24])
}

export function restaurants(ctx){
  firstCanteen(ctx)
  secondCanteen(ctx,leaf)
  thirdCanteen(ctx)
  fourth(ctx)
}

