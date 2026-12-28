import {CatmullRomCurve3,Vector3} from 'three'
import {E,lockerWall} from './east-plan.js'
import {DEG,clamp,lerp,smooth} from './math.js'

// A single walk joining the five recordings. Start inside the pickup
// corridor, round the end of the lockers, enter through the first reader,
// cross in front of the median and turn north beside China Post.
// Positions in metres. Gaze is relative to -v, positive toward the campus.
const inside=(u,v,...view)=>[...E.local(...lockerWall(u,v)),...view]
const stops=[
  inside(14.76,1.79,-42,-4,1.87),inside(9.228,1.723,-32,-4,2.46),
  inside(4.442,1.773,-24,-3,2.18),[32.459,8.493,-16,-6,1.7],
  [34.33,6.992,-36,-4,1.78],[36.81,6.984,-90,-3,1.7],
  [39.301,9.842,-169,-4,1.6],[41.719,11.953,-232,-3,1.45],
  [43.352,10.479,-255,-4,1.75],[43.424,7.479,-267,-4,2.35],
  [42.288,3.116,-279,-3,2.727],[40.167,-2.42,-313,-4,2.56],
  [38.083,-5.661,-303,-4,2.112],[35.954,-6.746,-290,-6,1.842],
  [33.603,-6.806,-276,-8,1.5],[31.556,-6.806,-270,-6,1.68],
  [29.73,-6.805,-268,-3,1.94],[26.588,-6.832,-245,-3,2.219],
  [23.698,-6.832,-193,-2,1.958],[20.007,-6.829,-117,-2,1.316],
  [17.453,-6.828,-99,-2,1.732],[14.23,-6.65,-137,-3,1.953],
  [12.516,-4.637,-178,0,1.719],[12.473,-1.469,-190,1,1.748],
  [12.646,2.344,-211,-1,2.228],[12.606,5.004,-223,-2,1.985],
  [11.681,6.596,-183,-1,1.688],[9.36,6.86,-148,0,1.661],
  [6.181,6.852,-141,-4,1.98],[1.718,6.817,-132,-5,2.012],
  [-1.932,6.839,-104,-2,1.684],[-4.767,6.827,-57,0,1.543],
  [-7.772,6.827,-4,0,1.65],[-10.319,6.834,17,-2,1.889],
  [-14.728,6.833,80,-4,2.157],[-17.64,6.334,72,-4,2.112],
  [-19.125,3.132,44,-3,2.55],[-19.197,-1.631,6,-3,2.127],
  [-19.331,-5.326,-37,-1,1.991],[-19.376,-8.741,-58,0,1.646],
  [-19.427,-11.951,-82,1,1.291],[-19.366,-14.519,-91,-2,1.515],
  [-19.354,-17.338,-54,-4,2.035],[-19.302,-22.971,-18,-3,2.37],
  [-19.26,-27.52,8,-5,2.125],[-19.173,-31.776,-25,-3,2.156],
  [-18.678,-34.449,-61,-3,1.998],[-16.272,-35.666,-86,-3,2.104],
  [-11.057,-35.788,-90,-3,2.528],[-6.33,-35.851,-87,-3,2.426],
  [.671,-35.93,-74,-3,2.39],[5.711,-35.835,-93,2,2.015],
  [8.541,-35.835,-90,6,1.505],[10.438,-35.835,-90,6,1.4]
]

export function eastTrip(depot){
  const curve=new CatmullRomCurve3(stops.map(([x,z])=>{
    const [a,b]=E(x,z)
    return new Vector3(a,0,b)
  }))
  const n=24
  curve.arcLengthDivisions=n*(stops.length-1)
  const distances=curve.getLengths(),length=distances.at(-1)
  const route=curve.getSpacedPoints(Math.ceil(length/1.19)).map(p=>[p.x,p.z])
  // Gaze and walking speed are tied to distance, so pausing or taking
  // over never lets a timed camera continue on without the player.
  const marks=stops.map(([,,yaw,pitch,pace],i)=>[distances[n*i],E.a+yaw*DEG,pitch*DEG,pace])
  function sample(left,col){
    const d=clamp(length-left,0,length)
    let i=1
    while(i<marks.length-1&&d>marks[i][0])i++
    const a=marks[i-1],b=marks[i]
    return lerp(a[col],b[col],smooth((d-a[0])/(b[0]-a[0])))
  }
  const pace=(i,left)=>sample(left,3)
  // Average the neighbouring 3 m of sight lines, keeping the yaw
  // unwrapped through the turn at the end of the pickup corridor.
  function gaze(left,col){
    let total=0
    for(let k=-3;k<=3;k++)total+=sample(left+k*.5,col)*(4-Math.abs(k))
    return total/16
  }
  function glance(left,drive){
    drive.gaze=gaze(left,1)
    drive.tiltTo=gaze(left,2)
    drive.closeUp=8+6*smooth((2.326-drive.slow)/1.05)
  }
  const last=marks.at(-1)
  return {...depot,label:'东门漫步 · 快递服务中心',route,pace,glance,
    initialYaw:marks[0][1],initialPitch:marks[0][2],target:route.at(-1),yaw:last[1],pitch:last[2]}
}
