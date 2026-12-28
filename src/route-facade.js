import {M} from './mesh.js'

export const alloy=0xbcc4c7, whiteTile=0xeaeae6, gasket=0x36424b
export function point(g,x,y,z){
  const [u,v]=g(x,z)
  return [u,y,v]
}

// Physical mullions have different widths from the black neoprene seals.
// Place the glass in one plane so the reflected horizon spans every bay.
export function curtain(b,g,x,y,v,w,h,n,rails,glass=0x718ca1,frame=alloy,bar=.063){
  const cx=y+h/2
  b.face(g,x,cx,v,w,h,glass,M.curtain,n,Math.max(1,Math.round(h/3.26)))
  for(let j=0;j<=n;j++){
    const u=x+w*(j/n-.5)
    b.cub(g,u,cx,v+.04,bar,h,.106,frame,M.metal)
    if(bar>.046)b.near(89,()=>b.face(g,u,cx,v+.009,bar+.042,h,gasket))
  }
  for(let dy of [0,...rails,h]){
    b.cub(g,x,y+dy,v+.032,w+bar*.59,bar,.103,frame,M.metal)
    if(bar>.046)b.near(89,()=>b.face(g,x,y+dy,v+.011,w,bar+.036,gasket))
  }
}
export function shades(b,g,x,y,v,w,n,space,depth,col){
  for(let i=0;i<n;i++){
    const h=y+space*i
    b.cub(g,x,h,v,w,space*.24,depth,col,M.metal)
    b.near(109,()=>b.cub(g,x,h-space*.117,v+depth*.49,w+.017,space*.239,.034,col,M.metal))
  }
}
// Cap the wall return as well as the sloping top. A single platform matches
// the rendered profile at the doors (the old indoor sill stays in place).
export function landing(ctx,g,w,d,front,back,color=0xd4d2c8,surface=M.granite){
  const {b,site}=ctx,near=d/2
  const p=(s,v,h)=>point(g,s*w*.5,h,v*near)
  b.quad(p(-1,1,front),p(1,1,front),p(1,-1,back),p(-1,-1,back),color,surface,[0,0,w,0,w,d,0,d])
  for(let s of [-1,1]){
    b.quad(p(s,s,-.121),p(s,-s,-.121),p(s,-s,s>0?back:front),p(s,s,s>0?front:back),color,M.concrete)
  }
  site.platform(g.x,g.z,w,d,g.a,back,front)
}
export function stoneSteps(ctx,g,w,d,h,n,base=-.06,col=0xcccac2){
  const {b,site}=ctx,tread=d/n
  site.platform(g.x,g.z,w,d,g.a,base+h,base,n)
  for(let j=0;j<n;j++){
    const y=base+h*(j+1)/n,z=d/2-tread*(j+.5)
    b.cub(g,0,(y+base)/2-.045,z,w,y-base+.09,tread+.001,col,M.granite)
    b.cub(g,0,y-.022,z+tread/2,w,.044,.054,0xd7d6d1,M.granite)
    b.near(105,()=>{
      b.cub(g,0,y-.055,z+tread/2+.004,w,.018,.017,0x656760,M.slate)
      for(let i=0;i<3;i++)b.face(g,0,y-.018-i*.009,z+tread/2+.028,w,.004,0x767674)
    })
  }
}
export function pinboard(b,g,u,y,v,w,h,cols,rows=1){
  const style=cols>5?0xefede0:0xf7f4e9
  b.cub(g,u,y,v,w,h,.065,0x8b8e87,M.metal)
  b.face(g,u,y,v+.035,w-.042,h-.045,style,M.panel)
  const r=['#98503c','#4e7699','#3f7497','#952938','#e69442','#32838e','#b74033']
  const uv=b.atlas.draw('leaflets:'+cols+'x'+rows,cols*24,rows*34,(p,W,H)=>{
    p.fillStyle='#edece4';p.fillRect(0,0,W,H)
    for(let i=0;i<cols*rows;i++){
      const x=i%cols*24+2,y=Math.floor(i/cols)*34+2
      p.fillStyle=r[(i*3+(i%5))%r.length];p.fillRect(x,y,20,18)
      p.fillStyle='#ffffff';p.fillRect(x+2,y+2,16,1)
      p.fillRect(x+2,y+5,9,1);p.fillRect(x+9,y+8,8,7)
      p.fillStyle='#696e75'
      for(let k=0;k<5;k++)p.fillRect(x,y+20+k*2,(k===4?10:20),1)
    }
  })
  b.face(g,u,y,v+.037,w-.095,h-.094,0xffffff,M.sign,1,1,uv)
}
export function bulletin(ctx,g,w=3.8,theme=0x894c3b){
  const {b,site}=ctx
  for(const s of [-1,1]){
    const u=s*(w/2-.092)
    b.cub(g,u,1.18,0,.14,2.5,.14,theme,M.wood)
    b.cub(g,u,.077,0,.24,.285,.32,0x97938e,M.rock)
    b.cub(g,u,2.343,.079,.105,.139,.665,0x593731,M.metal)
    b.rod(point(g,u,1.982,.04),point(g,u,2.379,.365),.034,0x60413d)
  }
  b.cub(g,0,1.395,0,w,1.524,.118,theme,M.wood)
  b.cub(g,0,2.297,0,w+.123,.314,.112,theme,M.wood)
  b.cub(g,0,2.518,.012,w+.28,.127,.877,0x573937,M.standingSeam)
  b.cub(g,0,2.581,.009,w+.175,.05,.79,theme,M.metal)
  b.label(g,0,2.292,.061,1.18,.233,'校园公告',0xf7dc9f,{size:28,space:.38})
  for(let s of [-1,1])pinboard(b,g,s*(w/4-.017),1.402,.082,w/2-.226,1.308,4,2)
  site.block(...g(),w,.255,g.a,'prop',2.56)
}
