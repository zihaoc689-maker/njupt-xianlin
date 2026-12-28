import {frame,pt,DEG,TAU} from './math.js'
import {point} from './route-facade.js'
import {topiary} from './topiary.js'
import {M} from './mesh.js'
import {trafficSign} from './route-signs.js'

// Each curved strip is a thick swept panel. Staggered starts on the west
// and the tight fan at the other end remain legible from a moving bicycle.
function band(b,g,k,tint){
  const w=.576-k*.036
  function p(t,edge,depth){
    const u=(t-.5)*(10.89-k*.982)+k*.605
    const y=.962+(2.117+k*.192)*Math.sin(Math.PI*t)+k*.59*(1-t*t)+edge*w
    return point(g,u,y,.537-k*.191+depth*.139)
  }
  for(let j=1;j<=42;j++){
    const a=(j-1)/42,c=j/42
    for(let s of [-1,1]){
      b.quad(p(a,0,s),p(c,0,s),p(c,1,s),p(a,1,s),tint,M.paint)
      const e=s<0?0:1
      b.quad(p(a,e,1),p(c,e,1),p(c,e,-1),p(a,e,-1),tint,M.panel)
    }
  }
  for(let t of [0,1])b.quad(p(t,0,1),p(t,0,-1),p(t,1,-1),p(t,1,1),tint,M.panel)
}
export function rainbowJunction(ctx){
  const {site,b}=ctx,W=site.westRide,g=frame(...pt(871,1243),-24.26*DEG)
  W.rainbow=g
  for(let i=0;i<42;i++){
    const q=W.nw(i*360/42,7.864)
    topiary(ctx,q,.302,1.395,2.278,.422,'plum')
  }
  b.post(g.x,g.z,.299,.398,5.813,0x948374,48,5.733,M.gravel)
  for(let s of [-1,1]){
    b.cub(g,0,.681,.44*s,12.48,.664,1.458,0xe6e5df,M.marble)
    b.cub(g,0,1.012,.44*s,12.503,.076,1.501,0xf1efe8,M.marble)
  }
  const colors=[0xc32746,0x566abb,0x749c36,0xd23f56]
  for(let i=0;i<4;i++)band(b,g,i,colors[i])
  for(let i=0;i<18;i++){
    const x=i*.319-3.635
    const y=1.381+.111*Math.sin(i*TAU/6),Z=.081
    b.cub(g,x,y,Z,.141,2*(y-1.039),.823,0xd6ddd9,M.metal)
    b.cub(g,x,1.217,.009,.292,.073,.788,0xe9ece6,M.panel)
  }
  for(let a of [141,-23,-118])trafficSign(ctx,W.nw(a,9.143),'ring',Math.PI*.5)
  for(let u of [-5.73,-1.37,4.72])for(let s of [-1,1]){
    const q=g.sub(u,s*2.377)
    b.cub(q,0,.403,0,.379,.145,.267,0x4c5256,M.metal)
    b.cub(q,0,.498,0,.311,.046,.203,0xffe4a8,M.light)
  }
  site.lights.push({x:g.x,z:g.z,r:8.73})
}
