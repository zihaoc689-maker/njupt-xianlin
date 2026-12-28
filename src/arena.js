import {trackElevation} from './arena-track.js'
import {sportsWall} from './sports-wall.js'
import {hallAnnex} from './hall-annex.js'
import {M} from './mesh.js'
import {galleryCourt,galleryWalls,hallAprons,northEdge,traverseGates} from './arena-court.js'
import {arc,middle,dist} from './math.js'
import {arena,oldHall,fieldGate} from './blocks.js'
import {bed} from './south.js'
import {solid,iron,trim,ink} from './architecture.js'
import {glazing,visor} from './public-facade.js'
import {castLetter} from './lettering.js'
import {acUnit} from './facade.js'
import {place} from './details.js'
import {bollard} from './street-models.js'

const stone=0xeae9e6,cream=0xe7e6e2,reveal=0xd8d9d7,dark=0x233444,glass=0x506073,silver=0xb3bfc1
const point=(g,x,y,z)=>{const [u,v]=g(x,z);return [u,y,v]}

// The side facing Dingshan North Road has door 2 and a wide staircase.
function roadElevation(ctx){
  const {b,site}=ctx,m=-1
  const face=arena.sub(0,23.75)
  const g=(x,v)=>face.sub(m*x,v)
  const p=(x,y,v)=>point(face,x*m,y,v)
  const limestone=M.frostStone
  function strip(x0,x1,lo,hi,depth=1.88,from=-.093,c=stone,mode=limestone){
    b.cub(face,m*(x0+x1)/2,(lo+hi)/2,(depth+from)/2,x1-x0,hi-lo,depth-from,c,mode)
  }
  // Extrude oblique quads. Window returns are real sloping planes, with the
  // opening tucked towards one side, so the light changes across each bay.
  function slant(l,r,L,R,y,Y,v,back,c=stone,mode=limestone){
    const front=[p(l,y,v),p(r,y,v),p(R,Y,v),p(L,Y,v)]
    const rear=[p(l,y,back),p(r,y,back),p(R,Y,back),p(L,Y,back)]
    b.quad(...front,c,mode)
    for(let i=0;i<4;i++){
      let j=(i+1)%4
      b.quad(front[i],rear[i],rear[j],front[j],c,mode)
    }
  }
  function coffers(l,r,y,Y,n){
    for(let i=0;i<n;i++){
      const w=(r-l)/n,u=l+(i+.5)*w,a=u-w*.5,d=u+w*.5,edge=.291
      const low=y+.95,high=low+(n===7?3.06:2.29),center=u-w*.153
      const x=center-.693,q=center+.693
      const out=[p(a+edge,y,1.88),p(d-edge,y,1.88),p(d-edge,Y,1.88),p(a+edge,Y,1.88)]
      const inside=[p(x,low,.185),p(q,low,.185),p(q,high,.185),p(x,high,.185)]
      strip(a,a+edge,y,Y);strip(d-edge,d,y,Y)
      for(let k=0;k<4;k++){
        const j=(k+1)%4
        b.quad(out[k],out[j],inside[j],inside[k],k===3?stone:reveal,limestone)
      }
      const win=g(center,.034)
      b.cub(win,0,(low+high)*.5,.052,1.424,high-low+.05,.147,dark,M.metal)
      b.face(win,0,(low+high)*.5,.102,1.25,high-low-.104,0x203446,M.glass,1,2)
      b.cub(win,0,(low+high)*.5,.12,1.3,.061,.083,iron,M.metal)
      b.cub(win,0,low,.162,1.415,.074,.219,silver,M.metal)
    }
  }
  // Lower punched openings and ribbon window on the training wing.
  strip(-56,-28,-.146,1.82)
  coffers(-55.36,-29.42,1.82,7.28,4)
  strip(-56,-55.36,1.82,7.28)
  strip(-29.42,-28,1.82,7.28)
  strip(-56,-28,7.28,8.98)
  glazing(ctx,g(-42,.372),27.98,8.974,3.862,22,3,0,glass,iron)
  strip(-56,-28,8.92,9.09,1.317,.06,silver,M.metal)
  // Above the main hall's continuous ribbon the stone panels overhang the
  // lower glazing. Keep a glazed door bay in the plinth.
  strip(1,56,-.151,.919,.64)
  glazing(ctx,g(28.5,.162),54.91,.915,3.33,40,3,0,glass,iron)
  const door=g(7.91,.772)
  glazing(ctx,door,6.38,-.044,3.283,6,2,3,glass,iron)
  b.cub(door,0,3.258,.491,6.9,.194,1.41,silver,M.metal)
  b.cub(door,0,3.102,.784,5.686,.052,.076,0xffe5b1,M.light)
  for(let x of [-3.31,3.31])b.cub(door,x,1.536,0,.237,3.17,.721,stone,limestone)
  strip(1,56,3.348,4.14,1.91)
  strip(1,56,4.14,4.71,.57,-.1,dark,M.glass)
  strip(1,56,4.71,6.415,2.05)
  glazing(ctx,g(28.362,.424),55.25,6.42,3.534,40,3,0,glass,iron)
  strip(1,56,6.358,6.526,1.496,.195,silver,M.metal)
  strip(1,56,9.95,10.89)
  strip(1,4,10.89,17.656)
  coffers(4,51.46,10.89,17.656,7)
  strip(51.46,56,10.89,17.656)
  strip(1,56,17.656,21.46)
  // Continuous diagonal curtain wall, including recessed dark joints and two
  // straight mullions running all the way down to the return of the plinth.
  const x=y=>-3.32-.245*y
  const Y=21.46
  strip(-56,x(12.83)-3.94,12.83,15.97)
  strip(-56,x(12.83)-3.94,15.97,16.78,.587,-.102,dark,M.glass)
  strip(-56,x(12.83)-3.94,16.78,Y)
  {
    const left=x(12.83)-3.94
    slant(left,x(12.83)-2.42,left,x(15.97)-2.42,12.83,15.97,1.89,0)
    slant(left,x(16.78)-1.27,left,x(Y)-1.27,16.78,Y,1.89,0)
    slant(x(0)-4.63,x(0)-2.42,x(12.83)-4.63,x(12.83)-2.42,-.046,12.83,1.89,-3.344)
    slant(x(0)-2.42,x(0)-1.754,x(16.78)-2.42,x(16.78)-1.754,0,16.78,.588,-.211,dark,M.glass)
    slant(x(0)-1.754,x(0)-.058,x(Y)-1.754,x(Y)-.058,0,Y,1.899,-1.14)
    slant(x(0)-.058,1,x(Y)-.058,1,0,Y,-.11,-3.292)
    slant(x(3.326)-.058,x(3.326)+2.31,x(Y)-.058,x(Y)+2.31,3.326,Y,.642,-.191,0x253743,M.glass)
    for(let u of [0,.779,1.535,2.294]){
      b.rod(p(x(3.37)+u,3.37,.769),p(x(Y)+u,Y,.769),.049,silver,6,.049,M.metal)
    }
    for(let i=0;i<=14;i++){
      let y=3.35+i*1.277
      b.cub(face,(x(y)+1.125)*m,y,.688,2.41,.069,.101,iron,M.metal)
    }
    slant(x(0)-1.754,1,x(2.78)-1.754,1,-.072,2.78,1.887,-1.28)
    slant(x(2.78)-.08,1,x(3.35)-.08,1,2.78,3.35,.641,-.04,glass,M.glass)
    slant(x(3.35)+2.31,1,x(4.14)+2.31,1,3.35,4.14,1.908,-.12)
    slant(x(4.14)+2.31,1,x(4.71)+2.31,1,4.14,4.71,.57,-.12,dark,M.glass)
    slant(x(4.71)+2.31,1,x(6.415)+2.31,1,4.71,6.415,2.053,-.121)
    slant(x(6.415)+2.31,1,x(9.95)+2.31,1,6.415,9.95,.451,-.123,glass,M.glass)
    slant(x(9.95)+2.31,1,x(Y)+2.31,1,9.95,Y,1.88,-.12)
    // Continue the horizontal slot cleanly into the sloping one.
    b.cub(face,m*(left-.671),16.363,.249,1.856,.77,.692,dark,M.glass)
  }
  castLetter(b,face,m*50.94,19.488,2.097,8.22,1.94,.195,'体育馆',0x124574,0x0b2d4c,{size:81,bold:850,space:.14})
  site.block(...g(-42,.95)(),28,1.912,face.a,'wall',9.14)
  site.block(...g(28,.54)(),56,1.098,face.a,'wall',3.31)
  site.block(...g(-3.74,-.652)(),9.55,5.19,face.a,'wall',13.39)
  site.block(...g(-5.14,1.34)(),11.436,1.024,face.a,'canopy',19.73,8.12)
  bed(ctx,g(33,3.507),38.67,1.648,'green',.183,.481)
  galleryWalls(ctx,face)
  // The passage itself is open. Its soffit and recessed ceiling strips cast
  // a shadow over the staircase, without closing off the path below.
  b.cub(face,-13.5*m,12.866,.696,28.957,.153,2.474,cream,M.soffit)
  for(let i=0;i<5;i++)b.cub(face,m*(-26+4.212*i),12.77,.914,1.46,.057,.148,0xffebcd,M.light)
}

const neutralGrey=0xdddcd9
const centreZ=(23.75+northEdge)/2,hallDepth=23.75-northEdge
function pitched(ctx,g,w,d,y,tint,fall=.97){
  const {b}=ctx
  for(let s of [-1,1]){
    const p=(u,v)=>point(g,s*u,y+fall*(1-u*2/w),v)
    const N=Math.round(d/.393)
    b.quad(p(0,-d/2),p(0,d/2),p(w/2,d/2),p(w/2,-d/2),tint,M.standingSeam,[0,0,N,0,N,1,0,1])
    for(let t of [-1,1])b.tri(p(0,t*d/2),p(w/2,t*d/2),point(g,0,y,t*d/2),silver,M.metal)
    b.cub(g,s*(w/2-.123),y+.068,0,.258,.21,d,0x919ca3,M.metal)
    b.near(192,()=>{
      for(let i=1;i<Math.floor(d/3.92);i++){
        const z=i*3.92-d/2
        b.rod(p(0,z),p(w/2,z),.02,0xc1c9ca,5,.02,M.metal,false)
      }
    })
  }
  b.cub(g,0,y+fall+.059,0,.559,.172,d+.235,0xa3afb8,M.metal)
}
function skylight(ctx){
  const {b}=ctx
  for(let [u,w] of [[-27.5,57],[42,28]]){
    const g=arena.sub(u,centreZ)
    pitched(ctx,g,w-.752,hallDepth+.42,20.241,0xb8c2cd,w/61)
    for(let t of [-1,1]){
      b.cub(g,t*(w/2-.133),20.842,0,.45,1.236,hallDepth+.62,stone,M.frostStone)
      b.cub(g,t*(w/2-.133),21.478,0,.551,.09,hallDepth+.612,cream,M.metal)
      b.cub(g,0,20.822,t*(hallDepth/2+.324),w,1.219,.367,stone,M.frostStone)
      b.cub(g,0,21.48,t*(hallDepth/2+1.061),w,.123,1.702,cream,M.metal)
    }
  }
  for(let t of [-1,1]){
    const g=arena.sub(14.49,t>0?18.123:northEdge+5.627)
    b.cub(g,0,20.33,0,26.97,.081,11.74,0x828b90,M.panel)
    for(let sign of [-1,1]){
      b.cub(g,0,20.874,5.59*sign,27.086,1.11,.342,cream,M.frostStone)
      b.cub(g,0,21.462,5.59*sign,27.116,.071,.391,silver,M.metal)
    }
    b.cub(g,0,20.638,2.848,26.193,.416,.39,silver,M.metal)
    for(let j=-3;j<=3;j++){
      place(ctx,'arena-vent',g.sub(j*3.17,1.923),20.929,acUnit,293,2.4,1.75,3.7)
      b.cub(g,j*3.17,20.873,.064,.412,.332,2.693,0xb6c3c3,M.metal)
    }
    b.cub(g,0,20.622,-1.294,21.047,.392,.41,0x8d9a9c,M.metal)
  }
}


function endWalls(ctx){
  const {site,b}=ctx
  // The north bay continues up to the service lane by the running track.
  for(let side of [-1,1]){
    const q=arena.sub(56*side,(northEdge-23.75)/2,Math.PI/2*side)
    const d=hallDepth-47.5
    glazing(ctx,q.sub(0,.101),d+.124,.466,5.438,14,3,0,glass,iron)
    b.cub(q,0,.282,.163,d+.383,.771,.576,neutralGrey,M.granite)
    b.cub(q,0,6.133,.593,d+.326,.686,1.354,stone,M.frostStone)
    glazing(ctx,q.sub(0,.155),d+.049,6.459,9.767,13,6,0,glass,iron)
    for(let j=-6;j<=6;j++)b.cub(q,j*d/13,11.462,.687,.219,10.425,1.045,stone,M.panel)
    b.cub(q,0,18.874,.889,d+.147,5.169,1.923,stone,M.frostStone)
    b.cub(q,side*(d/2-.141),10.583,.86,3.622,21.629,2.102,stone,M.frostStone)
    site.block(...q(0,.289),d,.686,q.a,'wall',20.74)
    site.block(...q(side*(d/2-.141),.861),3.622,2.113,q.a,'wall',21.443)
  }
  // Match the flared frame and vertical sun blades of the west portico.
  const g=arena.sub(-56,0,-Math.PI/2)
  const p=(x,y,z)=>point(g,x,y,z)
  glazing(ctx,g.sub(0,.114),46.88,-.026,6.331,34,5,6,glass,iron)
  glazing(ctx,g.sub(0,.153),39.445,6.24,11.89,32,6,0,0x5b8291,iron)
  for(let s of [-1,1]){
    const xx=25.63*s,X=19.666*s
    b.cub(g,s*23.749,13.68,.978,3.742,15.582,2.014,stone,M.frostStone)
    b.cub(g,s*21.621,5.684,.402,4.473,2.063,.989,stone,M.frostStone)
    b.quad(p(X,6.342,.207),p(X,17.43,.207),p(21.88*s,19.45,2.062),p(21.88*s,6.342,2.062),reveal,M.frostStone)
    b.quad(p(21.869*s,6.329,2.067),p(xx,6.329,2.067),p(xx,21.419,2.067),p(21.869*s,21.419,2.067),stone,M.frostStone)
    b.cub(g,s*22.037,13.328,.168,.083,15.711,.111,iron,M.metal)
    b.cub(g,s*15.82,1.977,1.126,14.737,4.113,2.367,0x965340,M.wall)
    for(let i=-3;i<=3;i++){
      const x=s*(15.244+i*1.892)
      b.cub(g,x,1.997,2.332,.061,3.971,.09,0x743e34,M.metal)
    }
    for(let i=0;i<5;i++)b.cub(g,s*15.82,.211+i*.84,2.311,14.72,.043,.064,0x773b32,M.wall)
    site.block(...g(s*15.82,1.148),14.716,2.36,g.a,'wall',4.16)
  }
  b.cub(g,0,19.49,.255,44.907,3.89,.768,stone,M.frostStone)
  b.cub(g,0,20.456,1.194,51.361,2.007,1.673,stone,M.frostStone)
  b.quad(p(-21.88,19.46,2.052),p(21.88,19.46,2.052),p(19.66,17.449,.205),p(-19.66,17.449,.205),reveal,M.frostStone)
  for(let i=-14;i<=14;i++){
    const u=i*1.341
    b.cub(g,u,11.96,.77,.281,10.845,1.052,0xe3ded5,M.panel,.12)
    b.cub(g,u+.071,11.96,1.274,.192,10.85,.108,0xf8f8e8,M.metal)
  }
  b.cub(g,0,5.145,2.64,48.55,2.116,5.323,0x71665e,M.soffit)
  site.block(...g(0,2.59),48.49,5.299,g.a,'canopy',6.3,4.06)
  for(let j=0;j<6;j++)b.cub(g,0,4.286+j*.387,5.343,48.71,.261,.403,0xd6c6a9,M.frostStone)
  for(let j=-5;j<=5;j++)b.cub(g,j*3.922,4.056,3.997,1.637,.056,.139,0xffe4a5,M.light)
  b.cub(g,0,3.742,.67,16.504,.534,.296,iron,M.panel)
  b.label(g,0,3.751,.833,5.123,.412,'体育馆  ·  西入口',trim,{size:42})
  site.lights.push({x:g.x,z:g.z,r:11.27})
  const east=arena.sub(56,0,Math.PI/2)
  glazing(ctx,east.sub(8.227,0),30.856,0,5.71,24,3,4,glass,iron)
  for(let i=0;i<5;i++){
    const u=-21.816+3.214*i
    b.cub(east,u,2.843,.224,3.232,5.911,.558,stone,M.frostStone)
    b.cub(east,u,2.856,.524,1.125,3.836,.062,dark,M.metal)
    b.face(east,u,2.854,.563,.964,3.681,glass,M.glass,1,3)
    b.cub(east,u,3.881,.589,1.021,.073,.08,silver,M.metal)
  }
  site.block(...east(-15.317,.264),16.237,.556,east.a,'wall',5.835)
  glazing(ctx,east,47.36,6.331,8.627,38,6,0,glass,iron)
  b.cub(east,0,6.01,.475,50.91,.791,1.041,stone,M.frostStone)
  b.cub(east,0,17.99,.774,51.23,6.95,1.671,stone,M.frostStone)
  for(let u=-22;u<=22;u+=2)b.cub(east,u,10.427,.396,.246,8.956,.682,silver,M.metal)
  visor(ctx,east,4.134,12.89,3.299,10)
  for(let s of [-1,1])b.cub(east,24.582*s,10.69,.832,2.126,21.463,1.704,stone,M.frostStone)
}
// The two openings in the southern track fence line up with the passage
// between the halls and with the side lane of the training hall.
function fieldFence(ctx,side,indices){
  const {b,site}=ctx,radius=49.76
  const pole=0x286350,link=0x347563,base=0x9f9b8f
  const gate=i=>indices.some(j=>i===j||i===j-1)
  const open=indices.map(j=>fieldGate(side,j))
  for(const f of open){
    const pad=f.sub(0,1.175)
    site.plaza(...pad(),5.796,6.841,f.a,'stone')
    for(let s of [-1,1]){
      const p=f.sub(2.971*s,0)
      b.cub(p,0,.664,0,.244,1.559,.241,pole,M.metal)
      b.cub(p,0,1.515,0,.297,.119,.282,silver,M.metal)
      b.cub(p,0,1.443,0,.238,.17,.242,0xffedc1,M.light)
      b.cub(p,0,.142,0,.343,.5,.361,base,M.granite)
      site.pole(...p(),.151,'rail',1.56)
      site.lights.push({x:p.x,z:p.z,y:1.41,r:5.82})
      for(let k=0;k<3;k++)b.cub(p,0,.474+.296*k,0,.262,.051,.268,0xa98655,M.metal)
    }
    for(let k=0;k<3;k++)b.cub(f,0,-.048,.567+.244*k,5.772,.019,.162,0x999a97,M.granite)
  }
  const at=(j,r=radius)=>fieldGate(side,j,r)()
  for(let j=0;j<=44;j++){
    if(gate(j)&&gate(j-1))continue
    const p=at(j)
    b.post(...p,-.165,3.302,.058,pole,9,.05,M.metal)
    b.post(...p,3.282,3.36,.063,link,9,.046,M.metal)
    if(j===44||gate(j))continue
    const d=at(j+1),q=middle(p,d),len=dist(p,d)
    b.cub(q,0,-.044,0,len+.015,.225,.209,base,M.granite)
    b.cub(q,0,.126,0,len,.149,.082,pole,M.metal)
    for(let h of [1.51,3.28])b.cub(q,0,h,0,len,.055,.078,link,M.metal)
    for(let x of [-len/2+.092,len/2-.092])b.cub(q,x,1.718,0,.044,3.191,.054,link,M.metal)
    b.face(q,0,1.722,0,len,3.173,link,M.wire,32,32)
    site.block(...q(),len,.09,q.a,'rail',3.312)
    if(gate(j-1)||gate(j+1))continue
    const hedge=middle(at(j,radius+1.123),at(j+1,radius+1.123))
    if(!site.clear(...hedge(),.642))continue
    ctx.beds.push({f:hedge,w:len+.25,d:1.274,h:-.108,rise:.692,flower:'green'})
    site.block(...hedge(),len+.026,1.106,hedge.a,'hedge',.538)
  }
  return open
}

function trackApproach(ctx){
  const {b,site}=ctx
  const open=site.trackGates=fieldFence(ctx,1,[19,35,26])
  site.northGates=fieldFence(ctx,-1,[8,34])
  traverseGates(ctx)
  const from=arena(16.033,-48.412),to=open[1](0,2.119)
  const entrance=middle(from,to),length=dist(from,to)+.284
  site.plaza(...entrance(),length,5.626,entrance.a,'pavers')
  site.plaza(...arena(59.384,-43.665),4.516,14.613,arena.a,'pavers')
  for(let s of [-1,1]){
    b.cub(entrance,-.901,-.046,2.674*s,length-1.911,.015,.166,0x7f817c,M.granite)
    const g=arena.sub(16.033+s*6.638,-47.282)
    ctx.beds.push({f:g,w:5.929,d:1.926,h:-.11,rise:.663,flower:'green'})
    site.block(...g(),5.802,1.84,g.a,'hedge',.592)
    for(const u of [-6.107,2.128,6.44]){
      const p=entrance(u,3.379*s)
      if(!site.roadAt(...p,.822))bollard(ctx,...p,site.floor(...p))
    }
  }
  // Contrasting inlaid stone strips across the approach to both halls.
  for(const s of [-1,1]){
    const z=s<0?northEdge:23.75
    for(const u of [-8.57,14.61]){
      const run=s<0?(u<0?9.87:8.163):12.12
      for(const side of [-1,1])
        b.cub(arena,u+side*4.627,-.046,z+s*(1.051+run*.5),.167,.019,run,0x959796,M.frostStone)
    }
    if(s>0)for(let i=-5;i<=5;i++)b.cub(arena,i*9.93,-.047,z+5.436,9.841,.017,.113,0x969592,M.frostStone)
  }
}
function gymnasium(ctx){
  const {site}=ctx
  site.plaza(...arena(0,centreZ),129,hallDepth+26.5,arena.a)
  // Extend the forecourts to the sidewalks and keep the street trees off
  // the entrance axes. The stone strips meet the asphalt below the kerb.
  for(let [x,z,w,d] of [[16,-42.79,19.345,11.69],[14.86,39.6,21.48,5.325],[-67.429,0,6.009,18.672]]){
    site.plaza(...arena(x,z),w,d,arena.a,'pavers')
  }
  solid(ctx,arena.sub(-27.5,centreZ),57,hallDepth,20.23,stone,M.frostStone)
  solid(ctx,arena.sub(42,centreZ),28,hallDepth,20.23,stone,M.frostStone)
  trackElevation(ctx,arena.sub(0,northEdge,Math.PI))
  roadElevation(ctx)
  galleryCourt(ctx);endWalls(ctx);skylight(ctx)
  trackApproach(ctx)
  hallAprons(ctx)
}


function rings(b,f,cx,cy,depth,scale){
  const colors=[0x266baa,0xe6b232,0x242b37,0x287644,0xd84737]
  for(let j=0;j<5;j++){
    const circle=arc(cx+(j-2)*1.13*scale,cy-(j%2)*scale,.964*scale,47)
    for(let k=1;k<circle.length;k++){
      const r=.074*scale
      b.rod(point(f,...circle[k-1],depth+j*.084),point(f,...circle[k],depth+j*.084),r,colors[j],7,r,M.metal,false)
    }
  }
}
function oldGym(ctx){
  const {b,site}=ctx,f=oldHall,wall=0xddded6,slate=0x8d999c
  site.plaza(...f(),87.9,62.11,f.a)
  site.plaza(...f(10,39.927),18.825,17.923,f.a,'pavers')
  for(let s of [-1,1])bed(ctx,f.sub(10+s*10.546,36.55),1.776,9.167,'green',.174,.392)
  solid(ctx,f.sub(10,0),54.6,45.9,20.85,wall)
  sportsWall(ctx,rings)
  solid(ctx,f.sub(-18.625,0),2.67,30.3,10.96,wall)
  pitched(ctx,f.sub(10,0),55.84,46.94,20.86,0x7297b5,1.166)
  hallAnnex(ctx)
  for(let s of [-1,1]){
    const front=f.sub(10,s*22.95,s<0?Math.PI:0)
    const entry=f.sub(-30,s*19.55,s<0?Math.PI:0)
    const connection=f.sub(-18.625,s*15.15,s<0?Math.PI:0)
    b.cub(front,0,20.824,.287,55.84,.739,1.286,cream,M.clad)
    b.cub(front,0,20.481,.481,55.89,.146,1.117,0x738594,M.metal)
    b.cub(front,0,19.951,.023,54.49,.536,.228,slate,M.panel)
    if(s>0){
      b.cub(front,0,6.784,.336,54.3,.693,.842,trim,M.clad)
      b.cub(front,0,.377,.064,54.447,.758,.197,0x686764,M.slate)
      for(let t of [-1,1]){
        glazing(ctx,front.sub(t*18.47,.233),15.78,1.655,3.564,12,4,0,0x485f71,iron)
        b.cub(front,t*18.48,1.58,.443,15.882,.271,.477,cream,M.clad)
        for(let j=0;j<4;j++)b.cub(front,t*(10.49+j*5.292),3.493,.369,.273,5.847,.387,wall,M.clad)
      }
      glazing(ctx,front.sub(0,.167),16.839,-.056,6.433,14,4,5,glass,dark)
      visor(ctx,front,4.274,18.68,3.438,16,iron)
      b.cub(front,0,4.586,3.407,18.947,.669,.188,0x405362,M.panel)
      b.label(front,0,4.594,3.519,6.017,.526,'南京邮电大学',trim,{size:51,space:.35})
      rings(b,front,0,14.91,.403,2.553)
      castLetter(b,front,-18,17.586,.241,11.762,3.038,.214,'体育馆',ink,iron,{size:80,space:.15})
    }
    for(let j=0;j<3;j++)b.cub(front,0,7.737+j*.28,.117,54.351,.058,.261,slate,M.metal)
    glazing(ctx,connection,2.612,.02,9.53,4,6,2,glass,iron)
    if(s>0)continue
    for(let j=0;j<3;j++)b.cub(entry,0,14.576+j*.39,.147,21.014,.197,.398,slate,M.clad)
    glazing(ctx,entry,17.547,.055,4.693,14,3,3,glass,iron)
    for(let t of [-1,1])glazing(ctx,entry.sub(t*6.52,.071),4.617,5.6,7.364,4,5,0,glass,iron)
    b.cub(entry,0,9.818,.322,6.039,9.006,.848,0xd5a55c,M.mosaic)
    b.cub(entry,0,4.897,.73,19.68,.384,1.637,trim,M.clad)
    visor(ctx,entry,3.527,9.585,2.677,8)
  }
}
export function gyms(ctx){gymnasium(ctx);oldGym(ctx)}

