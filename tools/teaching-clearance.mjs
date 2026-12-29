import assert from 'node:assert/strict'
import {DoubleSide,MeshBasicMaterial,Raycaster,Scene,Vector3} from 'three'
import {layout} from '../src/world-data.js'
import {plant} from '../src/green.js'
import {furnish} from '../src/details.js'
import {places} from '../src/places.js'
import {M} from '../src/mesh.js'
import {northWash,storeWindow,boyaLanding,terracePortal,landingPanes,eastCore,westCore,hall100,halls,westTurn,northRoom,southRoom,annexRooms,courtDoors,lectureDoors,lectureTarget,lectureCross} from '../src/teaching-plan.js'
import {eastern,western,porchFoot} from '../src/teaching-link.js'
import {schoolTrip} from '../src/teaching-walk.js'
import {teachingViews} from '../src/teaching-views.js'
import {DEG,dist,lerp,pt} from '../src/math.js'

// Walkability alone won't catch a window, sign or sill drawn in a doorway.
// Cast through the actual opaque meshes at eye, waist and shin height, in
// short spans that follow the treads. Glass and moving leaves are separate.
const ctx=layout(),scene=new Scene(),parts=[]
plant(ctx)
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
for(const plan of [northRoom,southRoom])for(const u of plan.aisles){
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
// Viewed from the west corridor, the second pair of open doors is to
// the right of the through way. The landing and both jambs must be clear.
const west3=halls[3].f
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
for(const x of [northWash.lo+.739,northWash.hi-1])
  check('2 north recess',[second(x,-11.091),second(x,northWash.back-.591)])
check('2 east apron',[second(-89.671,12.259),second(-89.671,28.733)])
check('2-111 vestibule',[second(-130.514,-13.981),second(-130.514,-7.166)])
segment('2-111 opposite flight',second(-131.574,-14.136),second(-127.144,-14.136),1.58)
for(const d of [-.468,0,.468]){
  check('2 south stair',[second(storeWindow+d,11.103),second(storeWindow+d,17.841)])
  check('3 north window',[west3(-138.244+d,-11.101),west3(-138.244+d,-17.91)])
}
const fourth=halls[4].f
// At the boiler and the red sign the open leaves project toward
// the viewer, but the clear strip must continue past both handles.
for(const [n,x] of [[4,-144.424],[3,-167.893]])for(const dz of [10.52,11.08,11.57]){
  const f=halls[n].f
  for(const y of [.439,1.081,1.614])segment('Propped leaves '+n,f(x-1.842,dz),f(x+1.842,dz),y)
}
// Across the low chair backs and through the barred window. Measure
// at fixed height because the opposite end of this ray is outdoors.
segment('Fourth south light well',fourth(-83.043,14.818),fourth(-83.043,28.273),2.117)
check('Fourth three windows',[fourth(-136.265,11.09),fourth(-136.265,2.17),fourth(-131.914,2.17)])
segment('Fourth terrace flight',fourth(-135.922,2.085),fourth(-139.193,2.085),1.528)
for(const [x,z,v] of [[-137.812,11.12,17.862],[-82.775,11.12,17.862],[-83.349,-11.12,-17.24],[-132.296,-11.12,-7.389]]){
  check('Fourth stair bay '+x,[fourth(x,z),fourth(x,v)])
}
for(const t of [-.516,.041,.543]){
  segment('Fourth first stair',fourth(-88.992+t,-11.193),fourth(-88.992+t,-14.274),1.552)
  segment('Fourth second stair',fourth(-132.178,-14.157+t),fourth(-135.833,-14.157+t),1.552)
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
  function look(angle,d){
    segment(id+' camera',p,[p[0]-d*Math.sin(angle),p[1]-d*Math.cos(angle)],1.615)
  }
  for(let j=-2;j<=2;j++)look(yaw+j*.352,.572)
  for(let j=0;j<19;j++)look(yaw+j*2*Math.PI/19,.207)
}
console.log(rays-centreRays,'body and camera rays along five walks and at',teachingViews.length,'viewpoints.')
