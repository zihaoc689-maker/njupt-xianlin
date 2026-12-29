import assert from 'node:assert/strict'
import {mkdirSync,writeFileSync} from 'node:fs'
import {layout} from '../src/world-data.js'
import {terrain,renderRoads} from '../src/roads.js'
import {Batch,M} from '../src/mesh.js'
import {S,frame,along,dist} from '../src/math.js'

// Intersect the actual rendered triangles in plan, including the seams and
// mitred corners. Over the intersection the difference of two planes is affine,
// so its maximum occurs at a vertex. A centre-line or raster test can miss it.
const tile=5,key=(x,z)=>x*8192+z
const cells=new Map()
let base=-Infinity,serial=0,checks=0
function triangle(a,b,c){
  const x=a[0],z=a[2],u=b[0]-x,v=b[2]-z,m=c[0]-x,n=c[2]-z,det=u*n-v*m
  if(Math.abs(det)<1e-10)return
  const h=b[1]-a[1],k=c[1]-a[1]
  return {x,z,y:a[1],gx:(h*n-k*v)/det,gz:(u*k-m*h)/det,
    poly:det>0?[a,b,c]:[a,c,b], lo:Math.min(x,b[0],c[0]),hi:Math.max(x,b[0],c[0]),
    top:Math.min(z,b[2],c[2]),bot:Math.max(z,b[2],c[2])}
}
function visit(t,fn){
  for(let j=Math.floor(t.top/tile);j<=Math.floor(t.bot/tile);j++)
    for(let i=Math.floor(t.lo/tile);i<=Math.floor(t.hi/tile);i++)fn(key(i,j))
}
function cut(list,a,b){
  const vx=b[0]-a[0],vz=b[2]-a[2]
  const side=p=>vx*(p[2]-a[2])-vz*(p[0]-a[0])
  let p=list.at(-1),u=side(p)
  const out=[]
  for(const q of list){
    let v=side(q)
    if((v<0)!==(u<0)){
      const t=u/(u-v)
      out.push([p[0]+(q[0]-p[0])*t,0,p[2]+(q[2]-p[2])*t])
    }
    if(v>=0)out.push(q)
    u=v;p=q
  }
  return out
}
const height=(t,x,z)=>t.y+(x-t.x)*t.gx+(z-t.z)*t.gz
// Coplanar clipping returns points even along a shared boundary. Two
// different cuts of a rotated edge can also differ by one Float32 step.
// Compare twice the overlap area to its perimeter at that precision.
function sharedEdge(poly){
  const [x,,z]=poly[0]
  let twice=0,perimeter=0,prev=poly.at(-1)
  for(const p of poly){
    const dx=p[0]-prev[0],dz=p[2]-prev[2]
    twice+=(prev[0]-x)*dz-(prev[2]-z)*dx
    perimeter+=Math.hypot(dx,dz)
    prev=p
  }
  return Math.abs(twice)<=perimeter*2**(Math.floor(Math.log2(Math.max(1,Math.abs(x),Math.abs(z))))-23)
}
const {site,b:scenery}=layout()
const overlaps=new Set()
let sportsFaces=0
// These playable surfaces have no solid obstacle to intersect. Test the
// actual court and track paving in plan, including arc end caps beyond the
// track's old rectangular movement proxy.
for(const buf of scenery.buffers.values()){
  const get=i=>{const j=3*buf.idx[i];return [buf.p[j],buf.p[j+1],buf.p[j+2]]}
  for(let i=0;i<buf.i;i+=3){
    const mat=buf.s[buf.idx[i]]
    if(mat!==M.track&&mat!==M.oldTrack&&mat!==M.sportTile&&mat!==M.field&&mat!==M.sand)continue
    const t=triangle(get(i),get(i+1),get(i+2))
    if(!t)continue
    t.sport=true
    sportsFaces++
    visit(t,k=>{
      let list=cells.get(k)
      if(!list)cells.set(k,list=[])
      list.push(t)
    })
  }
}
assert(sportsFaces>0)
terrain({
  floor(x,y){base=Math.max(base,y)},
  tri(a,b,c){
    const t=triangle(a,b,c)
    if(!t)return
    visit(t,k=>{
      let list=cells.get(k)
      if(!list)cells.set(k,list=[])
      list.push(t)
    })
  }
},site)
assert(Number.isFinite(base))
const rows=[],create=(label,type,idx)=>{let row={label,type,idx,faces:0,worst:-Infinity};rows.push(row);return row}
let active
function compare(a,b,c){
  // The track tangents and the court aprons touch the walk. Their
  // positions above come from Float32 vertex buffers. Use the same
  // coordinates on this side of the seam, including the kerb corners.
  const road=triangle(a.map(Math.fround),b.map(Math.fround),c.map(Math.fround))
  if(!road||!active)return
  active.faces++;serial++
  function update(x,z,value){
    if(value>active.worst){
      active.worst=value
      active.map=[Math.round(x/S+1180),Math.round(z/S+3000)]
    }
  }
  for(const v of road.poly)update(v[0],v[2],base-v[1])
  visit(road,k=>{
    const list=cells.get(k)
    if(!list)return
    for(const t of list){
      if(t.serial===serial||t.lo>road.hi||t.hi<road.lo||t.top>road.bot||t.bot<road.top)continue
      t.serial=serial
      let poly=t.poly
      for(let i=0;i<3&&poly.length;i++)poly=cut(poly,road.poly[i],road.poly[(i+1)%3])
      if(!poly.length)continue
      if(t.sport){
        if(sharedEdge(poly))continue
        const id=active.label+' #'+active.idx
        if(!overlaps.has(id)){
          overlaps.add(id)
          const [x,,z]=poly[0]
          console.log('Court surface intersects',id,Math.round(x/S+1180),Math.round(z/S+3000))
        }
        continue
      }
      checks++
      for(const [x,,z] of poly)update(x,z,height(t,x,z)-height(road,x,z))
    }
  })
}
// Observe the generated surfaces without retaining a second copy of all the
// mesh buffers, or counting unrelated vertical faces of the fence and lights.
class Paving extends Batch{
  tri(a,b,c,tint,m){if(m===M.curb&&Math.min(a[1],b[1],c[1])<-.1)return
    if([M.asphalt,M.footworn,M.schoolDeck,M.trailStone,M.greenChecks,M.winterSward,M.arcadeStone,M.groveWalk,M.courtBrick,M.sportBrick,M.roadSlab,M.grassGrid,M.resinWalk,M.gravel,M.tile,M.paving,M.herringbone,M.plazaStone,M.westPaving,M.cutStone,M.gateSquare,M.forecourt,M.libraryCourt,M.avenue,M.promenade,M.path,M.meadowStone,M.curb,M.step,M.gutter].includes(m))compare(a,b,c)}
  quad(a,b,c,d,tint,m){this.tri(a,b,c,tint,m);this.tri(a,c,d,tint,m)}
  box(){}
  post(){}
  rod(){}
}
function track(list,group,section){
  return new Proxy(list,{get(array,prop){
    if(prop!==Symbol.iterator)return Reflect.get(array,prop)
    return function*(){
      for(const [i,r] of array.entries()){
        active=create(r.name||group,r.type,i)
        active.section=section
        yield r
      }
      active=null
    }
  }})
}
const data=Object.create(site)
data.streets=track(site.streets,'支路','校内道路')
data.squares=track(site.squares,'广场','场地铺装')
data.outside=track(site.outside,'外围道路','校外道路')
data.approaches=track(site.approaches,'校门衔接','校门衔接')
data.block=()=>{}
renderRoads(new Paving(),data)
assert.equal(rows.length,site.streets.length+site.squares.length+site.outside.length+site.approaches.length)
for(let r of rows)assert(r.faces>0,'No paving triangles for '+r.section+' #'+r.idx+' '+r.label+' ('+r.type+')')
let samples=0
for(const r of site.streets){
  if(r.type==='trail')continue
  const edge=r.width*.5+r.walk
  along(r.path,.38,(x,z,a)=>{
    const f=frame(x,z,a)
    for(const d of [-edge,-r.width*.5,-r.width*.25,0,r.width*.25,r.width*.5,edge]){
      samples++
      assert(site.elevation(...f(0,d))<.00001,'bump at '+[r.name,x,z,d])
    }
  })
}
const problems=rows.filter(r=>r.worst>=0)
const report={streets:site.streets.length,outside:site.outside.length,approaches:site.approaches.length,squares:site.squares.length,
  trails:site.streets.filter(r=>r.type==='trail').length,faces:serial,checks,samples,sportsFaces,sportsOverlaps:overlaps.size,problems:problems.length,
  clearance:+(-Math.max(...rows.map(r=>r.worst))).toFixed(4)}
console.log('Road geometry',report)
for(const r of problems)console.log(r.idx,r.label,r.type,'+'+r.worst.toFixed(3)+'m',r.map)
mkdirSync('.test',{recursive:true})
writeFileSync('.test/roads.json',JSON.stringify({report,rows},null,2))
assert.equal(overlaps.size,0,'A playing field overlaps a street or plaza')
assert(report.clearance>.025,'Terrain penetrates road or plaza, or clearance is under 25 mm.')
if(process.argv.includes('--csv')){
  const types={slab:'铺板',red:'红色铺装',resin:'树脂步道','grass-grid':'植草砖',parking:'停车区',pavers:'铺砖',forecourt:'门前广场',stone:'石面',gravel:'砂石',axis:'主轴',
    path:'步道',street:'道路',bridge:'桥面',trail:'山径',round:'环岛',approach:'出入口'}
  const lines=['范围,组内编号,名称,类型,检查三角面数,最小净距(毫米),最近点地图横坐标,最近点地图纵坐标,结果']
  for(const r of rows){
    assert(r.map&&r.section&&types[r.type],`Missing CSV data for ${r.label}: ${r.type}`)
    const label='"'+r.label.replaceAll('"','""')+'"'
    lines.push([r.section,r.idx,label,types[r.type],r.faces,(-1000*r.worst).toFixed(2),...r.map,'通过'].join(','))
  }
  mkdirSync('docs',{recursive:true})
  writeFileSync('docs/roads.csv','\ufeff'+lines.join('\r\n')+'\r\n')
}
