// Local survey frame. North points along -Z. Lengths and player speeds use metres.
export const TAU = Math.PI * 2, DEG = Math.PI / 180, S = 0.64
export const X = u => (u - 1180) * S, Z = v => (v - 3000) * S
export const pt = (u, v) => [X(u), Z(v)]
export const pts = (...coords) => Array.from({length: coords.length/2}, (_, i) => pt(coords[2*i], coords[2*i+1]))
export const clamp = (x,a=0,b=1) => Math.max(a,Math.min(b,x))
export const lerp = (a,b,t) => a+(b-a)*t
export const smooth = x => (x=clamp(x), x*x*(3-2*x))
export const damp = (a,b,rate,dt) => lerp(a,b,1-Math.exp(-rate*dt))
export const wrap = a => Math.atan2(Math.sin(a), Math.cos(a))
export const dist = (a,b) => Math.hypot(a[0]-b[0],a[1]-b[1])
export function rng(seed=1942) {
  return (from=0, to=1) => {
    seed = (Math.imul(1664525,seed)+1013904223)>>>0
    return from+(to-from)*(seed/4294967296)
  }
}
export function frame(x,z,a=0) {
  const c = Math.cos(a), s = Math.sin(a)
  const f = (u=0,v=0) => [x+c*u+s*v,z+c*v-s*u]
  f.a=a; f.x=x; f.z=z
  f.local=(px,pz)=>[(px-x)*c-(pz-z)*s,(px-x)*s+(pz-z)*c]
  f.sub = (u,v,da=0) => frame(...f(u,v),a+da)
  return f
}
export function middle(a,b) {
  return frame((a[0]+b[0])/2,(a[1]+b[1])/2,Math.atan2(a[1]-b[1],b[0]-a[0]))
}
export function offset(points,delta,loop=false){
  const normal=(a,b)=>{
    const len=dist(a,b)||1
    return [(a[1]-b[1])/len, (b[0]-a[0])/len]
  }
  return points.map((p,i)=>{
    const a = !i && !loop ? normal(p,points[1]) : normal(points[(i+points.length-1)%points.length],p)
    const b = i===points.length-1 && !loop ? a : normal(p,points[(i+1)%points.length])
    const k = delta / Math.max(0.5,1+a[0]*b[0]+a[1]*b[1])
    return [p[0]+(a[0]+b[0])*k,p[1]+(a[1]+b[1])*k]
  })
}
export function arc(x,z,r,n=32,from=0,to=TAU,rz=r) {
  return Array.from({length:n+1},(_,i)=>{
    const a=lerp(from,to,i/n)
    return [x+r*Math.cos(a),z+rz*Math.sin(a)]
  })
}
export function curve(points,closed=false,it=2) {
  for(let m=0;m<it;m++){
    const res=closed?[]:[points[0]]
    for(let i=0;i<points.length-(closed?0:1);i++){
      const a=points[i], b=points[(i+1)%points.length]
      res.push([lerp(a[0],b[0],.25),lerp(a[1],b[1],.25)],[lerp(a[0],b[0],.75),lerp(a[1],b[1],.75)])
    }
    if(!closed) res.push(points.at(-1))
    points=res
  }
  return points
}
export function along(points, step, callback, start=0) {
  let s=start, no=0, total=0
  for(let i=1;i<points.length;i++){
    const a=points[i-1], b=points[i], len=dist(a,b)
    if(len<.00001) continue
    const ang=Math.atan2(a[1]-b[1],b[0]-a[0])
    while(s<len){
      callback(lerp(a[0],b[0],s/len),lerp(a[1],b[1],s/len),ang,no++,total+s)
      s+=step
    }
    s-=len; total+=len
  }
}
export function contains(poly,x,z) {
  let inside=false
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
    const a=poly[i], b=poly[j]
    if ((a[1]>z)!==(b[1]>z) && x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0]) inside=!inside
  }
  return inside
}
export function segmentDistance(x,z,s) {
  const dx=x-s.x,dz=z-s.z,t=clamp((dx*s.dx+dz*s.dz)*s.inv)
  return Math.sqrt((dx-t*s.dx)**2+(dz-t*s.dz)**2)
}
export function gridKey(x,z,size=16){return (Math.floor(x/size)+2000)*4096+Math.floor(z/size)+2000}
const empty=[]
export class Grid {
  data=new Map()
  add(x,z,rx,rz,value) {
    const i0=Math.floor((x-rx)/16),i1=Math.floor((x+rx)/16)
    const j0=Math.floor((z-rz)/16),j1=Math.floor((z+rz)/16)
    for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
      const k=(i+2000)*4096+j+2000
      let a=this.data.get(k)
      if(!a) this.data.set(k,a=[])
      a.push(value)
    }
  }
  at(x,z) {return this.data.get(gridKey(x,z))||empty}
}
