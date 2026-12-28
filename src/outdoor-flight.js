import {M} from './mesh.js'
import {point,stoneSteps} from './route-facade.js'

const steel=0xbac0c2,shadow=0x848587,lip=0xbab8b5,concrete=0xd6d7d3
// A flight is expressed from the bottom tread (towards local -Z). Stop
// the bottom and top parapets at the landings so a turn is actually possible.
export function graniteFlight(ctx,g,w,d,base,top,count,opt={}){
  const {b,site}=ctx,h=top-base
  const Y=t=>base+t*h,Z=t=>d*(.5-t)
  const at=(x,t,dy)=>point(g,x,Y(t)+dy,Z(t))
  stoneSteps(ctx,g,w,d,h,count,base,opt.tint||0xb2b2b4)
  if(base>.093&&!opt.hanging)b.cub(g,0,(base-.154)/2,0,w-.019,base+.159,d,concrete,M.panel)
  b.near(67,()=>{
    for(let i=0;i<count;i++){
      const z=Z(i/count),y=Y((i+1)/count)
      for(let j=0;j<3;j++)b.cub(g,0,y+.002,z-.059-.011*j,w-.057,.003,.004,0x6d6c69,M.granite)
      const n=Math.round(w/1.21)
      for(let k=1;k<n;k++)b.cub(g,w*(k/n-.5),y+.002,z-d/count*.5,.004,.004,d/count,0x74726c)
    }
  })
  for(const x of opt.rails||[]){
    const n=Math.ceil(count/4),rod=(p,q,r,c=steel)=>b.rod(p,q,r,c,10,r,M.metal)
    for(let k=0;k<=n;k++){
      const t=(Math.round((count-1)*k/n)+.47)/count
      const z=Z(t),y=Y((Math.floor(count*t)+1)/count)
      b.post(...g(x,z),y-.032,Y(t)+.975,.027,steel,9,.027,M.metal)
      b.post(...g(x,z),y+.003,y+.044,.072,shadow,10,.059,M.metal)
      b.post(...g(x,z),y+.043,y+.065,.059,steel,10,.038,M.metal)
    }
    const ball=p=>b.ball(...p,.039,.039,.039,steel,9,6,M.metal)
    rod(at(x,0,.991),at(x,1,.991),.038)
    for(let t of [0,1]){
      ball(at(x,t,.991))
      if(t?opt.next:opt.previous)continue
      // The steel turns level, folds over and comes back into the post.
      const end=(dz,h)=>point(g,x,Y(t)+h,Z(t)+(t?-dz:dz))
      let v=end(.223,.991)
      rod(at(x,t,.991),v,.038)
      for(let k=1;k<=7;k++){
        const a=Math.PI*k/7,q=end(.223+.093*Math.sin(a),.898+.093*Math.cos(a))
        rod(v,q,.038);ball(q);v=q
      }
      const foot=.49*d/count
      rod(v,end(-foot,.805),.037)
    }
    const a=opt.previous?0:.356,c=opt.next?0:.356
    site.block(...g(x,(a-c)*.5),.071,d+a+c,g.a,'rail',top+1.052)
  }
  for(let side of opt.sides||[]){
    const thick=opt.width||.302,u=side*w/2,v=side*(w/2+thick),h=opt.guard||1.143
    const n=Math.ceil(d/1.042),c=opt.wall||concrete
    for(let i=0;i<n;i++){
      const a=i/n,r=(i+1)/n
      for(let x of [u,v]){
        const half=opt.hanging
        const underside=t=>half?at(x,t,-.626):point(g,x,-.177,Z(t))
        b.quad(underside(a),underside(r),at(x,r,h),at(x,a,h),c,M.panel)
        b.rod(underside(a),at(x,a,h),.006,shadow,4,.006,M.metal)
      }
      b.quad(at(u,a,h),at(u,r,h),at(v,r,h),at(v,a,h),c,M.panel)
      if(opt.hanging)b.quad(at(u,a,-.626),at(u,r,-.626),at(v,r,-.626),at(v,a,-.626),0x959898,M.soffit)
      for(let x of [u-.016*side,v+.016*side])b.rod(at(x,a,h-.021),at(x,r,h-.021),.031,lip,5,.031,M.metal)
      const h0=Y(r)+h
      site.block(...g((u+v)/2,Z((a+r)/2)),thick,d/n+.009,g.a,'wall',h0)
    }
    for(let t of [0,1]){
      const baseAt=x=>point(g,x,opt.hanging?Y(t)-.626:-.177,Z(t))
      b.quad(baseAt(u),baseAt(v),at(v,t,h),at(u,t,h),c,M.panel)
    }
    b.rod(at(u-.163*side,0,.91),at(u-.163*side,1,.91),.034,steel,9,.034,M.metal)
    for(let k=0;k<=n;k++)b.rod(at(u,k/n,.91),at(u-.164*side,k/n,.91),.02,steel,7,.02,M.metal)
  }
}

export function parapet(ctx,g,w,y,h=1.094,d=.257){
  const {site,b}=ctx
  b.cub(g,0,y+h*.5,0,w,h,d,concrete,M.panel)
  b.cub(g,0,y+h-.038,0,w+.01,.046,d+.038,shadow,M.metal)
  b.cub(g,0,y+h+.016,0,w+.017,.061,d+.094,0xd5d5d3,M.frostStone)
  const n=Math.ceil(w/.693)
  for(let j=1;j<n;j++){
    b.cub(g,w*(j/n-.5),y+h*.5,0,.009,h-.033,d+.006,0x898786,M.metal)
  }
  return site.block(...g(),w,d,g.a,'wall',y+h+.056,y-.088)
}
