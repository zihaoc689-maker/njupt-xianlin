import * as T from 'three'

// Depth-aware contact shading. All actors, branches and individual rails
// participate using the same depth buffer as the main view. No second render
// of the campus is needed. The low preset skips the depth and glare passes.
const vertexShader=`
varying vec2 coord;
void main(){
  coord=position.xy*.5+.5;
  gl_Position=vec4(position.xy,0.,1.);
}`
const depthRead=`
varying vec2 coord;
uniform sampler2D depth;
uniform vec2 clip,px,tanFov;
float distanceAt(vec2 p){
  float d=texture2D(depth,p).r;
  return clip.x*clip.y/(clip.y-d*(clip.y-clip.x));
}
vec3 eyePoint(vec2 p){
  return vec3((p*2.-1.)*tanFov,-1.)*distanceAt(p);
}`
const obscurance=depthRead+`
uniform int count;
vec3 slope(vec3 p,vec2 dx){
  vec3 a=eyePoint(coord+dx)-p;
  vec3 b=p-eyePoint(coord-dx);
  return abs(a.z)<abs(b.z)?a:b;
}
void main(){
  vec3 p=eyePoint(coord);
  float z=-p.z;
  if(z>=123.){gl_FragColor=vec4(0.,1.,0.,1.);return;}
  vec3 n=normalize(cross(slope(p,vec2(px.x,0.)),slope(p,vec2(0.,px.y))));
  float rot=6.28318*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  vec2 u=vec2(cos(rot),sin(rot));
  float width=clamp(.56+.014*z,.65,2.12);
  float radius=clamp(width/(2.*z*tanFov.y*px.y),3.01,61.);
  float sum=0.;
  for(int i=0;i<20;i++){
    if(i>=count)break;
    float t=(float(i)+.51)/float(count);
    vec2 off=px*floor(u*(1.57+t*t*radius)+.5);
    vec3 v=eyePoint(coord+off)-p;
    float r2=dot(v,v);
    float falloff=max(0.,1.-r2/(width*width));
    float occ=dot(n,v)*inversesqrt(r2+.00003);
    sum+=max(0.,occ-.088)*falloff*falloff;
    u=mat2(-.737369,.67549,-.67549,-.737369)*u;
  }
  float amount=clamp(1.94*sum/float(count),0.,.608)*(1.-smoothstep(67.,122.,z));
  float tag=z*1.988;
  gl_FragColor=vec4(amount,floor(tag)/255.,fract(tag),1.);
}`
// Sample the projected solar disc in the full-size depth attachment.
// Calculate this once per screen triangle vertex, not for each pixel.
// An intervening building, a branch or the brim of a canopy masks it.
const exposure=vertexShader.replace('void main(){',`
uniform sampler2D depth;
uniform vec3 solar;
uniform vec2 tanFov;
varying float visibleSun;
void main(){
  visibleSun=0.;
  if(solar.z>0.){
    vec2 d=vec2(1.,0.);
    float visible=0.;
    for(int i=0;i<69;i++){
      float q=(float(i)+.2)/69.;
      vec2 point=solar.xy+.00641*sqrt(q)*d/tanFov;
      visible+=smoothstep(.99991,.99999,textureLod(depth,point,0.).r);
      d=mat2(-.737369,.67549,-.67549,-.737369)*d;
    }
    visibleSun=solar.z*visible/69.;
  }
`)
// The small halos around night lights come from the visible image.
// An occluded sign contributes nothing. Four bilinear taps filter a 4 x 4
// source footprint before reducing, so small lettering stays steady.
const bright=`
varying vec2 coord;
uniform sampler2D picture;
uniform vec2 px;
vec3 luminanceAt(vec2 uv){
  vec3 c=texture2D(picture,uv).rgb;
  float peak=max(c.r,max(c.g,c.b));
  float light=dot(c,vec3(.235,.66,.105));
  return c*smoothstep(.343,.782,.626*peak+.374*light);
}
void main(){
  vec2 r=vec2(px.x,-px.y);
  vec3 sum=luminanceAt(coord+px)+luminanceAt(coord-px)+luminanceAt(coord+r)+luminanceAt(coord-r);
  gl_FragColor=vec4(sum*.25,1.);
}`
const scatter=`
varying vec2 coord;
uniform sampler2D emission;
uniform vec2 axis;
void main(){
  vec3 result=.227027*texture2D(emission,coord).rgb;
  vec2 a=axis*1.384615,b=axis*3.230769;
  result+=.316216*(texture2D(emission,coord+a).rgb+texture2D(emission,coord-a).rgb);
  result+=.070270*(texture2D(emission,coord+b).rgb+texture2D(emission,coord-b).rgb);
  gl_FragColor=vec4(result,1.);
}`
const composite=depthRead+`
uniform sampler2D picture,shade,halo;
uniform vec2 stepSize;
uniform float night,late;
uniform vec3 solar;
varying float visibleSun;
void main(){
  float z=distanceAt(coord);
  vec3 col=texture2D(picture,coord).rgb;
  if(z<123.){
    float occ=0.,weight=0.;
    vec2 uv=(floor(coord/stepSize)+.5)*stepSize;
    for(int j=-1;j<=1;j++){
      for(int i=-1;i<=1;i++){
        vec2 shift=vec2(float(i),float(j));
        vec3 sampleData=texture2D(shade,uv+stepSize*shift).rgb;
        float gap=abs(z-(sampleData.g*255.+sampleData.b)/1.988);
        vec2 delta=(uv-coord)/stepSize+shift;
        float w=max(.02,1.-.364*dot(delta,delta))/(1.+gap*gap*108./(.07+z*z*.003));
        occ+=w*sampleData.r;
        weight+=w;
      }
    }
    col*=1.-clamp(occ/max(.002,weight),0.,.61)*vec3(.98,.943,.885)*(1.-.29*night);
    vec3 b=texture2D(picture,coord+vec2(px.x,0.)).rgb+texture2D(picture,coord-vec2(px.x,0.)).rgb;
    b+=texture2D(picture,coord+vec2(0.,px.y)).rgb+texture2D(picture,coord-vec2(0.,px.y)).rgb;
    col+=clamp(col-b*.25,-col*.41,vec3(.105))*.147;
  }
  if(night>.001){
    vec3 glow=texture2D(halo,coord).rgb;
    float value=dot(col,vec3(.235,.66,.105));
    vec3 toned=col*vec3(1.009,1.,.991)*(.667+.371*smoothstep(.012,.394,value));
    // Soft shoulder on pale letters. Do not blow out the projected crest.
    toned+=glow*(.207-.114*smoothstep(.437,.792,value))*max(vec3(0.),1.-toned);
    col=mix(col,toned,night);
  }
  if(visibleSun>.004){
    vec2 dir=(coord-solar.xy)*2.*tanFov;
    float r=length(dir);
    vec3 warmth=mix(vec3(1.,.859,.672),vec3(1.,.712,.283),late);
    float air=exp(-6.8*r)*(.068+.291*late)+(.683+.61*late)*exp(-36.*r);
    float shine=exp(-73.*r)+.061*exp(-r*1.83);
    col+=visibleSun*(warmth*air+vec3(.92,.887,.746)*shine);
  }
  gl_FragColor=vec4(max(vec3(0.),col),1.);
  #include <colorspace_fragment>
}`
export function sceneOutput(renderer,scene,camera,weather,enabled=true){
  const samples=Math.min(renderer.capabilities.maxSamples,4)
  const canUse=enabled&&samples>=2
  // Some drivers round 2x up to 4x. In that case one target is enough.
  const gl=renderer.getContext()
  const supportsTwo=fmt=>gl.getInternalformatParameter(gl.RENDERBUFFER,fmt,gl.SAMPLES)?.includes(2)
  const adaptive=canUse&&samples>2&&supportsTwo(gl.SRGB8_ALPHA8)&&supportsTwo(gl.DEPTH_COMPONENT24)
  let still=null,motion=null,ao=null,light=null,spread=null
  function resize(target,w,h,samples){
    if(!target)target=new T.WebGLRenderTarget(w,h,{samples,colorSpace:T.SRGBColorSpace,
      depthTexture:new T.DepthTexture(w,h,T.UnsignedIntType)})
    else if(target.width===w&&target.height===h)return target
    else target.setSize(w,h)
    renderer.initRenderTarget(target)
    return target
  }
  const uniforms={
    halo:{value:null},emission:{value:null},axis:{value:new T.Vector2()},
    depth:{value:null},picture:{value:null},shade:{value:null},night:weather.u.uNight,
    px:{value:new T.Vector2()},clip:{value:new T.Vector2()},tanFov:{value:new T.Vector2()},
    stepSize:{value:new T.Vector2()},count:{value:12},late:weather.u.uEvening,solar:{value:new T.Vector3()}
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3))
  const plane=new T.Mesh(geo)
  plane.frustumCulled=false
  const view=new T.OrthographicCamera()
  const material=fragmentShader=>new T.ShaderMaterial({uniforms,vertexShader:fragmentShader===composite?exposure:vertexShader,fragmentShader,depthTest:false,depthWrite:false})
  const gather=material(obscurance),blend=material(composite),extract=material(bright),blur=material(scatter)
  // Keep the scene output in the same colour space when switching
  // quality or ascending above the AO range. Rendering the campus to
  // the canvas directly here would compile a second sRGB program for
  // every material on the first user click.
  const copy=material(`
    varying vec2 coord;
    uniform sampler2D picture;
    void main(){
      gl_FragColor=texture2D(picture,coord);
      #include <colorspace_fragment>
    }`)
  const buffer=new T.Vector2()
  function draw(target,pass){
    renderer.setRenderTarget(target)
    plane.material=pass
    renderer.render(plane,view)
  }
  function afterglow(w,h){
    const x=Math.ceil(w/4),y=Math.ceil(h/4)
    if(!light){
      light=new T.WebGLRenderTarget(x,y,{depthBuffer:false})
      spread=new T.WebGLRenderTarget(x,y,{depthBuffer:false})
      uniforms.halo.value=light.texture
    }else{
      light.setSize(x,y);spread.setSize(x,y)
    }
    draw(light,extract)
    const step=Math.max(.84,Math.min(1.65,h/844))
    uniforms.axis.value.set(step/x,0)
    uniforms.emission.value=light.texture
    draw(spread,blur)
    uniforms.axis.value.set(0,step/y)
    uniforms.emission.value=spread.texture
    draw(light,blur)
  }
  renderer.info.autoReset=false
  return (quality,orbit,pass='still')=>{
    renderer.info.reset()
    const prepare=pass==='compile'
    if(!canUse){
      if(prepare)return renderer.compileAsync(scene,camera)
      renderer.render(scene,camera)
      return
    }
    const direct=quality===0||orbit>251
    const {x:w,y:h}=renderer.getDrawingBufferSize(buffer)
    const half=quality===2?.7:.51
    const sw=Math.ceil(w*half),sh=Math.ceil(h*half)
    if(quality===0&&ao){
      ao.dispose();light?.dispose();spread?.dispose()
      ao=light=spread=null
      for(const key of ['halo','emission','shade'])uniforms[key].value=null
    }
    // Allocate on preset/size changes, never on the first mouse movement.
    if(quality===2&&motion){motion.dispose();motion=null}
    if(quality===0&&adaptive&&still){still.dispose();still=null}
    if(quality>0||!adaptive)still=resize(still,w,h,samples)
    if(quality<2&&adaptive)motion=resize(motion,w,h,2)
    const input=motion&&(quality===0||pass==='motion')?motion:still
    uniforms.depth.value=input.depthTexture
    uniforms.picture.value=input.texture
    if(!direct){
      if(!ao){
        ao=new T.WebGLRenderTarget(sw,sh,{minFilter:T.NearestFilter,magFilter:T.NearestFilter,depthBuffer:false})
        uniforms.shade.value=ao.texture
      }else ao.setSize(sw,sh)
    }
    uniforms.px.value.set(1/w,1/h)
    uniforms.stepSize.value.set(1/sw,1/sh)
    uniforms.clip.value.set(camera.near,camera.far)
    const P=camera.projectionMatrix.elements
    uniforms.tanFov.value.set(1/P[0],1/P[5])
    uniforms.count.value=quality===2?20:13
    renderer.setRenderTarget(input)
    if(prepare){
      // Queue the exact variants used by the first colour pass before
      // any draw can stall on a synchronous program status query.
      const ready=renderer.compileAsync(scene,camera)
      renderer.setRenderTarget(null)
      return ready
    }
    renderer.render(scene,camera)
    if(direct){
      draw(null,copy)
      return
    }
    const solar=uniforms.solar.value
    solar.set(0,0,0)
    if(weather.winter&&weather.u.uNight.value<.999){
      solar.copy(weather.u.uSun.value).transformDirection(camera.matrixWorldInverse)
      if(solar.z<-.06){
        const dx=-.5*P[0]*solar.x/solar.z,dz=-.5*P[5]*solar.y/solar.z
        const border=Math.max(Math.abs(dx),Math.abs(dz))
        const fade=Math.max(0,Math.min(1,(.498-border)*37))
        solar.set(.5+dx,.5+dz,fade*(1-weather.u.uNight.value))
      }else solar.z=0
    }
    draw(ao,gather)
    if(pass==='preload'||uniforms.night.value>.001)afterglow(w,h)
    draw(null,blend)
  }
}
