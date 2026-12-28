import {taoyuan} from './blocks.js'
import {pt,DEG,frame,dist,offset,lerp,smooth,clamp} from './math.js'

// Survey stations in metres along the existing centreline. Right is positive
// in the direction of travel. Interpolate the perpendicular *mitres*, not just
// the heading, so paint, parked wheels and barriers all follow the same bend.
export function chain(line){
  const right=offset(line,1),m=[0]
  for(let i=1;i<line.length;i++)m.push(m.at(-1)+dist(line[i-1],line[i]))
  function at(d,v=0){
    let i=1
    while(i<m.length-1&&m[i]<d)i++
    const t=(d-m[i-1])/(m[i]-m[i-1])
    const p=line[i-1].map((x,k)=>lerp(x,line[i][k],t))
    const n=right[i-1].map((x,k)=>lerp(x,right[i][k],t)-p[k])
    return frame(p[0]+n[0]*v,p[1]+n[1]*v,Math.atan2(n[0],n[1]))
  }
  at.project=(x,z)=>{
    let best=Infinity,station=0
    for(let i=1;i<line.length;i++){
      const [u,v]=line[i-1],dx=line[i][0]-u,dz=line[i][1]-v
      const t=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz))
      const q=(u+t*dx-x)**2+(v+t*dz-z)**2
      if(q<best){best=q;station=lerp(m[i-1],m[i],t)}
    }
    return station
  }
  // Each returned interval stays in one centreline segment.
  at.cuts=(a,b)=>[a,...m.filter(t=>a+.001<t&&t<b-.001),b]
  at.lengthM=m.at(-1)
  return at
}

export function planSouthRide(site){
  const roads=site.streets,deck=roads.find(r=>r.type==='bridge')
  const main=roads.find(r=>r.name==='鼎山东路'&&r.width===10.4)
  const gate=roads.find(r=>r.name==='南门'&&r.path[0][0]>0)
  const p=pt(1519,2852),c=frame(...p)
  const squareIsland=roads.find(r=>r.type==='round'&&dist(pt(1468,1522),r.path[0])<20)
  const island=roads.find(r=>r.type==='round'&&dist(p,r.path[0])<20)
  const bridge=chain(deck.path),east=chain([...main.path].reverse())
  const south=chain([...gate.path].reverse())
  const ring=(angle,R=16.4)=>{
    const a=angle*DEG
    return frame(p[0]+Math.cos(a)*R,p[1]+Math.sin(a)*R,Math.PI/2-a)
  }
  const branch=(u,v)=>chain(roads.find(r=>dist(r.path[0],pt(u,v))<.01).path)
  const juSouth=branch(1392,2000),juCourt=branch(1420,1906),fieldRoad=branch(1456,1787)
  roads.find(r=>dist(r.path[0],pt(1392,2000))<.01).finish='service'
  const route=site.southRide={bridge,east,south,ring,c,deck,main,gate,island,squareIsland,juSouth,juCourt,fieldRoad,
    parking:[],dividers:[],trees:[],humps:[],furniture:[],plantings:[],cycles:[],cones:[],kerbParking:new Set()}
  // Along the riding direction the hill is on the left. Each parking
  // pocket leaves a clear pedestrian strip behind it. Interrupt pockets
  // at the footpaths down the hill, crossings, gates and side streets.
  const recesses=[[43,60.62],[73.55,108],[123,132],[151,225],[239,272],[285,295],
    [322,361],[379,414],[461,496],[508,552],[574,614],[637,687],[718,730],[964,980],[1007,1019],[1033,1046],[1074,1082],[1094,1124.43],[1139,1157.87]]
  const right=[[458,490],[508,546],[574,615],[635,684],[720,729],[955,976],[1012,1047],[1076,1122]]
  const dingSouth=roads.find(r=>r.name==='鼎山南路')
  dingSouth.survey=(x,z)=>x>=-3.9&&x<east(540).x+3
  const libraryLine=frame(...pt(1279,2189)).sub(1.43,0)
  const walk=(u,v=0)=>libraryLine.sub(u,v)
  walk.cuts=(a,d)=>[a,d]
  dingSouth.recess=(x,z,side)=>{
    if(side>0)return 0
    const [u]=libraryLine.local(x,z)
    return 1.13*Math.max(...[[-37.13,-18.24],[11.38,31.24]].map(([a,d])=>smooth((Math.min(u-a,d-u)+4.2)/3.75)))
  }
  route.dingSouth=dingSouth
  route.libraryLine=walk
  deck.survey=()=>true
  deck.coping=(x,z)=>.151*smooth((x-36)/6)*smooth((172-x)/11)
  island.survey=()=>true
  squareIsland.survey=()=>true
  main.survey=()=>true
  const youth=roads.find(r=>r.name==='青春路')
  youth.survey=()=>true
  for(let r of roads){
    if(r.width===4.1&&r.path.some(p=>dist(p,taoyuan(62,-62.76))<.01||dist(p,taoyuan(-25,-62.76))<.01))r.survey=()=>true
  }
  route.youth=youth
  const fieldWay=roads.find(r=>r.width===7.3&&r.name==='鼎山东路')
  fieldWay.survey=()=>true
  route.fieldWay=fieldWay
  gate.survey=(x,z)=>z<south(27).z
  main.apron=(x,z)=>{
    if(!main.survey(x,z)||z>east(54).z||z<east(517).z)return 6
    const t=east.project(x,z)
    if(east(t).local(x,z)[1]>0)
      return Math.min(6,Math.abs(t-61.311)-3.46,Math.abs(t-168.692)-3.274,Math.abs(t-110)-5.02,Math.abs(t-496.9)-4.827)
    return 6
  }
  main.recess=(x,z,side)=>{
    // The original road polyline runs south, hence the reversed sign.
    if(!main.survey(x,z))return 0
    const d=east.project(x,z)
    return 1.13*Math.max(0,...(side<0?right:recesses).map(([start,end])=>smooth((Math.min(d-start,end-d)+4.2)/3.75)))
  }
  route.recesses=recesses
  route.rightRecesses=right
  return route
}
