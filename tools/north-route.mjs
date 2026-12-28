import assert from 'node:assert/strict'
import {athletics as f} from '../src/blocks.js'
import {chain} from '../src/route-profile.js'
import {Navigation} from '../src/navigation.js'
import {fixtures,survey} from './exterior-route.mjs'

// Follow the bends in the Guiyuan / stadium run in local metres.
// Each of the six runs is repeated in reverse through the west stand.
function campusCircuit(s,v){
  const N=s.northeastRide,west=s.standPass.frame,svc=s.gymPass.laneRoad
  const gui=chain(N.gateRoad.path),shops=chain(N.westGui.path),hall=chain(N.woods.path)
  const back=chain(N.back.path),feng=s.westRide.feng
  const at=(line,a,c,d,side)=>{
    const n=Math.ceil(Math.abs(a-c)/d)
    return Array.from({length:n+1},(_,i)=>line(a+(c-a)*i/n,side)())
  }
  const gate=svc.project(...s.trackGates[0]()),turn=svc.project(...west(-65.5,-21.5))
  const lane=-21.364+v
  return [
    ...at(gui,gui.project(...f(240.179,228.478)),gui.project(...f(289,227.28)),14,v),
    f(293.49+v,226.189+v),
    ...at(shops,shops.project(...f(295,222)),shops.project(...f(295,109)),24,v),
    f(293.041+v,104.455-v),
    ...at(hall,154.214,4.614,24,-v),
    f(136.75+v,103.716-v),f(136.084+v,65.584),f(136.212+v,29.053),
    f(135.572+v,23.192-v),f(126.179,22.638-v),
    ...at(back,back.project(...f(119,22)),back.project(...f(11.3,95.62)),5.187,-v),
    ...at(svc,svc.lengthM,gate,5.141,-v).slice(1),...at(svc,gate,turn,5.643,0).slice(1),
    ...[-59,-49,13,26.41].map(x=>west(x,lane)),
    west(29.85,lane-.3),west(30.075,-26.758),west(30.156,-52.841),
    feng(225.78,7)(),...[227.19,232,251,270.304,285.18,294.47].map(x=>feng(x,4.558+v)())
  ]
}

// Start between exits as well as at the doors. An upper walkway shares
// the same coordinates with a lower passage. Navigation must not replan
// through a wall or silently move the visitor onto the other level.
function exits(ctx,player){
  const s=ctx.site,nav=new Navigation(s)
  let n=0,mounts=0
  function drive(p,end,below,bike){
    const a=Math.atan2(p[0]-end[0],p[1]-end[1])
    player.spawn(...p,a,0,below?0:Infinity)
    if(bike)player.toggleBike()
    const riding=player.riding
    if(riding)mounts++
    const goal={target:end,yaw:a,pitch:0,label:'出口'}
    assert(nav.to(player.pos,goal,true,riding),'No passage route from '+p)
    const path=nav.path
    for(let t=0;t<3120&&nav.goal;t++){
      const d={x:0,z:0}
      nav.update(player,d,1/30,true,()=>{})
      player.tick(t/30,1/30,d)
      if(player.air||nav.path&&path!==nav.path||below&&player.pos.y>1||riding&&!player.riding)
        assert.fail('Passage interrupted from '+p+' to '+end)
    }
    assert(!nav.goal&&Math.hypot(player.pos.x-end[0],player.pos.z-end[1])<1.38,'Did not reach exit from '+p)
    n++
  }
  function sweep(g,low,bike,rect,step,ends){
    const m=g.frame,feet=low?0:Infinity
    for(let x=rect[0];x<=rect[2];x+=step)for(let z=rect[1];z<=rect[3];z+=step){
      const p=m(x,z)
      if(low&&!g.inside(...p)||(s.floor(...p,feet)<.37)!==low||!s.valid(...p,.353,feet))continue
      for(let end of ends)drive(p,m(...end),low,bike)
    }
  }
  const east=[-47.471,.742,47.68,5.16],e=[[52,2.459],[-52,2.459]]
  const west=[-47.471,-28.424,47.68,-16.228],w=[[52,-21.365],[-54,-21.365]]
  const gym=[10.298,-41.95,27.863,30],a=[[21.167,38.063],[15.15,-48.298]]
  sweep(s.eastPass,true,false,east,1.234,e)
  sweep(s.eastPass,true,true,east,1.22,e)
  sweep(s.eastPass,false,false,east,1.116,e)
  sweep(s.standPass,true,false,west,1.234,w)
  sweep(s.standPass,true,true,west,1.22,w)
  sweep(s.gymPass,true,false,gym,.764,a)
  sweep(s.gymPass,true,true,gym,1.171,a)
  sweep(s.gymPass,false,false,[2.01,-41.95,27.863,30],1.852,a)
  assert(n>=4200&&mounts>800)
  console.log(n+' simulated exits through or over stands and gym passages, '+mounts+' by bicycle.')
}

// Map clicks can hit chair backs or a solid bay behind the top row.
// A search for the closest landing must not find a cavity within the
// masonry. Exclude only the real lower concourses beyond the foot of it.
function standLandings(s,player){
  let n=0,spawns=0
  for(const {west,f,rear,front,base} of s.stands){
    const back=west?-16.677:rear
    for(let u=-47.5;u<=47.54;u+=.175)for(let v=back;v<front-.03;v+=.136){
      const q=f(u,v)
      if(s.floor(...q)<1.1)assert(!s.valid(...q,.33),'Void inside stand '+q)
      n++
    }
    for(let u=-45;u<=45;u+=1.383)for(let v=rear-.09;v<front;v+=.618){
      const q=f(u,v)
      player.spawn(...q,0,0)
      assert(player.pos.y>base-.16,'Seat spawn reached lower floor '+q)
      spawns++
    }
  }
  console.log(n+' stand clearance samples and '+spawns+' seat-area landings.')
}

export function northRoute(ctx){
  const s=ctx.site,N=s.northeastRide,G=s.gymPass,{both,p,report}=survey(ctx)
  for(let v of [-.627,0,.675])for(let bike of [true,false]){
    const runs=both(campusCircuit(s,v),{bike,dt:1/30,feet:0,reach:.244})
    for(let r of runs)assert(r.high<.31)
  }
  for(let bike of [false,true]){
    for(let {high} of both(G.route,{bike,finish:false}))assert(Math.abs(high-G.raised)<.003)
    for(let {high} of both(s.eastPass.route,{bike,finish:false}))assert(Math.abs(high-s.eastPass.deck)<.003)
    for(let x of [14.082,14.91,15.91]){
      const trips=both([G.frame(x,35),G.frame(x,-35)],{bike,feet:0})
      for(let r of trips)assert(r.high<.12)
    }
    for(let {high} of both(s.standPass.route,{bike,feet:0}))assert(high<.25)
  }
  const {props,chairs}=s.northPitch
  // The three parts of the practice goal meet each other at two corners.
  assert.equal(chairs.length,2)
  fixtures(s,props,-.017,(b,a)=>a.kind!=='rail'||b.kind!=='rail'||!props.includes(b))
  for(const q of chairs){
    p.spawn(q.x+.786*Math.sin(q.a),q.z+.786*Math.cos(q.a),q.a,0)
    p.findSeat()
    assert(p.nearSeat===q&&p.seat()&&p.stand())
  }
  for(let x of [-36.771,-38.071,-40.814,-44.672,-45.63])both([f(x,-41.838),f(x,41.041)],{bike:true})
  const count=fixtures(s,[...N.parked,...N.stops,...N.racks],-.005)
  assert(count>=422)
  const row=s.objects.filter(b=>{
    if(b.kind!=='tree')return false
    const [x,z]=f.local(b.x,b.z)
    return x>71&&x<347&&z>6&&z<240
  })
  fixtures(s,row,-.031,(b,a)=>b.kind!=='island'&&a.bed!==b)
  report('Canteen 3 to track and gym')
  standLandings(s,p)
  exits(ctx,p)
}
