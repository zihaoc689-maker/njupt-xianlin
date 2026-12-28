import {M} from './mesh.js'
import {fourth} from './fourth.js'
import {thirdCanteen} from './canteen-three.js'
import {firstCanteen} from './canteen-one.js'
import {secondCanteen} from './canteen-two.js'
const brass=0xc69c5e,slate=0x3d515a

// Each entrance leaf is hinged off the walking line. Keep the transom and
// the slab out of the aperture even when seen at a grazing angle.
function leaf(ctx,g,width,height){
  const {b,site}=ctx
  for(let s of [-1,1]){
    const pivot=g.sub(s*(width*.5-.114),.073,s*1.224)
    const f=pivot.sub(-s*.582,0)
    for(let z of [-1,1]){
      b.cub(f,z*.572,height*.5,0,.052,height-.079,.082,slate,M.metal)
      b.cub(f,0,height*.5+z*(height*.5-.073),0,1.156,.067,.081,slate,M.metal)
      b.cub(f,-s*.461,1.266,z*.121,.032,.737,.031,brass,M.metal)
      for(let y of [.974,1.543])b.cub(f,-s*.461,y,z*.062,.027,.024,.126,brass,M.metal)
    }
    ctx.clear.face(f,0,height*.5,0,1.108,height-.151,0x8cabba,M.clear)
    b.cub(f,0,1.121,0,1.105,.107,.014,0x93ae66,M.panel)
    site.block(...f(),1.126,.101,f.a,'wall',height)
  }
}
export function restaurants(ctx){
  firstCanteen(ctx)
  secondCanteen(ctx,leaf)
  thirdCanteen(ctx,leaf)
  fourth(ctx)
}

