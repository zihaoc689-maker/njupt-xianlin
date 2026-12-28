import {DepthTexture,LessEqualCompare,LinearFilter,NearestFilter,RedFormat,ShaderChunk,WebGLRenderTarget} from 'three'

// All receivers use the depth attachment. Keep a minimal colour attachment
// for Three's render target API and skip colour writes by the casters.
export function sunTarget(size){
  const depthTexture=new DepthTexture(size,size)
  depthTexture.compareFunction=LessEqualCompare
  depthTexture.minFilter=depthTexture.magFilter=LinearFilter
  return new WebGLRenderTarget(size,size,{depthTexture,format:RedFormat,minFilter:NearestFilter,magFilter:NearestFilter})
}

// WebGL validates the sampler even with receiveShadow=false. Allocate a
// real comparison texture for the low preset (no full-size shadow map).
export function emptySun(){
  const depth=new DepthTexture(1,1)
  depth.compareFunction=LessEqualCompare
  depth.needsUpdate=true
  return depth
}

// Three's PCFSoft kernel is separable. Along either axis, its four weights
// are (1-f, 1, 1, f) / 3. Each adjacent pair fits a single bilinear comparison,
// so four hardware taps reproduce all sixteen depth tests, including edges.
const sunFilter=`
uniform highp sampler2DShadow uSunDepth;
float sampleSun(vec2 size, float intensity, float bias, float radius, vec4 clip){
  vec3 p=clip.xyz/clip.w;
  p.z+=bias;
  if(p.x<0. || p.y<0. || p.x>1. || p.y>1. || p.z>1.)return 1.;
  vec2 f=fract(p.xy*size+.5);
  vec2 base=p.xy-f/size;
  vec2 a=base+(1./(2.-f)-1.)/size;
  vec2 b=base+(1.+f/(1.+f))/size;
  vec2 t=(1.+f)/3.;
  float lower=mix(texture(uSunDepth,vec3(a,p.z)),texture(uSunDepth,vec3(b.x,a.y,p.z)),t.x);
  float upper=mix(texture(uSunDepth,vec3(a.x,b.y,p.z)),texture(uSunDepth,vec3(b,p.z)),t.x);
  return mix(1.,mix(lower,upper,t.y),intensity);
}`

const sunLighting=ShaderChunk.lights_fragment_begin
  .replace('getShadow( directionalShadowMap[ i ],','sampleSun(')

export function receiveSun(shader,u){
  shader.uniforms.uSunDepth=u.uSunDepth
  shader.fragmentShader=sunFilter+'\n'+shader.fragmentShader.replace('#include <lights_fragment_begin>',sunLighting)
}
