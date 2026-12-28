import * as T from 'three'

// A small one-channel gobo for the moving shadows under the canopy.
// Intersect the rays from the real lens to the animated triangles with
// the pavement at y=0. The homogeneous divide supplies the perspective.
// No second campus, lights or texture atlas are needed for this pass.
const vertexShader=`
uniform vec2 centre;
uniform vec3 lamp;
void main(){
  vec4 p=vec4(position,1.);
  #ifdef USE_INSTANCING
    p=instanceMatrix*p;
  #endif
  p=modelMatrix*p;
  vec2 h=(p.xz-centre)*lamp.y-(lamp.xz-centre)*p.y;
  gl_Position=vec4(h,0.,(lamp.y-p.y)*3.68);
}`
const fragmentShader='void main(){gl_FragColor=vec4(1.);}'
const reach2=5.286**2

export function shadowProjector(renderer,world,player){
  const {weather,life,site}=world,{u}=weather
  const [x,z]=site.badgeProjector
  const scene=new T.Scene(),camera=new T.Camera()
  const material=new T.ShaderMaterial({side:T.DoubleSide,depthTest:false,depthWrite:false,
    uniforms:{centre:{value:new T.Vector2(x,z)},lamp:{value:new T.Vector3(...site.firstLens)}},
    vertexShader,fragmentShader})
  const copies=new Map()
  // Only matrices are copied. Joints, wheels and spokes share the actual
  // solids that the main scene renders, including the moving pedals.
  function proxy(m){
    let cast=copies.get(m)
    if(!cast){
      cast=m.isInstancedMesh?new T.InstancedMesh(m.geometry,material,m.instanceMatrix.count):
        new T.Mesh(m.geometry,material)
      cast.matrixAutoUpdate=false
      cast.frustumCulled=false
      if(m.isInstancedMesh)cast.instanceMatrix.setUsage(T.DynamicDrawUsage)
      scene.add(cast)
      copies.set(m,cast)
    }
    cast.visible=true
    return cast
  }
  function avatar(m){
    if(!m.isMesh)return
    const cast=proxy(m)
    cast.matrix.copy(m.matrixWorld)
    cast.matrixWorldNeedsUpdate=true
  }
  const near=(a,b)=>(a-x)**2+(b-z)**2<reach2
  const map=new T.WebGLRenderTarget(512,512,{format:T.RedFormat,depthBuffer:false})
  scene.background=new T.Color(0)
  function draw(){
    const target=renderer.getRenderTarget()
    try{
      renderer.setRenderTarget(map)
      renderer.render(scene,camera)
    }finally{renderer.setRenderTarget(target)}
  }
  function project(aerial=false){
    u.uShadowDisc.value=0
    const p=player.pos
    if(weather.mode!==2||aerial||(p.x-x)**2+(p.z-z)**2>88**2)return
    const own=near(p.x,p.z)&&p.y<3&&player.camera.position.y<4.2
    const other=life.nearby.some(a=>near(a.sceneX,a.sceneZ))
    if(!own&&!other)return
    for(const m of copies.values())m.visible=false
    if(own){
      const self=player.avatars[player.style].root
      self.updateMatrixWorld()
      // The full walking model still stands in the beam in first person.
      self.traverse(avatar)
      if(player.riding){
        player.bike.root.updateMatrixWorld()
        player.bike.root.traverseVisible(avatar)
      }
    }
    if(other)for(const m of life.casters){
      let count=0,cast
      const data=m.instanceMatrix.array
      for(let i=0;i<m.count*16;i+=16){
        if(!near(data[i+12],data[i+14])||data[i+13]>3.86)continue
        if(!count)cast=proxy(m)
        cast.instanceMatrix.array.set(data.subarray(i,i+16),count++*16)
      }
      if(count){
        cast.count=count
        cast.instanceMatrix.needsUpdate=true
      }
    }
    draw()
    u.uBeamMask.value=map.texture
    u.uShadowDisc.value=1/7.36
  }
  // The crest beam uses separate programs for classmates (instanced)
  // and the player. Warm both without exposing a placeholder on the road
  // or disturbing an active beam when starting at the first canteen.
  project.preload=()=>{
    if(u.uShadowDisc.value)return
    for(const m of life.casters)proxy(m).count=1
    for(const student of player.avatars)student.root.traverse(avatar)
    player.bike.root.traverse(avatar)
    draw()
    for(const m of copies.values())m.visible=false
  }
  return project
}
