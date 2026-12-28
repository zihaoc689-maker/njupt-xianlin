import {lerp,smooth,TAU} from './math.js'

// Pedals and wheels have independent rotations. Choose a whole number
// of crank revolutions per circuit, leaving the high pedal in the same
// place on the next visit to the lighted circle.
export function crankAngle(a){
  if(a.stopAt==null)return a.travel/(.84*a.size)
  const coast=a.travel-a.start-a.speed*a.stopAt
  return .387+coast*TAU*Math.round(a.d/(.84*a.size*TAU))/a.d
}

// Positions in the bicycle frame, before scaling by the rider's height.
// The near rider puts one shoe down. The rider in the dark coat steps
// through the dropped frame, supports the bike, then remounts it.
export function mountPose(a){
  const t=a.halt
  if(t==null||t<=-2.391||t>=1.228)return null
  const foot=smooth((t+2.391)/.57)*(1-smooth((t-.561)/.667))
  const stand=a.stand?smooth((t+1.782)/.574)*(1-smooth((t-.046)/.552)):0
  const x=-.049*foot-.266*stand
  const y=.976-.095*foot
  const z=.193-.129*foot
  return {foot,stand,x,y,z,tilt:-.393+.18*foot+.048*stand}
}

export function ankle(pose,phase,s){
  const h=.431+s*.155*Math.cos(phase),v=.08-s*.155*Math.sin(phase)
  if(s<0){
    const f=pose.foot
    return [lerp(-.134,-.363,f),lerp(h,.096,f)+.059*Math.sin(f*Math.PI),lerp(v,.09,f)]
  }
  // Clear the crossbar before shifting the foot across the frame.
  const f=pose.stand,lift=Math.sin(f*Math.PI)
  const step=lerp(h,.71,smooth(f/.263))
  return [.134-.334*f,lerp(step,.096,smooth((f-.658)/.342)),lerp(v,-.107,f)-.075*lift]
}

