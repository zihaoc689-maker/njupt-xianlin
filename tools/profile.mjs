import {launch} from './browser.mjs'
const {page,browser}=await launch({w:1392,h:783})
try{
 await page.evaluate(()=>testGame.manual())
 for(let opt of process.argv.slice(2)){
  console.log(opt,await page.evaluate(async choice=>{
   const opts=choice.split(','),has=opt=>opts.includes(opt)
   const g=testGame,r=g.renderer,gl=r.getContext(),w=g.world
   const ext=gl.getExtension('EXT_disjoint_timer_query_webgl2')
   const q=[],stats=[],time=[],flush=[]
   g.travel(g.get(opts[0]))
   const mode=has('low')?0:1
   g.action('quality'+mode)
   w.lake.userData.reflect=mode>0&&!has('nolake')
   g.prefs.crowd=!has('nocrowd')
   if(has('noshadow')){
     w.weather.shadowQuality(0,r.capabilities.maxTextureSize)
     r.shadowMap.autoUpdate=false
   }
   document.getElementById('hud').style.display=has('noui')?'none':''
   if(has('flat'))w.scene.overrideMaterial=new w.weather.material.constructor({vertexColors:true})
   if(has('half'))r.setPixelRatio(.5)
   let last=performance.now()
   const loops=has('long')?100:35
   const data=new Uint8Array(4)
   for(let i=0;i<loops;i++){
     await new Promise(requestAnimationFrame)
     const start=performance.now()
     if(ext){
       q[i]=gl.createQuery();gl.beginQuery(ext.TIME_ELAPSED_EXT,q[i])
     }
     if(!has('idle'))g.step(.016)
     if(ext)gl.endQuery(ext.TIME_ELAPSED_EXT)
     const before=performance.now()
     if(has('flush'))gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,data)
     const next=performance.now()
     stats.push(before-start);time.push(next-last);flush.push(next-before)
     last=next
   }
   w.scene.overrideMaterial=null
   gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,data)
   await new Promise(requestAnimationFrame)
   const gpu=q.map(x=>{
     const num=gl.getQueryParameter(x,gl.QUERY_RESULT_AVAILABLE)?gl.getQueryParameter(x,gl.QUERY_RESULT)/1e6:-1
     gl.deleteQuery(x);return num
   })
   const agg=arr=>{
    const s=arr.slice(4)
    return [s.reduce((a,b)=>a+b,0)/s.length,s.sort((a,b)=>a-b)[Math.floor(s.length*.5)],s[Math.floor(s.length*.9)]].map(i=>+i.toFixed(2)).join('/')
   }
   return {gpu:agg(gpu),js:agg(stats),total:agg(time),readback:agg(flush)}
  },opt))
 }
}finally{await browser.close()}
