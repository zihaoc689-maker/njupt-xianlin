import {M} from './mesh.js'
import {dist,frame,middle} from './math.js'
import {point} from './route-facade.js'
import {sharedCycle} from './shared-cycles.js'
import {electricBike} from './electric-bike.js'
import {place} from './details.js'
import {tripod} from './roadside.js'

const white=0xf0f1eb,oxide=0x7e8c96,foot=-.047
const half=9.542
// A single row of posts supports the two shallow arcs. Leave enough
// clearance below the eaves for either direction along the front aisle.
function cover(ctx,g,bodies){
  const {site,b}=ctx
  const p=(x,y,z)=>point(g,x,y,z)
  const h=v=>2.801-.059*(v+.617)**2
  const outer=half+.372
  for(let j=0;j<16;j++){
    const a=-2.68+j*.278,c=a+.278
    const t=(i,z)=>p(i*outer,h(z),z)
    b.quad(t(-1,a),t(-1,c),t(1,c),t(1,a),j%2?0xf2f4ee:0xe3e8e3,M.canvas)
    for(const x of [-outer,outer])b.rod(p(x,h(a),a),p(x,h(c),c),.051,white,8,.051,M.metal,false)
    if(j%4===0)b.cub(g,0,h(a)-.049,a,outer*2,.071,.064,oxide,M.metal)
  }
  for(const z of [-2.68,1.768]){
    b.cub(g,0,h(z)-.076,z,outer*2+.092,.181,.149,white,M.panel)
    b.cub(g,0,h(z)-.174,z,outer*2+.12,.028,.122,oxide,M.metal)
  }
  for(let j=0;j<=4;j++){
    const x=half*(j/2-1)
    b.cub(g,x,1.311,0,.151,2.717,.176,white,M.metal)
    b.cub(g,x,.087,0,.291,.264,.341,0x85847b,M.rock)
    b.cub(g,x,.213,0,.234,.026,.272,oxide,M.metal)
    bodies.push(site.block(...g(x,0),.234,.301,g.a,'column',2.365))
    for(let v of [-1.91,1.21]){
      b.rod(p(x,1.825,0),p(x,h(v)-.124,v),.051,white,8,.043,M.metal)
      b.rod(p(x,h(v)-.108,v),p(x,2.65,0),.062,white,8,.067,M.metal)
    }
    b.cub(g,x,1.15,.113,.26,.268,.074,0xe6e8eb,M.panel)
    b.face(g,x,1.191,.158,.163,.096,0x196e7c,M.glass)
    for(let k=-1;k<=1;k++)b.face(g,x+k*.051,1.083,.159,.028,.032,k<1?0x39867a:0xe48c62,M.panel)
    b.near(67,()=>{
      for(let a of [-1,1])for(let c of [-1,1])
        b.post(...g(x+.093*a,c*.097),.217,.257,.014,0x636e74,6,.012,M.metal)
    })
  }
  // Power trunking and low wheel stop run along the row, beneath the
  // electrical boxes. Model their continuous barrier between the posts.
  b.cub(g,0,1.065,-.131,2*half,.113,.101,white,M.metal)
  b.cub(g,0,.118,-.249,2*half,.127,.103,0x95a3a6,M.metal)
  bodies.push(site.block(...g(0,-.228),2*half,.151,g.a,'rail',1.147))
  bodies.push(site.block(...g(0,-.456),2*outer,4.45,g.a,'canopy',2.865,2.376))
  for(let i=-9;i<=9;i++){
    const x=i*.933
    b.cub(g,x,1.043,-.207,.116,.167,.079,0xd6d9d9,M.metal)
    b.face(g,x,1.047,-.162,.078,.095,0x596469,M.panel)
    b.near(49,()=>{
      b.cub(g,x,1.047,-.251,.071,.107,.043,0x435259,M.metal)
      b.cub(g,x,1.076,-.275,.023,.012,.007,0x64c9a4,M.light)
    })
  }
}
function sidePanel(ctx,f,w,blue){
  const {b,site}=ctx
  const color=blue?0x4366ac:0x325b54,cap=blue?0x6287c5:0x527971
  b.cub(f,0,1.054,0,w,2.219,.083,color,M.panel)
  const bays=Math.round(w/2)
  for(let j=0;j<=bays;j++){
    const u=w*(j/bays-.5)
    b.cub(f,u,1.085,0,.075,2.26,.116,0x4a575b,M.metal)
  }
  b.cub(f,0,2.151,0,w+.063,.067,.095,cap,M.metal)
  b.near(85,()=>{
    const n=bays*13
    for(let j=0;j<n;j++)b.cub(f,w*((j+.5)/n-.5),1.045,0,.022,2.138,.111,cap,M.metal)
  })
  site.block(...f(),w,.112,f.a,'wall',2.213)
}
function nameplate(ctx,f){
  const {b,site}=ctx
  const y=site.floor(...f())
  b.post(...f(),y,y+2.87,.052,0xb0babe,12,.042,M.metal)
  b.post(...f(),y,y+.232,.081,0x8c979d,10,.061,M.metal)
  b.cub(f,0,y+2.608,0,1.463,.464,.086,white,M.panel)
  for(let i of [0,Math.PI]){
    const q=f.sub(0,0,i)
    b.face(q,0,y+2.608,.046,1.432,.427,0x235ba7,M.panel)
    b.label(q,0,y+2.618,.052,1.122,.285,'鼎山西路',white,{size:36,space:.113})
  }
  site.westRide.shelter.bodies.push(site.pole(...f(),.072,'light',y+2.87))
}
export function shelterDetail(ctx){
  const {site}=ctx,{shelter,west}=site.westRide,{g,bodies}=shelter
  cover(ctx,g,bodies)
  sidePanel(ctx,g.sub(1.91,-6.641),25.92,false)
  sidePanel(ctx,g.sub(-13.393,-6.641),4.64,true)
  sidePanel(ctx,g.sub(-15.738,-1.112,Math.PI/2),11.09,true)
  const fleet=[[-8.17,0,.063],[-5.66,3,-.144],[-4.001,1,.118],[-2.967,2,0],
    [-.983,0,-.099],[1.251,3,-.171],[2.104,2,.067],[5.952,2,.086],[8.681,1,-.045]]
  for(let [u,id,da] of fleet){
    const z=-1.238-Math.abs(da)*1.396
    bodies.push(electricBike(ctx,g.sub(u,z,Math.PI+da),foot,id,.989))
  }
  for(const [d,v,a,id] of [[569.917,-5.879,1.404,1],[607.238,5.928,-1.478,0]]){
    const p=west(d,v).sub(0,0,a),y=site.floor(...p())
    sharedCycle(ctx,p,y,.985,id)
    bodies.push(site.block(...p(),.532,1.788,p.a,'prop',y+1.098))
  }
  nameplate(ctx,west(551.782,5.532).sub(0,0,-.231))
}

export function treeGuys(ctx,g){
  const {site}=ctx
  const p=g.sub(0,0,-Math.PI/2),y=site.floor(...p())
  const feet=[0,1,2].map(j=>p.sub(0,0,j*2*Math.PI/3)(0,.66))
  if(feet.some(t=>!site.valid(...t,.175)||Math.abs(site.floor(...t)-y)>.018))return
  place(ctx,'tree-stays',p,y+.086,tripod,66,.927,1.014,.927)
  for(const foot of feet)site.pole(...foot,.063,'prop',.874)
}

// At the gate the white hoarding turns a corner on a chamfer. The blue
// leaves face the approach, with the shelter roof visible behind them.
function siteDoor(ctx,a,c){
  const f=middle(a,c),w=dist(a,c),{b,site}=ctx
  const face=0x5379b8,bead=0x315689
  const side=w/2-.067
  for(const s of [-1,1]){
    const g=f.sub(s*w*.25,0)
    b.cub(g,0,1.33,0,side,2.876,.172,face,M.canvas)
    for(const x of [-1,1]){
      b.cub(g,x*side*.487,1.314,0,.078,2.874,.218,bead,M.metal)
      for(let y of [.813,1.488,2.014]){
        b.cub(g,x*side*.479,y,.113,.162,.034,.016,0x9fadb6,M.metal)
        b.cub(g,x*side*.49,y,.122,.023,.13,.031,0x657c97,M.metal)
      }
    }
    for(let y of [.032,2.734])b.cub(g,0,y,.092,side,.043,.028,bead,M.metal)
    // White oval and three vertical strokes, as legible in the ride.
    // No inferred contractor name or fine print.
    const pt=t=>point(g,.401*Math.cos(t),1.593+.288*Math.sin(t),.108)
    for(let j=0;j<22;j++)b.rod(pt(j*Math.PI/11),pt((j+1)*Math.PI/11),.021,white,6,.021,M.paint,false)
    for(let k=-1;k<=1;k++){
      const h=k===0?.311:.173
      b.cub(g,-.018+.119*k,1.501+h*.5,.115,.078,h,.015,white,M.paint)
    }
    b.cub(g,0,1.486,.113,.674,.051,.021,white,M.paint)
  }
  site.block(...f(),w-.021,.193,f.a,'wall',2.791)
}
export function siteCorner(ctx,hoarding){
  const {site,b}=ctx,{west}=site.westRide
  const gate=frame(...site.streets.find(r=>r.name==='西门').path.at(-1))
  const a=gate(-58.143,-10.342),c=gate(-19.888,-10.342),d=west(600.207,-10.258)()
  const group=(p,q)=>{
    const n=Math.round(dist(p,q)/3.235),w=dist(p,q)/n,run=middle(p,q)
    for(let k=0;k<n;k++){
      const g=run.sub(w*(k+.5-n*.5),0)
      place(ctx,'west:hoard',g,-.087,hoarding,173,w/3.2,1,1)
      site.block(...g(),w-.024,.245,g.a,'wall',2.751)
    }
  }
  group(a,c)
  siteDoor(ctx,c,d)
  group(d,west(604.804,-10.258)())
  const booth=gate.sub(-23.381,-15.117)
  b.cub(booth,0,1.484,0,3.915,3.219,3.357,0xd1d3ce,M.panel)
  b.cub(booth,0,3.128,0,4.216,.381,3.623,0xbfc5c6,M.panel)
  b.cub(booth,0,3.317,0,4.284,.071,3.698,0x7f8d96,M.metal)
  for(let j=0;j<4;j++){
    const q=booth.sub(0,0,j*Math.PI/2).sub(0,j%2?1.961:1.692)
    b.face(q,0,1.859,.011,j%2?2.892:3.45,1.807,0x557585,M.curtain,3,2)
    for(let i=-1;i<=1;i++)b.cub(q,1.061*i,1.87,.044,.055,1.809,.058,0xb6c1c4,M.metal)
    b.cub(q,0,.918,.055,j%2?3.12:3.625,.095,.129,oxide,M.metal)
  }
  site.block(...booth(),3.952,3.445,booth.a,'wall',3.38)
  for(let j=0;j<7;j++){
    const q=west(612+j*2.194,-12.152)
    b.cub(q,0,2.614,0,.041,1.479,.037,oxide,M.metal)
    b.cub(q,0,3.256,0,.626,.499,.061,0x6281af,M.metal)
    b.cub(q,0,3.266,.036,.504,.376,.011,0xd1d6e1,M.panel)
  }
  // Pull the green screen along the far side of the parking pad.
  const ends=[gate(-57.973,10.512),gate(-21.377,10.512),site.westRide.shelter.g(14.87,-6.641)]
  for(let i=1;i<3;i++){
    const p=ends[i-1],q=ends[i]
    sidePanel(ctx,middle(p,q),dist(p,q),false)
  }
}
