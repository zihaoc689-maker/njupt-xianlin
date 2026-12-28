import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import assert from 'node:assert/strict'

// The supplied PNG should reach each build byte for byte. Compare the
// original RGB values inside the shield with the actual THREE atlas too:
// the only transparent area is the paper outside the plate.
export async function verifyCrest(page,production=false){
  const data=await readFile('assets/njupt.png')
  assert.equal(createHash('sha256').update(data).digest('hex'),
    'c83ea843223bdf679cd5eec95e6d5e2d80c1a3251500c8ff8824e5df4a456dd4')
  const url='data:image/png;base64,'+data.toString('base64')
  assert(await page.evaluate(url=>{
    const img=document.getElementById('universityCrest')
    return img?.naturalWidth===228&&img.naturalHeight===228&&img.currentSrc===url&&
      img.style.clipPath.startsWith('polygon(')&&document.querySelector('link[rel="icon"]').href===url
  },url),'Original university badge must be embedded')
  if(production)return
  const result=await page.evaluate(()=>{
    const {world:w}=testGame,{atlas}=w.ctx.b
    const {x,y,z:du,w:dv}=w.weather.u.uCrest.value
    const {width,height}=atlas.bitmap
    const img=document.getElementById('universityCrest')
    const canvas=document.createElement('canvas')
    const n=canvas.width=canvas.height=img.naturalWidth,ctx=canvas.getContext('2d')
    ctx.drawImage(img,0,0)
    const d=ctx.getImageData(0,0,n,n).data
    const sample=atlas.ctx.getImageData(Math.round(x*width),Math.round((1-y-dv)*height),n,n).data
    let inside=0,difference=0,lost=0,outside=0,decals=0,wrongUV=0
    for(let k=0;k<d.length;k+=4){
      if(sample[k+3]===255){
        inside++
        if(d[k]!==sample[k]||d[k+1]!==sample[k+1]||d[k+2]!==sample[k+2])difference++
      }else if(sample[k+3]===0){
        outside++
        if(d[k]<105&&d[k+1]<105)lost++
      }
    }
    const seen=new Set()
    w.scene.traverse(m=>{
      const g=m.geometry
      if(!g||seen.has(g))return
      seen.add(g)
      const {uv,styleId:mode}=g.attributes
      if(!mode||!uv)return
      const close=(p,q)=>Math.abs(p-q)<.000001
      for(let k=0;k<mode.count;k++){
        if(mode.getX(k)!==8||!close(uv.getX(k),x)||!close(uv.getY(k),y))continue
        decals++
        if(!close(uv.getX(k+1),x+du)||!close(uv.getY(k+2),y+dv)||!close(uv.getX(k+3),x))wrongUV++
      }
    })
    return {inside,difference,outside,lost,decals,wrongUV,width:du*width,height:dv*height,
      cloth:w.weather.u.uCloth.value.length,distinct:atlas.cache.has('automation-shield')}
  })
  console.log('Crest',JSON.stringify(result))
  assert(result.inside>30000&&result.outside>10000&&result.lost<25)
  assert.equal(result.difference,0)
  assert.equal(result.wrongUV,0)
  assert(result.decals>=16&&result.cloth===5&&result.distinct)
  assert.equal(Math.round(result.width),228)
  assert.equal(Math.round(result.height),228)
}
