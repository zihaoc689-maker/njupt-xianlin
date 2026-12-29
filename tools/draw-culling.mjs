import assert from 'node:assert/strict'
import {BufferGeometry,Float32BufferAttribute,InstancedMesh,Mesh,PerspectiveCamera,PlaneGeometry,Scene,Vector3,Vector4} from 'three'
import {selectRange,tileRanges} from '../src/tile-ranges.js'
import {mirrorRegion} from '../src/mirror-region.js'
import {Batch} from '../src/mesh.js'
import {frame} from '../src/math.js'
import {topiary} from '../src/topiary.js'
import {sharedCycle} from '../src/shared-cycles.js'
import {furnish} from '../src/details.js'
import {scenerySectors} from '../src/scenery.js'
import {prepareDraws} from '../src/prepare-draws.js'

// Use real parked bikes (both families) and bushes, not an isolated
// triangle. A far camera should swap one geometry per group without
// increasing the number of draws or touching any instance transforms.
{
  const ctx={b:new Batch(null,true)},scene=new Scene(),parts=[]
  const f=frame(4,3)
  for(const k of [0,2,6,9])for(const x of [0,17])sharedCycle(ctx,f.sub(x,k),0,1,k)
  for(const x of [0,17]){
    topiary(ctx,f.sub(x,12),0,3.2,.96,.84)
    topiary(ctx,f.sub(x,13),0,1.47,1.47,1.47,'privet',true)
    topiary(ctx,f.sub(x,14),0,3,3,3,'laurel',true)
  }
  furnish(ctx,scene,null,parts)
  const show=scenerySectors(scene,parts),targets=parts.filter(p=>p.lod)
  assert.equal(targets.length,7)
  for(const {mesh,lod:{coarse,full,range},x,z} of targets){
    assert(coarse.index.count<full.index.count*.56,full.name)
    assert(coarse.boundingSphere.radius<=full.boundingSphere.radius)
    const matrix=mesh.instanceMatrix,src=matrix.array.slice()
    show(21,z,465,false,false)
    assert.equal(mesh.geometry,full)
    // Nearest member at x=21, independent of the order after culling.
    show(21+range+1,z,465,false,false)
    assert.equal(mesh.geometry,full)
    show(21+range+5,z,465,false,false)
    assert.equal(mesh.geometry,coarse)
    show(21+range+.5,z,465,false,false)
    assert.equal(mesh.geometry,coarse)
    show(21+range-4,z,465,false,false)
    assert.equal(mesh.geometry,full)
    show(x,z,465,true,false)
    show(x,z,465,false,false)
    assert.equal(mesh.geometry,full)
    assert.equal(mesh.instanceMatrix,matrix)
    assert.deepEqual(mesh.instanceMatrix.array,src)
    mesh.onBeforeShadow()
    mesh.onAfterShadow()
    assert.equal(full.drawRange.count,Infinity)
  }
  console.log('Seven model groups retained transforms, near silhouettes and hysteresis.')
}

// The camera can see a disjoint pair while only the final, short run
// casts a shadow across the road. Preserve both the gap and original order.
const geo=new BufferGeometry(),index=[],positions=[]
for(let i=0;i<6;i++){
  positions.push(i,0,0,i,1,0,i,0,1)
  for(let j=0;j<(i===5?7:96);j++)index.push(i*3,i*3+1,i*3+2)
}
geo.setIndex(index)
geo.setAttribute('position',new Float32BufferAttribute(positions,3))
const mesh=new Mesh(geo)
mesh.castShadow=true
const part={mesh,ranges:tileRanges(mesh)}
const range=(start,triangles)=>assert.deepEqual(geo.drawRange,{start:start*3,count:triangles*3})
selectRange(part,x=>x===1||x===3,x=>x===5)
range(96,288)
mesh.onBeforeShadow()
range(480,7)
mesh.onAfterShadow()
range(96,288)
selectRange(part,false,x=>x===3)
assert(mesh.visible&&mesh.castShadow)
range(0,0)
mesh.onBeforeShadow()
range(288,96)
mesh.onAfterShadow()
range(0,0)
selectRange(part,()=>false,false)
assert(!mesh.visible&&!mesh.castShadow)
selectRange(part,()=>true,false)
assert(mesh.visible&&!mesh.castShadow)
range(0,487)
mesh.material.transparent=true
assert.equal(tileRanges(mesh),undefined)

// Project points independently. Even when the eye crosses a shore or all
// four original corners are off-screen, each visible sample must be inside
// both the reflected scissor rectangle and its reduced 3D frustum.
const water=new Mesh(new PlaneGeometry(20,10))
water.rotation.x=-Math.PI/2
water.position.set(5,1.25,3)
const target={width:848,height:512,scissor:new Vector4()}
water.getRenderTarget=()=>target
const bounds=mirrorRegion(water,.023,.031)
const camera=new PerspectiveCamera(62,1.5,.15,800),sample=new Vector3(),screen=new Vector3()
let tested=0,cropped=0,hidden=0
for(const [x,y,z] of [[-20,5,22],[5,1.31,3],[0,2,8],[28,11,13],[5,15,3]]){
  camera.position.set(x,y,z)
  for(let i=0;i<20;i++){
    const angle=2*Math.PI*i/20
    camera.lookAt(x+Math.sin(angle),y-(i%3===0?1:.12),z-Math.cos(angle))
    camera.updateMatrixWorld()
    const frustum=bounds(camera)
    if(!frustum)hidden++
    else if(target.scissor.z<target.width||target.scissor.w<target.height)cropped++
    for(let u=-5;u<=15;u+=.25)for(let v=-2;v<=8;v+=.25){
      sample.set(u,water.position.y,v)
      screen.copy(sample).project(camera)
      if(!(Math.max(Math.abs(screen.x),Math.abs(screen.y),Math.abs(screen.z))<.999999))continue
      tested++
      const {x:left,y:bottom,z:w,w:h}=target.scissor
      const px=(1-screen.x)*target.width/2,py=(1+screen.y)*target.height/2
      assert(frustum&&target.scissorTest&&px>=left&&px<=left+w&&py>=bottom&&py<=bottom+h)
      assert(frustum.containsPoint(sample))
      // Follow the incident ray beyond the mirror. A vertical object seen
      // in the reflection along that ray must not be culled either.
      sample.lerp(camera.position,-1.25)
      sample.y=2*water.position.y-sample.y
      assert(frustum.containsPoint(sample))
    }
  }
}
assert(tested>10000&&cropped>10&&hidden>10)
console.log('Independent sun and camera ranges,',tested,'water samples,',cropped,'cropped views and',hidden,'skipped reflections passed.')

// Simulate a slow GPU at the budget boundary. Only the first batch may
// start and the player's geometry, draw settings and target must survive.
const realClock=globalThis.performance
let now=23700,uploads=0,disposed=0
const original={},scene=new Scene(),object=new InstancedMesh(geo,mesh.material,3)
scene.add(object)
geo.computeBoundingSphere()
geo.setDrawRange(12,57)
let current=original
const renderer={
  shadowMap:{autoUpdate:true},
  getRenderTarget:()=>current,setRenderTarget:value=>{current=value},
  render(warm,eye){
    assert.equal(eye,camera)
    assert.equal(warm.children.length,514)
    assert.notEqual(current,original)
    assert(!this.shadowMap.autoUpdate)
    current.addEventListener('dispose',()=>disposed++)
    const proxy=warm.children[2]
    assert.notEqual(proxy,object)
    assert.equal(proxy.geometry,geo)
    assert.equal(proxy.instanceMatrix,object.instanceMatrix)
    assert.equal(proxy.count,1)
    range(0,1)
    uploads++
  }
}
const world={scene,ctx:{detail:1},parts:Array(511).fill({mesh:object}),floor:{scene:{children:[object,object]}},
  leaves:{trees:[],preload(){assert.fail('Preloaded grass past the deadline')}},weather:{}}
try{
  globalThis.performance={now:()=>now}
  const warm=()=>prepareDraws(renderer,camera,world,24000,async()=>{now=24001})
  await warm()
  await warm()
  assert.equal(uploads,1)
  assert.equal(disposed,1)
  assert.equal(current,original)
  assert.equal(object.parent,scene)
  assert.equal(object.count,3)
  assert(renderer.shadowMap.autoUpdate)
  range(4,19)
}finally{globalThis.performance=realClock}
console.log('Preload deadline and render state restoration passed.')
