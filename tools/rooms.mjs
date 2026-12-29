import {lectureDoors,studies} from '../src/teaching-plan.js'
import {sportTour} from './stands.mjs'
import {launch} from './browser.mjs'
import assert from 'node:assert/strict'

const {page:p,browser,shot,errors,requests}=await launch({w:1184,h:666})
try{
 await p.evaluate(()=>{testGame.manual();document.getElementById('notice').style.opacity=0})
 for(const [start,end,time] of [['gym3','class',.774],['lobby2','study2',.817],['lobby3','study3',.817],['lobby4','study4',.817],['library','reading',13.6],['south1','dining1',5.09],['south2','dining',7.16],['south3','dining3',5.17],['theatre','audience',8.06]]){
   const result=await p.evaluate(([start,end,time,entry])=>{
     const g=testGame,q=g.player,s=g.world.site
     g.travel(g.get(start))
     const classroom=end==='class'||end.startsWith('study')
     if(classroom){
       q.spawn(...entry,g.get(end).yaw)
       if(s.roomAt(q.pos.x,q.pos.z)?.place?.id===end)throw Error('Approach already inside '+end)
     }
     const keys=(...codes)=>g.control.active=new Set(codes)
     const run=sec=>{for(let i=0;i<sec*60;i++)g.step(1/60,false)}
     keys('KeyW','ShiftLeft')
     run(time)
     keys();run(.3)
     const arrive={inside:g.indoor,name:g.here,target:g.get(end).label,pos:q.pos.toArray(),ground:q.pos.y}
     g.render(1)
     const seats=g.world.ctx.seats.filter(b=>b.inside&&!b.occupied&&s.roomAt(b.x,b.z)?.place.id===end)
     let reachable=false
     for(const b of seats){
       if(reachable)break
       for(let i=0;i<12;i++){
         const x=b.x+Math.cos(i*Math.PI/6)*1.01,z=b.z+Math.sin(i*Math.PI/6)*1.01
         if(!s.valid(x,z,.46)||s.roomAt(x,z)?.place.id!==end)continue
         if(!g.nav.engine)g.nav.to(q.pos,g.get(end))
         if(!g.nav.engine.find([q.pos.x,q.pos.z],[x,z]))continue
         g.nav.cancel()
         q.spawn(x,z,b.a+Math.PI)
         g.step(1/30)
         if(!q.nearSeat)continue
         const saved=q.pos.clone()
         g.action('interact')
         run(.5)
         const seated=!!q.bench
         g.action('interact')
         run(.3)
         reachable=seated&&!q.bench&&saved.distanceTo(q.pos)<.045
         if(reachable)break
       }
     }
     g.travel(g.get(end))
     if(end==='class')q.spawn(entry[0],entry[1]-3.251,0)
     q.yaw+=Math.PI
     keys('KeyW','ShiftLeft');run(classroom?time:time+1);keys();run(.26)
     const leaving=classroom?g.indoor&&s.roomAt(q.pos.x,q.pos.z)?.place.id!==end:!g.indoor
     return {arrive,seated:reachable,outside:leaving,exit:q.pos.toArray()}
   },[start,end,time,end==='class'?lectureDoors.g(lectureDoors.doors[1],1.654):studies.find(p=>p.id===end)?.entry])
   console.log(start,JSON.stringify(result))
   assert.ok(result.arrive.inside&&result.arrive.name===result.arrive.target)
   assert.ok(result.seated)
   assert.ok(result.outside)
 }
 await sportTour(p,shot)
 const final=await p.evaluate(()=>{
   const g=testGame,q=g.player,s=g.world.site
   const keys=(...codes)=>g.control.active=new Set(codes)
   const run=sec=>{for(let i=0;i<sec*45;i++)g.step(1/45,false)}
   g.travel(g.get('south'))
   g.control.jump=true
   run(.28)
   const up=q.air
   run(.7)
   const down=!q.air
   g.travel(g.get('lake'))
   keys('KeyW','ShiftLeft');run(4)
   const bank=s.valid(q.pos.x,q.pos.z,.318)
   keys();g.travel(g.get('library'))
   q.spawn(14,-570,-Math.PI/2)
   keys('KeyW');run(19)
   const stopped=q.pos.x<34
   keys();g.travel(g.get('south'))
   const stamps=g.points.filter(p=>p.stamp)
   for(const p of stamps){g.travel(p);g.step(.05,false)}
   g.action('book')
   return {up,down,bank,stopped,stamps:document.querySelectorAll('#stamps .inked').length}
 })
 console.log(final)
 assert.deepEqual(final,{up:true,down:true,bank:true,stopped:true,stamps:16})
 await p.waitForTimeout(330)
 await shot('complete-book')
 assert.deepEqual(errors,[])
 assert.deepEqual(requests,[])
}finally{await browser.close()}
