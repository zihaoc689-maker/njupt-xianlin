import {arena,tilt} from '../src/blocks.js'
import assert from 'node:assert/strict'

// Exercise the real character integrator in the same offline test session
// as the walk-in interiors. Go up the centre stair, cross the landing, sit
// and get back out. Check the ground passage separately on foot and by bike.
export async function sportTour(page,shot){
  const legs=await page.evaluate(()=>{
    const all=[]
    for(let bank of testGame.world.ctx.site.stands){
      const {f,rows,walk,level,front,entry}=bank
      for(let j of [1,Math.floor(rows/2),rows-2]){
        const v=walk(j)
        all.push({a:f.a,start:entry[1][0],entry:[...entry[1].slice(1),f(.83,front+.785)],end:f(.83,v),row:f(4.27,v),height:level(j)})
      }
    }
    return all
  })
  const pass=[arena(14.91,35),arena(14.91,-35)]
  const report=await page.evaluate(({legs,pass,a})=>{
    const g=testGame,p=g.player
    const follow=target=>{
      let peak=0
      const drive={x:0,z:0,guide:target,jump:false,run:false,follow:true}
      for(let i=0;i<2600;i++){
        if(Math.hypot(p.pos.x-target[0],p.pos.z-target[1])<.026){
          p.stop()
          return peak
        }
        p.tick(i/60,1/60,drive)
        peak=Math.max(peak,p.pos.y)
      }
      throw Error('Blocked near '+[p.pos.x,p.pos.z]+' heading for '+target)
    }
    const rows=[]
    for(const leg of legs){
      p.spawn(...leg.start,leg.a)
      leg.entry.forEach(follow);follow(leg.end);follow(leg.row)
      const exit=p.pos.clone()
      const sit=p.seat()&&!!p.bench?.sport
      const stood=p.stand()&&p.pos.distanceTo(exit)<.06
      rows.push({sit,stood,error:Math.abs(exit.y-leg.height)})
      follow(leg.end);leg.entry.slice().reverse().forEach(follow);follow(leg.start)
    }
    const crossings=[]
    const walk=g.world.ctx.site.gymPass.route
    for(const [i,via] of [pass,walk,pass,walk.slice().reverse(),pass.slice().reverse()].entries()){
      const [start,...rest]=via,heading=Math.atan2(start[0]-rest[0][0],start[1]-rest[0][1])
      p.spawn(...start,heading)
      if(i>=2)p.toggleBike()
      const peak=Math.max(...rest.map(follow))
      crossings.push({peak,riding:p.riding})
    }
    const point=legs[1]
    p.spawn(...point.row,point.a)
    g.step(.025,false)
    p.seat()
    p.pose(g.t,4)
    g.render(2)
    return {rows,crossings}
  },{legs,pass,a:tilt})
  if(shot)await shot('stand-visit')
  assert.ok(report.rows.every(r=>r.sit&&r.stood&&r.error<.003),JSON.stringify(report.rows))
  for(const [i,{peak,riding}] of report.crossings.entries()){
    assert.ok(i%2?Math.abs(peak-5.063)<.002:peak<.2)
    assert.equal(riding,i===2||i===4)
  }
  console.log(report.rows.length,'stands seat and exit checks,',report.crossings.length,'arena passage checks')
}
