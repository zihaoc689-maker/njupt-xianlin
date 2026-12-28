import * as T from 'three'
import {makeWorld} from '../src/world.js'
import {createStudent} from '../src/student.js'
import {X,Z} from '../src/math.js'
const r=new T.WebGLRenderer({antialias:true,alpha:false,preserveDrawingBuffer:true,logarithmicDepthBuffer:true,powerPreference:'high-performance'})
r.setSize(innerWidth,innerHeight);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
document.body.style='margin:0;overflow:hidden';document.body.append(r.domElement)
const begin=performance.now()
const camera=new T.PerspectiveCamera(48,innerWidth/innerHeight,.13,2450)
window.go=makeWorld(r,async (p,s)=>console.log(s,Math.round(performance.now()-begin))).then(world=>{
  console.log('geometry ready',Math.round(performance.now()-begin),world.parts.length)
  window.world=world
  const av=createStudent(world.scene)
  window.shot=(x,y,z,u,h,v,fov=48,mode=0,aerial=false)=>{
    av.root.visible=aerial===2||aerial===3
    av.root.position.set(0,0,69)
    av.tick(aerial===3?.4:2,aerial===3?2.2:0,1)
    world.weather.boost=aerial===1?.2:1
    aerial=aerial===1
    camera.position.set(x,y,z)
    camera.lookAt(u,h,v);camera.fov=fov;camera.updateProjectionMatrix()
    world.weather.mode=mode;world.weather.boost=aerial?.2:1
    world.update(x,y,z,12,5,aerial)
    world.reflect?.(camera)
    r.render(world.scene,camera)
    return {...r.info.render,meshes:r.info.memory.geometries}
  }
  console.log('complete',Math.round(performance.now()-begin))
  window.done=true
}).catch(e=>{console.error(e.stack);window.fail=e.message})
