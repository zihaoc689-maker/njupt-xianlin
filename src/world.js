import * as T from 'three'
import {instanceDraw} from './instance-draw.js'
import {scenerySectors} from './scenery.js'
import {groupFor} from './surface-batches.js'
import {Batch,M} from './mesh.js'

import {renderRoads,terrain} from './roads.js'
import {plant,vegetation} from './green.js'
import {eastMotion} from './east-motion.js'
import {canteenScreens} from './third-signs.js'
import {winterScreens} from './library-curtain.js'
import {studyDoors} from './teaching-hall.js'
import {foyerMirror} from './teaching-mirror.js'
import {schoolReflection} from './teaching-reflection.js'
import {makeLake} from './lake.js'
import {Weather,textures} from './weather.js'
import {prepareCrest} from './identity.js'
import {prepareExhibit} from './meilan-board.js'
import exhibit from '../assets/meiyuan.webp'
import {layout} from './world-data.js'
import {letterDirectories} from './directory.js'
import {places} from './places.js'
import {students} from './people.js'
import {streetCars} from './street-cars.js'
import {furnish} from './details.js'
import {outskirts} from './outskirts.js'
// Keep lettering and net openings transparent in the shadow pass, including
// instanced baskets, or a flat rectangular shadow shows up on the pavement.
function detailShadow(uniform){
  const depth=new T.MeshDepthMaterial({colorWrite:false,side:T.DoubleSide})
  depth.onBeforeCompile=program=>{
    program.uniforms.uLetters=uniform
    program.vertexShader='attribute float styleId;varying float signStyle;varying vec2 signUV;\n'+
      program.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nsignStyle=styleId;signUV=uv;')
    program.fragmentShader='uniform sampler2D uLetters;varying float signStyle;varying vec2 signUV;\n'+
      program.fragmentShader.replace('#include <alphatest_fragment>',
        `if ((signStyle==8. || signStyle==16. || signStyle==45. || signStyle==105.) && texture2D(uLetters,signUV).a<.36) discard;
         if (signStyle==116. && texture2D(uLetters,signUV).g>.45) discard;
         if (signStyle==11. || signStyle==15. || signStyle==19. || signStyle==129. || signStyle==130. || signStyle==131.) discard;
         if (signStyle==13. && all(greaterThan(abs(fract(signUV-.5)-.5),vec2(.071,.086)))) discard;`)
  }
  return depth
}

export async function makeWorld(renderer,progress){
  const scene=new T.Scene()
  const loading=textures()
  await Promise.all([prepareCrest(),prepareExhibit(exhibit)])
  await progress(.1,'测绘道路与山林')
  const ctx=layout(),{b,site}=ctx
  plant(ctx)
  ctx.points=places(ctx)
  letterDirectories(ctx,ctx.points)
  await progress(.39,'铺设步道与广场')
  const ground=new Batch(b.atlas)
  ground.groupFor=groupFor
  terrain(ground,site)
  renderRoads(ground,site)
  outskirts(ground,ctx)
  await progress(.56,'点亮校园')
  const parts=[]
  const weather=new Weather(scene,await loading)
  const material=weather.material
  const floor=schoolReflection(renderer,ctx,weather)
  const mirror=foyerMirror(renderer,scene,site,floor,weather)
  ground.flush(scene,material,parts,false)
  const start=parts.length,signDepth=detailShadow(weather.u.uLetters)
  b.flush(scene,material,parts,true)
  for(let i=start;i<parts.length;i++)parts[i].mesh.customDepthMaterial=signDepth
  ctx.clear.flush(scene,weather.glazing,parts,false)
  await progress(.71,'种植林木')
  const leaves=vegetation(scene,weather.plants,ctx,parts,weather)
  // Homogeneous leaf batches can skip the material selection entirely.
  for(const {mesh} of parts){
    if(mesh.material!==weather.plants)continue
    const g=mesh.geometry
    if(g.userData.crown==null)g.userData.crown=g.attributes.styleId.array.every(k=>k===M.crown)
    if(g.userData.crown)mesh.material=weather.crown
  }
  const firstModel=parts.length
  furnish(ctx,scene,material,parts)
  for(let i=firstModel;i<parts.length;i++){
    const {mesh}=parts[i]
    if(mesh.geometry.name.startsWith('spring-leaf-')){
      parts[i].flowering=true
      mesh.material=weather.crown
      mesh.customDepthMaterial=leaves.depth
      mesh.renderOrder=4
      continue
    }
    if(mesh.geometry.name.startsWith('lilac-fall-'))parts[i].flowering=true
    if(mesh.geometry.name.startsWith('e-bike:quilt'))parts[i].winter=true
    // Preserve the alpha-cut silhouette of clipped and mature broadleaves.
    if(mesh.castShadow)mesh.customDepthMaterial=/(?:-(trim|broad|ball)$|^grove:broad)/.test(mesh.geometry.name)?leaves.depth:signDepth
  }
  const study=studyDoors(scene,weather,b.atlas,site.passageDoors)
  const screens=winterScreens(scene,material,b.atlas)
  const restaurant=canteenScreens(scene,material,b.atlas)
  const checkpoint=eastMotion(scene,material,signDepth,b.atlas,site.eastGate)
  const traffic=streetCars(scene,material,signDepth,b.atlas,site)
  // Classify once per shared geometry. Solid objects skip fetching UVs
  // and testing the lettering and wire masks in every shadow pass.
  const masks=new Map()
  const masked=new Set([M.sign,M.flag,M.gilded,M.litSign,M.campusName,M.track,M.oldTrack,M.sportTile,M.laneWhite,M.field,M.stripe,M.wire])
  for(const {mesh} of parts)if(mesh.customDepthMaterial===signDepth){
    const g=mesh.geometry
    if(!masks.has(g))masks.set(g,g.attributes.styleId.array.some(k=>masked.has(k)))
    if(!masks.get(g))mesh.customDepthMaterial=undefined
  }
  // Coloured laundry and stadium seats can share that same shader, too.
  // Neutral colours are read from a single static GPU buffer for the rest.
  let capacity=1
  const uncoloured=[]
  // Include the moving wheels and bodies inside each traffic group.
  // They use exactly the same opaque shader as their parked counterparts.
  scene.traverse(obj=>{
    if(!obj.isInstancedMesh||!obj.material.userData.scenery||obj.material.transparent||obj.instanceColor)return
    capacity=Math.max(capacity,obj.instanceMatrix.count)
    uncoloured.push(obj)
  })
  const {arrange,person}=instanceDraw(parts,weather,b.walls)
  const showScenery=scenerySectors(scene,parts)
  const neutral=new T.InstancedBufferAttribute(new Float32Array(capacity*3).fill(1),3)
  for(const obj of uncoloured)obj.instanceColor=neutral
  weather.groupMaterials()
  weather.finish(site,b.atlas,leaves.tex)
  const lake=makeLake(scene,ctx,weather.u)
  const life=students(scene,ctx,person)
  function update(x,y,z,t,dt,aerial=false,camera=null,player=null){
    traffic.draw(t,x,z,player)
    weather.tick(x,y,z,t,dt)
    screens(x,y,z,aerial||!weather.winter)
    restaurant(x,y,z,aerial||!weather.winter)
    study(x,z)
    // The hilltop and raised cameras have a longer atmospheric range. Do not
    // cut the city or its trees off halfway to the visible horizon.
    const reach=aerial?2840:Math.min(1190,537/Math.max(weather.boost,.45))
    const nearby=showScenery(x,z,reach,aerial,weather.winter)
    camera?.updateMatrixWorld()
    const reflecting=camera&&lake.userData.prepare(camera,nearby.parts)
    const view=arrange(camera,aerial,nearby,reflecting)
    leaves.prepare(x,z,aerial,ctx.detail,camera,reach+13,view)
    leaves.blossom(x,z,t,aerial||weather.winter,ctx.detail)
  }
  return {scene,site,ctx,parts,weather,update,floor,mirror,lake,life,traffic,leaves,checkpoint}
}

