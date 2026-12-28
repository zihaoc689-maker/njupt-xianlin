import {M} from './mesh.js'
import {place} from './details.js'

// Paired blue shafts with shallow catenary brackets. The walkway orb is
// mounted lower, under the branches, and the opposite one lights the road.
function twin(b,g){
  const steel=0x6c93ac,pale=0xb9c4c7
  b.cub(g,0,.064,0,.254,.141,.264,0x858888,M.concrete)
  b.cub(g,0,.311,0,.22,.422,.222,steel,M.metal)
  for(let h of [.188,.93,1.91,2.817])b.cub(g,0,h,0,.291,.057,.059,steel,M.metal)
  for(let s of [-1,1]){
    const x=.128*s,H=s<0?2.953:4.219
    b.cub(g,x,H*.5,0,.061,H,.067,steel,M.metal)
    b.cub(g,x,H+.018,0,.073,.039,.075,pale,M.metal)
    let p=[x,H-.037,0]
    for(let i=1;i<=10;i++){
      const t=i*.15708
      const q=[s*(.961-.833*Math.cos(t)),H-.037-.651*Math.sin(t),0]
      b.rod(p,q,.028,steel,6,.028,M.metal,false)
      p=q
    }
    const z=1.021*s,y=H-.686
    b.cub(g,z,y,0,.311,.041,.079,steel,M.metal)
    b.post(z,0,y,y+.137,.051,pale,8,.085,M.metal)
    b.post(z,0,y+.117,y+.139,.093,steel,10,.103,M.metal)
    b.ball(z,y+.308,0,.193,.191,.193,0xffeac5,13,8,M.light)
  }
}

export function globePost(ctx,g,y=ctx.site.floor(...g())){
  const {site}=ctx,A=site.activity
  place(ctx,'court:globes',g,y,twin,159)
  A.lights.push(site.pole(...g(),.161,'light',y+4.311))
  site.lights.push({x:g.x,z:g.z,r:8.29,y:y+3.521})
}
