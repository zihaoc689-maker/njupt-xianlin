import {frame,pt,TAU,rng,lerp} from './math.js'
import {M} from './mesh.js'
import {sweep} from './spline.js'
import {card} from './leaves.js'
import {place} from './details.js'
import {rock} from './stone.js'

export const scholarStone=frame(...pt(1114,2321),1.22)
export function scholarGrove(ctx){
  const {site}=ctx,f=scholarStone
  site.reserve(-43.01,-417.36,43.1,66.47).meadow=true
  rock(ctx,f,7.96,3.22,2.6,'天道酬勤',false,0xb5a192)
  // Small open-grown pines frame a much denser, darker backdrop. Protect
  // both the view from the east and the desire line beside the inscription.
  for(const [u,v,size,kind='gardenPine'] of [
    [-7.75,-1.7,.51],[7.78,-2.4,.62],[10.31,-6.48,.54],[12.86,-1.4,.65],
    [-12.84,-1.13,.64],[-15.35,-6.1,.84],[-8,-7.3,.97],[-6.07,-11.927,1.17],
    [-2.61,-7.41,.683,'plum'],[3.501,-5.74,.59,'camphor'],[.72,-12.63,.989],
    [3.42,-17.8,1.164],[7.776,-11.16,.875],[10.23,-16.73,.651,'plum'],
    [-14.129,-11.74,1.128,'camphor'],[-17.4,-14.81,1.022],[-20.038,-6.194,.575],
    [-22.34,.29,.681,'plum'],[-24.43,-11.773,1.054],[-19.95,5.88,.724],
    [11.054,5.28,.597],[-13.31,6.51,.65],[8.99,-.09,.486]
  ]){
    const p=f(u,v)
    if(!site.roadAt(...p,1.26)&&!site.blocked(...p,1.1)&&p[0]>-64.49)ctx.trees.push([...p,size,kind])
  }
  const r=rng(1387)
  for(let i=0;i<76;i++){
    const a=i*2.399,k=i<26?1:1+r(0,.54)
    const x=Math.cos(a)*k*r(3.68,4.28),v=Math.sin(a)*k*r(1.13,1.53)
    place(ctx,'long-grass',f.sub(x,v,r(0,TAU)),-.127,fringe,39,r(.72,1.28),r(.52,1.06),r(.79,1.23),false)
  }
}
function fringe(b){
  const r=rng(330)
  for(let k=0;k<54;k++){
    const a=k*2.399,f=frame(r(-.21,.21),r(-.148,.148),a)
    const h=r(.077,.315),w=r(.004,.017)
    const v=(x,y,z)=>{const [u,d]=f(x,z);return [u,y,d]}
    const col=[0x768832,0x91a338,0x748924,0x99aa47,0x5e8631][k%5]
    const p=v(-w,-.002,0),q=v(w,-.002,0)
    const t=v(-w*.53,h*.772,.041),g=v(w*.53,h*.772,.041)
    b.quad(p,q,g,t,col,M.blade)
    b.tri(t,g,v(0,h,.11),col,M.blade)
  }
}

// Open-grown conifers have broad, gently upturned whorls with pointed
// tufts of needles. Share the skeleton across distances and trim only the
// secondary shoots, so the tiers remain in the same place on approach.
export function gardenPine(b,lod,variant){
  const r=rng(212+variant*70),sprig=rng(742+variant)
  const bark=0x685444,leaf=[0x4f8139,0x628a32,0x366d34,0x316638,0x789541]
  const at=(h,a=0,d=0)=>[.163*Math.sin(h*.568)+Math.sin(a)*d,h,.122*Math.sin(h*.786)+Math.cos(a)*d]
  const leader=Array.from({length:12},(_,i)=>at(-.33+.66*i))
  sweep(b,leader,leader.map((_,i)=>.179-.0149*i),bark,M.bark,lod===0?14:6)
  if(lod===2){
    for(let j=0;j<5;j++)card(b,8,0,4.01,0,5.686,8.362,j*2.399,.19*(j%2?1:-1),leaf[j],[0,3.3,0],.13)
    return b.bake()
  }
  for(let j=0;j<8;j++){
    const h=1.368+j*.69,n=j<6?5:4
    for(let i=0;i<n;i++){
      const a=j*2.004+TAU*i/n+r(-.241,.231),base=h+r(-.163,.153)
      const radius=(1.149+1.053*Math.sin(j*.368+.62))*r(.794,1.143)
      const rise=r(.26,.739)
      const p=t=>at(base+t*t*rise-.071*Math.sin(t*Math.PI),a+.119*Math.sin(t*7),radius*t)
      const line=[p(0),p(.33),p(.672),p(1)]
      sweep(b,line,[.059,.047,.029,.009],bark,M.bark,lod?3:6)
      for(let k=0;k<3;k++){
        const s=(k-1)*.769
        const start=line[2],v=k===1?line[3]:at(base+.489+sprig(.016,.279),a+s*.49,radius*.91)
        if(k!==1&&!lod)b.rod(start,v,.021,bark,5,.006,M.bark,false)
        const count=lod?2:3
        for(let l=0;l<count;l++){
          const scale=sprig(.891,1.477)*(lod?1.468:1)
          card(b,8,...v,scale,scale*.829,a+s+l*1.98,sprig(.32,1.539),
            leaf[(i+k+l)%5],[start[0],base-.319,start[2]],sprig(-.91,.817),lod?0:.122)
        }
        if(!lod&&k===1){
          for(let m=0;m<5;m++){
            const ang=m*2.399+a,tip=[v[0]+.328*Math.sin(ang),v[1]+sprig(.153,.41),v[2]+.323*Math.cos(ang)]
            b.rod(v,tip,.013,bark,4,.004,M.bark,false)
            for(let o=0;o<14;o++){
              const rad=sprig(.066,.219),y=sprig(.056,.181),t=o*2.399
              const q=[tip[0]+rad*Math.cos(t),tip[1]+y,tip[2]+rad*Math.sin(t)]
              const e=tip.map((n,k)=>lerp(n,v[k],o/18))
              b.tri(e,q,[e[0]+.012,e[1],e[2]-.006],leaf[o%5])
            }
          }
        }
      }
    }
  }
  return b.bake()
}

// Three low, weathered sitting stones from the west lawn. The central
// seat height is fixed and the shoulders fall away into the clover.
export function treeSeats(ctx,f,letters){
  const {b,site}=ctx,r=rng(298)
  for(const [i,[u,v,turn,w,d,h,col]] of [
    [2.973,-1.81,-.287,1.391,.865,.456,0x928b74],
    [3.858,1.023,.483,1.023,.826,.481,0x807965],
    [-3.331,1.123,-.466,1.613,.98,.478,0x65665f]
  ].entries()){
    const g=f.sub(u,v,turn),floor=site.floor(g.x,g.z)
    const j=.537+i*.021
    const shape=t=>Math.sign(t)*Math.abs(t)**j
    b.ball(g.x,floor+.029,g.z,w*.5,(h-.029)/.862,d*.5,col,19,9,M.bank,(x,y,z)=>{
      const bend=.143*y,bulge=1+.051*Math.sin(x*6.349+z*2.999+y*4.221)+.082*z
      const q=shape(x)*bulge+bend,p=shape(z)*bulge+x*.124
      const world=g(q*w*.5,p*d*.5)
      return [(world[0]-g.x)*2/w,Math.min(.862+x*.044+Math.cos(7*z+4*x)*.022,
        shape(y)+.158*x-.087*z+.069*Math.sin(z*4.67+x*7.21)),(world[1]-g.z)*2/d]
    })
    site.block(g.x,g.z,w*.921,d*.871,g.a,'prop',floor+h)
    const [x,z]=g(0,d*.225)
    ctx.seats.push({x,z,y:floor+h-.455,a:g.a,stone:true})
    for(let j=0;j<29;j++){
      const a=j*2.399,s=r(.65,1.27)
      const p=g.sub(Math.sin(a)*(w*.54+r(-.021,.169)),Math.cos(a)*(d*.526+r(-.024,.146)),a)
      place(ctx,'long-grass',p,floor-.013,fringe,41,s,s*.53,s,false)
    }
  }
  for(let j=0;j<29;j++){
    const a=j*2.399,s=r(.69,1.021)
    const p=f.sub(Math.sin(a)*r(.66,1.126),Math.cos(a)*r(.74,1.079),a)
    place(ctx,'long-grass',p,-.13,fringe,41,s,s*.832,s,false)
  }
  for(let j=0;j<30;j++){
    const p=letters.sub(r(-1.842,1.8),r(-.189,.167),r(0,TAU)),s=r(.35,.617)
    place(ctx,'long-grass',p,-.128,fringe,39,s,s*.64,s,false)
  }
}
