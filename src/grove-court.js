import {groveAxis as F} from './grove-plan.js'
import {M} from './mesh.js'
import {rng,TAU} from './math.js'
import {bareTree,shadeTree} from './route-grove.js'
import {groveTree} from './grove-planting.js'
import {topiary} from './topiary.js'
import {curbing} from './service-garden.js'
import {point,curtain,shades} from './route-facade.js'
import {parkedCar} from './vehicles.js'
import {electricBike} from './electric-bike.js'
import {sharedCycle} from './shared-cycles.js'
import {litterBin} from './street-models.js'
import {place} from './details.js'
import {utilityCover} from './east-props.js'
import {leaves} from './roadside.js'

const turn=Math.PI/2,blue=0x26428b,metal=0xb6b6af
const coffee=F.sub(-263.421,29.724,Math.PI)
const bikePort=F.sub(-237.175,28.48,Math.PI)
export function artsPaving(site){
  function area(u,U,v,V,brick=false){
    const w=U-u,d=V-v,g=F.sub((U+u)/2,(V+v)/2)
    const pad=site.plaza(...g(),w,d,g.a,brick?'pavers':'slab')
    if(brick)pad.draw=b=>b.floor(g.x,-.057,g.z,w,d,0xb8a286,g.a,M.courtBrick)
    pad.motors=true
  }
  area(-228.24,-196.49,8.636,21.348)
  area(-210.121,-203.127,-5.406,8.636)
  area(-203.127,-196.49,-25.637,8.636)
  area(-231.44,-228.24,14.501,31.231,true)
  area(-305.51,-231.44,15.081,19.401,true)
  area(-305.51,-254.927,19.401,32.676,true)
  area(-254.927,-231.44,25.884,31.231,true)
  area(-231.44,-225.887,24.845,31.231,true)
  area(-255.884,-244.078,10.673,15.081,true)
  area(-303.108,-255.884,12.711,15.081,true)
  area(-212.641,-207.632,21.348,25.187)
  area(-298.334,-287.156,-23.316,12.711)
  area(-240.263,-233.017,5.382,14.557)
  site.reserve(...F(-265,7.475),92.58,53.66,F.a)
}

export function groveHedge(ctx,g,w,d,h,kind='laurel'){
  const {site}=ctx,y=site.floor(...g())
  topiary(ctx,g,y,w,d,h,kind)
  const bush=site.block(...g(),w*.976,d*.933,g.a,'hedge',y+h)
  site.grove.hedges.push(bush)
}
export function groveCar(ctx,g,id){
  const {site}=ctx
  site.grove.parked.push(parkedCar(ctx,g,site.floor(...g()),id))
}
export function groveCycle(ctx,g,i,motor=false,size=1){
  const {site}=ctx,y=site.floor(...g())
  let o
  if(motor)o=electricBike(ctx,g,y,i%5,size,i%3===0?i%4+1:0,i%4===1?1:0)
  else{
    sharedCycle(ctx,g,y,size,i%8)
    o=site.block(...g(),.526*size,1.644*size,g.a,'prop',y+1.15*size)
  }
  site.grove.cycles.push(o)
}

export function squarePit(ctx,g,w,d,raised=.28,cover=0x80684b){
  const {site,b}=ctx,y=site.floor(...g()),h=raised+y
  b.cub(g,0,h-.127,0,w,.247,d,0xa49e93,M.granite)
  for(let i of [-1,1]){
    b.cub(g,i*(w/2-.119),h,0,.241,.123,d,0xb49e8b,M.curb)
    b.cub(g,0,h,i*(d/2-.118),w-.476,.121,.242,0xb49e8b,M.curb)
  }
  b.floor(g.x,h+.004,g.z,w-.472,d-.473,cover,g.a,M.gravel)
  if(raised>.18)site.grove.fixtures.push(site.block(...g(),w,d,g.a,'island',h+.06))
  return h+.004
}

function vergePost(ctx){
  const {b,site}=ctx,ivory=0xd6d7cf,metal=0xa9aaa3
  const f=F.sub(-195.53,21.53,.958)
  const rod=(a,c,r,tint=ivory)=>b.rod(point(f,...a),point(f,...c),r,tint,8,r,M.metal)
  b.post(...f(),-.126,5.174,.097,ivory,10,.061,M.metal)
  b.post(...f(),-.126,.078,.216,0x949083,10,.22,M.curb)
  b.post(...f(),1.331,1.655,.094,0x3666a1,10,.092,M.paint)
  b.post(...f(),1.631,1.656,.097,0xbdbdb9,10,.097,M.metal)
  b.cub(f,-.164,2.487,.048,.327,.479,.227,0x687076,M.metal)
  b.cub(f,-.166,2.487,.167,.293,.447,.017,metal,M.panel)
  for(const y of [2.335,2.619,2.897,3.376])b.post(...f(),y,y+.057,.099,0x767b7e,10,.102,M.metal)
  for(let [u,y] of [[.397,3.374],[-.397,2.916]]){
    rod([0,y,0],[u,y,0],.028,metal)
    const h=f.sub(u,.023,u>0?.852:-.441)
    b.cub(h,0,y+.075,.085,.144,.121,.241,0xc7cbc5,M.metal)
    b.cub(h,0,y+.074,.213,.124,.107,.017,0x252f32,M.metal)
    b.cub(h,0,y+.145,.109,.171,.016,.336,ivory,M.metal)
  }
  rod([0,.054,0],[-.118,2.296,-.083],.017)
  rod([0,4.807,0],[.827,4.807,.077],.036)
  rod([0,4.441,0],[.502,4.807,.038],.021)
  b.cub(f,.684,4.881,.061,.362,.114,.181,0x606469,M.panel)
  site.grove.fixtures.push(site.pole(...f(),.202,'prop',5.174))
  const cover=F.sub(-190.822,24.561,-.226)
  b.post(...cover(),-.156,.027,.469,0x78776e,23,.449,M.concrete)
  utilityCover(ctx,cover,.028,1.192)
}

function quad(ctx){
  vergePost(ctx)
  const {b,site}=ctx
  const r=rng(4829)
  // A low stone return between the first stair landing and the motor bay.
  const soil=squarePit(ctx,F.sub(-209.466,10.317),6.649,2.743,.389)
  for(const [x,z] of [[-211.497,10.938],[-209.474,9.612],[-207.081,10.487]]){
    bareTree(ctx,F.sub(x,z,r(0,TAU)),r(.71,1.165),true,false,{y:soil})
  }
  for(const [x,z] of [[-204.172,8.637],[-203.119,1.598],[-203.069,-5.553],[-203.069,-12.903],[-203.138,-20.519]]){
    const g=F.sub(x,z)
    const base=squarePit(ctx,g,1.42,1.42,.051)
    bareTree(ctx,g.sub(0,0,r(0,TAU)),r(.657,.85),false,true,{y:base})
  }
  for(let i=0;i<4;i++){
    const g=F.sub(-196.413,9.219-i*7.751,r(-.031,.083))
    bareTree(ctx,g,r(.481,.718),false,true)
  }
  for(let x of [-200.351,-206.873,-213.617,-220.273,-226.54]){
    const g=F.sub(x,22.137,r(0,TAU))
    if(site.roadAt(...g(),.536))continue
    bareTree(ctx,g,r(.886,1.159))
  }
  for(let x of [-219.33,-225.294])groveHedge(ctx,F.sub(x,23.126),4.683,.981,.596,'redtip')
  groveHedge(ctx,F.sub(-215.438,9.795),4.895,1.051,.523)
  groveHedge(ctx,F.sub(-231.866,10.546),4.152,1.098,.575,'redtip')
  curbing(b,F(-228.109,21.332),F(-212.765,21.332),.032,.113)
  curbing(b,F(-207.619,21.332),F(-198.598,21.332),.032,.113)
  curbing(b,F(-196.535,9.059),F(-196.535,-24.848),.077,.143)
  groveCar(ctx,F.sub(-216.493,12.114,turn-.017),'crossover')
  const near=F.sub(-239.753,12.289,.417)
  groveTree(ctx,near,3.718,4.295,1)
  b.post(...near(),-.031,1.077,.109,0xe8dfcf,10,.078,M.limewash)
  for(const [x,z,w] of [[-237.14,10.544,3.63],[-242.517,11.557,3.943]])groveHedge(ctx,F.sub(x,z),w,1.021,.599,'redtip')
  groveHedge(ctx,F.sub(-276.254,11.456),10.452,1.1,1.206)
  groveHedge(ctx,F.sub(-260.533,12.116),7.961,1.629,1.094)
  const sign=F.sub(-261.473,13.721)
  b.cub(sign,0,.575,0,1.884,1.321,.121,0x929183,M.granite)
  b.cub(sign,0,1.249,0,1.903,.056,.163,0xb2b3aa,M.curb)
  b.label(sign,0,.831,.064,1.374,.231,'文科楼','#434541',{size:44})
  site.grove.fixtures.push(site.block(...sign(),1.884,.128,sign.a,'wall',1.277))
  // The camera passes the open end of the cycle shelter on the left.
  litterBin(ctx,F.sub(-232.458,19.953,turn))
  for(let i=0;i<4;i++){
    const g=F.sub(-235.136-i*5.63,22.761+i%2*.486,r(0,TAU))
    if(i===0)bareTree(ctx,g,.735,false,true)
    else groveTree(ctx,g,3.667+i*.467,4.354+i*.274,i)
  }
  for(let i=0;i<63;i++){
    const g=F.sub(r(-253.977,-232.417),r(19.613,25.612),r(0,TAU)),n=i%4
    place(ctx,'windfall-'+n,g,-.112,b=>leaves(b,n),26,1.217,1,1.3,false)
  }
}


// A shallow arched shelter has a continuous rear spine. Riders can pass
// behind the parked scooters or walk in from either uncovered end.
export function bikeCanopy(ctx,g,count,step=3.427,shelves=false){
  const {b,site}=ctx,len=count*step,y=site.floor(...g()),S=site.grove
  const roof=z=>y+2.766-.092*z*z+.041*z
  const p=(x,z,h=0)=>point(g,x,roof(z)+h,z)
  for(let i=0;i<=count;i++){
    const x=(i-count*.5)*step
    b.cub(g,x,y+1.178,-1.352,.13,2.584,.138,metal,M.metal)
    b.cub(g,x,y+.06,-1.352,.264,.13,.263,0x797970,M.curb)
    b.rod(point(g,x,y+1.793,-1.352),p(x,.789,-.116),.042,metal,7,.042,M.metal)
    S.fixtures.push(site.pole(...g(x,-1.352),.127,'prop',y+2.28))
    for(let j=0;j<8;j++){
      const z=(j-4)*.439,Z=z+.439
      b.rod(p(x,z,-.097),p(x,Z,-.097),.064,metal,7,.064,M.metal)
      if(i===count)continue
      b.quad(p(x,Z),p(x+step,Z),p(x+step,z),p(x,z),i%2?0xc8c8bb:0xcccbbe,M.standingSeam)
      b.quad(p(x,z,-.056),p(x+step,z,-.056),p(x+step,Z,-.056),p(x,Z,-.056),0xbdbeb6,M.soffit)
    }
    if(i<count){
      const u=x+step*.5
      b.cub(g,u,y+2.523,-.174,1.029,.04,.098,0xfff0cf,M.light)
      if(shelves){
        b.cub(g,u,y+.91,-1.277,step-.124,.121,.186,0x918b81,M.metal)
        b.near(57,()=>{
          for(let k=-2;k<=2;k++){
            b.cub(g,u+k*.524,y+.912,-1.169,.106,.113,.053,0x364355,M.panel)
            b.face(g,u+k*.524,y+.93,-1.138,.042,.051,0x60ba91,M.light)
          }
        })
      }
    }
  }
  for(const z of [-1.756,-.876,.888,1.756]){
    b.cub(g,0,roof(z)-.079,z,len+.23,.122,.138,metal,M.metal)
  }
  S.fixtures.push(site.block(...g(),len,3.557,g.a,'canopy',y+2.86,y+2.28))
}

function port(ctx){
  const {site,b}=ctx,g=bikePort,r=rng(5562)
  bikeCanopy(ctx,g,6,3.407,true)
  for(let j=0;j<24;j++){
    if(j===9||j===14)continue
    const k=g.sub((j-11.5)*.838,.174+r(-.102,.232),r(-.166,.105))
    groveCycle(ctx,k,j,j%4!==2,r(.891,1.053))
  }
  for(let j=0;j<7;j++)groveCycle(ctx,g.sub(1.842+j*.992,2.292,r(-.32,-.147)),41+j,j%3===0,.933)
  for(let i of [-1,1])b.cub(g,10.48*i,-.056,0,.089,.018,4.982,0xecdfc0,M.wornPaint)
  // Yellow outdoor cabinets stand just beyond the last truss.
  const f=g.sub(13.469,.037,-.23)
  b.cub(f,0,1.056,0,3.798,2.209,.991,0xe1a752,M.paint)
  b.cub(f,0,2.193,0,3.958,.114,1.142,0xeeab37,M.paint)
  b.cub(f,0,.042,0,3.747,.233,.947,0x8e8775,M.metal)
  for(let i=-4;i<=4;i++){
    for(let j=0;j<6;j++){
      const x=i*.409,y=.319+.318*j
      if(!i&&j>1&&j<5)continue
      b.cub(f,x,y,.497,.397,.307,.046,i===-3&&j===2?0xefc175:0xe8af58,M.paint)
      b.near(42,()=>b.cub(f,x+.117,y,.524,.046,.014,.008,0x866641,M.metal))
    }
  }
  b.cub(f,0,1.246,.521,.368,.657,.111,0x30353d,M.panel)
  b.face(f,0,1.312,.581,.296,.407,0x557597,M.screen)
  b.face(f,0,1.011,.581,.173,.036,0xf0e1b6,M.light)
  site.grove.fixtures.push(site.block(...f(),3.807,.996,f.a,'prop',2.246))
  groveCycle(ctx,g.sub(15.997,1.046,.285),4,true)
}

function coffeeStand(ctx){
  const {b,site}=ctx,g=coffee,w=6.272,d=3.662
  site.grove.kiosk=site.block(...g(),w,d,g.a,'building',3.15)
  b.cub(g,0,1.481,0,w,3.108,d,0xd7d5cb,M.panel)
  b.cub(g,0,.135,0,w+.082,.387,d+.094,0x5b6264,M.metal)
  for(let i of [-1,1]){
    const h=g.sub(i*w*.5,0,i*turn)
    b.cub(h,0,1.349,.013,d,.223,.057,blue,M.panel)
    b.cub(h,0,1.448,.018,d,.061,.057,0x6784bf,M.panel)
    shades(b,h,-.864,1.812,.071,1.018,8,.096,.093,0x747a7f)
    b.cub(g,3.129*i,1.499,1.783,.117,3.112,.127,0x8f9494,M.metal)
  }
  const front=g.sub(0,1.844)
  curtain(b,front,0,1.146,.037,4.872,1.372,5,[1.152],0x56626c,0x757978)
  b.cub(front,0,1.027,.194,5.402,.145,.559,0x969797,M.metal)
  b.cub(front,0,2.751,.121,w+.276,.409,.501,0xf2f0e7,M.panel)
  b.cub(front,0,3.295,.082,5.945,.788,.229,blue,M.panel)
  b.label(front,.141,3.315,.205,4.759,.465,'luckin coffee  瑞幸咖啡','#f7f9fa',{size:41,bold:700})
  // Small enamel cup pictogram at the left edge of the fascia.
  b.near(65,()=>{
    const pt=(u,v)=>point(front,-2.577+u,3.315+v,.217)
    const edge=(x,y,u,v,r=.018)=>b.rod(pt(x,y),pt(u,v),r,0xf5f7f4,6,r,M.paint)
    edge(-.165,.056,.118,.056)
    edge(-.143,.052,-.109,-.122)
    edge(.094,.052,.062,-.122)
    edge(-.109,-.122,.062,-.122)
    for(let i=0;i<6;i++){
      const loop=t=>[.086+.106*Math.sin(t*Math.PI/6),-.012+.058*Math.cos(t*Math.PI/6)]
      edge(...loop(i),...loop(i+1),.014)
    }
    edge(-.171,-.176,.145,-.176)
    for(let x of [-.063,.023]){
      edge(x,.104,x+.034,.165,.013)
      edge(x+.034,.165,x+.016,.213,.013)
    }
  })
  b.cub(front,0,2.526,.251,w-.386,.029,.067,0xfffbea,M.light)
  const [x,z]=front(0,1.297)
  site.lights.push({x,z,y:2.641,r:5.273})
  const umbrella=g.sub(5.069,1.267)
  b.post(...umbrella(),-.09,2.926,.046,metal,9,.046,M.metal)
  b.post(...umbrella(),-.071,.161,.349,0x514f4c,11,.283,M.metal)
  site.grove.fixtures.push(site.pole(...umbrella(),.316,'prop',2.9))
  const p=(i,R,y)=>point(umbrella,R*Math.cos(TAU*i/10),y,R*Math.sin(TAU*i/10))
  for(let i=0;i<10;i++){
    const c=i%2?0x234183:0x1f3976
    b.tri(p(i+1,1.777,2.265),p(i,1.777,2.265),p(i,0,2.916),c,M.canvas)
    b.quad(p(i,1.777,2.265),p(i+1,1.777,2.265),p(i+1,1.777,2.099),p(i,1.777,2.099),c,M.canvas)
    b.rod(p(i,0,2.848),p(i,1.778,2.226),.019,metal,6,.018,M.metal)
  }
}

function motorCourt(ctx){
  const {site}=ctx
  groveCar(ctx,F.sub(-258.277,22.756,turn+.265),'electric')
  for(let [i,x] of [-266.161,-274.174,-282.127,-290.321].entries()){
    const g=F.sub(x,21.102)
    const y=squarePit(ctx,g,2.25,2.041,.362)
    bareTree(ctx,g.sub(0,0,2.413*i),.654+i*.055,false,true,{y})
  }
  for(let [x,z,a,id] of [[-278.272,20.908,turn+.013,1],[-278.417,23.672,turn-.013,5],[-279.116,26.635,turn-.021,7],
    [-275.748,30.126,Math.PI-.019,2],[-272.977,30.097,Math.PI+.027,0],[-286.189,29.795,Math.PI+.023,1],
    [-289.335,29.936,Math.PI-.061,3],[-299.423,23.418,turn-.163,2]]){
    groveCar(ctx,F.sub(x,z,a),id)
  }
  for(let x of [-293.846,-301.39])shadeTree(ctx,F.sub(x,20.992),.993,'camphor',true)
  for(let x of [-283.771,-291.092,-298.786])shadeTree(ctx,F.sub(x,11.378),1.074,'camphor',true)
  // Keep a walk-through gap between the dark cars and the granite edge.
  groveHedge(ctx,F.sub(-299.846,11.416),5.816,1.517,.932)
  site.grove.bays=true
}
export function groveCourt(ctx){
  quad(ctx)
  port(ctx)
  coffeeStand(ctx)
  motorCourt(ctx)
}
