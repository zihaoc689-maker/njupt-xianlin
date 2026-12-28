import {loadingYard} from './loading-yard.js'
import {clubDrive} from './club-drive.js'
import {clinicBank} from './clinic-bank.js'
import {garageApproach} from './garage-approach.js'
import {activities as f} from './blocks.js'
import {M} from './mesh.js'
import {slab,kerb,cycle,turn} from './court-verge.js'
import {globePost} from './globe-light.js'
import {stripe} from './road-marks.js'
import {firePlug} from './ju-verge.js'
import {parkedCar} from './vehicles.js'

function forecourt(ctx){
  const {b,site}=ctx,A=site.activity
  slab(ctx,-6.7,53.292,-44.267,-26.815)
  slab(ctx,-17.274,-11.246,47.119,56.29)
  slab(ctx,14.362,44.622,-51.961,-44.244)
  slab(ctx,16.498,44.257,-56.321,-51.943)
  slab(ctx,17.826,42.653,-67.049,-56.261)
  slab(ctx,39.591,46.593,-57.225,-49.414)
  slab(ctx,-18.22,-4.275,-44.177,-39.137)
  slab(ctx,-11.777,14.021,31.94,50.227)
  slab(ctx,14.021,52.638,42.694,50.227)
  slab(ctx,52.633,71.24,40.19,50.227)
  slab(ctx,66.473,74.828,-23.998,40.215)
  for(let s of [-1,1]){
    const x=s<0?14.248:46.643
    turn(ctx,x,-49.604,s,-1,2.25)
    kerb(ctx,x+s*2.25,-49.604,s<0?-26.453:67,-49.604)
    kerb(ctx,x,-51.846,x,-57.201)
    const u=s<0?17.734:42.728
    kerb(ctx,u,-57.143,u,-66.953)
    kerb(ctx,u,-57.174,x,-57.174)
  }
  slab(ctx,14.237,18.058,-57.181,-51.771)
  slab(ctx,41.447,46.578,-57.211,-51.767)
  slab(ctx,13.796,46.675,-52.081,-49.452)
  kerb(ctx,-26.467,-44.061,-25.157,-44.061)
  kerb(ctx,-25.292,-43.965,-25.292,-13.843)
  for(let [x,z,a] of [[10.163,-50.935,Math.PI],[-10.631,-50.713,Math.PI],[-25.833,-50.274,Math.PI],[47.626,-51.749,0],[73.07,-50.206,0]]){
    globePost(ctx,f.sub(x,z,a))
  }
  firePlug(ctx,f.sub(13.197,-59.021,.936))
  for(let [x,z,a,id] of [[40.116,-42.887,.211,2],[40.895,-42.774,.248,0],[41.624,-42.893,-.018,2],
    [42.388,-42.766,.171,0],[43.449,-42.964,-.136,1],[44.182,-42.979,.033,0]]){
    cycle(ctx,x,z,a,id)
  }
  const van=f.sub(43.846,-53.523,-Math.PI*.5-.038)
  A.parked.push(parkedCar(ctx,van,-.047,3))
  for(let z of [-51.971,-54.761])stripe(b,f(40.519,z),f(46.576,z),.073,0xdad8cf,-.032)
  // Concrete was patched across the mouth and along the west drain.
  for(let [x,z,w,d] of [[23.097,-59.014,.817,.817],[39.667,-62.011,.611,.611],[17.69,-48.621,.636,.329],
    [45.116,-50.942,.682,.292],[-16.731,-46.328,.738,.738]]){
    const q=f.sub(x,z)
    const y=site.floor(...q())
    b.floor(q.x,y+.018,q.z,w,d,0x565352,q.a,w===d?M.hatch:M.drain,[0,0,1,0,1,1,0,1])
  }
}

export function activityDrive(ctx){
  const {site}=ctx
  for(let [x,z,w,d] of [[10.681,-57.714,124,17.537],[-37.781,-1.476,41.382,106.373],
    [-8.671,-12.941,5.926,57.424],[62.315,45.467,29.755,9.431]]){
    site.reserve(...f(x,z),w,d,f.a).meadow=true
  }
  garageApproach(ctx)
  clinicBank(ctx)
  forecourt(ctx)
  loadingYard(ctx)
  clubDrive(ctx)
}
