import assert from 'node:assert/strict'
import {along,frame,contains,dist} from '../src/math.js'
import {layout} from '../src/world-data.js'
import {plant} from '../src/green.js'
import {bridgeLine,basin,waterY} from '../src/basins.js'
import {waterSurface} from '../src/lake.js'
import {terrain} from '../src/roads.js'
import {walker} from './walk-test.mjs'

const ctx=layout()
plant(ctx)
const {site}=ctx,player=walker(ctx)
const water=waterSurface(),p=water.attributes.position
const point=k=>[p.getX(k),-p.getY(k)]
const triangles=[]
let area=0
for(let i=0;i<water.index.count;i+=3){
  const [a,b,c]=[0,1,2].map(j=>point(water.index.getX(i+j)))
  const det=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
  assert(det<0,'Back facing or degenerate water')
  area-=det*.5
  triangles.push([a,b,c])
}
assert.equal(triangles.length,basin.length-2)
const turf=[]
terrain({floor(){},tri(a,b,c){
  if(Math.min(a[1],b[1],c[1])>waterY&&Math.min(a[0],b[0],c[0])<=234&&Math.max(a[0],b[0],c[0])>=0&&
    Math.min(a[2],b[2],c[2])<=64&&Math.max(a[2],b[2],c[2])>=-180)
    turf.push([a,b,c].map(([x,y,z])=>[x,z]))
}},site)
// Independent tests of the meshes used in the renderer. Check inside
// and outside the loop, including the new opening beneath the road.
let samples=0
for(let z=-179.713;z<64;z+=.593){
  const row=ts=>ts.filter(t=>Math.min(...t.map(v=>v[1]))<=z&&Math.max(...t.map(v=>v[1]))>=z)
  const grass=row(turf),lake=row(triangles)
  for(let x=.113;x<234;x+=.613){
    const wet=contains(basin,x,z)
    assert.equal(lake.some(t=>contains(t,x,z)),wet,'Broken water at '+[x,z])
    if(wet)assert(!grass.some(t=>contains(t,x,z)),'Turf above lake at '+[x,z])
    else assert(grass.some(t=>contains(t,x,z)),'Open seam at '+[x,z])
    samples++
  }
}
const span=bridgeLine.slice(7,17)
let overWater=0
along(span,.109,(x,z,a)=>{
  if(contains(basin,x,z))overWater++
  // Sweep the two moving lanes independently from the parallel parking
  // stalls. The centre and both footways must always be unobstructed.
  for(const side of [-7.95,-4.28,-3.425,-1.8,0,1.8,3.425,4.28,7.95]){
    const [u,v]=frame(x,z,a)(0,side)
    const hit=site.blocked(u,v,.37,site.ground(u,v)),R=site.southRide
    const parked=Math.abs(side)===4.28&&R.parking.some(o=>o.body===hit&&o.at===R.bridge&&o.side===Math.sign(side))
    assert((parked||site.valid(u,v,.37))&&site.floor(u,v)>-.01,'Deck '+[u,v])
  }
})
assert(overWater>365)
for(const riding of [false,true])for(const reverse of [false,true]){
  const route=reverse?[...span].reverse():span
  const heading=Math.atan2(route[0][0]-route[1][0],route[0][1]-route[1][1])
  player.spawn(...route[0],heading)
  if(riding)player.toggleBike()
  let n=0
  for(const target of route.slice(1))while(dist([player.pos.x,player.pos.z],target)>.32){
    player.tick(n/60,1/60,{x:0,z:0,guide:target,follow:true})
    assert(++n<6500&&!player.air&&player.riding===riding,'Bridge travel')
    assert(player.pos.y>=0&&player.pos.y<.1)
  }
}
const {x,bottom,top,rise,w}=site.gallerySteps
let ascents=0
for(const d of [-1,1])for(let u=x-w/2+.64;u<x+w/2-.54;u+=.433){
  const up=d<0,z0=up?bottom+2:top-2,z1=up?top-2:bottom+2
  player.spawn(u,z0,up?0:Math.PI)
  const heights=new Set()
  let n=0
  while((z1-player.pos.z)*d>0){
    const before=player.pos.y
    player.tick(n/60,1/60,{x:0,z:-1})
    assert(++n<600&&!player.air,'Blocked stairs or fall')
    assert(Math.abs(player.pos.x-u)<.002)
    assert((before-player.pos.y)*d>=-1e-6&&Math.abs(player.pos.y-before)<.26)
    if(player.pos.z>top&&player.pos.z<bottom){
      assert(!site.bikeSurface(u,player.pos.z))
      heights.add(Math.round(player.pos.y*1000))
    }
  }
  assert.equal(heights.size,28)
  if(up)assert.equal(player.pos.y,rise)
  ascents++
}
player.spawn(x,bottom+3,0)
player.toggleBike()
assert(player.riding)
for(let n=0;n<160&&player.riding;n++)player.tick(n/60,1/60,{x:0,z:-1})
assert(!player.riding&&player.pos.z>=bottom,'Automatic dismount before steps')
const stones=ctx.seats.filter(s=>s.stone)
assert.equal(stones.length,3)
for(const s of stones){
  const pos=frame(s.x,s.z,s.a)(0,1.21)
  player.spawn(...pos)
  player.findSeat()
  assert(player.nearSeat===s&&player.seat())
  assert(player.stand()&&site.valid(player.pos.x,player.pos.z))
}
console.log(samples,'surface checks,',Math.round(area),'m² connected water,',Math.round(player.meters),'m travelled,',ascents,'stair traversals, 3 stone seats.')
