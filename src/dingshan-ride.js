import {CatmullRomCurve3,Vector3} from 'three'
import {pt,frame,DEG,smooth,clamp,lerp,wrap} from './math.js'
import {chain} from './route-profile.js'

// The three recordings meet outside the two canteens. Keep to the
// right-hand lane around both islands and finish short of the steps.
function throughRoute(site){
  const {bridge,ring,east,memorial}=site.southRide
  const pass=site.southGate.pass,square=frame(...pt(1468,1522))
  const lane=2.318,r=16.4+lane
  const range=(a,b,h,f)=>{
    const n=Math.ceil(Math.abs(a-b)/h)
    return Array.from({length:n+1},(_,i)=>f(lerp(a,b,i/n)))
  }
  const keys=[
    [pass,72],[pass,38],[pass,18],[pass,8],[13.185,3.45],[16.14,.09],[20.421,-1.61],
    ...range(28,211,8,s=>bridge(s,lane)()),bridge(217,lane)(),
    ...range(144,-96,12,t=>ring(t,r)()),
    ring(-101.58,19.134)(),east(22.15,lane)(),
    ...range(28,846,9,s=>east(s,lane)()),east(851,lane)(),
    ...range(64,-132,12,t=>square(r*Math.cos(t*DEG),r*Math.sin(t*DEG))),
    memorial(6.073,33.707),memorial(3.233,33.201),memorial(1.031,32.549),
    memorial(.102,31.276),memorial(0,29.365),memorial(0,27.3)
  ]
  // Sample uniformly so a short exit curve gets just as much steering
  // detail as the gate. These are waypoints for the student and bicycle.
  const curve=new CatmullRomCurve3(keys.map(([x,z])=>new Vector3(x,0,z)))
  curve.arcLengthDivisions=keys.length*12
  return curve.getSpacedPoints(Math.ceil(curve.getLength()/2.18)).map(q=>[q.x,q.z])
}
export function dingshanTrip(site,plaza){
  const route=throughRoute(site),line=chain(route),length=line.lengthM
  const {east,bridge,memorial}=site.southRide
  const b=s=>line.project(...bridge(s,2.318)())
  const e=s=>line.project(...east(s,2.318)())
  const end=length
  // Distance, glance relative to the road, elevation, riding speed.
  // Ease off the pedals near the gate, crossings and traffic islands.
  const marks=[
    [0,0,3,6.441],[10,14,4,6.81],[24,0,2,4.56],[44,0,0,5.32],
    [53,6,1,6.05],[63,-8,-4,5.82],[b(28),0,-3,6.14],[b(52),0,-4,8.54],
    [b(87),27,2,8.28],[b(113),48,4,7.9],[b(142),0,-4,8.37],
    [b(165),-22,1,8.32],[b(194),0,-3,8.24],[b(211),0,-3,5.65],
    [b(217)+25,12,-4,7.41],[b(217)+44,7,-4,7.73],[b(217)+63,0,-4,7.14],
    [e(23),0,-4,5.849],[e(57),-8,-1,7.442],[e(78),-17,-2,7.8],
    [e(97),-37,2,5.493],[e(111),-79,6,3.936],[e(116),-91,5,4.54],
    [e(138),-8,-3,7.4],[e(162),37,2,8.548],[e(191),0,-3,8.91],
    [e(214),-46,4,8.369],[e(249),-53,3,8.5],[e(277),0,-4,8.737],
    [e(308),-65,3,6.238],[e(326),-49,2,7.05],[e(347),-9,-2,8.34],
    [e(378),-44,1,8.401],[e(409),-33,2,8.787],[e(446),0,-5,8.59],
    [e(470),-23,0,7.131],[e(492),-67,5,4.559],[e(500),-86,5,4.338],
    [e(522),0,-3,6.393],[e(550),63,4,6.64],[e(571),0,-4,7.352],
    [e(595),-56,2,7.393],[e(615),-43,3,8.314],[e(642),0,-4,8.95],
    [e(685),0,-3,8.431],[e(704),-28,0,8.313],[e(727),-52,2,7.737],
    [e(761),-21,-1,8.168],[e(799),0,-4,8.49],[e(826),15,2,7.636],
    [e(846),0,-4,5.418],[end-56,6,-3,6.64],[end-38,7,-3,6.443],
    [end-21,16,5,5.247],[end-9,0,9,4.21],[end-1,0,9,1.738]
  ]
  function glance(left,input,first){
    const d=clamp(length-left,0,length)
    let i=1
    while(i<marks.length-1&&marks[i][0]<d)i++
    const [x,a,p,s]=marks[i-1],[y,b,q,t]=marks[i]
    const k=smooth((d-x)/(y-x))
    input.slow=lerp(s,t,k)
    const at=line(d-1.92),axle=line(d+1.92),to=line(d+5.1)
    const dir=Math.atan2(at.x-axle.x,at.z-axle.z)
    input.bearing=dir+wrap(memorial.a-dir)*smooth((4.1-left)/2.31)
    const aim=Math.atan2(at.x-to.x,at.z-to.z)+DEG*lerp(a,b,k)
    input.routeYaw=aim+wrap(memorial.a-aim)*smooth((16-left)/13)
    input.tiltTo=(lerp(p,q,k)-(first?0:6))*DEG
  }
  return {...plaza,route,glance,cycling:true,initialYaw:0,initialPitch:3*DEG,
    label:'战邮广场 · 鼎山骑行',target:route.at(-1),yaw:memorial.a,pitch:9*DEG}
}
