import * as T from 'three'

// The wheeled mirror in 2 is small enough to use the actual view through
// its frame. The off-axis frustum puts the near clip just behind the glass.
// It only needs the nearby first-floor geometry and the animated student.
function mirrorFloor(weather){
  const uniforms={lighting:weather.u.uArcade,person:weather.u.uPlayer,night:weather.u.uNight}
  return new T.ShaderMaterial({uniforms,vertexShader:`
    varying vec2 q;
    void main(){
      vec4 p=modelMatrix*vec4(position,1.);
      q=p.xz;
      gl_Position=projectionMatrix*viewMatrix*p;
    }`,fragmentShader:`
    varying vec2 q;
    uniform sampler2D lighting;
    uniform vec3 person;
    uniform float night;
    void main(){
      vec2 uv=(q+vec2(212.,382.))/vec2(224.,420.);
      vec4 illumination=texture2D(lighting,vec2(uv.x,.5+.5*uv.y));
      vec2 grid=(q+vec2(47.419,151.56))/vec2(.761,.905);
      vec2 seam=abs(fract(grid-.5)-.5)/max(fwidth(grid),vec2(.0001));
      float edge=1.-smoothstep(.08,.66,min(seam.x,seam.y));
      vec2 delta=q-person.xz;
      float shadow=dot(delta,delta);
      float weight=(1.-.124*edge)*(1.-.56*illumination.a);
      weight*=1.-.264*exp(-shadow*1.141)-.58*exp(-shadow*16.);
      vec3 tint=vec3(.88,.879,.874)*(.23-.13*night+illumination.r*.519);
      gl_FragColor=vec4(tint*weight,1.);
    }`})
}

export function foyerMirror(renderer,scene,site,floor,weather){
  const buffer=new T.WebGLRenderTarget(448,356,{minFilter:T.LinearFilter})
  buffer.texture.repeat.x=-1
  buffer.texture.offset.x=1
  // The reflections cannot be seen from one another. Reuse one
  // target. In 4 the entire band of panes shares the same reflected eye.
  const hall=reflector(renderer,scene,site.foyerMirror,buffer,floor,weather,false)
  const west=reflector(renderer,scene,site.qiushiWindow,buffer,floor,weather,true)
  const stair=reflector(renderer,scene,site.fourthWindow,buffer,floor,weather,true,true)
  const landings=site.landingGlass.map(q=>reflector(renderer,scene,q,buffer,floor,weather,true,true))
  return (camera,player,enabled)=>{
    for(const draw of landings)draw(camera,player,enabled)
    stair(camera,player,enabled)
    hall(camera,player,enabled)
    west(camera,player,enabled)
  }
}
function reflector(renderer,scene,{frame,gap,height,width,h},buffer,floor,weather,window,stair=false){
  const barred=stair&&h.id!==4
  const pane=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({
    map:buffer.texture,color:stair?0xacb7c6:window?0x6a737c:0xdfe8e5,fog:false,
    transparent:stair,depthWrite:!stair
  }))
  pane.position.set(frame.x,gap,frame.z)
  pane.rotation.y=frame.a
  pane.visible=false
  pane.name=barred?'landing-window-'+h.id:stair?'fourth-landing-glass':window?'qiushi-north-window':'teaching-foyer-mirror'
  scene.add(pane)
  const view=new T.PerspectiveCamera(),reflection=new T.Scene()
  const sky=new T.AmbientLight(0xf9f6ff,1.86),ceiling=new T.DirectionalLight(0xfefcf3,1.61)
  ceiling.position.set(1,4,3)
  const tile=new T.Mesh(new T.PlaneGeometry(stair?8.03:42,barred?36.782:stair?25.01:window?3.686:26.586),mirrorFloor(weather))
  tile.position.set(stair?-138.56:window?-60.246:-50.991,h.level+.001,barred?h.z+(h.id===2?1:-1):window&&!stair?h.z-11.485:h.z)
  tile.rotation.x=-Math.PI/2
  reflection.background=new T.Color(0x7c8897)
  reflection.add(sky,ceiling,tile)
  for(const mesh of floor.scene.children){
    const {center,radius}=mesh.geometry.boundingSphere
    if(Math.hypot(center.x-frame.x,center.z-frame.z)>radius+31)continue
    const proxy=new T.Mesh(mesh.geometry,mesh.material)
    proxy.matrixAutoUpdate=false
    reflection.add(proxy)
  }
  const vp=new T.Matrix4(),frustum=new T.Frustum(),bounds=new T.Sphere(pane.position,Math.hypot(width,height)/2)
  return (camera,player,enabled)=>{
    const eye=camera.position
    pane.visible=false
    if(!enabled||eye.distanceToSquared(pane.position)>27*27)return
    const [u,v]=frame.local(eye.x,eye.z)
    if(v<.086||window&&(weather.u.uNight.value<.14||eye.y>3.98))return
    if(barred){
      // The opposite corridor is visible at night through the horizontal
      // rails. Fade the reflection before reaching the far side of the lobby.
      const near=1-T.MathUtils.smoothstep(v,8.513,10.724)
      const across=1-T.MathUtils.smoothstep(Math.abs(u),2.407,3.802)
      if(near*across<.005)return
      pane.material.opacity=(h.id===2?.643:.441)*near*across*weather.u.uNight.value
    }else if(stair){
      const near=1-T.MathUtils.smoothstep(v,2.63,4.883)
      const across=1-T.MathUtils.smoothstep(Math.abs(u),2.894,5.414)
      if(near*across<.005)return
      // Preserve the real view out to the purple curtains and the
      // person in front of the glass, including from first-person view.
      // The last pane looks directly into the illuminated classroom.
      // Its transmitted light is stronger than the reflection here.
      const reflected=.206+.229*T.MathUtils.smoothstep(u,-2.215,-.526)
      pane.material.opacity=reflected*near*across*weather.u.uNight.value
    }else if(window){
      if(Math.abs(u)>2.897)return
      pane.material.color.setScalar(.112+.079*weather.u.uNight.value)
    }
    camera.updateMatrixWorld()
    frustum.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse))
    if(!frustum.intersectsSphere(bounds))return
    const [x,z]=frame(u,-v),lo=gap-eye.y
    view.position.set(x,eye.y,z)
    view.rotation.y=frame.a+Math.PI
    view.near=v+.054
    view.far=v+38
    const k=view.near/v
    view.projectionMatrix.makePerspective((u-width/2)*k,(u+width/2)*k,
      (lo+height/2)*k,(lo-height/2)*k,view.near,view.far)
    view.projectionMatrixInverse.copy(view.projectionMatrix).invert()
    const avatar=player.avatars[player.style].root,visible=avatar.visible
    const target=renderer.getRenderTarget(),level=floor.material.uniforms.level
    const previous=level.value,shadows=renderer.shadowMap
    const auto=shadows.autoUpdate,dirty=shadows.needsUpdate
    sky.intensity=stair?.459:2.248-.573*weather.u.uNight.value
    if(stair)ceiling.intensity=.518
    try{
      shadows.autoUpdate=shadows.needsUpdate=false
      // Keep the avatar's parent, pose and visibility in the main scene.
      reflection.children.push(avatar)
      avatar.visible=true
      level.value=h.level-.098
      renderer.setRenderTarget(buffer)
      renderer.render(reflection,view)
      pane.visible=true
    }finally{
      reflection.children.pop()
      avatar.visible=visible
      level.value=previous
      renderer.setRenderTarget(target)
      shadows.autoUpdate=auto;shadows.needsUpdate=dirty
    }
  }
}
