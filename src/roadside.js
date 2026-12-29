import {middle,TAU,rng,frame,dist} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'

// Leaf blades have a raised rib and two turned edges. Clusters sit almost
// flat in the rain channel or on the peripheral course of the footway.
export function leaves(b,variant,slope=0){
  const r=rng(7013+variant*267),n=[5,3,7,2][variant]
  const dry=[0xb49749,0x95703d,0xbeb668,0x728535,0x968535,0xbf7944,0x75803d,0xa89451]
  for(let i=0;i<n;i++){
    const a=r(0,TAU),x=r(-.439,.439),z=r(-.075,.075),f=frame(x,z,a)
    const tint=dry[Math.floor(r(0,dry.length))],l=r(.058,.129),w=l*r(.169,.338),y=r(0,.003)
    const p=(u,v,h)=>{const [x,z]=f(u*w,v*l);return [x,h+y+slope*x,z]}
    const root=p(0,-.47,.003),rib=p(0,-.023,.009),tip=p(.08,.53,.004)
    for(const s of [-1,1]){
      const shoulder=p(s*.914,-.219,.002),edge=p(s,.079,.001)
      b.tri(root,rib,shoulder,tint,0,s<0?.89:1)
      b.tri(rib,edge,shoulder,tint,0,s<0?.95:1.16)
      b.tri(rib,tip,edge,tint,0,s<0?.875:1.09)
    }
    b.tri(p(-.068,-.45,.003),p(.061,-.46,.003),p(-.062,-.76,.005),0x7f662e)
  }
}

export function curbFall(ctx){
  const r=rng(12674)
  for(const road of ctx.site.streets){
    if(road.type==='bridge'||road.type==='round')continue
    for(const {side,strip} of road.walks||[])for(let i=1;i<strip.length;i++){
      const p=strip[i-1],q=strip[i]
      if(p.level<.999||q.level<.999||r()>.328||dist(p.a,q.a)<.81)continue
      const f=middle(p.a,q.a),v=Math.floor(r(0,4)),s=r(.68,1.16)
      const edge=r()>.29
      const g=f.sub(0,side*(edge?-.154:r(.366,.659)),r()<.5?0:Math.PI)
      if(ctx.site.blocked(g.x,g.z,.312))continue
      place(ctx,'windfall-'+v,g,edge?.008:.09,b=>leaves(b,v),24,s,1,s,false)
      if(r()<.153){
        const dry=f.sub(.36,-side*r(.71,1.308),r(-.921,.921))
        place(ctx,'windfall-3',dry,.002,b=>leaves(b,3),22,.87,1,1,false)
      }
    }
  }
}

export function tripod(b){
  // Three bamboo stays meet a padded band around the whitewashed trunk.
  const joint=0x58493a
  for(let i=0;i<3;i++){
    const f=frame(0,0,i*TAU/3)
    const at=(t,u=0)=>{
      const [x,z]=f(u,.726-.586*t)
      return [x,-.102+1.573*t,z]
    }
    b.rod(at(0),at(1),.033,0xad8857,8,.031,M.wood)
    for(const t of [.183,.392,.617,.824]){
      b.rod(at(t),at(t+.012),.035,0x8c6639,8,.035,M.wood,false)
    }
    b.rod(at(.912),at(.982),.037,joint,8,.037)
    for(let j=0;j<3;j++){
      const t=.926+j*.019
      b.rod(at(t,-.101),at(t,.102),.01,0x96805e,6)
    }
  }
  b.post(0,0,1.32,1.458,.171,joint,12,.17,M.wood)
  for(const h of [1.329,1.39,1.441])b.post(0,0,h,h+.013,.177,0x9f8766,12,.177,M.wood)
}
export function treeStays(ctx){
  const {site}=ctx,r=rng(8754)
  for(const t of site.treeMap){
    if(t.s>.804||!['ginkgo','plane','camphor'].includes(t.species))continue
    if(t.species!=='ginkgo'&&r()>.282)continue
    if(site.roadAt(t.x,t.z,.975)||site.outerRoadAt(t.x,t.z,1.03)||t.y>.02)continue
    const f=frame(t.x,t.z,t.a)
    const points=[0,1,2].map(i=>f.sub(0,0,i*TAU/3)(0,.689))
    if(points.some(p=>!site.valid(...p,.277)||site.floor(...p)>-.081))continue
    place(ctx,'tree-stays',f,t.y-.116,tripod,53)
    for(const p of points)site.pole(...p,.079,'prop',.82)
  }
}

// A dry plane leaf is about the width of a hand. A cupped, five-pointed
// blade catches side light on the ridges and casts a short stem silhouette.
function blade(b,key){
  const r=rng(2967*(1+key))
  const ochre=[0x927140,0xb97839,0x845234,0xb4a177,0x835d40,0xbb8c58][key]
  const curl=r(-.16,.16)
  const p=(u,v,y)=>[u*.078,.0013+.06*y+Math.max(0,curl*u)*.092,(v-.226)*.077]
  const root=p(0,-.267,.011)
  for(const s of [-1,1]){
    const profile=[[0,1.243,.083],[.227,.683,.129],[.341,.789,.226],[.315,.318,.094],
      [.868,.694,.324],[.805,.396,.108],[1.086,.391,.186],[.538,.048,.044],
      [.884,-.082,.158],[.761,-.223,.231],[.778,-.488,.372],[.354,-.344,.074],[.194,-.379,.016]]
    let start
    for(let i=0;i<profile.length;i++){
      const [x,z,h]=profile[i]
      const end=p(s*x*r(.883,1.08),z*r(.947,1.12),h*r(.63,1.45))
      if(i)b.tri(root,start,end,ochre,0,r(.658,1.135))
      start=end
    }
  }
  b.tri(root,p(.044,-.185,.043),p(.049,-.983,.032),0x774229)
}
export function windblown(ctx,g,y,n,scale=1){
  const key=n%6
  place(ctx,'plane-leaf:'+key,g,y,b=>blade(b,key),27,scale,scale,scale,false)
}

// Groups of bent blades along the stone edging. Use the existing grass
// finish so the cut tips dry out in the same season as the lawn.
function tuft(b){
  const r=rng(2174)
  for(let j=0;j<19;j++){
    const a=r(0,TAU),x=r(-.139,.139),z=r(-.088,.088)
    const w=r(.006,.017),dx=Math.cos(a),dz=Math.sin(a)
    const y=r(.034,.138),arc=r(.016,.126)
    const p=(t,k)=>[x+k*w*dz+arc*dx*t*t,y*(1.71*t-.71*t*t)-.027,z-k*w*dx+arc*dz*t*t]
    const c=[0x678834,0x96a456,0x98a968,0x889442][j%4]
    const a1=p(.414,-.581),a2=p(.414,.581)
    b.quad(p(0,-1),p(0,1),a2,a1,c,M.blade,[0,0,1,0,1,.6,0,.6])
    b.tri(a1,a2,p(1,0),c,M.blade,1,[0,.6,1,.6,.48,1])
  }
}
export function vergeTuft(ctx,g,y,s=1){
  place(ctx,'grass:tuft',g,y,tuft,34,s,s,s,false)
}

