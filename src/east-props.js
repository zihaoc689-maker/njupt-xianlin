import {M} from './mesh.js'
import {TAU,rng} from './math.js'
import {place} from './details.js'
import {E} from './east-plan.js'

export const tile=0xdedbd1,steel=0xb8bcbb,iron=0x41484c,blue=0x245994
export function point(f,u,y,v){
  const [x,z]=f(u,v)
  return [x,y,z]
}
export function slab(site,u,v,w,d){
  const rect=site.plaza(...E(u,v),w,d,E.a,'slab')
  rect.draw=b=>b.floor(rect.x,-.047,rect.z,w,d,0xb3ab9f,E.a,M.roadSlab)
}
export function brick(ctx,g,w,d,y=-.057){
  const q=ctx.site.plaza(...g(),w,d,g.a,'red')
  q.draw=b=>b.floor(g.x,y,g.z,w,d,0xb99c89,g.a,M.herringbone)
}
export function curb(b,p,q,top=.048){
  b.beam(p,q,(top-.132)*.5,.139,top+.132,0xa9a79f,M.curb)
}
export function utilityCover(ctx,g,y,size=1){
  place(ctx,'east:cover',g,y,b=>{
    b.post(0,0,0,.009,.357,0x776e60,28,.357,M.metal)
    b.post(0,0,.009,.011,.329,0x242722,28)
    b.floor(0,.014,0,.654,.654,0x655c50,0,M.hatch,[0,0,1,0,1,1,0,1])
  },73,size,1,size,false)
}
export function notice(b,f,x,y,z,w,h,type=0){
  const uv=b.atlas.draw('east:sheet'+type,80,112,(c,W,H)=>{
    const rand=rng(20260+type)
    c.fillStyle=['#f5f3ed','#3494bc','#f7eccf','#fafbfb'][type];c.fillRect(0,0,W,H)
    c.fillStyle=['#b73120','#ffedaf','#df7751','#226994'][type]
    c.fillRect(5,6,70,8)
    if(!type||type===3)c.fillRect(5,16,67,2)
    c.fillStyle=type===1?'#fdfaf8':'#4c5861'
    for(let i=0;i<16;i++){
      let X=i%5?6:11
      for(;X<72;X+=rand(5,13))c.fillRect(X,i*5+22,rand(3,6),2)
    }
    c.fillStyle=type===3?'#2666a1':'#d44739';c.fillRect(46,100,25,6)
  })
  b.face(f,x,y,z,w,h,0xffffff,M.sign,1,1,uv)
}

// Thin steel lattice outside the fixed transoms. The sill projects beyond
// both the window frame and the security mesh.
export function barredWindow(ctx,f,y,w,h,mesh=true){
  place(ctx,'east:window-'+mesh,f,y,(b,g)=>{
    b.box(0,0,.015,1,1,.037,0x444946)
    b.face(g,0,0,.039,.952,.957,0x596970,M.curtain,2,2)
    for(const s of [-1,1])b.box(s*.483,0,.061,.027,1,.072,steel,0,M.metal)
    for(const t of [-.48,-.075,.264,.48])b.box(0,t,.064,.965,.018,.074,steel,0,M.metal)
    b.box(0,-.102,.057,.016,.724,.066,steel)
    b.box(0,-.511,.079,1.067,.028,.191,0xb9b7aa,0,M.concrete)
    if(mesh)b.face(g,0,0,.118,.988,.97,0x777b7b,M.wire,1.67,2.32)
    else for(let j=-3;j<=3;j++)b.box(j*.133,0,.102,.014,.956,.027,0x84847e,0,M.metal)
  },124,w,h,1)
}

// Slender scissor legs and the stepped peak of a 3 m folding stall.
// Each valance has its own front normal, including the side seen on entry.
const covers=[0xb62837,0x254f99,0xe6672e,0x60757d]
export function canopy(ctx,g,y,id,size=1,screen=false){
  ctx.site.eastGate.shade.push([g,y,3.738*size,3.732*size])
  place(ctx,'east:stall-'+id,g,y,(b,f)=>{
    const tint=covers[id]
    for(let k=0;k<4;k++){
      const h=f.sub(0,0,k*TAU/4)
      const p=(s,i)=>point(h,s*[1.526,.407,.102][i],[2.249,2.667,2.917][i],[1.526,.407,.102][i])
      for(let i=0;i<2;i++)b.quad(p(-1,i),p(1,i),p(1,i+1),p(-1,i+1),tint,M.canvas)
      b.tri(p(-1,2),p(1,2),[0,3.026,0],tint,M.canvas)
      b.rod(p(-1,0),p(-1,1),.012,0xb6b2a8,5)
      b.cub(h,0,2.169,1.516,3.048,.198,.023,tint,M.canvas)
      b.cub(h,0,2.081,1.525,3.047,.016,.017,0xddd7d3)
      if(id===1)b.label(h,0,2.17,1.54,2.43,.136,'校园服务    便民取件',0xf3f1df,{size:23,space:.2})
      if(id===2)b.label(h,0,2.17,1.54,2.57,.122,'校园生活服务    快递收发',0xffead6,{size:21})
      for(let s of [-1,1])for(let t of [-1,1])
        b.rod(point(h,t*.712-.708,2.135-s*.112,1.417),point(h,t*.712+.708,2.135+s*.112,1.417),.012,steel,5)
      b.cub(h,1.428,1.115,1.428,.044,2.23,.044,steel,M.metal)
      b.cub(h,1.428,.503,1.428,.052,1.007,.052,0xe4e2d9,M.metal)
      for(let H of [.032,.981,2.046])b.cub(h,1.428,H,1.428,.081,.063,.081,iron)
    }
  },125,size,1,size)
  for(let s of [-1,1])for(let dir of [-1,1])
    ctx.site.pole(...g(1.428*s*size,1.428*dir*size),.045,'prop',y+2.27)
  if(screen){
    const f=g.sub(0,-1.405*size)
    drape(ctx,f,y,2.88*size,2.18,2)
    ctx.site.block(...f(),2.86*size,.065,f.a,'prop',2.15)
  }
}
// Geometry carries the uneven hem, broad pleats and tether points. The
// individual creases are deliberately not separate boxes or alpha cards.
export function drape(ctx,g,y,w,h,variant=0){
  ctx.site.eastGate.shade.push([g,y,w*1.185,.951])
  const upper=[0x2361b8,0x17a587,0x705c98,0x295fb8][variant]
  const lower=[0x158463,0x199374,0x8667a4,0x285eb0][variant]
  place(ctx,'east:drape-'+variant,g,y,(b,f)=>{
    // Slack between the three ties pulls the seam down in two arcs.
    // The loose bottom edge pools on the concrete.
    const rows=[0,.021,.064,.11,.19,.29,.404,.496,.51,.625,.76,.86,.92,.964,1]
    const p=(i,j)=>{
      const t=i/32,k=rows[j],slack=Math.sin(t*TAU)**2
      const wave=Math.sin(t*57+k*5)+.57*Math.sin(t*92-k*6)
      const crease=Math.sin((k+.127*slack)*39+t*4)
      const fall=(.024*wave+.041*crease+.061*slack)*(1.125-k*.682)
      return [t-.5+.012*(1-k)*Math.sin(variant+i*.347),
        k-.055*slack*Math.sin(2.42*k)+.012*Math.sin(i*.671)*(1-k),
        fall+(j===0?.194:j===1?.121:j===2?.083:j===8?.024:.01)]
    }
    const seam=variant===2?0x736184:variant===3?0x28518d:0x20685d
    for(let i=0;i<32;i++)for(let j=0;j<rows.length-1;j++){
      const c=j===7?seam:j<7?lower:upper
      const a=p(i,j),d=p(i+1,j),u=p(i+1,j+1),v=p(i,j+1)
      b.tri(a,d,u,c,M.canvas,.96+.071*Math.sin(i*1.23+j*.87))
      b.tri(a,u,v,c,M.canvas,1+.085*Math.cos(i+j*1.757))
    }
    for(let i of [0,16,32]){
      b.rod(p(i,13),p(i,14),.006,0xcecdbe,5)
      for(let j=0;j<14;j++){
        const a=p(i,j),d=p(i,j+1)
        a[2]+=.013;d[2]+=.013
        b.rod(a,d,.0038,0x8a9690,4,.0038,M.canvas,false)
      }
    }
  },105,w,h,1)
}

export function carton(ctx,g,y,w=.514,h=.358,d=.398,kind=0){
  place(ctx,'east:box-'+kind,g,y,(b,f)=>{
    b.box(0,.5,0,1,1,1,[0xbc8960,0xd3ac7b,0xa47852,0xdfd5b9][kind],0,M.canvas)
    b.box(0,.574,0,.115,.863,1.009,kind===2?0xbb4d35:0xd7b578,0,M.paint)
    b.box(.249,1.009,.169,.298,.01,.391,0xf7f6ed)
    b.box(.214,1.016,.173,.135,.009,.262,0x56584e)
    b.face(f,-.243,.548,.51,.293,.309,0xf2f0dd)
    for(let i=0;i<4;i++)b.face(f,-.337+i*.042,.536,.517,.022,.16,iron)
  },53,w,h,d)
}
export function binBag(ctx,g,y,postal=false,scale=1){
  const variant=postal?(scale>1.07?1:scale<.97?2:0):-1
  place(ctx,'east:bag-'+variant,g,y,(b,f)=>{
    const c=postal?[0x4e619d,0x526aa6,0x667bb5][variant]:0x292b31
    const p=(j,i)=>{
      const phi=TAU*(i%18)/18,angle=phi+.181*Math.cos(j*1.23+phi+variant)
      const t=[.001,.06,.419,.709,.855,.931,1.002][j]
      const r=[.26,.36,.341,.327,.298,.161,.249][j]*(1+.139*Math.sin(7*phi+j*.74+variant)+.065*Math.cos(3.15*j+2*phi))
      return [r*Math.sin(angle)+.072*t,t*(1+(j===6?.09:.043)*Math.cos(angle*4.01+j+variant)),r*Math.cos(angle)*.869+.061*t]
    }
    for(let i=0;i<18;i++){
      for(let j=0;j<6;j++){
        const a=p(j,i),q=p(j,i+1),r=p(j+1,i+1),s=p(j+1,i)
        b.tri(a,q,r,c,M.canvas,1+.078*Math.sin(i+j));b.tri(a,r,s,c,M.canvas,.957-.093*Math.cos(i*j))
      }
      b.tri(p(6,i),p(6,i+1),[.084,.922,.06],postal?0x303f62:c,M.canvas)
      if(postal)b.rod(p(6,i),p(6,i+1),.007,0x8494c6,4,.007,M.canvas,false)
    }
    b.post(.09,.056,.893,.919,.164,postal?0x8d9bc1:iron,11,.153)
    if(postal){
      b.cub(f,.037,.427,.329,.124,.164,.081,0x86775f,M.canvas)
      b.cub(f,.037,.427,.372,.094,.112,.009,0x838378)
      b.cub(f,.035,.424,.38,.074,.094,.01,0xe9e3d7)
    }
  },71,scale,scale*(postal?1:.82),scale)
  ctx.site.eastGate.shade.push([g,y,1.156*scale,.995*scale])
  ctx.site.pole(...g(),.307*scale,'prop',y+scale)
}
