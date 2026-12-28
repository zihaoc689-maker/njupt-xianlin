import {layout} from '../src/world-data.js'
import {places} from '../src/places.js'
import {plant} from '../src/green.js'
import {Pathfinder,clearSegment} from '../src/navigation.js'
import {dist} from '../src/math.js'

const ctx=layout()
plant(ctx)
const site=ctx.site,poi=places(ctx),pf=new Pathfinder(site)
const dirs=process.argv.slice(2)
const ids=dirs.length?dirs:['south','reading','north','square','track1','peak','class','dining','court2','west','lake','gym2','wisteria','dorm1','dorm56','east','faculty16']
const start=performance.now()
let prev=poi[0],errors=0
for(const id of ids[0]==='all'?poi.map(p=>p.id):ids){
 const p=poi.find(q=>q.id===id)
 if(!p)throw Error(id)
 const t=performance.now()
 const path=pf.find(prev.target,p.target)
 const len=path?.slice(1).reduce((sum,f,i)=>sum+dist(path[i],f),0)||0
 if(!path)errors++
 const bad=path?.slice(1).map((f,i)=>!clearSegment(site,path[i],f,.332)?[path[i],f]:null).filter(x=>x)
 if(bad?.length)errors++
 if(ids[0]!=='all'||bad?.length||!path)console.log(prev.id+'→'+id,Math.round(performance.now()-t)+'ms',Math.round(len)+'m',path?.length,bad?.length?'bad '+JSON.stringify(bad):path?'':'fail')
 prev=p
}
console.log('Took',Math.round(performance.now()-start),'ms,',errors,'errors')
