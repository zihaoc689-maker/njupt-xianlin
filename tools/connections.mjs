import assert from 'node:assert/strict'
import {offset,frame} from '../src/math.js'

// Test the footprint actually rendered by band(). A radius around a polyline
// would implicitly add round end caps, hiding grass gaps between road ends.
function segments(r){
  const m=r.width*.5+(r.type==='path'||r.type==='trail'?.12:0)
  const left=offset(r.path,-m),right=offset(r.path,m)
  return r.path.slice(1).map((p,i)=>quad([left[i],right[i],right[i+1],left[i+1]]))
}
function quad(vertices){
  const axes=vertices.map(([x,z],i)=>{
    const [u,v]=vertices[(i+1)%4]
    const len=Math.hypot(u-x,v-z)
    return [(v-z)/len,(x-u)/len]
  })
  return {vertices,axes,x:interval(vertices,[1,0]),z:interval(vertices,[0,1])}
}
function interval(points,[a,b]){
  const p=points.map(([x,z])=>a*x+b*z)
  return [Math.min(...p),Math.max(...p)]
}
const overlap=(a,b)=>Math.min(a[1],b[1])-Math.max(a[0],b[0])
function touches(a,b){
  if(overlap(a.x,b.x)<0||overlap(a.z,b.z)<0)return false
  for(const axis of [...a.axes,...b.axes]){
    if(overlap(interval(a.vertices,axis),interval(b.vertices,axis))<.235)return false
  }
  return true
}

export function connections(site){
  const groups=site.streets.map(segments)
  const linked=groups.map(()=>new Set())
  for(let i=0;i<groups.length;i++)for(let j=0;j<i;j++){
    if(!groups[i].some(p=>groups[j].some(q=>touches(p,q))))continue
    linked[i].add(j)
    linked[j].add(i)
  }
  // Two stages of the same trail may meet at a shared, uncut cross
  // section. Their end faces must match on both sides, not just at centre.
  for(let i=0;i<groups.length;i++)for(let j=0;j<i;j++){
    if(linked[i].has(j))continue
    const end=g=>[g[0].vertices.slice(0,2),g.at(-1).vertices.slice(2)]
    if(!end(groups[i]).some(a=>end(groups[j]).some(b=>a.every(([x,z])=>b.some(([u,v])=>Math.hypot(x-u,z-v)<.004)))))continue
    linked[i].add(j);linked[j].add(i)
  }
  const reachable=new Set([0])
  for(const i of reachable)for(const j of linked[i])reachable.add(j)
  const detached=site.streets.flatMap((r,i)=>reachable.has(i)?[]:[i+' '+(r.name||r.type)])
  assert.deepEqual(detached,[],'These roads do not connect to the campus road network')
  const through=['鼎山东路','青春路','桂苑路','桃李路']
  let ends=0
  for(const [i,r] of site.streets.entries()){
    if(!through.includes(r.name))continue
    // The eastern spur ends at the perimeter. Its west end must open
    // directly into the carriageway of the main road.
    for(const end of (r.name==='鼎山东路'&&r.width<10?[0]:[0,-1])){
      const p=r.path.at(end),q=r.path.at(end===0?1:-2)
      const f=frame(...p,Math.atan2(q[0]-p[0],q[1]-p[1]))
      const w=r.width*.34
      const mouth=quad([f(-w,0),f(w,0),f(w,.82),f(-w,.82)])
      assert([...linked[i]].some(j=>groups[j].some(a=>touches(a,mouth))),r.name+' #'+i+' disconnected at '+end)
      ends++
    }
  }
  console.log(reachable.size,'connected road strips,',linked.reduce((n,set)=>n+set.size,0)/2,'overlaps,',ends,'through-road ends.')
}
