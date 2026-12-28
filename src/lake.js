import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
import {basin,waterY} from './basins.js'
import {mirrorRegion} from './mirror-region.js'
import {TAU,rng} from './math.js'

const waterShader={
  name:'Ripples',
  uniforms:{...Reflector.ReflectorShader.uniforms},
  vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUV;
    varying vec3 vW;
    #include <common>
    #include <logdepthbuf_pars_vertex>
    void main() {
      vUV=textureMatrix*vec4(position,1.);
      vW=(modelMatrix*vec4(position,1.)).xyz;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      #include <logdepthbuf_vertex>
    }`,
  fragmentShader:`
    uniform sampler2D tDiffuse,uRipples;
    uniform float uTime,uNight,uEvening,uReflection;
    uniform vec3 uSun,uHaze;
    varying vec4 vUV;
    varying vec3 vW;
    #include <common>
    #include <logdepthbuf_pars_fragment>
    float ripple(vec2 p){
      return texture2D(uRipples,p).r*6.-.4;
    }
    void main(){
      #include <logdepthbuf_fragment>
      vec3 sp=cameraPosition-vW;
      vec3 viewDir=normalize(sp);
      vec2 p=vW.xz;
      float t=uTime;
      float g=ripple(p*vec2(.076,.16)+vec2(t*.013,t*.025));
      float q=ripple(p.yx*vec2(.23,.08)+vec2(t*.032,-t*.03));
      float wobble=sin(dot(p,vec2(1.7,.22))+t*1.4+sin(p.y*.9+t));
      float swirl=cos(dot(p,vec2(.31,3.))+t*1.27);
      vec2 fromSpray=p-vec2(112.,-98.56);
      float radius=length(fromSpray);
      float ripples=sin(radius*12.-t*5.73+q*2.)+sin(radius*7.46-t*4.1+.616*g);
      float impact=exp(-.41*abs(radius-4.57));
      vec2 wave=vec2(g+.13*wobble,q+.18*swirl)+fromSpray/max(.2,radius)*ripples*.24*impact;
      vec3 normalW=normalize(vec3(wave.x*.19,1.,wave.y*.25));
      vec3 ref=reflect(-viewDir,normalW);
      vec2 uv=vUV.xy/vUV.w;
      vec2 breeze=vec2(sin(dot(p,vec2(1.13,4.29))+t*.91+g),sin(dot(p,vec2(1.08,6.14))-t*.73+q));
      float calm=mix(.94,.55,uEvening+.0);
      uv+=(wave*vec2(.0083,.0158)+breeze*vec2(.0013,.0027))*calm;
      vec3 env=texture2D(tDiffuse,clamp(uv,.001,.999)).rgb;
      env=mix(uHaze*.66,env,uReflection);
      float f=pow(1.-max(0.,dot(viewDir,normalW)),3.);
      vec3 deep=mix(vec3(.019,.116,.127),vec3(.031,.094,.137),uEvening);
      deep=mix(deep,vec3(.005,.038,.067),uNight);
      vec3 c=mix(deep*(.88+.31*g),env*vec3(.76,.91,.98),.28+f*.58);
      c+=vec3(.158,.243,.284)*impact*smoothstep(.74,1.71,ripples)*(.931-.682*uNight);
      float sun=max(dot(uSun,ref),0.);
      c+=vec3(1.,.86,.60)*(pow(sun,64.)*.18+pow(sun,350.)*1.18);
      c+=vec3(.25,.35,.35)*max(0.,g+q-.41);
      c+=vec3(.13,.13,.12)*(1.-uNight)*pow(max(dot(uSun,normalize(ref+vec3(.0,.004,0.))),0.),681.)*max(0.,q*3.);
      c=mix(c,uHaze,smoothstep(72.,324.,length(sp))*.85);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`
}
export function waterSurface() {
  const shape=new T.Shape(basin.map(([x,z])=>new T.Vector2(x,-z)))
  return new T.ShapeGeometry(shape)
}
// Both stretches of still water by the inscribed wall are coplanar.
// A single shallow-water pass keeps the gold lettering and tent legs in
// register as the visitor walks across the apron. Never reflect a mirror.
function gatePool(scene,gate,u){
  const shapes=gate.pools.map(({f,w,d})=>new T.Shape([[-1,1],[1,1],[1,-1],[-1,-1]].map(([s,t])=>{
    const [x,z]=f(s*w*.5,t*d*.5)
    return new T.Vector2(x,-z)
  })))
  const pool=new Reflector(new T.ShapeGeometry(shapes),{textureWidth:800,textureHeight:448,multisample:0,
    shader:{...waterShader,name:'Gate basin',fragmentShader:`
      uniform sampler2D tDiffuse,uRipples;
      uniform float uTime,uNight,uReflection;
      uniform vec3 uSun;
      varying vec4 vUV;
      varying vec3 vW;
      #include <common>
      #include <logdepthbuf_pars_fragment>
      void main(){
        #include <logdepthbuf_fragment>
        vec3 viewDir=normalize(cameraPosition-vW);
        vec2 p=vW.xz;
        float a=texture2D(uRipples,p*vec2(.31,.61)+vec2(.024,-.013)*uTime).r;
        float b=texture2D(uRipples,p.yx*vec2(.39,.21)+vec2(.015,.021)*uTime).r;
        vec2 r=vec2(a,b)-.079;
        r+=.019*sin(vec2(dot(p,vec2(1.5,12.1)),dot(p,vec2(2.4,6.8)))+uTime*.79);
        vec3 N=normalize(vec3(r.x*.083,1.,r.y*.112));
        vec2 uv=clamp(vUV.xy/vUV.w+r*vec2(.014,.023),.001,.999);
        vec3 sky=vec3(.176,.192,.216)*(1.-.904*uNight);
        vec3 env=mix(sky,texture2D(tDiffuse,uv).rgb,uReflection);
        vec3 bed=vec3(.028,.049,.046)*(.569+a*5.429)*(1.-uNight*.826);
        float spec=pow(1.-clamp(dot(viewDir,N),0.,1.),3.);
        vec3 c=mix(bed,env*vec3(.84,.901,.926),.119+.662*spec);
        c+=vec3(.85,.69,.428)*pow(max(dot(uSun,reflect(-viewDir,N)),0.),295.);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`}})
  pool.name='South Gate • reflection pool'
  pool.rotation.x=-Math.PI/2
  pool.position.y=gate.pools[0].y
  Object.assign(pool.material.uniforms,{uTime:u.uTime,uNight:u.uNight,uSun:u.uSun,uRipples:u.uRoad,uReflection:{value:0}})
  scene.add(pool)
  return pool
}

// Both mirrors use the main camera's visible batches, including the ones
// that extend outside the main view but show up below the waterline.
function reflection(mirror,other,padX,padY){
  const draw=mirror.onBeforeRender.bind(mirror),region=mirrorRegion(mirror,padX,padY)
  const hidden=[]
  let clip,parts
  mirror.onBeforeRender=(renderer,scene,camera)=>{
    if(!clip)return
    const old=other.visible
    other.visible=false
    try{
      for(const p of parts){
        const m=p.mesh
        if(!m.visible)continue
        const {center,radius}=p.sphere
        let skip=m.count===0||m.geometry.drawRange.count===0
        if(!skip)for(const plane of clip.planes){
          if(plane.distanceToPoint(center)<-radius-1){skip=true;break}
        }
        if(skip){hidden.push(m);m.visible=false}
      }
      draw(renderer,scene,camera)
    }finally{
      for(const m of hidden)m.visible=true
      hidden.length=0
      other.visible=old
    }
  }
  return (camera,nearby,weight)=>{
    parts=nearby
    clip=weight>0&&camera.position.y>mirror.position.y?region(camera):null
    mirror.material.uniforms.uReflection.value=clip?weight:0
    return clip
  }
}

export function makeLake(scene,ctx,u) {
  const water=new Reflector(waterSurface(),{textureWidth:848,textureHeight:512,multisample:0,clipBias:0,shader:waterShader})
  Object.assign(water.material.uniforms,{uTime:u.uTime,uNight:u.uNight,uSun:u.uSun,uHaze:u.uHaze,uEvening:u.uEvening,uRipples:u.uRoad,uReflection:{value:1}})
  water.rotation.x=-Math.PI/2;water.position.y=waterY
  scene.add(water)
  const pool=gatePool(scene,ctx.site.southGate,u)
  const lakeView=reflection(water,pool,.067,.12),gateView=reflection(pool,water,.023,.031)
  const mirrors=[]
  water.userData.prepare=(camera,nearby)=>{
    const {x,y,z}=camera.position
    const enabled=water.userData.reflect!==false
    const real=enabled&&(x-104)**2+(z+53)**2<157**2&&y<92
    const dist=Math.hypot(x,y,z-ctx.site.southGate.z)
    const weight=enabled&&y>=.14?Math.max(0,Math.min(1,(35-dist)/6)):0
    const a=lakeView(camera,nearby,real?1:0)
    const b=gateView(camera,nearby,weight)
    mirrors.length=0
    if(a)mirrors.push(a)
    if(b)mirrors.push(b)
    return mirrors.length?mirrors:null
  }
  // Spray traces ballistic arcs, with a different flight time on each ring.
  const r=rng(729)
  for(let [x,z,radius] of ctx.fountains){
    const cnt=1450,attr=new Float32Array(cnt*3)
    const geometry=new T.BufferGeometry(), data=new T.BufferAttribute(attr,3)
    geometry.setAttribute('position',data)
    const drops=new T.Points(geometry,new T.PointsMaterial({color:0xecfbff,transparent:true,opacity:.66,size:.084,depthWrite:false}))
    drops.position.set(x,waterY+.158,z)
    geometry.boundingSphere=new T.Sphere(new T.Vector3(0,3,0),9)
    scene.add(drops)
    const jets=Array.from({length:cnt},(_,i)=>{
      const main=i%5===0, angle=TAU*Math.floor(r(0,16))/16+r(-.026,.026)
      return {start:r(),h:main?r(4.9,6.1):r(2,2.6),r:main?r(.1,.54):radius,u:Math.cos(angle),v:Math.sin(angle)}
    })
    drops.onBeforeRender=()=>{
      for(let i=0;i<cnt;i++){
        const j=jets[i],t=(u.uTime.value*(2.22/Math.sqrt(j.h))*.39+j.start)%1,rad=j.r*(t+.28)
        data.setXYZ(i,j.u*rad,4*t*(1-t)*j.h,j.v*rad)
      }
      data.needsUpdate=true
    }
  }
  return water
}
