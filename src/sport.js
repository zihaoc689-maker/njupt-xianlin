import {ShapeUtils,Vector2} from 'three'
import {DEG,TAU,arc,pt,frame,dist,middle} from './math.js'
import {M} from './mesh.js'
import {hall} from './architecture.js'
import {gyms} from './arena.js'
import {hoop,tennisNet,pennant,goal,longJump} from './athletics.js'
import {southBallGames,matchLights,courtBenches} from './ballgames.js'
import {trackExit} from './track-exit.js'
import {trackTerrace} from './track-terrace.js'
import {trackTraining} from './track-training.js'
import {courtApproach} from './track-path.js'
import {track} from './track-plan.js'
import {trackShoulders,trackSectors,laneMarks} from './track-rubber.js'
import {southPitch} from './south-pitch.js'
import {practiceGear} from './north-pitch.js'
import {practiceLawn} from './practice-lawn.js'
import {grandstand} from './stands.js'
import {athletics,courtBlock} from './blocks.js'

const chalk=0xf8f9ed,turf=0x477e38,sage=0x83a53c,trackColor=0xbe6355,postGreen=0x28624f
const rot=28.65*DEG
function path(b,points,y,w,color=chalk){
  for(let i=1;i<points.length;i++){
    const f=middle(points[i-1],points[i])
    b.floor(f.x,y,f.z,dist(points[i-1],points[i])+.023,w,color,f.a,M.stripe)
  }
}

// A continuous perforated drain and an outer concrete kerb. Use the
// track's own end arcs so the red surface and the grate share each vertex.
function trackDrain(b,oval,y){
  const paths=[47.28,47.335,47.677,47.755].map(oval)
  for(let i=1;i<paths[0].length;i++){
    const pos=(j,h,t)=>{const [x,z]=paths[j][i-1],[u,v]=paths[j][i];return [x+(u-x)*t,h,z+(v-z)*t]}
    const strip=(r,R,h,H,tint,m,a=0,d=1)=>{
      b.quad(pos(r,h,a),pos(r,h,d),pos(R,H,d),pos(R,H,a),tint,m,[0,0,1,0,1,1,0,1])
    }
    strip(0,1,y,y+.003,0xe1d9cb,M.curb)
    strip(1,2,y-.006,y-.014,0x454b48,M.metal)
    strip(2,3,y-.012,y-.019,0xaaa698,M.curb)
    strip(3,3,y-.019,-.126,0x969387,M.curb)
    const n=Math.round(dist(paths[1][i-1],paths[1][i])/.937)
    b.near(105,()=>{
      for(let j=0;j<n;j++)strip(1,2,y-.001,y-.01,0x777e7c,M.drain,j/n,(j+1)/n)
    })
  }
}

function stadium(ctx,f,north) {
  const {site,b}=ctx
  site.reserve(f.x,f.z,105,183,f.a)
  site.tracks.push({f,w:94,d:178,type:'track'})
  const base=.052
  // The platform ends on the same oval as the rubber surface, including both
  // curved ends. Do not raise the grass, service paths or sidewalks nearby.
  site.platform(f.x,f.z,95.51,179.91,f.a,base,base,0,(x,z)=>{
    const [u,v]=f.local(x,z),d=Math.hypot(u,Math.max(0,Math.abs(v)-42.2))
    return d>47.755?-Infinity:d>47.28?base-.04*(d-47.28):d<=36.36?base+.024:base
  })
  const stmt=(x,z,w,d,c,y=base+.008,mode=M.field)=>{
    const [u,v]=f(x,z);b.floor(u,y,v,w,d,c,f.a,mode)
  }
  const oval=r=>[
    ...arc(0,-42.2,r,80,Math.PI,TAU),...arc(0,42.2,r,80,0,Math.PI),[-r,-42.2]
  ].map(([x,z])=>f(x,z))
  // Share boundaries instead of stacking disks. At survey distance a
  // few millimetres of depth cannot reliably hide the red surface below.
  const rim=oval(47.28),inside=oval(36.36),level=base+.024
  const top=q=>[q[0],level,q[1]],low=q=>[q[0],base,q[1]]
  for(let j=1;j<rim.length;j++){
    const a=inside[j-1],d=inside[j]
    b.quad(low(a),low(d),low(rim[j]),low(rim[j-1]),north?0xa8655f:trackColor,north?M.track:M.oldTrack)
    b.quad(low(a),top(a),top(d),low(d),0x968575,M.curb)
  }
  if(north)trackDrain(b,oval,base)
  else trackShoulders(ctx,oval,base)
  const W=34.5355,D=53.065
  const cuts=[[f(-W,-D),f(W,-D),f(W,D),f(-W,D)]]
  if(north){
    // Two grass sectors on the north bend. Leave the centre run-up and
    // the strip behind the net surfaced in rubber, as on the campus plan.
    for(const s of [-1,1]){
      const r=32.817,clip=16.25,half=1.983
      const corner=f(s*half,-42.2-clip),a=Math.asin(clip/r),d=Math.acos(half/r)
      const rim=arc(0,0,r,28,a,d).map(([u,v])=>f(u*s,-42.2-v))
      cuts.push([corner,...rim])
      for(let i=1;i<rim.length;i++){
        const p=top(rim[i-1]),q=top(rim[i])
        b.tri(top(corner),s>0?p:q,s>0?q:p,0x547f43,M.field)
      }
      path(b,[corner,...rim,corner],base+.034,.061,0xcead96)
    }
  }
  else trackSectors(ctx,cuts,level)
  const boundary=inside.slice(0,-1)
  const vertices=[...boundary,...cuts.flat()].map(top)
  const vec=points=>points.map(([x,z])=>new Vector2(x,z))
  for(const [i,j,k] of ShapeUtils.triangulateShape(vec(boundary),cuts.map(vec))){
    b.tri(vertices[i],vertices[k],vertices[j],north?0xad553f:0xb76256,north?M.track:M.oldTrack)
  }
  for(const s of [-1,1]){
    stmt(s*(34+W)*.5,0,W-34,2*D,turf,level)
    stmt(0,s*(52.5+D)*.5,68,D-52.5,turf,level)
  }
  for(let j=0;j<22;j++)stmt(0,(j-10.5)*105/22,68,105/22,north?(j%2?0x316840:0x78a847):(j%2?0x537734:0x809b45),base+.024)
  const line=(x,z,w,d)=>stmt(x,z,w,d,chalk,base+.035,M.stripe)
  function dot(x,z,r=.151){
    const ring=arc(x,z,r,14).map(q=>f(...q))
    const a=f(x,z),y=base+.037
    for(let i=1;i<ring.length;i++)b.tri([a[0],y,a[1]],[ring[i][0],y,ring[i][1]],[ring[i-1][0],y,ring[i-1][1]],chalk,M.stripe)
  }
  for(let s of [-1,1]){
    line(34*s,0,.117,105.07)
    line(0,s*52.5,68,.119)
    for(let t of [-1,1]){
      line(20.16*t,s*44.25,.116,16.5)
      line(9.16*t,s*49.75,.116,5.5)
      const corner=f.sub(34*t,52.5*s)
      pennant(ctx,corner)
      path(b,arc(0,0,1,13,0,Math.PI/2).map(([x,z])=>corner(-t*x,-s*z)),base+.036,.092)
    }
    line(0,36*s,40.32,.12)
    line(0,47*s,18.32,.12)
    dot(0,41.5*s)
    const half=Math.acos(5.5/9.15)
    path(b,arc(0,41.5,9.15,31,-Math.PI/2-half,-Math.PI/2+half).map(([x,z])=>f(x,s*z)),base+.035,.113)
    goal(ctx,f.sub(0,s*52.5,s<0?Math.PI:0))
  }
  line(0,0,68,.124);dot(0,0)
  path(b,arc(f.x,f.z,9.15,68),base+.035,.122)
  if(!north)laneMarks(ctx,oval,base)
  else for(let j=0;j<9;j++){
    path(b,oval(36.5+j*1.22),base+.029,j===0?.109:.065)
    if(j===8)continue
    const r=36.5+(j+.5)*1.22
    for(let s of [-1,1]){
      stmt(s*r,s*37.4,1.22,.088,chalk,base+.033,M.stripe)
      const [x,z]=f(s*r,s*39.013)
      b.floor(x,base+.038,z,.837,1.764,0xfffcf5,f.a+(s===1?0:Math.PI),M.sign,b.atlas.text(''+(j+1),{font:'Arial',size:57,bold:800}))
      for(let k=-4;k<=4;k++){
        stmt(s*r-.421,k*8.5,.337,.064,k%2?0xeff0e2:0xffcc5e,base+.034,M.stripe)
        if(k%3===1)stmt(s*r,k*8.5+.7,1.204,.063,0x7ed6d3,base+.034,M.stripe)
      }
      // Staggered starts fall on the bend. Keep each mark radial.
      const q=TAU*j*1.22/r,start=42.2
      const t=f.sub(s*r*Math.cos(q),s*(start+r*Math.sin(q)),-q+(s===1?Math.PI:0))
      b.floor(t.x,base+.038,t.z,1.19,.098,0xfff9e2,t.a,M.stripe)
      b.cub(t,-.51,base+.037,.266,.081,.003,.462,0xf1ba51,M.stripe)
    }
  }
  if(!north)southPitch(ctx,f)
  if(north){
    grandstand(ctx,f)
    longJump(ctx,f)
  }
}

function court(ctx,f,type='basketball',limit=30.7,y0=0,south=false){
  const {b,site}=ctx,tennis=type==='tennis',hand=type==='handball'
  const width=tennis?14:hand?20:16.7,depth=tennis?30:hand?40:limit
  const w=tennis?10.97:hand?18.28:15,d=tennis?23.77:hand?37.2:28
  site.reserve(f.x,f.z,width,depth,f.a)
  site.platform(f.x,f.z,width,depth,f.a,y0+.022)
  site.tracks.push({f,w:width,d:depth,type,south})
  const matCourt=south&&!tennis?M.sportTile:M.track
  const floor=(x,z,w,d,c,y=.026,mat=matCourt)=>{
    const p=f(x,z)
    b.floor(p[0],y+y0,p[1],w,d,c,f.a,mat)
  }
  const line=(x,z,w,d)=>floor(x,z,w,d,chalk,.034,M.stripe)
  const trace=(ff,x,z,r,from=0,to=TAU,t=.074,count=40)=>path(b,arc(x,z,r,count,from,to).map(p=>ff(...p)),.038,t)
  floor(0,0,width,depth,south?(tennis?0x6b878a:0x315599):tennis?0x7e9d9f:hand?0x328b9a:0xc35f53,.012)
  floor(0,0,w,d,south?(tennis?0x536eac:0x38a583):tennis?0x6592b6:hand?0x508876:0x699780,.018)
  if(!tennis)line(0,0,w,.077)
  for(let s of [-1,1]){
    line(s*w*.5,0,.077,d)
    line(0,s*d*.5,w,.078)
    if(tennis){
      line(s*4.115,0,.058,23.76)
      line(0,s*6.4,8.22,.062)
      line(0,s*3.2,.058,6.4)
      line(0,s*11.782,.059,.162)
    }else if(!hand){
      const ff=f.sub(0,s*12.425,s<0?Math.PI:0)
      floor(0,s*11.092,4.9,5.793,south?0xcf454e:0xcb6253)
      line(0,s*8.2,4.9,.078)
      const angle=Math.acos(6.602/6.75)
      for(let v of [-1,1]){
        line(2.45*v,11.102*s,.078,5.797)
        for(let t of [8.85,9.819,10.781,11.826])line(2.538*v,t*s,.213,.077)
        line(6.602*v,12.51*s,.076,2.998)
        line(1.252*v,12.562*s,.074,.36)
      }
      trace(ff,0,0,6.75,Math.PI+angle,TAU-angle,.082,45)
      trace(ff,0,0,1.25,Math.PI,TAU,.073,19)
      trace(ff,0,-4.225,1.792,Math.PI,TAU,.072,28)
      for(let k=0;k<6;k++)trace(ff,0,-4.225,1.792,k*Math.PI/6,(k+.575)*Math.PI/6,.066,4)
      hoop(ctx,ff,south)
    }else{
      const ff=f.sub(0,s*d*.5,s<0?Math.PI:0)
      goal(ctx,ff,true)
      for(let k of [-1,1]){
        const ax=k>0?1.5:-1.5,lo=k>0?-Math.PI/2:Math.PI
        trace(ff,ax,0,6,lo,lo+Math.PI/2,.069,32)
        // Clip the outer arc at the touch lines.
        const span=Math.asin((w/2-1.5)/9)
        for(let j=0;j<16;j++){
          const a=-Math.PI/2+k*(j/16)*span
          trace(ff,ax,0,9,a,a+k*.035,.072,3)
        }
      }
      line(0,s*(d/2-6),3,.077)
      line(0,s*(d/2-7),1,.073)
      line(0,s*(d/2-4),.24,.079)
      for(let j=-3;j<=3;j++)line(j*.446,s*(d/2-9),.229,.074)
    }
  }
  if(tennis)tennisNet(ctx,f,y0)
  else if(!hand){
    const ring=arc(0,0,1.795,48).map(([x,z])=>{const q=f(x,z);return [q[0],.027,q[1]]})
    for(let i=1;i<ring.length;i++)b.tri([f.x,.027,f.z],ring[i],ring[i-1],south?0xc6454f:0xc65446,matCourt)
    trace(f,0,0,1.8,0,TAU,.081,48)
  }
}

function fence(ctx,f,w,d){
  const {b,site}=ctx
  // A continuous rubber apron between courts keeps grass and wildflowers
  // out of the run-off and eliminates the step between adjacent games.
  site.reserve(f.x,f.z,w,d,f.a)
  site.platform(f.x,f.z,w,d,f.a,.004)
  b.floor(f.x,.004,f.z,w,d,0x629783,f.a,M.track)
  for(let i=0;i<4;i++){
    const length=i%2?d:w,t=f.sub(0,0,i*Math.PI/2).sub(0,i%2?w/2:d/2)
    const count=2*Math.floor(length/6.6)+1
    const open=j=>j===Math.floor(count/2)||j%11===4
    for(let j=0;j<count;j++){
      const u=((j+.5)/count-.5)*length,q=length/count
      const p=t(u-q/2,0)
      b.post(...p,-.16,3.832,.069,postGreen,8,.069,M.metal)
      b.post(...p,-.146,.231,.114,0x6e7c74,8,.114,M.granite)
      b.post(...p,3.797,3.868,.084,0x418577,8,.061,M.metal)
      if(open(j)){
        for(let sign of [-1,1]){
          const v=u+sign*(q/2-.026)
          b.cub(t,v,1.927,0,.101,3.866,.177,0x478d82,M.metal)
          for(let y of [.428,1.376,2.641])b.cub(t,v,y,0,.128,.147,.181,0xe3cb85,M.metal)
        }
        continue
      }
      b.cub(t,u,3.75,0,q,.097,.071,postGreen,M.metal)
      b.cub(t,u,1.89,0,q,.057,.063,postGreen,M.metal)
      b.cub(t,u,.041,0,q,.254,.186,postGreen,M.metal)
      b.face(t,u,1.92,0,q,3.59,postGreen,M.wire,q*10,32)
      site.block(...t(u,0),q,.081,t.a,'rail',3.8)
    }
  }
}

export function sports(ctx) {
  const {site,b}=ctx
  stadium(ctx,track,false)
  stadium(ctx,athletics,true)
  const north=courtBlock
  for(let j=-3;j<=3;j++)court(ctx,north.sub(j*16.1,-34.54),'tennis')
  for(let j=-3;j<=3;j++)for(let k of [0,1])court(ctx,north.sub(j*17.68,1.44+32.82*k))
  fence(ctx,north,124.9,103.1)
  courtApproach(ctx)
  southBallGames(ctx,court)
  matchLights(ctx)
  courtBenches(ctx)
  trackTraining(ctx)
  trackTerrace(ctx)
  trackExit(ctx)
  const hand=frame(...pt(1565,1400),rot+Math.PI/2)
  for(let s of [-1,1])court(ctx,hand.sub(0,s*23.77),'handball')
  hall(ctx,frame(...pt(1305,704),rot+Math.PI/2),74,15,2,'admin',{door:0,title:'运动服务中心'})
  ctx.signposts.push([...pt(1491,1778.7),-1.58,'南区运动场','court1','dorm20'])
  ctx.signposts.push([...athletics(-93.887,35.093),-1.27,'北区运动场','gym','north'])
  gyms(ctx)
  practiceGear(ctx,athletics)
  practiceLawn(ctx)
}

