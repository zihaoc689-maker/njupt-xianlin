import {M} from './mesh.js'
import {serviceCenter as f} from './blocks.js'
import {place} from './details.js'
import {solid,kai} from './architecture.js'
import {point,curtain,stoneSteps,landing,alloy} from './route-facade.js'
import {glazing} from './public-facade.js'
import {lantern} from './pavilion.js'
import {acUnit} from './facade.js'
import {castLetter} from './lettering.js'

const tile=0xe4e4e1,wall=0xd9dbda,metal=0xa5a7a9,steel=0x555e66
const glass=0x5f7586,bar=0x79858d,slate=0x66646b,cap=0xa4a3a2
const pi=Math.PI,quarter=pi/2
const top=.963,east=31.469,hall=-3.027

function dais({b,site},x0,x1,z0,z1,y=top){
  const w=x1-x0,d=z1-z0,g=f.sub(x0+w/2,z0+d/2)
  b.cub(g,0,(y-.141)/2,0,w,y+.141,d,slate,M.smallTile)
  b.cub(g,0,y-.051,0,w+.022,.102,d+.021,0xbfbfbe,M.granite)
  site.platform(...g(),w,d,g.a,y)
}

// The ramps have independent collision slopes. The parapet closes only the
// outer edge so that the landing, steps and lower apron all stay connected.
function ramp(ctx,g,w,d,outer=true){
  const {b,site}=ctx
  landing(ctx,g,w,d,-.048,top,0xb2b2b4)
  for(let s of [-1,1]){
    if(!outer&&s>0)continue
    const x=(w/2+.076)*s
    const p=(u,t,h)=>point(g,x+u,h,-d/2+d*t)
    const a=(u,t)=>p(u,t,1.206-t*(top+.048))
    for(let t of [-.082,.082])b.quad(p(t,0,-.116),a(t,0),a(t,1),p(t,1,-.116),slate,M.smallTile,[0,0,0,1.232,d,.172,d,0])
    b.quad(a(-.082,0),a(.082,0),a(.082,1),a(-.082,1),cap,M.granite)
    for(let t of [0,1])b.quad(p(-.082,t,-.116),p(.082,t,-.116),a(.082,t),a(-.082,t),slate,M.smallTile)
    site.block(...g(x,0),.173,d+.011,g.a,'rail',1.195)
  }
  return [g(0,d/2+.631),g(0,-d/2-.703)]
}

function canopy(ctx,g){
  const {site,b}=ctx
  // Cambered laminated glass: both the radial joints and the exposed
  // fascia follow the measured curve, including the flared outer edge.
  const w=7.173,n=18
  const u=i=>w*(2*i/n-1)
  const crown=x=>5.641-.807*(x/w)**2
  const lip=x=>9.134-.388*(x/w)**4
  const p=(x,v,h)=>point(g,x,crown(x)+h,v)
  for(let i=0;i<n;i++){
    const x=u(i),q=u(i+1),z=lip(x),v=lip(q)
    const panel=(y,k,a,c)=>{
      const j=i===0||i===n-1?.985:1
      const pt=(x,l)=>p(x,l*j,y)
      ctx.clear.quad(pt(x,a),pt(q,a),pt(q,c),pt(x,c),0xb1c6cd,k,[0,0,q-x,0,q-x,c-a,0,c-a])
    }
    for(let j=0;j<4;j++)panel(.04,M.canopyGlass,2.173*j+.032,2.173*(j+1)+.033)
    b.quad(p(x,8.69,.04),p(q,8.69,.04),p(q,v,.04),p(x,z,.04),metal,M.metal)
    for(let h of [-.128,.217])b.quad(p(x,z-.293,h),p(q,v-.293,h),p(q,v,h),p(x,z,h),metal,M.metal)
    b.quad(p(x,z,-.129),p(q,v,-.129),p(q,v,.217),p(x,z,.217),i%4===0?0xbfc3c4:0xd0d3d4,M.panel)
    b.quad(p(x,z-.292,-.129),p(q,v-.292,-.129),p(q,v-.292,.217),p(x,z-.292,.217),steel,M.metal)
    b.rod(p(x,z,-.118),p(x,z,.218),.014,bar,5)
    for(let d of [.097,2.193,4.368,6.531,8.692]){
      const front=d+.059,back=d-.059
      for(let k of [front,back])b.quad(p(x,k,-.241),p(q,k,-.241),p(q,k,.057),p(x,k,.057),bar,M.metal)
      b.quad(p(x,front,-.241),p(q,front,-.241),p(q,back,-.241),p(x,back,-.241),metal,M.metal)
    }
  }
  for(let i=0;i<=n;i++){
    const x=u(i),z=lip(x)
    b.cub(g,x,crown(x)-.052,z*.5,.068,.193,z,metal,M.metal)
    b.cub(g,x,crown(x)+.058,z*.5,.087,.033,z,bar,M.metal)
    if(i%3===1)for(const v of [1.221,5.412])b.cub(g,x,crown(x)-.188,v,.095,.069,1.024,0xf5eac9,M.light)
  }
  for(let s of [-1,1]){
    const x=4.224*s,v=7.383,y=crown(x)
    b.cub(g,x,(y+top)/2,v,.653,y-top+.06,.644,tile,M.smallTile)
    b.cub(g,x,top+.057,v,.711,.119,.708,steel,M.granite)
    for(let h of [3.214,4.864])b.cub(g,x,h,v,.677,.056,.659,bar,M.metal)
    b.cub(g,x,y-.103,4.218,.286,.366,8.556,metal,M.metal)
    b.cub(g,x,y-.302,4.221,.336,.058,8.611,0xb6bbbe,M.metal)
    site.block(...g(x,v),.659,.649,g.a,'column',y)
    const lanternX=3.055*s,h=crown(lanternX)
    b.rod(point(g,lanternX,h-.19,6.541),point(g,lanternX,h-.686,6.541),.017,steel,7)
    place(ctx,'lantern',g.sub(lanternX,6.541),h-.874,lantern,97,1.361,1.023,1.361)
  }
  site.block(...g(0,4.457),14.372,9.141,g.a,'canopy',5.736,4.512)
  site.lights.push({x:g(0,5.918)[0],z:g(0,5.918)[1],r:10.23,y:4.432})
}

function eastFace(ctx){
  const {b,site}=ctx,g=f.sub(34.95,0,quarter)
  const x=-7.231
  // Narrow vertical ribbons between two projecting white piers on the
  // three-storey end wall. The doors sit on a separate ramp.
  b.cub(g,-8.424,6.446,.034,16.251,13.012,.133,tile,M.smallTile)
  castLetter(b,g,-13.296,8.147,.246,.998,6.546,.131,'学生事务服务中心',0xb75367,0x774755,{size:53,font:kai,space:.119,vert:true})
  for(let dx of [-.184,.184])b.cub(g,-13.296+dx,8.179,.127,.028,6.742,.028,metal,M.metal)
  curtain(b,g,x,4.743,.211,3.094,7.364,3,[1.211,2.339,3.758,5.046,6.388],glass,steel,.061)
  for(let s of [-1,1]){
    const u=x+s*.518
    b.cub(g,u,8.449,.361,.294,7.976,.54,0xbebfc2,M.metal)
    for(let j=0;j<8;j++)b.cub(g,u,4.811+j*1.043,.638,.291,.027,.017,bar,M.metal)
    const q=g.sub(x+s*1.351,.179)
    glazing(ctx,q,2.072,top,2.858,2,2,1,0x556774,metal)
    b.cub(q,0,3.838,.104,2.167,.091,.208,metal,M.metal)
    site.block(...q(),2.166,.558,g.a,'wall',3.872)
  }
  b.cub(g,x,4.621,.353,5.54,.239,.695,metal,M.metal)
  ctx.clear.cub(g,x,4.427,1.002,6.614,.087,1.967,0x708591,M.canopyGlass)
  for(let k=-2;k<=2;k++)b.cub(g,x+k*1.499,4.316,1.012,.089,.161,1.995,bar,M.metal)
  b.cub(g,x,4.412,1.989,6.655,.101,.093,steel,M.metal)
  b.cub(g,x,2.373,.157,.252,.357,.072,0x6fa4ba,M.panel)
  const sign=g.sub(-10.596,.162)
  b.cub(sign,0,3.446,0,.905,.941,.112,0xedecea,M.panel)
  for(let s of [-1,1])for(let v of [-1,1])b.cub(sign,.119*s,3.54+.119*v,.062,.213,.102,.044,0xbc4051,M.matte,Math.PI*.25*s*v)
  b.label(sign,0,3.164,.062,.736,.163,'门 诊 部',0xad4552,{size:22})
  dais(ctx,34.97,37.984,4.091,10.332)
  const entry=ramp(ctx,f.sub(36.317,13.702),1.862,6.744)
  site.services.east=entry
  site.services.eastDoor=g.sub(x,.592)
}

function outpatient(ctx){
  const {b,site}=ctx,g=f.sub(east,hall,quarter),S=site.services
  // A sheltered external recess in front of closed glazing. No interior
  // collision area is opened up behind the medical entrance.
  b.cub(g,0,2.539,-4.901,5.472,3.502,.201,0x333c43,M.panel)
  glazing(ctx,g.sub(0,-4.791),5.311,top,3.242,6,3,2,0x43596d,bar)
  for(let j=0;j<3;j++)b.cub(g,0,4.128,-.606-1.627*j,.092,.041,.917,0xfaf1d5,M.light)
  for(let s of [-1,1]){
    const x=2.729*s
    b.cub(g,x,2.466,-2.399,.128,3.503,5.034,0xb6b6b4,M.mosaic)
    b.cub(g,x,3.988,-2.389,.157,.069,5.032,steel,M.metal)
    b.cub(g,x,1.143,-2.385,.171,.338,5.001,slate,M.granite)
    site.block(...g(x,-2.399),.184,5.083,g.a,'wall',4.15)
    for(let j=0;j<3;j++){
      const q=g.sub(x-.093*s,-1.069-j*1.051,-s*quarter)
      b.cub(q,0,2.629,.029,.796,.91,.043,0xd8dbda,M.panel)
      b.face(q,0,2.934,.055,.785,.129,j%2?0x6a9099:0x668873,M.panel)
      for(let k=0;k<5;k++)b.cub(q,0,2.773-.119*k,.056,.626,.022,.003,0x798387)
    }
  }
  b.cub(g,0,4.083,.037,5.536,.226,.176,0x686769,M.metal)
  castLetter(b,g,0,4.651,.203,3.407,.767,.161,'门 诊 部',0x244568,0x17354f,{font:kai,size:54,bold:730,space:.116})
  for(let j=0;j<3;j++){
    const x=3.949+j*2.392
    curtain(b,g,x,1.527,.092,1.128,2.693,1,[.729,1.963],glass,metal)
    for(let k=0;k<=8;k++)b.cub(g,x+(k-4)*.134,2.77,.188,.017,2.52,.053,metal,M.metal)
    b.cub(g,x,1.391,.123,1.27,.147,.298,sill,M.granite)
  }
  const ret=f.sub(33.211,.299,pi)
  curtain(b,ret,0,1.557,.049,1.348,2.418,2,[1.84],glass,metal)
  for(let i=0;i<2;i++)place(ctx,'ac',ret.sub(.423-1.124*i,.348),1.382,acUnit,108)
  // The stair faces the road. On each side a long, shallower ramp climbs
  // to the same platform. Both return all the way to grade.
  dais(ctx,26.487,39.895,-8.139,.294)
  dais(ctx,34.964,39.895,.281,2.081)
  const front=8.402,run=2.674,walk=g.sub(0,front+run/2)
  stoneSteps(ctx,walk,10.224,run,top+.047,7,-.047,0xa6a6a7)
  S.entry=g
  S.stair=[g(0,11.849),g(0,front-.671),g(0,-3.87)]
  for(let s of [-1,1]){
    const u=6.187*s
    const run=8.446,start=5.437
    const rampBase=g.sub(u,start+run/2)
    const leg=ramp(ctx,rampBase,1.784,run)
    const x0=34.953,x1=east+start+.011
    const z0=hall-u
    dais(ctx,x0,x1,z0-1.083,z0+1.085)
    if(s===1)dais(ctx,31.471,x0,z0-1.08,z0+1.081)
    leg.push(g(s*2.729,start-.857),g(0,2.993),g(0,-3.85))
    S.ramps.push(leg)
  }
  canopy(ctx,g)
}
const sill=0xb4b5b5

export function clinic(ctx){
  const {site,b}=ctx
  const make=(l,r,a,d,y,h,c=tile)=>solid(ctx,f.sub((l+r)/2,(a+d)/2),r-l,d-a,h-y,c,M.smallTile,y,y>3?'canopy':'building')
  // Survey plan: taller student-service wing, recessed clinic porch, low
  // north wing and the projecting upper floor at the west service door.
  make(-38.276,34.95,.299,16.544,0,12.946)
  make(-38.276,-11.66,-10.352,.299,0,12.946)
  make(-1.765,26.493,-14.132,.299,0,9.389)
  make(26.493,east,-14.132,-5.747,0,9.389)
  make(26.493,east,-.312,.299,0,9.389)
  make(26.493,east,-5.747,-.312,4.176,9.389)
  make(-40.067,-38.276,-10.352,16.544,4.173,12.946)
  for(let [x,z,w,d,h] of [[-2.553,8.445,75.088,16.571,12.946],[-25.863,-5.058,28.634,10.736,12.946],[14.851,-6.963,33.641,14.897,9.389]]){
    const roof=f.sub(x,z)
    b.cub(roof,0,h+.054,0,w,.122,d,0x989995,M.concrete)
    for(let s of [-1,1]){
      b.cub(roof,s*(w/2-.139),h+.23,0,.207,.473,d,wall,M.smallTile)
      b.cub(roof,0,h+.23,s*(d/2-.139),w,.473,.201,wall,M.smallTile)
    }
  }
  site.plaza(...f(42.196,.462),22.274,47.541,f.a,'slab')
  for(let i=0;i<5;i++){
    const x=-12.256+i*2.727
    curtain(b,f.sub(east,0,quarter),-x,5.981,.057,1.48,2.541,2,[1.914],glass,alloy)
  }
  const upper=f.sub(16.442,.299,pi)
  for(let i=-3;i<4;i++)curtain(b,upper,-3.173+3.419*i,5.811,.087,3.117,2.837,3,[.635,2.189],glass,metal)
  eastFace(ctx)
  outpatient(ctx)
}
