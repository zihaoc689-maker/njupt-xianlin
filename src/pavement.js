import {E,eastCrossing} from './east-plan.js'
import {M} from './mesh.js'
import {pt,frame,DEG,S,Grid,offset,along,dist,lerp,clamp,smooth,segmentDistance,rng} from './math.js'
import {athletics,courtPortals,tilt,courtCrossings} from './blocks.js'

// Sampled on the street centrelines. At bends, match the local road tangent
// and width so paint never overhangs a pavement or points across the kerb.
const crossings=[
  [1180,2958,20],[1180,2863,20],[1180,2709,20],[1180,2558,20],[1180,2419,20],
  [1180,2284,20],[1180,2208,20],[1120,2994,11,90],[1134,3009,8.5],[1225,3009,8.5],
  [1146,2189,10,90],[1375,2211,10],[1377,2169,10],[1345,2189,10,90],[1416,2189,10,90],
  [1477.09,2867.88,12.4,120],[1503,2811.28,10.4,21.46],[1455.69,2689.98,10.4,21],
  [1396.24,2511.18,10.4,13.84],[1377.94,2403.47,10.4,4.99],[1374,2295.14,10.4],[1374.55,2094.84,10.4,-2.45],
  [1468,1574,10,5],[1370,1289,10,29],[1262,1093,10,29],
  [1201,1061,10,119],[992,1176,10,119],[850,1203,11,29],[662,865,11,29],[835,2816,10],[796,2089,11,90],
  [1180+eastCrossing[0]/S,3000+eastCrossing[1]/S,11,119],[1396,1995,10,-13],[1469,1782,10,-9],
  ...[E(-61.636,0),courtCrossings[1]].map(([x,z],i)=>[1180+x/S,3000+z/S,i?7.3:11,i?90:119]),
  ...courtPortals.map(p=>{
    const [x,z]=athletics(136.31,athletics.local(...p)[1])
    return [1180+x/S,3000+z/S,8,tilt/DEG]
  })
]
const apron=-.023
export function layPavements(site){
  site.crossings=[]
  site.ramps=new Grid()
  for(const [u,v,w,heading=0] of crossings){
    const [x,z]=pt(u,v)
    let best=100,chosen
    for(const seg of site.roads.at(x,z)){
      const r=seg.road
      if(!r.walk||r.type==='path'||r.type==='round')continue
      const t=clamp(((x-seg.x)*seg.dx+(z-seg.z)*seg.dz)*seg.inv)
      const a=Math.atan2(seg.dx,seg.dz)
      const cost=segmentDistance(x,z,seg)+18*Math.abs(Math.sin(a-heading*DEG))+.5*Math.abs(r.width-w)
      if(cost>=best)continue
      best=cost
      chosen={f:frame(seg.x+t*seg.dx,seg.z+t*seg.dz,a),r}
    }
    if(chosen){
      site.crossings.push(chosen)
      const {f,r}=chosen
      ;(r.crossings??=[]).push(f)
    }
  }
  for(const {r,f} of site.westRide.crossings){
    site.crossings.push({r,f})
    ;(r.crossings??=[]).push(f)
  }
  for(const r of site.streets){
    r.fittings=ironwork(site,r)
    if(!r.walk||r.type==='path')continue
    const inner=r.width*.5,outer=inner+r.walk
    // Keep the tapered approaches clear of other roads, pedestrian desire
    // lines, zebra stripes and roundabouts, including the far pavement edge.
    function level(x,z){
      let gap=r.apron?.(x,z)??6
      for(const seg of site.roads.at(x,z)){
        if(seg.road===r||r.type==='axis'&&seg.road.promenade)continue
        gap=Math.min(gap,seg.road.endX===undefined?segmentDistance(x,z,seg)-seg.radius:site.fromEdge(x,z,seg))
      }
      for(const f of r.crossings||[]){
        const [u,v]=f.local(x,z)
        if(Math.abs(u)<outer+3)gap=Math.min(gap,Math.abs(v)-2.18)
      }
      for(const {f,w,d} of r.forecourts||[]){
        const [u,v]=f.local(x,z)
        if(Math.abs(v+d/2)<r.walk+1)gap=Math.min(gap,Math.abs(Math.abs(u)-w*.5+2.41)-1.424)
      }
      return smooth((gap-.96)/2.14)
    }
    r.walks=[]
    for(const side of [-1,1]){
      const rim=offset(r.path,side*inner),outside=offset(r.path,side*outer)
      const strip=[]
      let length=0,prev=null
      for(let i=1;i<r.path.length;i++){
        const d=dist(rim[i-1],rim[i]),steps=Math.max(1,Math.ceil(d/1.53))
        for(let j=i===1?0:1;j<=steps;j++){
          const point=line=>[lerp(line[i-1][0],line[i][0],j/steps),lerp(line[i-1][1],line[i][1],j/steps)]
          const rimPoint=point(rim),b=point(outside)
          const shift=r.recess?.(...rimPoint,side)||0
          const a=shift?rimPoint.map((x,k)=>lerp(x,b[k],shift/r.walk)):rimPoint
          const t=Math.min(level(...a),level(...b),level((a[0]+b[0])*.5,(a[1]+b[1])*.5))
          const q={a,b,level:t,h:lerp(apron,.088+(r.coping?.(...a)||0),t),l:length+d*j/steps,shift}
          if(r.rise)q.rise=r.rise(...a)
          if(r.recess)q.rim=rimPoint
          if(prev&&(prev.shift||shift)){
            const road=k=>({a:k.rim,b:k.a,h:.006})
            const x=(prev.a[0]+q.a[0])*.5,z=(prev.a[1]+q.a[1])*.5
            // Always start interpolation at the non-zero end of a taper.
            const lane=prev.shift?{prev:road(prev),q:road(q)}:{prev:road(q),q:road(prev)}
            site.ramps.add(x,z,3.2,3.2,lane)
          }
          if(prev&&(t||prev.level)){
            const quad=[prev.a,q.a,q.b,prev.b]
            const x=quad.map(p=>p[0]),z=quad.map(p=>p[1])
            const left=Math.min(...x),right=Math.max(...x),top=Math.min(...z),bottom=Math.max(...z)
            const lane={prev,q,verge:r.verge?.(...prev.b) ? .206/r.walk : 0}
            site.ramps.add((right+left)/2,(top+bottom)/2,(right-left)/2+.12,(bottom-top)/2+.12,lane)
          }
          strip.push(q);prev=q
        }
        length+=d
      }
      r.walks.push({side,strip})
    }
  }
}
export function walkHeight(ramps,x,z){
  let h=apron
  for(const {prev,q,verge} of ramps.at(x,z)){
    const ux=q.a[0]-prev.a[0],uz=q.a[1]-prev.a[1]
    const vx=prev.b[0]-prev.a[0],vz=prev.b[1]-prev.a[1]
    const dx=x-prev.a[0],dz=z-prev.a[1],det=ux*vz-vx*uz
    if(Math.abs(det)<.000001)continue
    const t=(dx*vz-dz*vx)/det
    let k=(ux*dz-uz*dx)/det
    if(prev.shift||q.shift||prev.h===.006){
      const w=lerp(Math.hypot(vx,vz),dist(q.a,q.b),clamp(t))
      k*=Math.hypot(vx,vz)/Math.max(.0001,w)
    }
    if(t>=-.08&&t<=1.08&&k>=-.006&&k<=1.006){
      let top=lerp(prev.h,q.h,clamp(t))
      if(verge)top-=.098*clamp((k-verge)/(1-verge))*lerp(prev.level,q.level,clamp(t))
      h=Math.max(h,top)
    }
  }
  return h
}
export function markCrossings(b,site){
  for(const {f,r} of site.crossings){
    const {southRide:R}=site
    const lift=r.rise?.(...f())??0
    const canteen=r===R.main&&Math.abs(R.east.project(f.x,f.z)-111.33)<1
    const faded=r===site.eastGate.main&&E.local(...f())[0]<-21
    const w=r.width-.22,n=Math.round(w/.94),spacing=w/n
    // Continue the zebra from the street into the dropped curb of the
    // entrance forecourt. Stop at the outer edge of the school crest.
    for(let i=0;i<n+(canteen?5:0);i++){
      const [x,z]=f((i+.5-n/2)*spacing,0)
      if(r.type==='axis')b.floor(x,.021,z,spacing*.55,4.15,0x87888a,f.a,M.granite)
      else b.floor(x,.021+lift,z,spacing*(canteen?.475:.55),canteen?3.636:4.15,0xfbf8e8,f.a,canteen||faded?M.wornPaint:M.stripe)
    }
    if(r.type==='axis')continue
    for(const sign of [-1,1]){
      if(r===site.westRide.wend.road){
        const t=site.westRide.wend.project(...f())
        if(Math.abs(t-109)<9&&sign*(t-109)>0)continue
      }
      const [x,z]=f(sign*w/4,sign*3.12)
      b.floor(x,.022+lift,z,w/2-.31,.295,0xf4f0da,f.a,M.stripe)
    }
  }
}

function between(q,offset,w,lift=0,h=q.h){
  const ratio=offset/(w-(q.shift||0))
  const x=lerp(q.a[0],q.b[0],ratio),z=lerp(q.a[1],q.b[1],ratio)
  return [x,h+lift+(q.rise||0),z]
}
// The broad avenue has a two-row colonnade at the south entrance.
// Ease the guidance strip inwards past the footings, then back into line.
export function tactileOffset(r,node){
  if(r.walk<2.25||r.type==='round'||r.type==='bridge'||r.type==='path')return null
  if(r.type==='axis')return 1.79-.641*smooth((14.65-Math.abs(node.a[1]+52.5))/6.81)
  if(node.shift)return (r.walk-node.shift)*.5-.177
  return r.walk*.48-.15+(r.outerWalk?.(node.a[1])||0)
}
export function walkingLine(r,strip){
  return strip.map(q=>{
    const band=tactileOffset(r,q)
    const k=r.type==='bridge'?.69:band===null?Math.min(.432,.635/r.walk):(band+.177)/(r.walk-q.shift)
    return q.a.map((v,j)=>v+(q.b[j]-v)*k)
  })
}

export function pave(b,r,id){
  const w=r.walk
  const main=r.type==='axis',ramp=r.type==='round'
  const roadH=(ramp?.006:0)+id*.000003
  // A thin strip of concrete to either side of the asphalt, a lowered gutter
  // with iron drains, then a bevelled stone kerb and brick footway.
  for(const {strip,side} of r.walks){
    const bias=id*.000003
    for(let i=1;i<strip.length;i++){
      const p=strip[i-1],q=strip[i],m=Math.min(p.level,q.level)
      const local=r.survey?.(...p.a)
      if(p.shift||q.shift){
        const point=k=>between(k,0,w,0,roadH),inner=k=>between(k,-k.shift-.011,w,0,roadH)
        b.quad(inner(p),point(p),point(q),inner(q),0xa2a1a1,M.asphalt,[.005,p.l,.125,p.l,.125,q.l,.005,q.l])
      }
      if(p.level+q.level===0)continue
      const band=(a,d,ya,yd,tint,mode,base=null,u=d-a)=>{
        const left=k=>between(k,a,w,ya,base??k.h+bias)
        const right=k=>between(k,d===w?w-k.shift:d,w,yd,base??k.h+bias)
        b.quad(left(p),right(p),right(q),left(q),tint,mode,[0,p.l,u,p.l,u,q.l,0,q.l])
      }
      const span=r.type==='bridge'
      const basket=local&&(r.name==='鼎山南路'||r.bonded||r.brick?.(...p.a))
      const verge=r.verge?.(...p.b)
      if(verge){
        const rim=k=>between(k,.206,w,0,k.h+bias)
        const end=k=>between(k,w,w,-.098*k.level,k.h+bias)
        b.quad(rim(p),end(p),end(q),rim(q),0x817855,M.grass,[0,p.l,w,p.l,w,q.l,0,q.l])
      }
      else{
        const paving=r.walkFinish?.(...p.a)
        band(.206,w,0,0,paving??(span?0xb7b5b1:basket?0xb3a491:local?0xb2a99b:0xd2cabb),basket?M.herringbone:M.paving)
      }
      band(.026,.206,.012,0,span?0x797b7c:0xc6c3b5,M.curb)
      band(0,.026,-.014,.012,span?0xb8b6ac:0xdcd9cd,M.curb)
      const drop=(x,c,depth)=>{
        const top=k=>between(k,x===w?w-k.shift:x,w,verge&&x===w?-.098*k.level:depth,k.h+bias)
        const low=k=>between(k,x===w?w-k.shift:x,w,0,-.142)
        b.quad(top(p),low(p),low(q),top(q),c,M.curb,[0,p.l,.17,p.l,.17,q.l,0,q.l])
      }
      drop(0,span?0x666865:0x908c85,-.014)
      drop(w,0x9b968b,0)
      if(m>.08){
        if(!verge)band(-.31,.001,.006,.006,0x8e8c84,M.gutter,roadH)
        if(!main&&!local&&r.width>8)band(-.493,-.382,.014,.014,0xf3f0e1,M.stripe,roadH)
        const start=tactileOffset(r,p)
        if(start!==null&&!basket){
          const end=tactileOffset(r,q),width=m<.99?1.35:.354
          const v=(t,d)=>between(t,d,w,.006,t.h+bias)
          b.quad(v(p,start),v(p,start+.354),v(q,end+.354),v(q,end),main?0xe6b55e:0xd5b47a,M.step,[0,p.l,width,p.l,width,q.l,0,q.l])
        }
      }
    }
  }
}

// Narrow service lanes have flush concrete edges, with a shallow channel
// facing the asphalt. Break the kerb at side streets and courtyard entries.
export function serviceEdge(b,site,r,y){
  const edge=r.width/2
  for(const s of [-1,1]){
    const rim=offset(r.path,edge*s),inner=offset(r.path,(edge-.41)*s)
    let station=0
    for(let i=1;i<rim.length;i++){
      const len=dist(rim[i-1],rim[i]),count=Math.ceil(len/.86)
      const node=t=>{
        const at=points=>points[i-1].map((k,j)=>lerp(k,points[i][j],t/count))
        return {a:at(rim),b:at(inner),h:y,l:station+len*t/count}
      }
      let start=null
      for(let j=0;j<=count;j++){
        const mid=node(j+.5).a
        const gap=j===count||site.roadAt(...mid,.42,r)||r.forecourts?.some(({f,w,d})=>{
          const [u,v]=f.local(...mid)
          return Math.abs(u)<w*.5+.17&&Math.abs(v)<=d*.5+.19
        })
        if(!gap){start??=node(j);continue}
        if(!start)continue
        const end=node(j)
        const edgeBand=(a,d,h,H,color,k)=>{
          const u=d-a,p=q=>between(q,a,.41,h),v=q=>between(q,d,.41,H)
          b.quad(p(start),v(start),v(end),p(end),color,k,[0,start.l,u,start.l,u,end.l,0,end.l])
        }
        edgeBand(0,.139,.027,.027,0xbbb8ab,M.curb)
        edgeBand(.139,.164,.027,.009,0xd7d5c4,M.curb)
        edgeBand(.164,.409,.008,.004,0x88887f,M.gutter)
        if(r.gym)edgeBand(.435,.528,.009,.009,0xe5b451,M.stripe)
        edgeBand(0,0,-.127,.027,0x89847c,M.curb)
        start=null
      }
      station+=len
    }
  }
}

function nearCross(r,x,z,sep){
  return r.crossings?.some(f=>Math.hypot(x-f.x,z-f.z)<r.width*.5+sep)
}
function ironwork(site,r){
  const {path,width:w,walk,type}=r,out=[]
  if(type==='path'||type==='round'||type==='trail')return out
  for(const side of [-1,1]){
    along(offset(path,side*(w*.5-(walk?.198:.301))),walk?23.25:41.4,(x,z,a,i)=>{
      if(site.roadAt(x,z,1.8,r)||nearCross(r,x,z,2.3))return
      const shift=r.recess?.(x,z,side)||0
      const g=frame(x,z,a).sub(0,side*shift)
      out.push({x:g.x,z:g.z,a,w:walk?.736:.65,d:walk?.372:.247,drain:true})
    },side<0?6.81:16.15)
  }
  along(offset(path,w*.28),52.6,(x,z,a,i)=>{
    if(site.roadAt(x,z,2,r)||nearCross(r,x,z,3.7))return
    out.push({x,z,a:a+.14,w:.84,d:.84,drain:false})
  },w>10?15.04:28.91)
  return out
}
export function utilities(b,site,r){
  const {path,width:w,type}=r
  for(const {x,z,a,w,d,drain} of r.fittings){
    b.floor(x,(drain?.016:.008)+(r.rise?.(x,z)||0),z,w,d,drain?0x5f6464:0x595b5b,a,drain?M.drain:M.hatch,[0,0,1,0,1,1,0,1])
  }
  if(type==='bridge'||w<8.8)return
  const glyph=b.atlas.draw('lane:cycle',128,256,(c,w,h)=>{
    c.strokeStyle='#f6f4e8';c.lineWidth=6;c.lineCap='round';c.lineJoin='round'
    const line=(...p)=>{
      c.beginPath();for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.stroke()
    }
    line(64,83,64,14);line(34,46,64,14,94,46)
    c.save();c.translate(0,7);c.scale(1,1.17)
    for(let x of [32,96]){
      c.beginPath();c.arc(x,169,24,0,Math.PI*2);c.stroke()
    }
    line(32,169,47,134,62,169,32,169)
    line(47,134,84,134,62,169,47,134)
    line(96,169,79,116,92,116);line(47,134,42,121);line(34,121,50,121)
    c.restore()
  })
  for(const side of [-1,1]){
    along(path,98,(x,z,a,i)=>{
      if(site.roadAt(x,z,5,r)||nearCross(r,x,z,5)||r.survey?.(x,z))return
      const f=frame(x,z,a)
      const [u,v]=f(0,side*(w*.5-(w>14?2.44:1.54)))
      if(site.roadAt(u,v,2,r))return
      b.floor(u,.017,v,.92,2.2,0xeae8db,a-side*Math.PI*.5,M.sign,glyph)
    },side<0?42:34)
  }
}
