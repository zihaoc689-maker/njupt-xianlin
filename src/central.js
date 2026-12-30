import {frame,pt,X,Z,TAU,arc,curve,DEG,rng,along} from './math.js'
import {M} from './mesh.js'
import {kai,iron,blue,grey,glass,cream,trim,ink,red,gold,solid,hall,entry,column,side,skybridge,stairs,rock} from './architecture.js'
import {teachingGarden} from './teaching-garden.js'
import {teachingWest} from './teaching-west.js'
import {halls,storeOffset,westInset,boyaRecess,zhixingStair,fourthStair,westSlab,southJambs,fourthBay} from './teaching-plan.js'
import {teachingFloor} from './teaching-story.js'
import {teachingPassages} from './teaching-link.js'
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
import {readingRoom,canteenHall} from './interior.js'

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
    {i:2,v:2784,title:halls[2].title},
    {i:3,v:2641,title:halls[3].title},
    {i:4,v:2492,title:halls[4].title},
    {i:5,v:2351,title:'教五 · 化生学科楼'}
  ]
  for(const {i,v,title} of data){
    const x=X(921),z=Z(v),center=frame(x,z)
    const w=62.4,d=51.5
    if(i===5)site.plaza(-132.16,z,134.12,62,0,'stone')
    else site.plaza(...pt(1007,v),177,62,0,'stone')
    for(let s of [-1,1]){
      const wing=center.sub(0,s*19.13)
      if(i===5)hall(ctx,wing,w,13.21,5,'teach',{door:s>0?null:2,flat:false,bay:4.25,skip:s>0?[0,3]:[3]})
      else{
        // South of 3 the stairs are on the bridge axis, east of this
        // wing. Its north face has a dark landing with a barred window.
        const custom=i===2&&s>0||i===3||i===4
        const inset=custom&&(i!==3||s<0)
        const span=i===4&&s<0?fourthBay.width:i===2?4.91+storeOffset:4.91
        const length=s<0&&i===4?fourthBay.pocket:9.226
        const foyer=[]
        if(s<0||i===3)foyer.push({span:15.06,offset:(15.06-w)/2,length:westInset+(s>0?boyaRecess:0),head:4.49,north:s>0})
        if(s>0&&(i===2||i===4)){
          // Only remove the stair bay from the wing. Its first flight
          // extends 4.353 m behind the open landing.
          const stair=i===2?zhixingStair:fourthStair
          foyer.push({span:stair.width,offset:stair.x-x,length:stair.front+stair.depth+4.353-westSlab,head:4.49,north:true})
        }
        const jamb=s>0&&southJambs[i]
        if(jamb)foyer.push({span:2.106,offset:jamb.x-x,length:jamb.indent+.067,head:3.955,north:true})
        if(inset)foyer.push({span,offset:(w-span)/2,length,head:4.436,north:s>0})
        const skip=s>0?[0,2,3]:[0,3]
        if(custom)skip.push(1)
        hall(ctx,wing,w,13.21,5,'teach',{flat:false,bay:4.25,foyer:foyer.length?foyer:null,skip})
        if(custom){
          // The first floor has its own wall and door geometry.
          const face=wing.sub(w/2,0,Math.PI/2)
          for(let j=1;j<5;j++){
            b.face(face,0,2.22+4.16*j,.066,10.53,2.325,0x83a1ad,M.window,3)
            b.cub(face,0,.924+4.16*j,.114,10.97,.184,.347,cream,M.panel)
          }
          for(let u of [-5.42,0,5.42])b.cub(face,u,12.467,.115,.481,16.44,.247,cream,M.clad)
        }
        const inner=wing.sub(0,-s*6.605,s>0?Math.PI:0)
        for(let j=1;j<5;j++)b.face(inner,0,2.22+4.16*j,.026,60.331,2.321,0x83a1ad,M.window,16)
      }
    }
    if(i===5)hall(ctx,center.sub(-25.93,0),10.45,25,5,'teach',{flat:true,bay:3.5,skip:[3]})
    else hall(ctx,center.sub(-23.67,0),15.06,25.05,4,'teach',{y:4.49,flat:true,bay:3.5,skip:[0,2,3]})
    teachingWest(ctx,center,i)
    if(i===5)skybridge(ctx,center(25.78,-15.1),center(25.78,15.1),8.23,4.41,13.72)
    if(i===5)for(let s of [-1,1]){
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
      teachingFloor(ctx,halls[i])
      if(i!==4)ctx.signposts.push([...end(11.484,3.836),end.a,'教 '+i+' · '+title,'teach1','library'])
    }
    for(const [rack,total] of [[center.sub(2,32.85),24],[core.sub(-2,32.85),21]]){
      if(total===21&&i===5||i===3)continue
      site.plaza(...rack(),total*.701+1.283,3.177,rack.a,'parking')
      ctx.bikes.push([rack,total,true])
    }
    for(let s of [-1,1]){
      for(let j=0;j<3;j++){
        const f=center.sub(-17+j*18,37.1*s)
        if(i===2&&s<0||i===3&&s>0)continue
        const service=i===4&&s>0||i===3&&s<0
        bed(ctx,f,10.6,2.3,service?'green':j===1?'rose':'lime',.16,.53)
        ctx.trees.push([...f(),service?.88:.79,service?'camphor':j===0?'cherry':'plane'])
      }
    }
  }
  teachingGarden(ctx)
  teachingPassages(ctx)
}
