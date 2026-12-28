import {middle,dist} from './math.js'
import {M} from './mesh.js'
import {bed} from './south.js'

// The centreline of the fan is the centreline of the two laboratory wings.
// Use the very same circular segment for the map, walking surface and paving.
const radius=52.65,centre=92,end=66.82
const count=64,limit=r=>Math.acos((centre-end)/r)
const curve=(f,r,a)=>f(r*Math.sin(a),centre-r*Math.cos(a))
const xyz=([x,z],y)=>[x,y,z]

function forecourtStone(b,f){
  const bands=[
    [radius,0x7d8287],[52.32,0xe1ddd4],[51.61,0xc4c4be],
    [46.16,0x949595],[45.74,0xe9e4d9],[44.62,0x8a8b87],[44.29,0xd4d3ca]
  ]
  for(let i=0;i<count;i++){
    const a=(i*2/count-1),d=((i+1)*2/count-1)
    const at=(r,t)=>xyz(curve(f,r,t*limit(r)),-.051)
    for(let j=0;j<bands.length-1;j++){
      const [r,tint]=bands[j],n=bands[j+1][0]
      b.quad(at(r,a),at(n,a),at(n,d),at(r,d),tint,M.tile)
    }
    const r=bands.at(-1)[0]
    b.tri(at(r,a),xyz(f(0,end),-.051),at(r,d),bands.at(-1)[1],M.tile)
  }
  // Paired flamed-granite bands where the central path meets the curved walk.
  for(const s of [-1,1]){
    for(const x of [13.45,14.58])b.floor(...xyz(f(s*x,27.91),-.039),x<14?.18:.4,28.28,0x8a8882,f.a,M.tile)
    for(const z of [21,30,37.4])b.floor(...xyz(f(s*7.22,z),-.044),14.44,.178,0xb1aca1,f.a,M.tile)
  }
  for(let j=0;j<6;j++)b.floor(...xyz(f(0,45.97+j*.47),-.042),24.1+j*.47,.383,0xa4a39e,f.a,M.tile)
  for(let i=-2;i<=2;i++)b.floor(...xyz(f(i*5.61,56.51),-.042),.18,15.1,0x9b9d9b,f.a,M.tile)
  for(let i=0;i<3;i++)b.floor(...xyz(f(0,50.9+i*5.619),-.039),26.07,.176,0x9b9d9b,f.a,M.tile)
}

function island(ctx,f,s){
  const {b,site}=ctx
  const local=[[14.64,61.9],[15.73,63.31],[29.6,62.38],[30.36,61.12],[22.9,54.077],[21.749,54.061]]
  const p=local.map(([x,z])=>f(s*x,z)),hub=f(s*22.5,59.3)
  for(let i=0;i<p.length;i++){
    const a=p[i],d=p[(i+1)%p.length]
    b.tri(xyz(hub,.154),xyz(a,.154),xyz(d,.154),0x86ab5b,M.grass)
    const q=middle(a,d),w=dist(a,d)
    b.cub(q,0,.035,0,w+.048,.262,.312,0x948d80,M.rock)
    b.cub(q,0,.149,0,w+.117,.104,.36,0xd7d0be,M.granite)
    site.block(q.x,q.z,w+.126,.38,q.a,'hedge',.55)
    b.near(61,()=>{
      for(let k=1;k<w;k++)b.cub(q,k-w*.5,.202,0,.012,.008,.348,0x645f5a)
    })
  }
  // Clip the groundcover to the actual triangle, with a second, higher clump
  // of red-leaf shrubs at the centre. Store the footprint for the local map.
  const g=f.sub(s*22.5,59.13)
  ctx.beds.push({f:g,w:16.8,d:10.34,h:.17,rise:.194,flower:'lime',
    mask:p.map(q=>g.local(...q).map(x=>x*.898))})
  ctx.beds.push({f:g,w:5.89,d:4.36,h:.242,rise:.471,flower:'rose',
    mask:[[-2.71,.39],[-1.91,1.52],[.2,1.911],[2.61,1.04],[2.333,-.7],[.3,-2.01],[-1.6,-1.13]]})
  site.block(g.x,g.z,5.25,3.74,g.a,'hedge',.81)
  site.courtGardens.push(p)
}
function crescent(ctx,f,s){
  const {b,site}=ctx
  const point=(r,i)=>curve(f,r,s*(.322+i*.024))
  for(let i=0;i<14;i++){
    const a=point(44.771,i),d=point(44.771,i+1)
    const q=middle(a,d),w=dist(a,d)
    b.cub(q,0,.15,0,w+.042,.49,1.276,0x999588,M.rock)
    b.cub(q,0,.402,0,w-.009,.135,1.42,0xe1dcd2,M.granite)
    b.cub(q,0,.466,0,w+.012,.054,.882,0x72563e,M.gravel)
    site.block(q.x,q.z,w+.015,1.421,q.a,'hedge',1.02)
    ctx.beds.push({f:q,w:w+.14,d:1.13,h:.492,rise:.326,flower:i%5?'green':'sun'})
  }
}

export function labForecourt(ctx,f){
  const {site,benches,b}=ctx
  const front=centre-radius
  const court=site.plaza(...f(0,(front+end)*.5),radius*2*Math.sin(limit(radius)),end-front,f.a,'stone')
  court.outline=Array.from({length:count+1},(_,j)=>curve(f,radius,(j*2/count-1)*limit(radius)))
  court.rim={x:f(0,centre)[0],z:f(0,centre)[1],radius}
  court.draw=b=>forecourtStone(b,f)
  site.courtGardens=[]
  site.plaza(...f(0,26.2),32.4,35.51,f.a)
  site.plaza(...f(0,67.67),15,5.76,f.a)
  ctx.labBorders=[]
  const walk=(start,finish,w,side,flower)=>{
    const a=f(...start),d=f(...finish),q=middle(a,d),len=dist(a,d)
    site.plaza(...q(),len+.03,w,q.a,'stone')
    for(const s of [-1,1])b.cub(q,0,-.079,s*w/2,len,.067,.124,0x9e9d96,M.slate)
    ctx.labBorders.push({edge:q.sub(0,side*(w*.5+.91)),len,flower,path:q,width:w})
  }
  for(const s of [-1,1]){
    bed(ctx,f.sub(s*16.764,18.62),1.723,13.62,'green',.295,.567)
    bed(ctx,f.sub(s*12.58,26.18),9.963,1.247,'sun',.295,.356)
    island(ctx,f,s)
    crescent(ctx,f,s)
    walk([s*15.7,33],s>0?[33.1,16.45]:[-28.3,19.8],2.33,-s,'green')
    walk([s*20.71,44.2],s>0?[51.5,32.3]:[-46,38.7],2.921,s,'lime')
    walk([s*24.8,s>0?24.35:23.44],[s*40.14,s>0?36.7:39.87],2.35,s,'green')
    walk([s*39.53,57.39],s>0?[56.45,34.8]:[-47.58,40.15],2.83,s,'lime')
    const q=f.sub(s*19.56,35.014,-s*Math.PI/2)
    site.plaza(...q(),4.8,7.01,q.a)
    benches.push([q.x,q.z,q.a])
    for(const [u,v] of [[20.4,22],[24,30.98],[30.8,35.14],[32.83,43.67],[40.9,45.1],[51.45,53.23],[58.6,44.7]]){
      const [x,z]=f(s*u,v)
      if(!site.clear(x,z,1.32))continue
      ;(ctx.saplings??=[]).push([x,z,.698+(u%3)*.044,u<31?'ginkgo':'plane'])
    }
  }
}

// Low planting on the uphill edge of each diagonal. Stop at crossings,
// grilles and tree trunks. No new kerbs across the wheelchair routes.
export function borderHedges(ctx){
  const {site,b}=ctx
  for(const {edge,len,flower} of ctx.labBorders){
    let head=null
    const n=Math.ceil(len/.43),pitch=len/n
    for(let i=0;i<=n;i++){
      const u=i*pitch-len*.5
      if(i<n&&site.clear(...edge(u,0),.81)){
        head??=u
        continue
      }
      if(head===null)continue
      const w=u-head-pitch,f=edge.sub((u+head-pitch)*.5,0)
      head=null
      if(w<2.56)continue
      const h=site.elevation(f.x,f.z),rise=flower==='lime'?.317:.426
      b.cub(f,0,h-.023,0,w,.102,.793,0x675539,M.gravel)
      for(const side of [-1,1])b.cub(f,0,h+.008,side*.411,w,.085,.052,0x857560,M.rock)
      ctx.beds.push({f,w,d:.912,h:h+.028,rise,flower})
      for(const side of [-1,1]){
        const p=f(side*(w*.5-.354),0)
        ctx.topiary.push([...p,h+.361,.655,.64])
      }
      site.block(f.x,f.z,w,.89,f.a,'hedge',h+rise+.05)
    }
  }
}
