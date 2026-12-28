import {wenyuan as w} from './perimeter.js'

// One 64 second cycle for vehicles and the heads at the two stop lines.
// Positive progress always means forward travel, in either direction.
export const signalPhase=t=>(t+4)%64
const lanes=[
  // Heading, lateral offset, model, start delay, arrival, m/s, acceleration time.
  [-1,1.47,'electric',.63,4.344,10.31,4.212],
  [1,14.314,'crossover',1.21,4.984,10.685,4.487],
  [1,10.423,2,6.684,1.931,10.272,4.828]
]
function position(car,phase){
  const t=phase<33?phase:phase-64
  const passed=t>car.release
  const s=passed?t-car.release:Math.max(0,-t-car.wait)
  const distance=car.speed*(s<car.ramp?s*s/(2*car.ramp):s-car.ramp/2)
  return car.stop+(passed?distance:-distance)
}

function lookAhead(p){
  if(!p||Math.abs(p.pos.x)>139||p.pos.z<37||p.pos.z>236)return null
  const {x,z}=p.pos,[u,v]=w.local(x,z),a=w(u).a
  const dx=p.vx||0,dz=p.vz||0
  return {u,v,du:dx*Math.cos(a)-dz*Math.sin(a),dv:dx*Math.sin(a)+dz*Math.cos(a),r:p.riding?1.22:.63}
}

export function streetFlow(){
  const fleet=lanes.map(([dir,v,key,release,wait,speed,ramp])=>({
    dir,v,key,release,wait,speed,ramp,stop:dir>0?-36.146:-25.933,progress:0,velocity:0
  }))
  let last
  function update(time,p){
    const dt=time-last,phase=signalPhase(time)
    const reset=!(dt>=0&&dt<=.75),walker=lookAhead(p)
    last=time
    for(const car of fleet){
      const {dir,v,stop}=car
      const schedule=position(car,phase),old=car.progress,previous=car.schedule
      const wrap=car.schedule!=null&&schedule<car.schedule-40
      // All re-entry is far outside the playable street, behind the
      // backdrop. A blocked car waits in view until its own lane clears.
      let goal=schedule
      if(reset)car.late=false
      if(!reset&&wrap&&old<142)car.late=true
      if(!reset&&car.late){
        if(old>179&&schedule< -130)car.late=false
        else if(old>179&&schedule>=-130)car.late=schedule<old
        if(car.late)goal=Math.max(old+car.speed*dt,schedule)
      }
      car.schedule=schedule
      const restart=reset||(!car.late&&old>142&&goal< -130)
      let u=restart?goal:old
      let velocity=restart?Math.min(car.speed,Math.abs(position(car,phase+.001)-goal)*1000):car.velocity
      // Stop before the zebra. Even after yielding for a long time a
      // vehicle must wait for the next green if it has not entered.
      if(!restart&&phase>=25.35&&u<=stop+.001)goal=Math.min(goal,stop)
      let limit=Infinity
      if(walker){
        const {u:x,v:z,du,dv,r}=walker
        // Predict occupation until the *rear* has cleared the crossing.
        // Do not brake with the zebra between the axles when the person
        // is still several metres from the carriageway.
        const gap=dir*x-u,buffer=3.251+r,margin=1.438+r
        const rate=Math.max(velocity-dir*du,.31)
        const until=Math.min(3.02,Math.max(0,(gap+buffer)/rate)+.281)
        const crossing=Math.abs(z-v)<margin||(z-v)*dv<0&&Math.abs(z-v)<margin+Math.abs(dv)*until
        if(!restart&&crossing&&gap> -2.42-r&&(gap>=buffer-.28||car.yielding)){
          limit=dir*x-buffer
        }else if(restart&&gap> -2.42-r&&crossing){
          u=dir*x-buffer
          velocity=0
        }
      }
      car.yielding=Number.isFinite(limit)||restart&&u<goal
      if(!restart&&dt>0&&goal===schedule&&limit===Infinity&&Math.abs(old-previous)<1e-5){
        // Unobstructed motion stays analytical, independent of render rate.
        velocity=(goal-u)/dt
        u=goal
      }else if(!restart&&dt>0){
        const n=Math.ceil(dt*72),step=dt/n
        for(let i=0;i<n;i++){
          const target=Math.min(car.speed,Math.sqrt(Math.max(0,6.37*(limit-u))))
          velocity=Math.min(target,velocity+step*car.speed/car.ramp)
          const next=Math.max(u,Math.min(u+step*velocity,limit,goal))
          if(next===u)velocity=0
          u=next
        }
      }
      car.velocity=velocity
      car.progress=u
      car.f=w(dir*u,v).sub(0,0,dir*Math.PI/2)
    }
    return fleet
  }
  return {update,fleet}
}
