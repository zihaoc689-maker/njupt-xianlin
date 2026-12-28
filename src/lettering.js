import * as T from 'three'
import {TAU} from './math.js'
import {M} from './mesh.js'
// An extruded lawn sign, drawn here as closed paths so the edge, shadow and
// reverse face always follow the same physical silhouette.
export function glyph(b,f,u,outline,tint,counter=null,base=.231,small=false){
  const path=points=>points.map(([x,y])=>new T.Vector2(x,y))
  const profile=new T.Shape(path(outline))
  if(counter)profile.holes.push(new T.Path(path(counter)))
  const solid=new T.ExtrudeGeometry(profile,{depth:small?.153:.31,bevelEnabled:true,bevelSegments:2,bevelSize:small?.009:.031,bevelThickness:small?.014:.029})
  const p=solid.getAttribute('position')
  const v=i=>{const [x,z]=f((u+p.getX(i))*(small?.867:1),p.getZ(i)-(small?.076:.155));return[x,base+p.getY(i)-(small?.154:0),z]}
  for(let i=0;i<p.count;i+=3)b.tri(v(i),v(i+1),v(i+2),tint)
  solid.dispose()
}
function curve(cx,cy,rx,ry,from,to,n=13){
  return Array.from({length:n+1},(_,i)=>{
    const a=from+(to-from)*i/n
    return [cx+rx*Math.cos(a),cy+ry*Math.sin(a)]
  })
}
export function lawnSign(ctx,f){
  const {b,site}=ctx,h=2.31,c=0xfffcf1
  b.cub(f,0,.066,0,15.92,.29,1.45,0xb5b3ab,M.rock)
  b.cub(f,0,.185,0,15.84,.072,1.39,0xaf3932,M.panel)
  b.cub(f,0,.102,.722,15.86,.098,.034,0xb6352c,M.metal)
  glyph(b,f,-7.37,[[0,0],[1.17,0],[1.17,.375],[.824,.375],[.824,h-.375],[1.17,h-.375],[1.17,h],[0,h],[0,h-.375],[.345,h-.375],[.345,.375],[0,.375]],c)
  const heart=[]
  for(let j=0;j<64;j++){
    const a=TAU*j/64
    heart.push([.079*16*Math.sin(a)**3,.076*(17+13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))])
  }
  glyph(b,f,-4.52,heart,0xe8243f)
  glyph(b,f,-2.87,[[0,0],[.478,0],[.478,1.51],[1.405,0],[1.93,0],[1.93,h],[1.451,h],[1.451,.8],[.521,h],[0,h]],c)
  glyph(b,f,-.61,[[0,.92],...curve(.738,.719,.738,.715,Math.PI,TAU),[1.476,h],[.38,h],[.38,h-.384],[1.02,h-.384],...curve(.738,.719,.282,.316,TAU,Math.PI),[.456,.92]],c)
  glyph(b,f,1.21,[[0,h],...curve(.912,.8,.912,.795,Math.PI,TAU),[1.824,h],[1.348,h],...curve(.912,.8,.436,.407,TAU,Math.PI),[.476,h]],c)
  glyph(b,f,3.41,[[0,0],[.49,0],[.49,.826],...curve(.963,1.568,.797,.742,-Math.PI/2,Math.PI/2),[0,h]],c,[[.49,1.227],...curve(.926,1.568,.346,.341,-Math.PI/2,Math.PI/2),[.49,1.909]])
  glyph(b,f,5.48,[[.7,0],[1.21,0],[1.21,1.88],[1.91,1.88],[1.91,h],[0,h],[0,1.88],[.7,1.88]],c)
  site.block(f.x,f.z,15.79,.81,f.a,'prop',2.61)
}

// Project a glyph's alpha contour into a metal return between the front and
// back faces. This keeps the inscription legible on approach from either side.
export function castLetter(b,f,u,y,v,w,h,depth,text,face,edge,opts={},mode=M.sign){
  const uv=Array.isArray(text)?text:b.atlas.text(text,opts),x0=u-w/2,y1=y+h/2,back=v-depth
  b.face(f,u,y,v,w,h,face,mode,1,1,uv)
  b.face(f,u,y,back,w,h,edge,M.sign,1,1,uv)
  if(!b.atlas.ctx)return
  const {width:aw,height:ah}=b.atlas.bitmap
  const W=Math.round((uv[2]-uv[0])*aw),H=Math.round((uv[5]-uv[1])*ah)
  const data=b.atlas.ctx.getImageData(Math.round(uv[0]*aw),Math.round((1-uv[5])*ah),W,H)?.data
  if(!data)return
  const alpha=(i,j)=>data[4*(i+j*W)+3]>=99
  const p=(i,j,z)=>{const [x,q]=f(x0+i*w/W,z);return [x,y1-j*h/H,q]}
  function wall(a,q){
    b.quad(p(...a,back),p(...q,back),p(...q,v),p(...a,v),edge,M.metal)
  }
  // March each cell of the glyph mask, including the enclosed counters.
  b.near(143,()=>{
    for(let j=0;j<H-1;j++)for(let i=0;i<W-1;i++){
      const a=alpha(i,j),b=alpha(i+1,j),c=alpha(i+1,j+1),d=alpha(i,j+1)
      if(a===b&&b===c&&c===d)continue
      const points=[]
      if(a!==b)points.push([i+1,j+.5])
      if(b!==c)points.push([i+1.5,j+1])
      if(c!==d)points.push([i+1,j+1.5])
      if(d!==a)points.push([i+.5,j+1])
      wall(points[0],points[1])
      if(points.length>2)wall(points[2],points[3])
    }
  })
}


// Thin freestanding letters of the second sign by the wishing tree. Every
// row is welded onto the row below it, including the two rings in O and P.
export function wishingSign(ctx,f){
  const {b,site}=ctx
  const E=[[0,0],[.664,0],[.664,.106],[.124,.106],[.124,.401],[.576,.401],[.576,.511],[.124,.511],[.124,.834],[.665,.834],[.665,.943],[0,.943]]
  const W=[[0,.945],[.119,.945],[.313,.237],[.503,.945],[.609,.945],[.809,.239],[.998,.945],[1.121,.945],[.868,0],[.765,0],[.558,.703],[.361,0],[.26,0]]
  const L=[[0,.945],[.124,.945],[.124,.114],[.645,.114],[.645,0],[0,0]]
  const O=curve(.452,.471,.456,.473,0,TAU,33)
  const V=[[0,.945],[.128,.945],[.42,.165],[.717,.945],[.848,.945],[.484,0],[.359,0]]
  const N=[[0,0],[.124,0],[.124,.736],[.651,0],[.765,0],[.765,.945],[.652,.945],[.652,.201],[.116,.945],[0,.945]]
  const J=[[0,.379],...curve(.312,.314,.31,.313,Math.PI,TAU),[.622,.945],[.198,.945],[.198,.834],[.496,.834],...curve(.31,.31,.189,.19,TAU,Math.PI),[.121,.379]]
  const U=[[0,.945],...curve(.362,.36,.361,.36,Math.PI,TAU),[.723,.945],[.607,.945],...curve(.362,.36,.243,.24,TAU,Math.PI),[.121,.945]]
  const P=[[0,0],[.122,0],[.122,.363],...curve(.387,.651,.313,.294,-Math.PI/2,Math.PI/2),[0,.945]]
  const T=[[.339,0],[.461,0],[.461,.829],[.798,.829],[.798,.945],[0,.945],[0,.829],[.339,.829]]
  const row=(y,x,run)=>{
    for(const [outline,advance] of run){
      const hole=outline===O?curve(.452,.471,.333,.354,0,TAU,31):outline===P?
        [[.121,.469],...curve(.372,.652,.202,.179,-Math.PI/2,Math.PI/2),[.121,.829]]:null
      glyph(b,f,x,outline,0xf2f4ef,hole,y,true)
      x+=advance
    }
  }
  row(.052,-1.98,[[N,.814],[J,.696],[U,.801],[P,.766],[T,.81]])
  row(.981,-1.854,[[L,.719],[O,.848],[V,.901],[E,.716]])
  row(1.895,-1.908,[[W,1.048],[E,.672]])
  b.cub(f,0,-.128,0,3.45,.087,.198,0x696964,M.metal)
  for(let u of [-1.379,-.42,.416,1.313])b.cub(f,u,-.171,0,.128,.158,.152,0x858780,M.metal)
  site.block(f.x,f.z,3.474,.226,f.a,'prop',2.706)
}

