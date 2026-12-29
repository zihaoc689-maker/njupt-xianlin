import {frame,pt,clamp,lerp} from './math.js'
import {southCourts,courtPlan,courtAxis} from './blocks.js'
import {E} from './east-plan.js'

// The soccer centre is the survey origin. Positive z runs down the
// straight towards Ju 21. Distances in the footage are estimates in metres.
export const track=frame(...pt(1581,1633))
export const [axis,northWall]=track.local(...southCourts(courtAxis,courtPlan.tennisStart))
export const half=courtPlan.walk/2+courtPlan.edging
export const east=axis+half,west=axis-half
export const foot=-128.42,treads=12,going=.362,landing=foot+treads*going
export const sole=.027,terrace=1.824,brick=.039
// Two flat gate thresholds. The footway loses the rise between them,
// away from the landings, and comes flush with the rubber at the track.
export const gate1=-115.29,gate2=-80.19
export const pathY=z=>brick+terrace*clamp((-z-84.7)/26.7)
export const edgeZ=(x,v=8.412)=>{
  const [,b]=E.local(...track(x,0))
  return (v-b)/Math.cos(E.a)
}
export const stairY=z=>lerp(sole,pathY(landing),clamp((z-foot)/(landing-foot)))
export const coverRuns=[[-59.68,10,4.81],[14.68,9,4.82]]
// The short east-west arm of Dingshan East Road overlooks the south
// bend. Its western junction is unchanged. Both ends of the rise are
// vertices of the road, its sidewalks and the stone bank.
export const juStart=-3.84,juCrest=30.72,juRise=1.134
export const juEdge=93.01,juBack=104.11,juToe=114.56
export const juSteps=7,juFoot=juEdge-.369*juSteps
export const juHeight=x=>juRise*clamp((x-juStart)/(juCrest-juStart))
export const juRoadY=x=>juHeight(x-track.x)
export const juPathY=(x,z)=>juRoadY(x)*clamp((juToe-(z-track.z))/(juToe-juBack))
