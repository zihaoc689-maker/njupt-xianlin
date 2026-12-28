import {M} from './mesh.js'
import {place} from './details.js'
import {rail,trackside,eastSlogan} from './stand-track.js'
import {outlets,portalHalf,rearOpenings,eastOutlets} from './east-outlets.js'
import {eastGallery} from './east-gallery.js'
import {mainStand} from './stand-halls.js'

const wall=0xd7d7d2,steel=0x90969a,silver=0xc0c5c3,white=0xeeeae1,cement=0xbfb8b0
const p=(f,u,y,v)=>{const [x,z]=f(u,v);return [x,y,z]}

// Low-back bucket bolted to the concrete terrace. Bend the leading lip,
// scoop out the centre and round the top of the backrest.
function seat(b){
  // The pressed shell has a low curled back and a slight centre hollow.
  const shape=[[.197,.384],[.211,.422],[.153,.449],[.021,.421],[-.103,.431],[-.157,.481],[-.198,.599],[-.215,.618],[-.236,.598],[-.196,.447],[-.131,.382],[.094,.388],[.197,.384]]
  const point=(u,i)=>{
    const [z,y]=shape[i],edge=(u/.268)**2,back=i>4&&i<10
    return [u*(back?.961:1),y+(back?-.053:.036)*edge,z+(back?.036:-.028)*edge]
  }
  for(let j=1;j<shape.length;j++)for(let i=0;i<4;i++){
    const u=.134*(i-2)
    b.quad(point(u,j-1),point(u+.134,j-1),point(u+.134,j),point(u,j),0xffffff,M.panel)
  }
  for(let u of [-.268,.268]){
    for(let i of [0,1,2,3,4,9,10,11])b.tri(point(u,10),point(u,i),point(u,i+1),0xffffff,M.panel)
    for(let i=5;i<=8;i++)b.tri(point(u,9),point(u,i),point(u,i+1),0xffffff,M.panel)
  }
}

function number(b,g,y,id){
  const uv=b.atlas.draw('stand-seat-'+id,30,19,(c,w,h)=>{
    c.fillStyle='#efece7';c.beginPath();c.ellipse(w/2,h/2,w/2,h/2,0,0,2*Math.PI);c.fill()
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#203048';c.font='bold 15px Arial';c.fillText(id,w/2,h/2+1)
  })
  b.near(18,()=>{
    const q=(x,k)=>p(g,x,y+.555+.026*k,-.173-.0071*k)
    b.quad(q(-.043,-1),q(.043,-1),q(.043,1),q(-.043,1),0xffffff,M.sign,uv)
  })
}

// The red steps serve as continuous benches. Their low polished
// guard is on the closed back edge, never on the circulation row.
function rostrumRail(b,g,w,y){
  const rod=(a,q,r)=>b.rod(a,q,r,0xc9cccb,7,r,M.metal)
  for(let x=0;x<=9;x++){
    const u=w*(x/9-.5)
    rod(p(g,u,y+.376,-.557),p(g,u,y+.851,-.557),.027)
  }
  for(let j=0;j<=3;j++){
    const h=y+.512+.113*j
    rod(p(g,-w/2,h,-.557),p(g,w/2,h,-.557),j===3?.039:.013)
  }
}

// The last sector of the oval drain is curved. Follow its actual chords
// right up to the shear wall, including the open ends by the perimeter fence.
function apron(ctx,f,front){
  const {b,site}=ctx,r=47.755,origin=57.8,flat=42.2,level=.026
  const step=Math.PI/80,n=5,end=flat+r*Math.sin(step*n),edge=origin-r
  function strip(u,v,x,z){
    const a=p(f,u,level,front-.033),d=p(f,x,level,front-.033)
    const c=p(f,x,level,z+.007),q=p(f,u,level,v+.007)
    if(u<x)b.quad(a,q,c,d,0x69b4af,M.track)
    else b.quad(a,d,c,q,0x69b4af,M.track)
    b.quad(q,c,p(f,x,-.13,z),p(f,u,-.13,v),0x9f9b97,M.curb)
  }
  strip(-flat,edge,flat,edge)
  for(const s of [-1,1]){
    let u=flat,v=edge
    for(let j=1;j<=n;j++){
      const x=flat+r*Math.sin(j*step),z=origin-r*Math.cos(j*step)
      strip(s*u,v,s*x,z)
      u=x;v=z
    }
    b.cub(f,s*end,-.051,(front+v)/2,.099,.171,v-front,cement,M.granite)
    // Paved returns alongside the stepped rake leave a continuous exit.
    const width=end-47.664
    site.plaza(...f(s*(end-width*.5),-1.5),width,2*front+2.884,f.a,'stone')
    b.cub(f,s*(end-width*.5),-.061,front,width,.154,.137,cement,M.granite)
    site.platform(...f(s*(end-width*.5),front),width,.137,f.a,.016)
    b.cub(f,s*(end-.208),-.051,-1.444,.166,.022,2*front+2.79,0x8a8883,M.granite)
  }
  const reach=origin-r*Math.cos(n*step),z=(front+reach)*.5
  site.platform(...f(0,z),2*end,reach-front,f.a,level,level,0,(x,z)=>{
    const [u,v]=f.local(x,z)
    return Math.hypot(origin-v,Math.max(0,Math.abs(u)-flat))<r?-Infinity:level
  })
  b.cub(f,0,level-.056,front+.389,95.48,.117,.278,0x5c9a9b,M.track)
  b.cub(f,0,level+.004,front+.535,95.48,.008,.046,0xe7e4cc,M.stripe)
}

function louvre(b,f){
  b.cub(f,0,0,.045,2.739,1.018,.126,0x3e4749,M.slate)
  for(const s of [-1,1]){
    b.cub(f,1.38*s,0,.136,.084,1.179,.136,steel,M.metal)
    b.cub(f,0,.538*s,.146,2.819,.095,.162,0x9ea6a4,M.metal)
  }
  for(let i=-4;i<=4;i++){
    const y=.111*i
    b.cub(f,0,y,.128,2.667,.052,.095,0x758281,M.metal)
    b.cub(f,0,y-.02,.175,2.667,.029,.037,0xb5bab2,M.metal)
  }
  b.cub(f,0,0,.16,.057,1.006,.088,steel,M.metal)
}

// The service bays have closed exterior grilles. A separate lintel and
// drip flashing span the full opening, above the hand-pulled tracks.
function equipmentGate(b,f){
  const frame=0x525e66,trim=0xbac2c2,gate=0x454d74
  b.cub(f,0,1.349,.201,3.492,2.784,.081,0x3d4851,M.panel)
  b.face(f,0,1.396,.247,3.371,2.589,0x28435b,M.glass,4,2)
  b.cub(f,0,.033,.292,3.731,.155,.352,0x8d8b80,M.granite)
  b.cub(f,0,2.851,.281,4.108,.256,.31,0xd6d4c8,M.mosaic)
  b.cub(f,0,2.992,.431,4.173,.067,.618,steel,M.metal)
  b.cub(f,0,2.841,.441,1.031,.09,.108,frame,M.metal)
  b.cub(f,0,2.82,.501,.966,.047,.041,0xfff7d8,M.light)
  for(const s of [-1,1]){
    b.cub(f,1.818*s,1.412,.259,.213,2.843,.194,0xd4d5cc,M.mosaic)
    b.cub(f,1.697*s,1.366,.293,.087,2.769,.109,frame,M.metal)
    for(let j=0;j<4;j++)b.cub(f,s*(.224+j*.416),1.41,.291,.035,2.601,.047,gate,M.metal)
    b.cub(f,s*.049,1.421,.311,.052,2.617,.056,gate,M.metal)
    b.rod([.122*s,.938,.347],[.122*s,1.375,.347],.017,silver,7,.017,M.metal)
  }
  for(let j=0;j<12;j++){
    const y=.209+j*.217
    b.cub(f,0,y,.307,3.386,.041,.045,gate,M.metal)
    b.cub(f,0,y+.023,.311,3.376,.008,.029,trim,M.metal)
  }
  b.cub(f,2.194,1.25,.226,.231,.376,.151,frame,M.metal)
  b.cub(f,2.194,1.265,.303,.184,.273,.027,trim,M.metal)
  for(const s of [-1,1])b.cub(f,2.194+s*.041,1.306,.324,.054,.066,.02,s<0?0x2e886a:0xe8543d)
}


function eastBack(ctx,g,h){
  const {b,site}=ctx
  site.plaza(...g(0,1.713),95.496,3.516,g.a,'stone')
  rearOpenings(ctx,g,h)
  b.cub(g,0,.224,.076,95.49,.651,.205,0x777570,M.granite)
  b.cub(g,0,.581,.113,95.523,.072,.231,cement,M.limestone)
  b.cub(g,0,h-.327,.11,95.53,.111,.146,0x797979,M.slate)
  b.cub(g,0,h-.119,.135,95.63,.204,.232,white,M.panel)
  for(let i=-7;i<=7;i++){
    const u=i*6.755
    b.cub(g,u,h*.5,.103,.444,h-.106,.226,0xd9d3c7,M.clad)
    b.cub(g,u,.293,.167,.534,.785,.213,0x969691,M.granite)
    b.cub(g,u,-.048,1.746,.104,.023,3.403,0x888d8d,M.tile)
    {
      b.post(...g(u,.262),.13,h-.135,.065,steel,10,.065,M.metal)
      for(let y=.217;y<h-.376;y+=1.46)b.post(...g(u,.262),y,y+.064,.082,0x78766f,10,.082,M.metal)
      b.cub(g,u,.116,.262,.214,.27,.194,0x767d7e,M.slate)
    }
    if(i===7)continue
    const bay=g.sub(u+3.3775,.069)
    const door=[-3,2].includes(i)
    if(!door)place(ctx,'bleacher-vent',bay,1.878,louvre,157)
    if(door){
      const entry=bay.sub(i===2?1.11:-.404,-.062)
      place(ctx,'stand-service',entry,0,equipmentGate,146)
      const [x,z]=entry(0,.558)
      site.lights.push({x,z,y:2.81,r:5.78})
    }

  }
}

// Both stands start above a full storey at track level. The wider
// circulation row in the covered stand leads to the two west entrances.
function seating(ctx,f,west){
  const {b,site}=ctx
  const rows=west?13:9,pitch=west?1.157:.97,rise=west?.459:.527
  const base=west?3.225:3.115,front=west?5.133:4.174,rear=front-rows*pitch
  const high=base+rows*rise,span=23.1,width=20.052,landing=west?5:3,passage=11.55
  const level=j=>base+rise*(j+1)
  const centre=j=>front-(j+.5)*pitch
  const walk=j=>centre(j)+(west?.246:.15)
  const bank={f,west,front,rear,rows,pitch,rise,base,high,landing,level,centre,walk,span,width,passage,sections:[]}
  site.reserve(...f(),102.24,2*(Math.max(front,-rear)+1.23),f.a)
  apron(ctx,f,front)
  trackside(ctx,bank)
  const d=front-rear,mid=(front+rear)/2
  for(let s of [-1,1]){
    const g=f.sub(s*47.63,mid,Math.PI/2)
    rail(ctx,g,d,base,1.105,4,high-base)
    b.cub(f,s*47.62,base/2-.083,mid,.186,base+.162,d,wall,M.smallTile)
    site.block(...f(s*47.632,mid),.144,d,f.a,'wall',high)
    if(west)rail(ctx,g.sub(-d/2-.77,0),1.532,base)
  }
  for(let k=-2;k<=2;k++){
    const stair=f.sub(k*span,mid),w=span-width
    site.platform(...stair(),w,d,f.a,high,base,rows*3)
    for(let i=0;i<rows*3;i++){
      const v=d/2-(i+.5)*pitch/3,y=base+rise*(i+1)/3
      b.cub(stair,0,y/2-.068,v,w,y+.136,pitch/3+.001,0xc8c6c3,M.frostStone)
      b.cub(stair,0,y-.028,v+pitch/6,w-.023,.054,.039,0x9e9f9f,M.panel)
      b.cub(stair,0,y+.004,v+pitch*.123,w-.069,.012,.036,i%3===2?0xd2c39f:white,M.stripe)
    }
    const g=stair.sub(0,0,Math.PI/2)
    if(!(west&&k===0))rail(ctx,g,d,base,1.099,3,high-base,.091)
  }
  for(let k=-2;k<=1;k++){
    const gx=(k+.5)*span,inner=Math.abs(gx)<span,side=Math.sign(gx)
    for(let j=0;j<rows;j++){
      const aisle=inner||!west
      const y=level(j),v=centre(j),split=aisle&&j>landing
      const shift=west?0:outlets[k+2]-gx,aperture=west?2.207:portalHalf
      const intervals=split?[[-width*.5,shift-aperture],[shift+aperture,width*.5]]:[[-width*.5,width*.5]]
      for(let [left,right] of intervals){
        const g=f.sub(gx+(left+right)/2,v),w=right-left
        const low=inner&&west&&j===landing?level(j-1)-.17:0
        b.cub(g,0,(y+low)*.5-.067,0,w,y-low+.134,pitch+.001,0xbdbdbb,M.frostStone)
        b.cub(g,0,y-.047,pitch*.5,w,.093,.037,0xceccca,M.concrete)
        site.platform(...g(),w,pitch,f.a,y)
        if(aisle&&j===landing)continue
        const row=g.sub(0,west?-.319:-.337)
        const count=Math.floor((w-.243)/.588),step=(w-.286)/count
        const centreVIP=west&&inner&&j<landing
        const middle=inner&&Math.abs(gx+(left+right)/2)<9.3
        const sideDeck=centreVIP?9.321:0
        const red=0x92344a
        b.cub(row,0,y+.167,0,w-.133,.342,.339,middle&&west?red:0xbfbfbb,M.concrete)
        b.cub(row,0,y+.342,0,w-.171,.043,.305,0x85847e,M.metal)
        if(centreVIP){
          // Broad crimson rostrum, bounded by the two white banks.
          // Keep the central stair and both access aisles unobstructed.
          const riser=f.sub(side*6.127,v)
          b.cub(riser,0,y-.222,pitch*.5+.023,sideDeck,.457,.017,red,M.canvas)
          b.cub(riser,0,y+.003,0,sideDeck,.009,pitch-.014,red,M.canvas)
          b.cub(riser,0,y+.196,-.32,sideDeck,.385,.384,red,M.canvas)
          if(j===0||j===landing-1)rostrumRail(b,riser,sideDeck,y)
        }
        for(let i=0;i<count;i++){
          const q=row.sub((i-(count-1)/2)*step,0)
          const absX=Math.abs(gx+(left+right)/2+(i-(count-1)/2)*step)
          const c=west?
            inner?(absX<9.32?0x91344c:0xe1e2e0):absX>39.322?0x743e53:0x4574bb:
            absX>41.427?0x687aad:inner?0xa67d72:0xd5d5d2
          if(!(centreVIP&&absX<10.824)){
            place(ctx,'stadium-seat',q,y,seat,204,1,1,1,true,c)
            number(b,q,y,(split&&left> -width*.5)?i+21:i+1)
          }
          ctx.seats.push({x:q.x,z:q.z,y:y-.031,a:f.a,sport:true})
        }
        site.block(...row(),w-.142,west?.372:.21,f.a,'prop',y+.646)
        const rightBay=split&&left> -width*.5
        const start=rightBay?k+1:k
        const exit=split?start:k+1
        bank.sections.push({row:j,k,u:gx+(left+right)/2,from:start*span+(rightBay?-.735:.735),to:exit*span+(split&&!rightBay?.735:-.735),side})
      }
    }
  }
  rail(ctx,f.sub(0,rear+.033),95.591,high,1.133)
  if(west)mainStand(ctx,bank)
  else{
    for(let u of [-49.233,49.233])site.plaza(...f(u,-7.562),4.769,3.868,f.a,'parking')
    eastBack(ctx,f.sub(0,rear,Math.PI),high)
    eastGallery(ctx,f.sub(0,rear,Math.PI))
    eastOutlets(ctx,bank)
    eastSlogan(ctx,bank)
  }
  return bank
}
export function grandstand(ctx,f){
  ctx.site.stands=[-1,1].map(s=>seating(ctx,f.sub(s*57.8,0,-s*Math.PI/2),s<0))
}

