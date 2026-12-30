import assert from 'node:assert/strict'
import {DoubleSide,MeshBasicMaterial,Raycaster,Scene,Vector3} from 'three'
import {inRect} from '../src/site.js'
import {washPlan} from '../src/teaching-water.js'
import {layout} from '../src/world-data.js'
import {plant} from '../src/green.js'
import {furnish} from '../src/details.js'
import {places} from '../src/places.js'
import {Batch,M} from '../src/mesh.js'
import {zhixingStair,fourthStair,boyaRecess,westInset,southJambs,fourthBay,fourthOpening,northWash,storeWindow,boyaLanding,terracePortal,landingPanes,eastCore,westCore,hall100,halls,westTurn,northFlight,greenEntry,northRooms,southRoom,annexRooms,courtDoors,lectureDoors,lectureTarget,lectureCross} from '../src/teaching-plan.js'
import {eastern,western,porchFoot} from '../src/teaching-link.js'
import {schoolTrip} from '../src/teaching-walk.js'
import {teachingViews} from '../src/teaching-views.js'
import {DEG,dist,lerp,pt} from '../src/math.js'

// Walkability alone won't catch a window, sign or sill drawn in a doorway.
// Cast through the actual opaque meshes at eye, waist and shin height, in
// short spans that follow the treads. Glass and moving leaves are separate.
const labels=[],led=[],paving=[]
const floorFinishes=new Set([M.hallFloor,M.schoolCourt,M.schoolDeck,M.gymStone])
class InspectionBatch extends Batch{
  floor(x,y,z,w,d,c,a=0,m=M.tile,uv){
    const cs=Math.abs(Math.cos(a)),sn=Math.abs(Math.sin(a))
    if(floorFinishes.has(m)&&x> -211&&x< -14&&z> -369&&z< -22&&y>0&&y<1&&Math.min(cs,sn)<1e-6){
      const u=(cs*w+sn*d)/2,v=(sn*w+cs*d)/2
      paving.push({x0:x-u,x1:x+u,z0:z-v,z1:z+v,y})
    }
    super.floor(x,y,z,w,d,c,a,m,uv)
  }
  face(f,u,y,v,w,h,c,m,...rest){
    if(m===M.schoolLight){
      const [x,z]=f(u,v)
      if(Math.abs(x-southJambs[3].x)<.56&&Math.abs(z-halls[3].z-12.31)<.61&&y>3&&y<3.32)
        led.push({x,y,z})
    }
    super.face(f,u,y,v,w,h,c,m,...rest)
  }
  label(f,u,y,v,w,h,text,...style){
    const [x,z]=f(u,v)
    if(x> -205&&x< -18&&z> -349&&z< -26&&y>0&&y<4.4&&w>.12&&h>.039)
      labels.push({g:f.sub(u,v),y,w,h,text})
    super.label(f,u,y,v,w,h,text,...style)
  }
}
const ctx=layout(new InspectionBatch()),scene=new Scene(),parts=[]
plant(ctx)
// Save placements before furnishing releases the per-cell lists.
const cabinets=[...ctx.catalogue.get('hydrant').groups.values()].flat()
  .filter(([x,y,z])=>x>=-201&&x<=-18&&z< -23&&z> -365&&y>.12&&y<4)
// A ray cast every few centimetres can miss millimetres of overlap
// between adjoining slabs. Check the axis-aligned finishes themselves.
assert(paving.length>80)
for(const [i,a] of paving.entries())for(const b of paving.slice(i+1)){
  if(Math.abs(a.y-b.y)>1e-5)continue
  const x=Math.max(a.x0,b.x0),z=Math.max(a.z0,b.z0)
  const w=Math.min(a.x1,b.x1)-x,d=Math.min(a.z1,b.z1)-z
  assert(Math.min(w,d)<1e-5,'Overlapping floor finishes at '+[x,z]+' size '+[w,d])
}
// The alternating inlays in 2 and 3 must cover the same uninterrupted
// rectangle as the grey stone in 4. A clipped strip would leave a gap.
for(const h of halls.slice(2)){
  const end=h.id===3?12.525+westInset:12.525
  const hall=paving.filter(t=>t.x0>=-196.961&&t.x1<=-181.899&&
    t.z0>=h.z-12.526-westInset&&t.z1<=h.z+end+.001&&Math.abs(t.y-h.level)<1e-5)
  const area=hall.reduce((sum,t)=>sum+(t.x1-t.x0)*(t.z1-t.z0),0)
  assert(Math.abs(area-15.06*(12.525+westInset+end))<1e-4,h.name+' west floor gap')
}
console.log(paving.length,'teaching floor finishes checked for overlap and all three west halls covered.')
// A cabinet can pass every route ray and still contain half a hedge.
// Check both render distances before furnish() consumes the instance lists.
// Potted plants inside the flag hall are separate from the garden models.
function checkPlanting(){
  const beds=[...ctx.site.hallFloors]
  for(const h of halls.slice(2))for(const rear of [false,true]){
    const {g,w,d}=washPlan(h,rear)
    const [x,z]=g(0,d/2)
    beds.push({x,z,c:Math.cos(g.a),s:Math.sin(g.a),w:w/2,d:d/2,level:h.level,
      place:{label:h.name+(rear?' west':' east')+' wash station'}})
  }
  let count=0
  for(const [name,model] of ctx.catalogue){
    if(!/^(?:privet-|laurel-|bare-|spring-leaf-|school:(?:bamboo|palm)|windmill-palm-)/.test(name))continue
    const sphere=model.geometry.boundingSphere
    const geometry=model.lod?[model.geometry,model.lod.coarse]:[model.geometry]
    for(const group of model.groups.values())for(const [x,y,z,a,w,h,d] of group){
      if(y>4.5||x>5||x< -230||z< -378||z> -10)continue
      const radius=(sphere.radius+sphere.center.length())*Math.max(w,h,d)
      const rooms=beds.filter(r=>inRect(x,z,r,radius))
      if(!rooms.length)continue
      const s=Math.sin(a),c=Math.cos(a)
      for(const mesh of geometry){
        const v=mesh.attributes.position.array
        for(let j=0;j<v.length;j+=3){
          const py=y+h*v[j+1]
          if(py>4.5)continue
          const px=x+w*c*v[j]+d*s*v[j+2],pz=z-w*s*v[j]+d*c*v[j+2]
          for(const r of rooms){
            if(py<r.level+.045||py>r.level+3.93)continue
            if(inRect(px,pz,r,-.015))assert.fail(name+' enters '+r.place.label+' at '+[px,py,pz])
          }
        }
      }
      count++
    }
  }
  assert(count>0)
  console.log(count,'nearby plant instances clear of interior rooms and all six wash stations.')
}
checkPlanting()
const material=new MeshBasicMaterial({side:DoubleSide})
ctx.b.flush(scene,material,parts)
furnish(ctx,scene,material,parts)
scene.updateMatrixWorld()
const areas=parts.filter(({x,z,radius:r})=>x+r> -212&&x-r< -14&&z+r> -365&&z-r< -20)
const names=Object.fromEntries(Object.entries(M).map(([name,id])=>[id,name]))
const ray=new Raycaster(),start=new Vector3(),dir=new Vector3()
let rays=0
function segment(id,p,q,y){
  start.set(p[0],ctx.site.floor(...p)+y,p[1])
  dir.set(q[0],ctx.site.floor(...q)+y,q[1]).sub(start)
  ray.far=dir.length()
  if(ray.far<.0001)return
  trace(id)
}
function trace(id){
  ray.set(start,dir.normalize())
  const hits=[]
  for(const {x,z,mesh,radius} of areas){
    if((x-start.x)**2+(z-start.z)**2>(radius+ray.far)**2)continue
    mesh.raycast(ray,hits)
  }
  rays++
  if(!hits.length)return
  const hit=hits.sort((a,b)=>a.distance-b.distance)[0],g=hit.object.geometry
  const what=g.name||names[g.attributes.styleId?.getX(hit.face.a)]||'mesh'
  assert.fail(id+' crosses '+what+' at '+hit.point.toArray().map(x=>x.toFixed(3)).join(', '))
}

// Check the printed area at five points. A sign can be in front of the
// wall and still be hidden by the door, a handle or the adjoining reveal.
for(const text of ['2-111','2-122','4-111','4-114','4-115','HFC','3-118','101-102','118'])assert(labels.some(q=>q.text===text),text)
for(const {g,y,w,h,text} of labels){
  for(const [sx,sy] of [[0,0],[.425,.35],[-.425,.35],[.425,-.35],[-.425,-.35]]){
    const [x,z]=g(w*sx,.00036)
    start.set(x,y+h*sy,z)
    dir.set(Math.sin(g.a),0,Math.cos(g.a))
    ray.far=.225
    trace('Label '+text)
  }
}
console.log(labels.length,'fixed signs clear of doors, handles and walls in',rays,'rays.')
rays=0

// The recessed cabinet by the west stairs in 2 used to be behind
// the finish wall. Sample both leaves, including their upper/lower edges.
assert(cabinets.length>=33)
for(const [x,y,z,a] of cabinets){
  const c=Math.cos(a),s=Math.sin(a)
  for(const u of [-.28,0,.28])for(const v of [.324,1,1.753]){
    start.set(x+u*c+.14*s,y+v,z-u*s+.14*c)
    dir.set(s,0,c)
    ray.far=.36
    trace('Recessed cabinet')
  }
}
console.log(cabinets.length,'fire cabinets unobstructed in',rays,'rays.')
rays=0

function check(id,path){
  for(let i=1;i<path.length;i++){
    const a=path[i-1],b=path[i],n=Math.ceil(dist(a,b)/1.74)
    let p=a
    for(let j=1;j<=n;j++){
      const q=[lerp(a[0],b[0],j/n),lerp(a[1],b[1],j/n)]
      for(const y of [1.57,.84,.33])segment(id,p,q,y)
      p=q
    }
  }
}
// On the return from the lift (31–32 s) both backs of the flag
// display must remain visible over the clipped hedge, with or without
// nearby details enabled. Stop just before reaching the fabric itself.
const qiushi=halls[1].f
for(const z of [-6.543,4.224]){
  segment('Qiushi flag bay '+z,qiushi(-53.577,10.671),qiushi(-39.97,z),1.752)
}
// Westbound up the narrow side flight and along the outside of 2-100.
check('2-100 north porch',[porchFoot(4.837,.698),porchFoot(.061,.698),porchFoot(.061,-3.73),porchFoot(.061,-17.922)])
for(const x of [eastern,western])check('arcade '+x,[halls[3].f(x,11.08),halls[2].f(x,-11.08)])
for(const u of hall100.doors)for(const d of [-.465,0,.465])
  check('2-100 doorway',[hall100.g(u+d,2.742),hall100.g(u+d,-3.47)])
for(const u of hall100.aisles)check('2-100 aisle',[hall100.g(u,-3.373),hall100.g(u,-28.655)])
for(const plan of [...northRooms,southRoom])for(const u of plan.aisles){
  const {entry,g,cross}=plan
  check(plan.label,[entry,g(plan.doors[0],cross),g(u,cross),g(u,-6.768)])
}
for(const {id,target,entry,g,offset,cross,aisles,doors} of annexRooms){
  for(const u of doors)check(id+' side door',[g(u,8.862),g(u,cross)])
  check(id,[entry,target,g(offset,cross)])
  for(const u of aisles)check(id,[g(offset,cross),g(u,cross),g(u,-5.954)])
  if(id==='study4'){
    const side=offset<0?-1:1
    check(id+' gallery entry',[g(8.812*side,4.108),g(5.592*side,4.108)])
  }
}
for(const [i,stair] of [[2,zhixingStair],[4,fourthStair]]){
  const f=halls[i].f
  for(const d of [-1.465,1.203]){
    const x=stair.x+d
    check('South landing '+i,[f(x,6.1),f(x,stair.front+stair.depth-.594)])
  }
  for(const z of [10.521,11.105,11.483])check('Straight return '+i,[f(stair.x,z),f(-178.792,z)])
}
const west3=halls[3].f
for(const d of [-1.616,0,1.616])
  check('Boya south stairs',[west3(-189.942+d,10.95),west3(-189.942+d,8.172+westInset+boyaRecess-.545)])
segment('Boya 3-118 return',west3(-190.227,11.157),west3(-178.62,11.157),1.577)
check('Boya stair landing',[west3(-141.08,11.18),west3(western,11.18),west3(western,23.64)])
for(const d of [-.562,0,.562]){
  segment('Boya open stair',west3(western-.28,13.971+d),west3(boyaLanding+.423,13.971+d),1.552)
  segment('Boya west link',west3(western+d,10.59),west3(western+d,27.17),1.552)
}
// The terrace facade is two openings with three windows, including
// where the projecting classroom used to obscure the lower storey.
for(const h of halls.slice(2))for(const x of [eastCore,westCore]){
  const at=(d,z)=>h.f(x+(x===eastCore?-d:d),-h.side*z)
  for(const z of [terracePortal,11.091])for(const k of [-.413,0,.413])
    check(h.name+' terrace doorway '+x+' at '+z,[at(2.487,z+k),at(6.613,z+k)])
  // The vertical mullion in 4 splits the lower glass down the middle.
  for(const z of landingPanes)for(const k of h.id===4?[-.51,-.18,.18,.51]:[-.51,0,.51])
    segment(h.name+' landing window '+x+' at '+z,at(2.441,z+k),at(6.948,z+k),1.554)
}
for(const h of halls.slice(2,4)){
  const q=h.f,s=h.side
  check(h.name+' paired stair entry',[q(-83.158,s*14.029),q(-87.911,s*14.029),q(-87.911,s*11.12)])
  segment(h.name+' east stair view',q(-89.604,s*11.087),q(-89.604,s*14.14),1.53)
}
const second=halls[2].f
// The upper gallery posts continue across the wash stations, but
// the lower grid must stop at the face of the tiled wall. Look at the
// lock and room tag from the middle of the aisle at both ends.
for(const h of halls.slice(2)){
  for(const x of [-72.858,h.id===3?-147.988:-149.37]){
    for(const k of [-.301,0,.301])for(const y of [.972,1.928])
      segment(h.name+' wash bay '+x,h.f(x+k,-h.side*11.237),h.f(x+k,-h.side*9.856),y)
  }
}
for(const x of [northWash.lo+.739,northWash.hi-1])
  check('2 north recess',[second(x,-11.091),second(x,northWash.back-.591)])
check('2 east apron',[second(-89.671,12.259),second(-89.671,28.733)])
check('2-111 vestibule',[second(-130.514,-13.981),second(-130.514,-7.166)])
// The same steps appear through two perpendicular doorways at 30–32 s.
segment('2-111 opposite flight',second(-131.574,-14.136),second(-126.568,-14.136),1.58)
segment('2 west stair head on',greenEntry(.798,1.864),greenEntry(.798,-2.371),1.616)
check('2 west stair through landing',[greenEntry(-.514,1.873),greenEntry(-.514,-1.19),northFlight(-4.18,-1.19)])
for(const {door,label} of northRooms)for(const u of [-.31,0,.31])
  segment(label+' desk view',door(.31+u,1.54),door(-.788+u,-3.64),1.488)
for(const d of [-.468,0,.468]){
  check('2 south stair',[second(storeWindow+d,11.103),second(storeWindow+d,17.841)])
  check('3 north window',[west3(-138.244+d,-11.101),west3(-138.244+d,-17.91)])
}
const fourth=halls[4].f
for(const delta of [-.316,0,.316]){
  const x=fourthOpening.x+delta
  check('Fourth opening opposite 福',[fourth(x,-11.12),fourth(x,fourthOpening.z+fourthOpening.depth-.54)])
}
// At 34.5 s, the dark return is usable to the closed glass. Check
// the actual collision surface as well as rendered walls on both sides.
const mid=fourthBay.left+fourthBay.width/2,stop=fourthBay.front-fourthBay.depth
for(const u of [-.977,0,.977]){
  const at=z=>fourth(mid+u,z)
  check('Fourth north side passage',[at(-11.217),at(stop+.523)])
  for(let z=-11.217;z>=stop+.523;z-=.127){
    assert(ctx.site.valid(...at(z),.347),'Side passage blocked at '+[u,z])
    assert(Math.abs(ctx.site.floor(...at(z))-halls[4].level)<.005)
  }
  assert(ctx.site.roomAt(...at(stop+.79))?.place.label.includes('侧廊'))
}
for(const d of [-.381,.381]){
  const at=z=>fourth(mid+d,z)
  assert(ctx.site.blocked(...at(stop),.213,halls[4].level),'Missing closed glass')
  segment('Fourth north glass',at(-11.278),at(stop-1.397),1.683)
}
for(const z of [-10.743,-11.084,-11.651]){
  check('Fourth yellow corner',[fourth(-138.669,z),fourth(-150.1,z)])
}
// At the boiler and the red sign the open leaves project toward
// the viewer, but the clear strip must continue past both handles.
for(const [n,x] of [[4,-144.424],[3,-167.893]])for(const dz of [10.52,11.08,11.57]){
  const f=halls[n].f
  for(const y of [.439,1.081,1.614])segment('Propped leaves '+n,f(x-1.842,dz),f(x+1.842,dz),y)
}
// From the actual LEDs to the passage, including the lintel edge.
assert(led.length>0,'Missing display above Boya door')
for(const {x,y,z} of led){
  start.set(x,y,z-.001)
  dir.set(0,0,-1)
  ray.far=1.29
  trace('Boya display face')
}
// Across the low chair backs and through the barred window. Measure
// at fixed height because the opposite end of this ray is outdoors.
segment('Fourth south light well',fourth(-83.043,14.818),fourth(-83.043,28.273),2.117)
check('Fourth chair aisle',[fourth(-82.783,13.411),fourth(-82.783,16.482),fourth(-84.61,16.482),fourth(-84.61,17.441)])
// The opening under the upper flight must not conceal the sign or the
// white store door during the turn back toward the terrace at 77 s.
segment('Fourth blue warning',fourth(-82.907,12.954),fourth(-84.841,17.957),1.778)
segment('Fourth store',fourth(-82.907,12.954),fourth(-84.121,18.645),1.019)
check('Fourth three windows',[fourth(-136.265,11.09),fourth(-136.265,2.17),fourth(-131.914,2.17)])
segment('Fourth terrace flight',fourth(-135.922,2.085),fourth(-139.193,2.085),1.528)
for(const [x,z,v] of [[-137.812,11.12,17.862],[-82.775,11.12,17.862],[-83.349,-11.12,-17.24],[-132.296,-11.12,-7.389]]){
  check('Fourth stair bay '+x,[fourth(x,z),fourth(x,v)])
}
for(const t of [-.516,.041,.543]){
  segment('Fourth first stair',fourth(-88.992+t,-11.193),fourth(-88.992+t,-14.274),1.552)
  segment('Fourth second stair',fourth(-132.192+t,-11.193),fourth(-132.192+t,-15.332),1.552)
  // The same end doors can be seen from the three windows on the
  // return leg. A wall placed across either opening hides the other.
  check('Fourth return alignment',[fourth(-136.512+t,6.838),fourth(-136.512+t,1.771),fourth(-136.512+t,-11.163),fourth(-136.512+t,-16.217)])
}
for(const u of courtDoors.doors)
  check('Fourth court doors',[courtDoors.g(u,10.751),courtDoors.g(u,-4.279)])
for(const u of lectureDoors.doors)
  check('lecture',[lectureDoors.g(u,1.654),lectureDoors.g(u,-1.36),lectureCross,lectureTarget])
for(const h of halls.slice(1)){
  // The north flight is beyond the aisle. Its former side wall must
  // not mask the chairs or the glass behind them at eye height.
  if(h.id>1){
    for(const z of [-11.274,-10.956,-10.634]){
      check(h.name+' west approach',[h.f(-178,z),h.f(-191.603,z)])
      segment(h.name+' west glass',h.f(-189.478,z),h.f(-196.226,z),1.593)
    }
  }
  const x=westTurn(h),e=h.id===1?-33.062:-39.469
  for(const delta of [-.317,0,.317]){
    check(h.name+' west',[h.f(x,delta),h.f(x-12,delta)])
    check(h.name+' east',[h.f(e,delta),h.f(-18.8,delta)])
  }
}
const points=places(ctx)
const walks=['teach1','teach2','teach3','teach4','link'].map(id=>
  [id,schoolTrip(id,key=>points.find(p=>p.id===key)).route])
for(const [id,route] of walks)check(id,route)
console.log(rays,'clear sight lines along the guided walks, classroom entrances, aisles and arcades.')

// A clear centre line still lets an outstretched door handle clip a sleeve.
// Trace the sides of the legs, waist, shoulders and head along each segment.
const centreRays=rays
for(const [id,route] of walks){
  for(let i=1;i<route.length;i++){
    const a=route[i-1],b=route[i],d=dist(a,b)
    if(d<.00001)continue
    const n=Math.ceil(d/1.7),dx=(b[1]-a[1])/d,dz=(a[0]-b[0])/d
    for(const [y,r] of [[.42,.169],[.94,.26],[1.474,.26],[1.76,.123]])for(const side of [-1,1]){
      const point=t=>[lerp(a[0],b[0],t)+dx*r*side,lerp(a[1],b[1],t)+dz*r*side]
      let p=point(0)
      for(let j=1;j<=n;j++){
        const q=point(j/n)
        segment(id+' segment '+i+' side '+side,p,q,y)
        p=q
      }
    }
  }
}
// Include meshes without a solid collider. A close-up needs a clear
// forward cone and enough space to turn the camera in place.
for(const [id,,,pose] of teachingViews){
  const p=pt(...pose),yaw=pose[2]*DEG
  // Spawn uses a radius of .36 m. Keep room to pivot by a pier or a jamb.
  assert(ctx.site.valid(...p,.42),id+' has no room to turn')
  function look(angle,d){
    segment(id+' camera',p,[p[0]-d*Math.sin(angle),p[1]-d*Math.cos(angle)],1.615)
  }
  for(let j=-2;j<=2;j++)look(yaw+j*.352,.572)
  for(let j=0;j<19;j++)look(yaw+j*2*Math.PI/19,.207)
}
console.log(rays-centreRays,'body and camera rays along five walks and at',teachingViews.length,'viewpoints.')
