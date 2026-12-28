import assert from 'node:assert/strict'
import {launch} from './browser.mjs'

const {page,browser,errors,requests,shot}=await launch()
try{
  const stats=await page.evaluate(()=>{
    const g=testGame,p=g.player,all=g.world.ctx.seats
    g.manual()
    g.action('quality2')
    g.travel(g.get('wisteria'))
    g.action('third')
    g.step(.017,false)
    const allSeats=all.filter(s=>s.promenade||s.stone)
    const activate=seat=>{
      const x=seat.x+1.41*Math.sin(seat.a),z=seat.z+1.41*Math.cos(seat.a)
      p.spawn(x,z,seat.a)
      g.world.life.update(p,g.t,1/30,true,0)
      g.step(.017,false)
      if(seat.occupied){
        if(p.nearSeat===seat)throw Error('Already occupied')
        return false
      }
      if(p.nearSeat!==seat)throw Error('Unable to select outdoor seat '+[x,z])
      g.action('interact')
      if(p.bench!==seat)throw Error('Wrong bench '+[x,z])
      if(Math.cos(p.facing-seat.a)>-.996)throw Error('Wrong facing')
      g.action('interact')
      if(p.bench||Math.hypot(x-p.pos.x,z-p.pos.z)>.01)throw Error('Exit obstructed')
      return true
    }
    const n=allSeats.filter(activate).length
    const q=allSeats.find(s=>s.promenade&&s.x>25&&s.z< -326&&!s.occupied)
    p.spawn(q.x-1.452,q.z,q.a)
    g.step(.016,false)
    return [allSeats.length,n,q.z]
  })
  assert.equal(stats[0],36)
  assert.equal(stats[1],32)
  const key=k=>page.keyboard.press(k)
  await key('e')
  for(const [name,turn,pitch,mode] of [
    ['outlook',0,.036,0],['portrait',-2.598,-.112,0],['along',-2.215,-.098,1],['lights',-2.575,-.126,2]
  ]){
    const info=await page.evaluate(([turn,pitch,mode])=>{
      const g=testGame,p=g.player
      if(!p.bench?.promenade)throw Error('Press E did not take the seat')
      g.action('time'+mode)
      p.yaw=p.facing+turn;p.pitch=pitch
      g.step(.022,false);p.pose(g.t,2)
      g.render(2)
      return [p.pos.z,p.range,p.facing,p.viewYaw]
    },[turn,pitch,mode])
    assert.equal(info[0],stats[2])
    assert(Math.abs(info[2]-Math.PI/2)<.001)
    if(turn)assert(info[1]>3.61)
    await shot('vine-seat-'+name)
  }
  await key('e')
  assert(await page.evaluate(()=>!testGame.player.bench))
  const ride=await page.evaluate(()=>{
    const g=testGame,p=g.player
    g.action('time0')
    p.spawn(20.84,-307.1,0,-.086)
    g.action('third');g.action('cycle')
    g.control.active=new Set(['KeyW','ShiftLeft'])
    let shortest=99,least=99
    for(let k=0;k<414;k++){
      const dt=1/60
      g.step(dt,false)
      if(!p.riding||p.air)throw Error('Broken approach')
      if(Math.abs(p.pos.y+.013)>.008)throw Error('Paving height mismatch')
      shortest=Math.min(shortest,p.range)
      least=Math.min(least,p.pos.x)
      if(k%79===0)g.render(1)
    }
    g.control.reset()
    return [p.pos.z,shortest,least]
  })
  assert(ride[0]<-375&&ride[1]>4.5&&ride[2]>20.8,'Clipped forward view '+ride)
  // Keep a real colour check as well as a mesh count. Losing the shader
  // that cuts out the blossoms leaves the same triangles, all opaque.
  const petals=await page.evaluate(()=>{
    const g=testGame,{player:p,camera:cam,renderer:r}=g,gl=r.getContext()
    const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight
    p.spawn(21.76,-309.12,-.0663,.05236)
    g.action('first');g.action('time0');g.step(.012,false);p.pose(g.t,2)
    const prev=cam.fov
    cam.fov=33;cam.updateProjectionMatrix()
    g.render(3)
    const data=new Uint8Array(W*H*4)
    gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,data)
    let count=0,edges=0
    for(let y=H>>1;y<H;y++)for(let x=W>>2;x<W;x++){
      const i=(x+y*W)*4,red=data[i],green=data[i+1],blue=data[i+2]
      if(blue>88&&blue-red>17&&blue-green>22&&Math.abs(red-green)<23){
        count++
        if(Math.abs(blue-data[i-2])>28)edges++
      }
    }
    cam.fov=prev;cam.updateProjectionMatrix()
    return [count/(W*H),edges/(W*H)]
  })
  console.log('Lilac coverage and distinct petal edges',petals)
  assert(petals[0]>.006&&petals[1]>.00035,'Missing wisteria cutouts')
  // Turn all the way around while cycling north. Re-render each heading
  // with the complete instance buffers and check that no visible fragment
  // (including a shadow from behind the camera) was discarded.
  await page.evaluate(()=>{
    const g=testGame
    g.player.spawn(21,-313,0,-.117)
    g.action('third');g.action('cycle')
  })
  await page.keyboard.down('Alt')
  await page.keyboard.down('w')
  await page.keyboard.down('Shift')
  const orbit=await page.evaluate(()=>{
    const g=testGame,p=g.player,gl=g.renderer.getContext()
    const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight
    const pixels=new Uint8Array(W*H*4),ref=new Uint8Array(pixels.length)
    const read=dst=>{
      g.render(0)
      gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,dst)
      if(gl.getError()!==gl.NO_ERROR)throw Error('Cannot read orbit view')
    }
    const frames=[]
    for(let j=0;j<24;j++){
      for(let i=0;i<14;i++){
        p.look(Math.PI/168,Math.sin(j*Math.PI/6)*.009)
        g.step(1/60,false)
      }
      if(!p.freeLook||!p.riding||Math.abs(p.yaw)>.001||p.air)throw Error('Lost heading while looking around')
      g.render(.016)
      read(pixels)
      const culled=[]
      for(const {mesh} of g.world.parts)if(mesh.isInstancedMesh&&mesh.visible&&mesh.count<mesh.instanceMatrix.count){
        const after=mesh.onAfterShadow,count=mesh.count
        culled.push({mesh,after,count})
        mesh.count=mesh.instanceMatrix.count
        mesh.onAfterShadow=function(...args){after.apply(this,args);mesh.count=mesh.instanceMatrix.count}
      }
      read(ref)
      for(const {mesh,after,count} of culled){mesh.count=count;mesh.onAfterShadow=after}
      let altered=0
      for(let i=0;i<pixels.length;i+=4){
        if(Math.abs(pixels[i+1]-ref[i+1])>10||Math.abs(pixels[i]-ref[i])>10)altered++
      }
      frames.push([culled.length,altered/(W*H)])
    }
    return [p.pos.z,p.pos.x,Math.max(...frames.map(f=>f[0])),Math.max(...frames.map(f=>f[1]))]
  })
  await page.keyboard.up('Shift')
  await page.keyboard.up('w')
  await page.keyboard.up('Alt')
  assert(orbit[0]<-355&&Math.abs(orbit[1]-21)<.01&&orbit[2]>0&&orbit[3]<.0003,'Orbit view mismatch '+orbit)
  console.log('24 cycling orbit views vs uncropped geometry',orbit)
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
  console.log('Outdoor seat interactions',stats[1],'of',stats[0],', clear camera on ride',ride.map(n=>n.toFixed(2)))
}finally{await browser.close()}
