import {M} from './mesh.js'
import {rng,TAU} from './math.js'
import {alloy,point} from './route-facade.js'
import {parkedCar} from './vehicles.js'
import {volunteerVan} from './volunteer-van.js'
import {bareTree,shadeTree} from './route-grove.js'

const pale=0xf1eee3,stone=0xc9c8c4,grey=0x91928b

function archiveBays(ctx,f){
  const {site,b}=ctx
  const strip=(a,d,v,w,c,m,h)=>b.floor(...floor(a,d,v,h),d-a,w,c,f.a,m)
  function floor(a,d,v,h){
    const [x,z]=f((a+d)/2,v)
    return [x,h,z]
  }
  const slots=site.archiveSlots=[]
  for(let [a,cars] of [[-34.3,[5,2,4,null,null,null,null,0,null,null]],[45.79,['volunteer',null]]]){
    const stride=6.121,end=a+stride*cars.length
    const pad=site.plaza(...f((a+end)/2,13.454),end-a,2.455,f.a,'parking')
    pad.draw=batch=>batch.floor(...floor(a,end,13.454,-.05),end-a,2.455,0xa4a3a3,f.a,M.asphalt)
    strip(a,end,12.173,.103,pale,M.stripe,-.029)
    strip(a,end,14.608,.178,grey,M.gutter,-.045)
    strip(a,end,14.801,.021,grey,M.granite,-.031)
    b.cub(f,(a+end)*.5,.003,14.792,end-a,.205,.195,stone,M.curb)
    b.near(69,()=>{
      for(let i=a+.078;i<end-.04;i+=.757)
        b.cub(f,i,.093,14.791,.011,.029,.196,grey,M.slate)
    })
    for(let j=0;j<=cars.length;j++){
      const q=a+j*stride
      strip(q-.051,q+.051,13.31,2.323,pale,M.stripe,-.031)
      const k=cars[j]
      if(k==null)continue
      const g=f.sub(q+.5*stride,13.411,-Math.PI/2)
      const body=k==='volunteer'?volunteerVan(ctx,g,-.05):parkedCar(ctx,g,-.05,k)
      slots.push({g,body,k})
    }
  }
  for(const [a,d] of [[-34.35,-10.83],[-10.24,8.4],[9.05,28.55]]){
    const mid=(d+a)/2
    b.cub(f,mid,-.033,7.142,d-a,.157,.159,0x9f9d97,M.curb)
    strip(a,d,7.439,.332,0x999c98,M.gutter,-.032)
  }
  for(const x of [-27.701,-7.138,16.54,24.5,47.316]){
    strip(x-.393,x+.393,14.516,.302,0x495252,M.drain,-.028)
  }
  b.cub(f,-4.257,-.049,15.41,60.142,.117,.454,0x90968b,M.concrete)
  strip(-34.277,25.772,15.398,.406,0x636867,M.drain,.022)
  for(let j=-7;j<7;j++){
    const x=j*1.132
    const a=Math.max(-7.522,x),d=Math.min(7.522,x+1.027)
    if(d<=a)continue
    const p=(u,v)=>point(f,u,-.027,v)
    b.quad(p(a,7.372),p(a+.092,7.372),p(d+.092,8.294),p(d,8.294),0xd2b776,M.stripe)
  }
  strip(-7.923,7.9,8.299,.07,0xdfc683,M.stripe,-.026)
}
function plazaTree(ctx,g){
  const {b,site}=ctx
  for(let i=0;i<4;i++){
    const q=g.sub(0,0,i*Math.PI/2)
    b.cub(q,.097,.088,.859,1.716,.292,.197,stone,M.granite)
    b.cub(q,.097,.247,.859,1.714,.03,.195,0xd7d7d1,M.marble)
  }
  b.cub(g,0,.04,0,1.584,.205,1.58,0x6f6148,M.gravel)
  bareTree(ctx,g,.869)
  site.block(...g(),1.865,1.865,g.a,'prop',.26)
  for(let k=0;k<3;k++){
    const q=g.sub(0,0,k*TAU/3+.523)
    b.rod(point(q,0,.124,.673),point(q,0,2.31,.091),.043,0x684b38,7,.036,M.wood)
    b.rod(point(q,0,1.963,.17),point(q,0,2.108,.14),.044,0x365e52,7)
  }
  b.post(...g(),2.112,2.192,.184,0x394f44,9,.177,M.matte)
}

function mast(ctx,f,u,v,j,color){
  const {site,b}=ctx
  const h=!color?(j===0?14.77:13.951):11.423
  const p=f(u,v)
  b.post(...p,-.075,h,.121,0xcacbca,12,.052,M.metal)
  b.ball(p[0],h,p[1],.107,.107,.107,0xcfbb88,10,6,M.gold)
  b.post(...p,-.069,.73,.273,grey,10,.221,M.granite)
  site.pole(...p,.252,'prop',h)
  if(!color){ctx.flags.push([p[0],h-.33,p[1],j]);return}
  const uv=b.atlas.draw('flag-solid',14,14,c=>{c.fillStyle='white';c.fillRect(0,0,14,14)})
  const pos=(a,k)=>[p[0]-a*2.718,h-.203-k*1.731-.247*a,p[1]+a*.26*Math.sin(9*a+k+j)]
  for(let i=0;i<17;i++)for(let k=0;k<3;k++){
    const t=i/17,q=(i+1)/17
    b.quad(pos(t,k/3),pos(q,k/3),pos(q,(k+1)/3),pos(t,(k+1)/3),color,M.flag,uv)
  }
}

export function archiveRoad(ctx){
  const {site,b}=ctx,f=site.archiveDoor
  archiveBays(ctx,f)
  for(let [x,z,w,d] of [[49.341,21.068,13.888,12.618],[69.264,20.246,8.998,14.07],[58.362,23.741,28.426,7.682]]){
    site.plaza(...f(x,z),w,d,f.a,'stone')
  }
  b.cub(f,54.983,-.051,15.42,18.806,.042,.223,0x565853,M.drain)
  for(let i=0;i<6;i++)for(let z of [17.477,25.874]){
    const g=f.sub(45.94+5.306*i,z)
    if(!site.roadAt(...g(),1.512))plazaTree(ctx,g)
  }
  // The poles sit behind the existing bronze tripod. Stagger the
  // coloured pennants just outside the stair to the summit.
  const colors=[0x6964cb,0xbdd637,0x6fb34f,0xed3683,0xf6c043,0xc33598,0x4491cb,0xe8efdd]
  for(let j=-1;j<=1;j++)mast(ctx,f,57.87-3.729*j,50.74,j)
  b.cub(f,57.87,.154,50.74,10.983,.481,2.079,stone,M.granite)
  b.cub(f,57.87,.401,50.74,11.04,.084,2.152,0xeee9dd,M.slate)
  site.block(...f(57.87,50.74),11.073,2.168,f.a,'prop',.475)
  for(let s of [-1,1])for(let i=0;i<4;i++){
    let a=(8.235+i*3.763)
    mast(ctx,f,57.87+a*s,49.86-i*.471,i+4*s,colors[s<0?3-i:i+4])
  }
  site.reserve(...f(-3.5,16.779),68.122,6.555,f.a)
  site.reserve(...f(36.772,34.484),18.786,22.254,f.a)
}

function footLamp(ctx,g){
  const {site,b}=ctx,h=site.floor(...g()),[x,z]=g()
  b.post(x,z,h,h+.391,.117,0x3b6495,10,.107,M.metal)
  b.post(x,z,h+.375,h+3.276,.061,0x376695,8,.046,M.metal)
  b.post(x,z,h+3.264,h+3.603,.069,0xffebbb,10,.203,M.light)
  for(let k=0;k<4;k++){
    const q=g.sub(0,0,k*Math.PI/2)
    b.rod(point(q,0,h+3.223,.06),point(q,0,h+3.62,.222),.015,0x355b8d,6)
  }
  b.post(x,z,h+3.602,h+3.65,.243,0x334956,12,.253,M.metal)
  site.pole(x,z,.142,'light',h+3.631)
  site.lights.push({x,z,y:h+3.523,r:7.245})
}
export function archiveTrees(ctx){
  const {site}=ctx,f=site.archiveDoor,r=rng(4047)
  for(let x=-39.61;x<27.2;x+=4.721){
    const g=f.sub(x,r(16.867,17.669))
    if(!site.roadAt(...g(),1.19))shadeTree(ctx,g,r(.457,.582))
  }
  for(let x of [-29.488,-13.079,3.376,19.953,73.582]){
    const g=f.sub(x,x>60?17.209:15.95)
    if(!site.roadAt(...g(),.734))footLamp(ctx,g)
  }
  for(let u of [-12.33,-5.35,6.53,13.7,19.4,24.107,29.521,34.424,39.05,46.806,52.808,68.329]){
    for(let z of [21.434,29.503,38.998]){
      const g=f.sub(u+r(-1,1),z+r(-2,3),r(0,6.28))
      if(site.clear(...g(),1.52)||u>25&&u<40&&z>25&&!site.roadAt(...g(),1.44)&&site.valid(...g(),2.76))
        bareTree(ctx,g,r(.619,.869),true)
    }
  }
}
