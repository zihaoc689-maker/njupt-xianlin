import {exteriorViews} from './exterior-views.mjs'
import {rideStops} from '../src/visits.js'
import {groveViews} from '../src/grove-views.js'
import {trackViews} from '../src/track-views.js'
import {launch} from './browser.mjs'
import {pt,DEG} from '../src/math.js'
import assert from 'node:assert/strict'
import {verifyCrest} from './crest.mjs'

const views=[
  ...exteriorViews.map(view=>view.slice(1)),
  [1212,2668,0,-4],[1213,2514,-5,4,1],[1217,2484,-36,31],[1213,2515,-5,3,2],
  [1384,2443,7,-5],[1385,2430,-21,2],[1385,2430,159,2],
  [1443,2828,112,-2.4],[1180,3108,0,2],[1443,2828,107,7,1],
  [1443,2828,86,-18],[1443,2828,139,-5,2],[1344,2781,-116,-.5],
  [1325.3,3053.3,-16,-12],[1180,3108,-31,-11],[1180,3108,24,-7,1],
  [1072,2078,-90,5],[1385,2446,-72,48],[1234,2445,52,-29],
  [1234,2445,-78,7],[978,1151,35,10],[937,1217,-112,1],
  [533,1633,22,-6],[1384,2082,-93,4,2],[694,1317,39,-6]
].map(([u,v,a,p,m=0])=>[...pt(u,v),a*DEG,p*DEG,m])
const winter=['bronze','history','coffee','ascent','trailer','k-front','stadium-flight','low-stand','east-window','arena-stripe','sports-walk','sports-under','return-stair','theatre-front','club-link','lion-dance','clinic-canopy','services-sunset','grass-parking','library-rainbow','ju-garden','zhanyou-front','red-canopy','shops','slope-view']
for(const id of [...winter,...groveViews.map(([id])=>id),...trackViews.map(([id])=>id)]){
  const [u,v,yaw,pitch,mode,,,,,under]=rideStops.find(r=>r[0]===id)[3]
  views.push([...pt(u,v),yaw*DEG,pitch*DEG,mode,true,under])
}
const {page,browser,errors,requests}=await launch({w:896,h:504})
try{
  await verifyCrest(page)
  const result=await page.evaluate(views=>{
    const g=testGame,p=g.player,w=g.world,render=g.renderer
    g.manual()
    const atlas=w.ctx.b.atlas
    if(atlas.height>atlas.bitmap.height)throw Error('Sign texture overflow')
    // A leaked clip from a poster can silently erase every subsequent
    // label, even when the atlas itself has plenty of free space.
    const {width:W,height:H}=atlas.bitmap
    const rgba=atlas.ctx.getImageData(0,0,W,H).data
    for(const [key,[l,d,r,,,,,t]] of atlas.cache){
      const x=Math.round(l*W),y=Math.round((1-t)*H),width=Math.round((r-l)*W),height=Math.round((t-d)*H)
      let ink=false
      for(let j=0;j<height&&!ink;j++)for(let i=0;i<width&&!ink;i++)ink=rgba[((y+j)*W+x+i)*4+3]>100
      if(!ink)throw Error('Blank label '+key)
    }
    const gl=render.getContext(),u=w.update
    const a=new Uint8Array(gl.drawingBufferWidth*gl.drawingBufferHeight*4)
    const b=new Uint8Array(a.length)
    const read=buf=>{
      g.render(0)
      gl.readPixels(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight,gl.RGBA,gl.UNSIGNED_BYTE,buf)
      if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL draw or readback failure')
      return render.info.render.triangles
    }
    const reflectors=w.scene.children.filter(o=>o.isReflector)
    let total=0,saved=0,worst=0,reflections=0
    for(const [x,z,yaw,pitch,mode,cold=false,under] of views){
      p.spawn(x,z,yaw,pitch,under?0:Infinity)
      w.weather.winter=cold
      g.action('first');g.action('time'+mode)
      p.pose(g.t,3)
      g.render(3)
      // Compare two views at identical animation times and camera poses.
      // The reference includes all trees and furniture, even behind the camera.
      // Also draw the entire reflection texture, without the shoreline
      // scissor or its reduced frustum. The next camera update rebuilds both.
      const mirrors=w.lake.userData.prepare(g.camera,w.parts)
      if(mirrors){
        reflections++
        for(const frustum of mirrors)for(const plane of frustum.planes)plane.constant=1e6
        for(const o of reflectors)o.getRenderTarget().scissorTest=false
      }
      w.update=(x,y,z,t,dt,air)=>u(x,y,z,t,dt,air)
      const reference=read(a)
      w.update=u
      const count=read(b)
      total+=reference;saved+=reference-count
      let error=0,edges=0
      for(let j=0;j<a.length;j+=4){
        if(Math.abs(a[j]-b[j])+Math.abs(a[j+1]-b[j+1])+Math.abs(a[j+2]-b[j+2])>36)error++
        if(j>0&&Math.abs(b[j]-b[j-4])>32)edges++
      }
      if(edges<450)throw Error('Empty scene near '+[x,z])
      worst=Math.max(worst,error*4/a.length)
      if(error*4/a.length>.001)throw Error('Missing exterior details near '+[x,z]+': '+error+' pixels')
    }
    return {views:views.length,reflections,worst,saved:Math.round(saved/total*100),panels:atlas.cache.size,atlas:atlas.height}
  },views)
  console.log(result)
  assert(result.saved>2)
  assert(result.reflections>=5)
  const meeting=await page.evaluate(()=>{
    const {world,player}=testGame,{life,site}=world
    const rider=life.actors.find(a=>a.cycle&&a.d>3000)
    const i=rider.path.findIndex(([x,z])=>x>115&&x<143&&z> -356.5&&z< -355.6)
    if(i<0)throw Error('No commuting route on the east road')
    const [x,z]=rider.path[i]
    player.spawn(x,z,0)
    const cross=(rider.ds[i]-rider.start+rider.d)/rider.speed
    let min=50,peak=0
    rider.side=0
    for(let frame=-120;frame<=120;frame++){
      life.update(player,cross+frame/60,1/60,true,0)
      if(!life.nearby.includes(rider))throw Error('Cyclist disappeared at approach')
      min=Math.min(min,Math.hypot(x-rider.sceneX,z-rider.sceneZ))
      peak=Math.max(peak,Math.abs(rider.side))
      if(Math.abs(site.floor(rider.sceneX,rider.sceneZ))>.024)throw Error('Cyclist rode onto pavement')
    }
    life.update(player,cross,0,false,0)
    return {min,peak,hidden:life.nearby.length===0}
  })
  console.log('Passing clearance',meeting.min.toFixed(2),'m')
  assert(meeting.min>.89&&meeting.peak>1&&meeting.hidden)
  assert.deepEqual(requests,[])
  assert.deepEqual(errors,[])
}finally{await browser.close()}
