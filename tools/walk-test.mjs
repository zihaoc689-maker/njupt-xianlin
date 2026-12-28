import {Color,Vector3} from 'three'
import {Grid} from '../src/math.js'
import {Player} from '../src/player.js'

// Keep collision, input integration, seat selection and dismount logic live.
// Only meshes and camera animation need a browser.
export function walker(ctx){
  const seatIndex=new Grid()
  for(const q of ctx.seats)seatIndex.add(q.x,q.z,2.61,2.61,q)
  return Object.assign(Object.create(Player.prototype),{
    site:ctx.site,pos:new Vector3(),seatIndex,boom:6,first:false,meters:0,pose(){},
    bike:{root:{},reset(){},tail:{material:{color:new Color()}}}
  })
}
