import {clamp} from './math.js'

// Row zero is the two-head lookup for the Dingxin promenade. Pack a
// sparse campus grid into the remaining rows of the same texture. Each
// 8 m cell holds an offset and a count, followed by its lamp positions.
// A lamp is listed in every cell its sphere touches, so no nearest-light
// ranking can change while a branch crosses a cell boundary in the wind.
const pitch=8,cols=160,rows=256,stride=512
export function lampAtlas(site){
  const cells=new Array(cols*rows)
  const first=stride+cells.length
  let total=first
  for(const p of site.lights){
    if(!p.y||p.r<6||p.y-site.floor(p.x,p.z)<2.59)continue
    const x=p.wing?.x??p.x,y=p.wing?.y??p.y,z=p.z
    const radius=clamp(p.r*.845,5.7,11.4)*Math.sqrt(p.strength??1)
    const u=(x+720)/pitch,v=(z+1750)/pitch,d=radius/pitch
    const bulb=[x,y,z,p.r<9?-radius:radius]
    for(let j=Math.max(0,Math.floor(v-d));j<rows&&j<=v+d;j++){
      for(let i=Math.max(0,Math.floor(u-d));i<cols&&i<=u+d;i++){
        const dx=clamp(u,i,i+1)-u,dz=clamp(v,j,j+1)-v
        if(dx*dx+dz*dz>=d*d)continue
        ;(cells[j*cols+i]??=[]).push(bulb)
        total++
      }
    }
  }
  const height=Math.ceil(total/stride)
  const data=new Float32Array(stride*height*4)
  const lamps=site.lights.filter(p=>p.wing)
  for(let i=0;i<stride;i++){
    const z=-i-.5
    lamps.sort((a,b)=>Math.abs(a.z-z)-Math.abs(b.z-z))
    const [p,q]=lamps
    if(p&&q)data.set([p.wing.x,p.wing.y,p.z,q.z],i*4)
  }
  let next=first
  cells.forEach((cell,i)=>{
    data.set([next,cell.length],(i+stride)*4)
    for(const p of cell)data.set(p,next++*4)
  })
  return {data,width:stride,height}
}

