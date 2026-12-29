import {serviceCenter as f} from './blocks.js'
import {M} from './mesh.js'
import {rng,TAU,dist,middle} from './math.js'
import {place} from './details.js'
import {windmillPalm} from './fan-palm.js'
import {topiary,border} from './topiary.js'
import {tripod,leaves} from './roadside.js'
import {bareTree,shadeTree} from './route-grove.js'
import {waste} from './route-signs.js'
import {notice,noCycles,chargeSign} from './service-signs.js'
import {dishLamp} from './tao-service.js'
import {bench} from './street-models.js'
import {parkedCar} from './vehicles.js'
import {grassBays} from './grass-bays.js'
import {stripe} from './road-marks.js'
import {sharedCycle} from './shared-cycles.js'
import {electricBike} from './electric-bike.js'

const quarter=Math.PI/2,cream=0xe6e1d4,ochre=0xe4be59
const paving=-.047
export function curbing(b,p,q,y=.051,w=.15){
  const n=Math.ceil(dist(p,q)/1.171),g=middle(p,q),step=dist(p,q)/n
  b.cub(g,0,y-.113,0,n*step,.193,w-.014,0x6c6a64,M.concrete)
  for(let i=0;i<n;i++)b.cub(g,(i+.5-n/2)*step,y-.057,0,step-.008,.116,w,0xb8b6ae,M.curb)
}

function edge(ctx){
  const {b,site}=ctx
  const slab=(x0,x1,z0,z1)=>site.plaza(...f((x0+x1)*.5,(z0+z1)*.5),x1-x0,z1-z0,f.a,'slab')
  slab(-42.867,-38.245,-11.736,20.831)
  slab(-42.923,31.149,20.826,22.888)
  slab(-11.21,-3.46,16.663,20.831)
  slab(-43.144,-40.239,-31.632,-11.74)
  slab(-57.561,-48.229,-17.206,-12.428)
  slab(-55.287,-48.226,-12.432,-11.414)
  slab(-57.342,-48.311,18.37,20.913)
  slab(-48.667,-39.143,23.114,28.621)
  // The waiting and cycle strips turn past a rounded island at the last
  // window. Paint follows the granite kerb around the entire radius.
  const corner=[]
  for(let i=0;i<=11;i++){
    const a=i*Math.PI/22
    corner.push(f(-37.66+3.155*Math.cos(a+quarter),17.587+3.155*Math.sin(a+quarter)))
  }
  const wall=[[30.922,20.746],[-3.453,20.746],[-11.235,20.746],[-37.659,20.746]].map(([u,v])=>f(u,v))
  curbing(b,wall[0],wall[1])
  curbing(b,wall[2],wall[3])
  for(let x of [-11.309,-3.394,30.889])curbing(b,f(x,16.83),f(x,20.767))
  curbing(b,f(-40.815,17.588),f(-40.815,16.148))
  // Mask the continuation of the service slab below the rounded verge.
  const pivot=f(-38.178,16.286)
  const lift=([x,z])=>[x,.024,z]
  let a1
  for(let [i,p] of corner.entries()){
    if(i>0){
      curbing(b,corner[i-1],p)
      b.tri(lift(pivot),lift(corner[i-1]),lift(p),0x877f5b,M.grass)
    }
    const a=i*Math.PI/22,v=f(-37.66-3.512*Math.sin(a),17.587+3.512*Math.cos(a))
    if(a1)stripe(b,a1,v,.106,ochre,-.034)
    a1=v
  }
  stripe(b,a1,f(-41.172,-24.38),.105,ochre,-.034)
  stripe(b,f(-37.66,21.099),f(-18.463,21.099),.107,ochre,-.034)
  for(const [x1,x2] of [[-3.214,29.921],[-23.561,-12.315]]){
    stripe(b,f(x1,22.659),f(x2,22.659),.109,cream,-.034)
    for(let x of [x1,x2])stripe(b,f(x,20.827),f(x,22.705),.093,cream,-.031)
  }
  const keep=(x1,x2,z1,z2)=>{
    // Clip the diagonal paint to the four sides of the loading box.
    const path=[f(x1,z1),f(x2,z1),f(x2,z2),f(x1,z2)]
    for(let i=0;i<4;i++)stripe(b,path[i],path[(i+1)%4],.101,ochre,-.034)
    for(let i=z1+x1+2.217;i<x2+z2-.71;i+=2.217){
      const a=Math.max(x1,i-z2),d=Math.min(x2,i-z1)
      stripe(b,f(a,i-a),f(d,i-d),.091,ochre,-.033)
    }
  }
  // A faint yellow rectangle is still visible in the concrete opposite
  // the side door. The traffic lane cuts through the middle of two sides.
  const wear=rng(441809)
  for(let side of [-1,1])for(let i=0;i<2;i++){
    const g=f.sub(34.696+side*i*1.981,25.398+side*(1-i)*1.333,quarter*i)
    const half=i?1.303:2.01
    for(let u=-half;u<half;){
      const v=Math.min(half,u+wear(.048,.451)),a=wear(-.015,.015)
      if(wear()>.178)stripe(b,g(u,a),g(v,a),wear(.057,.105),wear()<.41?0xcbbc86:0xd6c58b,.007)
      u=v+wear(.001,.063)
    }
  }
  keep(37.832,46.914,17.893,22.516)
  keep(43.212,46.914,10.237,17.87)
  stripe(b,f(34.711,16.694),f(34.711,22.92),.107,ochre,-.031)
  stripe(b,f(34.711,22.815),f(47.084,22.815),.104,ochre,-.03)
  for(let x of [-15.718,17.119,26.231,43.234]){
    const [u,v]=f(x,23.114)
    b.floor(u,.006,v,.798,.335,0x525453,f.a,M.drain)
  }
  const g=f.sub(59.446,-4.753)
  const path=site.services.walk=site.plaza(...g(),2.845,55.211,g.a,'pavers')
  path.draw=b=>b.floor(g.x,paving,g.z,2.845,55.24,0xbb9e84,f.a,M.herringbone)
  for(let s of [-1,1])curbing(b,g(s*1.479,-27.611),g(s*1.479,27.528),.007,.122)
  curbing(b,f(21.702,28.593),f(57.873,28.593))
  curbing(b,f(-40.153,28.593),f(-48.528,28.593))
  curbing(b,f(-48.615,21.127),f(-48.615,28.683))
  curbing(b,f(-48.522,-17.122),f(-48.522,-34.479))
  curbing(b,f(-57.404,-12.345),f(-54.586,-12.345))
  for(let [a,z] of [[-12.636,8.174],[12.359,21.891]]){
    curbing(b,f(53.393,a),f(53.393,z),-.013,.126)
  }
}

function shrub(ctx,g,y,w,h,leg=0,kind='laurel'){
  const {b,site}=ctx
  if(leg>0){
    b.post(...g(),y-.13,y+leg+.124,.074*w,0x534738,9,.045*w,M.bark)
    for(let i=0;i<4;i++){
      const p=g.sub(0,0,i*1.571)
      const [x,z]=p(.179*w,0)
      b.rod([g.x,y+leg*.5,g.z],[x,y+leg+.263*h,z],.037*w,0x594638,6,.024*w,M.bark)
    }
  }
  topiary(ctx,g,y+leg,w,w*.927,h,kind,true)
  site.services.fittings.push(site.pole(...g(),w*.381,'hedge',y+h+leg))
}

function leafy(ctx){
  const {site,b}=ctx,S=site.services
  S.palms=[]
  const rows=[[54.223,-8.14,.824],[55.894,-7.295,.741],[57.046,-9.156,.404],[54.285,-10.472,.583],
    [55.867,-9.608,.895],[57.36,-11.336,.732],[54.982,-12.141,.84]]
  for(let [j,[x,z,h]] of rows.entries()){
    const g=f.sub(x-.249,z-.926,2.4*j),s=.811+h*.237
    place(ctx,'windmill-palm-'+j%2,g,-.117,b=>windmillPalm(b,j%2),165,s,h,s)
    S.palms.push(site.pole(...g(),.175,'tree',4.68*h))
  }
  for(let [x,z,d] of [[54.872,7.739,3.319],[56.682,9.259,2.58],[54.418,10.154,2.134]]){
    const g=f.sub(x,z,-.981)
    shrub(ctx,g,-.116,d,d*1.204,.456)
    if(d>3){
      place(ctx,'tree-stays',g,-.101,tripod,59,1.923,1.389,1.923)
    }
  }
  for(let [i,x] of [-35.342,-31.216,-17.923,-13.182,1.953,6.216,10.234,14.612,19.554,23.772,28.667].entries()){
    shrub(ctx,f.sub(x,18.823,i*.725),-.117,i%4===1?2.249:2.063,1.582+.122*(i%3),.342,i%4===1?'privet':'laurel')
  }
  for(let [x,d,z] of [[21.694,57.673,29.31],[-38.747,21.525,35.444],[-55.122,-48.903,21.72],[-55.224,-48.964,29.193]]){
    border(ctx,f(x,z),f(d,z),-.118,1.232,z===29.31?1.202:.974,z===29.31?'redtip':'laurel')
  }
  for(let [z,t] of [[-11.811,18.209],[21.832,28.673],[-34.767,-18.164]]){
    border(ctx,f(-55.622,z),f(-55.622,t),-.117,1.266,1.041,'redtip')
  }
  for(let z of [16.211,11.929,5.931,-2.011,-8.961,-20.067]){
    const g=f.sub(-58.913,z,z)
    shrub(ctx,g,-.118,1.966,1.614,.396)
  }
  const r=rng(4803)
  const fall=(x,z,a=0,y=-.108)=>{
    const g=f.sub(x,z,a),i=Math.floor(r(0,4))
    place(ctx,'windfall-'+i,g,y,b=>leaves(b,i),26,1.35,1.21,1.47,false)
  }
  for(let j=0;j<76;j++)fall(r(-55.257,-49.325),r(-21.626,-17.434),r(0,TAU))
  for(let j=0;j<157;j++){
    const z=r(8.26,21.149),x=r(53.52,57.663),y=site.floor(...f(x,z))
    if(y<-.096)fall(x,z,r(0,TAU),y+.006)
  }
  for(let j=0;j<87;j++)fall(r(-36.329,30.502),20.995,r(-.237,.316),paving+.003)
  for(let j=0;j<36;j++)fall(57.53,r(-31.143,21.737),quarter)
  for(let j=0;j<48;j++)fall(r(-37.633,20.403),34.288,.06,paving+.003)
}

function vehicles(ctx){
  const {site}=ctx,S=site.services
  S.southLot=grassBays(ctx,S,f.sub(-8.541,31.535,Math.PI),22,2.731,6.074,
    {0:0,1:5,2:2,3:7,4:0,5:1,7:0,8:5,9:2,11:3,13:5,14:2,15:0,16:3,17:0,19:5,20:0,21:0})
  S.westLot=grassBays(ctx,S,f.sub(-51.536,3.213,quarter),11,2.759,6.197,{0:1,1:5,2:0,3:5,4:0,5:6,6:2},[7,8,9,10])
  S.endBays=grassBays(ctx,S,f.sub(-51.71,25.479,quarter),2,2.833,5.917,{0:'crossover',1:2})
  // The side road runs between the nose-in bays and the loading area.
  // Keep its turn, the dropped kerb and the side ramp free of vehicles.
  for(let x of [51.741,54.073,56.401])stripe(ctx.b,f(x,16.181),f(x,21.313),.067,cream,-.035)
  stripe(ctx.b,f(51.741,16.181),f(56.401,16.181),.061,cream,-.035)
  S.parked.push(parkedCar(ctx,f.sub(55.286,18.739,Math.PI-.021),paving,2))
  S.parked.push(parkedCar(ctx,f.sub(52.869,18.582,Math.PI-.019),paving,3))
  S.parked.push(parkedCar(ctx,f.sub(32.296,21.297,-quarter+.014),paving,0))
  // The three small bicycles in front of the red lettering are inside
  // the service apron, clear of the side ramp and the hatching.
  for(const [u,v,id,angle] of [[31.978,18.214,9,-.07],[32.872,18.239,7,.113],[33.716,18.068,9,.065],
    [26.744,21.666,11,-.047],[24.135,21.816,10,.15],[10.842,21.763,4,.219],[9.701,21.609,3,-.179]]){
    const g=f.sub(u,v,angle)
    sharedCycle(ctx,g,paving,.98,id)
    S.cycles.push(site.block(...g(),.544,1.672,g.a,'prop',1.125))
  }
  for(let [x,z,id,a,y=paving] of [[19.296,21.708,1,-.116],[15.746,21.796,1,-.195],[20.477,21.693,2,.194],[13.936,21.551,1,-.09],[3.559,21.593,0,.089],
    [.081,21.526,1,-.231],[-2.391,21.883,0,.257],[-3.317,21.82,1,.142],[-13.789,21.562,1,-.019],
    [5.593,21.767,3,.094],[1.473,21.873,1,-.083],[-1.075,21.733,0,.044],[-15.923,21.697,2,-.136],
    [-39.349,1.589,0,1.771,.287],[-39.275,12.667,1,1.407,.287],[-39.226,13.699,3,1.632,.287]]){
    S.cycles.push(electricBike(ctx,f.sub(x,z,a),y,id,1,x>0&&id===1?2:0,x===5.593?1:0))
  }
}

function furniture(ctx){
  const {site,b}=ctx,S=site.services
  const pole=(g,y,build,name,w,d,h)=>{
    place(ctx,name,g,y,build,112)
    S.fittings.push(site.block(...g(),w,d,g.a,'prop',y+h))
  }
  for(let [x,z,a,y] of [[-39.299,20.333,-.231,.035],[53.458,21.873,1.964,paving],[7.832,20.19,.029,-.116]]){
    pole(f.sub(x,z,a),y,waste,'road-recycling',1.205,.49,1.299)
  }
  pole(f.sub(57.165,21.762,2.311),-.117,notice,'values',1.226,.077,2.292)
  pole(f.sub(-2.603,20.114),-.118,(b,g)=>notice(b,g,true),'security-notice',.951,.074,1.873)
  for(let [x,z,a] of [[-40.379,21.301,-.424],[-14.571,21.289,.541]])pole(f.sub(x,z,a),paving,noCycles,'no-cycles',.611,.54,.657)
  for(let [x,z] of [[-54.766,-11.527],[-54.775,3.398]])pole(f.sub(x,z,1.761),-.117,chargeSign,'bay-instructions',.516,.137,3.158)
  // Blue and white banded post beside the stainless notice case.
  const post=f.sub(56.557,20.28,.024)
  b.post(...post(),-.175,2.742,.047,0xe7e7e6,12,.046,M.paint)
  for(let j=0;j<4;j++)b.post(...post(),.077+j*.692,.419+j*.692,.048,0x2e5188,12,.048,M.paint)
  for(let s of [-1,1]){
    const g=post.sub(0,0,s*quarter)
    b.cub(g,0,2.41,.052,.244,.919,.082,0xaaa8a3,M.metal)
    b.face(g,0,2.41,.096,.183,.824,0xda9c46,M.paint)
  }
  S.fittings.push(site.pole(...post(),.068,'light',2.866))
  for(let x of [-36.986,-11.69,-.716,17.516,29.737])dishLamp(ctx,f.sub(x,20.039))
  for(let [x,z] of [[56.597,5.087],[56.811,-16.914],[-39.821,18.975],[-42.146,-15.479],[-60.184,-16.745]])dishLamp(ctx,f.sub(x,z))
}

export function serviceGarden(ctx){
  edge(ctx)
  vehicles(ctx)
  leafy(ctx)
  furniture(ctx)
}

export function serviceTrees(ctx){
  const {site}=ctx,S=site.services
  for(let [i,[x,z]] of [[-31.972,37.132],[-38.54,37.274],[-45.125,36.819],[-51.817,36.101],
    [-57.162,24.028],[-56.967,17.594],[-57.312,8.317],[-57.291,.976],[-57.217,-6.886],
    [-55.772,-18.979],[-50.436,-18.838],[-51.359,-26.516],[-51.608,-32.958]].entries()){
    const g=f.sub(x,z,1.816*i)
    if(site.roadAt(...g(),.722)||!site.valid(...g(),.66))continue
    bareTree(ctx,g,.991+i%4*.037,false,false,{plane:true})
  }
  // The near row runs from the palms to the first bay. Behind it a
  // second row continues all the way along the outer edge of the lot.
  for(let [x,z,h] of [[54.441,30.793,1.186],[47.787,30.824,1.269],[41.571,30.756,1.204],
    [35.387,30.791,1.135],[29.572,30.664,1.283],[23.313,30.826,1.288]]){
    shadeTree(ctx,f.sub(x,z),h,'plane')
  }
  // A broken understorey beyond the ring trail screens the uphill grass
  // behind the lane. Keep broad gaps at either path into the grove.
  const scrub=rng(184211)
  for(let i=0;i<28;i++){
    const x=51.13-i*3.64+scrub(-.77,.693),z=(i%2?49.136:54.81)+scrub(-.818,1.046)
    if(x> -16&&x< -11||x>22&&x<26)continue
    const g=f.sub(x,z,scrub(0,TAU))
    if(!site.valid(...g(),1.355)||site.roadAt(...g(),1.793))continue
    if(i%3===1)shadeTree(ctx,g,scrub(.658,.813))
    else if(i%3===2)bareTree(ctx,g,scrub(1.178,1.621),true)
    else shrub(ctx,g,site.floor(...g()),scrub(2.949,4.058),scrub(2.41,3.66),.047)
  }
  S.rests=[]
  for(let [x,z,a] of [[-64.351,-17.517,.127],[-61.797,-17.474,.127]]){
    const g=f.sub(x,z,a)
    bench(ctx,g,site.floor(...g()))
    S.rests.push(ctx.seats.at(-1))
  }
  for(const [x,z,h] of [[-72.113,-26.794,.811],[-76.952,-23.929,1.126],[-82.61,-26.076,.976],[-87.86,-26.124,.971],[-95.32,-25.03,1.147]]){
    shadeTree(ctx,f.sub(x,z),h)
  }
}

