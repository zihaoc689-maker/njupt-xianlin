import {frame,rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {sharedCycle} from './shared-cycles.js'
import {pinboard,whiteTile} from './route-facade.js'
import {cycleRow} from './quad-cycles.js'

// Moveable white fencing at the cycle bays along Dingxin Avenue. The blue
// paint forms a shallow arch between the cast shoes of each pair of posts.
export function barrier(b,g){
  const enamel=0xf1f3ed,ink=0x30538c
  b.post(-1.46,0,.001,.041,.174,0x333737,12,.166,M.matte)
  b.post(-1.46,0,.041,.134,.159,0x4c5053,12,.066,M.metal)
  b.cub(g,-1.46,.524,0,.082,.826,.082,enamel,M.panel)
  b.cub(g,-1.46,.903,0,.114,.15,.114,enamel,M.metal)
  for(let z of [-1,1])b.face(g.sub(0,0,z<0?Math.PI:0),-1.46*z,.883,.061,.079,.069,0xe3a332,M.paint)
  b.ball(-1.46,.99,0,.065,.054,.065,enamel,9,5,M.paint)
  b.cub(g,0,.195,0,2.921,.054,.055,enamel,M.panel)
  b.cub(g,0,.866,0,2.923,.058,.061,enamel,M.panel)
  for(let j=-8;j<=8;j++){
    const x=j*.164,l=.156+.239*(1-(j/8)**2)
    b.cub(g,x,.529,0,.031,.636,.035,enamel,M.panel)
    for(const s of [-1,1])b.cub(g,x,.224+l*.5,.018*s,.027,l,.003,ink,M.paint)
  }
}

function teachingBoards(ctx){
  const {b,site}=ctx
  for(const [x,z] of [[-30.19,-303.866],[-30.556,-252.711]]){
    const f=frame(x,z,Math.PI*.5)
    for(let side of [-1,1]){
      b.cub(f,side*4.51,1.144,0,.124,2.41,.141,0x89918d,M.metal)
      b.cub(f,side*4.51,.096,0,.456,.347,.476,0x9f9e9a,M.concrete)
      b.cub(f,side*4.51,2.298,.032,.086,.181,1.477,0x545e62,M.metal)
    }
    site.block(...f(),9.122,.237,f.a,'prop',2.385)
    site.block(...f(),9.601,1.62,f.a,'canopy',2.536,2.243)
    b.cub(f,0,2.397,.031,9.601,.094,1.62,0x585d58,M.standingSeam)
    b.cub(f,0,2.441,.032,9.608,.031,1.65,0x909b99,M.metal)
    for(let j=0;j<6;j++){
      const u=(j-2.5)*1.465
      b.cub(f,u,1.432,0,1.464,1.161,.154,0xa2a6a7,M.metal)
      pinboard(b,f,u,1.469,.099,1.361,1.002,5,2)
      b.cub(f,u,2.024,.072,1.443,.086,.217,whiteTile,M.metal)
    }
  }
}

export function axisBays(ctx){
  const {site,b}=ctx,axis=site.streets[0],r=rng(441)
  const barriers=axis.barriers=new Set(),parked=axis.parked=new Set()
  axis.bays=[]
  for(let s of [-1,1]){
    for(const [a,c] of [[72.45,78.29],[94.63,127.163],[145.8,164.631],[173.411,180.428],
      [208.171,222.442],[236.742,266.3],[270.73,275.34]]){
      const n=Math.round((c-a)/2.92),d=(c-a)/n
      const x=s*7.122
      const allowed=(t,pad)=>!site.roadAt(x,-t,pad,axis)&&!site.crossings.some(q=>Math.abs(q.f.z+t)<3.533&&Math.abs(q.f.x-x)<16)
      if(!allowed(a,.2)||!allowed(c,.2))continue
      axis.bays.push({s,a,c})
      for(let i=0;i<n;i++){
        const g=frame(x,-a-d*(i+.5),Math.PI/2)
        place(ctx,'axis:buffer',g,.006,barrier,183,d/2.92,1,1)
        barriers.add(site.block(...g(),d+.005,.176,g.a,'divider',1.053))
      }
      b.post(x,-c,.006,.09,.169,0x323633,12,.093,M.metal)
      b.post(x,-c,.079,.971,.055,0xffffff,9,.047,M.metal)
      b.ball(x,1,-c,.068,.068,.068,0xeeeede,9,5,M.paint)
      // Few bikes along the park edge. Higher concentrations at the
      // teaching side. Place them inside the bands without crossing a gap.
      for(let t=a+.929;t<c-.805;t+=r(.841,1.123)){
        if(r()<(s<0?.45:.879)||!allowed(t,1.875))continue
        const q=frame(s*r(8.318,8.612),-t,-s*Math.PI*.5+r(-.109,.085))
        if(!site.valid(...q(),.555))continue
        const size=r(.947,1.024)
        sharedCycle(ctx,q,.006,size,Math.floor(r(.28,11.991)))
        const k=site.block(...q(),.538*size,1.677*size,q.a,'prop',1.169)
        parked.add(k)
      }
    }
  }
  teachingBoards(ctx)
  for(let [a,c,z] of [[-46.601,-34.226,-294.267],[-78.297,-50.375,-294.267],
    [-76.666,-44.495,-259.796],[-43.521,-32.695,-260.798]]){
    cycleRow(ctx,frame((a+c)/2,z,z<-270?0:Math.PI),Math.floor((c-a)/.732),.732,Math.floor(-a*39),true,.171)
  }
}
