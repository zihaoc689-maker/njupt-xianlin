import {launch} from './browser.mjs'
import assert from 'node:assert/strict'
const {page:p,browser,shot,errors}=await launch({w:1164,h:670})
try{
 const frames=async(n=1,dt=1/60)=>p.evaluate(([n,dt])=>{
    const g=testGame
    for(let i=0;i<n;i++)g.step(dt,i===n-1)
    const q=g.player
    return {position:q.pos.toArray(),v:q.speed,a:q.yaw,c:q.viewYaw,ride:q.riding,dist:q.meters,first:q.first,air:q.air,where:g.here}
 },[n,dt])
 await p.evaluate(()=>{
   testGame.manual()
   // This is a keyboard-only riding replay. Windows can deliver physical
   // mouse input to a headless raw pointer lock during screenshots. Use
   // standard lock here. lock.mjs exercises native mouse steering on a bike.
   testGame.control.rawLock=false
   document.querySelector('#notice').style.opacity=0
 })
 await p.keyboard.press('b')
 let b=await frames(1)
 assert.equal(b.ride,true)
 await shot('bike')
 await p.keyboard.down('Shift')
 await p.keyboard.down('w')
 b=await frames(150)
 console.log('riding fast',b)
 assert(b.v>11)
 await shot('fast')
 await p.keyboard.down('AltLeft')
 await p.evaluate(()=>testGame.player.look(-1.57,.14))
 b=await frames(10)
 await shot('bike-side')
 assert(b.v>10.5&&Math.abs(b.a)<.01&&b.c>1.45)
 await p.evaluate(()=>testGame.player.look(-1.57,.03))
 b=await frames(10)
 await shot('bike-front')
 await p.keyboard.up('AltLeft')
 b=await frames(400)
 console.log('past arch',b)
 assert(b.position[2]<-30&&b.ride)
 await p.keyboard.up('w')
 await p.keyboard.up('Shift')
 await p.keyboard.down('Space')
 b=await frames(32)
 console.log('brake',b)
 assert(b.v<.01&&!b.air&&b.ride)
 await p.keyboard.up('Space')
 await p.keyboard.down('d')
 b=await frames(12)
 await p.keyboard.up('d')
 assert(b.a<-.18)
 await p.keyboard.press('v')
 await p.evaluate(()=>testGame.player.look(0,.8))
 b=await frames(22)
 await shot('bike-first')
 await p.keyboard.press('v')
 await p.keyboard.press('b')
 b=await frames(1)
 assert(!b.ride)
 for(let [id,n] of [['library',470],['teach3',310],['south2',335],['reading',0]]){
   await p.evaluate(id=>testGame.travel(testGame.get(id)),id)
   await p.keyboard.press('b')
   if(n){
     await p.keyboard.down('w')
     b=await frames(n)
     await p.keyboard.up('w')
   }else b=await frames(1)
   console.log(id,b)
   assert(!b.ride,'must be on foot entering '+id)
 }
 await p.evaluate(()=>testGame.travel(testGame.get('south')))
 await p.keyboard.press('b')
 await p.keyboard.down('w')
 b=await frames(3500)
 console.log('avenue',b)
 await p.keyboard.up('w')
 assert(b.position[2]<-390&&b.ride)
 await shot('bike-avenue')
 await p.evaluate(()=>{
  const g=testGame
  g.travel(g.get('gallery'));g.action('cycle')
  g.player.look(0,.194)
  g.step(.05,false);g.action('time2');g.render(3)
 })
 await shot('bike-night')
 assert.equal(errors.length,0)
 console.log('bike tests passed',errors)
}finally{await browser.close()}
