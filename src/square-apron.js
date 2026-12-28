import {M} from './mesh.js'
import {lerp,clamp,pt} from './math.js'
import {point} from './route-facade.js'

export const squareFloor=.374
const silver=0xd3d3cf,ash=0xabadae,edge=0x898c8c,lo=.061
// Centre the front treads on the traffic island itself. These same sampled
// curves define the collider. Approach from the promenade is via a short
// flight with two low risers, or along the flush paving outside the ends.
function entry(ctx,f){
  const {site,b}=ctx,c=f.local(...pt(1468,1522))[1],upper=squareFloor
  const half=12.03,steps=66,walk=23.483,edgeAt=(x,r)=>c-Math.sqrt(r*r-x*x)
  const y1=lerp(lo,upper,.5),r1=25.087,r2=26.351
  const x=i=>half*(2*i/steps-1)
  const edgeV=(u,r)=>{
    const k=clamp((u/half*.5+.5)*steps,0,steps-.0001),i=Math.floor(k)
    return lerp(edgeAt(x(i),r),edgeAt(x(i+1),r),k-i)
  }
  const height=(u,v)=>{
    if(v>edgeV(u,walk))return -1
    return v>edgeV(u,r1)?lo:v>edgeV(u,r2)?y1:upper
  }
  site.platform(...f(0,10.9),2*half,38.11,f.a,upper,0,0,(X,Z)=>height(...f.local(X,Z)))
  // Mark only the curved risers as stairs. The entire upper plaza and
  // both ramps remain rideable, including the link to Dingshan Loop.
  site.platform(...f(0,26.716),2*half,7.47,f.a,upper,0,2,(X,Z)=>{
    const [u,v]=f.local(X,Z)
    return v<edgeV(u,r1)+.041&&v>edgeV(u,r2)-.053?height(u,v):-1
  })
  for(let i=0;i<steps;i++){
    const a=x(i),d=x(i+1)
    const p=(u,r,h)=>point(f,u,h,r===0?19.681:edgeAt(u,r))
    const tread=(r,q,y,col,kind=M.plazaStone)=>{
      const pts=[p(a,r,y),p(d,r,y),p(d,q,y),p(a,q,y)]
      b.quad(...pts,col,kind,[a,0,d,0,d,r-q,a,r-q])
    }
    const face=(r,y,t,col)=>{
      b.quad(p(a,r,y),p(d,r,y),p(d,r,t),p(a,r,t),col,M.granite)
    }
    tread(walk,23.964,lo,silver)
    tread(23.964,24.113,lo,edge)
    tread(24.113,r1,lo,0xdfdeda)
    face(walk,-.12,lo,ash)
    for(const [r,q,h,y] of [[r1,r2,lo,y1],[r2,27.494,y1,upper]]){
      face(r,h,y-.065,0x949698)
      face(r,y-.065,y,0xd2d4d4)
      tread(r,r+.081,y,0xdcdedf,M.granite)
      tread(r+.081,r+.106,y,edge)
      tread(r+.106,q,y,i%3===0?0xd2d1cb:0xd9d9d4)
      b.near(92,()=>{
        if(i%2===0){
          const l=a+.011
          b.quad(p(a,r-.003,h),p(l,r-.003,h),p(l,r-.003,y),p(a,r-.003,y),0x6a6b69)
        }
      })
    }
    tread(27.494,27.752,upper,ash)
    tread(27.752,0,upper,silver)
  }
  const apron=side=>{
    const at=dx=>edgeAt(half,walk)-dx*1.017,d=4.24
    const ramp=(x,z)=>lerp(upper,lo,clamp(1-(at(x-half)-z)/4.066))
    const sideTop=u=>lerp(upper,-.022,clamp((u-24.001)/6.999))
    site.platform(...f(side*(half+31)/2,10.881),31-half,38.071,f.a,upper,0,0,(x,z)=>{
      const [u,v]=f.local(x,z),k=Math.abs(u)
      if(v>at(k-half))return -1
      return Math.min(ramp(k,v),sideTop(k))
    })
    const q=(x,z,h)=>point(f,side*x,h,z)
    // End returns of the curved risers, flush against the two ramps.
    for(let r of [walk,r1,r2]){
      const next=r===walk?r1:r===r1?r2:28.608,a=edgeAt(half,r),e=edgeAt(half,next)
      const h=r===walk?lo:r===r1?y1:upper
      b.quad(q(half,a,-.081),q(half,e,-.081),q(half,e,h),q(half,a,h),ash,M.granite)
      b.quad(q(half,a,-.086),q(half,e,-.086),q(half,e,ramp(half,e)),q(half,a,ramp(half,a)),ash,M.granite)
    }
    // Split these side aprons at every change in longitudinal or lateral
    // slope rather than sitting a thin sloping rectangle on top of grass.
    const widths=[half,half+.155,half+d,19.641,23.995,24.001,27.212,31]
    for(let i=0;i<widths.length-1;i++){
      const a=widths[i],e=widths[i+1]
      const bounds=u=>[at(u-half),at(u-half)-4.066,-8.051]
      const P=(u,j)=>{
        const z=bounds(u)[j]
        return q(u,z,Math.min(ramp(u,z),sideTop(u)))
      }
      for(let j=0;j<2;j++){
        const faces=[P(a,j),P(e,j),P(e,j+1),P(a,j+1)]
        if(side<0)faces.reverse()
        b.quad(...faces,i===0?ash:silver,M.plazaStone,[a,0,e,0,e,4,a,4])
      }
      b.quad(q(a,at(a-half),-.135),q(e,at(e-half),-.135),P(e,0),P(a,0),ash,M.granite)
    }
  }
  for(let s of [-1,1])apron(s)
  const [x0,z0]=f(0,5.815)
  b.floor(x0,upper,z0,half*2,27.732,silver,f.a,M.plazaStone)
  for(let u of [-1,1]){
    b.cub(f,0,upper+.001,6.67*u,24.061,.006,.238,ash,M.granite)
    b.cub(f,7.75*u,upper+.002,5.811,.226,.008,27.723,ash,M.granite)
    b.cub(f,0,upper+.002,15.461+u*.29,24.061,.006,.07,edge,M.granite)
  }
}

function dais(ctx,f){
  const {site,b}=ctx
  for(let [j,r] of [6.494,5.34].entries()){
    const y=squareFloor+.181*(j+1)
    b.post(...f(),squareFloor-.042,y-.043,r,0xa2a2a1,88,r,M.granite)
    b.post(...f(),y-.049,y,r+.034,0xd9d9d4,88,r+.027,M.marble)
    site.platform(...f(),r*2,r*2,f.a,y,y,1,(x,z)=>(x-f.x)**2+(z-f.z)**2<r*r?y:-1)
    for(let i=0;i<44;i++){
      const g=f.sub(0,0,i*Math.PI/22)
      b.cub(g,0,y-.072,r,.012,.141,.008,edge,M.metal)
      b.cub(g,0,y+.002,r-(j?1.67:.559),.008,.004,j?3.29:1.103,0xb3b4b4,M.granite)
    }
  }
}
export function squareApron(ctx,f){
  const square=ctx.site.plaza(...f(0,-3.038),62.066,67.677,f.a,'stone')
  square.memorial=true
  entry(ctx,f)
  dais(ctx,f)
}
