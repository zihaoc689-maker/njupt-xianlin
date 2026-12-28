import {M} from './mesh.js'
import {shopLight} from './arcade-light.js'
import {electricBike} from './electric-bike.js'
import {sharedCycle} from './shared-cycles.js'
import {parkedRoadBike} from './road-bike.js'
import {point,whiteTile} from './route-facade.js'

const frame=0x707876,bronze=0x494640
// The two bays immediately to the right of the first canteen entrance
// are distinct in the pan across the steps at the end of the night walk.
export function courtWindows(ctx,h,x,w,i){
  const {b,site}=ctx,g=h.sub(x,0)
  const glazing=(y,tall,n,pale)=>{
    for(let j=0;j<n;j++){
      const width=w/n,u=width*(j+.5)-w*.5
      const color=pale?[0xe2eddd,0xd3dcd0,0xedf3e3,0xc4d4cb][j%4]:0xa8bcb3
      b.face(g,u,y+tall*.5,.178,width-.023,tall,color,j===n-1||!pale?M.curtain:M.frostLite)
      if(j===0)b.cub(g,-w*.5,y+tall*.5,.251,.094,tall,.142,frame,M.metal)
      b.cub(g,u+width*.5,y+tall*.5,.251,.087,tall,.133,frame,M.metal)
      if(j%2===0){
        const v=y+tall-.653
        b.cub(g,u,v,.253,width-.032,.038,.103,bronze,M.metal)
        b.cub(g,u,v+.033,.327,.151,.031,.043,bronze,M.metal)
      }
    }
    for(let dy of [0,tall*.337,tall-.644,tall])b.cub(g,0,y+dy,.236,w,.087,.13,frame,M.metal)
    b.cub(g,0,y-.069,.517,w+.053,.155,.769,whiteTile,M.mosaic)
    for(let j of [-1,1])b.cub(g,w*.5*j,y+tall*.5,.521,.117,tall+.034,.689,whiteTile,M.mosaic)
  }
  glazing(.833,3.421,5,i===0)
  if(!i){
    glazing(5.712,3.968,5,true)
    b.cub(g,0,4.735,.731,w+.09,.883,1.422,whiteTile,M.mosaic)
    b.cub(g,0,5.405,.783,w+.127,.474,1.691,whiteTile,M.mosaic)
    b.cub(g,0,10.442,.842,w+.15,1.536,1.816,whiteTile,M.mosaic)
    shopLight(site,g.sub(-.576,.52),w,1.111,5.691,[.293,.259,.217])
    return
  }
  // A deeper, mint-lit balcony. Real recesses, flat-bar balustrade
  // and the slatted end screen read from street level as well as obliquely.
  const chalk=0xd5decf
  b.cub(g,0,4.938,1.311,w+.093,.414,2.555,whiteTile,M.mosaic)
  b.cub(g,0,5.143,1.389,w+.052,.102,2.628,0x829285,M.granite)
  b.cub(g,0,10.989,1.428,w+.417,.669,2.894,chalk,M.mosaic)
  b.cub(g,0,10.63,1.376,w+.063,.054,2.589,0xa5c295,M.lightBox)
  for(let j=-1;j<=1;j++){
    const u=j*w*.319
    b.cub(g,u,10.567,1.36,.117,.084,1.897,0xdef2ce,M.lightBox)
    b.face(g,u,7.901,.214,w*.313,5.31,j===0?0x95ae98:0x738f7c,M.lightBox)
    b.cub(g,u,7.959,.286,.062,5.396,.113,0x77857d,M.metal)
  }
  for(let y of [6.57,8.331,9.624])b.cub(g,0,y,.287,w,.091,.108,frame,M.metal)
  b.cub(g,-w*.5+.376,7.927,2.265,.513,5.488,.561,chalk,M.mosaic)
  b.cub(g,w*.5-.134,7.897,2.195,.248,5.647,.772,chalk,M.mosaic)
  for(let j=0;j<11;j++){
    const y=5.49+j*.483
    b.cub(g,w*.5-.158,y,1.127,.215,.195,1.984,0xbac3b7,M.mosaic)
    b.cub(g,w*.5-.285,y-.071,1.127,.052,.069,1.986,0x909e91,M.metal)
  }
  b.rod(point(g,-w*.5,6.36,2.2),point(g,w*.5,6.36,2.2),.044,frame,8)
  for(let j=0;j<23;j++){
    const u=w*(j/22-.5)
    b.cub(g,u,5.754,2.199,.028,1.162,.032,frame,M.metal)
  }
  for(let s of [-1,1])b.cub(g,w*.5*s,5.753,1.156,.052,1.121,.062,frame,M.metal)
  shopLight(site,g.sub(-1.263,1.683),3.893,2.263,4.489,[.217,.292,.196],.043)
}

// Two small groups of bikes curve from the bottom of the steps to
// the pole at the dropped kerb. Leave the skew path at 102.512 m open.
export function courtBikes(ctx,front){
  const {site}=ctx,R=site.southRide
  const items=R.courtBikes=[]
  const park=(g,k,size=1)=>{
    const y=site.floor(...g())
    let body
    if(k==='road')body=parkedRoadBike(ctx,g,y)
    else if(k==='silver'||k==='dark')body=electricBike(ctx,g,y,k==='dark'?1:2,size,0,k==='silver'?1:0)
    else{
      body=site.block(...g(),.527*size,1.62*size,g.a,'prop',y+1.11*size)
      sharedCycle(ctx,g,y,size,k)
    }
    const row={f:g,body,id:k,y,onRoad:false,size}
    items.push(row);R.cycles.push(row)
  }
  for(const [u,v,yaw,k,size] of [
    [4.055,6.664,3.175,'silver',.97],[6.362,6.812,-.194,'road'],
    [7.207,6.891,3.096,'dark',1.039],[8.011,7.016,3.193,1,.994],
    [7.192,9.436,-1.595,1,1.02],[7.079,10.278,1.713,'dark',.978],
    [7.193,11.132,-1.348,1,.958]
  ])park(front.sub(u,v,yaw),k,size)
  for(const [d,v,yaw,k] of [[100.614,8.967,.083,1],[101.412,9.114,3.266,0],
    [103.569,9.053,3.224,1],[104.314,8.984,-.091,1]]){
    park(R.east(d,v).sub(0,0,yaw),k,.984)
  }
}
