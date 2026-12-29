import {groveAxis as F,vergeAt,vergeFrame} from './grove-plan.js'
import {guidedWalk} from './guided-walk.js'
import {dist} from './math.js'

// Local u decreases towards Computer Science. Yaw 90° looks straight
// down the avenue, 0° faces the doors. Slow down for the side glances.
const path=(u,...view)=>[u,vergeAt(u),...view]
const drive=(u,...view)=>[...F.local(...vergeFrame(u,.461)()),...view]
const stops=[
  [52.43,26.447,69,1.5,2.57],[42.54,26.19,74,-2,3.064],
  [30.8,25.993,79,1.7,3.128],[22.737,25.746,67,5,2.61],
  [15.942,25.424,44,17,1.976],[9.526,25.237,28,10,2.384],
  [3.82,25.198,42,4,2.364],[-1.84,25.024,37,7,1.837],
  [-8.174,25.163,28,5,1.842],[-15.695,25.505,67,-1,2.47],
  [-29.34,25.641,85,-3,3.178],[-37.717,25.488,75,-3,2.927],
  [-42.536,24.967,55,-5,2.159],[-44.614,23.469,41,-6,1.835],
  [-45.619,20.897,58,-5,1.66],[-47.752,19.739,85,-4,2.167],
  path(-52.124,69,-6,1.872),path(-56.323,39,-6,1.615),
  path(-61.882,69,-3,2.17),path(-70.029,74,-2,2.746),
  path(-78.335,91,-3,2.416),path(-87.626,102,-3,2.621),
  path(-95.467,85,-3,2.44),path(-101.493,34,-2,1.736),
  path(-107.742,32,-1,1.827),path(-116.645,86,-3,2.882),
  path(-128.83,90,-4,3.246),path(-142.832,88,-3,2.876),
  path(-150.166,29,2,2.141),path(-156.525,33,2,2.265),
  path(-166.357,84,-3,2.841),path(-179.754,84,-4,2.913),
  path(-187.83,65,3,2.383),path(-193.233,53,6,1.924),
  path(-198.728,44,13,1.848),[-203.592,17.198,41,14,1.836],
  [-212.513,17.217,84,-2,2.228],[-218.576,17.28,37,13,1.881],
  [-222.925,17.31,29,9,1.646],[-230.111,17.368,79,-2,2.531],
  [-235.173,17.402,65,1,2.283],[-242.311,17.389,51,14,1.697],
  [-247.93,17.414,26,21,1.641],[-253.796,17.441,82,-2,1.971],
  [-259.583,17.224,128,-2,1.917],[-265.749,17.242,93,-3,2.566],
  [-281.265,17.331,85,-2,3.192],[-296.881,17.506,90,-3,3.327],
  [-303.267,17.653,74,1,2.45],drive(-310.695,42,11,1.786),
  drive(-316.382,51,10,1.946),drive(-323.752,105,4,2.563),
  drive(-328.216,129,13,2.227),drive(-336.814,18,4,1.684),
  drive(-342.156,33,8,1.853),drive(-350.307,35,25,1.721),
  drive(-355.679,32,27,1.635),drive(-363.853,86,-2,2.183),
  drive(-368.982,112,-1,2.171),drive(-374.254,119,-3,1.942),
  drive(-380.991,112,-3,1.918),drive(-387.62,83,-2,2.339),
  drive(-396.78,82,-2,1.84),drive(-400.244,82,-2,1.692)
]
export function groveTrip(depot){
  return guidedWalk(F,stops,depot,'林间漫步 · 计算机学科楼南侧')
}

// A bicycle's extra clearance in the 1.5 m navigation grid can disconnect
// the two sides of this 2.24 m path at the bend. When both ends are on this
// corridor, follow the same surveyed line without the tour's camera cues.
let centre
export function groveDirections(site,start,end,bike,clear){
  const [u,v]=F.local(...start),[x,z]=F.local(...end)
  if(x>u)return groveDirections(site,end,start,bike,clear)?.reverse()
  if(x< -403||u>64||x> -53||u< -196||u-x<24||Math.max(v,z)>29||Math.min(v,z)< -8)return
  centre??=groveTrip({}).route
  const onPath=p=>{
    const [a,b]=F.local(...p)
    // The service lane continues east beyond the first tour camera.
    // At the west end the paved forecourt is wider than the path.
    if(a>stops[0][0]&&Math.abs(b-25.683)<2.67)return 0
    let j=-1,d=a< -193?2.66:1.71
    for(let i=0;i<centre.length;i++){
      const r=dist(p,centre[i])
      if(r<d){d=r;j=i}
    }
    return j
  }
  // Turn out of the side drive in front of the clinic, keeping the
  // hatched unloading strip and the parking bays to either side.
  const fromDrive=Math.abs(u-49.397)<2.21&&v<24.86
  const first=fromDrive?onPath(F(46.823,26.29)):onPath(start),last=onPath(end)
  if(first<0||last<=first)return
  const line=[start]
  if(fromDrive){
    for(const [a,b] of [[49.397,20.238],[49.154,23.521],[48.217,25.481]]){
      if(b>v+.62)line.push(F(a,b))
    }
  }
  // Retain detail through the tight turn out of the parking area.
  for(let j=first+1;j<last;j++){
    const q=centre[j]
    if(j%3!==0&&Math.abs(F.local(...q)[0]+44.614)>5.86)continue
    if(dist(line.at(-1),q)>.68&&dist(q,end)>.68)line.push(q)
  }
  line.push(end)
  for(let i=1;i<line.length;i++){
    if(!clear(site,line[i-1],line[i],bike?.82:.415,bike))return
  }
  return line
}
