import {M} from './mesh.js'
import {trim,kai} from './architecture.js'
import {place} from './details.js'
import {castLetter} from './lettering.js'

const metal=0x52616b,frameColor=0x273f48,highlight=0xc3c8c5
const P=(f,x,y,z)=>{const [a,d]=f(x,z);return [a,y,d]}

function curtainFrame(b,f){
  b.box(0,0,.036,.073,2.272,.141,frameColor,0,M.metal)
  b.box(.957,1.1,.057,1.929,.072,.151,frameColor,0,M.metal)
  b.box(.957,1.075,.128,1.895,.012,.025,highlight,0,M.metal)
}
function skylight(b,f){
  b.box(0,.8,.114,1.863,.074,.153,metal,0,M.metal)
  const p=(x,y)=>[x,y,.1+(.81-y)*.337]
  b.quad(p(-.892,0),p(.892,0),p(.892,.806),p(-.892,.806),0x294d5b,M.pane)
  b.rod(p(-.892,0),p(.892,0),.039,frameColor,5)
  for(let s of [-1,1]){
    b.rod(p(s*.892,0),p(s*.892,.808),.038,frameColor,5)
    b.rod([s*.81,.162,.072],p(s*.81,.081),.017,highlight,4)
  }
}
function shroud(b){
  for(let s of [-1,1])b.box(s*.698,0,.127,.076,3.31,.35,0xb1afa7,0,M.panel)
  b.box(0,-1.665,.137,1.522,.114,.41,0xadaea9,0,M.panel)
  b.box(0,.624,.089,1.469,.049,.14,metal,0,M.metal)
  b.box(0,.026,.076,.049,3.292,.127,metal,0,M.metal)
}
export function wingFins(ctx,face,s,outer){
  const {b}=ctx
  // Deep projecting heads above the window slots, and the outer stepped
  // reading block in front of the tall inner pier of each wing.
  // The south wing projects towards the bike racks. Its inner flank
  // forms the tall limestone return behind the green initials panel.
  const projection=s>0?4.079:0
  const q=face.sub(s>0?3.785:2.86*s,2.422+projection)
  ctx.site.block(...q(0,-.811-projection/2),30.932,3.098+projection,q.a,'building',16.05)
  b.cub(q,0,7.976,-.811-projection/2,30.932,16.046,3.098+projection,0xe2dfd6,M.slate)
  b.cub(q,0,.337,-.783,31.181,.786,3.206,0xaaa59b,M.slate)
  b.cub(q,0,15.805,-.389,31.189,.638,3.552,trim,M.clad)
  b.cub(q,0,10.46,.86,30.957,.525,.455,0xbcbdb9,M.slate)
  b.cub(q,0,5.422,.836,30.958,.429,.387,0xbbb9b1,M.slate)
  for(let k=-5;k<=5;k++){
    const x=k*2.569
    for(let i=0;i<3;i++){
      const y=3.253+5.006*i
      b.face(q,x,y,.761,1.436,3.79,0x2a526c,M.glass,2,1)
      b.cub(q,x,y+1.937,.992,1.541,.124,.609,0x8d968f,M.metal)
      place(ctx,'lib-slot',q.sub(x,.792),y,shroud,139,1,1.156,1)
      b.cub(q,x-1.139,y,.899,.17,4.61,.342,0xe2dfd5,M.clad)
      b.cub(q,x+.783,y,.843,.147,4.288,.237,0xcbc9bf,M.slate)
    }
  }
  if(projection)b.cub(q,0,16.288,.424,32.43,.42,4.726,trim,M.slate)
  b.cub(q,0,16.433,.612,32.43,.135,3.687,0x878785,M.soffit)
  b.cub(q,0,16.966,2.919,33.051,.126,.188,0xb0b6b0,M.metal)
  for(let i=-5;i<=5;i++)b.cub(q,i*2.887,16.377,1.01,.091,.179,3.514,0xdedbd2,M.metal)
  for(let k=0;k<12;k++){
    let x=(k-5.5)*2.98
    place(ctx,'lib-slot',face.sub(x,.042),19.331,shroud,139,1,.888,1)
    b.cub(face,x,20.878,.506,1.567,.133,1.128,0x888b8c,M.metal)
    b.cub(face,x,23.049,.396,.046,1.74,.374,metal,M.metal)
  }
  b.cub(face,0,22.33,.074,39.53,.326,.374,0xbfbdb6,M.panel)
  for(let i=1;i<8;i++){
    const x=s*(3.74+i*4.44)
    const p=face.sub(x-s*22.74,-18.75)
    b.cub(p,0,27.966,0,2.552,1.024,2.213,0x838d90,M.soffit)
    b.cub(p,0,28.488,0,2.633,.066,2.258,metal,M.metal)
  }
  for(let k=-1;k<=1;k++)b.cub(outer,k*1.047,16.821,.147,.071,31.542,.198,metal,M.metal)
  for(let s of [-1,1])b.cub(outer,s*1.382,16.57,.188,.24,32.738,.467,0xd7d6cf,M.slate)
  for(let k=0;k<6;k++)b.cub(outer,0,3.31+k*5.031,.189,2.674,.059,.276,0xb9b8b3,M.panel)
}
export function libraryFront(ctx,f){
  const {b,clear}=ctx
  for(let j=-6;j<=6;j++){
    const x=j*1.871
    for(let i=0;i<7;i++){
      const q=f.sub(x-.942,.156)
      place(ctx,'curtain-grid',q,10.828+i*2.258,curtainFrame,174,.989,1,1)
      if((i*3+j*13+217)%17===0)place(ctx,'curtain-vent',f.sub(x,.246),10.157+i*2.258,skylight,154)
    }
  }
  for(let i=0;i<3;i++){
    const u=(i-1)*8.13
    castLetter(b,f,u,29.532,.971,4.58,5.487,.338,'圖書館'[i],0xfff8e7,0x848679,
      {font:kai,bold:400,size:156})
    for(let s of [-1,1])b.cub(f,u+s*2.88,29.474,.451,.097,7.81,.226,0x98a7a7,M.metal)
  }
  for(const s of [-1,1]){
    b.cub(f,12.11*s,17.414,.344,.242,15.62,.56,frameColor,M.metal)
    for(let k=0;k<3;k++)b.cub(f,(12.48+.741*k)*s,9.381,.412,.077,18.48,.407,0xd5d3cc,M.clad)
    b.cub(f,s*8.109,9.593,2.277,.243,.196,5.921,metal,M.metal)
    b.cub(f,s*8.197,9.372,5.134,.158,.423,.187,metal,M.metal)
    for(let j=0;j<5;j++)b.cub(f,s*(8.029+j*.849),4.813,.551,.067,9.31,.192,frameColor,M.metal)
    const ramp=f.sub(s*6.755,8.165)
    const a=P(ramp,0,1.037,6.12),q=P(ramp,0,5.617,-6.12)
    b.rod(a,q,.054,highlight,10,.054,M.metal)
    for(let i=0;i<12;i++){
      let z=6.12-i*1.02,y=4.58*i/12
      clear.quad(P(ramp,0,y+.131,z),P(ramp,0,y+.513,z-1.02),P(ramp,0,y+1.384,z-1.02),P(ramp,0,y+1.003,z),
        0x90b3b4,M.clear)
      b.cub(ramp,0,y+.579,z,.061,1.143,.073,metal,M.metal)
      b.cub(ramp,0,y+.171,z,.123,.166,.17,0xb6b6ac,M.metal)
    }
    b.cub(f,s*6.812,5.611,1.14,.091,.101,2.471,highlight,M.metal)
  }
  // Structural glass entrance canopy with a steel grillage and tie rods.
  for(let i=-6;i<=6;i++){
    const x=i*1.338
    b.cub(f,x,9.638,2.604,.104,.291,5.226,frameColor,M.metal)
    b.cub(f,x,9.472,2.601,.196,.049,5.298,metal,M.metal)
    if(i%3===0)b.rod(P(f,x,12.43,.2),P(f,x,9.883,4.767),.043,metal,8,.043,M.metal)
    if(i===6)continue
    const [cx,cz]=f(x+.669,2.591)
    clear.floor(cx,9.814,cz,1.308,5.179,0x8fbfc2,f.a,M.clear)
  }
  for(let k=0;k<5;k++)b.cub(f,0,9.774,k*1.28,16.354,.108,.131,metal,M.metal)
  b.cub(f,0,9.754,5.181,16.634,.354,.122,frameColor,M.metal)
  for(let i=0;i<7;i++){
    const x=[-4.24,-3.052,-1.771,-.178,1.323,2.869,4.417][i]
    b.cub(f,x,10.092,5.169,.096,.847,.092,frameColor,M.metal)
    castLetter(b,f,x,10.839,5.369,1.382,2.18,.157,'LIBRARY'[i],0xfff6df,0x9c9b92,{font:'Georgia',space:0,bold:400,size:90,pad:0})
  }
}
