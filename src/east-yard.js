import {M} from './mesh.js'
import {rng} from './math.js'
import {place} from './details.js'
import {deliveryTruck} from './delivery.js'
import {parkedCar} from './vehicles.js'
import {electricBike} from './electric-bike.js'
import {sharedCycle,restingCycle} from './shared-cycles.js'
import {windblown} from './roadside.js'
import {E,freight} from './east-plan.js'
import {slab,brick,curb,canopy,carton,drape,notice,point,iron,steel} from './east-props.js'

function wheels(b){
  for(let s of [-1,1])for(let t of [-1,1]){
    const x=.389*s,z=.255*t
    b.post(x,z,.076,.161,.024,steel,6)
    b.rod([x-.039,.068,z],[x+.039,.068,z],.068,0x34373b,10)
    b.rod([x-.047,.068,z],[x+.047,.068,z],.028,steel,8)
  }
}
function trolley(ctx,g,y,low=false,scale=1){
  ctx.site.eastGate.shade.push([g,y,1.681*scale,1.24*scale])
  place(ctx,'east:cart-'+low,g,y,(b,f)=>{
    const color=low?0xe6ac39:0x2377a7
    wheels(b)
    b.box(0,.186,0,1.024,.093,.706,color,0,M.metal)
    for(let s of [-1,1]){
      b.box(-.49,.553,.299*s,.039,.75,.039,iron,0,M.metal)
      if(!low){
        b.box(.483,.515,.299*s,.039,.618,.039,color)
        b.box(0,.492,.312*s,.95,.469,.028,color,0,M.canvas)
        for(let h of [.799,.251])b.box(0,h,.311*s,.991,.027,.029,0x4889b5)
        for(let i=-3;i<=3;i++)b.box(i*.135,.511,.336*s,.016,.546,.018,0x3376a1)
        b.box(s*.472,.495,0,.041,.449,.579,color,0,M.canvas)
      }
    }
    b.box(-.49,.92,0,.041,.036,.627,iron,0,M.metal)
  },88,scale,scale,scale)
  if(!low){
    const f=g.sub(.117*scale,0,.126)
    carton(ctx,f,y+.44*scale,.6*scale,.48*scale,.45*scale,1)
    if(scale>1){
      carton(ctx,f.sub(.045,.04,.116),y+.92*scale,.647,.252,.512,0)
      carton(ctx,g.sub(-.434,.019,-.096),y+.47*scale,.286,.621,.698,3)
    }
  }
  ctx.site.block(...g(),1.054*scale,.716*scale,g.a,'prop',y+.975*scale)
}

// Racks are built once. Load heights, parcel proportions and wrapping vary
// across all tiers but do not change when returning to the service lane.
export function shelf(ctx,g,y){
  ctx.site.eastGate.shade.push([g,y,2.872,1.611])
  place(ctx,'east:rack',g,y,(b,f)=>{
    for(let s of [-1,1])for(let t of [-1,1])b.cub(f,.949*s,.931,.302*t,.04,1.862,.04,0x2f6e93,M.metal)
    for(let j=0;j<4;j++){
      b.cub(f,0,.18+j*.458,0,1.947,.051,.643,0x91a8a7,M.metal)
      b.cub(f,0,.18+j*.458,.326,1.981,.062,.032,0x335f79,M.paint)
    }
  },96)
  const r=rng(Math.floor(g.x*461))
  for(let j=0;j<4;j++){
    for(let x=-.877;x<.699;){
      const w=Math.min(.912-x,r(.262,.538)),h=r(.119,j===3?.488:.415)
      carton(ctx,g.sub(x+w*.5,r(-.041,.041),r(-.074,.074)),y+.208+j*.458,w-.023,h,r(.357,.51),Math.floor(r(0,4)))
      x+=w
    }
  }
  ctx.site.block(...g(),1.958,.666,g.a,'prop',y+1.929)
}
function counter(ctx,g,y){
  const {site,b}=ctx
  b.cub(g,0,y+.446,0,2.51,.792,.598,0xafaead,M.panel)
  b.cub(g,0,y+.842,0,2.592,.061,.641,0xe1dfd2,M.metal)
  for(let s of [-1,1]){
    b.cub(g,.664*s,y+.422,.31,1.117,.629,.031,0x8e928d,M.metal)
    b.cub(g,.554*s,y+.62,.341,.161,.019,.024,iron)
  }
  for(let j=0;j<4;j++)carton(ctx,g.sub(j*.551-.864,0,.02*j),y+.882,.482,.233+j*.047,.359,j)
  site.block(...g(),2.592,.644,g.a,'prop',y+1.176)
}
function westStalls(ctx){
  const {site,b}=ctx
  slab(site,-14.53,-23.1625,4.99,9.775)
  trolley(ctx,E.sub(-13.573,-16.588,.158),-.047,true)
  for(let k=0;k<3;k++){
    const g=E.sub(-14.424,-19.813-k*3.022,-Math.PI/2)
    canopy(ctx,g,-.047,0,1,true)
    if(!k)drape(ctx,g.sub(1.392,0,Math.PI/2),-.047,2.87,2.132,2)
    if(k===2)shelf(ctx,g.sub(0,-.854),-.047)
    counter(ctx,g.sub(0,.986),-.047)
  }
  for(let [u,v] of [[-16.492,-18.062],[-16.492,-27.41]]){
    const p=E.sub(u,v)
    b.post(...p(),-.052,.364,.173,0xddd8c8,13,.141,M.panel)
    b.post(...p(),.347,.409,.088,0xe9ede2,10,.048)
    b.post(...p(),.401,.437,.052,0xb43a32,10)
    site.pole(...p(),.175,'prop',.439)
  }
}

// On the truck side, separate folding stalls interrupt the low flat row.
// Each has a centre peak, loose valance and crossed aluminium braces.
function peakedRoof(b,g,len,k){
  const tint=[0x345cb7,0x276c99,0xcc7333,0x29579a][k],rise=2.878+.073*(k%3)
  for(let i=0;i<4;i++){
    const f=g.sub(0,0,i*Math.PI/2),x=i%2?1.796:len*.5,z=i%2?len*.5:1.796
    const cap=point(f,0,rise+.148,0)
    const p=(s,j)=>point(f,s*(j?.235:x),j?rise:2.297,j?.235:z)
    b.quad(p(-1,0),p(1,0),p(1,1),p(-1,1),tint,M.canvas)
    b.tri(p(-1,1),p(1,1),cap,tint,M.canvas)
    b.rod(p(1,0),p(1,1),.016,0xb6b1a7,5)
    if(i%2)continue
    b.cub(f,0,2.216,z,x*2-.017,.168,.027,tint,M.canvas)
    b.cub(f,0,2.131,z,x*2-.015,.012,.034,0xc9c2b2,M.canvas)
    for(const s of [-1,1])for(const t of [-1,1])
      b.rod(point(f,(s-1)*.734,2.149+t*.117,1.661),point(f,(s+1)*.734,2.149-t*.117,1.661),.013,steel,5)
  }
}

function loadingIsland(ctx){
  const {site,b}=ctx,g=E.sub(-15.684,-29.219),r=rng(6762)
  // Half-round kerb at the inside of the turn, beside the white truck.
  const rim=[g(4.239,-.866)]
  for(let k=0;k<=12;k++){
    const a=k*Math.PI/12
    rim.push(g(-.866*Math.sin(a),-.866*Math.cos(a)))
  }
  rim.push(g(4.239,.866))
  const at=([x,z])=>[x,.018,z]
  for(let j=0;j<rim.length;j++){
    const p=rim[j],q=rim[(j+1)%rim.length]
    b.tri(at(g(1.32,0)),at(p),at(q),0x87745d,M.gravel)
    curb(b,p,q,.079)
  }
  site.platform(...g(1.6865,0),5.105,1.732,g.a,.018,.018,0,(x,z)=>{
    const [u,v]=g.local(x,z)
    return u>=0||u*u+v*v<=.866**2?.018:0
  })
  for(let i=0;i<49;i++){
    const f=g.sub(r(.05,4.15),r(-.742,.739),r(0,6.28))
    windblown(ctx,f,.022,i,r(.82,1.196))
  }
  const f=g.sub(3.346,.071,.132)
  for(let i=0;i<2;i++){
    const y=.18+i*.309
    b.cub(f,0,y,0,.846,.286,.554,0xa7963b,M.panel)
    b.cub(f,0,y+.124,0,.893,.062,.613,0xc9b962)
    for(let s of [-1,1])for(let j=-3;j<=3;j++)
      b.cub(f,j*.111,y,s*.281,.018,.23,.027,0xbdaa4b)
  }
  site.block(...f(),.893,.609,f.a,'prop',.698)
  bike(ctx,E.sub(-15.102,-32.473,1.142),0)
}

function sorting(ctx){
  const {site,b}=ctx
  slab(site,6.915,-36.342,46.742,16.584)
  const truck=E.sub(-10.427,-31.473,-Math.PI/2-.013)
  site.eastGate.truck=deliveryTruck(ctx,truck,-.047)
  loadingIsland(ctx)
  for(let s of [-1,1]){
    // Leave the 4.92 m lane open between the two awning lines. The north
    // return of the green tarp is visible before the rider turns the corner.
    const row=E.sub(s===-1?6.414:10.634,freight+4.31*s,s===1?Math.PI:0)
    const width=s===-1?43.3:33.04
    const n=s<0?14:11,len=width/n,cut=s===1?4*len:0
    b.cub(row,-cut/2,2.319,0,width-cut,.076,3.624,0x37659a,M.standingSeam)
    b.cub(row,-cut/2,2.247,1.728,width-cut,.114,.126,0x3576ad,M.canvas)
    b.cub(row,0,1.011,-1.604,width,2.559,.109,0x6c7773,M.flutedMetal)
    site.block(...row(0,-1.605),width,.172,row.a,'prop',2.33)
    for(let j=0;j<n;j++){
      const f=row.sub((j+.5)*len-width/2,0)
      for(let d of [-1,1])b.cub(f,len*.5,1.108,d*1.664,.047,2.409,.046,steel,M.metal)
      if(s===1&&j>=7)peakedRoof(b,f,len,j-7)
      if(j<(s<0?4:2)||j===7||j===n-1||s<0&&j===n-2){
        drape(ctx,f.sub(0,1.661),-.047,len+.042,2.464,j%3?0:1)
        site.block(...f(0,.069),len-.106,3.135,f.a,'prop',2.317)
      }else{
        shelf(ctx,f.sub(-.308,.076),-.047)
        const p=f.sub(1.042,.386)
        for(let k=0;k<=j%4;k++)carton(ctx,p.sub(0,0,k*.065),k*.375-.047,.581,.374,.554,k)
        site.block(...p(),.627,.66,p.a,'prop',.4+.375*(j%4))
        b.cub(f,.014,2.246,.83,.974,.036,.069,0xfaf8e9,M.light)
      }
    }
    for(let side of [-1,1]){
      const end=row.sub(side*width/2,0,side*Math.PI/2)
      drape(ctx,end,-.047,3.442,2.457,s<0?1:0)
      site.block(...end(),3.445,.102,end.a,'prop',2.345)
    }
  }
  for(const [u,v] of [[2.241,-32.879],[3.792,-38.978],[11.347,-32.764],[26.319,-35.826],[-15.992,-38.972]]){
    const f=E.sub(u,v,.117*u)
    trolley(ctx,f,-.047)
    site.eastGate.parcels.push(f)
  }
  trolley(ctx,E.sub(-1.503,-32.768,-.067),-.047,false,1.3)
  const loaded=E.sub(10.945,-38.97,.068)
  trolley(ctx,loaded,-.047,false,1.424)
  site.eastGate.parcels.push(loaded)
  // Stacks just inside two of the open bays. Leave the traffic strip
  // and the shallow gutter along the tarps completely unobstructed.
  for(let [u,v,turn] of [[-1.897,-39.057,0],[7.942,-32.671,Math.PI]]){
    const g=E.sub(u,v,turn)
    for(let i=0;i<4;i++)carton(ctx,g.sub(i%2?.028:0,0,.057*i),-.047+i*.378,.618,.377,.575,i%3)
    site.block(...g(),.719,.651,g.a,'prop',1.486)
  }
  const g=E.sub(13.93,freight,-Math.PI/2)
  b.cub(g,0,2.946,0,8.585,.868,.244,0xedeae1,M.panel)
  b.cub(g,0,2.518,0,8.702,.053,.332,0x617580,M.metal)
  b.cub(g,0,3.381,0,8.647,.039,.337,0x9ca0a1,M.metal)
  for(let s of [-1,1]){
    b.cub(g,s*3.126,1.502,0,.144,3.061,.144,steel,M.metal)
    site.pole(...g(s*3.126,0),.117,'prop',3.1)
  }
  b.label(g,-2.709,2.946,.149,1.817,.425,'圆通速递',0x82334b,{size:35})
  b.label(g,1.19,2.954,.151,4.882,.42,'物联网工程实践基地',0x2b779b,{size:33,space:.162})
  const [cx,cz]=g(-3.91,.163)
  b.rod([cx,2.947,cz],point(g,-3.91,2.947,.19),.237,0x813a5d,21)
  b.rod(point(g,-3.91,2.947,.195),point(g,-3.91,2.947,.2),.169,0xeee7d8,21)
  b.label(g,-3.91,2.941,.213,.296,.162,'YTO',0x854663,{size:21})
  // Cast the expansion joints as narrow recessed strips. Their height
  // follows each of the two poured routes where the run meets the court.
  b.near(68,()=>{
    for(const [x,z,w,d] of [[5.577,freight-.943,41.678,.021],[-16.789,-35.73,.028,52.074]]){
      b.cub(E,x,.002,z,w,.009,d,0x736e66,M.gravel)
    }
    const r=rng(4821)
    for(let i=0;i<84;i++){
      const f=E.sub(r(-14,23),freight+(i%2?1:-1)*r(1.99,2.394),r(0,6.28))
      windblown(ctx,f,.006,i,r(.58,1.05))
    }
  })
  for(let u of [-3.2,8.8,22.4]){
    const [x,z]=E(u,freight)
    site.lights.push({x,z,r:8.2,y:3.273})
  }
}


function bike(ctx,g,id){
  const h=ctx.site.floor(...g())
  sharedCycle(ctx,g,h,.995,id)
  ctx.site.block(...g(),.523,1.624,g.a,'prop',1.12)
}
function lamp(ctx,g){
  const {site}=ctx
  place(ctx,'east:flared-lamp',g,site.floor(...g()),b=>{
    for(let [a,d,r,t,c] of [[0,.103,.191,.164,iron],[.103,.719,.141,.082,0x557c87],[.711,3.762,.071,.056,0x53889d],
      [3.729,3.912,.063,.257,0x457e99],[3.91,3.984,.26,.319,0x5486a4],[3.984,4.099,.317,.06,0xf9efdd]])
      b.post(0,0,a,d,r,c,13,t,a>3.98?M.light:M.metal)
  },131)
  site.pole(...g(),.127,'light',4.123)
  site.lights.push({x:g.x,z:g.z,y:4.02,r:8.82})
}

function island(ctx){
  const {site,b}=ctx,r=rng(8207)
  const soil=(u,v,w,d)=>{
    const f=E.sub(u,v)
    b.cub(f,0,-.093,0,w,.186,d,0x887457,M.gravel)
    site.platform(...f(),w,d,f.a,0)
    for(let side of [-1,1]){
      curb(b,f(-w/2,d/2*side),f(w/2,d/2*side),.061)
      curb(b,f(w/2*side,d/2),f(w/2*side,-d/2),.061)
    }
    for(let i=0;i<w*d*.357;i++)windblown(ctx,f.sub(r(-.48,.48)*w,r(-.48,.48)*d,r(0,6.28)),.003,i,r(.79,1.299))
  }
  soil(-32.667,-21.279,22.45,26.009)
  soil(-32.667,-48.524,22.45,22.981)
  brick(ctx,E.sub(-32.651,-35.668),22.606,2.887)
  slab(site,-12.731,-51.863,8.1,14.458)
  slab(site,-.685,-54.424,15.992,5.143)
  // Turn in the alley and continue across the short brick shortcut. Tree
  // centres and bicycle positions are offset to preserve that sight line.
  const tree=(x,z,h)=>site.eastGate.trees.push([...E(x,z),h,'camphor'])
  for(let i=0;i<5;i++){
    const v=-11.114-5.39*i
    tree(-42.213,v,r(.958,1.23))
    if(i!==1)tree(-23.46+r(-.467,.512),v-.112,r(1.015,1.233))
    tree(-32.981+r(-1.241,1.258),v+.621,r(.784,1.146))
  }
  for(let j=0;j<3;j++)for(let i=0;i<4;i++)tree(-41.017+j*8.297,-39.47-i*5.954,r(.882,1.294))
  for(let i=0;i<7;i++){
    tree(-14.785+i*6.93,-46.124,r(.974,1.258))
    if(i>1)tree(-14.857+i*6.93,-52.548,r(.944,1.195))
  }
  for(let i=0;i<7;i++)tree(-54.274,-27.493-i*4.996,r(.852,1.218))
  lamp(ctx,E.sub(-37.68,-33.964))
  lamp(ctx,E.sub(-22.257,-19.274))
  for(let [x,z,a,n] of [[-38.816,-33.134,.711,1],[-25.12,-37.978,-.372,0],[-25.986,-38.149,-.412,3],
    [-27.117,-38.069,-.48,1],[-15.102,-45.024,.584,1],[-15.643,-43.218,.71,0],[-27.028,-30.914,-.226,0]])
    bike(ctx,E.sub(x,z,a),n)
  restingCycle(ctx,E.sub(-25.695,-33.176,1.063),.006)
  for(let i=0;i<13;i++){
    const g=E.sub(-42.67+r(-.174,.15),-45.123-i*.976,1.21+r(-.18,.19))
    if(i%4===0)electricBike(ctx,g,.006,i%3)
    else bike(ctx,g,i%5)
  }
  parkedCar(ctx,E.sub(-13.482,-48.546,Math.PI/2-.129),-.047,3)
  parkedCar(ctx,E.sub(-4.634,-54.316,Math.PI/2+.084),-.047,0)
  parkedCar(ctx,E.sub(2.022,-54.31,-Math.PI/2),-.047,4)
  // Handball wire return behind the parallel service road.
  const f=E.sub(-54.947,-42.514,Math.PI/2)
  b.face(f,0,1.805,0,33.83,3.76,0x2c6457,M.wire,33.83,3.76)
  for(let i=-5;i<=5;i++)b.post(...f(i*3.374,0),-.142,3.831,.056,0x225c4e,8,.052,M.metal)
  for(let y of [.016,1.914,3.726])b.cub(f,0,y,0,33.88,.055,.054,0x285f50,M.metal)
  site.block(...f(),33.782,.119,f.a,'wall',3.74)
}
export function parcelYard(ctx){
  westStalls(ctx)
  sorting(ctx)
  island(ctx)
}
