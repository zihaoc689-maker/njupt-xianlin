import assert from 'node:assert/strict'
import {Navigation} from '../src/navigation.js'

export function stairExits(s,p,st,{left,right,near,far,turn,count,target,min}){
  const nav=new Navigation(s),g=st.frame
  const end=g(...target),goal={target:end,label:'楼梯外侧',yaw:0,pitch:0}
  let n=0
  function leave(hz,x,z,y){
    const dt=1/hz
    p.spawn(x,z,0,0,y)
    assert(nav.to(p.pos,goal,true),'No route off landing '+[x,z,y])
    const path=nav.path
    for(let t=0;t<hz*68&&nav.goal;t++){
      const d={x:0,z:0}
      nav.update(p,d,dt,true,()=>{})
      p.tick(t*dt,dt,d)
      if(p.air||nav.path&&path!==nav.path)assert.fail('Fell or replanned on exterior stair at '+[x,z,y])
    }
    assert(!nav.goal&&Math.hypot(p.pos.x-end[0],p.pos.z-end[1])<1.38,'Stair exit '+[x,z,y])
    n++
  }
  for(let [step,hz] of [[.567,30],[.732,12]]){
    for(let u=left;u<right;u+=step)for(let v=near;v<far;v+=step*.713){
      const [x,z]=g(u,v)
      for(let j=0;j<(u<turn?count+1:count);j++){
        const y=s.ground(x,z,0)+st.floor*j
        if(s.valid(x,z,.348,y))leave(hz,x,z,y)
      }
    }
  }
  assert(n>=min)
  console.log(n+' fire stair exits at 12 and 30 Hz.')
}
