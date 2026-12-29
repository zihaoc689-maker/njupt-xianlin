import {dist,offset} from './math.js'
import {M} from './mesh.js'

// Road bands have mitred sides. Intersect those actual edges in the XZ
// plane, not a radius at the end of the centreline. Keep the longitudinal
// UV through each cut so seams and tyre tracks stay fixed on the ground.
const cross=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0])
const eps=1e-8
const area2=p=>p.slice(2).reduce((a,t,i)=>a+cross(p[0],p[i+1],t),0)
function divide(poly,a,b){
  const outside=[],inside=[]
  let p=poly.at(-1),d=cross(a,b,p)
  for(const q of poly){
    const e=cross(a,b,q)
    if(d*e<0&&Math.min(Math.abs(d),Math.abs(e))>eps){
      const t=d/(d-e),r=q.map((v,i)=>p[i]+t*(v-p[i]))
      outside.push(r)
      inside.push(r)
    }
    if(e>=-eps)outside.push(q)
    if(e<=eps)inside.push(q)
    p=q;d=e
  }
  return [outside,inside]
}
function separate(p,q){
  for(let i=0;i<p.length;i++){
    const a=p[i],b=p[(i+1)%p.length]
    if(q.every(x=>cross(a,b,x)>=-eps))return true
  }
  return false
}
function trim(p,q){
  if(separate(p,q)||separate(q,p))return [p]
  // Both outlines are clockwise convex polygons. Keep the parts outside
  // each successive edge; only the final inside piece belongs to q.
  const pieces=[]
  for(let i=0;i<q.length&&p.length>2;i++){
    const [part,rest]=divide(p,q[i],q[(i+1)%q.length])
    if(part.length>2&&area2(part)<-eps)pieces.push(part)
    p=rest
  }
  return pieces
}
function make(p,road,index){
  const x=p.map(t=>t[0]),z=p.map(t=>t[1])
  return {p,index,road,lo:Math.min(...x),hi:Math.max(...x),min:Math.min(...z),max:Math.max(...z),polys:[p]}
}
function components(p){
  if(p.every((q,j)=>cross(p[(j+3)%4],q,p[(j+1)%4])<-eps))return [p]
  // A sharp switchback can reverse a corner. Preserve the same diagonal
  // the renderer uses and normalize each triangle independently.
  const out=[]
  for(const tri of [[p[0],p[1],p[2]],[p[0],p[2],p[3]]]){
    const a=area2(tri)
    if(Math.abs(a)>eps)out.push(a<0?tri:tri.reverse())
  }
  return out
}
// The continuous asphalt of Wending Road runs across the foot of the
// colonnade. The long paved axis ends at this carriageway.
const priority=r=>(r.type==='round'?400:r.name==='文鼎路'?350:r.type==='axis'?300:r.type==='bridge'?200:r.lift?100:0)+r.width
export function junctions(streets){
  const roads=new Map(),covered=[]
  const list=streets.filter(r=>r.type!=='trail'&&r.type!=='path'&&!r.draw&&!r.promenade)
  list.sort((a,b)=>priority(b)-priority(a))
  for(const r of list){
    const {path,width:w}=r,left=offset(path,-w/2),right=offset(path,w/2),parts=[]
    let l=0
    for(let i=1;i<path.length;i++){
      const end=l+dist(path[i-1],path[i])
      const p=[[...left[i-1],0,l],[...right[i-1],1,l],[...right[i],1,end],[...left[i],0,end]]
      for(const piece of components(p)){
        const a=make(piece,r,i-1)
        for(const b of covered){
          if(a.lo>=b.hi||a.hi<=b.lo||a.min>=b.max||a.max<=b.min)continue
          a.polys=a.polys.flatMap(poly=>trim(poly,b.p))
          if(!a.polys.length)break
        }
        parts.push(a)
      }
      l=end
    }
    covered.push(...parts)
    roads.set(r,parts)
  }
  return roads
}

export function carriageway(b,parts,y,tint,mode){
  for(const {road:r,index:i,polys} of parts){
    const at=r.path[i]
    const m=typeof mode==='function'?mode(...at):mode
    const c=m===M.roadSlab?0xbab9b7:typeof tint==='function'?tint(...at):tint
    const width=m===M.asphalt?1:r.width
    const v=p=>[p[0],y+(r.rise?.(p[0],p[1])??0),p[1]],tex=p=>[p[2]*width,p[3]]
    for(const poly of polys){
      if(poly.length===4)b.quad(...poly.map(v),c,m,poly.flatMap(tex))
      else for(let j=2;j<poly.length;j++){
        const p=poly[0],q=poly[j-1],t=poly[j]
        if(cross(p,q,t)<-eps)b.tri(v(p),v(q),v(t),c,m,1,[...tex(p),...tex(q),...tex(t)])
      }
    }
  }
}
