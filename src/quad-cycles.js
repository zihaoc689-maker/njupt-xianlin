import {M} from './mesh.js'
import {rng} from './math.js'
import {place} from './details.js'
import {sharedCycle} from './shared-cycles.js'
import {libraryEntry} from './blocks.js'

// The bays are staggered in small dispatch batches. The layouts share
// components with the dining district but not its parking permissions.
export function cycleRow(ctx,g,n,step,seed,mixed=false,empty=.06){
  const {site}=ctx,r=rng(seed)
  const row=site.southRide.cycles
  for(let i=0;i<n;i++){
    const u=(i-(n-1)*.5)*step
    if(r()<empty)continue
    const a=r(-.057,.071)+(mixed?r(-.093,.093):0)
    const q=g.sub(u+r(-.025,.024),r(-.071,.071),a)
    let size=r(.93,1.017),id=mixed?Math.floor(r(.73,11.95)):Math.floor(r(0,3))
    if(!mixed&&i%9<6)id=Math.floor(seed/2+i/9)%2===0?0:1
    const y=site.floor(...q())
    if(y<-.074||y>.107)continue
    if([-.737,0,.734].some(v=>{
      const p=q(0,v)
      return !site.valid(...p,.245)||site.roadAt(...p,.178)||Math.abs(site.floor(...p)-y)>.026
    }))continue
    const body=site.block(...q(),.543*size,1.691*size,q.a,'prop',y+1.162*size)
    sharedCycle(ctx,q,y,size,id)
    row.push({f:q,body,id,size,y,onRoad:false,court:true})
  }
}

function bicycleRail(b,f){
  const blue=0x435993,metal=0xd6d7d5
  for(let s of [-1,1]){
    b.cub(f,1.149*s,.049,0,.251,.098,.443,0x333937,M.matte)
    b.cub(f,1.149*s,.125,0,.164,.201,.187,0x444d50,M.metal)
    b.cub(f,1.149*s,.559,0,.051,.875,.049,metal,M.metal)
  }
  b.cub(f,0,.257,0,2.324,.043,.047,blue,M.metal)
  b.cub(f,0,.918,0,2.332,.051,.053,metal,M.metal)
  for(let j=0;j<15;j++){
    const x=(j-7)*.145
    b.cub(f,x,.574,0,.022,.654,.025,blue,M.metal)
    b.cub(f,x,.795,0,.024,.216,.027,metal,M.metal)
  }
}

function lawnLamp(ctx,g,level){
  const {site,b}=ctx
  const [x,z]=g(),c=0x454c50
  const p=(h,v)=>{const [x,z]=g(0,v);return [x,level+h,z]}
  b.post(x,z,level,level+.494,.109,c,12,.08,M.metal)
  b.post(x,z,level+.36,level+5.011,.074,c,10,.052,M.metal)
  const q=h=>p(5+.358*Math.sin(h*1.57),.343*(1-Math.cos(h*1.57)))
  for(let j=0;j<7;j++)b.rod(q(j/7),q((j+1)/7),.055,c,8,.055,M.metal)
  b.rod(q(1),p(5.369,.604),.056,c,8,.059,M.metal)
  b.ball(...p(5.371,.722),.126,.049,.347,0x454e55,12,7,M.metal)
  b.ball(...p(5.333,.814),.128,.022,.238,0xffefbb,12,5,M.light)
  site.pole(...g(),.128,'light',level+5.451)
  const [u,y,v]=p(5.304,.814)
  site.lights.push({x:u,z:v,y,r:9.159})
}

export function lawnCourt({site}){
  const f=libraryEntry
  // Join the stone apron, the promenade in front of the library, and
  // the strip of stalls on the lawn side, including the corner at the van.
  const pad=(u,v,w,d)=>{
    const q=site.plaza(...f(u,v),w,d,f.a,'stone')
    q.draw=b=>b.floor(q.x,-.065,q.z,w,d,0xc5c4bd,f.a,M.libraryCourt)
  }
  pad(-.74,34.553,120.97,9.398)
  pad(-61.752,19.418,12.101,35.111)
  pad(59.662,23.641,8.187,23.773)
}

export function lawnRows(ctx){
  const {b,site}=ctx,f=libraryEntry
  const skip=(g,r)=>site.roadAt(...g(),r)||!site.valid(...g(),r)
  for(let side of [-1,1]){
    // White and blue sections with broad breaks opposite the main flight.
    for(const [start,n] of [[9.713,7],[29.453,6],[46.221,4]]){
      for(let j=0;j<n;j++){
        const q=f.sub(side*(start+j*2.45),25.801)
        if(skip(q,1.264))continue
        place(ctx,'library:rail',q,-.06,bicycleRail,133)
        site.block(...q(),2.341,.114,q.a,'rail',.91)
      }
    }
    for(const z of [21.879,38.836])for(const a of [10.626,30.904,51.182]){
      const q=f.sub(side*a,z,z>35?Math.PI:0)
      if(!skip(q,.542))lawnLamp(ctx,q,-.057)
    }
    for(const [z,sp,mixed] of [[13.859,.701,false],[16.097,.741,false],[24.438,.779,true],[37.268,.813,true]]){
      // Keep a continuous aisle past the north handrail as well as the south.
      // A turned handlebar at the first stall can otherwise close the gap.
      const left=z<17?[[9.062,16.19],[20.431,34.443],[37.121,57.56]]:
        z>30?[[13.33,33.884],[37.711,53.572]]:[[9.003,23.423],[28.362,42.317],[45.073,56.387]]
      for(let [i,[a,d]] of left.entries()){
        const angle=z===13.859||z>30?0:Math.PI
        const q=f.sub(side*(a+d)*.5,z,angle)
        cycleRow(ctx,q,Math.floor((d-a)/sp),sp,Math.floor(z*100)+side*97+i,mixed,mixed?.164:.048)
      }
    }
  }
  b.cub(f,0,-.056,39.045,118.829,.031,.261,0x6e716e,M.drain)
  for(let x of [-64.47,61.485]){
    b.cub(f,x,-.066,13.081,.223,.085,22.447,0x63645e,M.drain)
  }
}
