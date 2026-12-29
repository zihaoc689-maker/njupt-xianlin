import * as T from 'three'
import {M} from './mesh.js'
import {halls} from './teaching-plan.js'

// A second full campus render would cost far more than a floor reflection.
// Extract only the real first-storey triangles, once. Discard tiny fittings,
// horizontal paving and the upper storeys. Sign UVs retain the original
// emblem and lettering. A sector takes one draw, including repeated doors.
function proxies(ctx,material){
  const bins=new Map()
  function collect(p,c,s,uv,idx,count,pose){
    const [x,y,z,a,sx,sy,sz]=pose||[0,0,0,0,1,1,1]
    const ca=Math.cos(a),sa=Math.sin(a)
    const xx=ca*sx,xz=sa*sz,zx=-sa*sx,zz=ca*sz
    for(let i=0;i<count;i+=3){
      const id=idx[i],u=3*id,mode=s[id]
      if(mode===M.hallFloor||mode===M.schoolCourt||mode===M.schoolDeck||mode===M.grass||mode===M.stripe)continue
      const X=x+p[u]*xx+p[u+2]*xz,Z=z+p[u]*zx+p[u+2]*zz
      if(X> -18||X< -204||Z< -357||Z> -27)continue
      const v=idx[i+1]*3,w=idx[i+2]*3
      const lo=y+sy*Math.min(p[u+1],p[v+1],p[w+1]),hi=y+sy*Math.max(p[u+1],p[v+1],p[w+1])
      if(lo>8.98||hi<.139)continue
      const ax=p[v]-p[u],ay=p[v+1]-p[u+1],az=p[v+2]-p[u+2]
      const bx=p[w]-p[u],by=p[w+1]-p[u+1],bz=p[w+2]-p[u+2]
      if(Math.abs(ax*by-ay*bx)+Math.abs(az*by-ay*bz)+Math.abs(ax*bz-az*bx)<.0035)continue
      const cell=Math.floor(X/23)*100+Math.floor(Z/23)
      let geo=bins.get(cell)
      if(!geo){geo={points:[],tones:[],uv:[]};bins.set(cell,geo)}
      for(let j=i;j<i+3;j++){
        const t=idx[j],k=3*t
        geo.points.push(x+p[k]*xx+p[k+2]*xz,y+sy*p[k+1],z+p[k]*zx+p[k+2]*zz)
        geo.tones.push(c[k],c[k+1],c[k+2],mode)
        geo.uv.push(mode===M.sign?uv[t*2]*65535:0,mode===M.sign?uv[t*2+1]*65535:0)
      }
    }
  }
  for(const b of ctx.b.buffers.values())collect(b.p,b.c,b.s,b.u,b.idx,b.i)
  for(const [name,model] of ctx.catalogue){
    if(!name.startsWith('school:')||name==='school:bamboo'||name==='school:palm')continue
    const g=model.geometry.attributes,index=model.geometry.index
    for(const group of model.groups.values())for(const pose of group)
      collect(g.position.array,g.color.array,g.styleId.array,g.uv.array,index.array,index.count,pose)
  }
  const group=new T.Scene()
  for(const bin of bins.values()){
    const geometry=new T.BufferGeometry()
    geometry.setAttribute('position',new T.Float32BufferAttribute(bin.points,3))
    geometry.setAttribute('tint',new T.Uint8BufferAttribute(bin.tones,4,true))
    geometry.setAttribute('uv',new T.Uint16BufferAttribute(bin.uv,2,true))
    geometry.computeBoundingSphere()
    const mesh=new T.Mesh(geometry,material)
    mesh.matrixAutoUpdate=false
    group.add(mesh)
  }
  return group
}

const vertexShader=`
attribute vec4 tint;
varying vec3 pos;
varying vec3 c;
varying vec2 coord;
flat out int kind;
void main(){
  pos=position;
  coord=uv;
  c=tint.rgb;
  kind=int(255.*tint.a+.5);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`
const fragmentShader=`
uniform sampler2D letters,lighting;
uniform float night,level;
varying vec3 pos;
varying vec3 c;
varying vec2 coord;
flat in int kind;
void main(){
  if(pos.y<level+.037)discard;
  vec3 a=c;
  if(kind==8){
    vec4 ink=texture2D(letters,coord);
    if(ink.a<.32)discard;
    a*=ink.rgb;
  }
  vec2 q=(pos.xz+vec2(212.,382.))/vec2(224.,420.);
  vec3 t=texture2D(lighting,vec2(q.x,.5+q.y*.5)).rgb;
  float wash=mix(.76,.062,night)+(.142+.688*night)*t.r;
  vec3 radiance=wash*a;
  if(kind==138||kind==5||kind==6||kind==77||kind==78)radiance+=a*vec3(.269,.306,.418);
  if(kind==137||kind==9)radiance+=a*.914;
  gl_FragColor=vec4(radiance,1.);
}`

export function schoolReflection(renderer,ctx,weather){
  const u=weather.u,uniforms={level:{value:0},night:u.uNight,letters:u.uLetters,lighting:u.uArcade}
  const material=new T.ShaderMaterial({uniforms,vertexShader,fragmentShader,side:T.DoubleSide})
  const scene=proxies(ctx,material)
  const buffer=new T.WebGLRenderTarget(448,252,{minFilter:T.LinearMipmapLinearFilter,generateMipmaps:true})
  const view=new T.PerspectiveCamera()
  view.matrixAutoUpdate=view.matrixWorldAutoUpdate=false
  scene.background=new T.Color(0x798486)
  u.uHallImage.value=buffer.texture
  const cached=new T.Matrix4()
  let cachedNight=-1
  renderer.domElement.addEventListener('webglcontextrestored',()=>{cachedNight=-1})
  function update(camera,enabled){
    const eye=camera.position
    const weight=u.uHallPlane.value
    weight.y=0
    if(!enabled||eye.x< -205||eye.x>= -22||eye.y>6.5||eye.z> -31||eye.z< -353)return
    const one=eye.z> -92
    // The level western arcade is about half a metre lower than the two
    // halls. Fade out near the ends of its stair runs before changing plane.
    const bridge=Math.min(22.953-(eye.z+184),eye.z+184+14.046,14.62-Math.abs(eye.x+130.514))
    const h=bridge>0?.011:one?halls[1].level:halls[2].level
    if(eye.y<=h+.17||one&&eye.x< -89)return
    camera.updateMatrixWorld()
    // Reflect the eye in the walking plane. Frustum culling uses this same
    // reflected matrix. The normal scene camera is never modified.
    view.projectionMatrix.copy(camera.projectionMatrix)
    view.projectionMatrixInverse.copy(camera.projectionMatrixInverse)
    view.matrixWorld.makeScale(1,-1,1).setPosition(0,2*h,0).multiply(camera.matrixWorld)
    view.matrixWorldInverse.copy(view.matrixWorld).invert()
    u.uHallClip.value.multiplyMatrices(view.projectionMatrix,view.matrixWorldInverse)
    uniforms.level.value=h
    weight.set(h,Math.min(1,Math.abs(bridge)/2.26,(-22-eye.x)/8,(205+eye.x)/6,(6.5-eye.y)/2))
    if(cachedNight===u.uNight.value&&cached.equals(u.uHallClip.value))return
    cached.copy(u.uHallClip.value)
    cachedNight=u.uNight.value
    scene.background.setScalar(.321-.269*u.uNight.value)
    for(const mesh of scene.children){
      const {center,radius}=mesh.geometry.boundingSphere
      mesh.visible=(eye.x-center.x)**2+(eye.z-center.z)**2<(radius+33)**2
    }
    const old=renderer.getRenderTarget()
    renderer.setRenderTarget(buffer)
    renderer.render(scene,view)
    renderer.setRenderTarget(old)
  }
  return {scene,update,material}
}
