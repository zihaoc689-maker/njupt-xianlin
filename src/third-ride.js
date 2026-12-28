import {CatmullRomCurve3,Vector3} from 'three'
import {diningThree as T} from './blocks.js'
import {DEG,clamp,lerp,smooth,wrap} from './math.js'
import {chain} from './route-profile.js'

// The bike and camera share a distance clock. Separate lanes on Qingchun
// Road let the student pause or rejoin the return leg without skipping the
// four turns. Each row gives position, look direction relative to local
// north, elevation and speed. Slow down at the four distinct facades.
const circuit=[
  [-46,55.45,-86,1,6.35],[-36,55.45,-80,1,7.31],[-25,55.453,-61,2,6.21],
  [-15,55.448,-15,4,5.268],[-10,55.45,9,5,5.009],[-2.16,55.45,-38,4,6.424],
  [5.684,55.45,-13,9,4.88],[11.5,55.45,5,11,4.291],[22,55.45,-49,6,7.368],
  [37,55.45,-86,0,8.082],[46.87,55.45,-73,3,6.518],
  [51.172,54.526,-53,3,5.116],[54.518,51.744,-27,3,4.714],
  [55.851,47.728,-6,2,5.998],[56.011,36.782,14,5,7.743],
  [55.738,25.118,43,6,7.29],[55.231,10.516,62,9,6.477],
  [54.722,-2.745,88,11,5.019],[54.424,-10.821,106,9,5.456],
  [54.137,-20.516,72,7,7.045],[53.618,-36.256,4,1,8.67],
  [53.182,-49.615,-13,1,8.354],[52.961,-60.446,13,2,6.821],
  [51.488,-66.002,48,2,5.717],[48.336,-69.046,76,1,5.458],
  [43.438,-70.436,88,1,6.422],[31.58,-70.134,105,3,7.69],
  [19.317,-69.693,136,6,6.855],[10.616,-69.512,171,10,4.189],
  [5.23,-69.194,189,11,4.824],[-3.624,-68.711,145,8,6.037],
  [-12.626,-68.296,124,7,7.115],[-25.425,-67.714,100,2,7.263],
  [-33.096,-67.382,119,1,6.051],[-37.677,-66.329,150,1,5.682],
  [-40.638,-62.989,183,1,4.957],[-41.424,-57.988,209,2,6.582],
  [-41.428,-43.267,186,0,7.654],[-41.428,-31.067,153,1,6.763],
  [-41.428,-21.118,173,2,7.143],[-41.428,-10.72,220,7,6.337],
  [-41.428,.159,247,11,5.85],[-41.428,10.217,224,6,6.806],
  [-41.428,22.487,147,3,7.124],[-41.428,32.374,181,2,6.881],
  [-41.428,43.623,194,3,6.264],[-40.347,49.357,216,4,5.239],
  [-37.027,52.686,246,3,4.834],[-31.819,54.061,262,1,6.759],
  [-20.434,54.202,275,2,7.632],[-11.449,54.202,255,1,6.987],
  [-1.02,54.202,290,3,5.91],[4.739,53.662,325,7,4.246],
  [8.227,51.446,355,10,3.137],[9.429,48.349,360,13,2.218],
  [9.476,46.009,360,14,1.42]
]

export function thirdTrip(canteen){
  const points=circuit.map(([x,z])=>{
    const [u,v]=T(x,z)
    return new Vector3(u,0,v)
  })
  const curve=new CatmullRomCurve3(points)
  const divisions=24*(points.length-1)
  curve.arcLengthDivisions=divisions
  const distances=curve.getLengths(divisions)
  const route=curve.getSpacedPoints(Math.ceil(curve.getLength()/1.52)).map(p=>[p.x,p.z])
  const line=chain(route),length=line.lengthM
  const marks=circuit.map(([,,yaw,pitch,speed],i)=>
    [length*distances[i*24]/distances.at(-1),T.a+yaw*DEG,pitch*DEG,speed])
  function glance(left,input,first){
    const d=clamp(length-left,0,length)
    let i=1
    while(i<marks.length-1&&marks[i][0]<d)i++
    const [u,a,p,s]=marks[i-1],[v,c,q,t]=marks[i],k=smooth((d-u)/(v-u))
    const rear=line(d-1.721),front=line(d+1.721)
    input.slow=lerp(s,t,k)
    if(first)input.closeUp=8+5*smooth((8.2-input.slow)/4.38)
    const yaw=Math.atan2(rear.x-front.x,rear.z-front.z)
    input.bearing=yaw+wrap(T.a-yaw)*smooth((5.16-left)/3.7)
    input.routeYaw=lerp(a,c,k)
    input.tiltTo=lerp(p,q,k)-(first?0:6*DEG)
  }
  return {...canteen,route,glance,cycling:true,initialYaw:T.a-Math.PI/2,initialPitch:DEG,
    label:'南三食堂 · 环楼骑行',target:route.at(-1),yaw:T.a,pitch:14*DEG}
}
