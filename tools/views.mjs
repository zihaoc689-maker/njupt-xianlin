// Consistent eye-level inspections in map coordinates (u, v, heading left°, pitch°).
import {launch} from './browser.mjs'
import {pt,DEG} from '../src/math.js'
const views={
  east:[1414,2570,16,-4], east2:[1376,2313,181,-5], east3:[1384,2443,7,-5],
  west:[803,2994,90,-5], axis:[1193,2554,0,-4], westlab:[912,1609,-151,-7],
  hill:[871,1797,-57,-4], bridge:[1410,2915,247,-5]
}
const {page,browser,shot,errors}=await launch({source:process.env.VIEW_SOURCE})
try{
  await page.evaluate(quality=>{
    const g=testGame;g.manual();g.action('hud')
    if(quality!=null)g.action('quality'+quality)
    const atlas=g.world.ctx.b.atlas
    console.log('Atlas height',atlas.height,'of',atlas.bitmap.height,'panels',atlas.cache.size)
    document.querySelector('#backHud').style.display='none'
    document.querySelector('#notice').style.opacity='0'
  },process.env.QUALITY)
  for(let arg of process.argv.slice(2)){
    const [name,...a]=arg.split(',')
    const [u,v,yaw,pitch=0,mode=0,third=0,ride=0,lift=0,fov=0,under=0,winter=Number(process.env.WINTER||0),cue]=a.length?a.map(Number):views[name]
    console.log(name,await page.evaluate(([x,z,yaw,pitch,mode,third,ride,lift,fov,under,winter,cue])=>{
      const g=testGame,p=g.player
      p.spawn(x,z,yaw,pitch,under?0:Infinity)
      g.world.weather.winter=!!winter
      g.action('time'+mode);g.action(third?'third':'first')
      if(ride)p.toggleBike()
      g.step(.016,false);p.pose(g.t,4)
      if(lift)g.camera.position.y+=lift
      if(fov){g.camera.fov=fov;g.camera.updateProjectionMatrix()}
      if(cue!=null)g.world.life.startWalk(g.t-cue)
      g.render(3)
      return [p.pos.toArray().map(n=>+n.toFixed(2)),g.renderer.info.render.triangles]
    },[...pt(u,v),yaw*DEG,pitch*DEG,mode,third,ride,lift,fov,under,winter,cue]))
    await shot((process.env.PREFIX||'view-')+name)
  }
  if(errors.length)throw Error(errors[0])
}finally{await browser.close()}
