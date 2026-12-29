import {CatmullRomCurve3,Vector3} from 'three'
import {DEG,clamp,lerp,smooth} from './math.js'

export function guidedWalk(E,stops,depot,label){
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
  // unwrapped even when turning back through a narrow passage.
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
  return {...depot,label,route,pace,glance,
    initialYaw:marks[0][1],initialPitch:marks[0][2],target:route.at(-1),yaw:last[1],pitch:last[2]}
}
