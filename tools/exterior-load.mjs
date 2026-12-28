import assert from 'node:assert/strict'
import {launch} from './browser.mjs'
import {DEG,pt} from '../src/math.js'

// Fixed exterior cameras from the video routes. Record colour, shadow
// and reflection passes separately, without timing headless screenshots.
import {exteriorViews as locations} from './exterior-views.mjs'
const wanted=process.argv.slice(2)
const {page,browser,errors,requests}=await launch({source:process.env.VIEW_SOURCE,w:1152,h:648})
try{
  const views=locations.filter(([name])=>!wanted.length||wanted.includes(name))
    .map(([name,u,v,a,p])=>[name,...pt(u,v),a*DEG,p*DEG])
  assert(views.length)
  const stats=await page.evaluate(views=>{
    const g=testGame,r=g.renderer,player=g.player
    g.manual();g.action('quality1');g.action('first')
    const old=r.renderBufferDirect
    const parts=new Map(g.world.parts.map(p=>[p.mesh,p]))
    const results=[],submissions={}
    let measure=null
    r.renderBufferDirect=function(camera,scene,geo,mat,mesh,group){
      if(measure&&geo.index&&mesh.isMesh){
        const n=mesh.isInstancedMesh?mesh.count:1
        const shadows=mat.isMeshDepthMaterial
        const pass=shadows?'shadow':camera===g.camera?'colour':'other'
        const triangles=Math.min(geo.drawRange.count,geo.index.count)/3*n
        const p=parts.get(mesh)
        const key=geo.name||(p?p.mesh.isInstancedMesh&&p.mesh.instanceMatrix.count>1?'#repeated':'#fixed':'#other')
        ;(submissions[key]??={colour:0,shadow:0,other:0})[pass]+=triangles
        measure[pass]+=triangles
      }
      return old.apply(this,arguments)
    }
    for(const [name,x,z,a,p] of views){
      player.spawn(x,z,a,p)
      player.pose(g.t,4)
      g.render(3)
      measure={name,shadow:0,colour:0,other:0}
      g.render(0)
      const {triangles,calls}=r.info.render
      results.push({...measure,triangles,calls})
      measure=null
    }
    r.renderBufferDirect=old
    return {results,submissions}
  },views)
  const n=stats.results.length
  for(const row of stats.results)console.log([row.name,row.triangles,row.colour,row.shadow,row.other,row.calls].join('\t'))
  for(const k of ['triangles','colour','shadow','other','calls']){
    const total=stats.results.reduce((a,v)=>a+v[k],0)
    console.log('mean',k,Math.round(total/n))
    if(k==='triangles'||k==='calls')continue
    const ranks=Object.entries(stats.submissions).sort((a,b)=>b[1][k]-a[1][k]).slice(0,26)
    console.log(ranks.map(([label,obj])=>label+'='+Math.round(obj[k]/n)).join(' '))
  }
  assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
}finally{await browser.close()}
