import {M} from './mesh.js'
import {rng,TAU} from './math.js'
import {border,topiary} from './topiary.js'
import {bareTree,shadeTree} from './route-grove.js'
import {routeLamp} from './route-light.js'
import {sharedCycle,serviceTrike,cone} from './shared-cycles.js'

const concrete=0xc0bfb7,top=0xd0cfc6

function gardenStairs(ctx,f){
  const {b,site}=ctx
  const u=7.53
  // Three stone risers above the footway connect to the draped trail.
  // Retain the soil behind the strings and let the land rise through the
  // back of the third tread only at the top of the little landing.
  const start=21.688,end=22.963,width=3.456
  const g=f.sub(u,(start+end)*.5,Math.PI)
  for(let j=0;j<3;j++){
    const v=start+(j+.5)*.425,h=(j+1)*.139
    b.cub(f,u,(h-.123)*.5,v,width,h+.123,.43,concrete,M.granite)
    b.cub(f,u,h-.015,v-.034,width+.013,.032,.394,top,M.slate)
    for(let k=0;k<2;k++)b.cub(f,u,h+.003,v-.175+k*.021,width-.061,.003,.008,0x746f64)
  }
  site.platform(...g(),width,end-start,g.a,.417,0,3)
  site.platform(...f(u,24.365),width,2.808,f.a,.417)
  b.cub(f,u,.16,24.303,width,.51,2.691,top,M.slate)
  for(let side of [-1,1]){
    const v=u+side*4.215
    b.cub(f,v,.179,21.855,4.975,.577,.273,concrete,M.granite)
    b.cub(f,v,.476,21.848,4.984,.044,.296,top,M.slate)
    b.cub(f,u+side*1.822,.237,23.169,.194,.72,2.725,top,M.granite)
    site.block(...f(v,21.86),4.968,.295,f.a,'prop',.511)
    site.block(...f(u+side*1.822,23.166),.197,2.724,f.a,'prop',.598)
    border(ctx,f(u+2.241*side,22.962),f(u+6.619*side,22.962),.21,1.239,.57,'plum')
  }
}
export function libraryStreet(ctx){
  const {site,b}=ctx,R=site.southRide,f=site.librarySouth
  const r=rng(12883),line=R.libraryLine
  gardenStairs(ctx,f)
  const parking=site.libraryStops=[]
  const trike=line(14.521,-5.139).sub(0,0,-Math.PI/2)
  parking.push(serviceTrike(ctx,trike,.007,false))
  for(const [u,v,k] of [[3.925,7.948,0],[8.653,5.198,2],[-13.675,5.146,0]]){
    const g=f.sub(u,v,-1.571+r(-.036,.036))
    if(!site.valid(...g(),.483))continue
    let y=site.floor(...g())
    sharedCycle(ctx,g,y,.945,k)
    site.block(...g(),.54,1.751,g.a,'prop',1.229+y)
  }
  for(const u of [-27.91,-21.904,-15.932,-9.991,15.111,21.234,27.42,33.529,39.607,45.4]){
    const g=line(u,4.911)
    if(site.roadAt(...g(),.461,R.dingSouth)||!site.valid(...g(),.331))continue
    parking.push(cone(ctx,g))
  }
  for(const [side,lamps] of [[-1,[-46.1,-6.982,32.568]],[1,[-37.598,-12.412,17.923,46.354]]]){
    const streetTree=u=>{
      const bay=side<0&&(u<-14.313&&u>-41.814||u>7.74&&u<35.431)
      const g=line(u,side*(bay?8.145:5.631))
      if(site.roadAt(...g(),.904,R.dingSouth)||lamps.some(t=>Math.abs(t-u)<1.903))return
      if(Math.abs(site.floor(...g())-(bay?-.057:.088))>.102)return
      shadeTree(ctx,g,r(.839,1.044),'camphor',true)
    }
    for(const x of lamps){
      const g=line(x,side*(x===32.568?8.123:5.648))
      if(!site.valid(...g(),.594)||site.roadAt(...g(),.518,R.dingSouth))continue
      routeLamp(ctx,g,side,site.floor(...g()),true)
    }
    if(side<0)for(const x of [-49.59,-42.529,-36.124,-29.136,-22.393,-16.066,-10.971,5.61,12.317,19.891,27.328,36.476,44.211,50.94])streetTree(x)
    else for(const x of [-52.914,-46.332,-37.747,-30.504,-23.281,-16.341,-9.183,-2.079,4.194,12.64,20.771,28.735,35.094,44.228,49.102])streetTree(x)
  }
  for(let i=-34;i<=42;i+=4.17){
    const g=f.sub(i,23.426)
    if(site.roadAt(...g(),1.191)||i>-.572&&i<15.697||!site.valid(...g(),1.632))continue
    topiary(ctx,g,site.floor(...g())-.054,r(1.05,1.49),1.09,r(.858,1.26),'privet',true)
    site.pole(...g(),.525,'hedge',1.45)
  }
  for(let i=0;i<124;i++){
    const g=f.sub(r(-33.707,43.172),r(25.619,57.993),r(0,TAU))
    if(!site.valid(...g(),1.475)||site.roadAt(...g(),1.796))continue
    if(i%7===0)shadeTree(ctx,g,r(.646,1.007))
    else if(i%3===0||i%5===0)bareTree(ctx,g,r(.705,1.153))
    else bareTree(ctx,g,r(.709,.978),true)
  }
}
