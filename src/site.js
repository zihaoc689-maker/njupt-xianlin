import {lakes,spitOutline,spitY} from './basins.js'
export {lakes}
import {playableBorder} from './perimeter.js'
import {walkHeight} from './pavement.js'
import {Landform} from './landform.js'
import {X,Z,pt,pts,arc,curve,offset,middle,dist,frame,clamp,smooth,Grid,contains,segmentDistance} from './math.js'

export const boundary=pts(177,1070,625,809,1087,530,1439,375,1456,387,1676,807,1751,977,1810,1152,1837,1267,1836,1362,1813,1463,1628,2135,1614,2240,1614,2430,1642,2562,1695,2677,1847,2904,1451,3052,1092,3196,689,3309,723,2424,718,2268,682,2111,484,1722)
export const walkBoundary=playableBorder(boundary)
// The profile vanishes at each hill's foot. The same continuous surface drives
// the terrain mesh, camera, stairs, walking, planting and the map's contours.
const peaks=[
  [1142,1665,266,237,43],[1236,1707,143,191,8.4],[1107,1529,148,107,5.8],
  [1296,2433,105,247,10.7],[1311,2268,72,73,6.8],[1324,2586,95,104,4.8],
  [777,2434,57,318,8],[782,2944,23,63,3],[783,3200,82,42,5]
].map(([u,v,w,d,h])=>[X(u),Z(v),w*.64,d*.64,h])
function relief(x,z) {
  let y=0
  for(let i=0;i<peaks.length;i++){
    const p=peaks[i],dx=(x-p[0])/p[2]
    if(dx<=-1||dx>=1)continue
    const dz=(z-p[1])/p[3],r=1-dx*dx-dz*dz
    if(r>0)y+=r*r*p[4]
  }
  return y
}
const landings=[[1142,1656,6.8,16],[1293,2253,5.6,12]].map(([u,v,flat,blend])=>{
  const p=pt(u,v);return [...p,flat,blend,relief(...p)]
})
function naturalHeight(x,z){
  let y=relief(x,z)
  // Steeper rock face opposite the west entrances. This is the source
  // relief, before grading the full road and both footways.
  if(x< -223&&x> -267&&z< -173&&z> -482){
    const rise=smooth((-x-226.665)/12.283)*smooth((x+267)/18)
    const stretch=smooth((-z-173)/49)*smooth((z+482)/55)
    y=Math.max(y,(6.416+.672*Math.cos(.07*z)+.348*Math.sin(.093*z-.417*x))*rise*stretch)
  }
  if(y>0){
    for(const t of landings){
      const a=x-t[0],b=z-t[1]
      if(a*a+b*b<t[3]*t[3])return t[4]+(y-t[4])*smooth((Math.sqrt(a*a+b*b)-t[2])/(t[3]-t[2]))
    }
  }
  return y
}
function rect(x,z,w,d,angle) {
  return {x,z,w:w*.5,d:d*.5,c:Math.cos(angle),s:Math.sin(angle),angle}
}
function index(grid,r,pad) {
  const c=Math.abs(r.c), s=Math.abs(r.s)
  grid.add(r.x,r.z,c*r.w+s*r.d+pad,s*r.w+c*r.d+pad,r)
}
export function inRect(x,z,r,pad=0) {
  const dx=x-r.x, dz=z-r.z
  return Math.abs(dx*r.c-dz*r.s)<=r.w+pad && Math.abs(dx*r.s+dz*r.c)<=r.d+pad &&
    (!r.rim||(x-r.rim.x)**2+(z-r.rim.z)**2<=(r.rim.radius+pad)**2)
}
export function nearLake(x,z) {return x>18 && z>-170 && z<57}
export function inLake(x,z){return nearLake(x,z) && (contains(lakes[0],x,z)||contains(lakes[1],x,z))}
function onSpit(x,z){
  return x>25.48&&x<44&&z< -118&&z> -150&&contains(spitOutline,x,z)
}
export class Site {
  solids=new Grid()
  surfaces=new Grid()
  reserved=new Grid()
  roads=new Grid()
  footprints=[]
  streets=[]
  outside=[]
  squares=[]
  gardens=[]
  tracks=[]
  treeMap=[]
  limits=boundary
  playable=walkBoundary
  objects=[]
  lights=[]
  signs=[]
  platforms=[]
  rooms=[]
  hallFloors=[]
  corridors=new Grid()
  pads=[]
  constructor(){
    for(const shape of [walkBoundary,...lakes]){
      for(let i=0;i<shape.length;i++){
        let a=shape[i],b=shape[(i+1)%shape.length],f=middle(a,b)
        this.block(f.x,f.z,dist(a,b)+.12,.18,f.a,shape===walkBoundary?'edge':'shore',1)
      }
    }
  }
  block(x,z,w,d,a=0,kind='wall',height=8,base=-1){
    const r=Object.assign(rect(x,z,w,d,a),{kind,height,base})
    index(this.solids,r,2)
    this.objects.push(r)
    if(kind==='building') this.footprints.push(r)
    return r
  }
  pole(x,z,radius,kind='tree',height=6,base=-1){
    const r={x,z,radius,kind,height,base}
    this.solids.add(x,z,radius+2,radius+2,r)
    this.objects.push(r)
    return r
  }
  reserve(x,z,w,d,a=0){
    const r=rect(x,z,w,d,a)
    index(this.reserved,r,5)
    return r
  }
  clear(x,z,pad=.5) {
    return !this.reserved.at(x,z).some(r=>inRect(x,z,r,pad)) && !this.blocked(x,z,pad) && !this.roadAt(x,z,pad)
  }
  road(path,width,type='path',name='',walk=0){
    const road={path,width,type,name,walk}
    this.streets.push(road)
    for(let i=1;i<path.length;i++){
      const [x,z]=path[i-1],dx=path[i][0]-x,dz=path[i][1]-z
      const s={x,z,dx,dz,inv:1/(dx*dx+dz*dz||1),radius:width/2+walk,road}
      this.roads.add(x+dx/2,z+dz/2,Math.abs(dx)/2+s.radius+9,Math.abs(dz)/2+s.radius+9,s)
    }
    return road
  }
  fromEdge(x,z,seg){
    const p=seg.road.promenade
    if(p&&z<=seg.z&&z>=seg.z+seg.dz){
      return Math.max(seg.x-seg.radius-x,x-(p.edge?p.edge(z):p.right))
    }
    const edge=segmentDistance(x,z,seg)-seg.radius
    return seg.road.endX===undefined?edge:Math.max(edge,x-seg.road.endX)
  }
  roadAt(x,z,pad=0,skip=null){
    const list=this.roads.at(x,z)
    for(const seg of list)if(seg.road!==skip && this.fromEdge(x,z,seg)<pad)return seg.road
    return null
  }
  plaza(x,z,w,d,a=0,type='pavers'){
    const r=this.reserve(x,z,w,d,a)
    r.type=type; this.squares.push(r)
    return r
  }
  platform(x,z,w,d,a,top,low=top,steps=0,profile=null){
    const r=Object.assign(rect(x,z,w,d,a),{low,top,steps,profile})
    index(this.surfaces,r,.5)
    this.platforms.push(r)
    return r
  }
  grade(){
    this.land=new Landform(this,naturalHeight)
  }
  elevation(x,z){
    return this.land?this.land.at(x,z):naturalHeight(x,z)
  }
  ground(x,z,feet=Infinity){
    if(onSpit(x,z))return spitY(x)
    let max=this.elevation(x,z)
    for(const p of this.surfaces.at(x,z)){
      if(!inRect(x,z,p))continue
      // A floor can be reached below the library staircase, or on top.
      // Map landings and routing default to its highest walkable surface.
      if(p.overpass&&feet<1.36&&p.overpass.soffit(x,z)>0)continue
      if(p.stack)return p.stack(x,z,feet)
      if(p.profile){max=Math.max(max,p.profile(x,z));continue}
      let t=clamp(.5-((x-p.x)*p.s+(z-p.z)*p.c)/(2*p.d))
      if(p.steps)t=Math.ceil(t*p.steps)/p.steps
      max=Math.max(max,p.low+(p.top-p.low)*t)
    }
    return max
  }
  // Keep the shoes in contact with the finish of each surface. Small level
  // differences between adjoining paving materials prevent depth flicker.
  floor(x,z,feet=Infinity){
    const g=this.ground(x,z,feet),hill=this.elevation(x,z)
    if(g<0||onSpit(x,z))return g
    if(g>hill+.001)return g
    let surface=hill-.116
    if(this.outerFinish&&((z>71&&x> -114&&x<105)||(x>395&&z< -1000&&z> -1150)))surface=Math.max(surface,this.outerFinish(x,z))
    if(hill<.07){
      for(const a of this.reserved.at(x,z))if(a.type&&inRect(x,z,a)&&(!a.taper||a.taper(x,z)))surface=Math.max(surface,a.type==='slab'?-.047:-.057)
    }
    for(const seg of this.roads.at(x,z)){
      const edge=this.fromEdge(x,z,seg),road=seg.road
      if(edge>(road.edging||0))continue
      if(road.promenade){
        if(z<=seg.z&&z>=seg.z+seg.dz)surface=Math.max(surface,road.promenade.level)
      }
      else if(road.type==='trail')surface=Math.max(surface,hill-.036)
      // A descending path crosses ground zero before its paving meets
      // the lower walk. Preserve the last few centimetres of the slope.
      else if(road.type==='path')surface=Math.max(surface,-.036+(road.rise?.(x,z)??0))
      else surface=Math.max(surface,edge> -road.walk?walkHeight(this.ramps,x,z):.006)
    }
    return surface
  }
  blocked(x,z,rad=.35,y=0,camera=false) {
    const list=this.solids.at(x,z)
    for(let i=0;i<list.length;i++){
      const b=list[i]
      if(camera && (b.kind==='edge'||b.kind==='shore'||b.kind==='light'||b.height<y-rad||b.base>y+rad))continue
      if(!camera && (b.base>y+1.7||b.belowFlight&&y>=1.36))continue
      if(b.radius){
        if((x-b.x)**2+(z-b.z)**2<(rad+b.radius)**2)return b
      }else if(inRect(x,z,b,rad))return b
    }
    return null
  }
  // Test the volume above a potential tree or lamp. Walking underneath
  // remains legal, independently of whether a post would hit the soffit.
  covered(x,z,pad=0,top=10){
    return this.solids.at(x,z).some(o=>o.base>1&&o.base<top&&o.w&&inRect(x,z,o,pad))
  }
  valid(x,z,r=.38,feet=Infinity) {
    return contains(walkBoundary,x,z)&&!inLake(x,z)&&!this.blocked(x,z,r,this.ground(x,z,feet))
  }
  inTeachingHall(x,z){
    for(const zone of this.corridors.at(x,z))if(inRect(x,z,zone))return true
    return false
  }
  roomAt(x,z,pad=0){
    for(const r of this.rooms)if(inRect(x,z,r,pad))return r
    for(const r of this.corridors.at(x,z))if(inRect(x,z,r,pad))return r
  }
  bikeSurface(x,z,pad=.12,feet=Infinity){
    if(onSpit(x,z)||this.roomAt(x,z,pad+.12))return false
    for(const stair of this.surfaces.at(x,z))if(stair.steps&&inRect(x,z,stair,pad)&&!(stair.overpass&&feet<1.36&&stair.overpass.soffit(x,z)>0)&&(!stair.profile||stair.profile(x,z)>0))return false
    return true
  }
  canRide(x,z,a,feet=Infinity){
    const dx=Math.sin(a),dz=Math.cos(a)
    for(const u of [-1.02,-.48,0,.54]){
      const q=x+dx*u,t=z+dz*u,g=this.ground(q,t,feet)
      if(this.blocked(q,t,u===0?.325:.21,g))return false
      if(!this.bikeSurface(q,t,.12,feet))return false
    }
    return true
  }
  safe(x,z,r=.46,accept=null,feet=Infinity){
    const legal=(u,v)=>this.valid(u,v,r,feet)&&(!accept||accept(u,v))
    if(legal(x,z))return [x,z]
    // A stand-up or saved ground-level view carries an explicit layer.
    // A few millimetres of shoulder clearance beside a pillar or a parked
    // bicycle must not send the player onto the deck above the passage.
    if(Number.isFinite(feet)){
      const y=this.ground(x,z,feet)
      for(let j of [.022,.066,.148,.267,.42,.63,.86,1.15,1.53,1.97,2.5,3.2,4,5.25,6.5,8.25]){
        const count=Math.max(12,Math.ceil(16*j))
        for(let k=0;k<count;k++){
          const a=k*2*Math.PI/count,u=x+Math.cos(a)*j,v=z+Math.sin(a)*j
          if(Math.abs(this.ground(u,v,feet)-y)<.416&&legal(u,v))return [u,v]
        }
      }
    }
    for(let j=.5;j<=72;j+=.62){
      for(let a=0;a<6.284;a+=.65/j){
        let u=x+Math.cos(a)*j,v=z+Math.sin(a)*j
        if(legal(u,v))return [u,v]
      }
    }
    if(accept)return null
    throw Error('无法找到可通行的落脚点')
  }
  move(p,dx,dz,rad=.33){
    let x=p.x+dx,z=p.z+dz
    for(let k=0;k<3;k++){
      let hit=false
      for(const b of this.solids.at(x,z)){
        if(b.base>p.y+1.65||b.belowFlight&&p.y>=1.36)continue
        const u=x-b.x,v=z-b.z
        if(b.radius){
          const rr=b.radius+rad, d2=u*u+v*v
          if(d2>=rr*rr)continue
          const t=rr/Math.sqrt(Math.max(.000001,d2))
          x=b.x+u*t;z=b.z+v*t
        }else{
          const lx=u*b.c-v*b.s,lz=u*b.s+v*b.c
          const sx=b.w+rad-Math.abs(lx),sz=b.d+rad-Math.abs(lz)
          if(sx<=0||sz<=0)continue
          if(sx<sz){
            const n=lx<0?-sx:sx
            x+=b.c*n;z-=b.s*n
          }else{
            const n=lz<0?-sz:sz
            x+=b.s*n;z+=b.c*n
          }
        }
        hit=true
      }
      if(!hit)break
    }
    const g=this.ground(x,z,p.y)
    if(g>p.y+.42||inLake(x,z)||!contains(walkBoundary,x,z))return false
    p.x=x;p.z=z
    return true
  }
  cameraRange(from,direction,limit){
    for(let t=.12;t<limit;t+=.105){
      const x=from.x+t*direction.x,y=from.y+t*direction.y,z=from.z+t*direction.z
      const ceiling=this.patio?.soffit(x,z)||this.gymPass?.soffit(x,z)||this.standPass?.soffit(x,z)||this.eastPass?.soffit(x,z)||0
      if(this.activity?.stair?.occluded(x,y,z)||this.grove?.stair?.occluded(x,y,z)||y<this.ground(x,z,y<ceiling-.195?0:Infinity)+.2||this.blocked(x,z,.23,y,true))return Math.max(.08,t-.13)
    }
    return limit
  }
}
