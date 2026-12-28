import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {TAU} from './math.js'
const umber=0x674d38,ash=0xba9562,metal=0xb9bab1,bronze=0x51483c,base=-.054
const rod=(b,p,q,w=.021,col=metal)=>b.rod(p,q,w,col,7,w,M.metal)

function foldingChair(b,f){
  for(let j=0;j<6;j++)b.box(0,.445,-.195+j*.074,.464,.038,.069,ash,0,M.wood)
  for(let j=0;j<4;j++)b.box(0,.692+j*.068,-.247-j*.015,.453,.064,.03,0xb79060,0,M.wood)
  for(let side of [-1,1]){
    const x=side*.234
    rod(b,[x,.027,.234],[x,.597,-.212])
    rod(b,[x,.026,-.24],[x,.609,.174])
    rod(b,[x,.586,-.227],[x,.953,-.291],.018)
    rod(b,[x,.59,-.226],[x,.59,.18],.028)
    for(let v of [-.24,.234])b.post(x,v,.001,.068,.026,0x252726,6)
  }
  rod(b,[-.228,.244,-.102],[.228,.244,-.102])
}

function table(b,f){
  for(let i=-5;i<=5;i++)b.cub(f,i*.133,.739,0,.129,.052,.819,0xb79460,M.wood)
  for(let v of [-.318,.318]){
    for(let s of [-1,1])rod(b,[.579*s,.696,v],[-.58*s,.024,v],.032)
    rod(b,[-.653,.686,v],[.653,.686,v],.029)
  }
  rod(b,[0,.352,-.354],[0,.352,.354],.027,bronze)
}

function swing(b,f){
  for(let side of [-1,1]){
    const x=side*.979
    for(let v of [-.555,.555])rod(b,[x,.023,v],[x,2.066,-.087],.037,bronze)
    rod(b,[x,.368,-.436],[x,.368,.438],.028,bronze)
    for(let v of [-.311,.268])rod(b,[x*.856,.408,v],[x*.846,1.915,-.083],.01,bronze)
    rod(b,[x*.825,.642,-.274],[x*.825,.642,.236],.031,bronze)
    rod(b,[x*.825,.643,.211],[x*.825,.414,.205],.026,bronze)
  }
  rod(b,[-1.079,1.975,-.08],[1.074,1.975,-.08],.048,bronze)
  for(let j=0;j<7;j++){
    b.box(0,.413,-.272+.078*j,1.668,.055,.071,0x866147,0,M.wood)
    b.box(0,.478+j*.075,-.29-.018*j,1.673,.067,.05,umber,0,M.wood)
  }
  const p=(u,v)=>[u,2.213-.168*v*v,v]
  for(let i=0;i<9;i++){
    const a=i*.155-.693,d=a+.155
    b.quad(p(-1.116,a),p(1.116,a),p(1.116,d),p(-1.116,d),0xe0c99d,M.canvas)
    for(const s of [-1,1]){
      const x=s*1.116
      b.quad(p(x,a),p(x,d),[x,1.992,d],[x,1.992,a],0xd3b786,M.canvas)
    }
  }
  for(let z of [-.693,.702])b.box(0,2.06,z,2.223,.144,.029,0xe7d3ae,0,M.canvas)
}

function planter(b,f){
  b.cub(f,0,.027,0,.78,.054,.357,0x3a3d3e,M.metal)
  for(const s of [-1,1]){
    b.cub(f,s*.383,.363,0,.023,.692,.354,0x757979,M.metal)
    b.cub(f,0,.365,s*.177,.785,.695,.021,0x777b79,M.metal)
    b.cub(f,0,.704,s*.178,.798,.016,.031,0x999e99,M.metal)
  }
  b.cub(f,0,.369,0,.756,.728*.822,.311,0x343a37,M.matte)
}

function parasol(b){
  b.box(0,.056,0,.694,.104,.582,bronze,0,M.metal)
  b.post(0,0,.036,2.267,.045,bronze,10,.034,M.wood)
  for(let j=0;j<16;j++){
    const v=i=>[Math.sin(TAU*i/16),Math.cos(TAU*i/16)]
    const p=(t,r,y)=>[v(t)[0]*r,y,v(t)[1]*r]
    const bottom=(j%2)?.156:.195
    b.tri(p(j,bottom,.587),p(j+1,j%2?.195:.156,.587),p(j,.064,2.253),j%2?0x5e5449:0x504c43,M.canvas)
    b.tri(p(j,.064,2.253),p(j+1,j%2?.195:.156,.587),p(j+1,.064,2.253),0x4f4b42,M.canvas)
  }
  b.post(0,0,1.728,1.814,.136,0x2e2d2a,16,.131,M.canvas)
  b.ball(0,2.274,0,.056,.095,.056,0x30312c,9,6,M.metal)
}

export function terraceFurniture(ctx,f,walk){
  const {b,seats}=ctx
  function seat(g){
    seats.push({x:g.x,z:g.z,y:base,a:g.a,patio:true})
  }
  const chair=g=>{
    place(ctx,'patio:chair',g,base,foldingChair,58)
    walk.low(g,.515,.575,.972)
    seat(g)
  }
  for(const s of [-1,1]){
    const g=f.sub(s*2.054,5.076)
    place(ctx,'patio:table',g,base,table,89)
    walk.low(g,1.448,.835,.774)
    for(let v of [-1,1]){
      chair(g.sub(.364*v,.729,Math.PI-.113*v))
      chair(g.sub(1.102*v,-.131,-v*1.464))
    }
    chair(g.sub(-s*.304,-.856,.157*s))
    for(const x of [.974,2.636,5.171]){
      const q=f.sub(x*s,3.346)
      place(ctx,'patio:screen',q,base,planter,83)
      walk.low(q,.795,.381,.717)
      if(x>2)continue
      b.cub(q,.832*s,.309,0,.874,.024,.045,0x606461,M.metal)
      b.cub(q,.832*s,.599,0,.874,.024,.045,0x606461,M.metal)
      b.face(q,.832*s,.334,0, .874,.537,0x6e7475,M.wire,13,6)
      walk.low(q.sub( .832*s,0),.874,.041,.62)
    }
  }
  const q=f.sub(5.819,5.118,Math.PI/2)
  place(ctx,'patio:swing',q,base,swing,115)
  walk.low(q,2.055,1.137,2.184)
  for(let x of [-.417,.417])seat(q.sub(x,.002))
  const umbrella=f.sub(-5.717,5.591)
  place(ctx,'patio:parasol',umbrella,base,parasol,73)
  walk.low(umbrella,.687,.587,2.246)
  const cafe=f.sub(-5.795,4.473)
  b.post(...cafe(),base,.043,.313,bronze,18,.271,M.metal)
  b.post(...cafe(),0,.791,.032,bronze,10,.044,M.metal)
  b.post(...cafe(),.728,.783,.407,0xe6cd89,23,.407,M.wood)
  walk.low(cafe,.799,.799,.798)
  chair(cafe.sub(-.634,.114,1.386))
  // Limit contact with furniture to the terrace below. The stairs retain
  // their entire usable width, including above the two rows of chairs.
}
