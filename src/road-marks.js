import {dist,middle,TAU} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {parkedCar} from './vehicles.js'

const yellow=0xf3d165,white=0xeeeada
const xyz=(p,y)=>[p[0],y,p[1]]
export function stripe(b,p,q,w,c=white,y=.017){
  const f=middle(p,q)
  b.floor(f.x,y,f.z,dist(p,q),w,c,f.a,M.stripe)
}
export function line(b,at,a,d,v,w,c,y=.018){
  const cuts=at.cuts(a,d)
  const pair=t=>[-.5,.5].map(s=>xyz(at(t,v+s*w)(),y))
  for(let i=1;i<cuts.length;i++){
    const [p,q]=pair(cuts[i-1]),[k,j]=pair(cuts[i])
    b.quad(p,q,j,k,c,M.stripe)
  }
}
export function hatch(b,at,side,d,end){
  const p=(t,y)=>at(t,side*y)()
  for(const t of [d,end])stripe(b,p(t,3.927),p(t,6.02),.109,yellow)
  for(const y of [3.974,5.978])line(b,at,d,end,y*side,.102,yellow)
  for(let u=d-1.98;u<end;u+=1.164){
    const a=Math.max(u,d),e=Math.min(u+2,end)
    if(e-a>.147)stripe(b,p(a,3.976+a-u),p(e,3.976+e-u),.095,yellow)
  }
}
export function arrow(b,f,L=4.48,y=.019){
  const p=(x,z)=>xyz(f(x*L,z*L),y)
  b.quad(p(-.5,-.031),p(-.5,.031),p(.204,.031),p(.204,-.031),white,M.stripe)
  b.tri(p(.128,-.148),p(.128,.148),p(.5,0),white,M.stripe)
}
export function diamond(b,f){
  for(const x of [-1,1])for(const v of [-1,1])
    stripe(b,f(x*1.372,0),f(0,.722*v),.119)
}
export function caution(b,f){
  const uv=b.atlas.text('车让人',{size:47,space:.48,bold:800})
  b.floor(f.x,.018,f.z,3.91,1.192,white,f.a-Math.PI/2,M.sign,uv)
}

// Each interlocking rubber segment has a rounded profile, countersunk bolt
// sockets and reflective inlays on both slopes. No invisible solid across a lane.
export function speedPad(b,f){
  const ends=[[-.183,.006],[-.137,.02],[-.063,.034],[.063,.034],[.137,.02],[.183,.006]]
  const a=(k,z)=>[ends[k][0],ends[k][1],z]
  for(let i=1;i<ends.length;i++){
    for(const [l,r,c] of [[-.502,-.003,0x414342],[.003,.502,0xcaa346]]){
      b.quad(a(i-1,l),a(i-1,r),a(i,r),a(i,l),c,M.matte)
      for(const s of [l,r])b.quad(a(i-1,s),a(i,s),[ends[i][0],.002,s],[ends[i-1][0],.002,s],0x393934)
    }
  }
  for(const z of [-.25,.25]){
    for(const x of [-.09,.09]){
      const tint=z<0?0x272b2d:0xc09438
      b.box(x,.029,z,.044,.005,.321,tint)
      b.box(x,.031,z,.03,.006,.258,z<0?0x838688:0xfbe17b,0,M.panel)
    }
    for(const s of [-1,1]){
      b.post(0,z+s*.163,.034,.035,.021,0x343230,8)
      b.post(0,z+s*.163,.035,.037,.012,0x9c9c93,6,.012,M.metal)
    }
  }
}
// The rubber pads on the west route carry a matrix of three recessed
// yellow reflectors per strip. The curved top and end plates follow the tyre.
function studdedPad(b,f){
  const levels=[[-.222,.005],[-.159,.026],[-.079,.038],[.079,.038],[.159,.026],[.222,.005]]
  for(let j=0;j<5;j++){
    const [l,y]=levels[j],[r,h]=levels[j+1],tint=j%2?0x353738:0x434344
    const p=(w,z,d=0)=>[l+(r-l)*w,y+(h-y)*w+d,z]
    b.quad(p(0,-.493),p(0,.493),p(1,.493),p(1,-.493),tint,M.matte)
    for(let s of [-.493,.493])b.quad(p(0,s),p(1,s),[r,.001,s],[l,.001,s],0x1f2426,M.matte)
    if(!j||j===4)continue
    for(let z of [-.324,0,.324]){
      const panel=(a,c,d,color,style)=>b.quad(p(a,z-c,d),p(a,z+c,d),p(1-a,z+c,d),p(1-a,z-c,d),color,style)
      panel(.052,.091,.001,0x1c2326,M.matte)
      panel(.103,.072,.002,0xdca535,M.paint)
      panel(.172,.061,.0025,0xf2cc4c,M.paint)
    }
  }
  for(let s of [-1,1])for(let z of [-.453,.453]){
    const x=.112*s
    b.post(x,z,.034,.036,.024,0x1b1c1d,9)
    b.post(x,z,.036,.038,.013,0x838788,6,.014,M.metal)
  }
}
export function slow(ctx,at,t,w,gap=0,studs=false){
  const r=ctx.site.southRide,f=at(t)
  const n=Math.round((w/2-gap)/.54),l=(w/2-gap)/n
  for(const sign of [-1,1])for(let j=0;j<n;j++){
    const g=f.sub(0,sign*(gap+(j+.5)*l))
    place(ctx,studs?'dotted-cushion':'traffic-cushion',g,0,studs?studdedPad:speedPad,96,1,1,l,false)
  }
  r.humps.push({f,w,gap})
}
export function studs(b,f,width){
  for(const u of [-.149,.149]){
    stripe(b,f(u,-width/2),f(u,width/2),.098,0xd9d4bf)
    for(let k=-width/2+.034;k<width/2;k+=.123){
      const p=f(u,k)
      b.floor(p[0],.021,p[1],.126,.068,0xf4f1de,f.a,M.stripe)
    }
  }
}

export function fenceSpan(b,f,blue=false){
  const enamel=0xf8f8ef
  for(const u of [-1.406,1.406]){
    b.cub(f,u,.034,0,.163,.069,.31,0x333739)
    b.cub(f,u,.091,0,.14,.065,.249,0x44474a,M.metal)
    b.cub(f,u,.53,0,.075,.894,.075,enamel,M.panel)
    b.cub(f,u,.96,0,.096,.058,.096,0xe3e3d8,M.metal)
    b.cub(f,u,.914,0,.079,.036,.079,0xe1b952,M.paint)
    for(const v of [-1,1])b.post(u,v*.115,.066,.081,.016,0x9d9789,6)
  }
  for(const v of [.16,.842])b.cub(f,0,v,0,2.821,.057,.046,enamel,M.panel)
  for(let j=-7;j<=7;j++){
    const x=j*.174
    b.cub(f,x,.509,0,blue?.046:.028,.665,.028,blue?0x2a5e9d:enamel,M.panel)
    b.cub(f,x,.218,0,blue?.046:.036,.073,.035,blue?0x183c7d:0xe0dfd6,M.panel)
  }
}
function drum(b){
  // Alternating squares wrap the cylinder, including the seam at the back.
  b.post(0,0,.004,.082,.305,0x4e4841,32)
  b.post(0,0,.063,.672,.294,0xf2c84d,32,.266,M.paint)
  const p=(i,j)=>{
    const a=i*TAU/64,d=.298-j*.0068
    return [Math.sin(a)*d,.146+j*.152,Math.cos(a)*d]
  }
  for(let j=0;j<3;j++)for(let k=0;k<64;k++){
    b.quad(p(k,j),p(k+1,j),p(k+1,j+1),p(k,j+1),(Math.floor(k/4)+j)%2?0xdd3247:0xfdf8e5,M.panel)
  }
  b.post(0,0,.649,.689,.28,0xd4ad49,32,.283,M.paint)
  b.post(0,0,.687,.7,.25,0xffd26c,32,.245,M.paint)
  b.post(.129,0,.69,.72,.052,0x9f7d3b)
}
export function divider(ctx,at,a,d,barrel=0){
  const r=ctx.site.southRide,n=Math.round((d-a)/2.94),step=(d-a)/n
  for(let k=0;k<n;k++){
    const p=at(a+k*step)(),q=at(a+(k+1)*step)()
    const g=middle(p,q),w=dist(p,q)
    const blue=at===r.east&&a>800||at===ctx.site.westRide.wend
    place(ctx,blue?'median-blue':'median-panel',g,0,(b,f)=>fenceSpan(b,f,blue),152,w/2.958)
    r.dividers.push(ctx.site.block(...g(),w-.05,.151,g.a,'divider',.979))
  }
  if(barrel){
    const f=at(barrel)
    place(ctx,'chequered-drum',f,0,drum,134)
    r.dividers.push(ctx.site.pole(...f(),.301,'divider',.715))
  }
}

export function decorateBays(ctx,at,side,t,cars,spacing=5.947){
  const {b,site}=ctx,r=site.southRide,onDeck=at===r.bridge
  const lineV=side*(onDeck?3.964:4.069),outerV=side*(onDeck?5.978:6.128)
  const end=t+spacing*cars.length
  line(b,at,t,end,lineV,.106,white)
  const cross=d=>stripe(b,at(d,lineV)(),at(d,outerV)(),.111)
  cross(t)
  for(const [i,parked] of cars.entries()){
    const variant=parked?.paint??parked
    const d=t+(i+.5)*spacing
    cross(d+spacing/2)
    if(variant===null)continue
    const g=at(d,(lineV+outerV)*.5)
    // Face into the direction of traffic. The underlying road grid retains
    // its surveyed curb-to-curb width for pedestrians and map rendering.
    const car=g.sub(0,0,side*Math.PI/2+(parked?.reverse||variant==='reverse'?Math.PI:0))
    const body=parkedCar(ctx,car,.004,variant)
    const road=at.road?at.road:at===r.libraryLine?r.dingSouth:onDeck?r.deck:r.main
    r.parking.push({car,body,at,d,side,variant,road})
  }
}

export function southTraffic(ctx){
  const {b,site}=ctx,{bridge,east,south,ring}=site.southRide
  line(b,bridge,40.2,193.64,0,.141,yellow)
  line(b,east,42.03,113.75,0,.145,yellow)
  for(const [a,d] of [[120.4,229.011],[235.17,298.967],[305.131,368.23],[374.56,420.964],
    [455.396,496.45],[502.87,561.491],[568.236,699.526],[712.875,823.009]]){
    line(b,east,a,d,0,.146,yellow)
  }
  // From the memorial to the northern loop, including the break at
  // Qingchun Road and the turnout opposite the Taoyuan entrance.
  for(const [a,d] of [[901.99,935.35],[950.355,1049.98],[1065.28,1173.36]])line(b,east,a,d,0,.132,yellow)
  decorateBays(ctx,east,-1,966.078,[null,null])
  decorateBays(ctx,east,-1,1007.189,[1,null],5.678)
  decorateBays(ctx,east,-1,1033.36,[null,null])
  decorateBays(ctx,east,1,1013.013,[null,null,3,null,null])
  decorateBays(ctx,east,1,1077.34,[0,1,6,0,2,null,0])
  // The service-centre court connects through here. The two former
  // slots on either side of the axis cut across its flared entrance.
  decorateBays(ctx,east,-1,1076.621,[null])
  decorateBays(ctx,east,-1,1094.462,[2,null,5,0,0])
  decorateBays(ctx,east,-1,1139.661,[null,5,null])
  const library=site.southRide.libraryLine
  decorateBays(ctx,library,-1,-36.728,[2,0,0])
  decorateBays(ctx,library,-1,11.784,[null,5,2])
  line(b,library,-51.219,37.661,0,.119,0xe8d68c)
  line(b,library,44.085,51.428,0,.119,0xe8d68c)
  for(let a of [-13.28,6.91])line(b,library,a,a+6.42,-3.946,.099)
  for(let x of [-7.24,6.88])stripe(b,library(x,-3.948)(),library(x,-5.051)(),.09,yellow)
  for(let v of [-4.984,-3.964])line(b,library,-7.24,6.88,v,.107,yellow)
  for(let j=0;j<13;j++){
    let x=-7.222+j*1.082
    stripe(b,library(x,-3.948)(),library(x+1.036,-5.011)(),.091,yellow)
  }
  arrow(b,bridge(47.4,1.918))
  hatch(b,bridge,1,39.23,43.337)
  hatch(b,bridge,-1,38.72,42.17)
  decorateBays(ctx,bridge, 1,43.337,[3,0,6,5,null])
  decorateBays(ctx,bridge,-1,42.17,[2,0,0,null,2])
  decorateBays(ctx,bridge, 1,85.61,[null,null,null])
  decorateBays(ctx,bridge,-1,85.64,[0,null,null])
  decorateBays(ctx,bridge, 1,119.6,[null,1,null])
  for(const side of [-1,1]){
    hatch(b,bridge,side,138.01,142.49)
    decorateBays(ctx,bridge,side,142.49,[null,null])
  }
  slow(ctx,bridge,79.08,12.19)
  diamond(b,bridge(178.83,2.691))
  diamond(b,bridge(193.71,2.754))
  divider(ctx,bridge,195.384,209.92,194.755)
  divider(ctx,bridge,215.782,217.468)
  slow(ctx,bridge,196.309,12.03,.199)
  arrow(b,bridge(204.499,2.847))
  caution(b,bridge(209.15,2.895))
  arrow(b,ring(127,17.16),3.88)
  arrow(b,ring(59,17.05),3.88)
  divider(ctx,south,13.06,27.88)
  divider(ctx,east,31.13,42.015,42.509)
  arrow(b,east(36.3,2.566))
  slow(ctx,east,43.17,10.037)
  decorateBays(ctx,east,-1,43.45,[0,2,1],5.648)
  // Leave the last part of the bay free beside the two hydrants.
  decorateBays(ctx,east,-1,73.68,[5,0,null,4,{paint:0,reverse:true}],5.648)
  const box=east(104.665,-5.194)
  const warn=(p,q)=>stripe(b,box(...p),box(...q),.09,yellow)
  for(let side of [-1,1]){
    warn([side*1.162,-.829],[side*1.162,.829])
    warn([-1.197,side*.81],[1.197,side*.81])
    warn([-1.157,side*.801],[1.157,-side*.801])
  }
  decorateBays(ctx,east,-1,124.07,[2])
  decorateBays(ctx,east,-1,152.2,[0,0,2,null,5,0,1,2,3,null,6,0],5.908)
  studs(b,east(78.36),10.01)
  studs(b,east(94.99),10.01)
  diamond(b,east(91.201,2.156))
  slow(ctx,east,96.326,10.09)
  caution(b,east(100.142,2.243))
  caution(b,east(117.514,-2.271).sub(0,0,Math.PI))
  slow(ctx,east,128.819,10.11)
  // Meiyuan, Lanyuan and the two approaches to Dingshan South Road.
  decorateBays(ctx,east,-1,239.711,[0,0,1,null,2],6.197)
  decorateBays(ctx,east,-1,285.32,[5],6.397)
  decorateBays(ctx,east,-1,322.91,[null,0,1,5,0,null],6.063)
  decorateBays(ctx,east,-1,379.89,[1,null,0,5,null],6.375)
  slow(ctx,east,221.713,10.096)
  diamond(b,east(225.21,2.411))
  slow(ctx,east,292.02,10.101)
  studs(b,east(295.64),10.134)
  arrow(b,east(413.21,2.607))
  caution(b,east(419.277,2.537))
  slow(ctx,east,429.185,10.037)
  slow(ctx,east,447.785,10.081)
  // Keep the openings into the northern path and both plazas unpainted.
  decorateBays(ctx,east,-1,461.342,[0,7,1,null,5],6.769)
  decorateBays(ctx,east,-1,508.633,[null,null,0,2,null,5,4],6.133)
  for(const [a,d] of [[458.595,489.736],[508.321,545.622]]){
    hatch(b,east,1,a,a+3.75);hatch(b,east,1,d-3.75,d)
    for(const v of [3.972,5.977])line(b,east,a+3.75,d-3.75,v,.109,yellow)
  }
  caution(b,east(493.044,2.237))
  caution(b,east(505.961,-2.215).sub(0,0,Math.PI))
  decorateBays(ctx,east,-1,574.237,[4,0,null,0,null,1],6.298)
  decorateBays(ctx,east,1,574.594,[0,6,1,null,0,null],6.299)
  decorateBays(ctx,east,-1,637.912,[null,2,null,null,0,null,null,5],5.969)
  decorateBays(ctx,east,1,635.76,[null,null,null,null,null,null,null],6.19)
  hatch(b,east,1,679.09,683.486)
  decorateBays(ctx,east,-1,718.122,[1],6.389)
  decorateBays(ctx,east,1,720.37,[4],6.621)
  diamond(b,east(555.47,2.37))
  studs(b,east(570.185),10.147)
  // The blue-vertical rail in front of Zhanyou Square is split at the
  // zebra crossing, unlike the all-white rail leading off the bridge.
  divider(ctx,east,822.981,839.921)
  divider(ctx,east,846.121,853.078)
  arrow(b,east(829.025,2.59))
  arrow(b,east(837.796,2.461))
  const split=east(836.968,2.461)
  stripe(b,split(.457,0),split(1.491,1.219),.266)
  const bend=split.sub(1.304,1.017,-.692),p=(a,b)=>xyz(bend(a,b),.019)
  b.tri(p(-.336,-.395),p(-.336,.395),p(.944,0),white,M.stripe)
}
