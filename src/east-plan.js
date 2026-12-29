import {frame,pt,X,Z} from './math.js'

// Street coordinates in metres. +u is outbound on 战邮路, +v points to the
// post-box gallery. The centreline still meets the original campus survey
// at both ends. Stations between the five camera runs are estimates.
export const E=frame(...pt(1837,1317),Math.atan2(205,369)).sub(-44.94,0)
export const eastWallStart=([x,z])=>x===X(1837)&&z===Z(1267)
export const lane=-19, freight=-35.85, checkpoint=31.61, readerPitch=1.68
export const readerLine=i=>-5.96-readerPitch*i
export const lockerWall=E.sub(34.86,8.464,-Math.PI/2-E.a)
export const eastCrossing=E(-29.5,0)

export function eastApproach(road){
  road.survey=(x,z)=>E.local(x,z)[0]>-153
  road.brick=road.survey
  road.walkFinish=(x,z)=>road.survey(x,z)?0xb39781:undefined
  road.dark=true
  // Bring the brick footways down to the service strips and checkpoint.
  road.apron=(x,z)=>{
    const [u,v]=E.local(x,z)
    return Math.min(6,42-u,v<0?Math.abs(u+17)-2.4:Math.abs(u-13)-1.24)
  }
}
export function postalLanes(site){
  const drive=(w,...points)=>{
    const r=site.road(points,w,'street','',0)
    r.survey=()=>true
    r.finish=0xaca69c
    r.slabs=r.flush=true
    return r
  }
  const mail=drive(4.64,E(lane,0),E(lane,freight),E(lane,-63.46))
  const sorting=drive(4.92,E(lane,freight),E(24.5,freight))
  const west=drive(7.62,E(-47.8,0),E(-47.8,-63.86))
  const main=site.streets.find(r=>r.name==='战邮路')
  site.eastGate={main,mail,sorting,west,trees:[],arms:[],lanes:[],lockers:[],shade:[],parcels:[],rails:[],kerb:[]}
  // Keep random shrubs and parked cars out of the freight aisle and the
  // gate apron. The two groups of trees here have their own planting plan.
  for(const [x,z,w,d] of [[1,-28,108,58],[-6,12,97,22],[46,-1,37,44],[-34,-53,35,15]])
    site.reserve(...E(x,z),w,d,E.a)
}
