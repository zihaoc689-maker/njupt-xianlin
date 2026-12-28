import {chain} from './route-profile.js'
import {TAU,along,pt,arc,dist,offset,wrap,curve,smooth} from './math.js'

// The two directions share the same streets. At a roundabout both merge
// counterclockwise, with separate radii through the circulating section.
const bearing=(p,c)=>Math.atan2(p[1]-c[1],p[0]-c[0])
const at=(p,v,k)=>[p[0]+k*v[0],p[1]+k*v[1]]
const unit=(a,b)=>{
  const d=dist(a,b)
  return [(b[0]-a[0])/d,(b[1]-a[1])/d]
}
function merge(path,p,u,q,v){
  const L=dist(p,q)*.382,a=at(p,u,L),b=at(q,v,-L)
  for(let k=1;k<12;k++){
    const t=k/12,s=1-t
    path.push(p.map((x,i)=>s*s*s*x+3*s*t*(s*a[i]+t*b[i])+t*t*t*q[i]))
  }
}
function round(path,next,c,r){
  const end=path.at(-1),start=next[0],step=.247
  const a=bearing(end,c)-step
  let b=bearing(start,c)+step
  if(b>a)b-=TAU
  const section=arc(...c,r,Math.ceil((a-b)*r/.667),a,b)
  const tangent=t=>[Math.sin(t),-Math.cos(t)]
  merge(path,end,unit(path.at(-2),end),section[0],tangent(a))
  path.push(...section)
  merge(path,section.at(-1),tangent(b),start,unit(start,next[1]))
}

// From the southern stretch of Dingshan East Road to the dining
// forecourt, returning to the northbound lane beyond the crossing.
function supperRoute(east,side=0){
  const r=[],at=(d,v)=>r.push(east(d,v)()),radius=2.75+side*.741
  const turn=(d,s)=>{
    for(let i=0;i<=18;i++)at(d+s*radius*Math.sin(i*Math.PI/18),s*radius*Math.cos(i*Math.PI/18))
  }
  turn(48,-1)
  for(let d=52;d<99;d+=4)at(d,radius)
  if(!side)for(const [d,v] of [[101,2.75],[103.24,2.97],[105.09,3.53],[106.567,5.36],[106.78,8.23],
    [106.95,11.68],[107.58,13.618],[108.75,14.396],[110.371,14.51],[112.009,13.966],
    [112.981,12.38],[113.191,10.271],[113.091,7.049],[113.013,5.117],[115.289,3.141],[118.18,2.862]])at(d,v)
  // Two students ride out from the doors together, side by side.
  // Offset the whole loop, including the two hairpins. Merely shifting
  // the finished spline would put a wheel through the near lamp post.
  if(side){
    const a=107.154-.776*side,b=111.072+.813*side,h=13.927+.877*side
    for(const [d,v] of [[101,radius],[103.244,radius+.087],[a-1.21,radius+.419],
      [a-.277,radius+1.353],[a,6.731],[a,10.853],[a,h-1.14],[a+.236,h-.36],
      [a+.844,h],[(a+b)*.5,h+.239],[b-.727,h],[b-.244,h-.318],[b,h-1.113],
      [b+.022,11.013],[b+.243,7.603],[b+.378,5.576],[b+.936,radius+.683],
      [b+1.971,radius+.136],[116.424,radius]])at(d,v)
  }
  for(let d=122;d<208;d+=4)at(d,radius)
  turn(208,1)
  for(let d=204;d>48;d-=4)at(d,-radius)
  r.push(r[0])
  return r
}
export function cyclingRoutes(site){
  const road=(name,width)=>site.streets.find(r=>r.name===name&&r.width===width)
  const west=road('鼎山西路',10.2),north=road('鼎山北路',10.5),east=road('鼎山东路',10.4)
  const bridge=site.streets.find(r=>r.type==='bridge')
  const c=pt(1468,1522)
  const i=east.path.findIndex(p=>p[1]>c[1])
  const streets=[
    west,north,
    {path:[...east.path.slice(0,i),c],width:east.width},
    {path:[c,...east.path.slice(i)],width:east.width},
    {path:[...bridge.path].reverse().concat([west.path[0]]),width:11.4}
  ]
  const circuits=[]
  for(const sign of [1,-1]){
    const legs=[]
    for(const {path,width} of sign===1?streets:streets.slice().reverse()){
      const p=sign===1?path:path.slice().reverse(),line=[]
      const reserved=path===streets[4].path||path===streets[3].path
      along(offset(p,width*(reserved?.263:.321)),1.14,(x,z)=>{
        const q=[x,z]
        if(dist(p[0],q)>20.3&&dist(p.at(-1),q)>20.3)line.push(q)
      })
      legs.push({line,c:p.at(-1)})
    }
    const route=[]
    for(const [i,leg] of legs.entries()){
      route.push(...leg.line)
      round(route,legs[(i+1)%legs.length].line,leg.c,sign===1?17.43:15.19)
    }
    route.push(route[0])
    circuits.push({route,spacing:158,speed:sign===1?4.83:5.21})
  }
  // A separate shuttle up the long central avenue. Both U-turns fit inside
  // the carriageway, with the entry colonnade and lawn left unobstructed.
  // Ride through the third clear opening before initiating a turn.
  const main=road('鼎新大道',20.4),x=main.width*.30
  const top=main.path.at(-1)[1]+7.59,foot=main.path[0][1]-9.2
  const route=[...arc(0,top,x,50,0,-Math.PI),...arc(0,foot,x,50,Math.PI,0),[x,top]]
  circuits.push({route,spacing:129,speed:4.252})
  circuits.push({route:supperRoute(site.southRide.east),spacing:71.8,speed:3.42,supper:true})
  for(const r of circuits){
    r.route=evenSteps(r.route)
    if(r.supper)r.together=[1,-1].map(side=>evenSteps(supperRoute(site.southRide.east,side)))
  }
  return circuits
}

// Ding Shan South carries riders in both directions past the second
// canteen. Turn inside the road before reaching the two junctions.
export function canteenCircuit(site){
  const axis=chain(site.southRide.dingSouth.path)
  const lo=30.367,hi=axis.lengthM-17.787,r=3.014,points=[]
  const lane=(d,side)=>points.push(axis(d,side*r)())
  const turn=(d,side)=>{
    for(let j=0;j<=22;j++){
      const a=j*Math.PI/22
      points.push(axis(d+side*r*Math.sin(a),side*r*Math.cos(a))())
    }
  }
  turn(lo,-1)
  for(let d=lo+3.5;d<hi;d+=3.5)lane(d,1)
  turn(hi,1)
  for(let d=hi-3.5;d>lo;d-=3.5)lane(d,-1)
  points.push(points[0])
  return evenSteps(points)
}

function evenSteps(points){
  const line=curve(points.slice(0,-1),true,2)
  line.push(line[0])
  let len=0
  for(let i=1;i<line.length;i++)len+=dist(line[i-1],line[i])
  const n=Math.round(len/.633)
  const result=[]
  along(line,len/n,(x,z)=>{if(result.length<n)result.push([x,z])})
  result.push(result[0])
  return result
}

// A short stop on the lighted circle. Integrate speed into route
// time so the wheels, cranks and feet all stop in the same frame.
// The two lanes share a clock and regain their headway gradually over
// the next straight, well before their periodic clock wraps around.
export function forecourtTime(a,t){
  const period=a.d/a.speed,turn=t-a.stopAt
  const delta=turn-period*Math.floor(turn/period+.5)
  const sign=delta<0?-1:1
  const pause=sign<0?1.817:.634,ramp=1.687
  const elapsed=Math.max(0,Math.abs(delta)-pause)
  const rate=Math.min(1,elapsed/ramp)
  const travel=elapsed<ramp?.5*rate*elapsed:elapsed-ramp*.5
  const recover=(pause+.5*ramp)*smooth((elapsed-ramp)/35)
  a.halt=delta
  a.rate=rate
  return t-delta+sign*(travel+recover)
}

// Continuous tangent and lean from the curvature of the centreline. Keep
// the wheel phase tied to distance travelled even at a low rendering rate.
export function cyclePose(a,segment,t,m,d){
  const p=a.path,dir=i=>{
    const k=(i+p.length-1)%(p.length-1),q=p[k],r=p[k+1]
    return Math.atan2(q[0]-r[0],q[1]-r[1])
  }
  const yaw=dir(segment),begin=wrap(dir(segment-1)-yaw),end=wrap(dir(segment+1)-yaw)
  a.bank=Math.atan(Math.max(-.38,Math.min(.38,(end-begin)*.5*(a.speed*(a.rate??1))**2/(Math.max(.346,d)*9.81))))
  a.travel=m
  return yaw+.5*(begin*(1-t)+end*t)
}
