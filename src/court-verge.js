import {activities as f} from './blocks.js'
import {M} from './mesh.js'
import {middle,dist} from './math.js'
import {curbing} from './service-garden.js'
import {sharedCycle} from './shared-cycles.js'

export function slab({site},x0,x1,z0,z1,material,tint,y=-.047){
  const w=x1-x0,d=z1-z0,g=f.sub((x0+x1)*.5,(z0+z1)*.5)
  const pad=site.plaza(...g(),w,d,f.a,material?'pavers':'slab')
  if(material)pad.draw=b=>b.floor(g.x,y,g.z,w,d,tint,g.a,material)
  return pad
}

export function cycle(ctx,x,z,a,id,h=.977){
  const {site}=ctx,g=f.sub(x,z,a)
  const y=site.floor(...g())
  sharedCycle(ctx,g,y+.01,h,id)
  site.activity.cycles.push(site.block(...g(),.562*h,1.711*h,g.a,'prop',y+h*1.146))
}

// Granite kerb returns around a corner. Cover the square between the
// intersecting ribbons with the same concrete and keep the turf inside.
export function kerb(ctx,x,z,u,v,w=.15,y=.051){
  if(Math.hypot(u-x,v-z)>.005)curbing(ctx.b,f(x,z),f(u,v),y,w)
}
export function turn({b},x,z,sx,sz,r=2.082,flat=false){
  const pivot=f(x,z),g=f.sub(x+sx*r,z+sz*r)
  const p=(u,v,y)=>{const [x,z]=g(u,v);return [x,y,z]}
  let prev
  for(let i=0;i<=9;i++){
    const a=i*Math.PI/18,u=-sx*Math.cos(a),v=-sz*Math.sin(a)
    const q=f(x+sx*r*(1-Math.cos(a)),z+sz*r*(1-Math.sin(a)))
    if(prev){
      const l=middle(prev,q),w=dist(prev,q)
      b.cub(l,0,flat?-.055:-.025,0,w+.004,.147,.134,0xb6b4b1,M.curb)
      const y=-.033
      b.tri([pivot[0],y,pivot[1]],[prev[0],y,prev[1]],p(r*u,r*v,y),
        0xb8b7b5,M.roadSlab,1,[0,0,0,1,1,1])
    }
    prev=q
  }
}
