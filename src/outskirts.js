import {TAU,contains,frame,offset,along,segmentDistance,rng,Grid} from './math.js'
import {M} from './mesh.js'
import {athletics} from './blocks.js'
import {boundary} from './site.js'
import {eastFrontage} from './east-frontage.js'
import {avenueSkyline} from './wenyuan-skyline.js'

// The urban context is illustrative. Open spaces and residential blocks
// sit beyond the campus. Never grow a park on top of an approach road.
export function outskirts(b,ctx){
  const {site,forest}=ctx,r=rng(23761),grid=new Grid()
  const tree=(x,z,s,species)=>{
    if(site.outerRoadAt(x,z,1.12)||contains(site.playable,x,z))return
    forest.push({x,z,y:-.11,s,a:r(0,TAU),sy:r(.9,1.27)*s,species})
  }
  site.blocksBeyond=[]
  const edges=boundary.map(([x,z],i)=>{
    const [u,v]=boundary[(i+1)%boundary.length],dx=u-x,dz=v-z
    return {x,z,dx,dz,inv:1/(dx*dx+dz*dz)}
  })
  const outside=(x,z,radius)=>!contains(boundary,x,z)&&edges.every(s=>segmentDistance(x,z,s)>radius)
  const clear=(x,z,radius)=>!grid.at(x,z).some(o=>(x-o.x)**2+(z-o.z)**2<(radius+o.radius)**2)
  const reserve=(x,z,radius)=>grid.add(x,z,radius+52,radius+52,{x,z,radius})
  const tints=[0xbfc6c7,0xddd5c9,0xc8b6a9,0xd7d5cc,0xb4bcc2,0xd5c9b6]
  // Vary bay projections, balcony rails, end cores and penthouse profiles.
  // The nearer pair of streets gets additional reveal and sill geometry.
  const block=(f,levels,w,d,col,kind,close)=>{
    const h=levels*3.36,tall=levels>=8
    site.blocksBeyond.push({f,w,d})
    const trim=kind===0?0xa28670:kind===1?0x777f88:0x96a6ad
    const pale=0xe7e2d6
    b.cub(f,0,h*.5-.19,0,w,h+.38,d,col,M.clad)
    b.cub(f,0,1.21,0,w+.29,2.72,d+.26,trim,M.wall)
    b.cub(f,0,h+.13,0,w+1.044,.53,d+1.04,pale)
    b.cub(f,0,h+.394,0,w-.39,.053,d-.54,0x879193)
    for(const s of [-1,1]){
      const u=s*w*.269
      b.cub(f,u,h+1.34,0,5.16,2.58,4.8,trim,M.clad)
      b.cub(f,u,h+2.66,0,5.79,.23,5.24,pale)
      if(tall)b.cub(f,u,h+3.11,-1,3.48,1.1,1.98,0xa7b3ac)
      const end=f.sub(s*w*.5,0,s*Math.PI/2)
      b.cub(end,.05,h*.506,.48,d*.337,h+.94,1.21,trim,M.clad)
      b.face(end,0,h*.51,1.106,d*.181,h*.928,0x597587,M.glass,2,levels)
      for(const side of [-1,1])b.face(end,d*.362*side,h*.5,.179,d*.151,h*.91,0x8498a3,M.window,1,levels)
      const g=f.sub(0,s*d/2,s<0?Math.PI:0)
      b.face(g,0,h*.494,.164,w*.903,h*.934,0x778794,M.window,Math.round(w/4.51),levels)
      for(const side of [-1,1]){
        const p=side*w*(kind===0?.359:.246),bay=w*(kind===2?.141:.19)
        b.cub(g,p,h*.494,.48,bay,h*.994,.887,pale,M.clad)
        b.face(g,p,h*.494,.942,bay-.61,h*.934,0x768d96,M.window,2,levels)
        if(close)for(let j=1;j<levels;j++){
          b.cub(g,p,j*3.14+h*.028,1.069,bay+.263,.342,.57,trim,M.slate)
        }
      }
      if(kind===2||tall){
        b.cub(g,0,h*.51,.64,4.712,h*1.02,1.61,trim,M.clad)
        b.face(g,0,h*.51,1.471,3.14,h*.94,0x597587,M.glass,2,levels)
        b.cub(g,0,3.04,1.889,6.049,.312,2.4,pale)
      }
      if(close){
        for(let j=1;j<levels;j++)b.cub(g,0,j*3.14+h*.028,.186,w+.178,.312,.287,pale,M.wall)
        b.cub(g,0,h-.24,.151,w+.27,.24,.382,trim)
      }
    }
  }
  // The low, flat-roofed skyline seen on the far side of the track
  // repeats in parallel rows. Keep the first row beyond the outside road,
  // in front of the deeper, less regular cityscape.
  for(let i=-3;i<=6;i++){
    const q=athletics.sub(i*58.317+10.441,-194.452-3.637*Math.sin(i*2.683),.007)
    const w=48.6,d=13.23,levels=i%3===2?11:10
    if(!outside(...q(),32)||!clear(...q(),25)||site.outerRoadAt(...q(),28.1))continue
    reserve(...q(),28)
    block(q,levels,w,d,i%3===1?0xaba49a:0xc7bdb4,1,true)
    const g=q.sub(0,d/2)
    b.cub(g,0,levels*3.36-.373,.799,w+.67,1.343,2.404,0x535154,M.panel)
    for(let j=-3;j<=3;j++){
      const u=j*7.79
      b.cub(g,u,levels*1.69,1.016,1.416,levels*3.397,.943,0x555154,M.wall)
      if(j%2===0)b.cub(g,u,levels*3.36+.96,-4.164,3.309,2.417,4.777,0x675e57,M.clad)
    }
    for(let j=-3;j<3;j++){
      const u=7.79*(j+.5)
      b.face(g,u,levels*1.68,1.158,6.377,levels*3.146,0x484c52,M.window,3,levels)
      for(let k=1;k<levels;k++)b.cub(g,u,levels*.112+k*3.137,1.23,6.416,.663,.578,0xd4ccbe,M.wall)
    }
  }
  avenueSkyline(b,site,reserve)
  eastFrontage(b,ctx,reserve)
  // A lower wing and two rows of trees behind the T-junction. Step
  // around the driveways and keep both sidewalks open to the horizon.
  const wing=frame(44.12,241.8,.227)
  const broad=frame(59.628,285.54,.224)
  reserve(...wing(),30)
  reserve(...broad(),37)
  block(wing,4,45.21,16.74,0xb6ada2,1,true)
  block(broad,6,48.116,15.137,0xb9b3a7,2,true)
  const avenueTrees=rng(119121)
  for(let s of [-1,1]){
    for(let i=0;i<32;i++){
      const x=s*(17.53+avenueTrees(-.96,1.31)),z=183.28+i*8.411+avenueTrees(-1.05,1.061)
      if(i<2||i>10&&i<14&&s<0)continue
      tree(x,z,avenueTrees(.967,1.34),i%3===1?'plane':'camphor')
    }
  }
  const rings=[105,202,314,443]
  for(let i=0;i<rings.length;i++){
    const path=offset(boundary,-rings[i],true)
    along([...path,path[0]],i<2?57:69,(x,z,a,k)=>{
      if(!outside(x,z,61)||!clear(x,z,25)||site.outerRoadAt(x,z,39))return
      const f=frame(x,z,a)
      const park=r()<.26||z< -1410&&x>120||z>200&&x>120
      reserve(x,z,31.5)
      if(park){
        for(let j=0;j<26;j++){
          const p=f((j%5-2)*8+r(-2.4,2.4),(Math.floor(j/5)-2)*8+r(-2.7,2.7))
          tree(...p,r(.86,1.64),['camphor','plane','cedar'][j%3])
        }
      }else{
        const w=r(29,41),d=r(11.6,18.6),high=r()<.331
        const levels=Math.floor(high?r(8,17):r(4,8))
        b.cub(f,0,-.22,0,51,.283,57,0xacb7aa)
        for(const side of [-1,1])block(f.sub(0,13.54*side),levels,w,d,tints[k%tints.length],k%3,i<2)
        b.floor(x,-.065,z,51,4.32,0x8d9293,a,M.asphalt)
        for(const side of [-1,1])for(let j=-2;j<=2;j++)tree(...f(9.84*j,side*25.6),r(.79,1.14),'plane')
      }
    })
  }
  // Outer trees are intentionally outside the collision grid.
  for(let delta of [46,59,139,267,385,518]){
    const path=offset(boundary,-delta,true)
    along([...path,path[0]],delta<100?7.64:13.1,(x,z,a,k)=>{
      x+=r(-2,2);z+=r(-2,2)
      if(!outside(x,z,35)||!clear(x,z,2)||ctx.site.roadAt(x,z,4.1))return
      tree(x,z,r(.77,1.57),k%2?'plane':'camphor')
    })
  }
}
