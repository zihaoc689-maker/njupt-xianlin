import {M} from './mesh.js'
import {athletics as f} from './blocks.js'
import {arc,TAU} from './math.js'
import {chain} from './route-profile.js'
import {sharedCycle} from './shared-cycles.js'
import {topiary} from './topiary.js'
import {stripe,line,arrow} from './road-marks.js'
import {place} from './details.js'
import {parkedCar} from './vehicles.js'
import {dishLamp} from './tao-service.js'

// The enclosure has two different mesh pitches and a double framed
// gate. Only the heading is legible on the blue infographic in the ride.
const metal=0x237249,light=0x358854,white=0xe5e3cd
function panel(b,g){
  const uv=b.atlas.draw('training:placard',108,185,(c,w,h)=>{
    const gradient=c.createLinearGradient(0,0,w,h)
    gradient.addColorStop(0,'#191b30');gradient.addColorStop(.5,'#273668');gradient.addColorStop(1,'#15172c')
    c.fillStyle=gradient;c.fillRect(0,0,w,h)
    c.font='bold 11px Microsoft YaHei';c.fillStyle='#f6f5ee'
    c.fillText('一张图说清CAAC',6,17,w-12)
    for(let i=0;i<3;i++){
      const y=28+i*44
      c.fillStyle='#d4ac60';c.fillRect(6,y,48-i*6,4)
      for(let j=0;j<5;j++){
        c.fillStyle=j%2?'#8499ba':'#648cc4'
        c.fillRect(7,y+9+j*4,22+7*Math.sin(j+2*i),1.8)
        for(let k=0;k<2;k++)c.fillRect(38+k*32,y+9+j*4,17+6*Math.cos(k+2*j+i),1.2)
      }
      c.fillStyle='#d5d7d7';c.fillRect(7,y+34,49,1)
      c.fillRect(58,y+34,37,1)
    }
    c.fillStyle='#aaaec0';c.fillRect(6,165,72,2);c.fillRect(18,170,60,2)
    c.strokeStyle='#c1c3c7';c.strokeRect(86,160,14,14)
    c.beginPath();c.moveTo(87,171);c.lineTo(93,163);c.lineTo(98,171);c.stroke()
  })
  b.cub(g,0,0,0,.692,1.155,.019,0x34384d,M.panel)
  b.face(g,0,0,.012,.689,1.153,0xffffff,M.sign,1,1,uv)
  for(let s of [-1,1])for(let t of [-1,1])b.cub(g,s*.329,t*.553,.003,.018,.042,.029,0x929ba1,M.metal)
}

function enclosure(ctx,g,w,d){
  const {b,site}=ctx
  const entries=[]
  for(let j=0;j<4;j++){
    const face=g.sub(0,0,j*Math.PI/2).sub(0,j%2?w/2:d/2)
    const len=j%2?d:w,count=j%2?11:16,bay=len/count
    for(let i=0;i<count;i++){
      const x=((i+.5)-count/2)*bay,p=face.sub(x,0)
      const gate=j===0&&i===2||j===2&&i===3
      b.cub(p,-bay/2,1.641,0,.079,3.527,.076,metal,M.metal)
      b.cub(p,-bay/2,3.402,0,.086,.04,.082,0x318653,M.panel)
      if(gate){
        entries.push(p)
        for(let s of [-1,1]){
          b.cub(p,s*(bay/2-.067),1.633,0,.061,3.552,.076,light,M.metal)
          for(let y of [.312,1.482,2.94])b.cub(p,s*(bay/2-.068),y,0,.103,.096,.129,0xa4aaa0,M.metal)
        }
        continue
      }
      b.cub(p,0,1.662,0,.039,3.353,.035,light,M.metal)
      b.cub(p,0,.004,0,bay,.163,.133,metal,M.panel)
      for(let y of [.089,1.471,3.336])b.cub(p,0,y,0,bay-.124,.047,.049,light,M.metal)
      for(let s of [-1,1]){
        b.cub(p,s*(bay/2-.082),1.718,0,.031,3.285,.049,light,M.metal)
        b.near(62,()=>{
          for(let y of [.366,1.503,2.989]){
            b.cub(p,s*(bay/2-.061),y,.01,.083,.048,.061,0x626f6a,M.metal)
            b.cub(p,s*(bay/2-.061),y,.042,.015,.015,.029,0xbeccc8,M.metal)
          }
        })
      }
      b.face(p,0,.786,0,bay-.16,1.381,metal,M.wire,35,20)
      b.face(p,0,2.406,0,bay-.16,1.862,metal,M.wire,26,15)
      if(j===0&&i===13||j===1&&i===4||j===0&&i===5)place(ctx,'lawn:infogram',p.sub(.382,.047),1.608,panel,99)
      site.block(...p(),bay,.084,p.a,'rail',3.425)
    }
  }
  return entries
}

function surface(ctx){
  const {b,site}=ctx,g=f.sub(96.654,-1.103),w=45.242,d=30.768
  site.reserve(...g(),w+.41,d+.41,g.a)
  site.platform(...g(),w,d,g.a,.024)
  for(let i=0;i<8;i++){
    const [x,z]=g(((i+.5)/8-.5)*w,0)
    b.floor(x,.024,z,w/8,d,i%2?0x618c46:0x577f3f,g.a,M.field)
  }
  const W=w/2-1.88,D=d/2-1.537
  const mark=points=>{
    for(let j=1;j<points.length;j++)stripe(b,points[j-1],points[j],.071,white,.033)
  }
  const ring=(x,z,r,a=0,e=TAU)=>mark(arc(x,z,r,32,a,e).map(p=>g(...p)))
  mark([g(-W,-D),g(-W,D),g(W,D),g(W,-D),g(-W,-D)])
  mark([g(0,-D),g(0,D)])
  ring(0,0,3.318)
  for(let s of [-1,1]){
    const a=s===1?Math.PI/2:-Math.PI/2
    ring(s*W,0,5.353,a,a+Math.PI)
    for(let t of [-1,1]){
      const h=Math.atan2(-t,-s)
      ring(W*s,D*t,.624,h-Math.PI/4,h+Math.PI/4)
    }
  }
  site.northeastRide.lawn={g,w,d,entries:enclosure(ctx,g,w,d)}
}

function strip(ctx,g,n,ids,spacing=5.743){
  const {b,site}=ctx
  site.plaza(...g(),spacing*n,3.092,g.a,'slab')
  for(let j=0;j<n;j++){
    const q=g.sub((j-(n-1)/2)*spacing,.016)
    const y=site.floor(...q())
    for(let s of [-1,1]){
      stripe(b,q(s*spacing/2,-1.223),q(s*spacing/2,1.223),.071,white,y+.012)
      stripe(b,q(-spacing/2,s*1.223),q(spacing/2,s*1.223),.07,white,y+.012)
    }
    if(ids[j]==='-')continue
    const vehicle=q.sub(.112*Math.cos(1.002*j),.144*Math.sin(.98*j),(j===3?-1:1)*Math.PI/2+.041*Math.cos(j))
    site.northeastRide.parked.push(parkedCar(ctx,vehicle,y,Number(ids[j])))
  }
}

// Three bare flagpoles in front of the track, the middle one taller.
// Concrete plinth and stainless flashing follow the tangent of the bend.
function flagBank(ctx){
  const {b,site}=ctx
  const g=f.sub(49.114,71.728,-.783)
  b.cub(g,0,.026,0,8.134,.289,2.241,0x989794,M.granite)
  b.cub(g,0,.199,0,7.474,.123,1.621,0xb2b2ad,M.frostStone)
  b.cub(g,0,.297,0,6.823,.142,1.051,0xc2c1bb,M.granite)
  site.block(...g(),7.76,1.975,g.a,'prop',.372)
  for(let j=-1;j<=1;j++){
    const top=j?15.94:17.45
    const q=g.sub(j*2.872,0)
    b.post(...q(),.358,.487,.246,0x818387,17,.246,M.metal)
    b.post(...q(),.482,.961,.171,0xbbbfc1,15,.132,M.metal)
    b.post(...q(),.928,top,.106,0xbec3c6,12,.047,M.metal)
    b.post(...q(),top,top+.17,.097,0xd4ad61,12,.069,M.gold)
    const [x,z]=q(.11,.032)
    b.post(x,z,1.218,top-.031,.009,0xb4b0a4,5,.007,M.metal)
    b.cub(q,.101,1.149,0,.166,.285,.085,0x8f9497,M.metal)
    site.pole(...q(),.138,'prop',top)
  }
}

export function practiceLawn(ctx){
  const {b,site}=ctx
  surface(ctx)
  // Keep the broad winter lawn empty, including the triangle north of
  // the old hall. The view through to both stands is open in the video.
  site.reserve(...f(96.944,37.41),67.77,136.865,f.a)
  site.reserve(...f(60.2,71.58),57.491,65.16,f.a)
  site.plaza(...f(106.636,19.606),58.7,9.849,f.a,'slab')
  site.plaza(...f(125.878,20.52),8.232,83.518,f.a,'slab')
  strip(ctx,f.sub(121.48,-1.14,-Math.PI/2),5,'053-2')
  strip(ctx,f.sub(121.48,42.125,-Math.PI/2),6,'---6--')
  strip(ctx,f.sub(92.336,-22.113),6,'02-357')
  site.plaza(...f(124.443,39.28),12.891,37.531,f.a,'slab')
  for(let [u,v] of [[120.803,26.807],[120.483,60.598],[117.926,92.376],[101.285,26.121],[72.292,-20.994],[89.554,66.621]])dishLamp(ctx,f.sub(u,v))
  // Broken white edge on the concrete drive next to the car bays.
  for(let j=0;j<6;j++)stripe(b,f(128.31,25.883+j*5.67),f(128.31,28.572+j*5.67),.098,white)
  flagBank(ctx)
  sideApron(ctx)
}

function redPost(b,g){
  b.post(0,0,0,.053,.126,0xa03126,10,.113,M.matte)
  b.post(0,0,.049,.713,.057,0xc12925,12,.049,M.paint)
  b.post(0,0,.709,.763,.051,0xd13731,12,.037,M.paint)
  for(let j=0;j<3;j++)b.post(0,0,.426+j*.109,.479+j*.109,.057,0xffedb3,12,.056,M.stripe)
  for(let u of [-.092,.092])b.cub(g,u,.051,0,.021,.012,.032,0x9099a0,M.metal)
}

function sideApron(ctx){
  const {b,site}=ctx,{back,parked,stops}=site.northeastRide
  const at=chain(back.path.slice(1)),lane=site.gymPass.laneRoad,L=lane.lengthM
  const yellow=0xdfbb52
  site.plaza(...f(24.85,99.38),31.61,11.857,f.a,'slab')
  site.plaza(...f(37.831,91.79),15.546,11.267,f.a-.232,'slab')
  for(let k=0;k<14;k++){
    const q=at(5.226+k*1.295,4.062)
    place(ctx,'track:post',q,-.046,redPost,161)
    stops.push(site.pole(...q(),.093,'prop',.721))
  }
  line(b,at,4.59,22.79,4.062,.104,yellow,-.032)
  for(let k=1;k<=3;k++){
    const q=at(14.155+(k-1)*5.128,6.041).sub(0,0,Math.PI/2-.063)
    parked.push(parkedCar(ctx,q,site.floor(...q()),[0,0,5,3][k]))
  }
  // The yellow guide breaks at the two field entrances. Match offsets at
  // every tangent to keep it on the asphalt all the way to entrance 1.
  for(let t=L-2.021;t>L-32.238;t-=5.18)line(b,lane,t-1.923,t,.301,.113,yellow)
  for(let t=2.175;t<15.738;t+=5.18)line(b,at,t,t+2.006,.301,.113,yellow)
  arrow(b,lane(L-13.736,-.79).sub(0,0,Math.PI),3.65)
  arrow(b,lane(L-33.751,.821),3.765)
  const v=f.sub(-.179,93.587,-.643)
  site.plaza(...v(),3.736,2.122,f.a,'slab')
  if(!site.roadAt(...v(),.7)){
    sharedCycle(ctx,v,-.047,1,2)
    stops.push(site.block(...v(),.51,1.666,v.a,'prop',1.111))
  }
  for(let [u,z] of [[32.62,84.478],[36.31,81.85],[39.63,78.58],[42.89,75.44],[53.195,67.715]]){
    const q=f.sub(u,z)
    if(!site.roadAt(...q(),1.689)&&site.valid(...q(),1.278)){
      topiary(ctx,q,-.121,2.56,2.156,1.762,'privet',true)
      site.pole(...q(),.85,'hedge',1.576)
    }
  }
}

