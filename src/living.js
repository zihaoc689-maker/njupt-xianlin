import {X,Z,pt,pts,frame,DEG,rng,along,TAU} from './math.js'
import {M} from './mesh.js'
import {side,hall,solid,entry,skybridge,stairs,column,trim,cream,ink,red,gold,kai,blue,iron} from './architecture.js'
import {bed} from './south.js'
import {streetResidence,kLevel} from './k-court.js'
import {fieldHouse} from './field-house.js'
import {guiStreet} from './gui-front.js'
import {northCorridor} from './tao-block.js'
import {stairwell,dormEntrance} from './residences.js'
import {storefronts} from './storefronts.js'
import {postal} from './postal.js'
import {restaurants} from './dining.js'

import {tilt as angle,faculty,taoyuan} from './blocks.js'
const colors=[0xadb2aa,0xb59d85,0x8c9d9c,0x9c9990,0x949eaa,0xc0ae96]
function flat(ctx,f,w,no,name,opt={}){
  const {b,site}=ctx,isHouse=name==='青教',isNew=name==='樱苑'||name==='K组团'
  const northern=no>=39&&no<=49
  const southCourt=northern||name==='桃苑'||name==='李苑'||name==='菊苑'||name==='兰苑'||name==='竹苑'
  const accent=southCourt?0xa7aeae:colors[(isHouse?1:no)%colors.length]
  const d=opt.d??(isNew?14.4:isHouse?10.5:13.4)
  const floors=opt.floors??(isNew?5:6)
  const top=floors*3.34
  const mei=name==='梅苑'
  const tint=isNew?0xe2e0d9:isHouse?0xd5cabb:mei?0xcbd2c7:southCourt?0xe1e1dc:0xe9dfc7
  const front=side(f,w,d,0),k=(no-1)%2?1:-1,core=k*(w*.5-2.82)
  if(no===21)fieldHouse(ctx,f,w,d,floors,core,tint,accent)
  else hall(ctx,f,w,d,floors,isHouse?'house':isNew?'newDorm':'dorm',{
    y:opt.kfront?kLevel:0,accent:isNew?0x6b706f:mei?0x919f9b:accent,color:tint,flat:isHouse,core,skip:opt.kfront?[0,1,3]:no===27||no===49?[1,2,3]:[1,3],
    rail:isNew?'louvre':mei||southCourt?'steel':'bars',material:isNew?M.slate:mei||southCourt?M.mosaic:M.clad})
  if(no===27||no===49)northCorridor(ctx,side(f,w,d,2),w,no===27)
  const stair=front.sub(core,-.2)
  if(opt.kfront)streetResidence(ctx,f,no)
  else stairwell(ctx,stair,d,w,f,no,name,accent,top,floors,k,isNew,isHouse)
  if(!isHouse&&!opt.kfront){
    entry(ctx,front.sub(0,1.01),5.45,'',2.73)
    dormEntrance(ctx,front,top,name,no,isNew)
  }
  if(!opt.kfront)site.plaza(...f(0,d*.5+3.56),w+1.6,6.23,f.a)
  if(opt.bikes!==false&&w>24)ctx.bikes.push([front.sub(-w*.239,no===22?3.48:4.22),Math.min(14,Math.floor(w*.26))])
  site.lights.push({x:front.x,z:front.z,r:6.8})
  site.pads.push({id:(isHouse?'faculty':'dorm')+no,label:name+(name==='K组团'?no-55:no),u:no,kind:isHouse?'house':'dorm',pos:f(),target:front(0,5.17),approach:opt.kfront?front(0,9.155):null,a:f.a})
}
function courtyard(ctx,f,numbers,name,w=99,d=92) {
  const {b,site}=ctx
  const h=d*.5
  // Along the bend at Ju the west ends step back to follow the avenue.
  // Leave the atrium and all the east ends on their original axes.
  const westward={16:33.87,18:27.578,20:20.935,21:8.127}
  const row=(x,z,width,no)=>{
    const terrace={22:7.032,23:15.727,25:15.727,27:7.81}
    const extra=westward[no]||terrace[no]||0
    if(no===27)z-=6.238
    if(no===25)z-=1.824
    // The east end of Ju 21 is the backdrop to the whole straight.
    // Its stair tower lines up just inside lane eight, past the flight.
    const east=no===21?22.776:0
    flat(ctx,f.sub(x+(east-extra)/2,z),width+extra+east,no,name)
  }
  row(0,h,w,numbers[0])
  row(0,-h,w,numbers[5])
  for(let j=0;j<2;j++){
    const v=(j===0?1:-1)*d/6
    for(let s of [-1,1]){
      row(s*w*.294,v,w*.378,numbers[1+j*2+(s===1?0:1)])
    }
    bed(ctx,f.sub(0,v),5.02,8.1,j?'lime':'pink',.23,.61)
    ctx.trees.push([...f(0,v),.74,'ginkgo'])
  }
  for(let s of [-1,1]){
    const u=s*(w*.5-6)
    if((name==='菊苑'||name==='桃苑')&&s<0)continue
    skybridge(ctx,f(u,-h+3),f(u,h-3),2.93,4.32,2.91,0xe0d7bb)
    for(let j of [-1,0,1])column(ctx,f,u,j*2*h/3,-.04,4.46,.24,cream,true)
    ctx.benches.push([...f(s*3.72,0),f.a])
    ctx.trees.push([...f(s*w*.32,0),.84,'camphor'])
  }
  if(name==='桃苑'){
    ctx.signposts.push([...f(-70.26,8.952),-Math.PI/2+f.a,name,'food','dingshan-east'])
    return
  }
  if(name==='菊苑'){
    // The vertical rock inscription replaces the freestanding name slab.
    const {juCourt}=site.southRide
    ctx.signposts.push([...juCourt(30.586,25.143)(),-Math.PI/2,name,'food','dingshan-east'])
    return
  }
  if(name==='桂苑')return
  const board=f.sub(-w*.5-3,name==='梅苑'?-14.41:name==='兰苑'?-9.68:-6,-Math.PI/2)
  b.cub(board,0,1.29,0,7.2,2.71,.77,0xbcb2a1,M.rock)
  b.label(board,0,1.51,.4,4.42,1.98,name,0xbc392b,{font:kai,size:92})
  site.block(board.x,board.z,7.2,.82,board.a,'prop',2.8)
  ctx.signposts.push([...board(-6,1),board.a,name,'food','dingshan-east'])
}
export function dormitories(ctx){
  const {b,site}=ctx
  courtyard(ctx,frame(...pt(1528,2500)),[1,2,3,4,5,6],'梅苑',83,86)
  courtyard(ctx,frame(...pt(1508,2295)),[7,8,9,10,11,12],'兰苑',96,88)
  const bamboo=frame(...pt(1572,2101))
  for(let i=0;i<3;i++)flat(ctx,bamboo.sub(0,(1-i)*35.7),45.2,13+i,'竹苑')
  skybridge(ctx,bamboo(-18,-36),bamboo(-18,36),3.09,5)
  courtyard(ctx,frame(...pt(1564,1901)),[16,17,18,19,20,21],'菊苑',97,91)
  // Rotated residential quadrangles follow the kink of the northeastern boundary.
  courtyard(ctx,taoyuan,[22,24,23,26,25,27],'桃苑',97,75)
  courtyard(ctx,frame(...pt(1694,1179),angle),[28,30,29,32,31,33],'李苑',80,75)
  courtyard(ctx,frame(...pt(1613,1008),angle),[34,36,35,38,37,39],'柳苑',93,76.5)
  courtyard(ctx,frame(...pt(1519,834),angle),[40,42,41,44,43,45],'桂苑',91.5,76.5)
  const lot=frame(...pt(1326,945),angle)
  for(let row=0;row<4;row++){
    let v=[43.5,17.5,-17.5,-43.5][row]
    flat(ctx,lot.sub(0,v),108,46+row,row<2?'荷苑南':'荷苑北')
  }
  for(let s of [-1,1])skybridge(ctx,lot(-38,s*19),lot(-38,s*43),3,4.1)
  for(let s of [-1,1])ctx.trees.push([...lot(s*47,2),.76,'plane'])
  guiStreet(ctx)
  const west=faculty
  for(let row=0;row<4;row++){
    const n=5
    for(let j=0;j<n;j++){
      const no=j<3?row*3+j+1:13+row*2+j-3
      const dx=j===0&&row<3?[5,3.8,1.8][row]:0
      flat(ctx,west.sub(-114+j*56.5+dx,-65+row*40.8),45.2-dx*.9,no,'青教',{bikes:false,d:10.63})
    }
  }
  for(const [v,name,no] of [[115,'樱苑',50],[186,'K组团',56]]){
    for(let j=0;j<6;j++){
      const kfront=no===56&&j>=4
      const f=kfront?site.westSide.k.sub(j===4?-35.851:35.851,-6.87):west.sub(-111+(j%3)*54,v+Math.floor(j/3)*30.68)
      flat(ctx,f,48.3,no+j,name,{d:13.74,kfront,bikes:!kfront})
      if(j<3&&(no===50||j===0))skybridge(ctx,f(-15,4),f(-15,26),4.04,4.18,3.09)
    }
    const entry=west.sub(25,v+15,Math.PI/2)
    ctx.signposts.push([...entry(-6,-5),entry.a,name,'fourth','north'])
  }
  ctx.west=west
}

export function dining(ctx){
  restaurants(ctx)
  storefronts(ctx)
  postal(ctx)
}

