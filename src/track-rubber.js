import {M} from './mesh.js'
import {arc,TAU,rng} from './math.js'
import {point} from './route-facade.js'
import {track as f} from './track-plan.js'

const rubber=0xbe6355,white=0xbdae98,edge=47.755
// Stop on an actual vertex of the 80-sided turn. All four shoulders use
// the very same vertices as the oval, without coplanar red rectangles.
const n=13,angle=Math.PI/80,finish=42.2+47.28*Math.sin(n*angle)
export const apronEnd=finish

export function trackShoulders(ctx,oval,y){
  const {b,site}=ctx
  const p=(x,z,h=y)=>point(f,x,h,z)
  for(let s of [-1,1]){
    const x=edge*s
    const rim=(i,t)=>p(s*47.28*Math.cos(i*angle),t*(42.2+47.28*Math.sin(i*angle)))
    for(let t of [-1,1]){
      for(let i=0;i<n;i++){
        const a=rim(i,t),c=rim(i+1,t)
        b.quad(a,c,[f.x+x,y,c[2]],[f.x+x,y,a[2]],rubber,M.oldTrack)
      }
      const z=t*finish,x0=s*47.28*Math.cos(n*angle)
      b.quad(p(x0,z),p(x,z),p(x,z,-.126),p(x0,z,-.126),0x904d41,M.curb)
      b.quad(p(x0,z),p(x,z),p(x,z+.123*t),p(x0,z+.123*t),0x9e8f7e,M.curb)
      site.reserve(...f(s*44.32,t*(finish+42.2)/2),7.116,finish-42.2,0)
    }
    site.platform(...f(s*(edge+36.36)/2,0),edge-36.36,2*finish,0,y)
    b.quad(p(47.28*s,-42.2),p(47.28*s,42.2),p(x,42.2),p(x,-42.2),rubber,M.oldTrack)
    b.quad(p(x,-finish),p(x,finish),p(x,finish,-.126),p(x,-finish,-.126),0x98473e,M.curb)
    const curbX=47.38*s
    b.quad(p(curbX,-finish,y+.002),p(curbX,finish,y+.002),p(x,finish,y+.002),p(x,-finish,y+.002),0x958e82,M.curb)
    for(let i=-64;i<=64;i++)b.cub(f,s*47.57,y+.004,i*1.014,.374,.003,.011,0x635d51,M.matte)
  }
  const outer=oval(47.28),lip=oval(47.461)
  const V=(q,h)=>[q[0],h,q[1]]
  for(let j=0;j<=1;j++)for(let i=n;i<80-n;i++){
    const a=81*j+i,d=a+1
    b.quad(V(outer[a],y),V(outer[d],y),V(lip[d],y-.017),V(lip[a],y-.017),0xa29787,M.curb)
    b.quad(V(lip[a],y-.017),V(lip[d],y-.017),V(lip[d],-.12),V(lip[a],-.12),0x877a64,M.curb)
  }
}

// Two grass sectors with a narrow dividing run-up in the south bend.
// Add them as holes in the triangulated apron so the boundary is shared
// even under a very oblique view from the dormitory end.
export function trackSectors(ctx,cuts,y){
  const {b}=ctx,r=33.65,clip=14.592,half=2.281
  const top=([x,z])=>[x,y,z]
  for(let s of [-1,1]){
    const corner=f(s*half,42.2+clip)
    const rim=arc(0,0,r,36,Math.asin(clip/r),Math.acos(half/r)).map(([x,z])=>f(x*s,z+42.2))
    cuts.push([corner,...rim])
    for(let i=1;i<rim.length;i++){
      const p=top(rim[i-1]),q=top(rim[i])
      b.tri(top(corner),s>0?q:p,s>0?p:q,0x807346,M.winterSward)
    }
    // A thin chalky scuff at the lip where spikes drag soil onto the red.
    const chain=[corner,...rim,corner]
    b.near(77,()=>{
      for(let j=1;j<chain.length;j++)b.beam(chain[j-1],chain[j],y+.002,.072,.006,0x7c5949,M.gravel)
    })
  }
}

function stencil(b,n){
  return b.atlas.draw('track:lane-'+n,83,147,(c,w,h)=>{
    const r=rng(8912+183*n)
    c.save();c.scale(.787,1.26)
    c.font='900 126px Arial';c.fillStyle='#f0e0c5';c.textAlign='center'
    c.fillText(String(n),w/.787*.5,104,93)
    c.restore()
    c.globalCompositeOperation='destination-out'
    for(let i=0;i<340;i++){
      const t=r(0,TAU)
      c.beginPath();c.ellipse(r(0,w),r(0,h),r(.25,3.214),r(.35,2.421),t,0,TAU);c.fill()
    }
    c.fillRect(0,72,83,3)
  })
}

export function laneMarks(ctx,oval,y){
  const {b}=ctx
  const paint=(x,z,w,d,t=.016,a=0)=>{
    const [u,v]=f(x,z)
    b.floor(u,y+t,v,w,d,white,a,M.laneWhite)
  }
  for(let j=0;j<=8;j++){
    const r=36.5+1.22*j
    const line=oval(r)
    for(let i=0;i<line.length-1;i++){
      const [x,z]=line[i],[u,v]=line[i+1]
      const d=Math.hypot(x-u,z-v)
      b.floor((x+u)/2,y+.014,(z+v)/2,d+.002,j===0?.061:.046,white,Math.atan2(z-v,u-x),M.laneWhite)
    }
    for(let s of [-1,1])for(let t of [-1,1]){
      if(j%3===1){
        for(let k=0;k<13;k++)paint(s*r,t*(42.77+1.764*k),.044,.893)
      }else paint(s*r,t*(finish+42.2)*.5,.046,finish-42.2)
    }
    if(j===8)break
    const lane=r+.61
    for(let side of [-1,1]){
      const z=side*42.2
      paint(side*lane,z,1.217,.076,.021)
      const [x,v]=f(side*lane,z+side*1.13)
      b.floor(x,y+.023,v,.789,1.708,0xc4a996,side>0?0:Math.PI,M.sign,stencil(b,j+1))
      for(let i=0;i<6;i++){
        paint(side*(r+.119),-39.58+i*15.3,.233,.048,.016)
        if(i===1||i===4)paint(side*(r+.313),-39.246+i*15.3,.614,.042,.017)
      }
      const q=TAU*j*1.22/lane
      paint(Math.cos(q)*lane*side,side*(42.2+Math.sin(q)*lane),1.176,.074,.019,-q)
      for(let s of [-1,1])paint(side*(lane+.172*s),side*47.99,.051,.504,.019,-.754*s)
    }
  }
  // Linear slots, with a flush inspection lid every twenty-four openings.
  // Pack each short reach in a nearby draw tile instead of a full loop.
  const r=36.17
  const slot=(x,z,a,cover)=>{
    const t=f.sub(x,z,a)
    b.cub(t,0,y+.028,0,.393,.006,.036,0x382822,M.matte)
    if(!cover)return
    for(let s of [-1,1]){
      b.cub(t,.354*s,y+.027,0,.013,.004,.466,0x674139,M.matte)
      b.cub(t,0,y+.027,.233*s,.714,.004,.013,0x674139,M.matte)
      b.cub(t,.302*s,y+.027,.18,.026,.006,.025,0x514039,M.metal)
    }
  }
  b.near(87,()=>{
    for(let side of [-1,1]){
      const n=152
      for(let i=0;i<n;i++){
        const a=Math.PI*(i+.5)/n
        slot(side*r*Math.cos(a),side*(42.2+r*Math.sin(a)),-Math.PI/2-a,(i+7)%24===0)
      }
      for(let i=0;i<112;i++)slot(r*side,84.4*((i+.5)/112-.5),Math.PI/2,i%24===3)
    }
  })
}
