import assert from 'node:assert/strict'
import {MouseMotion} from '../src/mouse.js'
import {launch} from './browser.mjs'

// Exercise a browser reporting only relative mouse events as well as one
// exposing the original samples of a large coalesced movement.
const motion=new MouseMotion(),seen=[]
const sample=(movementX,movementY,timeStamp)=>({movementX,movementY,timeStamp})
const send=(x,y,t,parts)=>{
  if(parts)motion.packet={timeStamp:t,getCoalescedEvents:()=>parts}
  motion.move(sample(x,y,t),144,(u,v)=>seen.push([u,v]))
}
send(5,-1,0)
send(900,670,4)
send(-900,-670,5)
send(5,2,6)
send(-215,38,7)
send(-215,38,78) // same direction after a long pause is not confirmation
motion.reset()
send(-215,38,79)
send(0,-4,80)
assert.deepEqual(seen,[[5,-1],[5,2],[0,-4]])
seen.length=0
send(4,-1,82)
send(-460,-179,83)
send(-460,-179,84)
send(-460,-179,85)
send(2,3,86)
assert.deepEqual(seen,[[4,-1],[2,3]],'repeated warps are not a continuous sweep')
seen.length=0
send(181,4,90)
send(203,-3,96)
send(207,1,106)
send(310,0,110)
assert.deepEqual(seen,[[181,4],[203,-3],[207,1],[310,0]],'sustained fast turn')
seen.length=0
send(708,-499,119,[sample(5,0,114),sample(700,-500,116),sample(3,1,119)])
assert.deepEqual(seen,[[5,0],[3,1]],'warp in a batch must not swallow nearby movement')

const {page:p,browser,errors,requests}=await launch({w:1200,h:800,offline:true})
try{
  await p.evaluate(()=>{
    const g=testGame
    g.manual()
    g.travel(g.get('track1'))
    // Exercise the unsupported-raw fallback, including the matching error
    // event. tools/lock.mjs separately tests a native first click.
    const canvas=g.renderer.domElement,request=canvas.requestPointerLock.bind(canvas)
    window.attempts=[]
    canvas.requestPointerLock=options=>{
      attempts.push(!!options?.unadjustedMovement)
      if(options?.unadjustedMovement){
        setTimeout(()=>document.dispatchEvent(new Event('pointerlockerror')),0)
        return Promise.reject(new DOMException('No raw input','NotSupportedError'))
      }
      return request()
    }
  })
  await p.mouse.click(600,400)
  await p.waitForFunction(()=>!!document.pointerLockElement,null,{timeout:3000})
  assert.deepEqual(await p.evaluate(()=>attempts),[true,false])
  const result=await p.evaluate(()=>{
    const {player:q,control:c,camera:k,renderer,step,get}=testGame,el=renderer.domElement
    const move=(movementX,movementY)=>el.dispatchEvent(new MouseEvent('mousemove',{movementX,movementY,bubbles:true}))
    const read=()=>{step(1/60,false);return [k.rotation.y,k.rotation.x,q.yaw,q.pitch]}
    const angle=a=>Math.atan2(Math.sin(a),Math.cos(a))
    // Approximate the four single-frame turns observed at the south track.
    // These are synthetic deltas; the recording has no input telemetry.
    const spikes=[[-605,405],[-903,-502],[483,282],[-460,-179],[0,620],[-1200,0]]
    let checks=0
    for(const sensitivity of [.4,1,1.9])for(const first of [false,true])for(const riding of [false,true])for(const alt of [false,true]){
      c.reset();q.spawn(...get('track1').target,3.12,-.05)
      if(riding)q.toggleBike()
      if(q.riding!==riding)throw Error('Bike setup failed')
      q.first=first;c.free(alt);c.sensitivity=sensitivity
      for(const [x,y] of spikes){
        move(7,-1)
        const before=read(),last=c.lastLook
        move(x,y)
        if(read().some((a,i)=>a!==before[i])||last!==c.lastLook)throw Error('Camera jumped at '+[x,y])
        move(-13,2)
        const [yaw,pitch,body,tilt]=read(),f=2.58*sensitivity/innerHeight
        if(Math.abs(angle(yaw-before[0])-13*f)>1e-7||Math.abs(pitch-before[1]+2*f)>1e-7)
          throw Error('Next mouse input was lost')
        if(alt&&(body!==before[2]||tilt!==before[3]))throw Error('Free look changed steering')
        checks++
      }
    }
    c.reset();q.spawn(...get('track1').target,0,0);c.sensitivity=1
    return checks
  })
  console.log(result,'isolated deltas checked on foot and bike, both views, Alt and three sensitivities')

  // Deliver a real 490px turn while the renderer is busy. Chrome may batch
  // all 35 reports or dispatch them individually. Both must turn equally far.
  const session=await p.context().newCDPSession(p)
  const busy=p.evaluate(()=>{const end=performance.now()+90;while(performance.now()<end){}})
  await Promise.all(Array.from({length:35},(_,i)=>session.send('Input.dispatchMouseEvent',{type:'mouseMoved',x:614+14*i,y:400})))
  await busy
  await p.waitForFunction(()=>Math.abs(testGame.player.yaw+490*2.58/innerHeight)<1e-6,null,{timeout:2500})
  const heading=await p.evaluate(()=>{
    const {renderer,player}=testGame
    renderer.domElement.dispatchEvent(new MouseEvent('mousemove',{movementX:211,bubbles:true}))
    window.dispatchEvent(new Event('blur'))
    return player.yaw
  })
  await p.waitForFunction(()=>!document.pointerLockElement&&testGame.control.cursorFree)
  await p.mouse.move(600,400)
  assert.equal(await p.evaluate(()=>testGame.player.yaw),heading,'unfocused cursor altered heading')
  await p.mouse.click(600,400)
  await p.waitForFunction(()=>!!document.pointerLockElement)
  assert.deepEqual(await p.evaluate(()=>attempts),[true,false,false])
  await p.evaluate(()=>document.exitPointerLock())
  await p.waitForFunction(()=>!document.pointerLockElement&&!testGame.control.pendingLock)
  const denied=await p.evaluate(async()=>{
    const {control:c,renderer}=testGame
    c.rawLock=true
    let calls=0
    renderer.domElement.requestPointerLock=()=>{
      calls++
      return Promise.reject(new DOMException('Denied','NotAllowedError'))
    }
    await c.toggleLock()
    return [calls,c.pendingLock,c.rawLock]
  })
  assert.deepEqual(denied,[1,false,true],'do not retry a permission denial')
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
  console.log('Fast mouse sweep and pointer-lock fallback passed')
} finally {await browser.close()}
