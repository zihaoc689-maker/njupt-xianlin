import assert from 'node:assert/strict'
import {position,schedule} from '../src/walkers.js'
import {inRect} from '../src/site.js'
import {S,segmentDistance} from '../src/math.js'

export function traffic(ctx){
  const {site}=ctx,actors=schedule(ctx)
  let steps=0,wheels=0,cycleLength=0
  const routes=new Set(),east=new Set(),halls=new Map(),incoming=new Map()
  const loc=(x,z)=>Math.round(x/S+1180)+','+Math.round(z/S+3000)
  for(const actor of actors){
    const {path,d,cycle,speed}=actor
    if(!path||routes.has(path))continue
    routes.add(path)
    // Distance samples must stay uniform through the stop on the
    // projected shield. The stop and remount are timed in meilan.mjs.
    const probe={...actor,start:0,stopAt:null}
    if(cycle)cycleLength+=d
    // Compare the second student loop against the whole first one.
    // Independent walking speeds can bring two students together anywhere.
    const opposite=incoming.get(actor.teaching)
    if(actor.teaching){
      halls.set(actor.teaching,(halls.get(actor.teaching)||0)+1)
      if(!opposite)incoming.set(actor.teaching,path.slice(1).map(([u,v],i)=>{
        const [x,z]=path[i],dx=u-x,dz=v-z
        return {x,z,dx,dz,inv:1/(dx*dx+dz*dz)}
      }))
    }
    const step=actor.teaching?.02:.148
    for(let m=0;m<d;m+=step){
      const [x,z,yaw]=position(probe,m/speed)
      if(cycle){
        wheels++
        assert(site.canRide(x,z,yaw),'Blocked cyclist '+loc(x,z))
        const onGrove=actor.grove&&site.roadAt(x,z)===site.grove.walk
        assert(Math.abs(site.floor(x,z))<.024||onGrove&&Math.abs(site.floor(x,z)+.036)<.001,'Cyclist on verge '+loc(x,z))
        for(const offset of [-.529,.522]){
          const u=x+offset*Math.sin(yaw),v=z+offset*Math.cos(yaw)
          const road=site.roads.at(u,v).some(g=>!['trail','path'].includes(g.road.type)&&
            segmentDistance(u,v,g)<g.road.width/2-.35)
          const {diningApron:porch,diningDrive:drive}=site.southRide
          // At the joint, the last 35 cm of the street meets the apron
          // directly. Allow it only between the two dropped curbs.
          const court=actor.forecourt&&(
            inRect(u,v,porch,-.047)||inRect(u,v,drive,.025)&&drive.profile(u,v)>0||
            inRect(u,v,drive,.354)&&site.roads.at(u,v).some(g=>g.road===site.southRide.main&&segmentDistance(u,v,g)<=g.road.width*.5)
          )
          const grove=actor.grove&&site.roads.at(u,v).some(g=>g.road===site.grove.walk&&
            segmentDistance(u,v,g)<g.road.width/2-.35)
          assert(road||court||grove,'Wheel leaves lane '+loc(u,v))
        }
        assert(Number.isFinite(probe.bank)&&Math.abs(probe.bank)<.381)
      }else{
        steps++
        if(actor.teaching){
          assert(site.valid(x,z,.39),'Narrow student path at '+[x,z])
          assert.equal(site.floor(x,z),actor.teaching===1?.235:.528)
          if(opposite)assert(!opposite.some(q=>segmentDistance(x,z,q)<.64),'Students meet too closely at '+[x,z])
        }
        assert(site.valid(x,z,.244),'Obstructed student route '+loc(x,z))
        if(z< -330&&z> -390&&x>113&&x<142&&d>620)east.add(path)
      }
    }
  }
  assert.deepEqual([...halls.values()],[2,2,2,2])
  assert(east.size>=2,'No continuous walk on both sides of Dingshan East Road')
  assert(cycleLength>7350&&wheels>49000)
  console.log(actors.filter(a=>a.cycle).length,'commuters,',Math.round(cycleLength),'m of circuits,',wheels,'wheel pairs and',steps,'steps checked.')
}
