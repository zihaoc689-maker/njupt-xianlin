import {TAU,pt,pts,along,dist,lerp,offset,frame,rng,arc,clamp,smooth,curve} from './math.js'
import {groveAxis as F,groveLine} from './grove-plan.js'
import {E,lockerWall} from './east-plan.js'
import {diningTwo} from './blocks.js'
import {halls} from './teaching-plan.js'
import {marketWalk} from './meilan-walk.js'
import {clearSegment} from './navigation.js'
import {walkingLine} from './pavement.js'
import {cyclingRoutes,cyclePose,canteenCircuit,forecourtTime} from './commute.js'

export function schedule(ctx){
  const {site}=ctx,actors=[]
  let r=rng(11901)
  const person=(extra={})=>{
    const runner=!!extra.runner
    const actor={
      speed:runner?r(2.85,4.34):r(1.18,1.64),size:r(.935,1.07),phase:r(0,TAU),
      pony:r()<.47,pack:!runner&&r()>.29,colors:Math.floor(r(0,14)),
      book:!runner&&r()<.13,side:0,rotation:null,...extra
    }
    actors.push(actor);return actor
  }
  function follow(path,interval=59,loop=false,runner=false,spread=0,cycleSpeed=0){
    const points=[],ds=[]
    let d=0
    for(const p of path){
      if(!points.length||dist(p,points.at(-1))>.01){
        if(points.length)d+=dist(p,points.at(-1))
        ds.push(d);points.push(p)
      }
    }
    if(d<19)return
    const n=Math.max(1,Math.round(d/interval))
    for(let i=0;i<n;i++){
      if(cycleSpeed){
        person({speed:cycleSpeed,cycle:true,frame:i%3,book:false,path:points,ds,d,loop,start:(i+r(.19,.857))*d/n})
        continue
      }
      const speed=runner?r(2.64,3.85):r(1.19,1.69)
      const start=(i+r(.13,.97))/n*d
      person({speed,runner,path:points,ds,d,loop,start:!loop&&r()<.5?2*d-start:start,offset:spread*r(-1,1)})
    }
  }
  function path(line,interval=75,force=false,sidewalk=false){
    let group=[],end=null
    const flush=()=>{
      if(group.length>=13&&(force||dist(group[0],group.at(-1))>=interval*.51))follow(group,interval)
      group=[]
    }
    along(line,1.55,(x,z)=>{
      const pt=[x,z]
      if(!site.valid(x,z,sidewalk?.389:.531)||group.length&&!clearSegment(site,end,pt,sidewalk?.389:.445)){
        flush();return
      }
      end=pt;group.push(pt)
    })
    flush()
  }
  // Pedestrians on both sides of the avenue, and around all four gates.
  for(const s of [-1,1]){
    path([[13.516*s,97.2],[13.516*s,43],[13.516*s,16.423],[12.156*s,11.63],[12.18*s,-35]],28,true)
    path([[11.6*s,-63],[12.4*s,-165],[12.5*s,-478],[11.45*s,-518]],38,true)
    path([[5.7*s,-524],[4.8*s,-657]],45,true)
    path([[5.4*s,-687],[6.4*s,-662]],38,true)
    path([[14.612*s,72],[14.612*s,16.873],[15.463*s,8.338],[14.245*s,-14]],32,true)
  }
  path([[-19,55],[17,55]],60,true)
  path([[-19,25],[17,25]],60,true)
  path([[-33,-14.73],[29,-14.73]],44,true)
  path([[-149,-604],[-38,-609],[7,-609]],57,true)
  path([[4,-647],[6,-537]],29,true)
  path([[15,-632],[16,-604]],31,true)
  path([[15,-573],[16,-537]],32,true)
  path([[.3,-588.41],[33.46,-588.41]],28,true)
  path([[38,-590.2],[20,-590.2],[2,-590.2]],38,true)
  path([[36,-17],[73,-24],[112,-42]],55,true)
  path([[145.22,-517],[145.22,-428]],24,true)
  path(pts(1407,2405,1434,2534,1456,2620),34,true)
  for(const st of site.streets){
    let {path:p,width,walk,type}=st
    if(type==='axis'||type==='round'||st.promenade||st.name==='青春广场'||st.name==='梅兰西街')continue
    if(type==='trail')path(offset(p,.71),99)
    else if(width>6&&walk>1.3&&st.walks){
      for(const {strip} of st.walks)path(walkingLine(st,strip),st.name.includes('鼎山')?53:61,true,true)
    }else if(width>=4&&r()>.18)path(offset(p,width*.23),75)
  }
  for(const pad of site.pads){
    if(pad.kind==='house'&&r()<.74)continue
    const f=frame(...pad.target,pad.a)
    path([f(-18,0),f(18,0)],61,true)
  }
  for(const track of site.tracks){
    if(track.type!=='track')continue
    for(let i=0;i<3;i++){
      const radius=37.8+i*2.38
      const course=[...arc(0,-42.2,radius,44,Math.PI,TAU),...arc(0,42.2,radius,44,0,Math.PI),[-radius,-42.2]]
      follow(course.map(p=>track.f(...p)),i===2?160:109,true,true)
    }
  }
  const stationary=(x,z,a,props={})=>{
    if(site.valid(x,z,.445))person({x,z,a,speed:0,pack:true,...props})
  }
  // Pairs of friends around the library, by the lake and at the gate.
  for(const [x,z,a] of [
    [-14.5,48,1.04],[17.17,44,.27],[-7.84,24,1.2],[-15.3,-35,-.61],
    [10,-575,.94],[-22,-591,.14],[-28,-580,.68],[-65,-569,-.36],[-103,-619,.18],
    [-9,-623,.3],[22.774,-578.43,-.42],[4,-555,1.37],[113,-560,-.56],[135,-568,-1.2],
    [175,-113,-.1],[163,-122,1.3],[72,-171,.9],[-126,-573,-.17],[-140,-686,.42],
    [144,-483,.25],[-27,-235,-.17],[-29,-222,.36],[169,-202,.14],[220,-574,-.73],
    [146,-935,.45],[-25,-853,.27],[-300,-1031,-.13],[-175,-601,1.25]
  ]){
    const f=frame(x,z,a)
    stationary(...f(0,.69),a+r(-.37,.32))
    stationary(...f(0,-.69),a+Math.PI+r(-.3,.3))
  }
  for(const seat of ctx.seats){
    if(seat.hall100||seat.club||seat.flatClass||seat.sideClass)continue
    if(seat.sport){
      if(r()<.009)person({x:seat.x,z:seat.z,a:seat.a+Math.PI,sit:true,seat,speed:0,pack:false,book:false})
      continue
    }
    if(!seat.inside||r()>(seat.theatre?.075:.143))continue
    // Keep aisle-end seats available for the player.
    if((seat.z< -500&&Math.abs(seat.z+590.08)<3.75&&seat.x<70)||
       (seat.z> -300&&Math.abs(seat.z+229.76)<3)||
       (seat.x>120&&Math.abs(seat.z+576.64)<4))continue
    person({x:seat.x,z:seat.z,a:seat.a+Math.PI,sit:true,seat,speed:0,size:r(.97,1.035),pack:false,book:false})
  }
  stationary(56.6,-586.97,Math.PI/2,{pack:false,book:false})
  for(const g of ctx.service)stationary(g.x,g.z,g.a,{pack:false,book:false,colors:6,staff:true,size:r(.988,1.013)})
  for(const {f} of site.stops){
    for(const side of [-1,1]){
      const p=f(1.41*side,-.19)
      if(!site.roadAt(...p,-.042))stationary(...p,f.a+side*.56,{book:side>0})
    }
  }
  const circuits=cyclingRoutes(site)
  for(const {route,spacing,speed,supper} of circuits)if(!supper)follow(route,spacing,true,false,0,speed)
  // Follow the new path through both widths, on the far side of the trees.
  path([[18.13,-58.1],[18.12,-146],[18.58,-178],[18.78,-388],[18.82,-512]],106,true)
  path([[21.33,-60.6],[21.3,-146],[23.14,-202],[23.58,-379],[23.44,-512]],131,true)
  for(const [i,seat] of ctx.seats.filter(s=>s.promenade).entries()){
    if(i!==3&&i!==11&&i!==22&&i!==29)continue
    person({x:seat.x,z:seat.z,a:seat.a+Math.PI,sit:true,seat,speed:0,pack:false,book:i===22})
  }
  // Oncoming and departing students share the same ramps as the player
  // and pass one another on opposite sides of the two covered walks.
  // Keep the recorded Meilan walk independent of how many ordinary
  // pedestrians fit on distant sidewalks. This is the original sequence
  // at the first arcade, including its clothing palette.
  r=rng(1728958551)
  const first=actors.length
  let returnEnd
  for(const side of [-1,1]){
    const road=marketWalk(site,.322*side,true)
    const start=actors.length
    follow(road,side>0?23.7:29.7)
    for(let i=start;i<actors.length;i++){
      const a=actors[i]
      const initial=a.start>a.d?2*a.d-a.start:a.start
      a.start=side>0?initial:2*a.d-initial
      a.speed=1.168+r(.001,.457)
    }
    if(side<0)returnEnd=actors.length
  }
  const sideEnd=actors.length
  // The narrow path beside the bikes only has space for a few people.
  // Enter it through the same gap at the bulletin board as the player.
  const walkway=marketWalk(site,-.294).slice(-12,-3)
  walkway[5]=site.southRide.east(144.077,11.114)()
  walkway[6]=site.southRide.east(130.031,11.121)()
  const count=actors.length
  follow(walkway,37)
  for(let i=count;i<actors.length;i++){
    const a=actors[i]
    a.start=(i-count+.145)*a.d
    a.speed=1.312
  }
  const [lan,mei]=site.southRide.arcades.map(row=>row.g)
  for(const [g,x,v,d] of [[lan,-8.633,-2.586,1.432],[lan,14.728,4.071,-1.74],
    [lan,38.435,-.79,2.216],[lan,45.742,4.259,-2.131],[lan,57.177,1.437,-.25],
    [lan,78.827,1.852,-.154],[mei,19.547,1.548,-.461],[mei,34.736,1.316,.18],
    [mei,60.718,3.534,-2.283],[mei,137.296,6.384,3.608]])
    stationary(...g(x,v),g.a+d,{book:r()>.532,pack:r()>.465})
  for(let i=first;i<actors.length;i++){
    const a=actors[i]
    a.supper=true
    a.colors=[0,3,6,7,9,10,12,13,9,12,0,9][(i-first+1)%12]
    if(!a.path&&dist([a.x,a.z],lan(78.827,1.852))<.3)Object.assign(a,{colors:15,parka:true,book:false,pack:false,pony:true})
    if(!a.path&&dist([a.x,a.z],mei(19.547,1.548))<.3)Object.assign(a,{colors:14,book:true,pack:false,hood:true,parka:true})
    if(!a.path&&dist([a.x,a.z],mei(60.718,3.534))<.3)Object.assign(a,{colors:16,parka:true,book:true,pack:false,pony:false})
  }
  // The clip is time-compressed. Record the extra distance covered by
  // three walkers in the fast passages, measured along their real paths
  // through the two arcades. The clock is only used in the guided shot.
  function passing(a,lanMarks,meiMarks,lead=0){
    const {ds,path,speed}=a
    const cues=[]
    for(const [g,marks] of [[lan,lanMarks],[mei,meiMarks]]){
      for(const [time,u] of marks){
        const j=path.findIndex(p=>g.local(...p)[0]>u)
        const [p]=g.local(...path[j-1]),[q]=g.local(...path[j])
        const target=lerp(ds[j-1],ds[j],(u-p)/(q-p))+lead
        if(!cues.length)a.start=target-time*speed
        cues.push([time,(target-a.start)/speed-time])
      }
    }
    a.cues=cues
  }
  // The takeaway bag swings outside the pair, clear of the other arm.
  const returning=actors.slice(first,returnEnd),outbound=actors.slice(returnEnd,sideEnd)
  const friends=[outbound[4],outbound[5]]
  for(const [i,a] of friends.entries()){
    const {path,d,ds}=i?outbound[0]:returning[0]
    Object.assign(a,{path,d,ds,speed:1.491,pack:false,book:false,size:i?1.012:.983,
      colors:i?14:15,pony:true,friend:i?1:-1,parka:true,takeout:!i})
    passing(a,[[19.963,45.767],[22.608,55.137],[25.312,67.833],
      [26.113,71.547],[27.91,77.137],[28.811,82.242],
      [31.361,99.392],[34.737,112.884]],[[36.958,-6.138],[38.885,2.868],
      [40.834,12.379],[41.841,14.883]],i?.186:-.109)
  }
  // Stagger the return stream by the corner and fire cabinet.
  Object.assign(returning[0],{start:returning[0].start+11.242,colors:15,parka:true,book:true,pack:false})
  returning[5].start+=27.832
  returning[5].footSide=-1.5
  returning[6].start+=10.112
  returning[7].start-=6.878
  returning[8].start+=7.442
  returning[10].start-=4.531
  outbound[2].start-=9.61
  Object.assign(outbound[0],{colors:16,pack:false,start:25.394})
  Object.assign(outbound[3],{colors:15,parka:true,pack:false,start:81.301,footSide:.192})
  Object.assign(outbound[6],{colors:14,book:false,pack:false,parka:true,start:161.818})
  // A student reading his phone comes into view by the stationery
  // window, on the inside of the turn down to the bicycle racks.
  const reader=outbound[7]
  Object.assign(reader,{path:returning[0].path,d:returning[0].d,ds:returning[0].ds,
    colors:16,parka:true,book:true,pack:false,pony:false,earbuds:true,size:1.041})
  passing(reader,[],[[55.886,78.412],[56.801,81.356],[57.312,82.534],
    [57.78,85.791],[58.709,92.068],[59.401,96.948],[60.36,103.629]])
  Object.assign(returning[11],{colors:15,parka:true,pack:false,book:true})
  outbound[8].start+=29.643
  outbound.at(-1).start-=12.517
  for(const a of [returning[3],returning[4],outbound[10]]){
    a.parka=true;a.colors=a.pack?16:14
  }
  // Clear the turnaround before the two bicycles leave the forecourt.
  outbound[10].start+=1.786
  // The paired riders keep their own lane. Use the same lap period,
  // so their spacing remains stable on later passes, too.
  const {east}=site.southRide
  for(const {route,spacing,speed,supper,together} of circuits)if(supper){
    const n=actors.length
    follow(route,spacing,true,false,0,speed)
    const [x,z]=site.badgeProjector
    const index=route.reduce((best,q,i)=>dist(q,[x,z])<dist(route[best],[x,z])?i:best,0)
    for(let i=n;i<actors.length;i++){
      const a=actors[i],j=i-n
      a.supper=a.forecourt=true
      if(j<2||j===4){
        const period=a.d/speed,path=together[j===4?1:j],ds=[0]
        for(let k=1;k<path.length;k++)ds.push(ds[k-1]+dist(path[k-1],path[k]))
        const d=ds.at(-1),pace=d/period
        if(j===4){
          // A second mint step-through is briefly hidden by the first
          // in the pan. Stay closer to the middle of the road on the
          // southbound leg and keep a full metre between the baskets.
          const at=east(107.658,-2.009)()
          const k=path.reduce((best,q,i)=>dist(q,at)<dist(path[best],at)?i:best,0)
          Object.assign(a,{path,ds,d,speed:pace,start:(d+ds[k]-pace*74.073)%d,
            crossingMate:true,frame:0,colors:19,pack:false,pony:false,size:1.032})
          continue
        }
        const near=site.southRide.east(j?110.322:111.884,12.173)()
        const k=path.reduce((best,q,i)=>dist(q,near)<dist(path[best],near)?i:best,0)
        Object.assign(a,{path,ds,d,speed:pace,start:(d+ds[k]-pace*(j?70.513:70.592))%d,
          stopAt:70.607,stand:!!j,
          frame:1,colors:j?14:12,pack:!j,pony:false,paired:true,size:j?1.019:.994})
      }else if(j===3){
        const at=east(106.822,-2.75)()
        const k=route.reduce((best,q,i)=>dist(q,at)<dist(route[best],at)?i:best,0)
        Object.assign(a,{crossing:-1,frame:0,colors:18,pack:false,pony:false,start:(a.d+a.ds[k]-73.963*speed)%a.d})
      }else a.start=(a.d+a.ds[index]-speed*69.509+j*61.36)%a.d
    }
  }
  // One of the existing cyclists travelling north passes the zebra
  // just before the camera turns to the brighter canteen entrance.
  const crossing=east(109.352,2.735)()
  let rider,index,least=Infinity
  for(const a of actors){
    if(!a.cycle||a.supper||a.d<2700)continue
    const gap=dist(position(a,69.912),crossing)
    if(gap>=least)continue
    const i=a.path.reduce((j,q,i)=>dist(q,crossing)<dist(a.path[j],crossing)?i:j,0)
    if(dist(a.path[i],crossing)>1.14)continue
    least=gap;rider=a;index=i
  }
  if(rider)Object.assign(rider,{supper:true,crossing:1,frame:0,colors:12,pony:false,pack:true,
    start:(rider.d+rider.ds[index]-69.912*rider.speed)%rider.d})
  // Foot traffic seen across the arcade, as opposed to along it. The
  // clocks are local to the walk, so pausing does not change walk speed.
  function approach(lane,u,stamp,v,forward,speed,colors,pack=false){
    const near=-12.692,far=14.139,path=[near,far].map(z=>lane.g(lane.gate+u,z))
    const d=far-near,delta=v-near
    const start=((forward?delta:2*d-delta)-stamp*speed+4*d)%(2*d)
    person({supper:true,path,ds:[0,d],d,start,speed,colors,book:false,pack,parka:colors===14})
  }
  const [l,m]=site.southRide.arcades
  approach(m,-.741,47.779,-.474,true,1.292,14)
  approach(m,.818,47.779,-4.921,true,1.414,10,true)
  approach(m,1.914,47.779,-6.749,false,1.211,0)
  approach(l,.647,19.06,1.593,false,1.306,12,true)
  // A student in a black hood keeps to the outer edge from the
  // supermarket to the end of the fruit shop, then turns at the board.
  const route=outbound[0]
  const lead=person({supper:true,path:route.path,ds:route.ds,d:route.d,speed:1.559,colors:14,book:false,
    pack:false,hood:true,pony:false,size:1.013})
  passing(lead,[[23.561,65.869],[26.223,72.158],[27.911,76.43],
    [28.811,80.729],[30.351,91.327],[31.361,97.627],[32.415,101.955],
    [34.737,111.376]],[[36.958,-6.628],[37.726,-1.494],[38.885,4.821],[40.834,15.393],[42.801,26.115],
    [45.884,41.709],[48.72,55.881],[51.215,65.791],[54.912,77.717],
    [56.942,85.673],[59.811,103.579],[61.571,116.254],[62.995,120.894]])
  // A light coat and a dark one emerge side by side from the first
  // unlit bay. A third student follows at a short distance.
  for(let [i,actor] of [returning[2],returning[3],returning[4]].entries()){
    const {path,ds,d}=i===1?outbound[0]:returning[0],speed=1.327
    const idx=path.findIndex(p=>dist(p,lan(12.315,2.843))<.61)
    const start=2*d-ds[idx]+[5.264,5.078,3.322][i]-12.71*speed
    Object.assign(actor,{path,ds,d,start,speed,parka:true,pony:i!==1,pack:i===2,book:false,colors:[15,13,16][i]})
  }
  // Two customers emerging by the copy shop just before the locker bay.
  for(const [i,source] of [returning[0],outbound[0]].entries()){
    const {path,ds,d}=source,speed=1.358
    const k=path.findIndex(p=>dist(p,lan(25.117,2.876))<.6)
    person({supper:true,path,ds,d,speed,start:2*d-ds[k]-17.942*speed+(i?-.091:-.358),
      colors:i?16:9,footSide:-.895,book:!!i,pack:true,parka:true,pony:!i})
  }
  // Cross traffic glimpsed between the sedan and the trees, then at
  // the side door across Dingshan South Road. Keep out of the bike lane.
  const door=diningTwo.sub(50.08,0,Math.PI/2).sub(-7.77,0)
  function across(a,b,t,speed,col,more={}){
    const d=dist(a,b)
    person({supper:true,path:[a,b],ds:[0,d],d,start:((t%(2*d))+2*d)%(2*d),
      speed,colors:col,book:false,parka:true,pack:false,...more})
  }
  // Keep this group on the striped part of the crossing. The rider
  // pair clears the pavement before the student with the bag steps off.
  for(const [u,t,v,k,coat] of [[109.216,73.396,3.784,-1.316,14],[112.06,73.945,-3.389,1.295,20],
    [113.06,73.962,-3.691,1.307,15]]){
    const a=east(u,-7.856)(),b=east(u,15.526)()
    const start=(k>0?7.856+v:2*dist(a,b)-7.856-v)-t*Math.abs(k)
    across(a,b,start,Math.abs(k),coat,{pack:k<0,bottle:k<0,pony:coat===15,hood:coat===20,beanie:coat===15,zebra:true})
  }
  across(lan(-17.182,-22.562),lan(-17.182,6.012),12.717,1.425,14,{pony:true,takeout:true})
  across(lan(-18.007,-22.562),lan(-18.007,6.012),12.964,1.423,9,{pack:true})
  across(door(-21.163,1.276),door(9.661,1.276),8.084,1.319,14,{pack:true})
  across(door(9.637,.881),door(-21.163,.881),-5.331,1.242,10,{takeout:true})
  for(const [x,z,a,c,more] of [[-3.747,1.871,.83,9,{book:true}],[-12.743,1.83,.911,14,{}],
    [7.991,1.735,-1.616,0,{pony:true}],[-9.498,1.736,-.913,12,{book:true}]]){
    stationary(...door(x,z),door.a+a,{supper:true,pack:false,parka:true,colors:c,...more})
  }
  // A student in an apricot coat approaches on the hedge side of the
  // link between the two porches. Reverse before the utility tricycle.
  const link=site.southRide.arcadeLink,speed=1.717
  across(link(4.372,1.651),link(-9.027,1.68),7.464-speed*32.801,speed,17,{pack:true,parka:false})
  // The rider on the near lane clears the crossing before the camera
  // reaches it. Both are on a continuous circuit, including in free play.
  const cornerStart=actors.length
  follow(canteenCircuit(site),480,true,false,0,4.772)
  for(const [i,a] of actors.slice(cornerStart).entries()){
    const [u,v,t]=i?[-20.897,.073,3.168]:[-26.92,4.131,.48]
    const mark=lan(u,v)
    const k=a.path.reduce((j,q,k)=>dist(q,mark)<dist(a.path[j],mark)?k:j,0)
    Object.assign(a,{supper:true,cornerRider:true,frame:0,colors:i?14:16,pack:i===0,
      pony:i===0,start:(a.d+a.ds[k]-t*a.speed)%a.d})
  }
  // A dark coat goes north across the service opening. This is the
  // through sidewalk beyond the two dropped curbs, clear of the trees.
  const mouth=east(166)
  across(mouth(-10.823,6.963),mouth(15.403,6.963),12.139-1.547*63.943,1.547,14,
    {pack:true,pony:false,mouth:true})
  // The oncoming student keeps to the hedge side of the narrow path.
  const coat=actors[count]
  const hedge=coat.ds[5]+5.434
  Object.assign(coat,{colors:0,pack:true,parka:true,pony:true,book:true,aisle:true,
    start:(4*coat.d-hedge-66.98*coat.speed)%(2*coat.d)})
  // Keep the service staff and the students collecting parcels separate
  // from the timed route past the two canteens.
  r=rng(720271)
  path([E(-19.47,-6.87),E(-19.47,-35.33),E(20.117,-35.33)],27,true)
  path([E(-47.81,-35.779),E(-19.814,-35.779)],37,true)
  path([E(4.328,6.839),E(30.273,6.842),lockerWall(2.14,1.692),lockerWall(15.33,1.692)],26,true,true)
  path([E(9.341,-6.793),E(26.439,-6.793),E(29.53,-8.486),E(42.74,-8.486)],29,true,true)
  for(const [u,v] of [[-14.397,-19.848],[-14.323,-22.852],[8.719,-37.664]])
    stationary(...E(u,v),E.a+1.534,{staff:true,pack:false,book:false})
  stationary(...E(-16.236,-20.133),E.a-1.432,{book:true})
  stationary(...E(-14.592,-14.228),E.a-1.38,{book:false})
  stationary(...lockerWall(7.663,1.103),lockerWall.a,{pack:true})
  // The two students keep different sides of the narrow walk. The bike
  // returns on the service roads, so it never reverses on the spot.
  r=rng(135217)
  const end=groveLine.lengthM,steps=Math.round(end/1.133)
  follow(Array.from({length:steps+1},(_,i)=>groveLine(end*i/steps,.537)()),96)
  Object.assign(actors.at(-1),{parka:true,pack:false,grove:true})
  const way=Array.from({length:steps+1},(_,i)=>groveLine(4+(end-8)*i/steps,-.652)())
  const ride=curve([way.at(-1),F(-199.466,17.67),F(-199.356,13.77),
    F(-197.409,-51.552),F(-197.367,-56.108),F(-193.06,-56.116),
    F(-49.446,-56.106),F(-45.813,-56.116),F(-45.801,-51.6),
    F(-45.801,16.13),F(-45.801,20.164),way[0]],false,3)
  follow(way.concat(ride.slice(1)),461,true,false,0,3.968)
  const groveRider=actors.at(-1)
  Object.assign(groveRider,{grove:true,pack:true,book:false,frame:1,start:(groveRider.d+76.3-74.68*groveRider.speed)%groveRider.d})
  stationary(...F(-262.871,27.031),F.a+Math.PI,{pack:false})
  path([F(-246.554,21.07),F(-253.979,20.806),F(-254.701,17.856),F(-280.132,18.116)],48,true)
  path([F(-336.644,12.63),F(-336.573,-7.99),F(-348.247,-23.694)],55,true)
  // Students returning from evening classes. Each direction stays on its
  // own side of the aisles, rounding the corners before crossing the lobby.
  r=rng(587564)
  for(const h of halls.slice(1))for(const dir of [1,-1]){
    const first=h.id===1,e=(first?-33.128:-39.731)+dir*.398
    const w=(first?-78.144:h.id===4?-184.11:-184.198)-dir*.429
    const z=(first?11.412:11.079)+dir*.424
    const north=[],south=[]
    // Bend both lines gradually. The green stair doors in 2 and 4
    // project into the north gallery, as does the stand in 3.
    if(!first&&dir>0){
      if(h.id===4)north.push([-84,-z],[-87,-z+.188],[-91,-z+.188],[-94,-z],
        [-97.5,-z-.10],[-102,-z-.10],[-105,-z],[-125,-z],[-127.214,-z-.107],[-129.3,-z-.107])
      const mid=h.id===2?-126.827:h.id===3?-135.857:-132.192
      const pass=-z+(h.id===2?.137:.124)
      if(h.id===2)north.push([-112,-z],[-115,-z-.081],[-119,-z-.081])
      if(h.id!==4)north.push([mid+5,-z])
      north.push([mid+1.504,pass],[mid-2.36,pass],[mid-5,-z])
      south.push([w+9,z],[w+15,z-.283],[-148,z-.283])
      if(h.id===4)south.push([-142.431,z-.336],[-139.346,z])
      else south.push([-144,z])
      if(h.id!==3)south.push([-54,z],[-50,z+.07],[-45,z+.07],[-42.991,z])
    }else if(!first){
      if(h.id===2)north.push([-112,-z],[-115.62,-z-.217],[-118,-z-.217],[-122.361,-z])
      if(h.id===4)north.push([-84,-z],[-87,-z+.061],[-91,-z+.061],[-96,-z],[-98.5,-z-.248],[-101.6,-z-.248],[-106,-z],
        [-124,-z],[-127.2,-z-.234],[-128.96,-z-.234],[-130.414,-z])
      // Keep the opposing line clear of coats and bags at the south
      // displays, then round the bins beside the last courtyard column.
      south.push([w+9,z],[w+15,z-.14],[-142.13,z-.14],[-139.32,z])
      if(h.id!==3)south.push([-54,z],[-50,z+.214],[-45,z+.214],[-42.991,z])
    }
    const corner=first?w+(dir>0?.258:.094):w
    const loop=curve([[e,0],[e,-z+2.386],[e,-z],[e-2.086,-z],...north,[w+2.228,-z],
      [w,-z],[w,-z+2.099],[corner,z-2.24],[corner,z],[w+2.199,z],...south,[e-2.169,z],
      [e,z],[e,z-2.318],[e,0]].map(([x,z])=>h.f(x,z)),false,2)
    if(dir<0)loop.reverse()
    const before=actors.length
    follow(loop,first?120:dir>0?101:79,true)
    const speed=r(1.22,1.52)
    for(let i=before;i<actors.length;i++){
      const a=actors[i]
      a.teaching=h.id
      if(first)a.start=(a.start+14.26)%a.d
      a.speed=speed
      a.parka=r()<.57
    }
  }
  for(const seat of ctx.seats)if(seat.reading){
    person({x:seat.x,z:seat.z,a:seat.a+Math.PI,sit:true,seat,speed:0,size:r(.97,1.035),pack:false,book:false})
  }
  return actors
}

// Advance the step phase by exactly the same distance as the feet.
// On taking control, latch the accumulated offset. No position snap or
// catch-up sprint if the player wanders off or resumes the guide later.
export function walkClock(a,t,until=Infinity){
  const q=a.cues,u=Math.min(until,t)
  if(!q||u<=q[0][0])return t
  let i=1
  while(i<q.length&&q[i][0]<u)i++
  if(i===q.length)return t+q[i-1][1]
  const [x,p]=q[i-1],[y,r]=q[i]
  return t+lerp(p,r,(u-x)/(y-x))
}

// Keep the centre of the group open. A walker approaching along the
// same line moves to the closer free shoulder before reaching it. The
// shift is a function of distance, including when opening a photo stop.
export function passGroup(site,group,a,p,dt=1/60){
  if(a.cues||!a.path||a.cycle||!a.supper)return
  const x=a.sceneX,z=a.sceneZ,c=Math.cos(a.rotation),s=-Math.sin(a.rotation)
  let left=0,right=0,near=false
  const last=a.avoid||0
  for(const h of group){
    const dx=h.sceneX-x,dz=h.sceneZ-z
    const along=Math.abs(s*dx-c*dz),lat=c*dx+s*dz
    if(along>=3.42||Math.abs(lat)>1.319)continue
    const gap=.774*smooth((3.42-along)/2.35)
    if(Math.abs(lat)<gap)near=true
    left=Math.min(left,lat-gap)
    right=Math.max(right,lat+gap)
  }
  if(!near&&!last)return
  // Commit to one side for the duration of a pass. A centimetre of
  // heading change must not send a classmate across the entire aisle.
  const bias=Math.abs(last)>.025?Math.sign(last)*.853:(a.footSide??-.163)
  const delta=Math.abs(left)+bias<right?left:right
  const reach=(u,v)=>(!p||Math.hypot(u-p.x,v-p.z)>.622)&&site.valid(u,v,.289)&&
    Math.abs(site.floor(x,z)-site.floor(u,v))<.257
  let next=0
  if(near)for(let i=0;i<2;i++){
    const step=clamp(i?left+right-delta:delta,-1.375,1.375)
    if(!reach(x+c*step,z+s*step))continue
    next=step
    break
  }
  // A gallery visit can start at any time. Settle directly in that
  // case, but keep an ordinary passing step within a plausible speed.
  const limit=dt*3.274,amount=last+clamp(next-last,-limit,limit)
  a.avoid=0
  for(let step=amount;Math.abs(step)>.005;step*=.81){
    const u=x+step*c,v=z+step*s
    if(!reach(u,v))continue
    a.sceneX=u;a.sceneZ=v;a.avoid=step
    if(p)a.distance2=(u-p.x)**2+(v-p.z)**2
    break
  }
}

export function position(actor,t,out=[]){
  if(!actor.path){
    out[0]=actor.x;out[1]=actor.z;out[2]=actor.a
    return out
  }
  const {speed,d,loop,ds,path,start}=actor
  const travel=(actor.stopAt==null?t:forecourtTime(actor,t))*speed+start
  let m=travel%(loop?d:2*d),sign=!loop&&m>=d?-1:1
  if(sign===-1)m=2*d-m
  let lo=0,hi=ds.length-1
  while(lo<hi-1){
    const k=(lo+hi)>>1
    if(ds[k]>m)hi=k
    else lo=k
  }
  const a=path[lo],b=path[hi],k=clamp((m-ds[lo])/(ds[hi]-ds[lo]))
  const ang=actor.cycle?cyclePose(actor,lo,k,travel,ds[hi]-ds[lo]):
    Math.atan2((a[0]-b[0])*sign,(a[1]-b[1])*sign)
  let shift=loop?0:.084*sign
  if(actor.cues&&sign>0){
    // The group fans out where the fruit-shop pavement widens and
    // files past the trolley, the cargo bike and the fire cabinet.
    const span=(x,u,v,y)=>smooth((m-x)/(u-x))*smooth((y-m)/(y-v))
    if(actor.friend){
      shift-=.444*span(ds[11],ds[12]-3,ds[14]-8.427,ds[14]-4.682)
      shift-=.453*span(ds[14]+5.643,ds[14]+8.024,ds[20]-.39,ds[20]+1.382)
      shift-=.523*span(ds[20]+2.146,ds[20]+4.356,ds[21]+.743,ds[21]+2.525)
    }else if(actor.earbuds){
      shift-=.568*span(ds[24]+3.229,ds[25]-4.113,ds[25]-1.367,ds[25]-.187)
      shift-=.751*span(ds[25]+.911,ds[25]+2.697,ds[25]+3.459,ds[25]+5.144)
      shift+=.341*span(ds[25]+6.216,ds[25]+9.441,ds[26]+.562,ds[26]+4.136)
    }else if(actor.hood){
      shift+=.578*span(ds[11]+2.111,ds[12],ds[15]-6.31,ds[15]-4.593)
      shift+=.526*span(ds[15]-.047,ds[16]+1.667,ds[18]+1.7,ds[18]+4.128)
    }
  }
  out[0]=lerp(a[0],b[0],k)+shift*Math.cos(ang)
  out[1]=lerp(a[1],b[1],k)-shift*Math.sin(ang)
  out[2]=ang
  return out
}
