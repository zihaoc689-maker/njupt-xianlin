import {M} from './mesh.js'

// Pixel coordinates along the outside of the supplied 228-pixel badge.
// This boundary clips only the page outside the enamel. The artwork,
// calligraphy and bilingual text come directly from the original PNG.
const n=228
const outline=[
  [13.44,8.17],[214.59,8.17],[209.62,141.97],[207.64,148.19],
  [204.03,155.794],[198.7,164.56],[194.69,170.39],[189.55,176.79],
  [183.606,183.05],[178.419,188.326],[171.828,194.35],
  [163.767,200.554],[153.173,206.516],[140.186,212.61],[125.531,217.681],
  [114.043,219.774],[103.65,217.332],[90.387,212.284],[76.239,206.287],
  [65.881,200.297],[56.459,194.214],[49.428,188.142],[42.798,182.059],
  [37.296,176.239],[32.933,170.117],[29.195,164.328],[26.014,158.354],
  [22.747,150.738],[20.258,141.273]
]
let source
export async function prepareCrest(){
  const img=document.getElementById('universityCrest')
  await img.decode()
  if(img.naturalWidth!==n||img.naturalHeight!==n)throw Error('校徽资源尺寸不符')
  source=img
  img.style.clipPath='polygon('+outline.map(([x,y])=>x*100/n+'% '+y*100/n+'%').join(',')+')'
  img.style.visibility='visible'
  document.querySelector('link[rel="icon"]').href=img.src
}

export function shield(c,x,y,size){
  c.save()
  c.translate(x-size*.5,y-size*.5)
  c.scale(size/n,size/n)
  c.beginPath()
  for(const p of outline)c.lineTo(...p)
  c.closePath()
  c.clip()
  c.imageSmoothingQuality='high'
  c.drawImage(source,0,0)
  c.restore()
}

// Keep one lossless atlas cell. Preserve the original aspect ratio on
// every carrier, independent of the shape of the sign or the wall.
export function crestUV(b){
  return b.atlas.draw('njupt:crest',n,n,c=>shield(c,n*.5,n*.5,n))
}
// Only the calligraphic title is repeated beside a full-size crest.
export function schoolScript(b,g,u,y,v,w,color=0xfffff9){
  const [l,a,r,,,,,t]=crestUV(b)
  const x=k=>l+(r-l)*k/n,z=k=>t+(a-t)*k/n
  const uv=[x(27),z(47),x(203),z(47),x(203),z(14.42),x(27),z(14.42)]
  b.face(g,u,y,v,w,w*.197,color,M.campusName,1,1,uv)
}
export function decal(b,f,u,y,v,size){
  b.face(f,u,y,v,size,size,0xffffff,M.sign,1,1,crestUV(b))
}

export function relief(b,f,u,y,v,size,back=null){
  // Plate perimeter, with a real metal reveal instead of stacked decals.
  const front=v+size*.033
  const at=([x,t],d)=>{
    const [a,z]=f(u+(x/n-.5)*size,d)
    return [a,y+(.5-t/n)*size,z]
  }
  for(let j=0;j<outline.length;j++){
    const p=outline[j],q=outline[(j+1)%outline.length]
    b.quad(at(p,v-.001),at(p,front),at(q,front),at(q,v-.001),0x8a8f9c,M.metal)
  }
  if(back!==null){
    // The stand in the entrance square has a solid, unprinted blue reverse.
    const center=at([n/2,n/2],v-.001)
    for(let i=0;i<outline.length;i++)
      b.tri(center,at(outline[i],v-.001),at(outline[(i+1)%outline.length],v-.001),back,M.panel)
  }
  decal(b,f,u,y,front+.0009,size)
}
