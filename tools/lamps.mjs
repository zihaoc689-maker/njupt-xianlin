import assert from 'node:assert/strict'
import {lampAtlas} from '../src/lamps.js'

// A light omitted in one cell makes the crown shimmer on grid borders.
// Check the shader's exact addressing, including lamp lists that straddle
// two rows, as well as the original Dingxin lamp texture in row zero.
export function lamps(ctx){
  const {site}=ctx
  const {data,width,height}=lampAtlas(site)
  assert(width===512&&height>81&&data.length===width*height*4)
  const wings=site.lights.filter(l=>l.wing)
  for(let i=0;i<512;i++){
    const z=-i-.5
    wings.sort((a,b)=>Math.abs(a.z-z)-Math.abs(b.z-z))
    const [a,b]=wings
    assert.deepEqual(data.slice(i*4,i*4+4),new Float32Array([a.wing.x,a.wing.y,a.z,b.z]))
  }
  let next=512*81,count=0
  const sources=new Map()
  for(let z=0;z<256;z++)for(let x=0;x<160;x++){
    const base=(512+160*z+x)*4
    const start=data[base],n=data[base+1]
    if(!n)continue
    assert(start===next&&start+n<=width*height)
    for(let j=start;j<start+n;j++){
      const head=data.slice(j*4,j*4+4)
      assert(head.every(Number.isFinite))
      const [u,h,v,r]=head
      assert(Math.abs(r)>0&&h>0)
      const key=head.join(',')
      if(!sources.has(key))sources.set(key,{u,v,r:Math.abs(r),cells:new Set()})
      sources.get(key).cells.add(z*160+x)
    }
    count++
    next+=n
  }
  assert(sources.size>500)
  for(const {u,v,r,cells} of sources.values()){
    // Probe an inset circle, including opposite sides of cell seams.
    for(let i=0;i<64;i++){
      const a=Math.PI*i/32
      const x=Math.floor((720+u+.999*r*Math.cos(a))/8)
      const z=Math.floor((1750+v+.999*r*Math.sin(a))/8)
      if(x>=0&&x<160&&z>=0&&z<256)assert(cells.has(z*160+x),'Missing lamp at '+[u,v,x,z])
    }
  }
  console.log(sources.size,'elevated lamps,',count,'lit grid cells and 512 promenade samples verified.')
}
