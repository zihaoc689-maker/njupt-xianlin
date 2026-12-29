// The top half of the street-light atlas is available at four samples per
// metre over the teaching quarter. No extra sampler or per-frame light list.
// R = indirect light, G = the visible fixture, B = coloured spill (neutral
// at 128), A = contact with nearby obstructions, including the edge of steps.
export function schoolLighting(site,data,width,height){
  const scale=4,offset=4*width*height
  for(let k=offset+2;k<data.length;k+=4)data[k]=128
  const paint=(x,z,w,d,power,kind)=>{
    const u=(x+212)*scale-.5,v=(z+382)*scale-.5
    const half=w*.5,end=d*.5,reach=[1.536,3.79,3.996,3.015,.598][kind]
    const a=Math.max(0,Math.floor(u-(half+reach)*scale)),l=Math.min(width-1,Math.ceil(u+(half+reach)*scale))
    const start=Math.max(0,Math.floor(v-(end+reach)*scale)),last=Math.min(height-1,Math.ceil(v+(end+reach)*scale))
    for(let j=start;j<=last;j++)for(let i=a;i<=l;i++){
      const dx=Math.abs(i-u)/scale,dz=Math.abs(j-v)/scale
      const du=Math.max(0,dx-half),dv=Math.max(0,dz-end)
      const r=du*du+dv*dv,t=1-r/(reach*reach)
      if(t<=0)continue
      const k=offset+4*(j*width+i)
      if(kind===4){
        data[k+3]=Math.max(data[k+3],power*255*t*t)
      }else if(kind===0){
        const wash=power*(t*t*(.62+.38*t))
        data[k]=Math.max(data[k],wash*207)
      }else{
        const light=power*t*t
        const hot=Math.max(0,1-r/(kind===2?.22:.121))
        data[k]+=light*(kind===1?37:kind===2?47:13)
        data[k+1]=Math.max(data[k+1],power*hot*255)
        if(kind===2)data[k+2]+=light*95
        if(kind===3)data[k+2]-=light*147
      }
    }
  }
  // Combine adjacent reaches before adding illumination from the fixtures.
  const lamps=site.schoolLights||[]
  for(const l of lamps)if(!l[5])paint(...l)
  for(const l of lamps)if(l[5])paint(...l)
  for(const q of site.objects){
    if(q.x< -219||q.x>1||q.z< -363||q.z> -24||q.radius||q.base>1.62)continue
    if(!['wall','column','prop','bed'].includes(q.kind))continue
    const w=2*(Math.abs(q.c)*q.w+Math.abs(q.s)*q.d)
    const d=2*(Math.abs(q.s)*q.w+Math.abs(q.c)*q.d)
    paint(q.x,q.z,w,d,q.kind==='column'?1:q.kind==='wall'?.819:.609,4)
  }
}
