import {M} from './mesh.js'
import {rng} from './math.js'
import {place} from './details.js'
import {iron,trim} from './architecture.js'

const white=0xf5f2ed
const trays=[
  [0x975034,0xb35e3a,0xca7951,0xe6a460],
  [0x4d8937,0x65a344,0x92b052,0xbed37a],
  [0xdd5127,0xf9c650,0xc94726,0xf6ce5c],
  [0x966437,0xe3d1a5,0xcf712a,0xa2b666],
  [0xf0eac9,0xfff4d3,0xe2d0b3,0xf5e6c8],
  [0xe69439,0xb3552b,0xa44623,0xd47a43],
  [0xfff0cb,0xefe1c1,0xceb590,0xe5c579]
]
function pan(b,k){
  const r=rng(216+k),metal=0xaeb8b9,palette=trays[k]
  b.box(0,.033,0,.852,.063,.544,0x646d70,0,M.metal)
  for(let s of [-1,1]){
    b.box(s*.401,.071,0,.041,.053,.554,metal,0,M.metal)
    b.box(0,.071,s*.255,.841,.053,.039,metal,0,M.metal)
    b.box(s*.433,.087,0,.037,.023,.183,0x879193,0,M.metal)
  }
  b.box(0,.067,0,.764,.009,.473,palette[1])
  if(k===6){
    for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
      const x=i*.142,z=j*.144
      b.ball(x,.102,z,.069,.066,.068,0xfff2d3,8,4)
      b.post(x,z,.154,.182,.032,0xf4dfbf,6,.009)
    }
  }else{
    for(let j=0;j<45;j++){
      const x=(j%9-4)*.081+r(-.021,.021),z=(Math.floor(j/9)-2)*.089+r(-.02,.02)
      let y=.077+r(.0,.023)+(1-Math.abs(x/.38))*.033
      const c=palette[Math.floor(r(0,4))]
      if(k===1||k===2||k===4)b.ball(x,y,z,.058,r(.024,.045),.061,c,5,3)
      else b.box(x,y,z,r(.056,.095),r(.061,.091),.075,c,r(-1,1))
    }
  }
  b.rod([.172,.137,-.118],[.361,.259,-.368],.012,0xb5c2c4,7,.018,M.metal)
  b.ball(.148,.14,-.097,.062,.013,.086,metal,8,3,M.metal)
}
export function serviceBay(ctx,f,width,south,occupied){
  const {b,site}=ctx
  const depth=south?1.017:1.106,back=south?2.06:1.81
  if(occupied)ctx.service.push(f.sub(.492,-depth,Math.PI))
  const platform=f.sub(0,-1.23)
  b.cub(platform,0,.107,0,width,.199,1.42,0xaaa8a0,M.tile)
  site.platform(...platform(),width,1.42,f.a,.207)
  b.cub(f,0,.583,-back,width-.18,south?.958:.852,.464,0x828f91,M.metal)
  site.block(...f(0,-back),width-.18,.459,f.a,'prop',1.197)
  for(let j=0;j<6;j++){
    const lamp=f.sub((j-2.5)*.683,-back)
    b.cub(lamp,0,1.857,-.252,.611,.44,.046,0xebe5d4,M.panel)
    for(let k=0;k<4;k++)b.cub(lamp,-.165+.111*k,1.861,-.226,.017,.303,.01,0x91a2a3,M.metal)
  }
}
export function payPanel(b,f,u,y,z){
  const screen=b.atlas.draw('pay',180,104,(c,w,h)=>{
    c.fillStyle='#163f49';c.fillRect(0,0,w,h)
    c.fillStyle='#225f67';c.fillRect(0,0,w,28)
    c.font='bold 17px Microsoft YaHei';c.fillStyle='#fff9e1';c.fillText('校园一卡通',9,20)
    c.fillStyle='#79e5cb';c.beginPath();c.arc(19,72,6,0,6.29);c.fill()
    c.font='bold 23px Microsoft YaHei';c.fillText('请 刷 卡',43,79)
    for(let i=0;i<3;i++)c.fillRect(152+i*7,16-i*4,4,6+i*4)
  })
  b.face(f,u,y,z,.307,.189,white,M.sign,1,1,screen)
}
export function dishes(ctx,g,y,n,code,south=false){
  const {b,clear}=ctx,span=n*.962
  for(let j=0;j<n;j++){
    const k=(j+code*2)%7
    place(ctx,'tray:'+k,g.sub(.962*(j+.5-n*.5),0),y,tmp=>pan(tmp,k),41,1,1,1,false)
  }
  for(let s of [-1,1]){
    b.cub(g,span*.51*s,y+.413,.335,.042,.854,.049,iron,M.metal)
    b.cub(g,span*.51*s,y+.843,0,.063,.043,.71,iron,M.metal)
  }
  b.cub(g,0,y+.881,.017,span+.186,.052,.819,0xc3c7be,M.metal)
  b.cub(g,0,y+.831,.193,span-.126,.044,.091,0xffe9bf,M.light)
  b.cub(g,0,y+.299,.339,span+.082,.016,.026,0xa7b6b5,M.metal)
  clear.face(g,0,y+.561,.339,span+.031,.513,0xb6ced3,M.clear)
  for(let j=-1;j<=1;j++){
    const q=g.sub(j*1.367,south?-2.161:-1.862)
    b.cub(q,0,y-.162,0,1.376,.093,.629,0xa2b3b3,M.metal)
    if((code+j)%2===0){
      b.post(q.x,q.z,y-.11,y+.273,.23,0xb5c4c1,13,.231,M.metal)
      b.post(q.x,q.z,y+.271,y+.314,.252,0xe3ddc9,13,.208,M.metal)
      b.post(q.x,q.z,y+.311,y+.381,.041,iron,9,.037,M.metal)
      for(let s of [-1,1])b.cub(q,s*.242,y+.197,0,.109,.04,.138,iron,M.metal)
    }else{
      for(let i=0;i<7;i++)b.post(q.x,q.z,y-.115+i*.046,y-.042+i*.046,.111,trim,10,.182,M.ceramic)
    }
  }
}
export function kitchen(ctx,f,y,w,d){
  const {b}=ctx
  for(let i of [-1,1]){
    const vent=f.sub(i*w*.245,-d*.302)
    b.cub(vent,0,y-.153,0,1.079,.208,1.079,trim,M.panel)
    b.cub(vent,0,y-.266,0,.923,.033,.921,0xbcbdb3,M.panel)
    b.cub(vent,0,y-.285,0,.631,.021,.64,white,M.panel)
    for(let k=0;k<4;k++){
      const q=vent.sub(0,0,k*Math.PI/2)
      b.cub(q,0,y-.284,.396,.692,.021,.096,iron,M.soffit)
    }
  }
}
