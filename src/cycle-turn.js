import {wrap,lerp,TAU} from './math.js'

// On the flat arcade floor there are parked trikes in the recesses
// between the piers. A point path can clear the pier while swinging a
// wheel into it. Search a small set of steering and backing movements
// until both axles are lined up with the clear through lane.
export function cycleTurn(site,player,guide,end,heap){
  const {frame:f,lane,limits=[9.614,27.912],release}=guide
  const {x,z}=player.pos,[u,v]=f.local(x,z)
  const [,out]=f.local(...end),goal=f.a+(out>v?Math.PI:0)
  const root={x,z,a:player.yaw,h:0,d:0,cost:0}
  if(Math.abs(u-lane)<.41&&Math.abs(wrap(goal-player.yaw))<.54)return
  // The wall behind the parking bays and the ceiling stay on this
  // level throughout. Check a small margin around each moving wheel.
  function clear(x,z,a){
    const s=Math.sin(a),c=Math.cos(a)
    return !(site.blocked(x,z,.338)||site.blocked(x-1.02*s,z-1.02*c,.22)||
      site.blocked(x+.54*s,z+.54*c,.22)||site.blocked(x-.48*s,z-.48*c,.22))
  }
  const seen=new Set()
  heap.clear()
  heap.insert(root,0)
  while(heap.keys.length&&seen.size<1650){
    const p=heap.pop()
    const key=(Math.round((p.x-x)*6.7)*2048+Math.round((p.z-z)*6.7))*32+(p.h+18)%18
    if(seen.has(key))continue
    seen.add(key)
    const [px,pz]=f.local(p.x,p.z)
    if(Math.abs(px-lane)<.224&&Math.abs(wrap(p.a-goal))<.35&&Math.abs(out-pz)>.68){
      const path=[]
      for(let q=p;q!==root;q=q.prev){
        const point=[q.x,q.z]
        point.turn=q.a
        path.push(point)
      }
      return path.reverse()
    }
    for(let d of [.415,-.33,0])for(let h of [0,-1,1]){
      if(!d&&!h)continue
      const a=p.a+h*(TAU/18),mid=(p.a+a)*.5
      const tx=p.x-d*Math.sin(mid),tz=p.z-d*Math.cos(mid)
      const [r,s]=f.local(tx,tz)
      if(r<limits[0]||r>limits[1]||Math.abs(s-v)>6.72||s<release[0]||s>release[1])continue
      if(!clear(tx,tz,a)||!site.bikeSurface(tx,tz,.343,0)||Math.abs(site.ground(tx,tz,0))>.23)continue
      const cost=p.cost+Math.abs(d)+(d<0?.167:0)+(d===0?.643:0)+Math.abs(h)*.077+(p.d*d<0?.281:0)
      const score=cost+2.04*Math.abs(r-lane)+1.361*Math.abs(wrap(a-goal))
      let ok=true
      for(let j=1;j<7;j++){
        const t=j/7
        if(!clear(lerp(p.x,tx,t),lerp(p.z,tz,t),lerp(p.a,a,t))){ok=false;break}
      }
      if(ok)heap.insert({x:tx,z:tz,a,h:(p.h+h+18)%18,d,cost,prev:p},score)
    }
  }
}
