import {execFileSync} from 'node:child_process'
import assert from 'node:assert/strict'
import {layout} from '../src/world-data.js'
import {plant} from '../src/green.js'
import {exteriorLabel} from '../src/exterior-places.js'
import {places,nearest} from '../src/places.js'
import {dx,walkEdge} from '../src/dingxin.js'
import {signTargets,letterDirectories} from '../src/directory.js'
import {arrive,pairs,extras,rideStops} from '../src/visits.js'
import {Player} from '../src/player.js'
import {Vector3} from 'three'
import {pt} from '../src/math.js'
import {walkAll} from './walk.mjs'
import {meilan} from './meilan.mjs'
import {southGate} from './south-gate.mjs'
import {traffic} from './traffic.mjs'
import {scholarStone} from '../src/grove.js'
import {lamps} from './lamps.mjs'
import {surfaces} from './surfaces.mjs'
import {southRide} from './south-ride.mjs'
import {gatewayRoute} from './gateway-route.mjs'
import {westRoute} from './west-route.mjs'
import {libraryRoute} from './library-route.mjs'
import {groveRoute} from './grove-route.mjs'
import {teachingRoute} from './teaching-route.mjs'
import {teachingViews} from '../src/teaching-views.js'
import {halls} from '../src/teaching-plan.js'
import {trackRoute} from './track-route.mjs'
import {activityRoute} from './activity-route.mjs'
import {films} from './gallery-data.mjs'
import {thirdCanteen} from './third-canteen.mjs'
import {eastGate} from './east-gate.mjs'
import {northRoute} from './north-route.mjs'

const script=(name,...args)=>{
  console.log('\n•',name,...args)
  execFileSync(process.execPath,['tools/'+name+'.mjs',...args],{stdio:'inherit',windowsHide:true,timeout:name==='invitations'?410000:180000})
}
const ctx=layout()
// A misplaced argument in a cylinder can turn a small fitting into a
// kilometre-wide obstruction. Test the actual mesh, not just collision proxies.
for(const [name,model] of ctx.catalogue){
  const {center,radius}=model.geometry.boundingSphere
  assert(radius>0&&radius+center.length()<75,'Invalid reusable model bounds for '+name)
  for(const group of model.groups.values())for(const a of group){
    assert(a.slice(0,7).every(Number.isFinite),name+' has a non-finite transform')
    assert(Math.max(...a.slice(4,7).map(Math.abs))*radius<100,name+' is oversized')
  }
}
for(const batch of [ctx.b,ctx.clear])for(const [id,bucket] of batch.buffers){
  assert(bucket.bake().boundingSphere.radius<212,'Invalid scenery bounds for '+id)
}
plant(ctx)
let crowns=0
for(const [name,m] of ctx.catalogue){
  if(!/^(bare-poplar-|bare-plane-|winter-plane-|arena-wrapped-|orchard-)\D*\d+$/.test(name))continue
  const leaf=ctx.catalogue.get('spring-leaf-'+name.replace(/^winter-/,''))
  assert(leaf&&leaf.cast&&m.range===leaf.range,'No summer crown for '+name)
  assert.deepEqual(leaf.groups,m.groups,'Detached canopy for '+name)
  for(const group of m.groups.values())crowns+=group.length
}
assert(crowns>1200)
for(const o of ctx.site.objects)if(o.kind==='tree'){
  const [u,v]=scholarStone.local(o.x,o.z)
  assert(v<=0||v>=14||Math.abs(u)>3.75,'Tree blocking 天道酬勤')
}
console.log(crowns,'seasonal crowns aligned and clear approach at the scholar stone.')
const points=places(ctx)
assert.equal(new Set(points.map(p=>p.id)).size,points.length)
assert.equal(points.length,191)
assert.equal(points.filter(p=>p.stamp).length,16)
assert.equal(points.filter(p=>p.indoor).length,19)
assert.equal(ctx.site.pads.length,81)
assert.equal(ctx.directories.length,ctx.signposts.length,'A campus sign is inside an obstruction')
letterDirectories(ctx,points)
surfaces(ctx)
lamps(ctx)
for(const board of ctx.directories){
  const rows=signTargets(ctx,points,board)
  assert.equal(rows.length,2)
  for(const {target,name} of rows){
    const [x,z]=board.f.local(...target),reverse=board.f.sub(0,0,Math.PI).local(...target)
    assert(name&&Math.hypot(x,z)>1&&Math.hypot(x+reverse[0],z+reverse[1])<1e-8,board.title+' → '+name)
  }
}
// Match ground-level location text to the model, including the two
// intersections where a trail used to take precedence over the promenade.
const outdoor=points.filter(p=>!p.indoor)
let labels=0
for(const p of outdoor)assert.equal(nearest(outdoor,...p.target)?.id,p.id)
for(let d=dx.start;d<dx.end;d+=.5)for(const x of [dx.left+.21,20.5,walkEdge(-d)-.21]){
  const id=nearest(outdoor,x,-d)?.id
  assert(id==='wisteria'||id==='dingxin','Incorrect walkway label at '+[x,-d])
  labels++
}
for(const q of outdoor.filter(p=>p.fields)){
  assert(q.fields.length,q.id)
  for(const {f,w,d,type} of q.fields)for(const ix of [-1,0,1])for(const iy of [-1,0,1]){
    if(type==='track'&&ix&&iy)continue
    const xy=f((w/2-.15)*ix,(d/2-.15)*iy)
    assert.equal(nearest(outdoor,...xy)?.id,q.id,'Incorrect court label at '+xy)
    labels++
  }
}
console.log(labels,'walkway and sports ground labels checked.')
// Album links must result in legal playable positions, including for the
// high viewpoints whose camera cannot double as a pedestrian landing.
const get=id=>points.find(p=>p.id===id)
const stops=[...rideStops,...pairs,...extras]
assert.deepEqual(new Set(rideStops.map(x=>x[4])),new Set(films.map(x=>x[0])),'Video coverage')
assert.equal(new Set(stops.map(x=>x[0])).size,stops.length)
assert.equal(arrive('#visit/unknown',get),undefined)
const openAir=new Set([
  't1-portland','t1-entry','t1-columns',
  't2-entry','t2-parking','t2-reverse','t2-shrubs','t2-tower','t2-low','t2-apron',
  't3-entry','t3-north','t3-deck','t3-racks','t3-landing',
  't4-entry','t4-desks','t4-parking','t4-lookback','t4-court','t4-deck','t4-eastern','t4-avenue'
])
const indoorViews=new Set(teachingViews.map(row=>row[0]).filter(id=>!id.startsWith('link-')&&!openAir.has(id)))
assert(indoorViews.size>=100)
assert.equal(openAir.size+indoorViews.size,teachingViews.filter(([id])=>id[0]==='t').length)
for(const [id,title,,pose] of stops){
  const student=Object.assign(Object.create(Player.prototype),{
    site:ctx.site,pos:new Vector3(),boom:6,bike:{root:{},reset(){}}
  })
  const weather={mode:0}
  assert.equal(arrive('#visit/'+id,get,student,weather),title)
  const {x,y,z}=student.pos
  assert(ctx.site.valid(x,z,.36,Array.isArray(pose)&&pose[9]?0:Infinity)&&Number.isFinite(y),id)
  assert.equal(weather.winter,Array.isArray(pose)&&!!pose[10],id)
  if(indoorViews.has(id)){
    const r=ctx.site.roomAt(x,z),h=halls[Number(id[1])]
    assert(r?.place?.label.startsWith(h.name)&&weather.winter&&weather.mode===2&&student.first,id)
    assert.equal(y,h.level,id)
  }else if(weather.winter){
    assert.equal(!!ctx.site.roomAt(x,z),false,'Outdoor video entered a room at '+id)
    const area=exteriorLabel(ctx.site,x,y,z,nearest(outdoor,x,z),ctx.site.roadAt(x,z,1.46))
    assert(area,'Missing area at '+id)
    if(id==='t4-avenue'){
      // End the shot between the entrance columns, beyond the door to Hall 4.
      const h=halls[4],[u,v]=h.f.local(x,z)
      assert(u>h.front&&u<h.front+3&&Math.abs(v)<3&&student.first&&weather.mode===2,id)
    }
    const expected={'east-boards':'战邮路 · 宣传栏','east-post':'南邮仙林邮局','east-shade':'东门取餐柜','east-readers':'东门 · 人行自行车通道','east-parcels':'快递服务中心',bronze:'后母戊鼎','low-stand':'西看台下停车道','east-window':'北区运动场东看台','sports-under':'新体育馆中庭','clinic-canopy':'门诊部','return-stair':'新体育馆 1 号门'}
    if(expected[id])assert.equal(area,expected[id],id)
  }
  assert.equal(student.riding,!!pose[6]&&Array.isArray(pose),id)
  if(Array.isArray(pose)&&!pose[7]){
    const [u,v]=pt(...pose)
    assert(Math.hypot(x-u,z-v)<.02,'Shifted album viewpoint '+id)
    assert.equal(weather.mode,pose[4]||0,id)
  }
}
console.log(stops.length,'album destinations validated.')
for(const p of points){
  assert(ctx.site.valid(...p.target,.435),p.id)
  const [x,z]=p.target,cp=Math.cos(p.pitch)
  const origin={x,y:ctx.site.floor(x,z)+1.615,z}
  const dir={x:Math.sin(p.yaw)*cp,y:-Math.sin(p.pitch),z:Math.cos(p.yaw)*cp}
  const range=ctx.site.cameraRange(origin,dir,6)
  assert(range>=(p.flat||p.id==='lake'?6:4.3),'Obstructed arrival view at '+p.id)
  if(p.flat)assert(ctx.site.floor(x,z)>-.07,'Residence landing on grass at '+p.id)
  assert.equal(!!ctx.site.roomAt(...p.target),!!p.indoor,p.id)
}
for(const step of [1/12,1/30,1/120])assert.equal(walkAll(ctx,[],step).length,0)
console.log('\n• Exterior route tests')
for(let test of [meilan,southGate,eastGate,traffic,southRide,gatewayRoute,westRoute,libraryRoute,activityRoute,groveRoute,trackRoute,northRoute])test(ctx)
thirdCanteen(ctx,points)
teachingRoute(ctx,points)
script('teaching-clearance')
script('frame-pacing')
script('draw-culling')
script('road-audit')
script('junctions')
script('road-access')
script('promenade')
script('court')
script('shore')
script('land','1250')
script('auto')
if(!process.argv.includes('--cpu')){
  script('build')
  script('build','--test')
  for(const task of ['lock','mouse','controls','ride','quality','season','rooms','scenery','paving-stability','avenue-play','window-stability','night-walk','day-ride','third-ride','east-walk','grove-walk','track-walk','teaching-walk','touch','release','updates','invitations'])script(task)
}
console.log('\nAll checks passed.')
