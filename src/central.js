import {frame,pt,X,Z,TAU,arc,curve,DEG,rng,along} from './math.js'
import {M} from './mesh.js'
import {kai,iron,blue,grey,glass,cream,trim,ink,red,gold,solid,hall,entry,column,side,skybridge,stairs,rock} from './architecture.js'
import {teachingGarden} from './teaching-garden.js'
import {teachingWest} from './teaching-west.js'
import {teachingBlock} from './teaching-wing.js'
import {scholarGrove,treeSeats} from './grove.js'
import {bed,pavilion} from './south.js'
import {librarySill} from './library-curtain.js'
import {libraryFront,wingFins} from './library-design.js'
import {libraryPatio,patioBeds} from './library-patio.js'
import {readingWing} from './reading-wing.js'
import {eastLibrary} from './library-east.js'
import {libraryBlock,libraryEntry} from './blocks.js'
import {libraryCourt,stairEdging} from './library-approach.js'
import {lawnSign,wishingSign,castLetter} from './lettering.js'
import {readingRoom,classroom,canteenHall} from './interior.js'

export function library(ctx){
  const {site,b}=ctx
  const f=libraryBlock,front=libraryEntry
  libraryCourt(ctx,front)
  site.plaza(...f(0,-2.1),124,68.8,f.a)
  site.plaza(...f(0,-37.5),119,11.1,f.a,'stone')
  // Recessed atrium framed by limestone towers and two long reading wings.
  for(let s of [-1,1]){
    const wing=f.sub(s*37.6,-1.43)
    readingWing(ctx,wing,s)
    const face=wing.sub(0,30.76)
    b.cub(face,0,26.82,-28,41,1.23,65,cream,M.clad)
    b.cub(face,0,27.51,-28,41.6,.17,65.5,grey)
    b.face(face,0,24.69,.21,38.7,3.37,0x284867,M.glass,14,2)
    for(let k=0;k<7;k++)b.cub(face,0,23.5+k*.41,.51,39,.11,.91,0x4f6367)
    b.cub(face,0,25.46,-1.35,39,2.52,2.92,0x838987)
    for(let k=0;k<12;k++){
      const u=(k-5.5)*2.98
      b.face(face,u,10.62,.034,1.36,20,0x285879,M.glass,2,6)
      b.cub(face,u,20.89,.05,1.35,.24,.33,iron)
      b.cub(face,u-.77,10.72,.137,.22,20.28,.47,trim,M.clad)
      b.cub(face,u,11.04,.094,1.42,1.31,.22,cream,M.clad)
    }
    b.cub(face,0,16.81,1.91,43.7,.61,6.81,cream,M.clad)
    b.cub(face,0,17.18,1.91,43.91,.14,6.97,trim)
    for(let u of [-17,17])column(ctx,face,u,3.64,0,16.66,.58,trim,true)
    b.cub(face,0,11.58,.37,39.68,.37,1.04,0xc7c8be,M.clad)
    const tower=f.sub(s*15.43,1.56)
    solid(ctx,tower,6.57,63.5,33.58,0xe6e4d8)
    const outer=tower.sub(0,31.75)
    wingFins(ctx,face,s,outer)
    b.face(outer,0,16.72,.044,2.46,31.46,0x396584,M.glass,3,12)
    for(let j=0;j<5;j++)b.cub(outer,0,6+j*5,.079,2.56,.91,.19,0xc2c3ba,M.clad)
    b.cub(outer,s*2.87,16.94,.18,.55,33.7,.48,trim,M.clad)
  }
  solid(ctx,f.sub(0,-13.61),24.4,37.18,33.26,cream)
  eastLibrary(ctx)
  const inner=f.sub(0,18.5)
  readingRoom(ctx,inner,4.58)
  solid(ctx,inner,24.4,26.91,23.62,cream,M.clad,9.68)
  b.face(front,0,17.56,.116,24.41,15.75,0x285e7c,M.glass,13,7)
  libraryFront(ctx,front)
  librarySill(ctx)
  b.cub(front,0,29.51,.06,24.49,8.09,.49,0x354d58)
  for(let j=0;j<21;j++)b.cub(front,0,25.8+j*.36,.42,24.72,.09,.31,0x60707a)
  for(let s of [-1,1])b.cub(front,s*4.14,29.48,.47,.48,7.96,.56,0x939794)
  b.cub(front,0,33.77,-7.7,42.36,1.54,23.71,0xddd9cc,M.clad)
  b.cub(front,0,34.57,-7.7,42.72,.23,24.02,grey)
  for(let u of [-6,-3,0,3,6]){
    const [x,z]=front(u,4)
    b.cub(front,u,9.512,4,1.16,.079,.79,0xfff3ce,M.light)
    site.lights.push({x,z,y:9.44,r:7.1})
  }
  for(const s of [-1,1]){
    column(ctx,front,8.19*s,3.61,.01,9.47,.22,iron,true)
    b.cub(front,9.2*s,2.36,.18,5.63,4.74,.34,glass)
  }
  libraryPatio(ctx,front)
  stairs(ctx,front.sub(0,8.16),13.68,12.24,4.58,36,0,'rainbow')
  stairEdging(ctx,front)
  b.cub(front,0,4.393,1.01,13.83,.374,2.17,0xc5c0b4,M.granite)
  site.platform(...front(0,.98),13.85,2.27,front.a,4.58).overpass=site.patio
  // Restrict lateral entry to the elevated landing.
  for(let s of [-1,1]){
    site.block(...front(6.87*s,1.01),.13,2.2,f.a,'rail',5.1,4.192)
    patioBeds(ctx,front,s)
  }
  site.lights.push({x:front.x-4,z:front.z,r:22})
  lawn(ctx)
}

function lawn(ctx){
  const {site}=ctx
  const f=frame(...pt(1105,2079),-Math.PI/2)
  site.reserve(...pt(1005,2081),186,122).meadow=true
  ctx.trees.push([...pt(944,2089),1.38,'wish'])
  ctx.trees.push([...pt(1036,2029),1.24,'camphor'])
  ctx.trees.push([...pt(990,2131),1.09,'camphor'])
  ctx.trees.push([...pt(971,2144),.77,'cherry'])
  lawnSign(ctx,f)
  const letters=frame(...pt(925.6,2075.1),-Math.PI*.515)
  wishingSign(ctx,letters)
  treeSeats(ctx,frame(...pt(944,2089),Math.PI/2),letters)
  const r=rng(19)
  for(let j=0;j<24;j++){
    const p=pt(814+j*14,1941+Math.sin(j*.34)*18)
    ctx.trees.push([...p,r(.79,1.23),j%2?'cherry':'ginkgo'])
  }
  ctx.signposts.push([X(1138),Z(2165),0,'大草坪','wish','library'])
  ctx.signposts.push([X(1153),Z(2012),0,'鼎山南麓','plaza','laurel'])
}

export function classes(ctx) {
  const {site,b}=ctx
  const data=[
    {i:2,v:2784,title:'理学学科楼',link:false},
    {i:3,v:2641,title:'博雅楼',link:1},
    {i:4,v:2492,title:'教学四楼',link:-1},
    {i:5,v:2351,title:'教五 · 化生学科楼',link:0}
  ]
  for(const {i,v,title,link} of data){
    const x=X(921),z=Z(v),center=frame(x,z)
    const w=62.4,d=51.5
    if(i===5)site.plaza(-132.16,z,134.12,62,0,'stone')
    else site.plaza(...pt(1007,v),177,62,0,'stone')
    for(let s of [-1,1]){
      const wing=center.sub(0,s*19.13)
      hall(ctx,wing,w,13.21,5,'teach',{door:s>0?null:2,flat:false,bay:4.25,skip:s>0?[0,3]:[3]})
    }
    hall(ctx,center.sub(-25.93,0),10.45,25,5,'teach',{flat:true,bay:3.5,skip:[3]})
    teachingWest(ctx,center,i)
    skybridge(ctx,center(25.78,-15.1),center(25.78,15.1),8.23,4.41,13.72)
    for(let s of [-1,1]){
      column(ctx,center,25.78,6.31*s,0,4.6,.41,cream,true)
      bed(ctx,center.sub(-2.51,6.8*s),23.8,4.2,i%2?'pink':'green',.29,.72)
      ctx.trees.push([...center(-7,s*6.8),.73,i>3?'camphor':'cherry'])
      ctx.benches.push([...center(0,3.91*s),s>0?Math.PI:0])
    }
    const core=frame(...pt(1087,v))
    if(i===5){
      hall(ctx,core.sub(-44.15,10.4),53.67,30.11,5,'teach',{door:1,title})
      skybridge(ctx,center(26,13),core(-52,13),6.1)
      scholarGrove(ctx)
    }else{
      const end=teachingBlock(ctx,core,i)
      if(i===3)classroom(ctx,core.sub(17.3,0,Math.PI/2))
      bed(ctx,core.sub(-3,0),11.78,12,'green')
      ctx.trees.push([...core(-2,2),.89,'ginkgo'])
      if(link){
        const g=frame(X(1012),z+link*9.71)
        hall(ctx,g,54.21,22.22,4,'teach',{door:link>0?0:2,title:i===3?'博雅楼':'教学四楼'})
        skybridge(ctx,center(24,link*8.8),g(-21,0),8)
        skybridge(ctx,g(22,0),core(-24,link*17),7.11)
        b.cub(g,0,17.82,0,57.04,.66,25.67,trim,M.clad)
      }else skybridge(ctx,center(29,0),core(-23,0),6.43)
      if(i!==4)ctx.signposts.push([...end(11.484,3.836),end.a,'教 '+i+' · '+title,'teach1','library'])
    }
    for(const [rack,total] of [[center.sub(2,32.85),24],[core.sub(-2,32.85),21]]){
      if(total===21&&i===5)continue
      site.plaza(...rack(),total*.701+1.283,3.177,rack.a,'parking')
      ctx.bikes.push([rack,total,true])
    }
    for(let s of [-1,1]){
      for(let j=0;j<3;j++){
        const f=center.sub(-17+j*18,37.1*s)
        if(i===2&&s<0)continue
        const service=i===4&&s>0||i===3&&s<0
        bed(ctx,f,10.6,2.3,service?'green':j===1?'rose':'lime',.16,.53)
        ctx.trees.push([...f(),service?.88:.79,service?'camphor':j===0?'cherry':'plane'])
      }
    }
  }
  teachingGarden(ctx)
  for(let u of [966,1052]){
    skybridge(ctx,pt(u,2665),pt(u,2766),3.6,5,4.01)
    for(let v of [2675,2691,2726,2740,2751])column(ctx,frame(...pt(u,v)),0,0,0,5.32,.38)
  }
  hall(ctx,frame(...pt(1074,2711)),25,17,2,'teach',{flat:true,door:1})
}

