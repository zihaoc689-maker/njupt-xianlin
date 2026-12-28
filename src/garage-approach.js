import {M} from './mesh.js'
import {activities as f} from './blocks.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {fence} from './activity-parts.js'
import {clamp} from './math.js'
import {round} from './route-signs.js'

const g=f.sub(-21.108,-41.195)
const run=25.248,width=7.428,side=.43,cover=2.016,drop=3.441
const blue=0x255a9c,steel=0x92999a,tile=0xd6d6cf,orange=0xbb6737
const Y=v=>{
  // Two vertical curves ease the transition from level paving into
  // a constant gradient and out to the threshold at the rolling gate.
  const z=clamp(v-1.071,0,run-1.071),length=run-1.071,blend=2.869
  const low=u=>.5*u*u/blend
  const rise=z<blend?low(z):z>length-blend?length-blend-low(length-z):z-.5*blend
  return -.038-drop*rise/(length-blend)
}

function way(b,g,d){
  b.cub(g,0,0,.034,.648,.343,.067,steel,M.metal)
  b.face(g,0,0,.069,.635,.323,0xf0efe8,M.panel)
  for(let j=-1;j<=1;j++){
    const x=j*.194
    for(let s of [-1,1])b.quad([x+.088*d,s*.16,.071],[x-.021*d,0,.071],
      [x-.119*d,0,.071],[x-.008*d,s*.16,.071],blue,M.paint)
  }
}
function garagePost(b,g){
  b.post(0,0,-.106,3.084,.046,steel,9,.043,M.metal)
  b.post(0,0,.003,.072,.109,steel,10,.074,M.metal)
  b.cub(g,0,2.695,.075,1.107,1.338,.048,alloy,M.metal)
  b.face(g,0,2.695,.102,1.068,1.292,0xefeee3,M.panel)
  b.face(g,0,2.899,.104,1.061,.889,blue,M.paint)
  b.label(g,-.154,2.914,.107,.483,.732,'P',0xffffff,{font:'Arial',size:68,bold:800})
  b.label(g,0,2.235,.108,.895,.205,'地下停车场',0x252c3a,{size:21,space:.04})
  b.rod([.432,3.177,.115],[.164,2.758,.115],.013,0xffffff,5)
  b.tri([.134,2.724,.113],[.124,2.853,.113],[.243,2.763,.113],0xffffff)
  b.cub(g,0,1.462,.071,1.324,.924,.049,steel,M.metal)
  b.face(g,0,1.461,.097,1.308,.897,0xf2eee2,M.panel)
  b.face(g,0,1.176,.106,1.306,.342,blue,M.paint)
  b.label(g,0,1.175,.116,1.194,.137,'非机动车禁止入内',0xffffff,{size:19,space:.04})
  round(b,g,-.305,1.621,'horn',.261)
  round(b,g,.31,1.621,5,.261)
  for(let h of [1.233,1.727,2.201,2.943])b.cub(g,0,h,-.013,.963,.042,.027,steel,M.metal)
}
function speedBump(b,g){
  const n=22,step=width/n
  for(let i=0;i<n;i++){
    const col=i%2?0x28282b:0xc0aa69,x=(i+.5-n/2)*step
    const at=(u,j)=>[x+u,.041*Math.sin(j*Math.PI/6),-.191+j*.06375]
    for(let k=0;k<6;k++)b.quad(at(-step/2,k),at(-step/2,k+1),at(step/2,k+1),at(step/2,k),col,M.matte)
    for(let v of [-.116,.116])b.post(x,v,.024,.032,.017,0x848780,6)
  }
}
function frameSigns(b,f){
  for(let [i,k] of [5,'horn','park','2.0m'].entries()){
    round(b,f,-1.447+i*.821,.022,k,.32)
  }
  for(let s of [-1,1]){
    b.cub(f,s*2.317,0,.047,.92,.499,.092,s<0?blue:0xb23227,M.metal)
    b.label(f,s*2.314,.008,.102,.724,.237,s<0?'入口':'出口',0xffffff,{size:28,space:.263})
  }
}
function grate(b,g){
  b.floor(0,0,0,width,.362,0x2f3536,0,M.drain)
  for(let i=0;i<=5;i++)b.cub(g,0,.017,i*.063-.156,width,.018,.018,0x6e7373,M.metal)
  for(let i=-25;i<=25;i++)b.cub(g,i*.144,.018,0,.011,.019,.329,0x818583,M.metal)
}
export function garageApproach(ctx){
  const {b,site}=ctx,A=site.activity,length=run+cover
  const landing=g.sub(0,length/2)
  const slab=site.platform(...landing(),width+.19,length,g.a,Y(0),Y(length))
  slab.stack=(x,z)=>Y(g.local(x,z)[1])
  const corner=(x,z)=>g(x*(width/2+.124),z)
  const hole=[corner(-1,.041),corner(1,.041),corner(1,length-.193),corner(-1,length-.193)]
  A.ramp={frame:g,hole,y:Y,run,length,width}
  site.reserve(...landing(),width+1.664,length+1.423,g.a).motors=true
  site.plaza(...g(0,-1.531),width+1.538,3.101,g.a,'slab')
  // Cut all the way through the ground slab. A mesh of closely spaced
  // transverse ribs follows the same easing curves as the player's feet.
  const n=94,step=length/n,W=width*.5
  const p=(s,z,dy=0)=>point(g,s*(W+.098),Y(z)+dy,z)
  for(let i=0;i<n;i++){
    const a=i*step,d=a+step
    b.quad(p(-1,a),p(-1,d),p(1,d),p(1,a),0x686969,M.asphalt,[0,a,0,d,width,d,width,a])
    if(i>6&&i<80){
      for(let j=0;j<3;j++){
        const z=a+step*j/3
        b.quad(p(-1,z,.003),p(-1,z+.027,.013),p(1,z+.027,.013),p(1,z,.003),0x363a3b,M.metal)
        b.quad(p(-1,z+.027,.013),p(-1,z+.054,.003),p(1,z+.054,.003),p(1,z+.027,.013),0x919494,M.metal)
      }
    }
  }
  for(let s of [-1,1]){
    const q=g.sub((W+side*.5)*s,length/2,-Math.PI*.5*s)
    b.cub(q,0,-1.612,0,length,4.014,side,tile,M.smallTile)
    b.cub(q,0,.407,0,length,.047,side+.031,0xb8b9b8,M.granite)
    site.block(...q(),length,side,g.a-Math.PI*.5*s,'rail',1.574,-4.38)
    fence(ctx,q,length-.175,.431,1.126)
    for(let j=0;j<6;j++){
      const v=4.316+j*3.667
      const sign=g.sub(s*(W-.015),v,-Math.PI*.5*s)
      place(ctx,'garage-chevron'+s,sign,Y(v)+.586,(b,g)=>way(b,g,s),106,1,1,1,false)
      b.cub(sign,1.547*s,Y(v)+.757,.027,.143,.206,.06,orange,M.panel)
    }
  }
  place(ctx,'garage-breaker',g.sub(0,.318),Y(.318)+.004,speedBump,73)
  for(let d of [.894,run-.277])place(ctx,'garage-channel',g.sub(0,d),Y(d)+.003,grate,68)
  const gate=g.sub(0,length-.134,Math.PI),roof=g.sub(0,run+.91)
  const low=Y(run)
  b.cub(roof,0,-.262,0,width+.261,.556,2.221,tile,M.smallTile)
  b.cub(roof,0,.213,0,width+.032,.464,2.052,0xcecec7,M.smallTile)
  site.block(...roof(),width+.233,2.138,g.a,'canopy',.456,-.541)
  fence(ctx,g.sub(0,run+.113),width+.212,.448,1.116)
  const beam=g.sub(0,run-.193,Math.PI)
  b.cub(beam,0,-.419,-.106,width+.419,.934,.313,0xd6d7d5,M.smallTile)
  place(ctx,'garage-header',beam,-.286,frameSigns,146)
  for(let j=-2;j<=2;j++)b.cub(beam,1.419*j,-.896,-.573,.834,.036,.051,0xffefc7,M.light)
  b.cub(gate,0,low+1.614,0,width+.128,3.597,.436,0x24272c,M.panel)
  for(let i=0;i<20;i++)b.cub(gate,0,low+.033+i*.145,.262,width,.023,.083,0x33383b,M.metal)
  site.block(...gate(),width+.481,.482,g.a,'wall',.116,-4.218)
  site.block(...g(0,run+.057),width+.459,.13,g.a,'rail',1.566,-.803)
  for(const [x,z,a] of [[-26.477,-43.486,1.919],[15.774,-51.967,Math.PI]]){
    const sign=f.sub(x,z,a)
    place(ctx,'underground-p',sign,-.116,garagePost,169)
    A.fittings.push(site.pole(...sign(),.086,'light',3.341))
  }
}
