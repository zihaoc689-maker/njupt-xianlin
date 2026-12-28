import {activities as f} from './blocks.js'
import {M} from './mesh.js'
import {clamp,dist,middle,rng} from './math.js'
import {point} from './route-facade.js'
import {osmanthus} from './osmanthus.js'
import {topiary} from './topiary.js'
import {place} from './details.js'
import {globePost} from './globe-light.js'
import {leaves} from './roadside.js'
import {parkedCar} from './vehicles.js'

const toe=55.853,crest=76.973,level=1.271
const road=z=>.007+(level-.007)*clamp((z-toe)/(crest-toe))
const soil=z=>road(z)+.356-.199*clamp((z-56)/(crest-56))
const west=-8.965,east=54.974
const path=(x,y,z)=>point(f,x,y,z)

function base(ctx){
  const {site,b}=ctx
  function deck(a,d,z,v){
    const w=d-a,h=v-z,g=f.sub((a+d)/2,(z+v)/2)
    b.quad(path(a,road(v),v),path(d,road(v),v),path(d,road(z),z),path(a,road(z),z),
      0x959494,M.roadSlab,[a,v,d,v,d,z,a,z])
    site.platform(...g(),w,h,g.a,road(v),road(z),0,(x,z)=>road(f.local(x,z)[1]))
    site.reserve(...g(),w,h,g.a).motors=true
  }
  deck(west,east,toe,crest)
  deck(west,east,crest,78.147)
  deck(west,29.567,78.147,81.907)
  deck(19.617,29.567,81.907,92.598)
  // Full height reveals on the two free ends of the rising walk.
  for(let x of [west,east]){
    const z=x===east?78.136:81.899
    for(let [l,r] of [[toe,crest],[crest,z]]){
      b.quad(path(x,-.146,l),path(x,-.146,r),path(x,road(r),r),path(x,road(l),l),
        0x7c7774,M.smallTile,[l,0,r,0,r,road(r),l,road(l)])
    }
    const side=x===east?1:-1
    const rail=f.sub(x-side*.052,(z+toe+1.13)/2)
    site.block(...rail(),.116,z-toe-1.13,f.a,'hedge',level+.379)
  }
  const A=site.activity
  A.paths=[
    [[.441,53],[.441,64],[.441,79.7]],
    [[18.36,53],[18.37,58.3],[19.875,66.712],[22.715,75.471],[24.629,80.796],[24.629,90.651]],
    [[44.645,53],[44.645,62.31],[44.645,74.82],[37.732,75.28],[25.183,75.53]]
  ].map(row=>row.map(([x,z])=>f(x,z)))
  site.activity.parked.push(parkedCar(ctx,f.sub(20.593,78.824,Math.PI+.041),level,0))
}

// A rolling fillet on each leading corner, followed by the sloping brick
// retaining wall. Each cross section drives both the grass and the walk
// height, so the round end cannot silently extend across a path.
function bed(ctx,left,right,r1,r2,dx=0,dz=0){
  const {b,site}=ctx,front=56.381,back=73.513
  let prev,distance=0
  function skirt(u,v,x,z){
    const a=f(u,v),q=f(x,z),g=middle(a,q),w=dist(a,q)
    if(w<.0001)return
    const edge=(s,h,t)=>point(g,s*w/2,h,t),y0=soil(v)+.047,y1=soil(z)+.047
    const ribs=Math.max(1,Math.round(w/.049))
    for(let side of [-.087,.087]){
      b.quad(edge(-1,-.153,side),edge(1,-.153,side),edge(1,y1,side),edge(-1,y0,side),
        0x64605e,M.standingSeam,[0,0,ribs,0,ribs,y1,0,y0])
    }
    b.quad(edge(-1,y0,-.091),edge(-1,y0,.091),edge(1,y1,.091),edge(1,y1,-.091),
      0x9d9488,M.granite,[0,0,0,.184,w,.184,w,0])
    b.rod(edge(-1,y0-.017,.081),edge(1,y1-.017,.081),.016,0x989284,5,.016,M.granite)
    const n=Math.ceil(w/1.563)
    for(let i=1;i<n;i++)b.cub(g,w*(i/n-.5),y0+(y1-y0)*i/n+.001,0,.012,.003,.181,0x534841)
  }
  function row(z,l,r){
    const a=path(l,soil(z),z),c=path(r,soil(z),z)
    if(prev){
      const [p,q,x,u,v]=prev
      const d=z-v
      skirt(x,v,l,z)
      skirt(r,z,u,v)
      b.quad(a,c,q,p,0x8c8454,M.winterSward,[l,distance+d,r,distance+d,u,distance,x,distance])
      distance+=d
      const g=f.sub((Math.min(l,x)+Math.max(r,u))/2,z-d/2)
      const height=(a,t)=>{
        const [xx,zz]=f.local(a,t),k=clamp((zz-v)/d)
        return xx>=x+(l-x)*k-.08&&xx<=u+(r-u)*k+.08?soil(zz):0
      }
      site.platform(...g(),Math.max(r,u)-Math.min(l,x)+.166,d,g.a,soil(z),soil(v),0,height)
    }else skirt(l,z,r,z)
    prev=[a,c,l,r,z]
  }
  const cut=(y,r)=>r-Math.sqrt(Math.max(0,r*r-(r-Math.min(y,r))**2))
  const R=Math.max(r1,r2)
  for(let i=0;i<=13;i++){
    const d=R*(1-Math.cos(i*Math.PI/26))
    row(front+d,left+cut(d,r1),right-cut(d,r2))
  }
  row(63.412,left+.183*dx,right+.183*dz)
  row(69.863,left+.621*dx,right+.621*dz)
  row(back,left+dx,right+dz)
  skirt(left+dx,back,right+dz,back)
}

function dryGrass(b,key){
  const r=rng(2889+key)
  const pigment=[0xa08e5b,0x838452,0x79703e,0x696432,0xc1a575]
  for(let j=0;j<11;j++){
    const x=r(-.381,.392),z=r(-.181,.157)
    for(let i=0;i<7;i++){
      const a=i*2.396+r(-.571,.381),h=r(.023,.081),length=r(.026,.093)
      const dx=Math.cos(a),dz=Math.sin(a)
      const q=(t,side,y)=>{
        const u=x+t*dx-side*dz
        return [u,y-u*.05,z+t*dz+side*dx]
      }
      b.tri(q(.006,-.006,-.012),q(.01,.004,-.012),q(length,0,h),
        pigment[Math.floor(r(0,5))],M.shoot,r(.664,1.24))
    }
  }
}

function planting(ctx){
  const {site}=ctx,A=site.activity,rand=rng(84902)
  for(let [x,z,h] of [[-5.213,62.22,.904],[-5.369,69.781,1.114],[7.92,63.468,1.133],
    [12.48,70.507,.839],[25.64,60.929,1.116],[32.19,61.39,.981],[39.277,61.635,.927],
    [27.816,69.522,.882],[35.046,68.783,1.082],[49.297,61.638,.947],[50.222,69.727,1.183]]){
    const g=f.sub(x,z,rand(0,6.28)),y=soil(z)
    osmanthus(ctx,g,y,h,Math.round(x*1.94+z))
    A.trees.push(site.pole(...g(),.426*h,'tree',y+5.912*h))
  }
  for(let i=0;i<3;i++){
    const g=f.sub(6.712+i*2.752,71.896,2.51*i)
    topiary(ctx,g,soil(71.896),1.956,1.903,1.668,'plum',true)
    A.fittings.push(site.pole(...g(),.728,'hedge',2.982))
  }
  for(let [x,z] of [[-2.716,60.543],[12.786,57.972],[41.631,57.711],[51.613,58.579]]){
    globePost(ctx,f.sub(x,z,x<0?Math.PI:0),soil(z))
  }
  // Drifts on the raised soil, especially at the lip. Reject the gaps
  // between beds to keep all three sloping paths clear.
  const field=rng(15661)
  for(let i=0;i<1447;i++){
    const x=field(west+.2,east-.2),z=i<264?field(56.503,58.247):field(56.618,73.157)
    const g=f.sub(x,z,Math.PI*.5),h=soil(z)
    if([-.452,.452].some(k=>Math.abs(site.ground(...g(k,0))-soil(z-k))>.031))continue
    const j=i%4
    if(i%3){
      const more=i<264?1.293:1.079
      place(ctx,'clinic:dry-sward:'+i%7,g,h+.004,b=>dryGrass(b,i%7),31,1,1,more,false)
    }else{
      place(ctx,'clinic:drift:'+j,g,h+.004,b=>leaves(b,j,-.072),47,1.467,1,1.593,false)
    }
  }
  for(let i=0;i<172;i++){
    const j=i%4,z=rand(56.126,73.394)
    const x=[-1.124,2.016,15.644+.211*(z-59.41),21.028+.218*(z-59.41)][j]+(j%2?-.281:.281)*rand(.52,1.929)
    // The long dimension of each little drift follows the gradient.
    // Raise the vertices themselves, so neither end floats over the walk.
    const g=f.sub(x,z,Math.PI*.5)
    const h=site.ground(...g()),turf=h>road(z)+.106
    const slope=(turf?soil(z+.11)-soil(z-.11):road(z+.11)-road(z-.11))/.22
    place(ctx,'clinic:bank:'+(turf?'grass':'walk')+j,g,h+.004,b=>leaves(b,j,-1.36*slope),38,1.36,1,1.379,false)
  }
}

export function clinicBank(ctx){
  base(ctx)
  bed(ctx,west+.062,-1.203,2.454,4.254)
  bed(ctx,2.075,15.802,4.463,3.642,0,3.627)
  bed(ctx,20.97,42.398,2.184,1.381,3.905,0)
  bed(ctx,46.891,east-.067,1.163,2.616)
  planting(ctx)
}
