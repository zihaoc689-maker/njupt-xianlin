import {layout} from '../src/world-data.js'
import {X,Z,pt,frame,DEG,TAU,offset,contains,dist,along,S} from '../src/math.js'
import {boundary} from '../src/site.js'
const ctx=layout(),site=ctx.site
const loc=(x,z)=>[Math.round(x/S+1180),Math.round(z/S+3000)].join(',')
console.log('count',site.objects.length,site.footprints.length,'dorms',site.pads.length, 'three', ctx.west.x,ctx.west.z)
for(let road of site.streets){
 const hits=new Map()
 along(road.path,1,(x,z)=>{
   const o=site.blocked(x,z,.43)
   if(o&&o.kind!=='edge'&&o.kind!=='island'&&o.kind!=='tree'&&o.kind!=='prop'){
     hits.set(o,1+(hits.get(o)||0))
   }
 })
 if(hits.size&&road.width>6)console.log(road.name,road.width,loc(...road.path[0]),'->',loc(...road.path.at(-1)),Array.from(hits).map(([b,v])=>loc(b.x,b.z)+'/'+b.kind+'/'+v))
}
for(const pad of site.pads){
 let [x,z]=pad.pos
 const f=frame(x,z,pad.a)
 let [p,q]=pad.target
 if(!site.valid(p,q,.41))console.log('pad invalid',pad.label,loc(x,z),loc(p,q),site.blocked(p,q,.41)?.kind)
 const o=site.blocked(x,z)
 let corners=[[o.w,o.d],[o.w,-o.d],[-o.w,o.d],[-o.w,-o.d]]
 if(corners.some(([a,b])=>!contains(boundary,...f(a,b))))console.log('out',pad.label,loc(x,z))
}
console.log('fourth',loc(...ctx.west(-58,258)))
