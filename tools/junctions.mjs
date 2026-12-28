// Compare the road union before and after trimming. Sweep slices across
// every vertex and edge crossing. Within each interval both endpoints of
// an individual paved run vary linearly, so compare two interior cuts.
import assert from 'node:assert/strict'
import {Site} from '../src/site.js'
import {layRoads} from '../src/roads.js'
import {junctions,carriageway} from '../src/road-joins.js'

const site=new Site()
layRoads(site)
const roads=junctions(site.streets),events=new Set()
const sources=[],surfaces=[]
function store(list,p,id){
  const x=p.map(q=>q[0])
  for(let a of x)events.add(a)
  list.push({p,id,left:Math.min(...x),right:Math.max(...x)})
}
for(const [r,parts] of roads){
  const id=site.streets.indexOf(r)
  for(const t of parts)store(sources,t.p,id)
  function tri(...v){
    const p=v.slice(0,3).map(([x,y,z])=>[x,z])
    const [[x,y],[a,b],[i,j]]=p
    assert((a-x)*(j-y)-(i-x)*(b-y)<0,'Reversed or degenerate face on '+id)
    store(surfaces,p,id)
  }
  carriageway({tri,quad(a,b,c,d){tri(a,b,c);tri(a,c,d)}},parts,0,0,2)
}
const segs=sources.flatMap(({p,id})=>p.map(([x,z],j)=>{
  const [a,b]=p[(j+1)%p.length]
  return {x,z,dx:a-x,dz:b-z,id,lo:Math.min(x,a),hi:Math.max(x,a)}
})).sort((a,b)=>a.lo-b.lo)
for(let i=0;i<segs.length;i++){
  const a=segs[i]
  for(let j=i+1;j<segs.length&&segs[j].lo<a.hi;j++){
    const b=segs[j]
    if(a.id===b.id)continue
    const d=a.dx*b.dz-a.dz*b.dx
    if(Math.abs(d)<1e-10)continue
    const t=((b.x-a.x)*b.dz-(b.z-a.z)*b.dx)/d
    const v=((b.x-a.x)*a.dz-(b.z-a.z)*a.dx)/d
    if(v>0&&v<1&&t>0&&t<1)events.add(a.x+t*a.dx)
  }
}
const epsilon=.000002
let sections=0
function span(list,x,verify=false){
  const runs=[]
  for(const {left,right,id,p} of list){
    if(x<=left||x>=right)continue
    const z=[]
    for(let i=0;i<p.length;i++){
      const [u,v]=p[i],[a,b]=p[(i+1)%p.length]
      if((u<x)!==(a<x))z.push(v+(b-v)*(x-u)/(a-u))
    }
    if(z.length)runs.push({lo:Math.min(...z),hi:Math.max(...z),id})
  }
  runs.sort((a,b)=>a.lo-b.lo)
  if(verify)for(let i=1;i<runs.length;i++){
    const a=runs[i]
    for(let j=i-1;j>=0;j--){
      const b=runs[j]
      if(a.id===b.id||Math.min(a.hi,b.hi)-a.lo<epsilon)continue
      assert.fail('Overlapping surfaces '+a.id+' / '+b.id+' at '+x+','+a.lo)
    }
  }
  const union=[]
  for(let {lo,hi} of runs){
    if(hi-lo<1e-10)continue
    if(!union.length||union.at(-1)+epsilon<lo)union.push(lo,hi)
    else if(hi>union.at(-1))union[union.length-1]=hi
  }
  return union
}
const keys=[...events].sort((a,b)=>a-b)
for(let i=1;i<keys.length;i++){
  if(keys[i]-keys[i-1]<1e-8)continue
  for(let ratio of [.28,.72]){
    const x=keys[i-1]+ratio*(keys[i]-keys[i-1])
    const before=span(sources,x),after=span(surfaces,x,true)
    assert(before.length===after.length&&before.every((v,i)=>Math.abs(v-after[i])<epsilon),
      'Road coverage changed at x='+x+' old '+before+' new '+after)
    sections++
  }
}
console.log(roads.size+' carriageways, '+surfaces.length+' triangles, '+sections+' sections without gaps or double paving.')
