import {layout} from '../src/world-data.js'
import {places} from '../src/places.js'
import {plant} from '../src/green.js'
import {Navigation} from '../src/navigation.js'
import {walker} from './walk-test.mjs'
import {dist} from '../src/math.js'
import assert from 'node:assert/strict'

const ctx=layout()
plant(ctx)
const {site}=ctx
const points=places(ctx),nav=new Navigation(site)
const targets=process.argv.length>2?process.argv.slice(2).map(id=>points.find(p=>p.id===id)):points.filter(p=>!p.indoor&&p.id!=='south')
const dt=Number(process.env.DT)||1/30
function ride(pl,p,step){
 const ok=nav.to(pl.pos,p,true,pl.riding)
 assert(ok,'No bicycle route to '+p.id)
 const ticks=(nav.remaining/4+10)/step
 let cycled=0
 for(let i=0;i<ticks&&nav.goal;i++){
  const input={x:0,z:0,jump:false,run:false}
  nav.update(pl,input,step,true,()=>{})
  pl.tick(step*i,step,input)
  if(pl.riding)cycled=pl.meters
 }
 return {left:dist([pl.pos.x,pl.pos.z],p.target),cycled}
}

let total=0,ridden=0,rides=0,walk=0,fails=0
const pl=walker(ctx)
for(const p of targets){
 pl.meters=0
 pl.spawn(...points[0].target)
 pl.toggleBike()
 const {left,cycled}=ride(pl,p,dt)
 if(left>1.4)fails++
 total+=pl.meters;ridden+=cycled;rides++
 if(!pl.riding)walk++
 if(left>1.4||!pl.riding||process.argv.length>2)console.log(p.id,Math.round(cycled),'/',Math.round(pl.meters),left>1.4?'FAIL':'')
}
console.log(rides,'auto rides from south,',Math.round(ridden/total*1000)/10+'% by bike,',walk,'dismounts,',fails,'failures')
assert.equal(fails,0)
if(!process.argv[2]&&dt<=1/30)assert.equal(walk,0)
for(const p of points)if(!p.indoor)assert(site.canRide(...p.target,p.yaw),'bike space at '+p.id)

// Replan from the actual arrival position at every stop. No spawn, snap to
// the pin or reset of the bicycle until the next complete circuit.
if(!process.argv[2]){
 // The nearest cell at the Lan arcade sits in a pocket bounded by
 // two tree wells. A through route must be available in both directions.
 for(const hz of [20,30,60,120])for(const [a,b] of [['south','meilan'],['meilan','south']]){
   const point=id=>points.find(q=>q.id===id)
   pl.spawn(...point(a).target)
   pl.toggleBike()
   const {left}=ride(pl,point(b),1/hz)
   assert(!nav.goal&&left<1.4&&pl.riding,a+' to '+b+' at '+hz+' Hz')
 }
 const loop=['south','gallery','dingxin','wisteria','teach4','library','wish','diligence',
   'square','computer','material','gym','track2','court2','tennis2','handball','court1',
   'basket1','track1','dingshan-east','street','south1','pavilion','lake','round','south']
 const distances=[]
 for(const hz of [20,30,60])for(const ids of [loop,loop.slice().reverse()]){
   pl.spawn(...points[0].target)
   pl.toggleBike()
   const start=pl.meters
   for(const id of ids.slice(1)){
     const p=points.find(q=>q.id===id)
     const {left}=ride(pl,p,1/hz)
     assert(!nav.goal&&left<1.4&&pl.riding,'Circuit interrupted at '+id+' at '+hz+' Hz')
   }
   distances.push(Math.round(pl.meters-start))
 }
 console.log(distances.length,'cycling circuits,',loop.length-1,'legs each,',Math.min(...distances),'-',Math.max(...distances),'m')
}
