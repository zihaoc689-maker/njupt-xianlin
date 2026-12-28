import {M} from './mesh.js'
import {solid,kai} from './architecture.js'
import {decal} from './identity.js'
import {castLetter} from './lettering.js'
import {border} from './topiary.js'
import {alloy,curtain,point,gasket,shades} from './route-facade.js'
import {wingFlight} from './wing-flight.js'

const stone=0xe5e4e0,light=0xf1f1ec,base=0xa09e9a,iron=0x666b72

function windows(ctx,f,side,north){
  const {b}=ctx
  const q=f.sub(side*19.218,0)
  // The side elevation has narrow vertical cuts, weathered projecting
  // heads, recessed sashes, and an open sun screen across the roof.
  b.cub(q,0,7.672,.122,23.082,15.566,.245,stone,M.limestone)
  b.cub(q,0,.401,.281,23.061,.893,.205,base,M.granite)
  b.cub(q,0,15.143,.532,23.052,1.286,.961,light,M.limestone)
  for(let j=0;j<9;j++){
    const u=side*(3.927+2.163*j-11.528)
    for(let k=0;k<3;k++){
      let y=.973+4.764*k
      curtain(b,q,u,y,.26,1.126,3.814,1,[1.477,3.046],0x405875,0x394555,.054)
      b.cub(q,u,y-.051,.325,1.25,.099,.296,0x868c8f,M.metal)
      for(let s of [-1,1])b.cub(q,u+s*.668,y+1.892,.408,.196,3.901,.377,stone,M.limestone)
      if(k===1)b.near(91,()=>b.cub(q,u,y+1.388,.437,.932,.026,.267,0xacb0ae,M.metal))
    }
    const pt=(x,y,z)=>point(q,u+x,y,z)
    for(const i of [-1,1]){
      const x=i*.676
      b.quad(pt(x,14.041,.318),pt(x,14.501,1.04),pt(x,14.659,1.04),pt(x,14.659,.318),base,M.limestone)
    }
    b.quad(pt(-.676,14.041,.318),pt(.676,14.041,.318),pt(.676,14.501,1.04),pt(-.676,14.501,1.04),base,M.limestone)
    b.cub(q,u,14.596,.681,1.352,.19,.778,light,M.panel)
  }
  for(let j=0;j<10;j++){
    const x=side*(2.817+2.163*j-11.528)
    b.cub(q,x,7.636,.309,.845,13.715,.254,stone,M.limestone)
    b.cub(q,x,17.89,.075,.436,4.829,.374,light,M.limestone)
    b.cub(q,x,22.728,.17,.399,4.773,.409,stone,M.limestone)
  }
  for(let y of [5.263,10.017])b.cub(q,0,y,.337,23.069,.927,.314,stone,M.limestone)
  for(let i=0;i<2;i++){
    const floor=15.878+i*4.798
    curtain(b,q,0,floor,.022,22.376,3.883,21,[1.854,2.982],0x3e5b77,0x273a47,.062)
    b.cub(q,0,floor+4.247,.239,23.13,.818,.835,stone,M.limestone)
  }
  b.cub(q,0,25.67,.075,22.962,1.162,.169,iron,M.panel)
  shades(b,q,0,25.169,.253,22.983,6,.192,.359,gasket)
  b.cub(q,0,26.781,3.862,23.138,.841,1.11,light,M.limestone)
  for(let k=0;k<12;k++){
    const u=(k-5.5)*2.043
    b.cub(q,u,26.614,2.191,.462,.491,3.718,light,M.limestone)
    b.cub(q,u,26.358,3.94,.168,.271,.339,base,M.metal)
  }
  // Stone return beside the opening carries three raised characters.
  const x=-9.276*side
  b.cub(q,x,7.541,.43,3.318,13.437,.652,stone,M.limestone)
  if(side===(north?1:-1)){
    const txt=north?'档案馆':'图书馆'
    for(const [k,c] of Array.from(txt).entries())
      castLetter(b,q,x,10.448-2.887*k,.945,2.174,2.366,.149,c,0xfffbf1,0x90887e,{font:kai,size:86})
    b.cub(q,x,2.291,.793,.79,.832,.036,0xb76054,M.panel)
    b.label(q,x,2.291,.828,.73,.773,'南邮',0xf9f3dc,{font:kai,vert:true,size:30,space:.02})
  }
}

function portico(ctx,f,north){
  const {b,site}=ctx
  const z=-6.667
  const h=4.59
  for(let s of [-1,1]){
    const g=f.sub(s*4.344,-4.431)
    b.cub(g,0,5.7,0,1.041,11.601,1.076,light,M.limestone)
    site.block(...g(),1.038,1.076,g.a,'column',11.506)
    b.cub(f,s*6.27,h-.265,-4.667,3.226,.53,3.977,stone,M.limestone)
    b.cub(f,s*6.27,h+.516,-3.133,3.226,.079,.069,alloy,M.metal)
    for(let x=0;x<17;x++)
      b.cub(f,s*(4.852+x*.176),h+.249,-3.133,.029,.495,.043,alloy,M.metal)
    curtain(b,f,s*5.921,.768,z+.08,1.749,2.83,2,[1.7],0x28435f,gasket,.053)
    const door=f.sub(7.687*s,-1.762,-s*Math.PI/2)
    b.cub(door,0,1.238,.064,1.314,2.631,.184,gasket,M.panel)
    b.cub(door,0,1.197,.183,1.247,2.526,.079,0x9f9d94,M.panel)
    b.cub(door,.503,1.035,.251,.039,.364,.062,gasket,M.metal)
  }
  // The floor behind the glazed doors is outside the walkable envelope.
  curtain(b,f,0,h+.03,z+.06,14.683,4.575,14,[2.718,3.19],0x374f64,iron,.094)
  for(let i=-2;i<3;i++){
    const x=i*1.409
    b.cub(f,x,5.976,z+.198,1.344,2.738,.181,gasket,M.metal)
    curtain(b,f,x,h+.153,z+.295,1.226,2.505,1,[.897],0x384d5b,alloy,.058)
    b.cub(f,x-.455,5.768,z+.446,.032,.917,.078,alloy,M.metal)
  }
  b.cub(f,0,8.011,z+.556,13.327,1.167,1.057,north?0xdebc8a:0x234f87,M.panel)
  decal(b,f,north?-3.489:3.576,8.011,z+1.114,.643)
  if(north){
    b.label(f,-1.756,8.037,z+1.112,2.258,.657,'校友之家',0x28272b,{font:kai,size:45,space:.211})
    b.label(f,1.886,8.022,z+1.112,3.757,.566,'南邮文创驿站',0x692d23,{size:38})
    b.cub(f,2.541,5.034,z+.52,2.38,.874,.562,0x9d9084,M.panel)
    b.label(f,2.441,5.076,z+.816,2.12,.488,'校友之家',0xfff5df,{size:31})
    b.cub(f,-4.374,7.363,-3.84,.793,.973,.112,0xf7f7f5,M.panel)
    decal(b,f,-4.374,7.481,-3.77,.386)
    b.label(f,-4.374,7.113,-3.77,.693,.167,'校友之家',0x293979,{size:25})
  }else{
    b.label(f,-.44,8.041,z+1.119,2.691,.759,'网络思政',0xf6f4e4,{font:kai,size:58,space:.008})
    b.label(f,1.816,7.967,z+1.119,1.794,.503,'工作中心',0xf6f4e4,{size:39})
    for(let s of [-1,1])b.ball(...point(f,-2.724+s*.322,8.012,z+1.134),.307,.33,.092,s<0?0x95bb57:0xebae2d,10,8,M.panel)
  }
  site.block(...f(0,z+.221),14.882,.465,f.a,'wall',9.54)
  b.cub(f,0,10.35,-3.44,15.5,.457,6.994,light,M.soffit)
  b.cub(f,0,10.04,-5.226,14.974,.687,.882,base,M.limestone)
  curtain(b,f,0,10.586,-.551,15.341,15.604,10,[1.017,3.203,5.094,7.042,9.08,11.156,13.212],0x445e75,gasket,.089)
  // Dark aluminium awning with four skylight slots and recessed downlights.
  b.cub(f,0,10.688,2.521,12.26,.908,6.685,0x414851,M.panel)
  b.cub(f,0,10.678,5.822,12.342,.943,.267,0x333c45,M.metal)
  for(const x of [-3.22,-1.092,1.092,3.22]){
    b.cub(f,x,10.226,2.658,.995,.063,4.32,0x262c31,M.metal)
    b.cub(f,x,10.201,2.639,.888,.094,4.234,0x809bac,M.pane)
    for(let z of [1.823,3.279])b.cub(f,x,10.143,z,.922,.065,.072,iron,M.metal)
  }
  for(const x of [-4.995,0,4.995])for(const v of [1.318,3.886]){
    const p=f(x,v)
    b.post(...p,10.159,10.24,.157,gasket,12,.16,M.metal)
    b.post(...p,10.141,10.172,.111,0xffefcf,12,.116,M.light)
    site.lights.push({x:p[0],z:p[1],y:10.124,r:8.53})
  }
}

export function readingWing(ctx,wing,s){
  const {b,site}=ctx,f=wing.sub(s*19.85,0,s*Math.PI/2),north=s<0
  // A passage cut out of the middle of the end wall makes room for two
  // full-height flights without pushing their feet into either footway.
  solid(ctx,f.sub(0,-23.203),61.52,32.994,25.489,stone,M.limestone)
  solid(ctx,f.sub(0,-3.707),15.36,6.018,14.91,stone,M.limestone,10.594,'ceiling')
  for(const side of [-1,1]){
    solid(ctx,f.sub(side*19.22,-3.375),23.08,6.75,25.489,stone,M.limestone)
    windows(ctx,f,side,north)
    const t=north?5.97:3.829
    border(ctx,f(8.39*side,t),f(29.733*side,t),-.068,north?1.304:1.175,.88,north?'laurel':'privet')
    border(ctx,f(11.47*side,1.524),f(29.198*side,1.524),-.061,.736,.648,'redtip')
  }
  const depth=north?7.226:5.742
  site.plaza(...f(0,depth*.5),61.67,depth+.058,f.a,'stone')
  portico(ctx,f,north)
  wingFlight(ctx,f,north)
  if(north)site.archiveDoor=f
  else site.librarySouth=f
}
