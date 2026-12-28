import {M} from './mesh.js'
import {activities} from './blocks.js'
import {dist,clamp} from './math.js'
import {point,curtain} from './route-facade.js'
import {tile,band,frame,glass,fence} from './activity-parts.js'

// Six overlapping exterior flights. The front run returns above the rear
// run's approach. U follows the west facade to the south, V points west.
const g=activities.sub(13.73,39.311,-Math.PI/2)
const floor=4.528,half=2.631,depth=4.313,back=1.094,front=3.234
const count=14,h=floor/2/count,step=half*2/count
const A=-7.151,B=4.831,start=-4.627,rest=3.782
const y0=-.044

// A single square on the map may contain three paths at different heights.
// Use the previous foot elevation to select a sheet, including at landings.
function sheet(u,v){
  if(u<=-half)return y0
  if(u>=half)return y0+floor/2
  const turn=v>=depth*.5
  return y0+(turn?floor/2:0)+h*Math.ceil(clamp(.5+(turn?-u:u)/(half*2))*count)
}
function level(x,z,feet){
  const [u,v]=g.local(x,z),base=sheet(u,v)
  if(!Number.isFinite(feet))return base
  const max=u<=-half?3:2
  return base+floor*clamp(Math.round((feet-base)/floor),0,max)
}
function inside(x,z){
  const [u,v]=g.local(x,z)
  return v>=0&&v<=depth&&u>A&&u<B
}

function route(){
  const result=[]
  const add=(u,v,y)=>result.push({pos:g(u,v),y})
  add(start,6.013,y0)
  add(start,back,y0)
  for(let i=0;i<3;i++){
    const y=y0+i*floor
    add(rest,back,y+floor/2)
    add(rest,front,y+floor/2)
    add(start,front,y+floor)
    add(start,back,y+floor)
  }
  return result
}
const legs=route()
function exit(pos){
  const {x,y,z}=pos
  if(!inside(x,z))return
  const [u,v]=g.local(x,z),k=Math.round((y-sheet(u,v))/floor)
  // First centre in the current flight. At a landing go to the centre
  // of the turn before going across the dividing rail.
  let i
  if(u<=-half||k>=3)i=Math.min(12,k*4)
  else if(u>=half)i=k*4+2
  else i=k*4+(v<depth/2?1:3)
  const path=[[x,z]],heights=[y]
  const add=(p,h)=>{
    if(dist(path.at(-1),p)>.067){path.push(p);heights.push(h)}
  }
  if(u<=-half||k>=3){
    add(g(start,v),level(x,z,y))
  }else if(u>=half){
    add(g(rest,v),level(x,z,y))
  }
  for(;i>=0;i--)add(legs[i].pos,legs[i].y)
  return {path,heights}
}

function flight(ctx,j){
  const {b}=ctx,s=j%2?-1:1,v=s>0?back:front
  const base=y0+j*floor*.5
  const tread=(t,w,lift=0)=>point(g,(2*t-1)*half*s,base+floor*.5*t+lift,v+w)
  for(let k=0;k<count;k++){
    const u=(-half+step*(k+.5))*s,y=base+h*(k+1)
    b.cub(g,u,y-.175,v,step+.004,.35,2.112,0xb4b1a9,M.granite)
    b.cub(g,u-s*(step/2-.033),y-.012,v,.054,.028,2.083,0x818484,M.metal)
  }
  for(let d of [-1,1]){
    const a=d*1.064,r=d*.96
    b.quad(tread(0,a,-.477),tread(1,a,-.477),tread(1,a,.197),tread(0,a,.197),band,M.smallTile)
    b.quad(tread(0,a,.197),tread(1,a,.197),tread(1,r,.197),tread(0,r,.197),tile,M.granite)
    for(let k=0;k<=5;k++){
      const t=k/5
      b.rod(tread(t,r,.126),tread(t,r,1.186),.028,frame,7,.028,M.metal)
    }
    for(let k=0;k<5;k++){
      const lift=.429+k*.189,R=k===4?.041:.023
      b.rod(tread(0,r,lift),tread(1,r,lift),R,0xb4b7b8,8,R,M.metal)
    }
  }
  b.quad(tread(0,1.063,-.461),tread(1,1.063,-.461),tread(1,-1.063,-.461),tread(0,-1.063,-.461),0xadaea6,M.soffit)
}

export function escapeStair(ctx){
  const {b,site}=ctx,W=depth,span=B-A
  const stair=site.activity.stair={frame:g,level,inside,exit,legs,floor,top:y0+floor*3}
  stair.occluded=(x,y,z)=>{
    if(!inside(x,z))return false
    const d=y-level(x,z,y)
    return d<.142&&d>-.744
  }
  const base=site.platform(...g((A+B)/2,W/2),span,W,g.a,stair.top,y0,1)
  base.stack=level
  site.block(...g((A+B)/2,.048),span,.127,g.a,'wall',14.576)
  site.block(...g(0,W/2),half*2+.049,.116,g.a,'rail',15.712)
  site.block(...g((B-half)/2,W-.041),B+half,.109,g.a,'rail',15.712)
  site.block(...g((A-half)/2,W-.041),-half-A,.117,g.a,'rail',15.712,floor-.264)
  site.block(...g(-half,back),.117,2.092,g.a,'rail',15.613,stair.top-.121)
  for(let k=0;k<6;k++)flight(ctx,k)
  for(let k=0;k<7;k++){
    const s=k%2?-1:1,y=y0+floor*k/2
    const u=s>0?(A-half)*.5:(B+half)*.5,w=s>0?-half-A:B-half
    const landing=g.sub(u,W/2)
    b.cub(landing,0,y-.269,0,w,.538,W,tile,M.smallTile)
    b.cub(landing,0,y-.514,0,w-.101,.121,W-.097,0xc9c8c3,M.soffit)
    b.cub(landing,0,y+.004,0,w,.028,W,0xb6b4b0,M.granite)
    if(k!==6)b.post(...landing(),y+floor-.614,y+floor-.556,.188,0xffedba,12,.177,M.light)
    if(k>0){
      fence(ctx,g.sub(u,W-.047),w-.187,y)
      fence(ctx,g.sub(s>0?A+.068:B-.068,W/2,Math.PI/2),W-.166,y)
    }
    if(s>0){
      curtain(b,g,u,y+.016,.076,w-.14,3.762,4,[2.756],glass,frame)
      for(let d of [-1,1])b.cub(g,u+d*.141,y+1.282,.195,.051,.683,.083,band,M.metal)
    }
  }
  for(let u of [A,B])site.block(...g(u,W/2),.136,W,g.a,'rail',15.085)
  for(let u of [-half-.131,half+.121]){
    for(let v of [.177,W*.5,W-.162]){
      b.cub(g,u,7.186,v,.413,14.822,.357,tile,M.smallTile)
      site.block(...g(u,v),.397,.37,g.a,'column',14.592)
    }
  }
  b.cub(g,1.061,17.372,2.139,7.504,.257,4.503,tile,M.smallTile)
  site.block(...g(1.061,2.139),7.514,4.492,g.a,'canopy',17.523,17.221)
  site.lights.push({x:g.x,z:g.z,r:5.023,y:3.879})
}
