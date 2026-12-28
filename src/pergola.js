import {M} from './mesh.js'
import {TAU,lerp,rng} from './math.js'
import {sweep} from './spline.js'
import {place} from './details.js'

// The supports curve out of the planting strip and cantilever over the
// path. The same bent spine carries a pair of flanges and the climbing vine.
const bone=0xe5dfce,edge=0xb9b4a8,wood=0x6d523f
const section=t=>t<.489?
  [-1.836-.183*Math.sin(t*5.871),-.073+5.22*t]:
  [-1.882+3.772*(1-Math.cos((t-.489)*3.076)),2.479+1.111*Math.sin((t-.489)*3.076)]
function truss(b){
  const n=32
  const pt=(i,d,z)=>{
    const t=i/n,[x,y]=section(t),a=t<.489?0:Math.atan2(3.772*Math.sin((t-.489)*3.076),1.111*Math.cos((t-.489)*3.076))
    return[x+Math.cos(a)*d,y-Math.sin(a)*d,z]
  }
  for(let i=0;i<n;i++){
    const t=i/n,w=.12-.049*t*t
    for(const s of [-1,1]){
      b.quad(pt(i,-w,s*.094),pt(i,w,s*.094),pt(i+1,w,s*.094),pt(i+1,-w,s*.094),s>0?edge:bone,M.rock)
      b.quad(pt(i,s*w,-.115),pt(i,s*w,.115),pt(i+1,s*w,.115),pt(i+1,s*w,-.115),bone,M.clad)
    }
  }
  b.box(-1.879,.111,0,.491,.381,.493,0x999185,0,M.rock)
  b.box(-1.91,.277,0,.381,.083,.381,edge,0,M.metal)
  for(let s of [-1,1])b.post(-1.877+.151*s,.129,.301,.344,.024,wood,6)
  for(let z of [-.115,.115]){
    const points=Array.from({length:33},(_,i)=>pt(i,.036,z))
    sweep(b,points,points.map((_,i)=>.041-.017*i/n),bone,M.panel,6)
  }
}
function vine(b,variant){
  const r=rng(12+variant*578)
  for(let j=0;j<6;j++){
    const steps=48,points=[],width=[],a=r(0,TAU),q=r(9,23),S=r(.047,.101)
    for(let i=0;i<=steps;i++){
      const t=i/steps,[x,y]=section(t),v=t*q+a,dx=.216*Math.sin(v),dz=.215*Math.cos(v)
      const k=Math.max(0,(t-.49)*1.964)
      points.push([x+dx*(1-k)+r(-.025,.025),y+dx*k+.11*k,dz+(j-2.5)*k*.681])
      width.push(.012+S*(1-t*.957))
    }
    sweep(b,points,width,j%3===0?0x624335:j%3===1?0x816044:0x543929,M.bark,7)
    for(let i=9;i<steps-4;i+=6){
      const [x,y,z]=points[i],sgn=j%2?1:-1
      const dx=r(-.39,.263),dz=r(.371,.929)*sgn,dy=r(.167,.529)
      const twig=[[x,y,z],[x+dx*.337,y+dy*.46,z+dz*.26],[x+dx*1.04,y+dy*.8,z+dz*.52],[x+dx,y+dy,z+dz]]
      sweep(b,twig,[.033,.024,.014,.005],wood,M.bark,5)
      const q=twig[2]
      b.rod(q,[q[0]+r(-.2,.2),q[1]-.15,q[2]+r(-.22,.32)],.011,wood,4,.003,M.bark)
    }
  }
}
function cascade(b){
  const r=rng(425),L=.878
  const stem=t=>[.058*t*t,-L*t,.018*Math.sin(t*7)]
  const tips=Array.from({length:12},(_,i)=>stem(i/11))
  sweep(b,tips,tips.map((_,i)=>.0052-.00034*i),0x809348,M.bark,5)
  for(let j=0;j<46;j++){
    const a=j*2.399,r0=1-j/57,t=.08+j/51
    const [x,y,z]=stem(t),c=Math.cos(a),s=Math.sin(a)
    const dx=.057*c*r0,dz=.057*s*r0,w=r(.027,.045)*(.57+r0*.46)
    const tint=[0xaca1e4,0xa28bd0,0xd0bafa,0xb399e1,0xd3c6f1][j%5]
    const l=[x+dx*.651,y+.016,z+dz*.651],m=[x+dx,y-.009,z+dz]
    const p=[x+dx-w*s,y-.012,z+dz+w*c],q=[x+dx+w*s,y-.017,z+dz-w*c]
    const h=[x+dx*1.28,y-.058*r0-.014,z+dz*1.28]
    b.tri(l,p,m,0xe0d4ff);b.tri(m,q,l,0xf6edff);b.tri(p,h,m,tint);b.tri(m,h,q,tint)
  }
}
export function pergola(ctx,f){
  const {site,b}=ctx,y=site.floor(...f()),r=rng(171)
  for(let i=-4;i<=4;i++){
    const q=f.sub(0,i*3.32)
    place(ctx,'pergola-arch',q,y,truss,189)
    place(ctx,'vine'+(i+4)%3,q,y,b=>vine(b,(i+4)%3),99)
    site.block(...q(-1.91,0),.551,.556,q.a,'column',y+3.38)
    if(i<4)ctx.benches.push([...q(-1.316,1.66),q.a+Math.PI/2,y])
  }
  for(let k=0;k<8;k++){
    const u=-1.55+.448*k,h=3.535-.051*(u-1.613)**2
    b.cub(f,u,y+h,0,.103,.135,28.42,0x928575,M.wood)
  }
  b.cub(f,-2.191,y+.109,0,.465,.246,28.46,0x7c765e,M.rock)
  b.cub(f,-2.202,y+.248,0,.534,.087,28.496,0x9c9881,M.panel)
  for(let s of [-1,1])b.cub(f,1.91*s,y+.013,0,.248,.026,28.671,0xa79b90,M.rock)
  site.block(...f(),4.05,28,f.a,'canopy',y+3.94,y+3.051)
  for(let k=0;k<73;k++){
    const u=r(-1.43,2),z=r(-13.901,13.9)
    place(ctx,'wisteria-truss',f.sub(u,z,r(0,TAU)),y+3.422-.048*(u-1.568)**2,cascade,34,1.141,r(.621,1.148),1.142,false)
  }
  // Fallen petals lie between the paving joints, beyond the seat feet.
  b.near(44,()=>{
    for(let i=0;i<1356;i++){
      const u=r(-1.032,1.69),v=r(-14.02,13.986),[x,z]=f(u,v)
      const a=r(0,TAU),w=r(.014,.049)
      b.floor(x,y+.009+r(0,.004),z,w,w*.721,i%2?0xd0b7db:0xe1d6fa,a,0)
    }
  })
}
