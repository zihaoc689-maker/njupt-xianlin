import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {parkedCar} from './vehicles.js'
import {topiary} from './topiary.js'
import {windblown,vergeTuft} from './roadside.js'
import {apronEnd} from './track-rubber.js'
import {walkHeight} from './pavement.js'
import {lerp,rng} from './math.js'
import {track as f,axis,west,east,brick,juHeight,juPathY,juStart,juCrest,juRise,juToe,juBack,juEdge,juFoot,juSteps} from './track-plan.js'

const pt=(x,y,z)=>point(f,x,y,z)
const finish=77.44,practiceY=.016

// Each ramp starts and finishes on the corresponding road stations. The
// last part of the side path descends again, outside the dormitory corner.
function roadBed(ctx){
  const {site,b}=ctx,r=site.southRide.fieldWay
  const mid=(juStart+finish)/2,len=finish-juStart
  site.platform(...f(mid,(juEdge+juBack)/2),len,juBack-juEdge,0,juRise,0,0,(x,z)=>{
    const side=Math.abs(z-f.z-98.56)
    return r.rise(x,z)+(side<=3.65?.006:walkHeight(site.ramps,x,z))
  })
  site.platform(...f(mid,(juBack+juToe)/2),len,juToe-juBack,0,juRise,0,0,(x,z)=>{
    const paved=site.roadAt(x,z,0,r)===site.juTrackPath
    return juPathY(x,z)-(paved?.036:.116)
  })
  site.reserve(...f(mid,104),len,18,0)
  const pieces=[juStart,juCrest,west,east,finish]
  for(let i=1;i<pieces.length;i++){
    const a=pieces[i-1],d=pieces[i]
    const row=(x,t)=>pt(x,juHeight(x)*(1-t)-.116,lerp(juBack,juToe,t))
    const n=i===1?16:1
    for(let j=0;j<n;j++)for(let k=0;k<(i===1?6:1);k++){
      const x=lerp(a,d,j/n),u=lerp(a,d,(j+1)/n),v=k/6,w=i===1?(k+1)/6:1
      b.quad(row(x,w),row(u,w),row(u,v),row(x,v),0x8c7c4c,M.winterSward)
    }
    if(i===3)continue
    const toe=i===4?92.202:90.237
    const h=(x,t)=>lerp(-.116,juHeight(x)-.033,t)
    site.platform(...f((a+d)/2,(toe+juEdge)/2),d-a,juEdge-toe,0,juRise,0,0,(x,z)=>h(x-f.x,(z-f.z-toe)/(juEdge-toe)))
    const nx=Math.ceil((d-a)/1.435),steps=i===4?2:5
    for(let j=0;j<nx;j++)for(let k=0;k<steps;k++){
      const at=(j,k)=>{
        const x=lerp(a,d,j/nx),t=k/steps
        return pt(x,h(x,t),lerp(toe,juEdge,t))
      }
      const u=lerp(a,d,j/nx),v=k/steps,p=lerp(a,d,(j+1)/nx),q=(k+1)/steps
      b.quad(at(j,k+1),at(j+1,k+1),at(j+1,k),at(j,k),0x837d6d,M.trackBank,[u,q,p,q,p,v,u,v])
    }
    // Above the final basketball bay the bank narrows to a steep stone
    // wall. Keep players out of the gap between the wall and the rail.
    if(i===4)site.block(...f((a+d)/2,92.414),d-a,.407,0,'wall',juRise)
  }
  // Continue at asphalt level at the blind end. A cap at kerb height
  // would kick the bicycle up by 87 mm on the last frame of the road.
  const p=(x,z,y)=>pt(finish+x,y,z)
  const cap=juRise+.006
  b.quad(p(0,juEdge,cap),p(0,juBack,cap),p(4,juBack,-.119),p(4,juEdge,-.119),0x888274,M.gravel)
  site.platform(...f(finish+2,98.56),4,juBack-juEdge,0,cap,-.119,0,(x,z)=>lerp(cap,-.119,(x-f.x-finish)/4))
  for(const z of [juEdge,juBack])b.tri(p(0,z,cap),p(4,z,-.119),p(0,z,-.119),0x767161,M.concrete)
  b.tri(p(0,juBack,juRise-.116),p(0,juToe,-.116),p(0,juBack,-.116),0x767161,M.concrete)
}

function flight(ctx){
  const {b,site}=ctx
  const tread=(juEdge-juFoot)/juSteps,top=juRise-.022
  site.southCourtWalk.juSteps=site.platform(...f(axis,(juEdge+juFoot)/2),east-west,juEdge-juFoot,Math.PI,top,brick,juSteps)
  for(let j=0;j<juSteps;j++){
    const z=juFoot+(j+.5)*tread,y=lerp(brick,top,(j+1)/juSteps)
    b.cub(f,axis,(y-.163)/2,z,east-west,y+.081,tread,0x8a8075,M.concrete)
    for(let k=0;k<4;k++){
      const w=(east-west)/4
      b.cub(f,west+(k+.5)*w,y-.022,z-.014,w-.006,.044,tread+.026,(j+k)%3?0xb2aca1:0xa8a197,M.granite)
    }
  }
  for(let s of [-1,1]){
    const x=s<0?west:east
    b.quad(pt(x,-.121,juFoot),pt(x,-.121,juEdge),pt(x,top,juEdge),pt(x,.056,juFoot),0x827e71,M.rock)
    b.rod(pt(x,.034,juFoot),pt(x,top+.021,juEdge),.064,0x989485,8,.064,M.curb)
  }
  // A pull-off on the dormitory side, beyond both cycling lines.
  const bay=f.sub(61.734,juBack+1.339),deck=juRise+.073
  b.cub(bay,0,deck-.235,0,6.19,.47,2.676,0x9d978b,M.concrete)
  site.platform(...bay(),6.19,2.676,0,deck)
  for(const x of [-2.826,2.826])b.cub(bay,x,deck+.004,0,.097,.008,2.475,0xe9dfca,M.wornPaint)
  parkedCar(ctx,bay.sub(0,.009,Math.PI*.502),deck+.004,2)
  for(let x of [15.22,21.531,28.45,35.59,39.74,43.008,46.496,55.637,62.109,67.071,71.219]){
    const g=f.sub(x,juEdge-.502),h=Math.max(site.floor(...g()),juHeight(x)-.198)
    topiary(ctx,g,h-.131,1.353+.16*Math.sin(x),.943,1.01+.086*Math.cos(x),x===43.008||x===46.496||x===55.637?'plum':'laurel',true)
    site.pole(...g(),.438,'hedge',h+1.054)
  }
}

function upright(b,g){
  const green=0x345a49,wire=0x474037
  b.post(0,0,-.174,1.824,.035,green,9,.029,M.metal)
  b.post(0,0,1.816,1.872,.048,0x758378,9,.039,M.metal)
  for(const h of [.213,1.561,1.768])b.post(0,0,h,h+.055,.046,0x45695b,9,.045,M.metal)
  for(let s of [-1,1]){
    const p=[s*1.106,.007,-.802]
    b.rod([0,1.784,0],p,.006,wire,5,.006,M.metal,false)
    b.rod([p[0],-.104,p[2]],[p[0],.094,p[2]],.023,green,6)
    b.rod([s*.857,.407,-.621],[s*.945,.265,-.685],.021,0x7d6e5f,6)
  }
  // Interlocking foam with a sunken centre and curled, abraded edges.
  const h=(x,z)=>.023+.06*Math.pow(x*x+z*z,1.54)+.006*Math.sin(12*x+5*z)
  for(let i=-3;i<3;i++)for(let j=-3;j<3;j++){
    const corner=(a,t)=>{
      const x=(i+a)/6,z=(j+t)/6
      return [x,h(x,z),z+.646]
    }
    b.quad(corner(0,1),corner(1,1),corner(1,0),corner(0,0),0x9eb3a9,M.track)
  }
  b.cub(g,0,.004,.646,1.001,.024,.994,0x677f77,M.track)
  b.post(-.091,.547,.023,.031,.148,0x7c7263,11,.132,M.gravel)
  for(let s of [-1,1])for(let j=-5;j<=5;j++){
    b.cub(g,s*.508,h(s*.5,j*.088)-.015,.646+j*.088,.055,.037,.046,0x899c91,M.track)
    b.cub(g,j*.088,h(j*.088,s*.5)-.017,.646+s*.508,.046,.042,.054,0x899c91,M.track)
  }
}

// The worn patches below the wire runs stop at the curve, the brick
// footpath and the toe of the concrete bank. Two narrow slab runs
// mark the old edge of the training space in the grass.
function practiceLawn(ctx,rows){
  const {b,site}=ctx,limit=90.237
  const xAt=z=>Math.max(19.283,Math.sqrt(Math.max(0,47.563**2-(z-42.2)**2)))
  const dry=(x,z)=>{
    let d=4
    for(const [u,a,l] of rows)d=Math.min(d,Math.hypot(x-u,Math.max(0,a-z,z-l)))
    return 1.834*d+.324
  }
  const y=practiceY,n=34,m=36
  const vertex=(i,j)=>{
    const z=lerp(apronEnd+.106,limit,j/m),x=lerp(xAt(z),west,i/n)
    return [pt(x,y,z),dry(x,z)]
  }
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){
    const [a,c,d,e]=[vertex(i,j),vertex(i,j+1),vertex(i+1,j+1),vertex(i+1,j)]
    b.quad(a[0],c[0],d[0],e[0],0x9b835d,M.trackVerge,[a[1],0,c[1],0,d[1],0,e[1],0])
  }
  const face=(a,d)=>b.quad(a,d,[d[0],-.118,d[2]],[a[0],-.118,a[2]],0x856f58,M.gravel)
  for(let j=0;j<m;j++)face(vertex(0,j)[0],vertex(0,j+1)[0])
  for(let j of [0,m])face(vertex(0,j)[0],vertex(n,j)[0])
  site.platform(...f((19.283+west)/2,(apronEnd+.106+limit)/2),west-19.283,limit-apronEnd-.106,0,y,y,0,(x,z)=>x-f.x>=xAt(z-f.z)?y:-Infinity)
  for(let x of [37.105,47.842]){
    const first=x>40?apronEnd+.217:42.2+Math.sqrt(47.765**2-x*x)
    const count=Math.ceil((limit-first)/.881),size=(limit-first)/count
    for(let i=0;i<count;i++)b.cub(f,x,y-.018,first+(i+.5)*size,.225,.067,size-.011,i%4?0x9f9683:0x918876,M.curb)
  }
}
function southGreen(ctx){
  const {site,b}=ctx,r=rng(1731)
  const rows=[[45.137,68.797,85.151],[39.371,72.63,86.153],[33.145,78.863,86.937],[26.817,83.98,88.167]]
  practiceLawn(ctx,rows)
  for(let [x,start,end] of rows){
    for(let v of [start,end]){
      const g=f.sub(x,v,v===start?0:Math.PI)
      place(ctx,'track:guy-post',g,practiceY,upright,97)
      site.pole(...g(),.052,'rail',practiceY+1.872)
    }
    const p=(s,t)=>pt(x+s,practiceY+1.768-.146*Math.sin(t*Math.PI),lerp(start,end,t))
    for(let i=0;i<9;i++)b.rod(p(0,i/9),p(0,(i+1)/9),.012,0x534c3d,5,.012,M.metal,false)
  }
  for(let j=0;j<900;j++){
    const x=j%3?r(21,47.71):west-r(.159,.685),z=r(65.96,89.967)
    if(Math.hypot(x,z-42.2)<47.71)continue
    const g=f.sub(x,z,r(0,Math.PI*2))
    if(j%2)windblown(ctx,g,practiceY+.009,j,r(.548,1.278))
    else vergeTuft(ctx,g,practiceY,r(.545,1.189))
  }
}
export function trackTerrace(ctx){
  roadBed(ctx)
  flight(ctx)
  southGreen(ctx)
}
