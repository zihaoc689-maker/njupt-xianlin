import assert from 'node:assert/strict'
import {dist,S} from '../src/math.js'
import {walker} from './walk-test.mjs'

const where=(x,z)=>[x/S+1180,z/S+3000].map(a=>a.toFixed(2)).join(', ')
const here=p=>where(p.pos.x,p.pos.z)+' at '+p.pos.y.toFixed(3)+' m'

// Drive the real student on survey lines, retaining the inertia at each
// corner. Reject displaced starts, height snaps, falls and unintended
// dismounts. Return the heights for stairs and multi-level walks.
export function survey(ctx){
  const p=walker(ctx)
  const stats={trips:0,rides:0,dismounts:0,length:0}
  function trip(line,{bike=false,finish=bike,feet=Infinity,dt=1/60,reach=.224,rise=.321,name=''}={}){
    const [a,b]=line,yaw=Math.atan2(a[0]-b[0],a[1]-b[1])
    p.spawn(...a,yaw,0,feet)
    assert(Math.hypot(p.pos.x-a[0],p.pos.z-a[1])<.012,'Start displaced '+name+' '+here(p)+' from '+where(...a))
    if(bike){
      p.toggleBike()
      assert(p.riding,'Could not mount '+name+' '+here(p))
      stats.rides++
    }
    let low=p.pos.y,high=low,time=0
    const heights=new Set(),points=[],dismount=[]
    for(let guide of line.slice(1)){
      const drive={x:0,z:0,guide,follow:true}
      const length=dist([p.pos.x,p.pos.z],guide)
      const end=time+length/1.62+3
      stats.length+=length
      while(Math.hypot(p.pos.x-guide[0],p.pos.z-guide[1])>reach){
        const y=p.pos.y,riding=p.riding
        p.tick(time,dt,drive)
        if(time>end||p.air||Math.abs(y-p.pos.y)>rise)assert.fail('Blocked or uneven '+name+' '+here(p)+' to '+where(...guide)+' from height '+y)
        if(riding&&!p.riding){
          dismount.push(p.pos.clone())
          stats.dismounts++
        }
        time+=dt
        if(p.pos.y<low)low=p.pos.y
        if(p.pos.y>high)high=p.pos.y
        heights.add(Math.round(1000*p.pos.y))
      }
      points.push(p.pos.clone())
    }
    assert.equal(!!p.riding,finish,'Unexpected travel mode '+name+' '+here(p)+' '+dismount.map(v=>where(v.x,v.z)))
    stats.trips++
    return {p,points,low,high,time,heights,dismount}
  }
  const both=(line,options)=>[trip(line,options),trip(line.slice().reverse(),options)]
  function report(id){
    console.log(id+' — '+stats.trips+' trips ('+stats.rides+' by bike, '+stats.dismounts+
      ' planned dismounts), '+Math.round(stats.length)+' m.')
  }
  return {trip,both,p,stats,report}
}

// Separating axes in plan, then overlap of vertical extents. Only test
// the model bodies themselves, not the empty space around rotated boxes.
export function overlaps(a,b,t=0){
  if(a===b||Math.min(a.height,b.height)-Math.max(a.base,b.base)<=.01)return false
  const dx=b.x-a.x,dz=b.z-a.z
  const R=q=>q.radius||Math.hypot(q.w,q.d)
  if(dx*dx+dz*dz>=(R(a)+R(b)+t)**2)return false
  if(a.radius&&b.radius)return true
  if(a.radius||b.radius){
    const p=a.radius?b:a,r=(b.radius||a.radius)+t
    const u=Math.abs(dx*p.c-dz*p.s)-p.w,v=Math.abs(dx*p.s+dz*p.c)-p.d
    return r>0?Math.max(0,u)**2+Math.max(0,v)**2<r*r:u<r&&v<r
  }
  const co=Math.abs(a.c*b.c+a.s*b.s),si=Math.abs(a.c*b.s-a.s*b.c)
  function cover(p,q){
    return Math.abs(dx*p.c-dz*p.s)<p.w+q.w*co+q.d*si+t&&Math.abs(dx*p.s+dz*p.c)<p.d+q.w*si+q.d*co+t
  }
  return cover(a,b)&&cover(b,a)
}

export function fixtures(site,items,tolerance=-.01,check=()=>true){
  const seen=new Set()
  for(let a of items){
    assert(a&&Number.isFinite(a.height),'Expected a collision body')
    for(let b of site.solids.at(a.x,a.z)){
      if(seen.has(b)||!check(b,a)||!overlaps(a,b,tolerance))continue
      assert.fail(a.kind+' at '+where(a.x,a.z)+' intersects '+b.kind+' at '+where(b.x,b.z))
    }
    seen.add(a)
  }
  return seen.size
}
