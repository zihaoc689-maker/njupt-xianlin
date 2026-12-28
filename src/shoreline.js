import {basin,waterY,banks} from './basins.js'
import {frame,dist,middle,rng,TAU,lerp,pt} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {border} from './topiary.js'
import {routeLamp} from './route-light.js'

const masonry=[0xb5a794,0x908d7d,0xa7a394,0xbbad98,0x999589,0xb29e85,0x848782,0xc4b69f]
// Split a strip of coursed rubble into irregular stone faces. Every cell
// is inset from the joint, then bevelled in depth toward the exposed face.
function rubble(b,variant){
  const r=rng(2121+variant*594)
  const nodes=[]
  for(let i=0;i<8;i++)for(let j=0;j<4;j++)nodes.push([i+r(.161,.831),j+r(.072,.899)])
  for(const [cx,cy] of nodes){
    let polygon=[[0,0],[8,0],[8,4],[0,4]]
    for(const [u,v] of nodes){
      if(u===cx&&v===cy||Math.abs(u-cx)>2.6||Math.abs(v-cy)>3.12)continue
      const side=([x,y])=>((x-u)**2-(x-cx)**2)+.591*((y-v)**2-(y-cy)**2)
      const clipped=[]
      let a=polygon.at(-1),s=side(a)
      for(const p of polygon){
        const t=side(p)
        if(s*t<0)clipped.push([lerp(a[0],p[0],s/(s-t)),lerp(a[1],p[1],s/(s-t))])
        if(t>=0)clipped.push(p)
        a=p;s=t
      }
      polygon=clipped
    }
    const height=r(.071,.139),tone=masonry[Math.floor(r(0,masonry.length))]
    const point=(x,y,h)=>[(x-4)*.49,-1.47+y*.327,h]
    const ring=(p,s,h)=>point(lerp(cx,p[0],s),lerp(cy,p[1],s),h)
    const front=polygon.map(p=>ring(p,r(.797,.931),height+r(-.019,.016)))
    const back=polygon.map(p=>ring(p,.981,.006))
    const tip=point(cx,cy,height+.014)
    for(let j=0;j<polygon.length;j++){
      const k=(j+1)%polygon.length
      b.tri(tip,front[j],front[k],tone,M.bank)
      b.quad(back[j],back[k],front[k],front[j],tone,M.bank)
    }
  }
}

function outlet(b){
  // Recessed damp bore, dressed granite voussoirs, dark throat and invert
  // meeting the waterline. Only the upper portion shows above the water.
  const v=(a,r,z)=>[Math.cos(a)*r,-.887+Math.sin(a)*r,z]
  for(let i=0;i<30;i++){
    const a=i*TAU/30,t=a+TAU/30
    const col=i%3?0xb2a693:0xa09784
    b.quad(v(a,.471,.313),v(a,.616,.298),v(t,.616,.298),v(t,.471,.313),col,M.bank)
    b.quad(v(a,.458,.267),v(a,.471,.313),v(t,.471,.313),v(t,.458,.267),0x786f62,M.slate)
    b.quad(v(a,.616,.298),v(t,.616,.298),v(t,.617,.002),v(a,.617,.002),col,M.bank)
    b.quad(v(a,.458,.049),v(a,.458,.267),v(t,.458,.267),v(t,.458,.049),0x393e38,M.bank)
    b.tri(v(0,0,.043),v(a,.46,.049),v(t,.46,.049),0x151e20)
    if(i%2===0)b.rod(v(a,.479,.314),v(a,.611,.303),.0057,0x7d7569,4)
  }
}

function foundations(ctx){
  const {b}=ctx
  // Continuous slab between the two existing parapets, with projecting
  // edge beams and two lower rows of piers instead of grass under the deck.
  const point=(s,i,y)=>[banks[s][i][0],y,banks[s][i][1]]
  for(let k=10;k<14;k++){
    for(const y of [-.072,-.442]){
      b.quad(point(0,k,y),point(0,k+1,y),point(1,k+1,y),point(1,k,y),0x938f80,M.slate)
    }
    for(const s of [0,1]){
      const f=middle(banks[s][k],banks[s][k+1]),w=dist(banks[s][k],banks[s][k+1])
      b.cub(f,0,-.272,0,w+.1,.542,.319,0xb3afa3,M.panel)
      b.cub(f,0,-.434,0,w+.114,.107,.418,0x827c70,M.slate)
      b.cub(f,0,-.147,0,w+.143,.109,.448,0xd3d0c2,M.granite)
      if(k===10)continue
      const g=frame(...banks[s][k],f.a)
      const t=s?-1:1
      b.cub(g,0,-.607,t*.83,2.158,.264,2.413,0x9a958a,M.panel)
      b.cub(g,0,-.841,t*.89,1.412,.23,2.182,0xa29888,M.granite)
      b.cub(g,0,-1.16,t*.995,1.127,.69,2.171,0x969085,M.bank)
      b.cub(g,0,waterY+.029,t*.994,1.326,.148,2.34,0x766e62,M.bank)
    }
  }
  // Foundations beneath the drum and Ganlin Xie descend below both the
  // reflection plane and the edges of the staggered curtain wall.
  b.post(55.2,-55.1,waterY-.29,.226,23.341,0x8f8b7e,64,23.301,M.bank)
  b.box(83.02,-.826,-55.1,16.716,1.726,26.161,0x958f83,0,M.bank)
  b.box(83.02,-.316,-55.1,16.894,.216,26.411,0xa7a294,0,M.granite)
  b.box(83.02,waterY+.08,-55.1,16.868,.168,26.342,0x676b64,0,M.bank)
}

export function stoneShore(ctx){
  const {b}=ctx,r=rng(81651)
  const bank=banks[0]
  for(let i=0;i<basin.length;i++){
    const a=basin[i],q=basin[(i+1)%basin.length],f=middle(a,q),w=dist(a,q)
    const crossing=bank.includes(a)&&banks[1].includes(q)||bank.includes(q)&&banks[1].includes(a)
    // This exact return joins the triangulated lawn to the lake bed even
    // where successive spans meet on a sharp, inward corner.
    b.quad([a[0],-.093,a[1]],[q[0],-.093,q[1]],[q[0],waterY-.257,q[1]],[a[0],waterY-.257,a[1]],0x585c54,M.bank)
    if(crossing)continue
    b.beam(a,q,-.032,.58,.24,0xaca999,M.rock)
    b.cub(f,0,-.148,.131,w+.081,.129,.334,0xa8a499,M.bank)
    const drain=i===19
    const spans=drain?[[-w*.5,-.59],[.59,w*.5]]:[[-w*.5,w*.5]]
    if(drain){
      place(ctx,'sluice',f,0,outlet,181)
      b.cub(f,0,-.23,.077,1.227,.147,.138,0xb7ad96,M.bank)
      for(const s of [-1,1])b.cub(f,.522*s,-.508,.064,.278,.529,.116,0x989079,M.bank)
    }
    for(const [left,right] of spans){
      const n=Math.max(1,Math.round((right-left)/3.932)),pitch=(right-left)/n
      for(let j=0;j<n;j++){
        const g=f.sub(left+pitch*(j+.5),0),v=Math.floor(r(0,5))
        place(ctx,'bank-stone-'+v,g,0,b=>rubble(b,v),174,pitch/3.92,1,1,false)
      }
    }
  }
  irregularBanks(ctx)
  foundations(ctx)
  fountain(ctx)
}

function fountain(ctx){
  const {b}=ctx,[x,z]=pt(1355,2846),f=frame(x,z)
  const r=1.336
  for(let i=0;i<32;i++){
    const g=f.sub(0,0,i*TAU/32),p=g(0,r),q=f.sub(0,0,(i+1)*TAU/32)(0,r)
    b.rod([p[0],waterY+.032,p[1]],[q[0],waterY+.032,q[1]],.05,0x707e7b,7,.051,M.metal,false)
    if(i%2)continue
    b.post(...p,waterY-.107,waterY+.116,.066,0x607271,8,.044,M.metal)
    b.post(...p,waterY+.117,waterY+.157,.053,0xc1ad7a,9,.034,M.metal)
  }
  b.post(x,z,waterY-.18,waterY+.118,.284,0x546762,18,.251,M.metal)
  b.post(x,z,waterY+.113,waterY+.193,.214,0x929f9a,18,.19,M.metal)
}

function riverRock(b,i){
  const r=rng(94815+i*53),a=r(-.37,.34),edge=r(.6,.81),cut=r(.62,.93)
  const signed=t=>Math.sign(t)*Math.pow(Math.abs(t),edge)
  const shape=(x,y,z,j,k)=>{
    const swell=1+.123*Math.sin(x*8+y*2+z*4+i)+.061*Math.sin(5.315*j+k*3.22)
    return [signed(x)*swell+.166*y,signed(Math.min(cut,y))+.11*x-.161*z+.033*Math.cos(7*x+5*z),
      signed(z)*swell+a*y]
  }
  b.ball(0,0,0,.83,.7,.666,[0xa39988,0xaea58c,0xbcb4a4,0xc3b3a0,0x938675,0xa59b82][i],
    13,8,M.bank,shape)
}
export function irregularBanks(ctx){
  const r=rng(13841)
  // Boulders at the natural returns, below the level of the walk. Keep
  // the opposite side of both abutments and the boat landing unobstructed.
  for(const [first,last] of [[0,4],[6,9],[10,14],[27,32],[34,45],[46,52],[64,68]]){
    for(let i=first;i<last;i++){
      const a=basin[i],q=basin[i+1],f=middle(a,q),w=dist(a,q)
      for(let t=-w*.5;t<w*.5;t+=r(.68,1.492)){
        if(r()<.148)continue
        const s=r(.662,1.375),j=Math.floor(r(0,6))
        const g=f.sub(t,r(.584,1.145),r(-.52,.52))
        const base=waterY+r(.25,.579)
        place(ctx,'river-stone-'+j,g,base,b=>riverRock(b,j),191,r(.928,1.42)*s,s,r(.843,1.2)*s,true)
        if(r()<.72){
          const h=f.sub(t+r(-.51,.51),r(1.376,2.27),r(-1.16,1.11)),size=r(.39,.947)
          place(ctx,'river-stone-'+j,h,waterY+.054,b=>riverRock(b,j),156,size,.814*size,size,true)
        }
      }
    }
  }
}

// The pedestrian strip runs between a lakeside blue rail and staggered
// stone troughs at the carriageway edge. Leave room at the ramps and
// the lakeside trail. Every light occupies a break between two troughs.
export function deckDetails(ctx){
  const {site}=ctx,{bridge:at}=site.southRide
  const stations=[40.45,68.92,96.82,124.92,152.74,180.62,201.73]
  for(const s of [-1,1]){
    const planter=(l,h,index)=>{
      const cuts=at.cuts(l,h)
      for(let i=1;i<cuts.length;i++){
        const a=cuts[i-1],z=cuts[i]
        if(z-a<.22)continue
        const p=at(a,s*6.831)(),q=at(z,s*6.831)()
        const low=Math.min(site.floor(...p),site.floor(...q))
        border(ctx,p,q,low,.868,.545,index%3||s>0?'redtip':'privet',true)
      }
    }
    for(let j=0;j<stations.length;j++){
      const t=stations[j]
      const lamp=at(t,s*6.753)
      if(!site.roadAt(...lamp(),.51,site.southRide.deck))routeLamp(ctx,lamp,s)
      if(j===stations.length-1)break
      const a=t+1.594,z=stations[j+1]-1.71
      if(j===5&&s<0)continue
      const mid=(a+z)/2
      planter(a,mid-.82,j)
      planter(mid+.82,z,j+1)
    }
  }
}

