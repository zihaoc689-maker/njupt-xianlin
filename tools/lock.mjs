import {launch} from './browser.mjs'
import assert from 'node:assert/strict'

const {page:p,browser,errors,requests,shot}=await launch({w:1100,h:660})
try{
 const at=async()=>p.evaluate(()=>{
   const g=testGame
   return {locked:document.pointerLockElement===g.renderer.domElement,alt:g.player.freeLook,heading:g.player.yaw,rotation:g.player.viewYaw,orbit:g.player.orbitYaw,riding:g.player.riding}
 })
 // No W / L beforehand. The first user activation must be sufficient.
 await p.mouse.move(542,317)
 await p.mouse.down()
 await p.mouse.up()
 await p.waitForFunction(()=>document.pointerLockElement===document.querySelector('#scene'),null,{timeout:2500})
 console.log('first click',await at())
 await p.evaluate(()=>{
   window.spin={last:testGame.player.viewYaw,total:0,events:0,buttons:0}
   document.addEventListener('mousemove',e=>{
     const a=testGame.player.viewYaw,delta=a-spin.last
     spin.total+=Math.atan2(Math.sin(delta),Math.cos(delta))
     spin.events++;spin.buttons|=e.buttons;spin.last=a
   })
 })
 // Send real Chrome mouse movement across far more than the viewport.
 await p.mouse.move(5450,317,{steps:67})
 const movement=await p.evaluate(()=>({...spin,locked:!!document.pointerLockElement}))
 console.log('motion',movement)
 assert.ok(movement.locked)
 assert.equal(movement.buttons,0)
 assert.ok(Math.abs(movement.total)>Math.PI*5.8,'rotation stopped at viewport edge')
 await p.keyboard.press('b')
 const b=await at()
 await p.keyboard.down('AltLeft')
 await p.mouse.move(6070,301,{steps:9})
 const c=await at()
 assert.ok(c.locked&&c.riding&&c.alt)
 assert(Math.abs(c.heading-b.heading)<1e-6&&Math.abs(c.orbit)>1.4)
 await p.keyboard.up('AltLeft')
 await p.waitForTimeout(560)
 assert.ok(Math.abs((await at()).orbit)<.01)
 await p.keyboard.press('m')
 await p.waitForFunction(()=>!document.pointerLockElement)
 await p.keyboard.press('m')
 await p.waitForFunction(()=>!!document.pointerLockElement)
 await p.keyboard.press('Escape')
 await p.waitForFunction(()=>!document.pointerLockElement,null,{timeout:3200})
 const d=await at()
 await p.mouse.move(538,317)
 await p.mouse.move(605,310)
 const e=await at()
 assert.equal(e.heading,d.heading)
 await p.waitForTimeout(1400)
 await p.mouse.click(578,295)
 await p.waitForFunction(()=>!!document.pointerLockElement,null,{timeout:2500})
 await shot('pointer-click')
 // Keep native lock throughout this replay. Steer a moving bicycle and
 // brake with a spurious report on either side of the key transition.
 const bike=await p.evaluate(()=>{
   const g=testGame,q=g.player,c=g.control,el=g.renderer.domElement
   g.manual()
   q.spawn(...g.get('track1').target,0,0);q.toggleBike()
   const frames=n=>{for(let i=0;i<n;i++)g.step(1/60,false)}
   const move=(movementX,movementY)=>el.dispatchEvent(new MouseEvent('mousemove',{movementX,movementY,bubbles:true}))
   c.active.add('KeyW');frames(60)
   move(14,-3);frames(1)
   const heading=q.yaw,speed=q.speed
   move(-605,405);frames(1)
   c.active.delete('KeyW');c.active.add('Space')
   move(-460,-179);frames(36)
   c.active.clear()
   return {heading,speed,stopped:q.speed,final:q.yaw,locked:c.captured,ride:q.riding}
 })
 assert.ok(bike.locked&&bike.ride&&bike.speed>6&&bike.stopped<.01)
 assert.ok(Math.abs(bike.heading+14*2.58/660)<1e-7)
 assert.equal(bike.final,bike.heading)
 await p.keyboard.press('l')
 await p.waitForFunction(()=>!document.pointerLockElement)
 assert.deepEqual(requests,[])
 assert.deepEqual(errors,[])
 console.log('Click, continuous turns, bike, Alt, pause, Escape and recapture passed')
} finally {await browser.close()}
