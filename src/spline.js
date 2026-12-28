import {Vector3} from 'three'
import {TAU} from './math.js'

// Sweep rings with a parallel-transported frame. Radius and centre can change
// independently. This keeps grain, highlights and normals continuous at bends.
export function sweep(b,points,radii,tint,style,n=8,shape=null,scale=1){
  const path=points.map(p=>new Vector3(...p))
  const dir=path[1].clone().sub(path[0]).normalize()
  let side=Math.abs(dir.x)<.85?new Vector3(1,0,0):new Vector3(0,0,1)
  const normal=new Vector3(),back=new Vector3(),front=new Vector3()
  let prev,dist=0
  const repeat=TAU*radii[0]*scale
  for(let j=0;j<path.length;j++){
    const q=path[j],last=dist
    if(j>0){
      back.subVectors(q,path[j-1])
      dist+=back.length()
      dir.copy(back).normalize()
      if(j<path.length-1)dir.add(front.subVectors(path[j+1],q).normalize()).normalize()
    }
    normal.crossVectors(dir,side).normalize()
    side.crossVectors(normal,dir).normalize()
    let ring=[]
    for(let i=0;i<=n;i++){
      const a=i*TAU/n,w=Math.sin(a),u=Math.cos(a)
      const N=side.clone().multiplyScalar(u).addScaledVector(normal,w)
      const r=radii[j]*(shape?shape(j,a):1)
      ring.push({v:q.clone().addScaledVector(N,r).toArray(),N})
      if(!prev||!i)continue
      const p0=prev[i-1],p1=prev[i],p2=ring[i],p3=ring[i-1]
      const x0=(i-1)/n*repeat,x1=i/n*repeat
      b.quad(p0.v,p1.v,p2.v,p3.v,tint,style,[x0,last,x1,last,x1,dist,x0,dist],1,[p0.N,p1.N,p2.N,p3.N])
    }
    prev=ring
  }
}
