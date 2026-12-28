import assert from 'node:assert/strict'
import {streetFlow,signalPhase} from '../src/traffic-flow.js'
import {wenyuan} from '../src/perimeter.js'

export function traffic(ctx){
  const {site}=ctx,flow=streetFlow()
  let checked=0,passes=0,samples=0
  const previous=new Map()
  for(let i=0;i<=64*30;i++){
    const t=i/30
    for(let q of flow.update(t)){
      const last=previous.get(q)
      if(last!=null&&Math.abs(q.f.x)<121){
        assert(Math.abs(q.progress-last)<=q.speed/30+.001,'Street speed discontinuity')
        if(last<=q.stop&&q.progress>q.stop)assert(signalPhase(t)<27,'Red light')
      }
      previous.set(q,q.progress)
      if(Math.abs(q.f.x)>92)continue
      for(let x of [-.918,0,.918])for(let z of [-2.337,-1.111,0,1.111,2.337]){
        const o=site.blocked(...q.f(x,z),.185)
        if(o)assert.equal(o.kind,'edge','Traffic overlaps '+o.kind)
        checked++
      }
    }
  }
  let minimum=Infinity
  for(let t of site.southGate.crossings)for(let hz of [12,60])for(let dir of [-1,1]){
    for(let speed of [2.06,5.65,8.22,12.15])for(let time=-11;time<=12;time+=.59){
      const run=streetFlow(),riding=speed>6
      run.update(64+time-1)
      for(let s=-1;s<45/speed+2;s+=1/hz){
        const p=wenyuan(t,(dir>0?-16:27)+speed*dir*s)
        const rider={pos:p,vx:Math.sin(p.a)*speed*dir,vz:Math.cos(p.a)*speed*dir,riding}
        for(let {f} of run.update(64+time+s,rider)){
          const [x,z]=f.local(...p())
          minimum=Math.min(minimum,Math.max(Math.abs(x)-(riding?1.951:1.244),Math.abs(z)-2.652))
          samples++
        }
      }
      passes++
    }
  }
  assert(minimum>0,'Vehicle stopped on occupied crossing')
  const blocked=streetFlow(),walk=wenyuan(site.southGate.crossings[0],1.47)
  for(let i=0;i<30*182;i++){
    const [car]=blocked.update(i/30,{pos:walk})
    assert(car.f.local(...walk())[1]>3.789,'Stopped pedestrian lost across signal cycles')
  }
  for(let i=30*182;i<=30*259;i++)blocked.update(i/30)
  assert(Math.abs(blocked.fleet[0].progress-flow.fleet[0].schedule)<36,'Traffic did not resume')
  console.log(checked+' lane checks, '+passes+' Wenyuan crossings, '+samples+' vehicle clearances.')
}
