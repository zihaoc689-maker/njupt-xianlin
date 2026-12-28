import {pts,offset,dist,curve,Grid,contains,segmentDistance} from './math.js'

import {E,eastWallStart} from './east-plan.js'
import {chain} from './route-profile.js'

// Reference line for the street, stop lines, flag lawn and the playable
// stretch outside the south gate. Positive stations run east, positive
// offsets south. Retain the north kerb and the two existing gate drives
// when extending the cross-section to the side street on the campus map.
const avenue=pts(421,3422,872,3277,1256,3157,1622,3010,2050,2835)
const axis=chain(offset(curve(avenue,false,2),14))
const origin=axis.project(0,129.5)
export const wenyuan=(t,v=0)=>axis(t+origin,v)
wenyuan.cuts=(a,d)=>axis.cuts(a+origin,d+origin).map(v=>v-origin)
wenyuan.local=(x,z)=>{
  let t=axis.project(x,z)-origin,v=0
  // Offsets interpolate the mitres rather than the tangent at just one
  // point. Refine in both coordinates so a far kerb follows the drawn line.
  for(let i=0;i<3;i++){
    const [a,b]=wenyuan(t,v).local(x,z)
    t+=a;v+=b
  }
  return [t,v]
}
export const streetProfile={near:-13,far:23.56,center:5.28,branch:-11.32,span:21.414}
const {far,near,center,branch,span}=streetProfile
// Striping stops short of the mouths of both gate drives.
wenyuan.striping=[
  wenyuan.cuts(-origin,-35.92).map(t=>wenyuan(t,center)()),
  wenyuan.cuts(44.14,axis.lengthM-origin).map(t=>wenyuan(t,center)())
]
export const streetLimits=[-86,76,30.82]
export function playableBorder(boundary){
  const [west,east,back]=streetLimits
  const at=(t,a,b)=>{
    const f=wenyuan(t),u=f.local(...a)[0],v=f.local(...b)[0]
    return a.map((x,k)=>x+(b[k]-x)*u/(u-v))
  }
  // Preserve the university property line separately, for the perimeter
  // fence, the road audit and the seven connections to the city.
  const i=boundary.findIndex(([x,z])=>x<0&&z>100)
  const p=at(east,boundary[i-1],boundary[i]),q=at(west,boundary[i],boundary[i+1])
  const far=wenyuan.cuts(west,east).reverse().map(t=>wenyuan(t,back)())
  // Allow walking round the double-sided lockers as far as the city
  // pavement. The two limits join the old fence beyond the pickup bay.
  const j=boundary.findIndex(eastWallStart)
  const pickup=[E(79.6,-26),E(67.8,0),E(56.8,23.8),E(51.34,35.49),E(38.38,34.234),E(28.56,28.21)]
  return [...boundary.slice(0,j+1),...pickup,...boundary.slice(j+1,i),p,...far,q,...boundary.slice(i+1)]
}

// Keep the through streets separate from the internal street index.
export function gateApproaches(site){
  const grid=new Grid(),lanes=[]
  const register=road=>{
    for(let i=1;i<road.path.length;i++){
      const [x,z]=road.path[i-1],[u,v]=road.path[i]
      const dx=u-x,dz=v-z,inv=1/(dx*dx+dz*dz)
      const radius=road.width/2+road.walk
      const seg={x,z,dx,dz,inv,radius,road}
      grid.add(x+dx/2,z+dz/2,Math.abs(dx)/2+radius+44,Math.abs(dz)/2+radius+44,seg)
      if(!road.from)lanes.push(seg)
    }
    return road
  }
  site.outside=[
    [far-near,14+center,avenue],
    [18,-2,pts(73,1090,329,933,614,776,1077,503,1517,315)],
    [17,-15,pts(1438,238,1711,817,1815,1075,1872,1305,1845,1472,1614,2304,1667,2630,1903,2980)],
    [17,3.4,pts(121,1010,528,1870,715,2237,651,3503)]
  ].map(([width,shift,ps])=>register({width,path:offset(curve(ps,false,2),shift),walk:2.24,type:'street'}))
  // The road opposite the gate meets Wenyuan obliquely, then turns
  // south. It also clips the trees and blocks beyond the walkable area.
  const path=[wenyuan(branch,far-3.539)(),wenyuan(branch,far+9.5)(),wenyuan(branch,far+14.127)(),[.733,189.374],[1.38,239.421],[1.42,628.31]]
  const spur=register({name:'文苑路对街支路',width:span,path,walk:2.38,type:'street',height:-.027})
  spur.striping=[path.slice(1)]
  site.outside[0].name='文苑路'
  site.outside[0].striping=wenyuan.striping
  site.outside.push(spur)
  site.southStreet=spur
  // Intersect each exit ray with the opposite street axis. A join exactly
  // at the road edge would leave two triangular gaps for oblique entries.
  site.approaches=[]
  for(const r of site.streets)for(const j of [0,-1]){
    const p=r.path.at(j),q=r.path.at(j===0?1:-2)
    if(contains(site.limits,...p))continue
    const len=dist(p,q),a=(p[0]-q[0])/len,b=(p[1]-q[1])/len
    let gap=56,to
    for(const g of lanes){
      const det=a*g.dz-b*g.dx
      if(Math.abs(det)<.0001)continue
      const u=g.x-p[0],v=g.z-p[1]
      const t=(u*g.dz-v*g.dx)/det,k=(u*b-v*a)/det
      if(t<=0||t>=gap||k<0||k>1)continue
      gap=t;to=g.road
    }
    if(!to)continue
    const at=d=>[p[0]+a*d,p[1]+b*d]
    site.approaches.push(register({from:r,to,name:r.name,path:[at(-.08),at(gap)],width:r.width,walk:r.walk,type:'approach'}))
  }
  site.outerFinish=(x,z)=>{
    let y=-.116
    for(const seg of grid.at(x,z)){
      const d=segmentDistance(x,z,seg)
      if(d>seg.radius)continue
      const approach=seg.road.type==='approach',walk=d>seg.road.width*.5
      const h=seg.road.height??-.021
      y=Math.max(y,approach?(walk?-.034:-.025):(walk?h-.021:h))
    }
    return y
  }
  site.outerRoadAt=(x,z,pad=0,skip=null)=>{
    for(const g of grid.at(x,z))if(g.road!==skip&&segmentDistance(x,z,g)<g.radius+pad)return g.road
    return null
  }
}
