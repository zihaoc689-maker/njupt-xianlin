import {M} from './mesh.js'
import {TAU} from './math.js'
import {solid} from './architecture.js'
import {point,curtain,stoneSteps} from './route-facade.js'
import {topiary} from './topiary.js'
import {bareTree} from './route-grove.js'
import {serviceTrike} from './shared-cycles.js'
import {rails} from './teaching-wing.js'

const granite=0xbab9b5,graphite=0x4b5359

// Westbound entrance at the bend. The bike lane passes to the left of
// this raised walk. The return flight descends into the lower courtyard.
export function gateApron(ctx,k,Y){
  const {b,site}=ctx
  const u=2.308,a=-10.271,h=3.287,tread=3.128,w=13.702
  const deck=k.sub(u,(a+h)*.5),d=h-a
  b.cub(deck,0,(Y-.168)*.5,0,w+.34,Y+.156,d,granite,M.granite)
  b.floor(deck.x,Y,deck.z,w+.235,d,0xcccac4,k.a,M.plazaStone)
  site.platform(...deck(),w+.322,d,k.a,Y)
  const walk=[k(u,h+tread),k(u,h),k(u,a),k(u,a-tread)]
  site.westSide.kWalk={u,w,walk,y:Y}
  for(const s of [-1,1]){
    const f=k.sub(u,s<0?a:h,s<0?Math.PI:0)
    stoneSteps(ctx,f.sub(0,tread/2),w,tread,Y+.057,8,-.057,0xb2b0ad)
    for(let j of [-1,1]){
      const g=f.sub((w/2+.07)*j,0)
      for(let i=0;i<8;i++){
        const level=Y-(Y+.057)*i/8
        b.cub(g,0,(level-.073)*.5,tread*(i+.5)/8,.181,level+.117,tread/8+.002,0xd0d0c9,M.granite)
      }
    }
    if(s===1)for(let j of [-2,-1,1,2]){
      const x=u+j*2.62
      const r=k.sub(x,(h+a)*.5)
      b.floor(r.x,Y+.006,r.z,.067,d,0x9c9990,k.a,M.granite)
    }
  }
  // Cap each exposed side with a planter wall and a fine return railing.
  for(const side of [-1,1]){
    const edge=u+side*(w*.5+.588)
    const wall=k.sub(edge,(a+h)*.5,side*Math.PI/2)
    b.cub(wall,0,(Y+.013)*.5,0,d,Y+.243,.897,0xb9b9b4,M.granite)
    b.cub(wall,0,Y+.151,0,d+.115,.096,.996,0xd1d0cb,M.granite)
    rails(b,wall,Y+.164,d-.08,10)
    site.block(...wall(),d,.971,wall.a,'rail',Y+1.232)
    for(const rear of [-1,1]){
      const v=rear<0?a:h
      for(let i=0;i<3;i++){
        const y=Y-.401*i
        const g=k.sub(edge,v+rear*(i+.5)*1.073)
        b.cub(g,0,(y-.117)/2,0,.916,y+.11,1.083,0x8b8784,M.gravel)
        for(const s of [-1,1]){
          b.cub(g,.42*s,(y-.106)/2,0,.089,y+.13,1.08,granite,M.granite)
          b.cub(g,s*.228,(y-.106)/2,rear*.526,.458,y+.133,.118,s<0?0x8c8b88:0xbdbcbb,M.granite)
        }
        if(i===1)topiary(ctx,g,y-.025,.682,.73,.64,'laurel',true)
      }
      site.block(...k(edge,v+rear*1.623),.915,3.323,k.a,'hedge',Y+.485)
    }
  }
  for(const x of [-10.891,-6.322]){
    const f=k.sub(x,-4.327)
    b.floor(f.x,.009,f.z,.161,17.942,graphite,f.a,M.curb)
  }
  // Low angled strips follow the actual centreline instead of running
  // parallel across the ramp into the street. End at the lowered lip.
  for(let i=5;i<10;i++){
    const a=site.kLane.path[i],c=i===9?k(-4.235,13.607):site.kLane.path[i+1]
    for(const side of [-1,1]){
      const delta=(p,t)=>{
        const [x,z]=k.local(...p)
        return k(x+side*2.014*Math.cos(t),z-side*2.014*Math.sin(t))
      }
      const rot=[0,.37,.595,.527,.237,.086]
      b.beam(delta(a,rot[i-5]),delta(c,rot[i-4]),.011,.124,.01,0x928b86,M.curb)
    }
  }
}

// The low glass pavilion, behind the open roof line, has a projecting
// louvre screen. Alternating fins interrupt the reflection of the towers.
export function serviceLodge(ctx,k){
  const {b,site}=ctx,lodge=k.sub(0,-41.272),g=lodge.sub(0,5.401)
  solid(ctx,lodge,31.662,10.67,6.133,0xc5c2ba,M.panel)
  curtain(b,g,0,.023,.012,31.425,3.636,22,[.813,2.937],0x4a565b,graphite)
  b.cub(g,0,4.953,.31,32.656,2.779,.692,0x7d473b,M.panel)
  b.cub(g,0,6.422,.249,33.174,.274,2.267,0xe9e8dd,M.panel)
  for(let j=-24;j<=24;j++){
    const x=j*.662
    b.cub(g,x,4.889,1.064,.172,2.887,.751,j%2?0x974d3b:0x9e5748,M.panel,.231)
    b.cub(g,x+.111,4.888,1.422,.061,2.884,.034,0xb66a54,M.metal)
  }
  for(let j=-10;j<=10;j+=2)b.cub(g,j*1.43,1.782,.409,.166,3.651,.474,graphite,M.metal)
  for(let s of [-1,1]){
    const q=k.sub(s*7.694,-31.513)
    b.cub(q,0,.194,0,6.116,.489,5.279,0x847c71,M.granite)
    topiary(ctx,q,.419,6.221,5.454,.81,'laurel')
    site.block(...q(),6.052,5.28,k.a,'hedge',1.175)
    bareTree(ctx,q,.948,true)
  }
}

function sapling(ctx,g,h){
  const {site,b}=ctx,y=site.floor(...g())
  bareTree(ctx,g,h)
  b.post(g.x,g.z,y,y+1.056,.214,0x47804b,10,.161,M.canvas)
  b.post(g.x,g.z,y+1.379,y+1.462,.169,0x3c4933,10,.17,M.metal)
  for(let j=0;j<3;j++){
    const f=g.sub(0,0,j*TAU/3+.491)
    b.rod(point(f,0,y,1.243),point(f,0,y+1.448,.144),.046,0x8a6948,7,.036,M.wood)
    b.rod(point(f,0,y-.03,1.243),point(f,0,y+.134,1.139),.05,0x4d493c,7,.044,M.metal)
    site.pole(...f(0,.829),.216,'prop',y+.96)
  }
}

export function kStreet(ctx,k){
  const {b,site}=ctx
  const vehicles=[]
  for(let j=0;j<2;j++){
    const g=k.sub(17.283+4.134*j,9.476+.407*j,Math.PI/2-.085)
    vehicles.push(serviceTrike(ctx,g,site.floor(...g()),!j,!!j))
  }
  site.westSide.tricycles=vehicles
  // Curved corner of the dormant lawn between the stair and the red walk.
  const left=t=>-2.17+3.926*Math.sin(t*1.572)
  for(let j=0;j<12;j++){
    const v=j/12,c=(j+1)/12
    const p=(t,u=12.56)=>point(k,u,-.019,10.701-3.765*t)
    b.quad(p(v,left(v)),p(v),p(c),p(c,left(c)),0xa0b45d,M.grass)
    b.beam(k(left(v),10.701-3.765*v),k(left(c),10.701-3.765*c),-.008,.099,.078,granite,M.curb)
  }
  for(let [x,v,h] of [[4.719,8.877,.722],[13.938,8.016,.617],[-15.638,7.631,.916],[-22.568,8.427,.79]])
    sapling(ctx,k.sub(x,v),h)
  for(let i=0;i<6;i++){
    const g=k.sub(-16.96-i*2.083,7.036)
    if(i%3===0||i===5){
      topiary(ctx,g,-.063,1.224,1.049,.922,'privet',true)
      site.pole(...g(),.487,'hedge',.849)
    }else bareTree(ctx,g,.655,true)
  }
  for(const x of [-1.933,11.997]){
    const g=k.sub(x,7.862)
    b.post(g.x,g.z,-.07,1.149,.049,0x434348,8,.045,M.metal)
    b.post(g.x,g.z,1.149,1.238,.056,0xf2e6c5,8,.051,M.light)
    site.pole(g.x,g.z,.079,'light',1.249)
  }
}
