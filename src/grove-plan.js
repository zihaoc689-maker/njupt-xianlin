import {serviceCenter as F,training,tilt} from './blocks.js'
import {curve,smooth,frame,pt,middle,dist} from './math.js'
import {chain} from './route-profile.js'
import {M} from './mesh.js'

// Local axes follow the service centre wall. Moving west (decreasing u)
// puts the open meadow on the right and the foot of Dingshan on the left.
// Use the observed order of the bends and the survey's two fixed junctions.
// Distances between them are estimates, not a surveyed pedestrian map.
export const groveAxis=F
export const walkWidth=2.24
export const groveEntry=[-45.616,19.647]
export const cornerU=F.local(...training(30,0))[0]
export const westU=F.local(...training(-38,0))[0]
export const courtV=17.212
export const groveExit=[-199.512,17.212]
const controls=[groveEntry,[-57.4,19.647],[-61,19.452],[-75.211,14.286],[-83.14,14.44],
  [-104.185,20.112],[-109.863,21.683],[-117.24,21.683],[-172.443,21.683],
  [-180.726,21.683],[-186.922,20.764],[-193.834,17.212],groveExit]
const line=curve(controls.map(p=>F(...p)),false,3)
export const groveLine=chain(line)
// One centreline for the earth cut, lamp bases, tree rows, drainage and
// camera. Interpolate in local u so a verge cannot cut inside a bend.
const profile=line.map(p=>F.local(...p))
export function vergeAt(x){
  if(x>=profile[0][0])return profile[0][1]
  for(let i=1;i<profile.length;i++){
    const [a,b]=profile[i-1],[c,d]=profile[i]
    if(x>=c)return b+(d-b)*(a-x)/(a-c)
  }
  return profile.at(-1)[1]
}

// The narrower western drive runs along the back of the two laboratory
// wings. Its centre stays aligned with the established campus intersection.
const asphalt=[training(-146,-25.481),F(westU,16.78),F(cornerU,courtV)]
export const labStreet=chain(asphalt)
export const vergeFrame=(x,v=0)=>labStreet(labStreet.project(...F(x,17)),v)

// Both stair towers face the same lawn, on the diagonal between the
// two perpendicular wings. Their outer jambs meet the two back corners.
export const computingWings=[
  [frame(...pt(724,1609),tilt+Math.PI),61.3,22.4,-1],
  [frame(...pt(762,1485),tilt-Math.PI/2),58.6,20.6,1]
]
const corners=computingWings.map(([f,w,d,s])=>f(s*w/2,-d/2))
export const diagonal=middle(...corners)
export const towerWidth=11.448
export const spanLength=dist(...corners)-2*towerWidth
export const towerFace=s=>diagonal.sub(s*(spanLength+towerWidth)*.5,-.135)

function mow(site){
  const corners=[-303,-31].flatMap(x=>[-45,83].map(z=>F(x,z)))
  const X=corners.map(p=>p[0]),Z=corners.map(p=>p[1])
  const cut=(x,z,h)=>{
    const [u,v]=F.local(x,z)
    if(u< -301||u> -33||v< -42||v>80)return h
    const edge=vergeAt(u)+6.76+11.86*smooth((-u-184)/20)
    const blend=smooth((u+301)/11)*smooth((-33-u)/17)
    const side=Math.max(0,v-edge)
    const bank=.493*side*smooth(side/14)
    return h-blend*Math.max(0,h-bank)
  }
  ;(site.terrainCuts??=[]).push([Math.min(...X),Math.max(...X),Math.min(...Z),Math.max(...Z),cut])
}

// Individual pours follow the bends. The top and both visible edges have
// the same mitres. The concrete stands 8 cm proud of the grass.
function poured(b){
  const at=groveLine,w=walkWidth/2,end=at.lengthM
  const v=(s,d,y)=>{const g=at(s,d);return [g.x,y,g.z]}
  const seams=[0]
  for(let i=1;seams.at(-1)<end-4.94;i++)seams.push(seams.at(-1)+3.53+.363*Math.sin(4.72*i))
  seams.push(end)
  for(let j=1;j<seams.length;j++){
    const a=seams[j-1],c=seams[j],cuts=at.cuts(a,c)
    const color=[0xbdbab1,0xbab8b1,0xbcbab4,0xbebbb6,0xbab9b4][j%5]
    for(let i=1;i<cuts.length;i++){
      const s=cuts[i-1],t=cuts[i],y=-.036
      const A=v(s,-w,y),B=v(s,w,y),C=v(t,w,y),D=v(t,-w,y)
      b.quad(A,B,C,D,color,M.groveWalk,[-1,s,1,s,1,t,-1,t])
      b.quad(A,D,v(t,-w,-.164),v(s,-w,-.164),0x8c8576,M.rock)
      b.quad(C,B,v(s,w,-.164),v(t,w,-.164),0x8c8576,M.rock)
      for(const side of [-1,1]){
        const l=side*(w+.003),r=side*(w+.057)
        b.quad(v(s,Math.min(l,r),-.091),v(s,Math.max(l,r),-.091),v(t,Math.max(l,r),-.091),v(t,Math.min(l,r),-.091),0x9a855f,M.winterSward)
      }
    }
    if(j>1)b.near(62,()=>{
      const g=at(a)
      b.cub(g,0,-.038,0,.022,.009,w*2-.018,0x908b82,M.curb)
      b.cub(g,.012,-.038,0,.009,.008,w*2-.018,0xd0cdc2,M.curb)
    })
  }
}
export function groveRoads(site,road){
  // Longitudinal parking extends the north edge of the through lane.
  const west=road('',5.276,asphalt,0)
  west.finish=0x686966
  west.flush=true
  west.survey=()=>true
  const brick=road('',4.13,[F(cornerU,courtV),F(-228.24,courtV)],0,'path')
  brick.draw=b=>{
    const len=-228.24-cornerU,g=F.sub(cornerU+len/2,courtV)
    b.floor(g.x,-.036,g.z,len,brick.width,0xbca786,g.a,M.courtBrick)
    for(let s of [-1,1])b.cub(g,0,-.095,s*(brick.width/2-.092),len,.123,.184,0xbab5aa,M.curb)
  }
  const apron=road('',7.328,[F(-228.24,courtV),F(...groveExit)],0)
  apron.flush=apron.slabs=true
  apron.survey=()=>true
  const walk=road('林间小路',walkWidth,line,0,'path')
  walk.draw=poured
  const strip=site.grove={walk,brick,apron,west,at:groveLine,trees:[],hedges:[],lamps:[],fixtures:[],parked:[],cycles:[],doors:[],shade:[]}
  // Reserve the sight lines before general planting. The rear of the field
  // remains open, with a stand of plane trees on the far side.
  for(const [x,z,w,d] of [[-128,-7.91,146,87],[-249.3,12,101,50],[-360.8,12.41,122,37.34]])
    site.reserve(...F(x,z),w,d,F.a)
  strip.swale=swale(site,-119.7,32,false)
  strip.meadow=swale(site,-180.06,60,true)
  mow(site)
  return strip
}

// A grass-lined hollow follows the inside of the first bend. Interpolating
// between consecutive sections keeps the walking surface on the same slope
// as the faces, including the two shallow run-outs.
function swale(site,start,count,field){
  const rows=[],rim=field?1.763:.983
  const section=field?[[-rim,0],[-1.19,.14],[-.36,.37],[.298,.389],[1.156,.174],[rim,0]]:
    [[-rim,0],[-.72,.085],[-.204,.343],[.187,.354],[.729,.093],[rim,0]]
  for(let i=0;i<=count;i++){
    const x=start+i*1.4,z=vergeAt(x)+(field?-6.46+.437*Math.cos(i*.211):3.16+.223*Math.sin(i*.421))
    const t=smooth(Math.min(i,count-i)/(field?5.36:2.81))*(field?.94+.116*Math.sin(i*.297):1)
    const row=section.map(([v,h])=>[x,z+v,-.118-h*t])
    rows.push(row)
    if(!i)continue
    const prev=rows[i-1],a=prev[0][1],b=row[0][1]
    const slab=site.platform(...F(x-.7,(a+b)/2+rim),1.40002,2*rim+Math.abs(a-b),F.a,0)
    slab.stack=(wx,wz)=>{
      const [u,v]=F.local(wx,wz),f=1-(x-u)/1.4,d=v-a-f*(b-a)-rim
      if(Math.abs(d)>rim)return 0
      const k=section.findIndex(([s],k)=>k>0&&s>=d)
      const w=(d-section[k-1][0])/(section[k][0]-section[k-1][0])
      const low=prev[k-1][2],high=row[k][2]
      return f+w<1?low+(row[k-1][2]-low)*f+(prev[k][2]-low)*w:
        high+(prev[k][2]-high)*(1-f)+(row[k-1][2]-high)*(1-w)
    }
  }
  const xyz=([u,v,h])=>{const [x,z]=F(u,v);return [x,h,z]}
  const hole=[...rows.map(r=>r[0]),...rows.map(r=>r.at(-1)).reverse()].map(([x,z])=>F(x,z))
  return {rows,hole,draw(b){
    for(let i=1;i<rows.length;i++)for(let j=0;j<5;j++){
      const a=rows[i-1],c=rows[i]
      for(const tri of [[a[j],a[j+1],c[j]],[a[j+1],c[j+1],c[j]]])
        b.tri(...tri.map(xyz),0x96b96a,M.grass)
    }
  }}
}
