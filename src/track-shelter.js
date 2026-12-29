import {M} from './mesh.js'
import {TAU,rng} from './math.js'
import {point} from './route-facade.js'
import {place} from './details.js'
import {track as f,coverRuns,brick} from './track-plan.js'
import {trackRefreshments} from './track-vending.js'

const zinc=0xbfc3c1,polish=0xd4d7cf,oxide=0x664539,dark=0x353739
const centre=50.886,span=1.868
const arcY=x=>2.806-.581*(x/span)**2

function rib(b,g,main){
  const rod=(x,y,u,v,r=.024,c=zinc,z=0)=>b.rod([x,y,z],[u,v,z],r,c,7,r,M.metal,false)
  for(let j=-8;j<8;j++){
    const x=span*j/8,u=x+span/8
    rod(x,arcY(x),u,arcY(u),main?.034:.022)
  }
  if(!main)return
  for(let s of [-1,1]){
    const x=s*.112
    b.post(x,0,0,2.792,.056,polish,12,.056,M.metal)
    b.post(x,0,0,.115,.064,0x82847c,10,.062,M.metal)
    b.cub(g,x,.037,0,.194,.067,.218,0x959b92,M.metal)
    for(let v of [-1,1])b.post(x,.079*v,.069,.093,.018,zinc,6)
    rod(0,2.256,span*s,2.256,.031,polish)
    rod(x,2.262,1.248*s,arcY(1.248),.023)
    rod(x,2.753,.865*s,2.257,.025)
    rod(.9*s,2.262,.9*s,arcY(.9),.023)
    rod(x,2.233,x,2.788,.019,0x777f7b,.036)
  }
  for(let y of [.685,1.413,2.158])rod(-.11,y,.11,y,.027)
  b.cub(g,0,1.923,0,.158,.167,.041,0x848d86,M.metal)
}

// Flat slats folded around an angle-iron frame. The front footrest, the
// seat and the top ledge are separate and open below, as seen from lane 8.
function tiers(b,g){
  const frame=0x79736c
  for(let i=0;i<3;i++){
    const y=.12+i*.337,z=.368-i*.37
    for(let s of [-1,1]){
      const x=.903*s
      b.cub(g,x,y*.5,z-.162,.033,y,.036,frame,M.metal)
      b.cub(g,x,y-.038,z,.034,.037,.386,frame,M.metal)
      b.cub(g,x,.024,z,.042,.042,.391,frame,M.metal)
      b.cub(g,x,y-.076,z-.16,.046,.081,.042,oxide,M.metal)
    }
    b.cub(g,0,y-.038,z+.168,1.833,.033,.027,frame,M.metal)
    b.cub(g,0,y-.058,z-.162,1.759,.115,.013,i?0x9c9587:0x92908a,M.metal)
    b.cub(g,0,y-.014,z,1.878,.029,.354,i===2?0xb6a68e:0xb2b0a6,M.metal)
    for(let j=-3;j<=3;j++)b.cub(g,0,y+.002,z+j*.049,1.856,.004,.006,0x87867e,M.metal)
    if(i<2)b.cub(g,0,y+.141,z-.187,1.801,.28,.024,0xaaa497,M.metal)
  }
  for(let x of [-.907,0,.907]){
    b.cub(g,x,.428,-.19,.023,.691,.033,frame,M.metal)
    b.cub(g,x,.264,.176,.023,.392,.033,frame,M.metal)
  }
  const r=rng(409)
  for(let i=0;i<23;i++){
    const y=[.064,.398,.734][i%3],z=.209-.37*(i%3)
    b.cub(g,r(-.75,.75),y+r(-.026,.023),z-.019,r(.045,.268),r(.011,.036),.009,i%2?0x8c6652:oxide,M.metal)
  }
}

function slats(b,g){
  const wood=[0x92623f,0xb08458,0xb68a5b,0x8c6140,0x9c7047]
  for(let i=0;i<5;i++){
    b.cub(g,0,.443,.178-i*.092,1.795,.041,.083,wood[(i+1)%5],M.wood)
    b.cub(g,0,.543+i*.095,-.213-i*.012,1.795,.086,.042,wood[i],M.wood)
  }
  b.cub(g,0,.366,0,1.681,.061,.075,dark,M.metal)
  for(let s of [-1,1]){
    const x=s*.812
    const p=(y,z)=>[x,y,z]
    const loop=a=>p(.317+.288*Math.sin(a),.021+(.313+.063*Math.sin(a))*Math.cos(a))
    for(let i=0;i<22;i++)b.rod(loop(i*TAU/22),loop((i+1)*TAU/22),.024,dark,7,.024,M.metal,false)
    b.rod(p(.273,-.252),p(.982,-.302),.028,dark,8,.024,M.metal)
    b.cub(g,x,.397,0,.056,.05,.544,dark,M.metal)
    b.cub(g,x,.021,0,.089,.039,.257,dark,M.metal)
    for(let i=0;i<5;i++)b.rod(p(.543+i*.095,-.192-i*.012),p(.543+i*.095,-.183-i*.012),.009,zinc,6)
  }
}

function wheeledBin(b,g,opened){
  const body=0x235a9c,edge=0x326bb3,under=0x193855
  const ring=(i,y,t)=>[(i<2?1:-1)*t,y,((i+1)%4<2?-1:1)*t*1.046]
  for(let i=0;i<4;i++){
    const j=(i+1)%4
    b.quad(ring(i,.081,.236),ring(j,.081,.236),ring(j,1.014,.314),ring(i,1.014,.314),body,M.panel)
    b.quad(ring(i,.296,.216),ring(i,1.014,.293),ring(j,1.014,.293),ring(j,.296,.216),under,M.panel)
    b.quad(ring(i,1.014,.293),ring(i,1.014,.314),ring(j,1.014,.314),ring(j,1.014,.293),edge,M.panel)
    b.cub(g.sub(0,0,i*TAU/4),0,.989,.315,.652,.063,.047,edge,M.panel)
  }
  b.cub(g,0,.294,0,.476,.021,.481,0x112433)
  for(let s of [-1,1]){
    b.rod([.208*s,.111,-.224],[s*.293,.111,-.224],.111,dark,12,.111,M.matte)
    b.rod([.293*s,.111,-.224],[s*.306,.111,-.224],.055,0x4c5761,10)
    b.rod([.21*s,.151,.251],[s*.271,.962,.324],.013,edge,6)
    b.cub(g,.205*s,.989,-.351,.093,.098,.098,body,M.panel)
  }
  b.rod([-.315,1.023,-.35],[.315,1.023,-.35],.029,under,8)
  const a=opened?2.019:.034,cs=Math.cos(a),sn=Math.sin(a)
  const p=(u,v,h=0)=>[u,1.026+v*sn+h*cs,-.349+v*cs-h*sn]
  const slab=(w,v,d,h,t,c)=>{
    const P=(i,y)=>p((i<2?1:-1)*w/2,v+((i+1)%4<2?-1:1)*d/2,y)
    for(let i=0;i<4;i++){
      const j=(i+1)%4
      b.quad(P(i,h),P(j,h),P(j,h+t),P(i,h+t),c,M.panel)
    }
    for(let y of [h,h+t])b.quad(P(0,y),P(1,y),P(2,y),P(3,y),c,M.panel)
  }
  slab(.665,.34,.712,0,.039,body)
  slab(.546,.333,.532,.036,.052,edge)
  slab(.411,.339,.411,-.013,.017,under)
  slab(.239,.663,.122,.034,.045,edge)
  const emblem=b.atlas.draw('basket-bin',81,99,(c,w,h)=>{
    c.lineWidth=3;c.strokeStyle='#b8cbd9';c.fillStyle='#c3d1db'
    c.strokeRect(18,22,45,51);c.fillRect(15,15,51,5);c.fillRect(33,10,14,6)
    c.font='bold 14px Microsoft YaHei';c.textAlign='center';c.fillText('其他垃圾',40,91)
    c.fillRect(30,44,21,3);c.fillRect(39,36,3,20)
  })
  b.quad([-.114,.39,.272],[.114,.39,.272],[.114,.661,.297],[-.114,.661,.297],0xbacbd3,M.sign,emblem)
}

export function courtBin(ctx,g,y,opened=false){
  place(ctx,opened?'track:open-bin':'track:bin',g,y,(b,t)=>wheeledBin(b,t,opened),98)
  ctx.site.block(...g(),.678,.704,g.a,'prop',y+(opened?1.677:1.144))
}
export function courtSeat(ctx,g,y,wood=false,props={}){
  place(ctx,wood?'track:slats':'track:tiers',g,y,wood?slats:tiers,139)
  ctx.site.block(...g(),1.851,wood?.57:1.128,g.a,'prop',y+(wood?.978:.812))
  const [x,z]=g(0,wood?.031:.008)
  const seat={x,z,y:y+(wood?.01:.02),a:g.a,...props}
  ctx.seats.push(seat)
  return seat
}

function shelter(ctx,start,count,length,south){
  const {site,b,clear}=ctx
  const end=start+length*count,y=brick
  const p=(x,z)=>point(f,centre+x,y+arcY(x)+.03,z)
  for(let i=0;i<=count;i++){
    const z=start+length*i,g=f.sub(centre,z)
    place(ctx,'track:truss',g,y,(b,q)=>rib(b,q,true),181)
    site.block(...g(),.372,.141,0,'column',y+2.78)
    if(i===count)continue
    for(let j=1;j<=3;j++)place(ctx,'track:rib',f.sub(centre,z+j*length/4),y,(b,q)=>rib(b,q,false),114)
    for(let k=-8;k<8;k++){
      const a=span*k/8,d=a+span/8
      clear.quad(p(a,z),p(a,z+length),p(d,z+length),p(d,z),i%3?0x0eacb1:0x16a9bb,M.canopyGlass)
    }
    const v=z+length*.5
    if(south&&i===0)continue
    const mixed=south?(i===1||i===4||i>=6):(i===1||i===7||i===9)
    const pair=!mixed&&i%3!==2
    for(let side of pair?[-1,1]:[0]){
      const seatZ=pair?v+side*1.059:south&&i===1?v+.784:v-(i%2?.866:.693)
      const facing=mixed&&i%2&&!south?-Math.PI/2:Math.PI/2
      const seat=f.sub(centre+(mixed?-.053:.061),seatZ,facing)
      courtSeat(ctx,seat,y,mixed,{trackside:true})
    }
    if(!pair){
      const g=f.sub(centre+.024,v+(south&&i===1?-1.282:1.278),south&&i===1||i%3===0?-Math.PI/2:Math.PI/2)
      courtBin(ctx,g,y,i%2===0||!south&&i===1)
    }
  }
  // Two unobstructed longitudinal aisles, flanking the central posts.
  for(let x of [-span,0,span])b.cub(f,centre+x,y+arcY(x)-.037,(start+end)/2,.064,.076,end-start+.106,zinc,M.metal)
  const roof=site.block(...f(centre,(start+end)/2),span*2,end-start,0,'canopy',y+2.925,y+2.173)
  site.southCourtWalk.roofs.push(roof)
}

export function trackShelters(ctx){
  ctx.site.southCourtWalk.roofs=[]
  for(const [i,run] of coverRuns.entries())shelter(ctx,...run,i===1)
  trackRefreshments(ctx,f.sub(centre,coverRuns[1][0]+2.399,Math.PI/2),brick)
}
