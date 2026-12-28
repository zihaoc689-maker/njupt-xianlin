import {activities as f} from './blocks.js'
import {rng} from './math.js'
import {place} from './details.js'
import {M} from './mesh.js'
import {compactCar,parkedCar} from './vehicles.js'
import {electricBike} from './electric-bike.js'
import {border} from './topiary.js'
import {waste} from './route-signs.js'
import {stripe} from './road-marks.js'
import {bareTree} from './route-grove.js'
import {slab,cycle,turn,kerb} from './court-verge.js'
import {globePost} from './globe-light.js'

const quarter=Math.PI/2
const ochre=0xe0ba63,white=0xe3dfd5

function brickWalk(ctx){
  const {site,b}=ctx,A=site.activity
  // Carry the clinic's inset brick walk north across the access drives.
  // Its east course is tucked under the slightly skewed existing footway.
  A.walk=[]
  for(let [z,v] of [[-42.189,7.632],[12.845,50.191],[55.775,59.879]]){
    const strip=slab(ctx,89.321,93.571,z,v,M.herringbone,0xbb9e84)
    A.walk.push(strip)
    kerb(ctx,89.277,z,89.277,v,.126,.007)
  }
  site.southRide.main.brick=(x,z)=>{
    const [u,v]=f.local(x,z)
    return u<96.32&&v> -42.221&&v<115.21||site.southRide.east.project(x,z)<232
  }
  // Dropped crossings run flush through the utility lanes. Keep tactile
  // warning knobs on the footway, outside the turn of the carriageway.
  for(let z of [7.145,13.276,49.74,56.345]){
    const g=f.sub(90.987,z)
    b.floor(g.x,-.038,g.z,3.082,.337,0xd5af66,f.a,M.step)
    b.near(32,()=>{
      for(let i=-18;i<=18;i++)for(let k=-1;k<=1;k++)
        b.post(...g(i*.079,.081*k),-.034,-.025,.017,0xf3ca78,5,.012,M.granite)
    })
  }
  const bin=f.sub(92.451,31.409,-quarter)
  const y=site.floor(...bin())
  place(ctx,'road-recycling',bin,y,waste,95)
  A.fittings.push(site.block(...bin(),1.205,.49,bin.a,'prop',y+1.299))
  cycle(ctx,92.803,41.758,-.191,1)
  cycle(ctx,92.275,25.944,-1.416,0)
  cycle(ctx,92.074,-19.338,2.926,2)
  cycle(ctx,92.054,-27.811,2.941,9)
  const rail=f.sub(88.483,16.124,-quarter)
  A.fittings.push(border(ctx,rail(-2.438,0),rail(4.26,0),-.115,1.026,.782,'laurel'))
  A.fittings.push(border(ctx,f(83.119,13.69),f(87.977,13.69),-.115,1.021,.786,'laurel'))
}

function bays(ctx){
  const {b,site}=ctx,A=site.activity
  slab(ctx,79.104,85.76,-25.761,1.457)
  slab(ctx,79.14,86.207,24.685,38.717)
  slab(ctx,80.218,88.631,56.117,63.578)
  // A short pull-in at the mouth of the cross-drive allows the hatchback
  // to stop on the north side without obstructing the straight approach.
  slab(ctx,79.117,85.362,5.217,7.682)
  kerb(ctx,79.295,5.173,85.438,5.173)
  kerb(ctx,85.438,5.173,85.438,7.546)
  A.parked.push(compactCar(ctx,f.sub(82.739,6.424,-quarter-.036),-.047))
  for(let [u,a,n] of [[79.586,-25.478,10],[79.672,24.946,5]]){
    const h=2.677
    for(let j=0;j<=n;j++){
      const z=a+h*j
      stripe(b,f(u,z),f(u+5.613,z),.073,white,-.039)
    }
    stripe(b,f(u+5.608,a),f(u+5.608,a+h*n),.08,white,-.039)
    for(let [k,id] of (n===10?[[1,6],[3,4],[6,2],[9,0]]:[[0,5],[3,2]])){
      const g=f.sub(u+2.786,a+(k+.5)*h,quarter*(k%3===0?1:-1)+k*.003)
      A.parked.push(parkedCar(ctx,g,-.047,id))
    }
  }
  A.parked.push(parkedCar(ctx,f.sub(85.263,59.074,quarter+.057),-.047,5))
  for(let z of [56.54,61.718])stripe(b,f(81.683,z),f(88.246,z),.074,ochre,-.035)
  stripe(b,f(88.246,56.54),f(88.246,61.718),.075,ochre,-.035)
}

function courtyard(ctx){
  const {site,b}=ctx,A=site.activity
  const rand=rng(27316)
  // Keep the three sets of external steps free, even when the vans
  // and bicycles are viewed at a grazing angle from the road.
  for(let [z,n] of [[-21.111,9],[-14.031,4],[-6.218,17],[13.622,18],[27.635,3],[34.761,5]]){
    for(let j=0;j<n;j++){
      if(rand()<.151)continue
      const x=72.887+rand(-.173,.143),v=z+j*.721
      const a=quarter+rand(-.074,.077)+(rand()<.18?Math.PI:0)
      if(j===1&&z>0&&v<32){
        A.cycles.push(electricBike(ctx,f.sub(x,v,a),-.047,j,1))
      }else cycle(ctx,x,v,a,[7,8,9,1,10,3,11,0,1,3,2,9,9,10][Math.floor(rand(0,14))],rand(.936,1.004))
    }
    stripe(b,f(74.114,z-.348),f(74.114,z+n*.721-.368),.066,white,-.036)
  }
  for(let z of [-26.754,3.548,18.888,41.99]){
    const g=f.sub(z===41.99?80.974:80.019,z,Math.PI)
    globePost(ctx,g)
  }
  // East lobby driveway, with a rounded grass verge on both sides.
  for(let [z,s] of [[7.502,-1],[12.955,1]]){
    if(s>0){
      turn(ctx,79.295,z,1,s,1.64)
      kerb(ctx,80.936,z,89.279,z)
      kerb(ctx,79.295,z+1.639,79.295,z+11.712)
    }else{
      kerb(ctx,85.434,z,89.279,z)
      kerb(ctx,79.295,1.453,79.295,5.164)
    }
  }
  for(let [u,v] of [[-43.012,-25.764],[38.697,39.997]])kerb(ctx,79.283,u,79.283,v)
  kerb(ctx,79.28,39.943,80.45,47.612)
  turn(ctx,80.455,50.086,1,-1,2.467)
  kerb(ctx,82.934,50.086,89.35,50.086)
  kerb(ctx,74.674,40.019,75.936,47.69)
  turn(ctx,75.938,50.095,-1,-1,2.403)
  kerb(ctx,73.536,50.095,71.348,50.095)
  // Short extension of the paved edge beneath the south end of the club.
  slab(ctx,71.175,74.828,39.841,42.766)
  kerb(ctx,71.202,42.832,71.202,50.093)
  kerb(ctx,71.202,42.832,74.852,42.832)
}

export function clubDrive(ctx){
  const {site}=ctx
  site.reserve(...f(81.586,3.518),15.47,92.83,f.a).meadow=true
  site.reserve(...f(65.065,45.71),17.816,8.623,f.a).meadow=true
  brickWalk(ctx)
  bays(ctx)
  courtyard(ctx)
}

export function clubTrees(ctx){
  const {site}=ctx,r=rng(6356)
  for(let [x,z] of [[84.047,3.672],[86.612,3.548],[82.757,17.087],[86.289,22.747],[81.763,40.961],
    [84.373,45.287],[87.722,41.709],[87.715,36.537],[87.643,30.88],[87.629,-23.513],
    [87.916,-12.746],[87.521,-7.283],[84.231,-35.438],[87.751,-30.141],[81.778,-29.326]]){
    const g=f.sub(x,z,r(.01,6.28))
    if(!site.valid(...g(),.513)||site.roadAt(...g(),.491))continue
    bareTree(ctx,g,r(.751,1.141),true)
    site.activity.trees.push(site.objects.at(-1))
  }
}
