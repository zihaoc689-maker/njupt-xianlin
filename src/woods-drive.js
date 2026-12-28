import {M} from './mesh.js'
import {athletics as f} from './blocks.js'
import {place} from './details.js'
import {rng,TAU} from './math.js'
import {chain} from './route-profile.js'
import {stripe} from './road-marks.js'
import {point} from './route-facade.js'
import {parkedCar} from './vehicles.js'
import {serviceVan} from './service-van.js'
import {sharedCycle} from './shared-cycles.js'
import {firePlug} from './ju-verge.js'
import {bareTree,shadeTree} from './route-grove.js'
import {dishLamp} from './tao-service.js'
import {light} from './street-models.js'
import {leaves} from './roadside.js'
import {topiary} from './topiary.js'

const metal=0x636e75,pale=0xc8c8c2,white=0xece8de,blue=0x355b96
const quarter=Math.PI*.5

function notice(b,g){
  b.post(0,0,-.068,1.983,.039,0x889199,9,.039,M.metal)
  b.cub(g,0,1.761,.076,1.104,1.324,.058,pale,M.metal)
  b.face(g,0,1.761,.11,1.079,1.299,blue,M.panel)
  b.label(g,0,2.214,.118,.852,.126,'自行车',white,{size:27,space:.172})
  b.label(g,0,1.981,.118,.939,.121,'集中临时停放处',white,{size:23,space:.085})
  // Abstract the blown-out small print. No names or contact numbers.
  for(let j=0;j<4;j++){
    for(let k=-4;k<=4;k++)for(let i=0;i<3;i++){
      if(k===0||j===3&&k<0)continue
      b.cub(g,k*.103,1.813-j*.178-i*.017,.114,.043+.033*Math.abs(Math.cos(i*k+j)),.011,.004,0xb1bacc,M.panel)
    }
  }
}

function posters(ctx,g){
  const {site,b}=ctx
  b.cub(g,0,1.053,0,14.711,1.465,.134,metal,M.panel)
  b.cub(g,0,1.882,-.121,15.221,.172,1.049,0x4e6667,M.metal)
  b.cub(g,0,1.984,-.071,15.061,.081,.977,0x5f746f,M.metal)
  for(let k=0;k<=5;k++){
    const u=2.915*(k-2.5)
    b.cub(g,u,.884,0,.102,1.926,.173,metal,M.metal)
    if(k===5)continue
    const q=g.sub(u+1.458,.076)
    const c=[0xb9d1d7,0xcdccab,0xb9ccc7,0xbdc9cc,0xcecbac][k]
    b.face(q,0,1.062,.003,2.738,1.322,0xe3e2d9,M.panel)
    b.face(q,0,1.529,.009,2.603,.263,c,M.panel)
    b.face(q,-.806,.911,.009,.877,.803,c,M.panel)
    b.near(49,()=>{
      for(let i=0;i<7;i++){
        const w=1.121+.386*Math.abs(Math.sin(k+i))
        b.cub(q,-.267+w/2,1.284-.117*i,.011,w,.032,.005,k%2?metal:0x958975,M.panel)
      }
    })
  }
  site.northeastRide.stops.push(site.block(...g(),14.722,.174,g.a,'prop',1.926))
}

function parking(ctx){
  const {b,site}=ctx,R=site.northeastRide
  const row=f.sub(145.212,125.521,quarter)
  site.plaza(...row(0,1.795),22.966,10.332,row.a,'slab')
  site.plaza(...f(129.166,100.637),5.457,62.758,f.a,'slab')
  site.plaza(...f(129.148,61.477),5.655,19.848,f.a,'slab')
  posters(ctx,f.sub(149.414,126.361,-quarter))
  for(const [j,id] of [5,0,1,0,null,6,2,3].entries()){
    const u=(j-3.5)*2.737
    if(id!==null){
      const q=row.sub(u+.014*Math.cos(j),.182,Math.PI+.034*Math.sin(j))
      R.parked.push(parkedCar(ctx,q,-.047,id))
    }
    for(let s of [-1,1])stripe(b,row(u+s*1.364,-2.418),row(u+s*1.364,2.661),.082,white,-.037)
  }
  // Continuous white longitudinal rule from the silver saloon to the
  // break in the pavement by the training lawn.
  stripe(b,f(129.852,52.773),f(129.852,131.795),.096,white,-.032)
  for(let j=0;j<14;j++){
    const z=53.27+j*5.953
    stripe(b,f(127.364,z),f(129.851,z),.09,white,-.032)
  }
  for(let [x,z,a,id] of [[128.652,97.881,.048,2],[128.673,121.762,3.12,0],[128.685,127.567,.062,5],
    [279.713,111.321,1.536,0],[280.585,96.045,-1.622,-1]]){
    const q=f.sub(x,z,a)
    site.plaza(...q(),2.646,5.438,q.a,'slab')
    R.parked.push(id<0?serviceVan(ctx,q,-.047,true):parkedCar(ctx,q,-.047,id))
  }
  for(let x of [122.123,125.182]){
    const q=f.sub(x,113.842)
    topiary(ctx,q,-.061,2.617,1.967,1.412,'privet',true)
    R.stops.push(site.pole(...q(),.897,'hedge',1.357))
  }
  const sign=f.sub(174.827,97.969,1.121)
  place(ctx,'he:notice',sign,site.floor(...sign()),notice,88)
  R.stops.push(site.pole(...sign(),.106,'prop',2.335))
}

function controls(ctx){
  const {b,site}=ctx,R=site.northeastRide
  for(const x of [143.893,169.211,195.812,221.671,247.329,273.661]){
    const q=f.sub(x,111.424-(x-143)*.0067,Math.PI)
    if(site.valid(...q(),.274))light(ctx,q,false)
  }
  for(let x of [156.583,205.52,253.661,285.383])dishLamp(ctx,f.sub(x,95.912))
  for(let z of [104.263,88.932,68.194])dishLamp(ctx,f.sub(124.131,z))
  for(let x of [165.432,238.732,264.731])firePlug(ctx,f.sub(x,111.917))
  // Slender switch box and the loose cable visible beside the last lamp.
  const box=f.sub(125.832,82.826,-.112)
  b.post(...box(),-.143,5.726,.088,pale,10,.074,M.metal)
  b.cub(box,0,.814,.114,.245,.471,.217,metal,M.metal)
  b.cub(box,0,4.146,.119,.438,.646,.236,0x636964,M.metal)
  b.face(box,0,4.161,.241,.364,.573,pale,M.panel)
  for(let j=0;j<20;j++){
    const p=t=>point(box,.093+.174*Math.sin(10*t),1.081+t*2.791,.136+.036*Math.cos(15*t))
    b.rod(p(j/20),p((j+1)/20),.008,0x363b39,5)
  }
  R.stops.push(site.pole(...box(),.151,'light',5.717))
  for(let u of [144.603,285.833]){
    const g=f.sub(u,104.43-(u-144)*.0067)
    b.cub(g,0,.005,0,.231,.009,8.435,0x646669,M.concrete)
    for(let j=-2;j<=2;j++){
      b.cub(g,0,.012,1.711*j,.181,.009,.132,0xbcb8a9,M.paint)
      b.cub(g,0,.018,1.711*j,.053,.003,.089,white,M.stripe)
    }
  }
  // At the start of the video the loose bollards sit at the outer
  // corners, leaving both alignments of the crossing clear.
  for(let [x,z] of [[286.314,219.924],[302.088,219.697],[306.193,219.916]]){
    const q=f.sub(x,z)
    if(!site.valid(...q(),.332)||site.roadAt(...q(),.351))continue
    b.post(...q(),-.052,.113,.251,pale,12,.183,M.granite)
    b.ball(...point(q,0,.377,0),.329,.329,.329,0xb4b4b1,19,12,M.granite)
    R.stops.push(site.pole(...q(),.326,'prop',.706))
  }
}

export function woodsDrive(ctx){
  const {site}=ctx
  site.reserve(...f(202.797,92.217),131.44,88.481,f.a).meadow=true
  site.reserve(...f(144.05,47.671),12.77,67.1,f.a).meadow=true
  parking(ctx)
  controls(ctx)
}

function reclaimed(ctx){
  const {site}=ctx,R=site.northeastRide,r=rng(626312)
  R.recovered=[]
  for(let [n,z,length] of [[74,97.372,47.411],[70,95.436,45.42],[50,93.478,31.692]]){
    for(let k=0;k<n;k++){
      const q=f.sub(144.229+length*k/n+r(-.051,.049),z+r(-.125,.133),r(-.087,.107)+(r()>.938?Math.PI:0))
      if([-.743,0,.739].some(v=>!site.valid(...q(0,v),.262)||site.roadAt(...q(0,v),.174)))continue
      const size=r(.872,.986),y=site.floor(...q()),id=[3,3,3,4,10,4][Math.floor(r(0,6))]
      sharedCycle(ctx,q,y,size,id)
      const body=site.block(...q(),.513*size,1.687*size,q.a,'prop',1.036)
      R.racks.push(body);R.recovered.push(body)
    }
  }
}

export function woodsTrees(ctx){
  const {site}=ctx,r=rng(5618342),at=chain(site.northeastRide.woods.path)
  const dormant=(q,h,small=false)=>{
    if(site.roadAt(...q(),.683)||!site.valid(...q(),.735)||site.covered(...q(),.879))return
    bareTree(ctx,q,h,small,!small)
  }
  for(let j=0;j<4;j++){
    for(let k=0;k<32;k++){
      const v=-8.723-j*4.925
      const q=at(8.864+4.67*k+r(-.69,.76),v+r(-.64,.67)).sub(0,0,r(0,TAU))
      dormant(q,r(1.016,1.577))
    }
  }
  for(let i=0;i<29;i++)dormant(at(12.133+i*4.677+r(-.22,.16),-6.889+r(-.38,.44)),r(.98,1.391))
  for(let i=0;i<19;i++){
    const p=at(17+i*6.932,8.119+r(-.471,.641))
    if(i%3!==1)dormant(p,r(1.026,1.303))
    else shadeTree(ctx,p,r(1.123,1.437),'cedar')
  }
  for(let i=0;i<23;i++)dormant(at(15+5.631*i,10.934+r(-.346,.323)),r(.691,1.034))
  for(let i=0;i<=10;i++){
    const q=f.sub(305.142+5.496*i,r(93.242,95.90),r(0,TAU))
    dormant(q,r(.94,1.272))
  }
  for(let [x,z] of [[126.353,99.173],[121.836,97.29],[114.292,90.54],[103.959,90.473],[94.671,90.246],[89.24,91.158]])dormant(f.sub(x,z,r(0,TAU)),r(.614,.881),true)
  for(let x of [51.297,56.611,61.735])shadeTree(ctx,f.sub(x,96.256),r(1.479,1.749),'cedar')
  for(let k=0;k<10;k++)dormant(f.sub(148.716,6.655*k+3.512,r(0,TAU)),r(.847,1.077))
  reclaimed(ctx)
  // Brighter scattered leaves against the black road, drifts on the verge.
  for(let k=0;k<3648;k++){
    const t=r(7.912,148.552),a=k%11===0?r(-4.134,4.134):k%3===0?r(5.226,12.313):r(-24.3,-5.073)
    const q=at(t,a).sub(0,0,r(0,TAU)),y=site.floor(...q())
    if(site.covered(...q())||site.blocked(...q(),.078))continue
    const variant=k%4,d=k%11===0?.846:1.364
    place(ctx,'windfall-'+variant,q,y+.005,b=>leaves(b,variant),24,d,1,d,false)
  }
}
