import {halls,arcade} from './teaching-plan.js'
import {schoolTrip} from './teaching-walk.js'
import {clamp} from './math.js'

// The large map can zoom past the resolution of the paper background.
// Reuse the actual room and column footprints at this scale.
export function firstFloor(site){
  const floors=new Path2D(),study=new Path2D(),walls=new Path2D(),courts=new Path2D()
  const add=(path,{x,z,w,d,c,s})=>{
    path.moveTo(x-w*c-d*s,z-d*c+w*s)
    path.lineTo(x+w*c-d*s,z-d*c-w*s)
    path.lineTo(x+w*c+d*s,z+d*c-w*s)
    path.lineTo(x-w*c+d*s,z+d*c+w*s)
    path.closePath()
  }
  for(const r of site.hallFloors)add(r.study?study:floors,r)
  for(const r of site.objects){
    if(r.base>1.4||r.radius||r.x< -201||r.x> -24||r.z> -28||r.z< -357)continue
    if(r.kind==='bed'&&r.d>8&&r.w>12)add(courts,r)
    if((r.kind==='wall'||r.kind==='column')&&site.inTeachingHall(r.x,r.z))add(walls,r)
  }
  return (c,project,k)=>{
    if(k<1.37)return
    c.save()
    c.translate(...project([0,0]));c.scale(k,k)
    c.fillStyle='#fcfaf1';c.fill(floors)
    c.fillStyle='#c0d9b2';c.fill(courts)
    c.fillStyle='#ffe2ad';c.fill(study)
    c.fillStyle='#728da1';c.fill(walls)
    c.restore()
  }
}

// Only the selected building gets a preview. Active blue navigation
// always takes priority. Arrowheads follow the same path used at night.
export function previewTrip(key,find){
  const {route}=schoolTrip(key,find)
  const h=halls[Number(key.slice(-1))]
  const center=h?[h.id===1?-49.4:-107.2,h.z]:[-111.245,arcade]
  return {key,center,
    fit:w=>clamp((w-72)/(h?.id===1?78:192),1.22,5.67),
    draw(c,project,k){
      if(k<1.17)return
      c.save()
      const way=route.map(project)
      c.beginPath()
      for(const [x,y] of way)c.lineTo(x,y)
      c.strokeStyle='#fffffff2';c.lineWidth=5.4;c.stroke()
      c.strokeStyle='#28577f';c.lineWidth=2.44
      c.setLineDash([5,3]);c.stroke();c.setLineDash([])
      c.fillStyle='#235887';c.strokeStyle='#fff';c.lineWidth=1.35
      let d=19
      for(let j=1;j<way.length;j++){
        const [x,z]=way[j-1],[u,v]=way[j],angle=Math.atan2(v-z,u-x)
        d+=Math.hypot(u-x,v-z)
        if(d<65)continue
        d=0
        c.save();c.translate(u,v);c.rotate(angle)
        c.beginPath();c.moveTo(6.7,0);c.lineTo(-4.7,5.18);c.lineTo(-2.9,0)
        c.lineTo(-4.7,-5.18);c.closePath();c.fill();c.stroke()
        c.restore()
      }
      c.restore()
    }
  }
}
