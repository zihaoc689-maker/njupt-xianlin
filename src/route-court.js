import {M} from './mesh.js'
import {fireStation} from './fire-station.js'
import {alloy} from './route-facade.js'
import {juDetails} from './ju-verge.js'
import {juEntrance} from './ju-canopy.js'
import {middle,dist} from './math.js'
import {place} from './details.js'

const blue=0x2a6699

export function blueFence(ctx,p,q){
  const {b,site}=ctx,g=middle(p,q),length=dist(p,q),n=Math.ceil(length/2.8)
  b.cub(g,0,.084,0,length,.446,.292,0xb0afad,M.mosaic)
  for(let y of [.452,1.576])b.cub(g,0,y,0,length,.059,.066,blue,M.paint)
  site.block(...g(),length,.249,g.a,'rail',1.769)
  for(let j=0;j<=n;j++){
    const f=g.sub(length*(j/n-.5),0)
    b.cub(f,0,.948,0,.114,1.677,.108,blue,M.paint)
    b.cub(f,0,1.79,0,.138,.066,.138,alloy,M.metal)
    if(j===n)continue
    place(ctx,'ju:fins',f,.287,b=>{
      for(let i=1;i<=15;i++)b.box(i/16,.688,0,.012,1.434,.036,0x306998,0,M.paint)
    },121,length/n,1,1)
  }
}
export function juCrossings(ctx){
  const {juCourt,juSouth}=ctx.site.southRide
  fireStation(ctx)
  juEntrance(ctx)
  juDetails(ctx)
  for(const [a,d,x] of [[22.213,34.171,13.451],[-40.033,-27.316,28.621],[-11.147,-5.761,20.18]])
    blueFence(ctx,juCourt(x,a)(),juCourt(x,d)())
  for(const [a,d] of [[26.425,42.916],[46.316,59.554],[62.712,74.382]])
    blueFence(ctx,juSouth(a,-6.821)(),juSouth(d,-6.821)())
}
