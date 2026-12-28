import {offset,frame,smooth} from './math.js'

// Shared by the renderer, player, plants and walkers. Keeping a regular mesh
// lets a trail be cut against the same triangles as the ground underneath it.
const size=1.25,x0=-320,z0=-1090,nx=425,nz=1057
const edge=size*Math.SQRT2+.32
const X=i=>x0+i*size,Z=j=>z0+j*size
const I=x=>(x-x0)/size,J=z=>(z-z0)/size
const valid=(i,j)=>i>=0&&j>=0&&i<nx-1&&j<nz-1

export class Landform{
  heights=new Float32Array(nx*nz)
  constructor(site,profile){
    const h=this.heights
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++)h[j*nx+i]=profile(X(i),Z(j))
    // Rasterise the full mitered footprint, including the sidewalks. An extra
    // mesh diagonal guarantees zero height at *all* nodes of intersecting faces.
    const clearance=new Float32Array(h.length).fill(120)
    const grade=(a,b,c,d)=>{
      const pts=[a,b,c,d]
      const xs=pts.map(p=>p[0]),zs=pts.map(p=>p[1])
      const left=Math.max(0,Math.ceil(I(Math.min(...xs)-edge)))
      const right=Math.min(nx-1,Math.floor(I(Math.max(...xs)+edge)))
      const top=Math.max(0,Math.ceil(J(Math.min(...zs)-edge)))
      const end=Math.min(nz-1,Math.floor(J(Math.max(...zs)+edge)))
      if(right<left||end<top)return
      const lines=pts.map(([x,z],i)=>{
        const [u,v]=pts[(i+1)%4],dx=u-x,dz=v-z,n=Math.hypot(dx,dz)||1
        return [-dz/n,dx/n,(x*dz-z*dx)/n]
      })
      for(let j=top;j<=end;j++)for(let i=left;i<=right;i++){
        const index=j*nx+i
        if(!h[index]||!clearance[index])continue
        const x=X(i),z=Z(j)
        let min=Infinity,max=-Infinity
        for(const line of lines){
          const d=line[0]*x+line[1]*z+line[2]
          min=Math.min(min,d);max=Math.max(max,d)
        }
        if(min>=-edge||max<=edge)clearance[index]=0
      }
    }
    for(const {path,width,walk,type} of [...site.streets,...site.outside,...site.approaches]){
      if(type==='trail')continue
      const half=width*.5+walk+(type==='path'?.12:0)
      const a=offset(path,-half),b=offset(path,half)
      for(let i=1;i<path.length;i++)grade(a[i-1],b[i-1],b[i],a[i])
    }
    for(const {x,z,angle,w,d} of [...site.squares,...site.footprints]){
      const f=frame(x,z,angle)
      grade(f(-w,-d),f(-w,d),f(w,d),f(w,-d))
    }

    // A distance transform limits the side slopes of deep cuts. Round off the
    // toe and crest without lifting the protected roadbed or moving hilltops.
    const diag=size*Math.SQRT2
    for(const dir of [1,-1]){
      for(let j=dir>0?1:nz-2;j>=1&&j<nz-1;j+=dir){
        for(let i=dir>0?1:nx-2;i>=1&&i<nx-1;i+=dir){
          const k=j*nx+i,t=k-dir*nx
          clearance[k]=Math.min(clearance[k],size+Math.min(clearance[k-dir],clearance[t]),diag+Math.min(clearance[t-1],clearance[t+1]))
        }
      }
    }
    for(let k=0;k<h.length;k++){
      const d=clearance[k]
      if(h[k]&&d<120)h[k]=Math.min(h[k],.56*d*smooth(d/8))
    }
    const tmp=new Float32Array(h.length)
    for(let pass=0;pass<6;pass++){
      const from=pass%2?tmp:h,to=pass%2?h:tmp
      for(let k=nx+1;k<h.length-nx-1;k++){
        const y=from[k]
        to[k]=!y||clearance[k]>89?y:y*.36+.16*(from[k-1]+from[k+1]+from[k-nx]+from[k+nx])
      }
    }
    // Local retaining walls and flights have an explicit cutting profile.
    // Never raise a node under a road that has already been graded.
    for(const [x1,x2,z1,z2,cut] of site.terrainCuts||[]){
      for(let j=Math.max(0,Math.ceil(J(z1)));j<=Math.min(nz-1,Math.floor(J(z2)));j++){
        for(let i=Math.max(0,Math.ceil(I(x1)));i<=Math.min(nx-1,Math.floor(I(x2)));i++){
          const k=i+j*nx
          h[k]=Math.max(0,Math.min(h[k],cut(X(i),Z(j),h[k])))
        }
      }
    }
  }
  at(x,z){
    const u=I(x),v=J(z),i=Math.floor(u),j=Math.floor(v)
    if(!valid(i,j))return 0
    const a=u-i,b=v-j,h=this.heights,k=i+j*nx
    return a+b<=1?h[k]*(1-a-b)+h[k+1]*a+h[k+nx]*b:
      h[k+nx+1]*(a+b-1)+h[k+nx]*(1-a)+h[k+1]*(1-b)
  }
  mesh(triangle){
    const h=this.heights,normals=new Array(h.length)
    const normal=k=>{
      if(!normals[k]){
        const a=h[k-1]-h[k+1],b=size*2,c=h[k-nx]-h[k+nx],m=1/Math.hypot(a,b,c)
        normals[k]={x:a*m,y:b*m,z:c*m}
      }
      return normals[k]
    }
    for(let j=0;j<nz-1;j++)for(let i=0;i<nx-1;i++){
      const k=i+j*nx
      if(!(h[k]+h[k+1]+h[k+nx]+h[k+nx+1]))continue
      const p=[X(i),h[k]-.115,Z(j)],q=[X(i+1),h[k+1]-.115,Z(j)]
      const a=[p[0],h[k+nx]-.115,q[2]+size],b=[q[0],h[k+nx+1]-.115,a[2]]
      triangle(a,b,q,[normal(k+nx),normal(k+nx+1),normal(k+1)])
      triangle(a,q,p,[normal(k+nx),normal(k+1),normal(k)])
    }
  }
  // Split a path quad, with its longitudinal and lateral texture coordinates,
  // at grid lines and then at the actual cell diagonal. Long pieces of a trail
  // cannot bridge a crest or disappear under a convex section of the hillside.
  drape(corners,lift,triangle){
    const part=(poly,side,level,emit)=>{
      const lo=[],hi=[]
      let p=poly.at(-1),u=side(p)-level
      for(const q of poly){
        const v=side(q)-level
        if(u*v<0){
          const t=u/(u-v),split=p.map((x,i)=>x+(q[i]-x)*t)
          lo.push(split);hi.push(split)
        }
        if(v<=0)lo.push(q)
        if(v>=0)hi.push(q)
        u=v;p=q
      }
      if(lo.length>=3)emit(lo)
      return hi
    }
    const piece=poly=>{
      const pts=poly.map(([x,z])=>[x,this.at(x,z)+lift,z])
      for(let i=2;i<pts.length;i++){
        const a=pts[0],b=pts[i-1],c=pts[i]
        if(Math.abs((a[0]-b[0])*(a[2]-c[2])-(a[2]-b[2])*(a[0]-c[0]))<1e-7)continue
        triangle(a,b,c,[...poly[0].slice(2),...poly[i-1].slice(2),...poly[i].slice(2)])
      }
    }
    const lines=(poly,axis,emit)=>{
      const values=poly.map(axis)
      let start=Math.floor(Math.min(...values)),end=Math.ceil(Math.max(...values))
      for(let k=start+1;k<end&&poly.length>=3;k++)poly=part(poly,axis,k,emit)
      if(poly.length>=3)emit(poly)
    }
    lines(corners,p=>I(p[0]),col=>lines(col,p=>J(p[1]),cell=>lines(cell,p=>I(p[0])+J(p[1]),piece)))
  }
}
