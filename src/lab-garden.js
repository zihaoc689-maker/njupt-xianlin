import {M} from './mesh.js'
import {pt,frame,middle,dist,TAU,rng} from './math.js'
import {tilt,labCourt} from './blocks.js'
import {place} from './details.js'
import {topiary,border} from './topiary.js'
import {bareTree,shadeTree} from './route-grove.js'
import {firePlug} from './ju-verge.js'
import {sharedCycle} from './shared-cycles.js'
import {cycleRow} from './quad-cycles.js'
import {trafficSign} from './route-signs.js'
import {stripe,line} from './road-marks.js'

function gardenPath(site,a,c,width,level){
  const g=middle(a,c),len=dist(a,c)
  const slab=site.plaza(...g(),len,width,g.a,'stone')
  slab.draw=b=>{
    b.floor(g.x,level,g.z,len,width,0xa7a69f,g.a,M.plazaStone)
    for(const s of [-1,1]){
      b.cub(g,0,level-.032,s*(width/2-.035),len,.059,.076,0xcec9bf,M.granite)
      b.near(64,()=>{
        for(let i=1;i<len;i++)b.cub(g,i-len/2,level+.001,s*(width/2-.035),.008,.008,.077,0x847d74)
      })
    }
  }
  return g.sub(-len/2,0)
}

function lamp(ctx,g){
  const {b,site}=ctx,y=site.floor(...g()),dark=0x555d63
  b.post(...g(),y-.08,y+.24,.16,dark,10,.116,M.metal)
  b.post(...g(),y+.232,y+3.836,.069,0x838a8b,10,.044,M.metal)
  b.post(...g(),y+3.807,y+3.88,.104,dark,12,.16,M.metal)
  b.post(...g(),y+3.88,y+4.212,.121,0xf6f0da,12,.29,M.ice)
  b.post(...g(),y+4.204,y+4.273,.354,dark,12,.378,M.metal)
  b.post(...g(),y+4.273,y+4.332,.379,dark,12,.117,M.metal)
  site.pole(...g(),.126,'light',y+4.34)
  site.lights.push({x:g.x,z:g.z,y:y+4.09,r:5})
}

function post(b,f){
  const stone=0xc3c2bb
  b.post(0,0,-.12,.037,.156,0x9d9e9a,16,.173,M.granite)
  b.post(0,0,.036,.118,.173,stone,16,.15,M.granite)
  b.post(0,0,.118,.597,.15,stone,16,.147,M.granite)
  for(let y of [.186,.478,.513])b.post(0,0,y,y+.011,.152,0x81837b,16,.152,M.granite)
  b.post(0,0,.595,.627,.147,stone,16,.133,M.granite)
  b.post(0,0,.627,.684,.133,stone,16,.048,M.granite)
}

function forecourtEdge(ctx,west){
  const {site,b}=ctx,posts=[]
  // Low granite stoppers continue around the fan. Leave the middle
  // axis and both diagonal walkways clear for bikes and pedestrians.
  for(let t=949.916;t<1031.1;t+=1.929){
    const g=west(t,8.659)
    if(!site.valid(...g(),.687)||site.roadAt(...g(),.525)||Math.abs(labCourt.local(...g())[0])<5.153)continue
    const y=site.floor(...g())
    if(y<-.062)continue
    place(ctx,'lab:stop',g,y,post,124)
    posts.push(site.pole(...g(),.167,'prop',y+.68))
  }
  site.westSide.posts=posts
  const sign=west(938.931,7.78)
  if(site.valid(...sign(),.486))trafficSign(ctx,sign,'cross')
  const amber=0xe5c35f,u=939.14,v=941.312
  for(let s of [4.085,6.043])line(b,west,u,v,s,.127,amber,.023)
  for(let [a,c] of [[u,v],[v,u],[u,u],[v,v]])stripe(b,west(a,4.085)(),west(c,6.043)(),.124,amber,.024)
  for(const [t,x] of [[913.83,8.904],[1031.144,9.354]]){
    const q=west(t,x).sub(0,0,-1.109)
    if(!site.valid(...q(),1.114))continue
    if([-1,1].some(s=>!site.valid(...q(0,.777*s),.371)))continue
    const base=site.floor(...q())
    sharedCycle(ctx,q,base,.951,7)
    const body=site.block(...q(),.51,1.64,q.a,'prop',base+1.137)
    site.westSide.stepside.push(body)
  }
}

// Low coppiced growth between the fruit trees. Bare tips remain
// above the clipped leaves on the north side of the path in December.
function coppice(b,id){
  const r=rng(24175+id*337)
  for(let j=0;j<7;j++){
    const p=[r(-.491,.457),-.036,r(-.18,.184)]
    const q=[p[0]+r(-.061,.064),r(.16,.292),p[2]+r(-.071,.077)]
    const c=j%2?0x615248:0x735741
    b.rod(p,q,.0134,c,4,.008,M.bark,false)
    for(let k=0;k<4;k++){
      const a=r(0,TAU),v=r(.067,.22),h=r(.141,.397)
      const tip=[q[0]+v*Math.cos(a),q[1]+h,q[2]+v*Math.sin(a)]
      b.rod(q,tip,.0074,c,3,.0025,M.bark,false)
      const m=q.map((x,i)=>(x+tip[i])*.5)
      b.rod(m,[m[0]-v*.32,m[1]+h*.57,m[2]+.031],.004,c,3,.00173,M.bark,false)
    }
  }
}

// The path in the side-looking view before the crossing is aligned with
// the brick link between the laboratory wings, not the bend of the street.
export function labGarden(ctx){
  const {site,b}=ctx,{west}=site.westRide,rand=rng(413788)
  const wing=frame(...pt(724,1609),tilt+Math.PI)
  const a=west(915.69,7.96)(),end=wing(25.848,16.723)
  const walk=gardenPath(site,a,end,2.343,-.043)
  const low=walk(12.962,-26.343),high=walk(12.962,43.886)
  gardenPath(site,low,high,2.079,-.052)
  const stepside=[]
  Object.assign(site.westSide,{gardenWalk:walk,gardenLength:dist(a,end),cross:[low,high],stepside})
  forecourtEdge(ctx,west)
  for(const [u,v] of [[6.773,2.21],[16.647,-3.621],[25.828,3.53],[11.153,-17.326],[16.265,23.314]])lamp(ctx,walk.sub(u,v))
  firePlug(ctx,walk.sub(6.502,-5.236,.778))
  for(const [u,v] of [[7.96,-7.002],[2.877,3.48]]){
    const g=walk.sub(u,v)
    b.post(...g(),-.153,-.062,.491,0xb8b2a5,16,.464,M.concrete)
    b.post(...g(),-.062,-.037,.32,0x606260,20,.32,M.metal)
    b.post(...g(),-.037,-.029,.281,0x757670,20,.28,M.hatch)
  }
  for(const [u,v] of [[7.58,-12.01],[4.986,-6.171],[3.736,3.16],[3.262,10.514],[5.842,15.22],
    [11.17,6.39],[15.084,5.768],[17.63,-12.423],[16.354,-19.03],[21.288,-8.155],[22.63,16.751]]){
    const g=walk.sub(u,v,rand(0,TAU))
    if(site.clear(...g(),.712))bareTree(ctx,g,rand(.991,1.437),true)
  }
  for(let [t,v] of [[910.127,9.891],[919.164,9.642],[935.732,9.982],[899.289,9.783],[891.964,9.962],[880.632,10.468]]){
    const g=west(t,v)
    if(site.clear(...g(),.914))shadeTree(ctx,g,rand(1.172,1.359),'camphor',false)
  }
  for(const [u,v,l] of [[8.711,-12.293,8.092],[7.414,2.122,8.331],[10.795,7.741,10.78],
    [14.761,-11.404,8.188],[17.429,10.248,11.833],[22.488,3.226,9.442],[14.868,23.945,16.424]]){
    border(ctx,walk(u,v),walk(u,v+l),-.105,.615,rand(.176,.293),'dormant')
    for(let j=0;j<Math.floor(l);j++){
      const f=walk.sub(u,v+j+.5,Math.PI/2)
      place(ctx,'lab-whips-'+(j%3),f,-.109,b=>coppice(b,j%3),47,1,1,1,false)
    }
  }
  for(const [a,c] of [[868,879],[886,890],[921.184,928.563],[932,939]]){
    const p=west(a,9.072),q=west(c,9.072)
    border(ctx,p(),q(),-.115,1.228,.504,'privet')
  }
  for(let j=0;j<91;j++){
    const g=west(rand(824,914),rand(11,46))
    if(site.clear(...g(),1.815)){
      if(j%3)bareTree(ctx,g.sub(0,0,rand(0,TAU)),rand(.571,.866))
      else topiary(ctx,g,-.127,rand(1.248,2.42),1.731,rand(.858,1.199),'laurel',true)
    }
  }
  // At the next junction the row tucks behind the tree line.
  for(let j=0;j<3;j++){
    const g=west(1014.76+6.438*j,-10.623)
    site.plaza(...g(),6.576,2.767,g.a,'parking')
    cycleRow(ctx,g,8,.763,9798+j,true,.121)
  }
}
