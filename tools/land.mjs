import {layout} from '../src/world-data.js'
import {plant} from '../src/green.js'
import {Navigation,Pathfinder} from '../src/navigation.js'
import {places} from '../src/places.js'
import {dist,rng,contains} from '../src/math.js'
import {walkBoundary as boundary} from '../src/site.js'
import assert from 'node:assert/strict'

const ctx=layout()
plant(ctx)
const site=ctx.site,poi=places(ctx),nav=new Navigation(site),pf=new Pathfinder(site)
nav.anchors=poi.filter(p=>!p.indoor)
const random=rng(673)
const inputs=[]
while(inputs.length<Number(process.argv[2]||144)){
 const p=[random(-671,431),random(-1681,218)]
 if(contains(boundary,...p))inputs.push(p)
}
for(const r of site.footprints)if(r.w>7&&r.d>4&&contains(boundary,r.x,r.z))inputs.push([r.x,r.z])
inputs.push([105,-80],[55,-56],[31,-590.08],[51,-577],[64,27],[39,-589],[166,-588])
let errors=0,corrected=0,max=0,worst=0,ms=0
for(const p of inputs){
 const old=site.safe(...p,.51)
 const start=performance.now()
 const landing=nav.landing(...p)
 const time=performance.now()-start
 ms+=time;worst=Math.max(time,worst)
 if(dist(landing,old)>.001)corrected++
 max=Math.max(max,dist(landing,p))
 assert(site.valid(...landing,.33))
 const anchor=nav.anchors.reduce((a,b)=>dist(a.target,p)<dist(b.target,p)?a:b)
 const path=pf.find(landing,anchor.target)
 if(!path){
   if(errors<12)console.log('No exit',p,landing,anchor.id)
   errors++
 }
}
console.log(inputs.length,'landings,',errors,'without exit,',corrected,'adjusted, max offset',Math.round(max*10)/10,'m, avg',Math.round(ms/inputs.length*10)/10,'ms, worst',Math.round(worst),'ms')
assert.equal(errors,0)
