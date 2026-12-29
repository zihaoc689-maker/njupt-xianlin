import {rng,TAU,dist,middle,lerp} from './math.js'
import {M} from './mesh.js'
import {place,distant} from './details.js'
import {card} from './leaves.js'

// Clipped privet, photinia, purple fringe flower and golden euonymus.
// A continuous shaded core stops the light shining through a sheared hedge.
// Layer folded shoots and a few copper tips on its faces and top.
const foliage={
  dormant:[0x393a29,0x52503c,0x646044,0x80563b,0x6b683e],
  privet:[0x405329,0x52732c,0x7b922d,0x88a334,0x64802a],
  redtip:[0x464d22,0x516327,0x738130,0x8d4140,0x743538],
  plum:[0x48312c,0x662e3a,0x733441,0x994050,0x833948],
  golden:[0x64612c,0x898c27,0xa1aa33,0xc0bb44,0xb0b439],
  laurel:[0x243c20,0x2f511c,0x496826,0x708936,0x668632]
}
const round=(v,n)=>Math.sign(v)*Math.abs(v)**n
function broadCrown(b,kind,detail,low=false){
  const rand=rng(378642+kind.length),paint=rng(52588),col=foliage[kind]
  const dark=kind==='laurel'?0x202e18:col[0],bark=0x604d3a
  const polar=(a,r,y)=>[Math.sin(a)*r,y,Math.cos(a)*r]
  const root=[0,-.026,0],fork=[-.041,.234,.018],leader=[.031,.574,-.037]
  if(low)b.ball(0,.496,0,.324,.317,.326,dark,7,4,M.hedge)
  if(!detail&&!low){
    b.rod(root,fork,.031,bark,7,.021,M.bark,false)
    b.rod(fork,leader,.022,bark,6,.014,M.bark,false)
  }
  // A single trunk supports an irregular spiral of overlapping boughs.
  // Keep gaps in the outer third of each crown and let daylight through
  // between the bottom forks, even at a grazing angle from below.
  for(let j=0;j<21;j++){
    const a=2.39996*j+rand(-.192,.192),t=(j+.5)/21
    const h=rand(-.046,.037)+.284+t*.548
    const distance=rand(.249,.317)*Math.sqrt(1-((t-.338)*1.318)**2)
    const size=rand(.16,.231)
    const tip=polar(a,distance,h)
    const start=j<10?fork.map((x,i)=>lerp(root[i],x,.421+.055*j)):leader.map((x,i)=>lerp(fork[i],x,.059+.077*(j-10)))
    const knee=polar(a-.158,distance*.583,lerp(start[1],h,.386))
    if(!detail&&!low){
      b.rod(start,knee,.0123,bark,5,.0083,M.bark,false)
      b.rod(knee,tip,.0088,bark,4,.003,M.bark,false)
      b.ball(...tip,size*.527,size*.553,size*.534,dark,6,4,M.hedge)
    }
    const base=[tip[0]*.481,tip[1]+.778,tip[2]*.481]
    for(let i=0;i<16;i++){
      const yaw=i*2.39996+rand(-.373,.373),v=Math.asin((i+.5)/8-1)
      const R=size*rand(.438,.843)*(detail?1.173:1),s=Math.cos(v)
      const x=tip[0]+R*s*Math.sin(yaw),y=h+R*Math.sin(v),z=tip[2]+R*s*Math.cos(yaw)
      const k=rand(-1.26,1.26),q=size*rand(1.062,1.451)*(detail?.673:1)
      const index=y>.732?paint()>.827?3:2:paint()>.674?2:1
      const c=kind==='laurel'?[dark,0x4d6646,0x647d53,0x829456][index]:col[index]
      if(low&&i%2===1)continue
      if(!detail&&!low&&i%5===2)b.rod(tip,[x,y,z],.004,bark,3,.00152,M.bark,false)
      card(b,detail?14:i%3===0?4:12,x,y,z,q,q*.939,yaw+k,v*(-.916)+.094,c,base,-k,
        !detail&&!low&&i%5===0?.049:0)
    }
  }
}

function shell(b,kind,orb,low=false){
  const r=rng(581+kind.length),[dark]=foliage[kind]
  if(orb){
    b.ball(0,.521,0,.38,.374,.386,dark,low?8:14,low?5:9,M.hedge,(u,y,v)=>{
      const m=(1+.024*Math.sin(u*25+v*5))*(1-.159*y*y)
      return [u*m,round(y,.739),v*m]
    })
  }else{
    b.ball(0,.506,0,.573,.414,.44,dark,low?8:14,low?4:7,M.hedge,(u,y,v)=>[
      round(u,.19),round(y,.43)*(.984+.032*Math.cos(39*v+30*u)),round(v,.384)
    ])
  }
  for(let i=0;i<(orb?9:4);i++){
    const x=r(-.32,.32),z=r(-.224,.224)
    const q=[x+r(-.052,.052),.31,z+r(-.097,.097)]
    if(low)continue
    // Branches on a rounded crown meet at the trunk, also when the
    // same crown is placed up high on a standard tree.
    if(orb)b.rod([0,.002,0],[.78*q[0],.419,.78*q[2]],.016,0x493e2e,5,.009,M.bark,false)
    else b.rod([x,.004,z],q,.016,0x493e2e,5,.009,M.bark,false)
  }
  const count=orb?131:58
  for(let j=0;j<count;j++){
    const a=j*2.399963,z=r(-.38,.38),x=r(-.439,.439)
    const h=r(.242,.749),s=j%2===0?1:-1
    const roll=r(-.94,.94)
    let point
    if(orb){
      const t=(j+.5)/count,v=t*1.926-.931,d=Math.sqrt(1-v*v)*r(.39,.457)
      point=[Math.sin(a)*d,.521+.422*v,Math.cos(a)*d,r(.198,.314),r(.204,.271),a+roll*.414,-v*.96+r(-.51,.446)]
    }else if(j<28)point=[x,h,s*.431,.373,.393,s>0?0:Math.PI,r(-.297,.297)]
    else if(j<46)point=[x,.923,z,.354,.392,a,-1.273]
    else point=[s*.481,h,z,.337,.346,s*Math.PI/2,.1]
    const top=point[1]>.786,idx=top?(kind==='redtip'&&r()>.36?3:r()>.34?2:4):r()>.268?1:2
    if(low&&j%2===1)continue
    card(b,orb&&j%3===1?12:4,...point,foliage[kind][idx],orb?[0,1.225,0]:[0,.466,0],roll)
  }
}

function sprouts(b,kind,orb){
  const r=rng(4212)
  for(let i=0;i<93;i++){
    let x=r(-.493,.493),z=r(-.447,.447),h=.928,a=r(0,TAU)
    if(orb){
      const v=r(-.71,1),d=Math.sqrt(1-v*v)*.438
      x=Math.sin(a)*d;z=Math.cos(a)*d;h=.535+round(v,.762)*.42
    }else if(i<56){
      const s=i%2===0?1:-1
      h=r(.221,.876)
      if(i<40){z=s*.437;a=s>0?0:Math.PI}
      else {x=s*.511;a=s*Math.PI/2}
    }
    const p=[x,h,z]
    const dir=h>.85?r(.028,.064):r(.054,.115)
    const tip=[x+Math.sin(a)*dir,h+r(.032,.111),z+Math.cos(a)*dir]
    for(let j=0;j<3;j++){
      const t=.21+.32*j,q=a+(j===1?-1.31:.97)
      const x=p[0]+(tip[0]-p[0])*t,z=p[2]+(tip[2]-p[2])*t,y=h+(tip[1]-h)*t
      const edge=r(.017,.032),len=r(.035,.08),lift=r(.013,.048)
      const point=(u,v,dy)=>[x+Math.cos(q)*u+Math.sin(q)*v,y+dy,z-Math.sin(q)*u+Math.cos(q)*v]
      const col=foliage[kind][h>.86||j===2?Math.floor(r(2,5)):1]
      for(const s of [-1,1])b.tri([x,y,z],point(s*edge,len*.54,lift*.51+.007),point(0,len,lift),col,M.shoot,s<0?.8:1)
    }
  }
}

export function topiary(ctx,f,y,width,depth,h,kind='privet',orb=false){
  const n=orb?1:Math.max(1,Math.round(width/1.085)),step=width/n
  // Subdivide both axes in deep planters, otherwise a leaf can stretch
  // several times its length from one edge of the bed to the other.
  const rows=orb?1:Math.max(1,Math.ceil(depth/1.384)),spacing=depth/rows
  if(orb&&Math.max(width,depth,h)>2.484){
    const crown=place(ctx,kind+'-broad',f,y,b=>broadCrown(b,kind,false),177,width,h,depth)
    if(!crown.lod)distant(crown,67,b=>broadCrown(b,kind,false,true))
    place(ctx,kind+'-sprays',f,y,b=>broadCrown(b,kind,true),27,width,h,depth,false)
    return
  }
  const id=kind+(orb?'-ball':'-trim')
  for(let j=0;j<n;j++)for(let k=0;k<rows;k++){
    const g=f.sub(step*(j+.5-n/2),spacing*(k+.5-rows/2))
    const d=rows===1?depth:spacing*1.064
    const mass=place(ctx,id,g,y,b=>shell(b,kind,orb),171,step,h,d)
    if(!mass.lod)distant(mass,orb?52:39,b=>shell(b,kind,orb,true))
    place(ctx,id+'-shoots',g,y,b=>sprouts(b,kind,orb),17,step,h,d,false)
  }
}

// Subdivide a curved planter at each change of heading. Use the same ends for
// the sill, the hedge and its collision footprint.
export function border(ctx,p,q,y,w,h,kind,planter=false){
  const f=middle(p,q),d=dist(p,q),base=planter?.271:0
  if(planter){
    const {b}=ctx
    b.cub(f,0,y+.103,0,d+.008,.31,w,0x727370,M.granite)
    b.cub(f,0,y+.257,0,d+.01,.038,w+.021,0x9c9c94,M.rock)
    b.cub(f,0,y+.276,0,d-.08,.016,w-.123,0x473b32,M.gravel)
    b.near(65,()=>{
      const joints=Math.round(d/1.28)
      for(let i=1;i<joints;i++)b.cub(f,d*(i/joints-.5),y+.116,0,.008,.253,w+.008,0x454644)
    })
  }
  topiary(ctx,f,y+base,d,w+.053,h,kind)
  const solid=ctx.site.block(...f(),d,w,f.a,planter?'prop':'hedge',y+base+h)
  ctx.site.southRide.plantings.push(solid)
  return solid
}
