import assert from 'node:assert/strict'
import {frame,dist} from '../src/math.js'
import {survey} from './exterior-route.mjs'

export function gatewayRoute(ctx){
  const s=ctx.site,{trip,both,p,report}=survey(ctx)
  for(let bike of [true,false]){
    for(let x of [-5.91,-2.4,2.4,5.91]){
      const lane=Math.sign(x)*Math.max(3.64,Math.abs(x))
      both([[lane,-22],[lane,-51],[x,-60],[x,-503]],{bike,dt:1/30})
    }
    for(let x of [-23.33,-21.9,-20.4,-19.51,17.6,19.51,20.283]){
      const z=x<0?-91:-64
      both([[x,z],[x,-505]],{bike,dt:1/30})
    }
    const doors=s.historyPortal
    for(let u of [-1.575,0,1.575]){
      const route=[doors(u,7.34),doors(u,1.21)]
      if(bike)trip(route,{bike,finish:false})
      else both(route)
    }
    const bridge=[[28,-86.8],[28,-69.8],[26.44,-63],[26.44,-40.119],[33.62,-40.119],[33.62,-19.937]]
    for(const r of both(bridge,{bike,finish:false}))assert(r.high>5.37&&r.high<5.39)
    const path=[[20.349,-119.83],[24.564,-119.83],...s.spit.slice(1,-3)]
    assert(trip(path,{bike,finish:false}).low<-.75)
    if(!bike)trip(path.reverse())
  }
  const H=s.hillLanding,{toe,front,back,z,top}=H
  let min=Infinity
  for(let x=toe+.01;x<45.82;x+=.023){
    const d=Math.max(0,x-back)
    const v=z-.172*d-.009*d*d,w=d?1.527:8.974
    const y=x<front?-.013+(top+.013)*Math.ceil((x-toe)/(front-toe)*8)/8:
      x<back?top:x<38.873?top+(3.033-top)*Math.ceil((x-back)/(38.873-back)*11)/11:
      x<41.365?3.033:3.033+1.48*Math.ceil((x-41.365)/(45.826-41.365)*10)/10
    for(let dz=-w;dz<w;dz+=.13)min=Math.min(min,y-s.elevation(x,v+dz))
  }
  assert(min>.019,'Hillside showing through stairs by the east walk')
  for(let side of [-.71,0,.71]){
    const line=H.route.slice(0,-1).map(([x,z])=>[x,z+side])
    for(let {high} of both(line))assert(Math.abs(high-4.513)<.006)
  }
  for(let r of both(H.route,{bike:true,finish:false}))assert(r.high>5)
  const seats=[...H.seats,...ctx.seats.filter(t=>t.westWalk||t.coffee)]
  assert.equal(seats.length,24)
  for(let q of seats){
    const point=frame(q.x,q.z,q.a)(0,.901)
    p.spawn(...point)
    p.findSeat()
    assert(p.nearSeat===q&&p.seat()&&p.stand())
    assert(dist(point,[p.pos.x,p.pos.z])<.01)
  }
  report('South gate, museums, lake and both sides of Dingxin Avenue')
  console.log(seats.length+' seat interactions and '+(min*1000).toFixed(1)+' mm minimum clearance above the slope.')
}
