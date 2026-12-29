import * as T from 'three'
import {clamp,damp,lerp,rng} from './math.js'
import {sceneGroups,surfaceSubset} from './surface-batches.js'
import {emptySun,receiveSun,sunTarget} from './sun-filter.js'
import {M} from './mesh.js'
import surface from './surface.glsl'
import seasonSky from './season-sky.glsl'
const source=seasonSky+surface
import {cityReflectors} from './reflectors.js'
import {dx} from './dingxin.js'
import {arcadeLights,arcadeShade,shadowLamps,shadowWalkers} from './arcade-light.js'
import {lampAtlas} from './lamps.js'
import {signalPhase} from './traffic-flow.js'
import {libraryEntry} from './blocks.js'
import day from '../assets/day.webp'
import dusk from '../assets/dusk.webp'
import asphalt from '../assets/road.webp'
import grass from '../assets/grass.webp'
import bark from '../assets/bark.webp'
import wall from '../assets/wall.webp'

export async function textures() {
  const out={}
  await Promise.all(Object.entries({uDay:day,uDusk:dusk,uRoad:asphalt,uGrass:grass,uBark:bark,uWall:wall}).map(async ([name,url])=>{
    const tex=await new T.TextureLoader().loadAsync(url)
    tex.colorSpace=T.SRGBColorSpace
    tex.wrapS=T.RepeatWrapping
    tex.wrapT=name==='uDay'||name==='uDusk'?T.ClampToEdgeWrapping:T.RepeatWrapping
    tex.anisotropy=name==='uDay'||name==='uDusk'?1:6
    out[name]={value:tex}
  }))
  return out
}
// Mip-filter the smallest petals along the ground plane. Large folded
// petals in wisteria.js cast their own silhouettes at walking distance.
// Store premultiplied linear pigment, so narrow petals keep their colour
// against the darker brick even when they occupy a fraction of a pixel.
function fallenPetals(){
  const canvas=document.createElement('canvas'),size=1024
  canvas.width=canvas.height=size
  const r=rng(29387),c=canvas.getContext('2d')
  const tints=['#957ede','#b3a0e4','#d7d0ff','#e3dafa','#e3dafa','#ede5ff','#aaa0d9']
  const wrap=x=>x<9?[x,x+size]:x>size-9?[x,x-size]:[x]
  for(let i=0;i<3280;i++){
    const x=r(0,size),y=r(0,size),a=r(0,Math.PI*2)
    const sn=Math.sin(a),cs=Math.cos(a),w=r(1.44,3.23),h=w*r(1.13,2.04)
    const tint=tints[i%tints.length]
    for(const u of wrap(x))for(const v of wrap(y)){
      c.setTransform(w*cs,w*sn,-h*sn,h*cs,u,v)
      c.beginPath()
      c.moveTo(.09,1.13)
      c.bezierCurveTo(-1.72,-.36,-.89,-1.48,0,-.711)
      c.bezierCurveTo(.88,-1.48,1.46,-.25,.09,1.13)
      c.fillStyle=tint;c.fill()
      c.beginPath()
      c.moveTo(.09,1.1)
      c.quadraticCurveTo(-.09,.26,.08,-.714)
      c.quadraticCurveTo(.41,-.53,.09,1.1)
      c.fillStyle='#8076dc';c.fill()
    }
  }
  const texture=new T.CanvasTexture(canvas)
  texture.wrapS=texture.wrapT=T.RepeatWrapping
  texture.premultiplyAlpha=true
  texture.anisotropy=8
  return texture
}
function walkLights(site){
  const {data,width,height}=lampAtlas(site)
  const tex=new T.DataTexture(data,width,height,T.RGBAFormat,T.FloatType)
  tex.needsUpdate=true
  return tex
}
function lightMap(site){
  const canvas=document.createElement('canvas')
  canvas.width=2560;canvas.height=4096
  const ctx=canvas.getContext('2d')
  ctx.fillStyle='#ff0000';ctx.fillRect(0,0,canvas.width,canvas.height)
  ctx.scale(2,2);ctx.translate(720,1750)
  function halo(x,z,r,weight,mode='shadow'){
    const g=ctx.createRadialGradient(x,z,0,x,z,r)
    const rgb=mode==='shadow'?'0,0,0':'0,255,0'
    g.addColorStop(0,'rgba('+rgb+','+weight+')')
    g.addColorStop(.48,'rgba('+rgb+','+weight*.45+')')
    g.addColorStop(1,'rgba('+rgb+',0)')
    ctx.fillStyle=g;ctx.fillRect(x-r,z-r,2*r,2*r)
  }
  ctx.shadowColor='#000a';ctx.shadowBlur=8;ctx.fillStyle='black'
  for(const r of site.footprints){
    ctx.save();ctx.translate(r.x,r.z);ctx.rotate(-r.angle)
    ctx.fillRect(-r.w-.28,-r.d-.28,2*r.w+.56,2*r.d+.56);ctx.restore()
  }
  ctx.shadowBlur=0;ctx.shadowColor='transparent'
  // The building above a reading room should not occlude its own floor.
  ctx.fillStyle='#fb0000'
  for(const room of [...site.rooms,...site.hallFloors]){
    ctx.save();ctx.translate(room.x,room.z);ctx.rotate(-room.angle)
    ctx.fillRect(-room.w+.15,-room.d+.15,2*room.w-.3,2*room.d-.3)
    ctx.restore()
  }
  for(const o of site.objects){
    if(o.radius) {
      if(o.kind==='tree'){
        halo(o.x,o.z,Math.max(2.1,o.radius*18),.53)
        halo(o.x,o.z,Math.max(.95,o.radius*5.1),.81)
      }
      else halo(o.x,o.z,o.radius*1.6+1,.75)
    }else if(o.parkedAxle){
      ctx.save();ctx.translate(o.x,o.z);ctx.rotate(-o.angle)
      for(const s of [-1,1])for(const d of [-1,1])
        halo(s*(o.w-.135),d*o.parkedAxle,.581,.964)
      ctx.scale(o.w+.427,o.d+.271)
      halo(0,0,1.308,.936)
      halo(0,0,1.007,.978)
      ctx.restore()
    }else if(o.kind==='prop'||o.kind==='hedge'||o.kind==='column'){
      ctx.save();ctx.translate(o.x,o.z);ctx.rotate(-o.angle);ctx.scale(o.w+.85,o.d+.85)
      halo(0,0,1.18,.86);ctx.restore()
    }
  }
  // Skylight falls off under the continuous canopy even at dusk and when
  // the player has disabled the dynamic sun shadows.
  ctx.save()
  const depth=dx.pitch*dx.bays
  ctx.translate(dx.right-.73,-dx.trellis-depth*.5)
  ctx.scale(4.481,1)
  for(let j=-depth*.5;j<=depth*.5;j+=1.31)halo(0,j,1.32,.498)
  ctx.restore()
  ctx.globalCompositeOperation='lighter'
  for(const light of site.lights){
    halo(light.x,light.z,light.r||10,light.strength??.95,'light')
    if(!light.wing)continue
    // The east arm lights the brick walk and the benches. Keep individual
    // pools under the lamps with a softer reach towards the vine screen.
    ctx.save()
    ctx.translate(light.x+4.627,light.z)
    ctx.scale(1.489,1)
    halo(0,0,7.181,.466,'light')
    ctx.restore()
  }
  ctx.beginPath()
  for(const p of site.playable)ctx.lineTo(...p)
  ctx.closePath()
  ctx.fillStyle='#0000ff'
  ctx.fill()
  const tex=new T.CanvasTexture(canvas)
  return tex
}
// A continuous three-layer skyline for the hills around Xianlin. Sample a
// wrapped radial profile, including finer treetops on the closest ridge.
function skyline(){
  const n=4096,r=rng(99264),values=new Uint8Array(n*4)
  for(let layer=0;layer<3;layer++){
    const h=new Float32Array(n)
    for(const [m,w] of [[8,.32],[17,.226],[43,.216],[81,.109],[173,.06],[341,.029],[987,.017],[2015,.012]]){
      const p=Array.from({length:m},()=>r(-1,1))
      for(let i=0;i<n;i++){
        const x=i*m/n,j=Math.floor(x),t=x-j
        h[i]+=w*lerp(p[j],p[(j+1)%m],t*(.33+.67*t*(3-2*t)))
      }
    }
    for(let i=0;i<n;i++)values[i*4+layer]=Math.round(clamp(.51+.599*h[i])*255)
  }
  const texture=new T.DataTexture(values,n,1)
  texture.magFilter=texture.minFilter=T.LinearFilter
  texture.wrapS=T.RepeatWrapping
  texture.needsUpdate=true
  return texture
}
const skyFragment=seasonSky+`
uniform sampler2D uDay,uDusk,uRidge;
uniform float uEvening,uNight,uTime,uWinter;
uniform vec3 uSun,uHaze;
varying vec3 vDir;
float star(vec2 x){
  vec3 p=fract(x.xyx*vec3(.1031,.1030,.0973));
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
void main(){
  vec3 d=normalize(vDir);
  float u=atan(d.z,d.x)*.15915494, v=asin(clamp(d.y,-1.,1.))*.31831+.5;
  vec3 c=textureLod(uDay,vec2(u+.50+sin(uTime*.005)*.016,v),.5).rgb;
  c=pow(c,vec3(1.05,.84,.82))*vec3(.82,1.05,1.25);
  if(uWinter>.5)c=winterLight(d,uSun,uEvening,c);
  else c=mix(c,textureLod(uDusk,vec2(u+.08,v),.5).rgb*vec3(1.14,.83,.84),uEvening);
  if(uNight>.01) {
    vec2 tile=vec2(u*850.,v*430.);
    float k=star(floor(tile));
    float s=step(.995,k)*(1.-smoothstep(.015,.32,length(fract(tile)-.5)));
    float a=length(d-normalize(vec3(.33,.45,-.8)));
    vec3 dark=mix(vec3(.064,.108,.185),vec3(.004,.011,.045),smoothstep(.0,.57,d.y));
    dark+=vec3(.52,.75,1.)*(.11*exp(-a*12.)+1.-smoothstep(.024,.026,a)+s*smoothstep(.08,.35,d.y));
    c=mix(c,dark,uNight);
  }
  float clear=smoothstep(.061,.25,d.y);
  if(uWinter>.5)clear=mix(clear,smoothstep(.009,.094,d.y),1.-uNight);
  c=mix(uHaze,c,clear);
  if(d.y<.16&&d.y>-.1){
    // Parallax across the campus and from the hilltop, fading into the same
    // air as the foreground fog rather than ending in a sharp horizon line.
    vec2 offset=cameraPosition.xz+vec2(100.,730.);
    float du=dot(offset,vec2(-d.z,d.x))*.15915494;
    float a=texture2D(uRidge,vec2(u+du/6800.,.5)).r;
    float b=texture2D(uRidge,vec2(u+du/4350.,.5)).g;
    float f=texture2D(uRidge,vec2(u+du/2700.,.5)).b;
    float y=max(0.,cameraPosition.y);
    vec3 delta=vec3(-.004,-.008,-.023)+vec3(a*.131,b*.109,f*.086)
             -y/vec3(6800.,4350.,2700.)-d.y;
    vec3 silhouettes=smoothstep(vec3(-.0017),vec3(.0017),delta);
    float mass=dot(silhouettes,vec3(.131,.151,.152));
    vec3 color=mix(vec3(.054,.147,.294),vec3(.251,.129,.16),uEvening);
    color=mix(color,vec3(.015,.023,.049),uNight);
    // Match the bottom edge to the ground plane at the far clip, even
    // when the eye is sixty metres above the foreground.
    float haze=smoothstep(-.001,.058,d.y+y/2290.);
    c=mix(c,color,mass*haze);
  }
  gl_FragColor=vec4(c,1.);
  #include <colorspace_fragment>
}`
const header=`
attribute float styleId;
flat out float vKind;
varying vec2 vUV;
varying vec3 vWorld, vWN;
flat out vec2 vWindowSide;
uniform float uTime,uWinter;
uniform vec3 uPlayer;
uniform vec4 uDoorStrip;
`
const vertexTransform=`
vec4 wPos=vec4(transformed,1.);
#ifdef USE_INSTANCING
 wPos=instanceMatrix*wPos;
#endif
vWorld=(modelMatrix*wPos).xyz;
vWN=inverseTransformDirection(transformedNormal,viewMatrix);
// Use the stored mesh normal for the room key. Even the sign of a
// nominal zero can change after a view-space normal round trip.
// Flat interpolation keeps the same key over both triangles of a pane.
vWindowSide=floor(normal.xz*10.);
#ifdef USE_INSTANCING
 // Every corner of a repeated window sees the same instance origin.
 vec3 anchor=instanceMatrix[3].xyz;
 if(anchor.x< -22.&&anchor.x> -211.&&anchor.z< -23.&&anchor.z> -355.)
   vWindowSide+=vec2(floor((anchor.x+anchor.z)*.281),floor(anchor.y*.25)*5.);
#endif
vKind=styleId;
vUV=uv;
#ifdef MOVING_DOOR
if(styleId==110.) {
  // From either side, the padded strips draw back before the walker or
  // camera reaches them. In spring they stay gathered at the doorposts.
  vec2 axis=uDoorStrip.zw;
  float x=dot(vWorld.xz-uDoorStrip.xy,axis);
  float side=x<0.?-1.:1.;
  float close=1.-smoothstep(1.83,4.39,distance(uPlayer.xz,uDoorStrip.xy));
  float draw=max(1.-uWinter,close);
  vec2 slide=axis*(side*1.536-.83*x)*draw;
  float quiver=sin(uTime*2.03+x*6.1)*.016*(1.-smoothstep(.1,2.95,vWorld.y));
  slide+=vec2(-axis.y,axis.x)*quiver;
  transformed.xz+=slide;
  vWorld.xz+=slide;
}
#endif
#ifdef MOVING_FLAG
if(styleId==16.) {
 transformed.z+=sin(uTime*3.7+position.x*3.+position.y*.9)*.108;
 transformed.y+=sin(uTime*2.4+position.x*2.)*.042;
}
#endif
#ifdef MOVING_LEAVES
if(styleId==28.){
 float close=1.-smoothstep(9.,21.,distance(vWorld.xz,uPlayer.xz));
 transformed.y*=close;
 transformed.x+=.013*sin(uTime*2.6+vWorld.x+vWorld.z*1.7)*uv.y*close;
}
if(styleId==54.||styleId==55.){
 float wave=sin(uTime*1.36+vWorld.x*.76+vWorld.z*.59);
 transformed.x+=.037*smoothstep(.1,1.187,position.y)*wave;
 transformed.z+=.014*smoothstep(.08,1.253,position.y)*wave;
}else if(styleId==63.){
  float gust=sin(uTime*1.52+vWorld.x*.69+vWorld.z*.84);
  transformed.x+=.042*gust*smoothstep(.0,.61,-position.y);
}else if(styleId==53.||(styleId==27.&&uv.x<.333333&&uv.y>.666666&&uv.y<.833333)){
 float gust=.57*sin(uTime*1.27+vWorld.x*.35)+.43*sin(uTime*2.36+vWorld.z*.84+vWorld.y*.43);
 float weight=.159*(1.-smoothstep(.18,5.46,position.y));
 transformed.x+=weight*gust;
 transformed.z+=weight*.618*cos(uTime*1.4+vWorld.y*.46+vWorld.x*.44);
}else if(styleId==18.||styleId==27.){
 float bend=.5+.5*sin(vWorld.x*.5+vWorld.z*.8+uTime*1.9);
 transformed.x+=.035*bend;
 transformed.z+=.024*sin(vWorld.y*2.+uTime*1.75+vWorld.x*.7);
}
#endif
`
function worldMaterial(uniforms,fragment=source,modes){
  const mat=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const has=(...ids)=>!modes||ids.some(k=>modes.has(k))
  mat.defines={}
  if(has(M.stripCurtain))mat.defines.MOVING_DOOR=1
  if(has(M.flag))mat.defines.MOVING_FLAG=1
  if(has(M.blade,M.floret,M.shoot,M.leaflet,M.willow,M.crown,M.foliage))mat.defines.MOVING_LEAVES=1
  if(has(M.foliage,M.crown,M.floret,M.vine,M.leaflet,M.hedge))mat.defines.LEAF_CUTOUT=1
  // Exclude every scenery variant from the student lamp shader. Replacing
  // the shader here would also remove the cutout for every leaf and petal.
  mat.userData.scenery=true
  mat.shadowSide=T.DoubleSide
  mat.onBeforeCompile=s=>{
    Object.assign(s.uniforms,uniforms)
    s.vertexShader=header+s.vertexShader.replace('#include <project_vertex>',vertexTransform+'\n#include <project_vertex>')
    receiveSun(s,uniforms)
    s.fragmentShader=fragment+'\n'+s.fragmentShader
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        if (abs(vKind-27.)<.5) normal*=faceDirection;
        if (abs(vKind-28.)<.5) normal=mat3(viewMatrix)*vec3(0.,1.,0.);`)
      .replace('#include <color_fragment>',`
        #include <color_fragment>
        float occ;vec3 glow;
        surface(diffuseColor,glow,occ);`)
      .replace('#include <opaque_fragment>',`
        outgoingLight=outgoingLight*occ+glow;
        #include <opaque_fragment>`)
  }
  return mat
}

export const clocks=['晴日','落日','夜晚']
// Convert the two seasonal daylight / dusk pairs and shared night colour
// to linear light once. Time transitions only interpolate existing colours.
const tones=(...values)=>values.map(v=>new T.Color(v))
const sunlight=tones(0xfff3d9,0xffe3b8,0xffa057,0xffc581,0x99bcff)
const skyLight=tones(0xe8f5ff,0xe2ebff,0xffe9e5,0xe0e7fb,0x93b8ff)
const groundLight=tones(0xddd3bb,0xddd3bb,0xe1b49d,0xebd5b9,0x768bb7)
const haze=tones(0xc9e2f1,0xdde3eb,0xffcea4,0xf1dac4,0x354a71)
function tint(out,palette,winter,dusk,night){
  out.copy(palette[winter]).lerp(palette[2+winter],dusk).lerp(palette[4],night)
}
export class Weather {
  constructor(scene,loaded){
    this.scene=scene
    const ambient=this.ambient=new T.HemisphereLight(0xf5f9ff,0xd2c3b5,1.94)
    const sun=this.sun=new T.DirectionalLight(0xfff2d5,2.14)
    sun.castShadow=true
    Object.assign(sun.shadow.camera,{left:-76,right:76,top:76,bottom:-76,near:1,far:420})
    sun.shadow.camera.updateProjectionMatrix()
    this.lightRight=new T.Vector3()
    this.lightUp=new T.Vector3()
    scene.add(ambient,sun,sun.target)
    scene.fog=new T.FogExp2(0xcde4f2,.0036)
    const u=this.u={
      ...loaded,uSunDepth:{value:null},uWinter:{value:0},uRidge:{value:skyline()},uNight:{value:0},uEvening:{value:0},uTime:{value:0},uTraffic:{value:0},
      uBike:{value:new T.Vector4(0,0,0,0)},
      uLibraryZ:{value:libraryEntry.z},uPetals:{value:fallenPetals()},uWalkLights:{value:null},uFlare:{value:new T.Vector2(dx.transition,dx.right-dx.shore)},
      uWisteria:{value:new T.Vector4(dx.arc.mid,dx.arc.cy,1/dx.arc.rx,1/dx.arc.ry)},
      uPromenade:{value:new T.Vector4(-dx.flare,-dx.trellis-dx.pitch*dx.bays*.5,dx.pitch*dx.bays*.5,dx.right)},
      uHaze:{value:scene.fog.color},uSun:{value:new T.Vector3()},uPlayer:{value:new T.Vector3()},
      uHallImage:{value:null},uHallPlane:{value:new T.Vector2()},uHallClip:{value:new T.Matrix4()},
      uArcade:{value:null},uArcadeShade:{value:null},uShopBounds:{value:null},uBadgeProjector:{value:new T.Vector4()},uDoorStrip:{value:new T.Vector4()},
      uFootprints:{value:Array.from({length:8},()=>new T.Vector4(0,0,0,0))},
      uCast:{value:Array.from({length:8},()=>new T.Vector4(0,0,0,0))},
      uCrest:{value:new T.Vector4()},uFirstScript:{value:new T.Vector4()},uCloth:{value:[]},uBeamMask:{value:null},uShadowDisc:{value:0},
      uEnclosure:{value:new T.Vector4()},uRoomAxes:{value:new T.Vector4()},
      uReflectionSteps:{value:14},uCity:{value:null},uShade:{value:null},uLetters:{value:null},uLeaf:{value:null},uSurvey:{value:0}
    }
    const dome=new T.Mesh(new T.SphereGeometry(2600,36,20),new T.ShaderMaterial({
      uniforms:u,vertexShader:`varying vec3 vDir;
      void main(){vDir=position;vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position=p.xyww;}`,
      fragmentShader:skyFragment,depthWrite:false,side:T.BackSide
    }))
    dome.frustumCulled=false;dome.renderOrder=1000;scene.add(dome)
    this.material=worldMaterial(u)
    // The leaf pass shares the same light, camera occlusion and gusts.
    // Omitting the glass and architecture paths keeps its GPU program small.
    this.plants=worldMaterial(u)
    this.plants.defines={...this.plants.defines,PLANT_PASS:1}
    this.crown=worldMaterial(u)
    this.crown.defines={...this.crown.defines,PLANT_PASS:1,CROWN_ONLY:1}
    this.glazing=worldMaterial(u,source,new Set([M.clear]))
    this.glazing.defines={...this.glazing.defines,CLEAR_PANES:1}
    Object.assign(this.glazing,{transparent:true,depthWrite:false,opacity:.29,forceSinglePass:true})
    this.mode=0;this.winter=false;this.boost=1
  }
  groupMaterials(){
    this.batches=sceneGroups(this.scene,this.material).map(({modes,meshes},i)=>{
      const material=worldMaterial(this.u,surfaceSubset(source,modes),modes)
      material.defines={...material.defines,CAMPUS_SET:i}
      for(const mesh of meshes)mesh.material=material
      return material
    })
  }
  shadowQuality(level,limit){
    // Keep the same world-space footprint at both settings. Changing the
    // number of texels must not shift the cut-off or drop remote casters.
    const s=this.sun.shadow,side=Math.min(limit,level===2?3072:2048)
    if(s.map&&(level===0||s.mapSize.x!==side)){
      s.map.dispose()
      s.map=null
    }
    if(level===0&&!this.receivers){
      this.receivers=[]
      this.scene.traverse(obj=>{
        if(obj.isMesh&&obj.receiveShadow){
          this.receivers.push(obj)
          obj.receiveShadow=false
        }
      })
    }else if(level!==0&&this.receivers){
      for(const obj of this.receivers)obj.receiveShadow=true
      this.receivers=null
    }
    s.mapSize.set(side,side)
    if(level>0&&!s.map)s.map=sunTarget(side)
    this.u.uSunDepth.value=s.map?.depthTexture??(this.emptySun??=emptySun())
    const scale=2048/side
    s.bias=-.00019*scale;s.normalBias=.036*scale
  }
  finish(site,atlas,leaves) {
    const letters=new T.CanvasTexture(atlas.bitmap)
    letters.colorSpace=T.SRGBColorSpace;letters.anisotropy=4
    this.u.uLetters.value=letters
    const rect=key=>{
      const q=atlas.cache.get(key)
      return new T.Vector4(q[0],q[1],q[2]-q[0],q[5]-q[1])
    }
    this.u.uCrest.value=rect('njupt:crest')
    this.u.uFirstScript.value=rect('first:script')
    this.u.uCloth.value=['banner-1','banner1','stage-drape0','stage-drape1','stage-drape2'].map(rect)
    this.rooms=site.rooms
    this.u.uLeaf.value=leaves
    this.u.uShade.value=lightMap(site)
    this.u.uWalkLights.value=walkLights(site)
    const {tex,bounds}=arcadeLights(site)
    this.lampSources=shadowLamps(site)
    this.u.uArcade.value=tex
    this.u.uArcadeShade.value=arcadeShade(site,bounds,this.lampSources)
    this.u.uShopBounds.value=bounds
    if(site.badgeProjector)this.u.uBadgeProjector.value.set(...site.badgeProjector)
    if(site.firstCurtain)this.u.uDoorStrip.value.set(...site.firstCurtain)
    this.u.uCity.value=cityReflectors(site)
    this.glows=lampGlow(site,this.u)
    this.scene.add(this.glows)
  }
  lightActors(){
    const u=this.u
    const solid=new T.MeshDepthMaterial({colorWrite:false})
    this.scene.traverse(obj=>{
      const m=obj.material
      if(obj.castShadow&&!obj.customDepthMaterial&&obj.isMesh)obj.customDepthMaterial=solid
      if(!m||m.userData?.scenery||!m.isMeshPhongMaterial&&!(m.isMeshLambertMaterial&&(obj.isInstancedMesh||m.map)))return
      // Sample the same field of street and reading lamps that illuminates
      // the paving, so a moving student passes in and out of pools of light.
      m.onBeforeCompile=shader=>{
        receiveSun(shader,u)
        Object.assign(shader.uniforms,{lampField:u.uShade,shopField:u.uArcade,shopBounds:u.uShopBounds,dusk:u.uEvening,night:u.uNight})
        shader.vertexShader='varying vec2 lampCoords;\n'+shader.vertexShader.replace('#include <project_vertex>',`
          #include <project_vertex>
          vec4 groundPos=vec4(transformed,1.);
          #ifdef USE_INSTANCING
          groundPos=instanceMatrix*groundPos;
          #endif
          lampCoords=((modelMatrix*groundPos).xz+vec2(720.,1750.))/vec2(1280.,2048.);
          lampCoords.y=1.-lampCoords.y;`)
        shader.fragmentShader='varying vec2 lampCoords; uniform float dusk,night; uniform sampler2D lampField,shopField; uniform vec4 shopBounds;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',`
          float lamp=texture2D(lampField,lampCoords).g;
          vec2 groundXZ=vec2(lampCoords.x,1.-lampCoords.y)*vec2(1280.,2048.)-vec2(720.,1750.);
          vec2 q=(groundXZ-shopBounds.xy)/shopBounds.zw;
          if(all(lessThan(abs(q-.5),vec2(.5)))){
            q=clamp(q*.5,vec2(.00056,.00015),vec2(.49944,.49985));
            vec3 shopDir=(texture2D(shopField,q+vec2(.5,0.)).rgb*255.-128.)/127.;
            float side=max(0.,dot(normal,mat3(viewMatrix)*shopDir));
            float falloff=.279+.793*side;
            vec3 spill=texture2D(shopField,q).rgb*diffuseColor.rgb;
            outgoingLight+=spill*(.32+.41*dusk+2.12*night)*falloff;
          }
          vec2 hall=(groundXZ+vec2(212.,382.))/vec2(224.,420.);
          if(all(lessThan(abs(hall-.5),vec2(.499)))){
            float inside=texture2D(shopField,vec2(hall.x,.5+.5*hall.y)).r;
            outgoingLight+=diffuseColor.rgb*inside*(.154+.25*dusk+.73*night);
          }
          outgoingLight+=diffuseColor.rgb*(vec3(1.,.73,.43)*lamp*(.12*dusk+.78*night)+.038*night);
          #include <opaque_fragment>`)
      }
    })
  }
  walkerShadows(nearby){
    const u=this.u,player=u.uPlayer.value,bounds=u.uShopBounds.value
    if(this.mode!==2){
      u.uFootprints.value[0].w=0
      return
    }
    if(player.x>bounds.x-16&&player.x<bounds.x+bounds.z+16&&player.z>bounds.y-16&&player.z<bounds.y+bounds.w+16)
      shadowWalkers(this.lampSources,nearby,u.uCast.value,u.uFootprints.value,u.uTime.value)
    else u.uFootprints.value[0].w=0
  }
  tick(x,y,z,time,dt){
    const {u,sun,ambient,scene}=this
    const winter=u.uWinter.value=Number(this.winter)
    const t=u.uEvening.value=damp(u.uEvening.value,this.mode>0?1:0,4,dt)
    const n=u.uNight.value=damp(u.uNight.value,this.mode===2?1:0,4,dt)
    this.glows.visible=t>.03
    u.uTraffic.value=signalPhase(time)
    u.uTime.value=time;u.uPlayer.value.set(x,y,z)
    // Only one public hall can be close enough to need the interior pass.
    // Keep it on through the entire approach, not just after crossing a door.
    const box=u.uEnclosure.value
    box.w=0
    let distance=81*81
    for(const room of this.rooms){
      const d=(x-room.x)**2+(z-room.z)**2
      if(d>distance)continue
      distance=d
      box.set(room.x,room.z,room.bottom??0,room.ceiling??10.2)
      u.uRoomAxes.value.set(room.c,room.s,room.w,room.d)
    }
    const low=winter*(1-t)
    const gold=winter*(t-n)
    const dir=u.uSun.value.set(.74-1.68*t-1.479*low+.053*gold,
      1.02-.73*t+.54*n-.658*low-.167*gold,.59-.95*t+.092*low+.819*gold).normalize()
    // Keep stationary surfaces registered to the same shadow texels. Rounding
    // in world metres caused a shimmer every time the rider advanced a metre.
    const target=sun.target.position.set(x,y,z)
    const side=this.lightRight.set(dir.z,0,-dir.x).normalize()
    const up=this.lightUp.crossVectors(dir,side)
    const {camera,mapSize}=sun.shadow
    const texel=(camera.right-camera.left)/mapSize.x
    const u0=target.dot(side),v0=target.dot(up)
    target.addScaledVector(side,Math.round(u0/texel)*texel-u0)
    target.addScaledVector(up,Math.round(v0/texel)*texel-v0)
    sun.position.copy(sun.target.position).addScaledVector(dir,192)
    tint(sun.color,sunlight,winter,t,n)
    sun.intensity=2.74-.36*t-1.98*n+.971*low+1.091*gold
    tint(ambient.color,skyLight,winter,t,n)
    tint(ambient.groundColor,groundLight,winter,t,n)
    ambient.intensity=1.62-.29*t-.62*n+.17*low+.346*gold
    tint(scene.fog.color,haze,winter,t,n)
    scene.fog.density=(.00276+.00058*t+.00142*n+.00028*low)*this.boost
  }
}

function lampGlow(site,uniforms){
  const centers=[],scales=[]
  for(const {x,y,z,r,wing,lenses} of site.lights){
    if(lenses)for(const point of lenses){
      centers.push(...point)
      scales.push(2.667)
    }
    if(y==null)continue
    centers.push(x,y,z)
    scales.push(wing?-2.48:Math.min(4.8,.32*r))
    if(wing){
      centers.push(wing.x,wing.y-.026,z)
      scales.push(-1.76)
    }
  }
  const colors=new Array(scales.length*4).fill(0),facing=new Array(scales.length*2).fill(0)
  for(const h of site.signHalos||[]){
    centers.push(h.u,h.y,h.v)
    scales.push(h.span)
    colors.push(...h.color,h.strength)
    facing.push(h.nx,h.nz)
  }
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(centers,3))
  geometry.setAttribute('size',new T.Float32BufferAttribute(scales,1))
  geometry.setAttribute('lampTint',new T.Float32BufferAttribute(colors,4))
  geometry.setAttribute('facing',new T.Float32BufferAttribute(facing,2))
  const mat=new T.ShaderMaterial({
    uniforms:{...uniforms,height:{value:720}},
    transparent:true,depthWrite:false,blending:T.AdditiveBlending,
    vertexShader:`
      attribute float size;
      attribute vec4 lampTint;
      attribute vec2 facing;
      varying vec4 tint;
      uniform float height, uEvening, uNight, uSurvey;
      varying float alpha;
      void main(){
        vec4 p=modelViewMatrix*vec4(position,1.);
        float d=-p.z;
        gl_Position=projectionMatrix*p;
        gl_PointSize=clamp(.55*height*projectionMatrix[1][1]*abs(size)/max(d,1.),1.,244.);
        tint=lampTint;
        alpha=(size<0.?1.19*uEvening:(.45*uEvening+.55*uNight))*(1.-smoothstep(92.,224.,d))*(1.-uSurvey);
        if(tint.w>0.){
          vec2 edge=abs(gl_Position.xy)/max(.01,gl_Position.w);
          vec3 eye=normalize(cameraPosition-position);
          alpha*=smoothstep(.015,.398,dot(eye.xz,facing));
          alpha*=smoothstep(.5,2.43,d)*(1.-smoothstep(38.,68.,d));
          alpha*=1.-smoothstep(.86,1.,max(edge.x,edge.y));
          alpha*=.283+.717*uNight;
        }
      }`,
    fragmentShader:`
      varying float alpha;
      varying vec4 tint;
      void main(){
        vec2 v=gl_PointCoord-.5;
        float r=dot(v,v);
        float glow=exp(-r*20.)*.172+exp(-r*98.)*.31+exp(-r*834.)*.55;
        if(tint.w>0.){
          float scatter=exp(-r*21.)*.71+exp(-r*72.)*.215;
          gl_FragColor=vec4(tint.rgb,scatter*alpha*tint.w);
        }else gl_FragColor=vec4(1.,.763,.415,glow*alpha);
      }`
  })
  const mesh=new T.Points(geometry,mat)
  mesh.renderOrder=12
  mesh.onBeforeRender=r=>{mat.uniforms.height.value=r.domElement.height}
  return mesh
}

