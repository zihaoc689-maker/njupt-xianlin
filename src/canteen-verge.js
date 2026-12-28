import {chain} from './route-profile.js'
import {M} from './mesh.js'
import {middle,dist,rng,lerp,contains} from './math.js'
import {curbing} from './service-garden.js'
import {border,topiary} from './topiary.js'
import {shopLight} from './arcade-light.js'
import {sharedCycle} from './shared-cycles.js'
import {firePlug} from './ju-verge.js'
import {windblown} from './roadside.js'

function cloth(ctx,east){
  const {site,b}=ctx
  const a=east(89.124,-8.226)(),c=east(107.375,-8.226)()
  const f=middle(a,c),w=dist(a,c)
  shopLight(site,f.sub(0,.372),w,2.117,4.04,[.94,.864,.712])
  const tex=b.atlas.draw('east:law-banner',1146,98,(p,W,H)=>{
    const bg=p.createLinearGradient(0,0,0,H)
    bg.addColorStop(0,'#a5263b');bg.addColorStop(.14,'#ba3043')
    bg.addColorStop(.65,'#b3283a');bg.addColorStop(1,'#9e2332')
    p.fillStyle=bg;p.fillRect(0,0,W,H)
    p.fillStyle='#ed8a77';p.fillRect(0,3,W,1);p.fillRect(0,H-5,W,1)
    p.font='bold 33px "Microsoft YaHei",sans-serif'
    p.textAlign='center';p.textBaseline='middle';p.fillStyle='#fff0db'
    p.fillText('推动习近平法治思想深入人心，大力弘扬宪法精神，助力建设更高水平的法治中国、平安中国',W/2,45,W-37)
  })
  // Tension at four corners with a shallow sag and small transverse
  // ripples. The picture is legible from the road, without adding an
  // invented sponsor in the small, unreadable lower-right corner.
  const point=(u,v)=>{
    const h=Math.sin(Math.PI*u)
    const wave=(.049*Math.sin(21*u+.73*v)+.021*Math.sin(52*u-v*2))*h
    const [x,z]=f((u-.5)*(w-.211),wave+.06*h*(1-v))
    return [x,1.366+1.096*v-.152*h+.023*Math.sin(13*u)*h+.586*wave,z]
  }
  const U=u=>lerp(tex[0],tex[2],u),V=v=>lerp(tex[1],tex[5],v)
  for(let i=0;i<48;i++)for(let j=0;j<4;j++){
    const u=i/48,l=(i+1)/48,v=j*.25,t=v+.25
    b.quad(point(u,v),point(l,v),point(l,t),point(u,t),0xffffff,M.mural,
      [U(u),V(v),U(l),V(v),U(l),V(t),U(u),V(t)])
  }
  for(let side of [-1,1]){
    const [x,z]=f(side*w/2,0),metal=0xa6a098
    b.post(x,z,-.184,2.527,.032,metal,8,.021,M.metal)
    b.post(x,z,2.507,2.554,.045,0x846847,8,.037,M.metal)
    for(let v of [0,1]){
      const y=1.366+1.096*v
      b.rod([x,y+.015,z],point((side+1)/2,v),.008,0xeee2b9,5)
      b.post(x,z,y-.027,y+.044,.044,0x895446,6,.044,M.canvas)
    }
    site.southRide.furniture.push(site.pole(x,z,.047,'prop',2.545))
  }
  // The winter hedge is behind the trunk line. Leave a pocket by
  // the banner's north end for the two orange baskets.
  const h=middle(east(86.161,-10.331)(),east(104.051,-10.331)())
  topiary(ctx,h,-.127,17.963,1.694,1.544,'laurel')
  site.southRide.plantings.push(site.block(...h(),17.946,1.603,h.a,'hedge',1.41))
}

// The illuminated opening just past the parked bicycles in the final
// turn of the night walk. The laurel screen follows both sides of
// the mouth, then opens out where the path meets the older trees.
function groveWalk(ctx,east){
  const {b,site}=ctx,R=site.southRide
  const along=chain(site.canteenGrove.path),r=rng(94718)
  // Cooler spill from the open forecourt falls across the crossing.
  // Its direction also anchors the walking shadows to the illuminated side.
  shopLight(site,east(106.659,-3.442),10.29,7.376,6.113,[.289,.309,.342],.026)
  for(const [t,angle] of [[105.444,.147],[106.279,.209]]){
    const f=east(t,-8.725).sub(0,0,Math.PI+angle),size=.952,y=site.floor(...f())
    sharedCycle(ctx,f,y,size,1)
    const body=site.block(...f(),.537,1.565,f.a,'prop',y+1.078)
    R.cycles.push({f,body,id:1,onRoad:false,y,size})
  }
  // Back of the crossing plate beside the far edge of the zebra.
  const sign=east(113.328,-8.611).sub(0,0,-1.418)
  b.post(...sign(),-.194,2.713,.052,0x9b9e9a,10,.047,M.metal)
  for(const y of [.33,.86,1.39])b.post(...sign(),y,y+.291,.054,0xe7e2da,8,.053,M.paint)
  b.cub(sign,0,2.351,0,.629,.639,.04,0xb5b5ac,M.metal)
  b.cub(sign,0,2.347,.027,.596,.604,.021,0x264a83,M.paint)
  const p=(u,h)=>{const [x,z]=sign(u,.041);return [x,h,z]}
  b.tri(p(-.246,2.168),p(.246,2.168),p(0,2.594),0xf5f2e9,M.paint)
  for(const y of [2.182,2.502]){
    b.cub(sign,0,y,-.044,.552,.03,.044,0x888e90,M.metal)
    b.post(...sign(),y-.02,y+.024,.071,0x656867,8,.065,M.metal)
  }
  R.furniture.push(site.pole(...sign(),.066,'prop',2.751))
  const trunks=[[107.629,-8.935,.833],[111.407,-8.879,.729],[115.544,-9.416,.859]]
  site.canteenGrove.trunks=trunks.map(([u,v,k])=>[...east(u,v)(),k,'camphor'])
  // Short boxwood ribs on the shaded side give way to taller,
  // round-topped evergreens. Keep each footprint outside the kerb.
  for(const side of [-1,1]){
    const a=side===1?3.08:2.39
    const cuts=along.cuts(a,side===1?28.5:23.19)
    for(let i=1;i<cuts.length;i++){
      const p=along(cuts[i-1],side*2.187),q=along(cuts[i],side*2.187)
      const height=side===1?2.16:2.441
      border(ctx,p(),q(),-.124,1.29,height,'laurel')
    }
    for(let d=a;d<25;d+=r(1.356,2.412)){
      const oak=along(d,side*r(2.962,3.461))
      topiary(ctx,oak,r(-.17,.022),r(2.364,3.732),r(2.133,2.693),r(3.662,5.275),'laurel',true)
    }
    for(let d=5;d<56;d+=r(6.46,8.857)){
      const f=along(d,r(3.652,5.14)*side)
      if(site.clear(...f(),.715))R.trees.push([...f(),r(.93,1.217),'camphor'])
    }
    // Stone edge strips, sawn joints and fallen leaves follow the
    // offset at every bend. Stop clear of the curved lake promenade.
    const edge=along.cuts(.645,along.lengthM-3.778)
    for(let i=1;i<edge.length;i++){
      const p=edge[i-1],q=edge[i],n=Math.ceil((q-p)/1.356)
      for(let j=0;j<n;j++){
        const a=along(lerp(p,q,j/n)+.006,side*1.254)()
        const c=along(lerp(p,q,(j+1)/n)-.006,side*1.254)()
        b.beam(a,c,-.067,.111,.139,j%4===1?0x989282:0xb1aa9f,M.curb)
      }
    }
    for(let k=0;k<87;k++){
      const g=along(r(.992,along.lengthM-3.743),side*r(.828,1.108)).sub(0,0,r(0,6.28))
      windblown(ctx,g,-.0343,k,r(.73,1.195))
    }
  }
  const lamps=site.canteenGrove.lamps=[]
  for(const [d,v] of [[14.283,-1.484],[24.372,-1.484],[35.13,-1.591],[49.71,1.57]]){
    const f=along(d,v),[x,z]=f(),lamp=along(d,v*.472)
    const metal=0x454e4b,silver=0x96a09a
    b.post(x,z,-.168,.294,.154,metal,10,.134,M.metal)
    b.post(x,z,.29,3.837,.077,silver,12,.048,M.metal)
    for(const y of [.26,.36,3.45,3.792])b.post(x,z,y,y+.05,y<.3?.152:.085,metal,10,.08,M.metal)
    b.cub(f,0,3.778,-v*.251,.086,.094,Math.abs(v*.59),metal,M.metal)
    b.cub(lamp,0,3.743,0,.345,.123,.57,metal,M.metal)
    b.cub(lamp,0,3.664,0,.285,.049,.488,0xffebbf,M.light)
    for(let k=-3;k<=3;k++)b.cub(lamp,0,3.809,k*.066,.302,.027,.02,silver,M.metal)
    lamps.push(site.pole(x,z,.137,'light',3.84))
    site.lights.push({x:lamp.x,z:lamp.z,r:6.161,y:3.666,strength:.455})
    if(d<30)shopLight(site,lamp,.44,5.901,5.901,[1.117,1.106,.744],.258)
  }
}

// Filleted curb drops at the mouth of the side walk and the two
// forecourts. A fan of concrete fills just the inside of the radius.
function throat(ctx,d,w,r,depth,lane=null){
  const {b,site}=ctx,g=site.southRide.east(d),y=lane?-.008:.003
  const inner=5.171,far=inner+depth
  // Join the centre and BOTH edges of the skew path exactly where
  // the short apron ends. Its width is measured normal to the path.
  let offset=0,span=w
  if(lane){
    const [[a,u],[c,v]]=lane.path.slice(0,2).map(p=>g.local(...p))
    const skew=(c-a)/(v-u)
    offset=a+(far-u)*skew
    span=lane.width*Math.hypot(1,skew)
  }
  const edgeAt=(s,t)=>s*w*.5+(offset+s*(span-w)*.5)*t/depth
  const base=(x,z)=>{const [u,v]=g(x,z);return [u,y,v]}
  const ink=0xa2a2a1
  const right=base(w/2,inner),left=base(-w/2,inner)
  b.quad(left,base(edgeAt(-1,depth),far),base(edgeAt(1,depth),far),right,ink,M.asphalt,[0,0,0,depth,1,depth,1,0])
  const pad=g.sub(offset*.5,(inner+far)*.5)
  const pavement=site.platform(...pad(),Math.max(w,span)+Math.abs(offset),depth,g.a,.001)
  if(!lane)site.southRide.diningDrive=pavement
  pavement.profile=(x,z)=>{
    const [u,v]=g.local(x,z),t=v-inner
    if(t<0||t>depth||u<edgeAt(-1,t)||u>edgeAt(1,t))return -.116
    return lane?.001:y
  }
  for(let s of [-1,1]){
    let last
    for(let i=0;i<=10;i++){
      const a=i*Math.PI/20
      const t=r*(1-Math.cos(a))
      const p=base(edgeAt(s,t)+s*r*(1-Math.sin(a)),inner+t)
      if(last){
        const edge=s>0?right:left
        b.tri(edge,s>0?p:last,s>0?last:p,ink,M.asphalt,1,[0,0,.13,1,0,1])
        curbing(b,[last[0],last[2]],[p[0],p[2]],.019+.052*(i/10)**1.64,.165)
      }
      last=p
    }
    if(lane){
      const to=base(edgeAt(s,depth),far)
      if(lane===site.canteenNorthLane&&s===-1){
        const at=t=>g(edgeAt(s,t),inner+t)
        curbing(b,[last[0],last[2]],at(3.158),.069,.157)
        curbing(b,at(5.963),[to[0],to[2]],.069,.157)
      }else curbing(b,[last[0],last[2]],[to[0],to[2]],.069,.157)
    }
  }
}

// The paved strips extend through the empty ends of the cycle racks.
// Continue them between the racks to the footway, keeping the transverse
// aisles and driveways open on the existing ground profile.
function links(ctx,east){
  const {site,b}=ctx
  function patch(a,d,v0,v1,y=.028,material=M.herringbone,tint=0xb7a894){
    const ts=east.cuts(a,d)
    for(let i=1;i<ts.length;i++){
      const l=ts[i-1],r=ts[i]
      const p=east(l,v0)(),q=east(l,v1)(),u=east(r,v1)(),v=east(r,v0)()
      const top=([x,z])=>[x,y,z],bottom=([x,z])=>[x,-.136,z]
      const g=middle(east(l,(v0+v1)/2)(),east(r,(v0+v1)/2)())
      const w=dist(p,v),h=v1-v0
      b.quad(top(p),top(q),top(u),top(v),tint,material,[l,0,l,h,r,h,r,0])
      for(let [s,t] of [[p,q],[q,u],[u,v],[v,p]])
        b.quad(top(s),bottom(s),bottom(t),top(t),0xaaa394,M.granite)
      site.platform(...g(),w,h,g.a,y)
    }
  }
  patch(63.112,77.234,7.893,10.63)
  patch(77.208,98.882,7.893,10.276,.032)
  patch(98.86,104.638,7.891,13.257,.016)
  patch(114.038,123.56,7.892,12.66,.021)
  patch(123.528,158.165,7.874,11.96,.024)
  patch(158.162,163.106,7.874,11.517,.022)
  patch(157.924,160.722,11.456,13.314,.019,M.roadSlab,0x939797)
  // There are two parallel paths at the last bend. A narrow strip of
  // charcoal pavers connects the cycle racks to the canteen crossing.
  patch(114.043,160.328,10.247,11.381,.066,M.herringbone,0x575858)
  patch(146.935,151.798,11.884,12.621,.019)
  // Keep the tree row out of each aisle. Its far end follows the
  // curving edge of the shopping walk, not a constant offset.
  const R=site.southRide
  const edge=d=>{
    let l=11,r=21.62
    for(let j=0;j<12;j++){
      const v=(l+r)*.5,[x,z]=east(d,v)()
      if(site.roads.at(x,z).some(seg=>seg.road===site.meilanWalk&&site.fromEdge(x,z,seg)<=0))r=v
      else l=v
    }
    return r
  }
  R.meilanLinks=[]
  const pads=R.pads.filter(p=>!p.side&&p.start>164&&p.end<421).sort((a,b)=>a.start-b.start)
  for(let i=1;i<pads.length;i++){
    const l=pads[i-1].end,r=pads[i].start
    if(r-l<1.5||r-l>2.7)continue
    const out=Math.max(edge(l),edge(r))+.131
    patch(l-.021,r+.021,7.892,out,.027)
    R.meilanLinks.push({l,r,out})
  }
  // A narrow planted return matches the road-facing
  // end of the service garden, before the lane to the residence halls.
  for(let [l,r,v,w] of [[63.532,67.63,11.282,1.216],[69.754,74.872,11.729,1.542],
    [161.368,163.298,11.991,.959]]){
    const a=east(l,v)(),p=east(r,v)(),g=middle(a,p),len=dist(a,p)
    curbing(b,g(-len/2,-w*.5),g(len/2,-w*.5),.098,.143)
    curbing(b,g(len/2,-w*.5),g(len/2,w*.5),.089,.143)
    curbing(b,g(-len/2,-w*.5),g(-len/2,w*.5),.089,.143)
    topiary(ctx,g,-.096,len-.04,w,.911,'privet')
    site.southRide.plantings.push(site.block(...g(),len,w,g.a,'hedge',.78))
  }
}

// At the bulletin board the film turns west down the service lane
// and only then bends onto the narrower strip behind the bicycles.
// Two tangential curb returns take up the angle between the two streets.
function bulletinTurn(ctx,east){
  const {b,site}=ctx,g=east(166),at=(u,v,y)=>{const [x,z]=g(u,v);return [x,y,z]}
  const top=(a,d,w,z,y,c,k)=>{
    b.quad(at(a,w,y),at(a,z,y),at(d,z,y),at(d,w,y),c,k,[a,w,a,z,d,z,d,w])
    site.platform(...g((a+d)*.5,(w+z)*.5),d-a,z-w,g.a,y)
  }
  top(-3.041,.774,7.829,13.784,.014,0x9a9b9b,M.roadSlab)
  top(-5.463,-2.899,11.415,13.743,.012,0xa49f94,M.roadSlab)
  const p=east(160.327,10.247)(),q=east(160.327,11.381)()
  const blend=(a,b,c,d,t)=>{
    const l=1-t
    return a.map((x,i)=>x*l*l*l+3*l*l*t*b[i]+3*l*t*t*c[i]+t*t*t*d[i])
  }
  const point=([x,z],y)=>[x,y,z]
  const slope=([x,z])=>.033-.00578*g.local(x,z)[0]
  const inside=[p],outside=[q]
  let inner=p,outer=q
  for(let i=1;i<=22;i++){
    const t=i/22
    const a=blend(p,g(-1.281,10.197),g(-.171,9.249),g(.257,8.324),t)
    const d=blend(q,g(-2.238,11.333),g(-.194,11.819),g(-.188,11.139),t)
    b.quad(point(inner,slope(inner)),point(outer,slope(outer)),point(d,slope(d)),point(a,slope(a)),
      0x5e5f5d,M.herringbone,[(i-1)*.244,0,(i-1)*.244,1.24,i*.244,1.24,i*.244,0])
    curbing(b,inner,a,.078-.04*t,.128)
    if(i>13)curbing(b,outer,d,.076-.038*t,.136)
    inside.push(a);outside.push(d)
    inner=a;outer=d
  }
  // Share a single continuous slope with the collision surface. Separate
  // rectangular steps leave small gaps along the outside of a bend.
  const rim=inside.concat(outside.reverse())
  const slab=site.platform(...g(-2.701,10.251),6.938,4.526,g.a,.066)
  slab.profile=(x,z)=>contains(rim,x,z)?slope([x,z]):-.116
  // The rectangular inlet on the left of the return and the circular
  // access cover are just proud of the concrete.
  const drain=g.sub(-1.117,12.366,.186)
  b.cub(drain,0,.022,0,.602,.016,.457,0x55534e,M.metal)
  b.cub(drain,0,.034,0,.556,.014,.414,0x2e2f2d,M.matte)
  for(let i=-4;i<=4;i++)b.cub(drain,i*.057,.045,0,.032,.012,.406,0x716f62,M.metal)
  b.cub(drain,0,.045,0,.537,.014,.038,0x848377,M.metal)
  // Two concrete covers with cast rims and lifting slots sit side by
  // side on the service lane, upstream of the rectangular grate.
  for(const [u,v,turn] of [[-.267,15.543,.274],[2.072,15.218,-.517]]){
    const f=g.sub(u,v,turn),y=site.floor(...f())
    b.post(...f(),y-.055,y+.009,.366,0x7a7972,36,.343,M.concrete)
    b.post(...f(),y+.008,y+.013,.329,0x393b3a,36,.329,M.metal)
    b.post(...f(),y+.012,y+.017,.306,0x979489,36,.306,M.concrete)
    for(const s of [-1,1])b.cub(f,.252*s,y+.018,0,.038,.007,.096,0x313233,M.matte)
  }
  // Turn the clipped end of the hedge towards the grate, keeping its
  // radius and coping inside the island between both walkways.
  const arc=[[-2.689,12.471],[-2.284,12.408],[-1.95,12.223],[-1.766,11.943],[-1.698,11.55]]
  for(let i=1;i<arc.length;i++)curbing(b,g(...arc[i-1]),g(...arc[i]),.119,.124)
  curbing(b,g(-1.698,11.55),g(-2.796,11.516),.111,.098)
  const tip=g.sub(-2.295,11.939)
  topiary(ctx,tip,.022,1.002,.718,.749,'privet')
  site.southRide.plantings.push(site.block(...tip(),.771,.646,g.a,'hedge',.77))
  const f=g.sub(5.147,11.866,1.235)
  b.cub(f,0,-.062,0,2.768,.147,2.274,0x7b7971,M.concrete)
  b.floor(f.x,.016,f.z,2.769,2.274,0x7f7d75,f.a,M.herringbone)
  site.platform(...f(),2.769,2.274,f.a,.016)
  site.southRide.turnPad=f
  for(const side of [-1,1])b.cub(f,1.333*side,.019,0,.044,.005,2.037,0xcfcbbd,M.stripe)
  b.cub(f,0,.019,-1.012,2.703,.005,.048,0xd4cfc1,M.stripe)
  curbing(b,f(-1.38,1.113),f(1.38,1.113),.081,.137)
}

function winterBeds(ctx,east,tree){
  const {b,site}=ctx,r=rng(74211)
  for(const [a,d,x,w] of [[77.622,99.031,12.722,3.319],[123.543,147.041,11.733,.67],
    [133.367,145.672,20.481,3.325],[151.789,158.031,11.733,.681]]){
    const p=east(a,x)(),q=east(d,x)(),g=middle(p,q),len=dist(p,q)
    const y=-.022
    b.cub(g,0,y-.09,0,len,.181,w,0x8f8855,M.winterSward)
    site.platform(...g(),len,w,g.a,y)
    for(let s of [-1,1]){
      curbing(b,g(-len/2,s*w/2),g(len/2,s*w/2),.042,.107)
      curbing(b,g(s*len/2,-w/2),g(s*len/2,w/2),.042,.103)
    }
    for(let i=0;i<len*2.43;i++){
      const u=r(-len*.5+.42,len*.5-.42)
      const leaf=g.sub(u,r(-w*.397,w*.397),r(-.357,.412))
      windblown(ctx,leaf,y+.002,i,r(.682,1.026))
    }
    if(x>20){
      for(let u of [-4.14,.41,4.483])tree(ctx,g.sub(u,.239,r(0,6.28)),r(.981,1.125),true)
      topiary(ctx,g.sub(0,-1.114),y,len-.368,.889,.812,'privet')
      site.southRide.plantings.push(site.block(...g(0,-1.114),len-.368,.889,g.a,'hedge',.803))
    }
    if(x<12)for(let u=-len/2+2;u<len*.5;u+=5.7)
      tree(ctx,g.sub(u,.009,r(0,6.28)),r(.885,1.14),true)
  }
}

export function canteenVerge(ctx,tree){
  const {site}=ctx,{east}=site.southRide
  cloth(ctx,east)
  groveWalk(ctx,east)
  links(ctx,east)
  throat(ctx,61.311,3.53,1.503,7.093,site.canteenSouthLane)
  throat(ctx,109.565,7.924,1.612,5.603)
  // The apron between the dropped curb and steps is flush with the
  // street. Continue the asphalt under the projector and cycle turn.
  const apron=east(109.525,13.159)
  const drive=site.southRide.diningApron=site.plaza(...apron(),10.12,5.179,apron.a,'forecourt')
  drive.draw=b=>b.floor(apron.x,-.002,apron.z,10.12,5.179,0x9d9d9c,apron.a,M.asphalt,[0,0,1,0,1,5.179,0,5.179])
  site.platform(...apron(),10.12,5.179,apron.a,.002)
  throat(ctx,168.692,3.617,1.201,8.153,site.canteenNorthLane)
  bulletinTurn(ctx,east)
  winterBeds(ctx,east,tree)
  // The red standpipes sit beyond the opening in the hedge.
  for(const t of [150.24,151.202])firePlug(ctx,east(t,11.758))
  const r=rng(371287)
  for(let i=0;i<153;i++){
    const u=r(114.77,159.93),v=i%4===0?r(10.36,11.231):r(11.155,11.343)
    const f=east(u,v).sub(0,0,r(-3.12,3.12))
    windblown(ctx,f,.069,i,r(.607,1.186))
  }
}
