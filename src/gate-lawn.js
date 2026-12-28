import {frame,middle,dist,TAU} from './math.js'
import {M} from './mesh.js'
import {topiary} from './topiary.js'
import {parkedCar} from './coachwork.js'
import {point} from './route-facade.js'
import {place} from './details.js'
import {eastBorder,gateRings} from './gate-garden.js'

const blueStone=0x777f86,lip=0x9ca1a1,iron=0x4c555d,alloy=0xb6bcbf
const level=.061,postZ=105.32

function flagStand(ctx){
  const {site,b,flags}=ctx
  const q=frame(0,postZ)
  b.cub(q,0,.084,0,6.492,.27,1.397,0x888a87,M.slate)
  b.cub(q,0,.197,0,6.502,.054,1.419,0xbcbab5,M.granite)
  site.platform(...q(),6.492,1.397,0,.224)
  for(let j=-1;j<=1;j++){
    const x=j*2.22,top=j?11.996:12.432
    const f=q.sub(x,0)
    b.cub(f,0,.349,0,1.298,.45,1.239,0xa0a39d,M.blueGranite)
    b.cub(f,0,.578,0,1.339,.073,1.274,0xc4c3b9,M.granite)
    b.cub(f,0,.615,0,1.251,.031,1.188,0xb9b9af,M.granite)
    b.cub(f,0,.232,0,1.322,.039,1.265,blueStone,M.blueGranite)
    for(let s of [-1,1]){
      b.cub(f,0,.411,s*.622,1.153,.266,.032,0xb0ada8,M.slate)
      b.cub(f,0,.407,s*.64,1.089,.196,.012,0xc8c5bd,M.slate)
    }
    for(const [y,h,r,c] of [[.608,.08,.201,iron],[.689,.035,.167,alloy],[.725,.31,.095,0x9ba4a6],[1.023,.054,.088,alloy],[top-.127,.05,.069,iron]]){
      b.post(...f(),y,y+h,r,c,18,r,M.metal)
    }
    for(let i=0;i<8;i++){
      const t=TAU*i/8
      b.post(...f(Math.sin(t)*.163,Math.cos(t)*.163),.678,.718,.013,alloy,6)
    }
    b.rod(point(f,.098,1.08,0),point(f,.078,top-.088,0),.006,0x98876b,4)
    b.post(...f(),.715,top,.078,0xc2c5c4,18,.042,M.metal)
    b.cub(f,.082,1.31,0,.066,.216,.042,0x939993,M.metal)
    b.ball(f.x,top,f.z,.068,.069,.068,0xd7be83,10,6,M.gold)
    flags.push([f.x,top-.171,f.z,j,2.014])
    site.southGate.fixtures.push(site.block(...f(),1.342,1.281,0,'monument',.631))
    site.pole(...f(),.091,'column',top,.628)
  }
  site.southGate.flag=q
}

// Grass, interrupted stepping-stone trail and the lights inset beside the walk.
function edge(ctx,a,q,size,y,thickness=.132){
  const {b}=ctx,d=dist(a,q),f=middle(a,q),n=Math.max(1,Math.round(d/1.012)),u=d/n
  b.cub(f,0,y*.5-.099,0,d+.015,y+.177,size,blueStone,M.blueGranite)
  for(let j=0;j<n;j++){
    const g=f.sub((j+.5-n*.5)*u,0)
    b.cub(g,0,y-thickness*.5,0,u-.01,thickness,size+.016,j%4?lip:0x909697,M.blueGranite)
    b.cub(g,0,y+.006,0,u-.021,.014,size-.004,j%4?0xa1a7a8:lip,M.blueGranite)
  }
}
function light(b,g){
  b.post(0,0,-.06,.042,.047,iron,10,.047,M.metal)
  b.post(0,0,.023,.158,.026,0x6a6659,9,.021,M.metal)
  const P=t=>[0,.166+t*.042,t*.098]
  b.rod(P(-.527),P(.499),.064,0x706c60,14,.067,M.metal)
  b.rod(P(.496),P(.533),.058,0x262724,12,.057,M.metal)
  b.rod(P(.531),P(.555),.048,0xffefcf,16,.048,M.light)
  b.cub(g,0,.136,0,.156,.026,.092,iron,M.metal)
}
function orb(ctx,x,z,y,size,h,kind,stretch=1){
  const f=frame(x,z)
  topiary(ctx,f,y,size,size*stretch,h,kind,true)
  ctx.site.southGate.hedges.push(ctx.site.block(x,z,.768*size,.768*size*stretch,0,'hedge',h+y))
}

function lawn(ctx){
  const {b,site}=ctx,half=8.32,a=46.326,d=108.126
  const center=(a+d)/2
  b.box(0,-.076,center,2*half,.262,d-a,0x787044,0,M.gravel)
  b.floor(0,level,center,2*half,d-a,0x97ac55,0,M.grass)
  const lawn=site.southGate.lawn=site.platform(0,center,2*half,d-a,0,level)
  lawn.slabs=[]
  for(let v of [a,d])edge(ctx,[-half,v],[half,v],.164,.116,.105)
  for(let s of [-1,1]){
    edge(ctx,[s*half,a],[s*half,d],.173,.116,.105)
    for(let j=0;j<9;j++){
      const g=frame(s*7.302,a+2.875+j*5.914,Math.PI*(.42+j*.223))
      place(ctx,'south:lawn:spot',g,level,light,57)
      site.lights.push({x:g.x,z:g.z,y:.372,r:2.19})
    }
  }
  for(const s of [-1,1]){
    for(let j=0;j<24;j++){
      const t=j/23,v=82.186+20.589*t
      const x=s*(6.539-4.852*t+.776*Math.sin(t*Math.PI))
      const g=frame(x,v,s*(-.27+.663*t))
      b.cub(g,0,.054,0,1.019,.083,.623,j%3?0xc6c2b6:0xb9afa5,M.granite)
      b.cub(g,0,.099,0,.997,.014,.599,0xbfbdb7,M.rock)
      lawn.slabs.push(site.platform(...g(),1.019,.623,g.a,.106))
    }
  }
  // Broad low privet clipped between taller, dark-leaved rounded volumes.
  // The opening through the middle is also the east-west lawn crossing.
  for(let [a,d] of [[48.246,62.219],[65.489,67.716],[70.655,76.521],[80.45,89.517]]){
    const g=frame(0,(a+d)/2,Math.PI/2)
    topiary(ctx,g,level,d-a,4.37,.635,'privet')
    site.southGate.hedges.push(site.block(...g(),d-a,4.22,g.a,'hedge',.747))
  }
  for(let z of [48.62,56.217,63.769,71.692,78.559,88.678]){
    for(let x of [-1.174,0,1.174])topiary(ctx,frame(x,z),level-.056,2.441,2.477,1.387,'plum',true)
    site.southGate.hedges.push(site.block(0,z,4.361,2.103,0,'hedge',1.446))
  }
  flagStand(ctx)
}

export function stone(ctx,x,z,y=-.057){
  const {site,b}=ctx
  b.post(x,z,y-.061,y+.066,.226,0xa09b91,22,.221,M.granite)
  b.post(x,z,y+.054,y+.101,.213,0xa7a49a,22,.153,M.blueGranite)
  b.ball(x,y+.291,z,.241,.237,.241,0xb4b1a9,26,16,M.granite)
  site.southGate.stones.push(site.pole(x,z,.243,'bollard',.529))
}
export function southApron(ctx){
  const {site,b}=ctx
  lawn(ctx)
  gateRings(ctx)
  for(let s of [-1,1]){
    for(let x of [9.822,13.092,16.362,19.632])stone(ctx,s*x,42.054)
    const f=frame(s*20.841,70.69)
    b.cub(f,0,.075,0,3.009,.396,61.969,0xaca59d,M.slate)
    b.cub(f,0,.269,0,3.101,.039,62.006,0x98ab54,M.grass)
    edge(ctx,f(-s*1.528,-31),f(-s*1.528,31),.205,.317)
    site.platform(...f(),3.101,62.006,0,.29)
    for(let j=0;j<11;j++){
      const lamp=frame(s*19.701,44.201+j*5.244,s*Math.PI/2)
      place(ctx,'south:lawn:spot',lamp,.278,light,57)
      if(j%2===0)site.lights.push({x:lamp.x,z:lamp.z,y:.658,r:2.12})
    }
    for(let j=0;j<31;j++)orb(ctx,f.x,41.281+1.947*j,.216,2.058,1.093+.057*(j%3),'laurel',1.105)
  }
  eastBorder(ctx)
  for(const [x,z,t] of [[-1.164,38.182,'electric'],[2.663,40.501,0]]){
    const p=frame(x,z,-Math.PI/2+.058)
    site.southGate.cars.push(parkedCar(ctx,p,-.057,t))
  }
}
