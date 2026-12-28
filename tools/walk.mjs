import {layout} from '../src/world-data.js'
import {places} from '../src/places.js'
import {plant} from '../src/green.js'
import {Navigation} from '../src/navigation.js'
import {Player} from '../src/player.js'
import {dist} from '../src/math.js'
import * as T from 'three'
import assert from 'node:assert/strict'

export function walkAll(ctx,ids,dt=1/30){
 const {site}=ctx,pl=places(ctx),nav=new Navigation(site)
 const player=Object.create(Player.prototype)
 Object.assign(player,{site,pos:new T.Vector3(),boom:6,first:false,meters:0,pose(){},findSeat(){}})
 const get=id=>pl.find(q=>q.id===id)
 const time=performance.now()
 const errors=[]
 let steps=0,walked=0,replan=0
 if(!ids?.length)ids=['south',...pl.map(p=>p.id),'south']
 player.spawn(...get(ids[0]).target)
 for(let n=1;n<ids.length;n++){
  const id=ids[n]
  const place=get(id)
  if(!place)throw Error(id)
  const target=place.target
  if(dist([player.pos.x,player.pos.z],target)<1.32)continue
  const allowed=nav.to(player.pos,place,true)
  let deadline=(nav.remaining/4+9)/dt
  let last=nav.path,repeat=0
  const originalLen=nav.remaining
  for(let i=0;i<deadline&&nav.goal;i++){
   const input={x:0,z:0,jump:false,run:false}
   nav.update(player,input,dt,true,()=>{})
   if(nav.path&&nav.path!==last){last=nav.path;replan++;repeat++;if(repeat>6)break}
   player.tick(steps*dt,dt,input)
   steps++
  }
  const {x,z}=player.pos
  if(!allowed||dist([x,z],target)>1.5){
    const note={from:ids[n-1],to:id,allowed,range:Math.round(originalLen),stuck:[x,z],next:nav.path?.[nav.index],kind:site.blocked(x,z,.36,player.pos.y)?.kind,replan:repeat}
    console.log(note);errors.push(note)
    nav.cancel()
    player.spawn(...place.target)
  }else walked++
 }
 console.log(walked,'routes,',Math.round(player.meters),'m walked in',steps,'steps with',replan,'replans,',errors.length,'failures in',Math.round(performance.now()-time),'ms')
 return errors
}
if(process.argv[1].endsWith('walk.mjs')){
 const ctx=layout()
 plant(ctx)
 const failures=walkAll(ctx,process.argv.slice(2),Number(process.env.DT)||1/30)
 assert(!failures.length)
}
