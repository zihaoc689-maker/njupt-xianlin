import {M} from './mesh.js'
import {arc,TAU} from './math.js'
import {place} from './details.js'
import {sweep} from './spline.js'

const white=0xf7f5e7,rim=0xe44a27,metal=0xa3afb1,green=0x247266,base=0x195e5b,navy=0x293d4a
const at=(g,x,y,z)=>{const [u,v]=g(x,z);return [u,y,v]}

// Parallel run-ups on the wider apron opposite the covered seats. Flush
// take-off boards and soft sand trays leave the path to each stair open.
export function longJump(ctx,field){
  const {b,site}=ctx,f=field.sub(50.431,0)
  const pad=(x,z,w,d,y,c,m=M.stripe)=>{
    const [u,v]=f(x,z)
    b.floor(u,y,v,w,d,c,f.a,m)
  }
  pad(0,0,2.684,53.332,.034,0xbf674d,M.track)
  for(let i=-1;i<=1;i++)pad(1.249*i,0,.053,53.308,.041,white)
  for(const s of [-1,1]){
    const z=s*31.297
    const pit=f.sub(0,z)
    pad(0,z,3.29,9.29,.034,0x596261,M.slate)
    for(const dir of [-1,1]){
      pad(dir*1.58,z,.104,9.281,.044,0x918e81,M.curb)
      pad(0,z+dir*4.565,3.05,.151,.045,0xafada2,M.curb)
      pad(dir*.627,s*24.844,1.194,.34,.044,0x67483f)
      pad(dir*.627,s*24.806,1.176,.218,.047,0xfff7e6,M.panel)
      pad(dir*.627,s*24.958,1.176,.071,.047,0xb03522)
      for(let j=0;j<7;j++){
        const a=s*(26.936+j)
        pad(dir*1.574,a,.112,.051,.049,white)
        for(let t=1;t<5;t++)pad(dir*1.556,a+s*t*.2,.062,.025,.049,white)
      }
      for(let i=0;i<6;i++)pad(dir*1.387,s*(24.823-i*4.88),.135,.061,.042,white)
    }
    // Low relief in the sand. UVs follow the rake direction in both pits.
    const nx=16,nz=46,w=3.052,d=8.976
    const vertex=(i,j)=>{
      const u=i/nx,v=j/nz,x=(u-.5)*w,z=(v-.5)*d
      const relief=.008*Math.sin(9*x+1.14*z)+.005*Math.sin(13*z+3.6*x)
      const heel=Math.exp(-((x-.558*s)**2*13+(z+1.74*s)**2*3.9))
      const height=.054+(relief-.008*heel)*Math.sin(v*Math.PI)*Math.sin(u*Math.PI)
      return at(pit,x,height,z)
    }
    for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){
      const l=i*w/nx,r=(i+1)*w/nx,a=j*d/nz,e=(j+1)*d/nz
      b.quad(vertex(i,j),vertex(i,j+1),vertex(i+1,j+1),vertex(i+1,j),0xd6b384, M.sand,[l,a,l,e,r,e,r,a])
    }
    site.platform(...pit(),3.272,9.273,pit.a,.049)
  }
  site.platform(...f(),2.683,53.34,f.a,.035)
}

function basket(b,f,paired=false){
  const enamel=paired?0xb1d987:0x8ad4bc
  const bar=(a,q,r,c=enamel)=>b.rod(a,q,r,c,7,r,M.metal,false)
  b.box(0,.076,2.346,.584,.158,.698,base,0,M.metal)
  b.box(0,.173,2.346,.435,.127,.464,enamel)
  if(paired){
    b.box(0,1.967,2.321,.226,3.643,.22,enamel,0,M.paint)
    b.box(0,3.314,1.407,.17,.168,1.897,enamel,0,M.metal)
    b.box(0,3.818,2.321,.246,.046,.234,0xddedcc,0,M.metal)
    for(let s of [-1,1]){
      bar([s*.064,3.81,2.32],[s*.622,3.929,.477],.032,metal)
      bar([s*.065,3.276,1.736],[s*.654,3.081,.462],.032,metal)
      bar([s*.079,2.48,2.267],[s*.079,3.271,1.354],.044)
    }
  }else{
  b.box(0,1.159,2.321,.377,2.107,.395,0x64b499,0,M.canvas)
  for(let y of [.311,1.887]){
    b.box(0,y,2.321,.387,.059,.401,base)
    b.box(0,y+.072,2.321,.39,.052,.405,white)
  }
  }
  for(let s of [-1,1]){
    for(let v of [2.082,2.584])b.post(s*.219,v,.145,.218,.035,metal,6)
    for(const u of [-1,1])for(const y of [3.191,3.817]){
      const x=s*(.602+.091*u)
      b.rod([x,y,.365],[x,y,.493],.027,metal,8,.027,M.metal)
      b.rod([x,y,.349],[x,y,.364],.017,base,6,.017,M.metal)
    }
    if(!paired){
    const p=[[s*.092,2.089,2.316],[s*.092,2.69,2.279],[s*.092,2.988,2.189],
      [s*.092,3.197,2.019],[s*.092,3.359,1.743],[s*.092,3.424,1.374],[s*.092,3.467,.52]]
    sweep(b,p,p.map(()=>.073),enamel,M.metal,8)
    bar([s*.102,2.249,2.311],[s*.092,3.438,.619],.046)
    bar([s*.097,3.396,1.581],[s*.616,3.924,.442],.035)
    bar([s*.097,3.396,1.581],[s*.654,3.087,.442],.035)
    }
    bar([s*.626,3.07,.458],[s*.626,3.941,.458],.026)
    b.box(s*.881,3.46,.403,.057,1.076,.087,white,0,M.panel)
    b.box(s*.293,3.286,.347,.049,.447,.014,white)
    b.box(s*.899,3.003,.404,.064,.212,.116,base)
  }
  for(let y of [2.954,4.004])b.box(0,y,.409,1.835,.063,.087,white)
  for(let y of [3.077,3.502])b.box(0,y,.351,.632,.051,.018,white)
  b.box(0,2.918,.406,1.846,.124,.137,enamel,0,M.canvas)
  b.box(0,3.091,.288,.217,.204,.127,rim,0,M.metal)
  b.box(0,3.043,.164,.199,.053,.239,rim,0,M.metal)
  const ring=arc(0,0,.231,31).map(([x,z])=>[x,3.05,z])
  sweep(b,ring,ring.map(()=>.014),rim,M.metal,8)
  // Each strand joins a different knot on the next band, creating a real
  // open diamond mesh. The throat is narrower than the hanging hem.
  const radii=[.228,.216,.174,.137,.134,.145,.161]
  const knot=(i,j)=>{
    const a=(i+(j%2)*.5)*TAU/12,r=radii[j]
    return [r*Math.cos(a),3.038-.073*j+.012*Math.sin(a*3)*j/6,r*Math.sin(a)]
  }
  for(let i=0;i<12;i++){
    for(let j=0;j<6;j++){
      const c=j<2?0xdc583a:j>4?0xd04734:0xf8b099
      bar(knot(i,j),knot(i,j+1),.0049,c)
      bar(knot(i,j),knot(i+(j%2?1:-1),j+1),.0049,c)
    }
    bar(knot(i,6),knot(i+1,6),.0049,white)
  }
}
export function hoop(ctx,f,paired=false){
  place(ctx,paired?'track:basket':'basket-post',f,.021,(b,g)=>basket(b,g,paired),133)
  ctx.clear.cub(f,0,3.49,.403,1.757,1.026,.039,0x8db4c5,M.clear)
  ctx.site.block(...f(0,2.318),.465,.522,f.a,'column',3.29)
}

export function tennisNet(ctx,f,y0=0){
  const {b,site}=ctx
  const height=x=>.958+.146*(x/6.08)**2
  const p=(x,y)=>at(f,x,y+y0,0)
  const n=28
  for(let i=0;i<n;i++){
    const x=(i/n-.5)*12.18,u=x+12.18/n,y=height(x),v=height(u)
    b.quad(p(x,.047),p(u,.047),p(u,v),p(x,y),0x293d41,M.wire,[4*i,0,4*i+4,0,4*i+4,9,4*i,9])
    b.rod(p(x,y),p(u,v),.024,white,6,.024,M.canvas,false)
    b.quad(p(x,y-.051),p(u,v-.051),p(u,v),p(x,y),white,M.canvas)
  }
  b.cub(f,0,y0+.5,0,.048,.933,.035,white,M.canvas)
  b.cub(f,0,y0+.048,0,12.25,.041,.029,navy)
  for(let s of [-1,1]){
    const [x,z]=f(6.1*s,0)
    b.post(x,z,y0+.016,y0+1.19,.052,green,10,.052,M.metal)
    b.post(x,z,y0+.017,y0+.105,.125,base,10,.096,M.metal)
    b.ball(x,y0+1.19,z,.058,.044,.058,metal,8,4,M.metal)
    b.cub(f,s*6.15,y0+.748,.069,.089,.174,.096,metal,M.metal)
    b.cub(f,s*6.166,y0+.674,.116,.038,.135,.131,navy,M.metal)
  }
  site.block(...f(),12.35,.073,f.a,'rail',1.23+y0)
}

export function goal(ctx,f,hand=false,portable=false){
  const {site,b}=ctx,half=portable?2.428:hand?1.54:3.717,r=portable?.031:hand?.04:.059
  const low=hand?.021:.075,high=low+(portable?1.876:hand?2:2.44)+r
  const depth=portable?1.319:hand?1.14:2.14,top=portable?.546:hand?.638:1.154
  const p=(x,y,z=0)=>at(f,x,y,z)
  const pipe=(a,q,size,c=white)=>b.rod(a,q,size,c,12,size,M.metal)
  for(const s of [-1,1]){
    const x=s*half
    if(hand){
      for(let j=0;j<10;j++)b.cub(f,x,low+.1+j*.2,0,.083,.201,.084,j%2?rim:white,M.panel)
    }else pipe(p(x,low),p(x,high),r)
    pipe(p(x,low+.038),p(x,low+.038,depth),.038,metal)
    pipe(p(x,high-.014),p(x,high-.044,top),.027)
    pipe(p(x,high-.044,top),p(x,low+.037,depth),.023,metal)
    pipe(p(x,high-.577),p(x,high-.045,top*.491),.027)
    site.block(...f(x,depth*.5),.101,depth,f.a,'rail',high)
  }
  if(hand){
    for(let i=0;i<15;i++)b.cub(f,(i-7)*.2,high,0,.201,.08,.086,i%2?rim:white,M.panel)
  }else pipe(p(-half,high),p(half,high),r)
  pipe(p(-half,high-.044,top),p(half,high-.044,top),.019)
  pipe(p(-half,low+.038,depth),p(half,low+.038,depth),.039)
  site.block(...f(0,depth),half*2+.084,.065,f.a,'rail',high)
  // Bow the net on all three sides and across the roof. Shared UVs keep
  // the knots connected at every corner, including the raked back corners.
  const n=portable?12:hand?8:16
  const node=(i,j,k)=>{
    const u=i/n*2-1,t=j/8,v=k/6
    const sag=(1-u*u)
    const a=depth-(depth-top)*t
    return p(u*(half+.141*Math.sin(v*3.1416)*Math.sin(t*3.1416)),
      low+.042+(high-low-.052)*t-(.048*v+.099*Math.sin(v*Math.PI))*t*sag,
      v*(a+.143*Math.sin(t*Math.PI)*sag))
  }
  const mat=portable?0xced0c9:hand?0xf4ede0:0xf2f4f0
  function quad(fn,I,J,width,depth){
    for(let i=0;i<I;i++)for(let j=0;j<J;j++){
      const u=i*width/I,v=j*depth/J,x=u+width/I,z=v+depth/J
      b.quad(fn(i,j),fn(i+1,j),fn(i+1,j+1),fn(i,j+1),mat,M.wire,[u,v,x,v,x,z,u,z])
    }
  }
  quad((i,j)=>node(i,j,6),n,8,n*4,20)
  quad((i,j)=>node(i,8,j),n,6,n*4,portable?5:hand?6:10)
  for(let end of [0,n])quad((i,j)=>node(end,j,i),6,8,hand||portable?9:15,20)
}

export function pennant(ctx,f){
  const {b}=ctx
  b.post(f.x,f.z,.044,1.683,.025,0xf5e9c1,8,.019,M.panel)
  b.ball(f.x,1.683,f.z,.028,.026,.028,rim,7,4)
  const tip=(i,k)=>{
    const t=i/9
    return at(f,.438*t,1.654-.299*k+t*(.028*Math.sin(5*t+k)-.077),.062*Math.sin(7*t+k*.58))
  }
  for(let j=0;j<9;j++)b.quad(tip(j,0),tip(j+1,0),tip(j+1,1),tip(j,1),j<2?0xffc541:0xdf3b23,M.canvas)
}

