// Follow individual upper-floor windows from the south crossing, through
// the pan and into the turn. The same pixel on the screen would instead
// follow the sky, trees and different rooms as the camera rotates.
import assert from 'node:assert/strict'
import {launch} from './browser.mjs'
import {groveWindows} from './grove-windows.mjs'
import {anchors} from './window-samples.mjs'

const {page,browser,errors,requests}=await launch({w:1120,h:630,source:process.argv[2]})
try{
  const results=await page.evaluate(anchors=>{
    const g=testGame,gl=g.renderer.getContext(),cam=g.camera
    g.manual()
    const results=[]
    for(const q of [1,0,2]){
      g.rewind()
      g.action('quality'+q)
      g.action('nightWalk')
      const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight,H=Math.ceil(h*.31)
      const pixels=new Uint8Array(4*w*H)
      const v=cam.position.clone(),readings=anchors.map(()=>[])
      for(let frame=0;frame<84;frame++){
        if(frame)g.step(1/30,false)
        g.render(frame?1/30:4)
        gl.readPixels(0,h-H,w,H,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
        for(let i=0;i<anchors.length;i++){
          v.copy(anchors[i]).project(cam)
          const x=Math.round((1+v.x)*w/2),y=H-1-Math.round((1-v.y)*h/2)
          if(v.z>1||x<6||x>w-7||y<6||y>H-7)continue
          const values=[]
          for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++){
            const k=((y+dy)*w+x+dx)*4
            values.push(Math.round(.2126*pixels[k]+.7152*pixels[k+1]+.0722*pixels[k+2]))
          }
          readings[i].push(values.sort((a,b)=>a-b)[12])
        }
      }
      const panes=readings.map((a,i)=>{
        const jumps=a.slice(1).map((value,j)=>Math.abs(value-a[j]))
        return {anchor:[anchors[i].col,anchors[i].floor],n:a.length,min:Math.min(...a),max:Math.max(...a),
          peak:Math.max(0,...jumps),flips:jumps.filter(d=>d>64).length}
      })
      results.push({q,panes,error:gl.getError()})
    }
    return results
  },anchors)
  for(const {q,panes} of results){
    console.log('Preset',q,panes.reduce((n,p)=>n+p.n,0),'samples,',
      panes.reduce((n,p)=>n+p.flips,0),'large jumps. Min, max, peak per pane',
      panes.map(p=>[p.min,p.max,p.peak].join('/')).join(' '))
  }
  for(const {q,panes,error} of results){
    assert.equal(error,0)
    assert(panes.every(p=>p.n>=40),'Lost facade during the opening turn')
    assert(panes.some(p=>p.min>119)&&panes.some(p=>p.max<82),'Expected both unlit and lit rooms')
    for(const [i,p] of panes.entries()){
      assert(p.flips===0&&p.max-p.min<87,'Flickering window '+p.anchor+' on preset '+q)
      assert.equal(p.max>110,results[0].panes[i].max>110,'Room changed illumination with quality')
    }
  }
  await groveWindows(page)
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
}finally{await browser.close()}

