import {M} from './mesh.js'
import {place} from './details.js'
import {oldHall as f} from './blocks.js'
import {solid} from './architecture.js'
import {curtain,shades,landing} from './route-facade.js'
import {glazing,visor} from './public-facade.js'
import {acUnit} from './facade.js'
import {lantern} from './pavilion.js'

const wall=0xe4e5e3,tile=0xdcdedb,slate=0x747b80,sill=0xb7b9b9
const glass=0x5a6c7a,anodized=0xa1a8a9,iron=0x4e585e

function guard(b,g){
  for(let x of [-2.727,-1.376,0,1.376,2.727])b.cub(g,x,.557,0,.047,.93,.074,iron,M.metal)
  for(let i=0;i<8;i++)b.cub(g,0,.132+i*.116,0,5.54,.021,.028,slate,M.metal)
  b.cub(g,0,1.063,0,5.59,.072,.108,anodized,M.metal)
}

// The north side has a three-storey row of shaded galleries. The last
// bays are glazed all the way up. Keep the lower slab solid at foot level.
function balconies(ctx){
  const {b,site}=ctx,front=f.sub(10,-42.782,Math.PI)
  const x0=-24.436,step=5.744,n=7
  for(let j=0;j<n;j++){
    const x=x0+step*(j+.5)
    for(let k=0;k<3;k++){
      const g=front.sub(x,.054),lo=.196+4.097*k
      b.cub(g,0,lo+1.936,0,5.754,3.832,.226,0xb9bbb9,M.mosaic)
      const s=(k+j)%3?1:-1
      curtain(b,g,-.674*s,lo+.739,.153,2.92,2.47,3,[.569,1.904],glass,sill,.062)
      curtain(b,g,s*1.787,lo+.051,.151,1.066,3.161,1,[.971,2.573],0x53626c,slate,.065)
      b.cub(g,s*1.784,lo+.531,.197,.98,.921,.037,0xa1abb0,M.panel)
      if(j!==4||k!==2)place(ctx,'ac',g.sub(-1.365*s,.446),lo+.519,acUnit,108)
      b.cub(g,0,lo-.024,.93,step+.007,.337,2.146,tile,M.mosaic)
      b.cub(g,0,lo-.226,1.985,step+.007,k?.524:.476,.168,tile,M.mosaic)
      b.cub(g,0,lo+.147,2.023,step+.009,.112,.168,sill,M.granite)
      place(ctx,'hall:guard',g.sub(0,1.957),lo+.148,guard,131)
      if(!k)site.block(...g(0,1.136),step,2.047,g.a,'rail',1.422)
    }
  }
  for(let k=0;k<=n;k++){
    const x=x0+step*k
    b.cub(front,x,6.421,1.038,.238,13.098,2.081,wall,M.mosaic)
    if(k&&k<n)b.cub(front,x+.176,6.428,.44,.082,12.794,.087,sill,M.metal)
  }
  for(const [x,w] of [[-25.914,2.803],[21.586,11.402]]){
    b.cub(front,x,6.746,.982,w,13.763,2.125,tile,M.mosaic)
    b.cub(front,x,.178,1.976,w+.032,.374,.255,sill,M.granite)
    site.block(...front(x,.997),w,2.115,front.a,'wall',13.658)
  }
  curtain(b,front,21.05,.451,2.059,8.621,11.129,8,[.677,2.85,3.772,5.127,7.688,9.234],glass,iron)
  for(let y of [3.987,8.198])shades(b,front,21.05,y,2.139,8.721,6,.116,.172,sill)
  b.cub(front,0,12.596,1.214,54.79,.389,2.811,0xc6c6c2,M.soffit)
  b.cub(front,0,13.221,2.521,54.78,1.027,.25,wall,M.mosaic)
  b.cub(front,0,13.82,2.524,54.815,.178,.321,sill,M.granite)
}

function eastPortal(ctx){
  const {site,b}=ctx,door=f.sub(37.3,-31.211,Math.PI/2)
  b.cub(door,0,3.931,.095,9.748,7.891,.271,0x35444e,M.panel)
  glazing(ctx,door.sub(0,.239),9.507,.178,7.329,10,5,3,0x4c6170,iron)
  for(let s of [-1,1]){
    b.cub(door,s*5.338,5.841,.469,1.173,11.937,1.034,wall,M.mosaic)
    b.cub(door,s*5.338,.216,.507,1.185,.479,1.037,sill,M.granite)
    place(ctx,'lantern',door.sub(s*2.494,2.276),3.481,lantern,97,1.266,1.207,1.266)
    site.block(...door(s*5.338,.481),1.172,1.068,door.a,'column',12.607)
  }
  b.cub(door,0,10.454,.496,11.785,5.739,1.004,wall,M.mosaic)
  visor(ctx,door,4.218,9.937,3.921,9,anodized)
  for(const s of [-1,1]){
    const q=door.sub(s*6.754,0)
    curtain(b,q,0,.447,.067,1.52,4.664,2,[1.033,2.092,3.057],glass,anodized)
    b.cub(q,0,.327,.19,1.632,.228,.462,sill,M.granite)
  }
  // Draw the side wall forward to hide the junction with the hall.
  b.cub(door,-4.26,6.325,-.348,31.731,12.867,.729,wall,M.mosaic)
  b.cub(door,-4.31,12.919,.157,31.797,.502,.492,wall,M.mosaic)
  b.cub(door,-4.31,13.238,.029,31.85,.196,.891,anodized,M.metal)
  for(let x of [-13.813,-25.864,-37.915,-49.34]){
    for(let y of [2.241,6.233,10.237]){
      const w=x===-49.34?9.32:10.577
      b.cub(door,x,y,.055,w+.247,.918,.139,slate,M.metal)
      curtain(b,door,x,y-.366,.134,w,.735,8,[],0x596875,sill,.055)
    }
    const w=x===-49.34?8.91:10.61
    curtain(b,door,x,15.361,.136,w,3.183,7,[.659,2.446],glass,sill)
    b.cub(door,x,15.259,.091,w+.291,.219,.482,wall,M.clad)
  }
  for(const h of [12.746,19.787,20.564])b.cub(door,-31.211,h,.148,46.09,h>20?.633:.112,.619,h>20?tile:slate,M.clad)
  const screen=door.sub(.061,-1.426)
  for(let k=0;k<=12;k++)b.cub(screen,k*1.227-7.362,14.854,0,.091,3.963,.112,anodized,M.metal)
  for(let k=0;k<12;k++)b.cub(screen,0,13.212+k*.288,0,14.878,.079,.119,slate,M.metal)
  b.cub(door,0,8.038,1.002,9.729,.084,.117,anodized,M.metal)
  b.cub(door,0,.052,1.211,9.496,.263,2.443,0xb5b6b4,M.granite)
  site.platform(...door(0,1.215),9.51,2.453,door.a,.184)
  landing(ctx,door.sub(0,4.047),9.492,3.287,-.054,.184)
  site.plaza(...door(0,9.552),10.111,12.713,door.a,'slab')
  site.lights.push({x:door.x,z:door.z,r:9.451,y:3.922})
  site.northeastRide.hall=door
}

export function hallAnnex(ctx){
  const {b}=ctx
  solid(ctx,f.sub(10,-32.866),54.60,19.832,13.02,tile,M.mosaic)
  b.cub(f,10,13.122,-32.866,54.725,.251,20.148,0xa5a8a7,M.concrete)
  const west=f.sub(-17.3,-32.866,-Math.PI/2)
  for(let y of [1.072,5.168,9.264]){
    for(let x of [-6.109,0,6.109])curtain(b,west,x,y,.042,4.795,2.562,4,[1.961],glass,sill)
  }
  for(let k=-3;k<=3;k++){
    const x=k*7.54+10
    b.cub(f,x,16.958,-23.17,7.381,4.356,.377,0xa9adb0,M.panel)
    curtain(b,f.sub(x,-23.373,Math.PI),0,15.203,.004,6.834,3.624,5,[.756,2.939],glass,slate)
  }
  balconies(ctx)
  eastPortal(ctx)
}
