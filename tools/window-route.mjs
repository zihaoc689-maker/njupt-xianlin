// A diagnostic colour pass for the full Meilan route. Check the room
// light bit separately from camera-dependent glass reflections and from
// things (trees, columns, people) moving across the front of a window.
import assert from 'node:assert/strict'
import {layout} from '../src/world-data.js'
import {M} from '../src/mesh.js'
import {launch} from './browser.mjs'

function facadeSamples(){
  const {b}=layout()
  const samples=[]
  const glass=new Set([M.window,M.glass,M.screen,M.pane,M.lakeGlass,M.curtain,M.curtainedGlass])
  for(const buf of b.buffers.values()){
    const {p,s,u,nrm,i,idx}=buf
    for(let t=0;t+5<i;t+=3){
      const a=idx[t],v=3*a,k=2*a
      if(!glass.has(s[a])||idx[t+3]!==a||idx[t+5]!==a+3)continue
      if(p[v+1]<4||Math.abs(nrm[v+1])>1)continue
      const dx=p[v+3]-p[v],dz=p[v+5]-p[v+2],dy=p[v+7]-p[v+1]
      const length=Math.hypot(dx,dz)
      const du=u[k+2]-u[k],dv=u[k+5]-u[k+1]
      if(!du||!dv||length<.54||dy<.53)continue
      const columns=Math.max(1,Math.round(Math.abs(du))),rows=Math.max(1,Math.round(Math.abs(dv)))
      for(let col=0;col<columns;col++)for(let row=0;row<rows;row++){
        const f=(col+.5)/columns,g=(row+.5)/rows
        const x=p[v]+dx*f,z=p[v+2]+dz*f
        if(x<13||x>355||z< -712||z> -53)continue
        samples.push({x,y:p[v+1]+dy*g,z,u:Math.floor(u[k]+du*f),v:Math.floor(u[k+1]+dv*g),
          nx:nrm[v]/127,nz:nrm[v+2]/127,width:length/columns,height:dy/rows})
      }
    }
  }
  return samples
}

process.env.BENCH='walk/meilan'
const panes=facadeSamples()
const {page,browser,errors,requests}=await launch({w:960,h:540})
try{
  const summary=await page.evaluate(panes=>{
    const g=testGame,{renderer,world,player,camera}=g
    g.manual()
    g.action('quality1')
    g.rewind()
    g.action('nightWalk')
    g.action('hud')
    renderer.shadowMap.autoUpdate=false
    // Read the existing shader variable at the point of use. Only
    // change the final output colour, leaving depth and cutouts intact.
    // R/G identify the bay. B holds the light bit and distance in metres.
    const materials=new Set()
    world.scene.traverse(o=>{if(o.material?.userData.scenery)materials.add(o.material)})
    for(const m of materials){
      const compile=m.onBeforeCompile,key=m.customProgramCacheKey()
      m.customProgramCacheKey=()=>key+'-window-check'
      m.onBeforeCompile=function(shader,...args){
        compile.call(this,shader,...args)
        shader.fragmentShader='vec4 diagnostic=vec4(0.,0.,0.,1.);\n'+shader.fragmentShader
          .replace('float lit=step(.57,r);',`$&
            if(k!=41&&k!=120&&distanceToEye<120.){
              diagnostic=vec4((mod(bay,251.)+vec2(2.))/255.,(1.+floor(distanceToEye)+128.*lit)/255.,1.);
            }`)
          .replace(/}\s*$/,'gl_FragColor=diagnostic; }')
      }
      m.needsUpdate=true
    }
    const gl=renderer.getContext(),w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
    const pixels=new Uint8Array(4*w*h),v=player.pos.clone()
    const code=t=>((t%251)+251)%251+2
    let reads=0,pairs=0,changes=0,lit=0,windows=0
    for(let frame=0;frame<2232;frame++){
      if(frame)g.step(1/30,false)
      const {x,y,z}=player.pos
      world.update(x,y,z,g.t,1/30,false,camera,player)
      world.life.update(player,g.t,1/30,true,2,true,true)
      camera.updateMatrixWorld(true)
      const visible=[]
      for(const pane of panes){
        const dx=x-pane.x,dz=z-pane.z,d2=dx*dx+dz*dz
        if(d2>113*113||d2<1)continue
        const front=pane.nx*dx+pane.nz*dz
        // Skip edge-on panes and ones too small for a clean centre.
        if(408*Math.min(pane.width*front/d2,pane.height/Math.sqrt(d2))<9)continue
        v.copy(pane).project(camera)
        if(v.z>1||Math.abs(v.x)>.978||Math.abs(v.y)>.971)continue
        visible.push([pane,Math.floor((1+v.x)*.5*w),Math.floor((1+v.y)*.5*h)])
      }
      if(!visible.length)continue
      renderer.render(world.scene,camera)
      gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
      for(const [pane,u,v] of visible){
        const col=code(pane.u),row=code(pane.v)
        const distance=camera.position.distanceTo(pane)
        let bright=0,dark=0
        for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
          const k=((v+dy)*w+u+dx)*4,z=pixels[k+2]
          if(pixels[k]!==col||pixels[k+1]!==row||Math.abs((z&127)-.5-distance)>1.68)continue
          if(z>=128)bright++
          else dark++
        }
        if(Math.max(bright,dark)<6)continue
        const on=bright>dark
        if(pane.frame===undefined){
          windows++
          if(on)lit++
        }else{
          if(on!==pane.on)changes++
          if(pane.frame===frame-1)pairs++
        }
        pane.on=on
        pane.frame=frame
        reads++
      }
    }
    return {reads,pairs,windows,lit,changes,error:gl.getError(),at:g.here}
  },panes)
  console.log('Window state, 2232 frames',summary)
  assert.equal(summary.error,0)
  assert(summary.at.includes('南一'))
  assert(summary.windows>=100&&summary.lit>30&&summary.windows-summary.lit>30&&summary.pairs>2000)
  assert.equal(summary.changes,0,'An illuminated pane switched during the tour')
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
}finally{await browser.close()}

