import assert from 'node:assert/strict'
import {balancedResolution,frameQueue} from '../src/frame-pacing.js'
import {wallCulling} from '../src/wall-culling.js'

const live=new Set()
let serial=0,done=0,fail=false
const gl={
  SYNC_GPU_COMMANDS_COMPLETE:1,WAIT_FAILED:2,TIMEOUT_EXPIRED:3,CONDITION_SATISFIED:4,
  fenceSync(type,flags){
    assert.equal(type,this.SYNC_GPU_COMMANDS_COMPLETE)
    assert.equal(flags,0)
    assert(live.size<2,'Queued a third stale view')
    live.add(++serial)
    return serial
  },
  clientWaitSync(sync,flags,timeout){
    assert(live.has(sync))
    assert.equal(flags,0)
    assert.equal(timeout,0,'Blocking fence wait')
    return fail?this.WAIT_FAILED:sync<=done?this.CONDITION_SATISFIED:this.TIMEOUT_EXPIRED
  },
  deleteSync(sync){assert(live.delete(sync),'Leaked or double-freed a fence')}
}
const queue=frameQueue(gl)
function tick(t){
  if(!queue.available(t))return false
  queue.submitted(t)
  return true
}
assert(tick(0)&&tick(8))
assert(!tick(16)&&!tick(24))
done=1
assert(tick(32)&&!tick(40))
assert.deepEqual([...live],[2,3])
queue.reset()
assert(!live.size&&tick(48)&&tick(56))
fail=true
assert(tick(64)&&tick(72)&&!live.size)
queue.reset()
fail=false
assert(tick(80)&&tick(88)&&!tick(96)&&tick(400)&&!live.size)
for(const unavailable of [{},{...gl,fenceSync:()=>null}]){
  const q=frameQueue(unavailable)
  for(let i=0;i<30;i++){
    assert(q.available(i))
    q.submitted(i)
  }
  q.reset()
}
const budget=balancedResolution()
let scale=1
function run(frames,dt){
  for(let i=0;i<frames;i++)scale=budget.sample(dt,scale)
}
run(80,1/60);run(2,.1);run(88,1/60)
assert.equal(scale,1)
budget.reset()
run(105,1/50)
assert.equal(scale,1)
budget.reset()
run(96,1/46)
assert.equal(scale,.9)
scale=1
budget.reset()
run(70,1/30)
assert.equal(scale,.9)
run(300,1/30)
assert.equal(scale,.72)
budget.reset()
run(320,1/60)
assert.equal(scale,.72)
run(210,1/60)
assert(scale>.72&&scale<1)
run(4500,1/72)
assert.equal(scale,1)

// Include a rotated wall and a camera walking up to an edge. A partially
// visible model, even one just peeking over the roof, must stay in the draw.
for(const a of [0,.93,Math.PI,-2.8]){
  const box={x:12,y:5,z:17,w:12,h:10,d:4,a}
  const c=Math.cos(a),s=Math.sin(a),walls=wallCulling([box])
  walls.prepare({x:12+12*s,y:5,z:17+12*c},{x:-s,z:-c})
  const hidden=(x,y,d,r=1)=>walls.hidden(c*x-s*d,y,-s*x-c*d,r)
  assert(hidden(0,0,20))
  assert(!hidden(0,0,6))
  assert(!hidden(0,0,10.5))
  assert(!hidden(0,9.5,20))
  assert(!hidden(11,0,20))
  assert(!hidden(-11,0,20))
  assert(!hidden(0,0,-20))
}
console.log('Frame queue, recovery, resolution hysteresis and rotated wall bounds passed.')
