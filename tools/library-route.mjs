import assert from 'node:assert/strict'
import {Navigation} from '../src/navigation.js'
import {libraryEntry as f} from '../src/blocks.js'
import {screenFold} from '../src/library-curtain.js'
import {survey} from './exterior-route.mjs'

// Flood from the unobstructed end of the terrace, rather than spawning a
// test avatar on a chair. Verify the actual interaction radius of each seat.
function terrace(ctx,p){
  const queue=[[0,17]],seen=new Set(),seats=new Map()
  for(let i=0;i<queue.length;i++){
    const [u,v]=queue[i],k=u*100+v
    if(Math.abs(u)>83||v<7||v>67||seen.has(k))continue
    seen.add(k)
    const [x,z]=f(u*.1,v*.1),s=ctx.site
    if(!s.valid(x,z,.36,0))continue
    p.pos.set(x,s.floor(x,z,0),z)
    p.findSeat()
    if(p.nearSeat?.patio&&!seats.has(p.nearSeat))seats.set(p.nearSeat,[x,z])
    queue.push([u+1,v],[u-1,v],[u,v+1],[u,v-1])
  }
  return seats
}

export function libraryRoute(ctx){
  const s=ctx.site,{p,trip,both,report}=survey(ctx)
  for(let g of [s.archiveDoor,s.librarySouth]){
    for(let u=-2.4;u<=2.5;u+=.48){
      const line=[g(u,6.25),g(u,-5.72)]
      for(let r of both(line)){
        assert(r.low>=-.06&&r.high===4.59)
        assert.equal([...r.heights].filter(y=>y>120).length,27)
      }
    }
  }
  assert.equal(screenFold(0,16,0),0)
  assert.equal(screenFold(0,2,0),0)
  for(let u=-2.56;u<2.58;u+=.512){
    // Real player path over the threshold, then back into the open.
    const a=f(u,16.52),b=f(u,-1.56)
    const r=trip([a,b])
    assert.equal(r.high,4.58)
    for(let z=-1.5;z<2.58;z+=.07)assert.equal(screenFold(u,z,4.58),1)
    trip([b,a])
  }
  const nav=new Navigation(s),seats=terrace(ctx,p)
  assert.equal(seats.size,13)
  assert.equal(seats.size,ctx.seats.filter(q=>q.patio).length)
  const goal={label:'图书馆西门广场',yaw:0,pitch:0,target:f(9.5,20.32)}
  let worst=0
  function leave(point,seat){
    p.spawn(...point,f.a,0,0)
    p.findSeat()
    if(seat)assert.equal(p.nearSeat,seat)
    if(p.nearSeat)assert(p.seat()&&p.stand())
    assert(nav.to(p.pos,goal,true))
    const route=nav.path
    const dt=1/30
    let t=0
    for(;t<365&&nav.goal;t++){
      const input={x:0,z:0}
      nav.update(p,input,dt,true,()=>{})
      p.tick(t*dt,dt,input)
      assert(!p.air&&p.pos.y<.16&&(!nav.path||nav.path===route))
    }
    assert(!nav.goal&&Math.hypot(p.pos.x-goal.target[0],p.pos.z-goal.target[1])<1.6,
      'The terrace aisle is obstructed or caused a detour from '+point)
    worst=Math.max(t*dt,worst)
  }
  for(let [seat,point] of seats)leave(point,seat)
  let n=0
  for(let x=-6.817;x<6.818;x+=.3011)for(let z=.998;z<6.262;z+=.3351){
    const q=f(x,z)
    if(s.valid(...q,.363,0)){leave(q);n++}
  }
  assert(n>=400)
  report('Library stairs and canopy')
  console.log(seats.size+' patio seats, '+n+' exits, longest return '+worst.toFixed(1)+' s.')
}
