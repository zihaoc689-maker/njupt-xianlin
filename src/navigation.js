import {resumeTrip} from './meilan-walk.js'
import {groveDirections} from './grove-walk.js'
import {cycleTurn} from './cycle-turn.js'
import {dist,segmentDistance,clamp,lerp,wrap} from './math.js'
import {inRect} from './site.js'

// A lazily rasterized walk graph. Reuse the terrain, footprint and road tests
// used by the player instead of routing through a disconnected POI diagram.
const step=1.5,cols=752,rows=1288,n=cols*rows,x0=-669,z0=-1716
const X=i=>x0+(i%cols)*step
const node=(x,z)=>Math.round((x-x0)/step)+cols*Math.round((z-z0)/step)
const directions=[1,-1,cols,-cols,1+cols,1-cols,cols-1,-cols-1]
const cost=[1,1,1,1,Math.SQRT2,Math.SQRT2,Math.SQRT2,Math.SQRT2]
class Queue {
  keys=[];values=[];job=0
  clear(){this.keys.length=this.values.length=0}
  insert(id,v){
    const {keys:k,values:s}=this
    let i=s.length
    while(i>0){
      const parent=(i-1)>>1
      if(s[parent]<=v)break
      s[i]=s[parent];k[i]=k[parent]
      i=parent
    }
    k[i]=id;s[i]=v
  }
  pop(){
    const {keys:k,values:s}=this
    const id=k[0],v=s.pop(),next=k.pop(),len=k.length
    if(len>0){
      let i=0
      while(i*2+1<len){
        let j=i*2+1
        if(j+1<len&&s[j]>s[j+1])j++
        if(s[j]>=v)break
        s[i]=s[j];k[i]=k[j];i=j
      }
      s[i]=v;k[i]=next
    }
    return id
  }
}

// A step can sit on paving a few centimetres below the terrain.
// Test the same heights as the player's feet. Keep a turning walker
// off the exposed ends of flights above the first tread.
function unsafeStep(site,x,z,lowerX,lowerZ,feet){
  if(Math.abs(site.floor(x,z,feet)-site.floor(lowerX,lowerZ,feet))>.39)return true
  for(const stair of site.surfaces.at(x,z)){
    if(!stair.steps||!inRect(x,z,stair))continue
    const across=(lowerX-stair.x)*stair.c-(lowerZ-stair.z)*stair.s
    if(Math.abs(across)>stair.w)return true
  }
  return false
}
export function clearSegment(site,a,b,r=.48,bike=false,feet=Infinity){
  const d=dist(a,b),count=Math.ceil(d/.29)
  let px=a[0],pz=a[1],old=site.ground(px,pz,feet)
  for(let i=1;i<=count;i++){
    const t=i/count,x=lerp(a[0],b[0],t),z=lerp(a[1],b[1],t),y=site.ground(x,z,feet)
    const rise=Math.abs(y-old)
    if(rise>.39||site.blocked(x,z,r,y)||bike&&!site.bikeSurface(x,z,.49,feet))return false
    if(rise>.17&&(y>old?unsafeStep(site,x,z,px,pz,feet):unsafeStep(site,px,pz,x,z,feet)))return false
    px=x;pz=z;old=y
  }
  return true
}
export class Pathfinder{
  heap=new Queue()
  cost=new Float32Array(n);y=new Float32Array(n)
  g=new Float32Array(n);from=new Int32Array(n)
  marks=new Int32Array(n)
  constructor(site){
    this.site=site
    this.aisles=[]
    for(const aisle of site.walkAisles||[])this.aisles[Math.round((aisle.z-z0)/step)]=aisle
  }
  // A 1.5 m grid can straddle a clear doorway without a single usable
  // edge. Align its nearest pedestrian row to the passage and use the
  // same coordinates for all probes, path reconstruction and playback.
  gridZ(i){
    const row=Math.floor(i/cols),aisle=this.aisles[row]
    // Bike searches share the height cache and reject all indoor cells.
    if(aisle&&X(i)>=aisle.left&&X(i)<=aisle.right)return aisle.z
    return z0+row*step
  }
  // Bike routes keep another half metre at turns for the front fork. Only
  // the node weights differ. Share the work buffers of both searches.
  onBike(){
    if(!this.cycle){
      const cycle=this.cycle=Object.create(this)
      cycle.bike=true
      cycle.cost=new Float32Array(n)
    }
    return this.cycle
  }
  // Sidewalks are preferred to the center of the road. Forest, grass and
  // steep paths remain available. Water and collision volumes are impassable.
  weigh(i){
    const known=this.cost[i]
    if(known)return known
    const x=X(i),z=this.gridZ(i),s=this.site
    const g=this.y[i]=s.ground(x,z)
    // The outdoor safety margin can disconnect a whole corridor at an
    // open door. Indoors leave 7.5 cm either side of the player's body
    // and verify the entire edge before using that narrower clearance.
    const pad=this.bike?1.02:s.inTeachingHall(x,z)?.405:.61
    if(!s.valid(x,z,pad)||this.bike&&!s.bikeSurface(x,z,.85))return this.cost[i]=-1
    let w=0
    for(const road of s.roads.at(x,z)){
      const d=segmentDistance(x,z,road)
      if(d>road.radius)continue
      const v=road.road,side=v.walk&&d>=v.width/2
      if(side||v.type==='path'||v.type==='trail')return this.cost[i]=1
      w=v.type==='axis'?1.235:1.11
    }
    if(!w){
      for(const rect of s.reserved.at(x,z))if(rect.type&&inRect(x,z,rect)){w=1.1;break}
      if(!w)w=g>.3?2.1:1.75
      if(s.surfaces.at(x,z).length)w=1.17
    }
    return this.cost[i]=w
  }
  // Trees and parked bikes can leave a few valid cells cut off from
  // the street. Look past those pockets while choosing either end of
  // a ride, before a failed search can fall back to a walking route.
  bikeExit(anchor){
    const cells=[anchor],site=this.site
    for(let j=0;j<cells.length;j++){
      const p=cells[j],x=X(p),z=this.gridZ(p)
      for(let r=0;r<4;r++){
        const q=p+directions[r]
        if(cells.includes(q)||this.weigh(q)<0)continue
        const u=X(q),v=this.gridZ(q),a=(x+u)/2,b=(z+v)/2
        if(site.blocked(a,b,.93,site.ground(a,b))||!site.bikeSurface(a,b,.79))continue
        if(Math.abs(this.y[p]-this.y[q])>.3&&!clearSegment(site,[x,z],[u,v],.48,true))continue
        if(cells.push(q)>=10)return true
      }
    }
    return false
  }
  adjacent(p){
    const base=node(...p)
    let best=-1,d=Infinity,fallback=-1
    for(let radius=0;radius<=7;radius++){
      for(let j=-radius;j<=radius;j++)for(let k=-radius;k<=radius;k++){
        if(Math.abs(j)!==radius&&Math.abs(k)!==radius)continue
        const idx=base+j*cols+k
        if(idx<0||idx>=n||this.weigh(idx)<0)continue
        const q=[X(idx),this.gridZ(idx)],length=dist(q,p)
        if(length>=d||!clearSegment(this.site,p,q,this.bike?.46:.332,this.bike))continue
        if(this.bike&&!this.bikeExit(idx)){
          if(fallback<0)fallback=idx
          continue
        }
        best=idx;d=length
      }
      if(best>=0)return best
    }
    return fallback
  }
  find(start,end){
    if(dist(start,end)<28&&clearSegment(this.site,start,end,this.bike?.81:.372,this.bike))return [start,end]
    if(!this.bike){
      // The ends of a desk row often fall between campus graph nodes.
      // Join the graph in the corridor, keeping the real door position.
      const a=this.site.roomAt(...start)?.study,b=this.site.roomAt(...end)?.study
      if(a&&a===b)return deskPath(this.site,a,start,end)
      if(a||b){
        const first=a?deskPath(this.site,a,start,a.entry):[start]
        const last=b?deskPath(this.site,b,end,b.entry):[end]
        if(!first||!last)return null
        const path=this.raster(first.at(-1),last.at(-1))
        return path&&this.smooth(first.slice(0,-1).concat(path,last.slice(0,-1).reverse()))
      }
    }
    return this.raster(start,end)
  }
  raster(start,end){
    const a=this.adjacent(start),b=this.adjacent(end)
    if(a<0||b<0)return null
    const {heap,g,marks,from,y,site}=this,k=++heap.job
    heap.clear();heap.insert(a,0)
    g[a]=0;marks[a]=k;from[a]=-1
    const destI=b%cols,destJ=Math.floor(b/cols)
    while(heap.keys.length){
      const p=heap.pop()
      if(marks[p]===-k)continue
      if(p===b){
        const line=[end]
        for(let u=p;u>=0;u=from[u])line.push([X(u),this.gridZ(u)])
        line.push(start)
        line.reverse()
        return this.smooth(line)
      }
      marks[p]=-k
      const x=X(p),z=this.gridZ(p)
      for(let r=0;r<8;r++){
        const q=p+directions[r]
        if(marks[q]===-k)continue
        const w=this.weigh(q)
        if(w<0)continue
        const dh=y[q]-y[p]
        const next=g[p]+cost[r]*(this.cost[p]+w)*.5+Math.abs(dh)*.94
        if(marks[q]===k&&g[q]<=next)continue
        const u=X(q),v=this.gridZ(q),mx=(x+u)*.5,mz=(z+v)*.5
        // No diagonal corner cutting, even across a thin fence.
        if(r>=4&&(this.weigh(p+(q>p?cols:-cols))<0||this.weigh(q+(q>p?-cols:cols))<0))continue
        if(!this.bike&&site.inTeachingHall(mx,mz)){
          if(!clearSegment(site,[x,z],[u,v],.376))continue
        }else{
          if(site.blocked(mx,mz,this.bike?.93:.54,site.ground(mx,mz))||this.bike&&!site.bikeSurface(mx,mz,.79))continue
          if(Math.abs(dh)>.17&&!clearSegment(site,[x,z],[u,v],.48))continue
        }
        const di=Math.abs(q%cols-destI),dj=Math.abs(Math.floor(q/cols)-destJ)
        const h=Math.max(di,dj)+.41421356*Math.min(di,dj)
        g[q]=next;from[q]=p;marks[q]=k
        heap.insert(q,next+h*1.17)
      }
    }
    return null
  }
  smooth(line){
    const path=[line[0]],last=line.length-1
    for(let i=0;i<last;){
      let j=Math.min(last,i+22)
      while(j>i+1){
        // A shortcut must stay close to the route. This preserves the
        // sidewalk preference on winding roads and hairpin hill trails.
        const a=line[i],b=line[j],dx=b[0]-a[0],dz=b[1]-a[1]
        const seg={x:a[0],z:a[1],dx,dz,inv:1/(dx*dx+dz*dz||1)}
        let fits=true
        for(let u=i+1;u<j;u++)if(segmentDistance(...line[u],seg)>1.66){fits=false;break}
        const margin=this.bike?.924:i===0||j===last?.35:.52
        if(fits&&clearSegment(this.site,a,b,margin,this.bike))break
        j--
      }
      if(dist(line[j],path.at(-1))>.035)path.push(line[j])
      i=j
    }
    return path
  }
}
// Both levels of the west stair occupy the same map coordinates. When
// leaving the sheltered terrace first reach the nearer opening on foot,
// then join the normal campus graph. A finer grid fits between chairs.
function terraceExit(site,p){
  const f=site.patio.f,[u,v]=f.local(...p)
  const exits=[u<0?-1:1,u<0?1:-1].map(s=>f(s*8.04,1.965))
  return fineExit(site,p,f,exits,.132,[-7.62,7.62,.81,6.35])
}

// At the arena the passage goes under both stairs. Join the ground lane,
// walk through the nearer arch facing the destination and only then use
// the campus graph. The upper path stays available for stair travellers.
function passageExit(site,p,pass,target,riding){
  const {frame:f,lane,release}=pass,[,v]=f.local(...p),[,goal]=f.local(...target)
  const z=goal<(pass.middle??-7)?release[0]:release[1]
  const exits=[z,v,v-2.82,v+2.82].map(b=>f(lane,clamp(b,release[0],release[1])))
  const clearance=riding&&pass===site.standPass?.guide ? .674 : .344
  if(clearSegment(site,p,exits[0],clearance,riding,0))return [p,exits[0]]
  const limits=[...pass.limits||[9.614,27.912],...release]
  const out=riding&&fineExit(site,p,f,exits,.335,limits,true)||fineExit(site,p,f,exits,.219,limits)
    // The wedge between a parked tricycle and the wall can be narrower
    // than a grid step once both shoulders have been accounted for.
    ||fineExit(site,p,f,exits,.094,limits)
  if(!out)return null
  if(dist(out.at(-1),exits[0])>.025)out.push(exits[0])
  return out
}

function deskPath(site,room,p,end){
  const {g,offset,entry}=room
  if(clearSegment(site,p,end,.361))return [p,end]
  if(room.bounds){
    // Each tiered or flat room has a cross aisle at a different depth.
    // Join the nearest clear longitudinal aisle before using the fine grid.
    const cross=room.cross??-3.339,lead=g(room.doors[0],cross)
    if(end===entry){
      for(const u of [g.local(...p)[0],...room.aisles]){
        const via=g(u,cross)
        if(clearSegment(site,p,via,.361)&&clearSegment(site,via,lead,.361)&&clearSegment(site,lead,end,.361))
          return [p,via,lead,end]
      }
    }
    return fineExit(site,p,g,[end],.291,room.bounds,false,true)
  }
  if(end===entry){
    const via=g(offset,5.583)
    for(const x of [g.local(...p)[0],-2.473,2.473,-7.369,7.369]){
      const turn=g(x,5.565)
      if(clearSegment(site,p,turn,.353)&&clearSegment(site,turn,via,.353)&&clearSegment(site,via,end,.353))
        return [p,turn,via,end]
    }
  }
  return fineExit(site,p,g,[end],.236,[-7.76,7.76,-6.71,7.17],false,true)
}

function fineExit(site,p,f,exits,step,[l,r,top,bottom],riding=false,raised=false){
  const [u,v]=f.local(...p)
  const visible=(a,b)=>clearSegment(site,a,b,riding?.6:.342,riding,0)
  for(let q of exits)if(visible(p,q))return [p,q]
  const list=[[p,-1,0,0]],seen=new Set([0])
  for(let i=0;i<list.length;i++){
    const [a,,j,k]=list[i]
    if(k%2===0||j%2===0)for(const end of exits){
      if(!visible(a,end))continue
      const path=[end]
      for(let t=i;t>=0;t=list[t][1]){
        const q=list[t][0]
        if(path.length>1&&visible(q,path.at(-2)))path.pop()
        path.push(q)
      }
      return path.reverse()
    }
    for(const [da,db] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const x=j+da,z=k+db,key=x*2048+z
      if(seen.has(key))continue
      seen.add(key)
      const h=u+x*step,d=v+z*step
      if(h<l||h>r||d<top||d>bottom)continue
      const q=f(h,d)
      if((raised||site.ground(...q,0)<.36)&&site.valid(...q,riding?.593:.336,0)&&(!riding||site.bikeSurface(...q,.51,0)))list.push([q,i,x,z])
    }
  }
  return null
}
// The balcony behind the east stand is narrower than several graph
// cells. First reach the centre of its landing, then the foot of the
// nearer outside stair. Do not try to jump down to the court path.
function galleryExit(site,p,pass,target){
  const f=pass.frame,[u,v]=f.local(...p)
  const r=pass.route
  const cost=q=>dist(p,q)+dist(q,target)
  const south=v>=pass.depth?u<0:cost(r[0])<cost(r.at(-1))
  const via=south?r.slice(0,4).reverse():r.slice(-4)
  const visible=q=>clearSegment(site,p,q,.34)
  for(let j=via.length-1;j>=0;j--){
    if(visible(via[j]))return [p,...via.slice(j)]
  }
  const mid=f(u,2.436)
  if(visible(mid)&&clearSegment(site,mid,via[0],.34))return [p,mid,...via]
  return null
}

export class Navigation{
  goal=null;auto=false;path=null;remaining=0;index=1;timer=0;stuck=0
  constructor(site){this.site=site}
  // Do not teleport into an enclosed courtyard, behind a service counter
  // or onto a roof. Verify that a pedestrian can leave via a known entrance.
  landing(x,z){
    const p=[x,z]
    const nearest=this.anchors.reduce((a,b)=>dist(a.target,p)<dist(b.target,p)?a:b)
    const engine=this.engine??=new Pathfinder(this.site)
    const checked=new Set()
    const exit=(u,v)=>{
      const xy=[u,v],i=engine.adjacent(xy)
      if(i<0||checked.has(i))return false
      checked.add(i)
      return !!engine.find(xy,nearest.target)
    }
    return this.site.safe(x,z,.51,exit)||nearest.target.slice()
  }
  cancel(){
    this.goal=this.path=null;this.auto=false;this.remaining=0;this.stuck=0
  }
  to(pos,goal,auto=false,riding=false){
    const p=[pos.x,pos.z]
    if(!this.engine)this.engine=new Pathfinder(this.site)
    // The outgoing and returning segments overlap in the entrance lobby.
    // Prefer the current lap when resuming a paused tour or taking it back.
    const prior=goal.circuit&&this.goal===goal?goal.route.indexOf(this.path[this.index]):-1
    let line=riding===!!goal.cycling&&resumeTrip(this.site,goal,p,clearSegment,prior)
    const find=q=>riding&&!goal.indoor&&this.engine.onBike().find(q,goal.target)||this.engine.find(q,goal.target)
    const pass=pos.y<.37&&[this.site.standPass,this.site.eastPass,this.site.gymPass].find(passage=>passage?.inside(...p))
    const patio=pos.y<1.36&&this.site.patio?.soffit(...p)>0
    const court=!patio&&pass&&this.site.ground(...p,0)<.37
    const east=this.site.eastPass
    const escape=this.site.activity?.stair?.exit(pos)||this.site.grove?.stair?.exit(pos)
    if(escape){
      const route=find(escape.path.at(-1))
      if(!route)return false
      line=escape.path.slice(0,-1).concat(route)
      line.precise=escape.path.length
      line.heights=escape.heights
    }
    if(pos.y>.04&&east?.onGallery(...p)&&this.site.ground(...p)>.04){
      const out=galleryExit(this.site,p,east,goal.target)
      const route=out&&find(out.at(-1))
      if(route){
        line=out.slice(0,-1).concat(route)
        line.precise=out.length
      }
    }
    if(court||patio){
      const out=patio?terraceExit(this.site,p):passageExit(this.site,p,pass.guide||pass,goal.target,riding)
      const path=out&&find(out.at(-1))
      if(path){
        line=out.slice(0,-1).concat(path)
        line.lower=out.length
        if(auto&&riding&&(pass===this.site.standPass||pass===this.site.gymPass))line.turnOut=pass.guide||pass
      }else if(patio||pass.soffit(...p))return false
    }
    if(!line&&!goal.route&&!goal.indoor&&this.site.grove&&pos.y<.18)
      line=groveDirections(this.site,p,goal.target,riding,clearSegment)
    if(!line)line=find(p)
    if(!line||line.length<2)return false
    this.goal=goal;this.path=line;this.index=1;this.auto=auto;this.timer=this.stuck=0
    this.measure(line)
    return true
  }
  measure(line){
    this.sums=new Float32Array(line.length)
    for(let i=line.length-2;i>=0;i--)this.sums[i]=this.sums[i+1]+dist(line[i],line[i+1])
    this.remaining=this.sums[0]
  }
  update(player,input,dt,follow,notify){
    if(!this.goal)return
    const {goal,path}=this
    const p=[player.pos.x,player.pos.z]
    if(input.x||input.z||input.jump||input.brake||player.bench||player.riding&&input.turn){
      if(this.auto)notify('已接管移动，路线仍保留')
      this.auto=false
    }
    // A hall tour crosses its finish line as it approaches the door, then
    // comes back the other way. Proximity alone would end it on entry.
    if((!goal.circuit||this.remaining<4)&&dist(p,goal.target)<1.32){
      const auto=this.auto
      this.cancel()
      if(auto){
        player.stop()
        if(!goal.glance||follow&&!player.freeLook){
          if(goal.cycling)player.resetLook()
          const end=player.first&&!player.riding&&goal.endLook
          player.yaw=end?end[0]:goal.yaw
          player.pitch=end?end[1]:goal.pitch
          player.facing=player.yaw
        }
      }
      notify('已抵达 · '+goal.label)
      return
    }
    // Plan with the rider's actual heading. Avoid an abrupt 90° front
    // wheel swing when starting in one of the narrow covered bays.
    if(path.turnOut&&this.auto&&player.riding){
      const guide=path.turnOut
      path.turnOut=null
      if(this.index===1&&this.site.blocked(...p,1.52,0)){
        const end=path[path.lower-1]
        const turn=cycleTurn(this.site,player,guide,end,this.engine.heap)
        if(turn?.length){
          path.splice(1,path.lower-2,...turn)
          path.lower=turn.length+2
          this.measure(path)
        }
      }
    }
    // Snap to the nearest visible forward segment when the user takes a
    // shortcut. Replan with the same graph after a larger detour.
    let next=path[this.index],len=dist(p,next)
    while(this.index<path.length-1){
      if(next.turn!=null&&this.auto&&player.riding){
        if(len>.001||Math.abs(wrap(player.yaw-next.turn))>.001)break
      }else{
        const precise=this.index<(path.precise??path.lower)
        // On a guided indoor turn, skipping half a metre of the next
        // segment also skips part of its camera sweep. Keep the gaze
        // tied to the walked distance even when the path doubles back.
        const threshold=this.auto&&!player.riding&&goal.circuit&&goal.pace ? .173 : .68
        if(len>=(precise?(player.riding?.493:.097):threshold))break
      }
      next=path[++this.index]
      len=dist(p,next)
    }
    let a=path[this.index-1],dx=next[0]-a[0],dz=next[1]-a[1]
    const off=segmentDistance(...p,{x:a[0],z:a[1],dx,dz,inv:1/(dx*dx+dz*dz||1)})
    this.timer-=dt
    if(this.auto&&player.speed<.2&&next.turn==null)this.stuck+=dt
    else this.stuck=0
    if(this.timer<=0&&!player.bench){
      if(off>5||this.stuck>.58||(!this.auto&&off>1&&!clearSegment(this.site,p,next,.341,false,this.index<path.lower?0:Infinity))){
        let ok=this.to(player.pos,goal,this.auto,player.riding)
        if(!ok){this.cancel();notify('已离开步行路线，打开地图可重新选点');return}
        next=this.path[1];len=dist(p,next)
      }
      this.timer=.37
    }
    this.remaining=len+this.sums[this.index]
    if(this.auto){
      if(player.riding&&this.index<path.lower)input.slow=Math.min(9.12,1.615+len*1.573)
      if(goal.cycling&&player.riding&&goal.route.includes(next)){
        const view={}
        goal.glance(this.remaining,view,player.first)
        input.slow=view.slow
        if(off<.93)input.bearing=view.bearing
        if(follow&&!player.freeLook){
          input.routeYaw=view.routeYaw
          input.closeUp=view.closeUp||0
          input.tiltTo=view.tiltTo
        }
      }else if(goal.pace&&!player.riding){
        const t=goal.route.indexOf(next)
        input.slow=t<0?3.332:goal.pace(t,this.remaining)
        input.playback=t>0
        if(t>0&&player.first&&follow&&!player.freeLook)goal.glance?.(this.remaining,input,p)
      }
      input.guide=next
      input.follow=follow
      input.run=true
    }
  }
}
