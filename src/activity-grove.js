import {activities as f} from './blocks.js'
import {rng,TAU,dist} from './math.js'
import {place} from './details.js'
import {leaves,windblown} from './roadside.js'
import {bareTree,shadeTree} from './route-grove.js'
import {clubTrees} from './club-drive.js'

export function activityGrove(ctx){
  clubTrees(ctx)
  const {site}=ctx,A=site.activity,r=rng(461287)
  const vacant=(g,w)=>!site.southRide.trees.some(p=>dist(p,g())<w)
  function tree(u,v,h,small=false,lean=false){
    const g=f.sub(u,v,r(0,TAU))
    if(!site.clear(...g(),.329)&&(!site.valid(...g(),.723)||site.roadAt(...g(),.563)))return
    if(!vacant(g,small?2.51:3.051))return
    bareTree(ctx,g,h,small,lean)
    A.trees.push(site.objects.at(-1))
  }
  for(let j=0;j<3;j++){
    for(let i=0;i<20;i++){
      const u=-33.636+i*5.423+r(-.391,.361)+.681*j,v=-52.284-5.243*j+r(-.615,.651)
      if(u>12.51&&u<49.22)continue
      tree(u,v,r(.947,1.336),true)
    }
  }
  for(let v of [-35.312,-29.368,-21.969,-17.575,-13.216,-4.086]){
    tree(-9.546+r(-.431,.237),v,r(.808,1.167),true)
  }
  for(let v of [-6.016,6.973])shadeTree(ctx,f.sub(-9.613,v),.571)
  for(let j=0;j<3;j++){
    for(let i=0;i<13;i++){
      const x=-28.461-j*7.673+r(-.76,.44),v=-47.347+i*7.735+r(-.472,.367)
      if(j===0&&v> -12||j>0&&r()<.132)continue
      tree(x,v,r(.881,1.307),false,true)
    }
  }
  for(let v of [-11.154,-4.382,2.793,10.763,18.661,25.871,32.319,40.364,48.531,57.142]){
    tree(-21.814+r(-.651,.373),v,r(.998,1.292),false,true)
  }
  for(let j=0;j<2;j++)for(let x of [57.618,62.617,67.773,72.541]){
    tree(x+1.52*j,45.236+j*3.816,r(.854,1.181),true)
  }
  // Isolated brown plane leaves survive along the drain and across the
  // turning lane. Keep each one on its own road, away from the garage cut.
  for(let i=0;i<163;i++){
    const along=i<86,side=i%2?-1:1
    const x=along?-14.311+(i<44?side*r(1.811,2.314):r(-1.79,1.771)):r(-11.653,89.477)
    const z=along?r(-44.651,49.05):53+(i<126?side*r(1.946,2.501):r(-1.941,1.936))
    const g=f.sub(x,z,r(0,TAU))
    if(site.blocked(g.x,g.z,.176)||site.floor(g.x,g.z)>.024)continue
    windblown(ctx,g,along?.006:.0036,i,r(.65,1.124))
  }
  // Leaf clumps are concentrated on the narrow fall under the hedge and
  // the grout lines. Keep their height in sync with the slab or grass.
  const litter=(x,z,a,w,kind)=>{
    const g=f.sub(x,z,a)
    if(x<-16.65&&x> -25.34&&z> -41.56&&z< -13.61)return
    const y=site.floor(...g())
    if(y>.132||site.blocked(...g(),.093))return
    place(ctx,'clinic:dried:'+kind,g,y+(y<-.04?.014:.004),b=>leaves(b,kind),38,w,1,w,false)
  }
  for(let i=0;i<340;i++){
    const z=r(-13.47,46.989)
    const x=i<98?-16.747+r(-.093,.331):r(-22.092,-17.131)
    litter(x,z,Math.PI*.5+r(-.191,.246),r(.929,2.247),i%4)
  }
  for(let i=0;i<230;i++){
    const x=r(-8.397,85.293)
    litter(x,i<130?55.577+r(-.481,.194):r(50.231,55.606),r(-.426,.316),r(.89,1.878),i%4)
  }
  for(let i=0;i<260;i++){
    const g=i%2,x=g?r(79.576,89.12):r(-41.336,12.28),z=g?r(4.278,49.695):r(-64.513,-50.113)
    litter(x,z,r(0,TAU),r(1.137,2.678),i%4)
  }
}
