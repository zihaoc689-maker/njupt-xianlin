import {place} from './details.js'
import {M} from './mesh.js'
import {point,curtain} from './route-facade.js'
import {TAU,frame} from './math.js'

const milk=0xf6f5ef,blue=0x213d9b,edge=0xced1d5,steel=0x515869

// A two-colour roof silhouette, legible from along the walk.
function medallion(b,f,u,h,v,size){
  const uv=b.atlas.draw('teaching-coffee',171,193,(c,w,y)=>{
    c.fillStyle='#203897';c.strokeStyle='#f4fbff';c.lineWidth=4
    c.beginPath();c.arc(85,107,77,0,TAU);c.fill();c.stroke()
    c.fillStyle='#f5f9ff';c.lineJoin='round'
    c.beginPath()
    c.moveTo(56,178);c.bezierCurveTo(39,150,48,116,71,90)
    c.lineTo(47,74);c.quadraticCurveTo(58,64,79,78)
    c.quadraticCurveTo(105,69,119,89)
    c.lineTo(143,98);c.quadraticCurveTo(141,110,123,109)
    c.bezierCurveTo(72,104,89,138,108,138);c.quadraticCurveTo(130,141,140,159)
    c.quadraticCurveTo(106,196,56,178);c.fill()
    c.lineWidth=7;c.lineCap='round'
    c.beginPath();c.moveTo(91,84);c.bezierCurveTo(51,59,23,64,14,6)
    c.moveTo(63,69);c.quadraticCurveTo(30,42,41,8)
    c.moveTo(92,79);c.quadraticCurveTo(126,73,148,39)
    c.moveTo(107,75);c.quadraticCurveTo(128,64,125,44);c.stroke()
  })
  b.face(f,u,h,v,size,size*193/171,milk,M.sign,1,1,uv)
}

function canopy(ctx,g){
  const {b,site}=ctx
  b.post(...g(),-.057,.106,.332,0x757978,15,.275,M.concrete)
  b.post(...g(),.004,2.594,.035,steel,11,.028,M.metal)
  b.ball(g.x,2.616,g.z,.052,.1,.052,edge,9,6,M.metal)
  for(let k=0;k<8;k++){
    const f=g.sub(0,0,k*Math.PI/4)
    const tip=point(f,0,2.62,0)
    const e=(t,d=0)=>point(f,t*.563,2.141-.031*(1-t*t)-d,1.36)
    b.rod(tip,e(-1),.016,edge,6,.015,M.metal)
    b.rod(point(f,0,1.817,0),point(f,-.256,2.377,.612),.013,edge,6,.011,M.metal)
    for(let t of [-1,0]){
      b.tri(e(t),e(t+1),tip,blue,M.canvas)
      b.quad(e(t,.141),e(t+1,.141),e(t+1),e(t),blue,M.canvas)
    }
    if(k%2===0)medallion(b,f,0,2.051,1.368,.123)
  }
  site.pole(...g(),.283,'prop',2.63)
  site.block(...g(),2.733,2.733,g.a,'canopy',2.641,1.968)
}

function server(b,f){
  const shade=0x253149
  b.cub(f,0,.981,0,9.144,.099,.615,milk,M.panel)
  b.cub(f,0,.922,.029,9.12,.033,.56,edge,M.metal)
  b.cub(f,0,2.347,.046,9.657,.156,.833,milk,M.panel)
  for(let j=0;j<7;j++){
    const g=f.sub((j-3)*1.29,-.356)
    b.cub(g,0,1.691,0,1.333,1.257,.067,shade,M.panel)
    curtain(b,g,0,1.052,.04,1.235,1.18,1,[],0x485270,edge,.043)
    b.cub(g,-.653,1.685,.219,.095,1.359,.447,milk,M.metal)
  }
  pinMenu(b,f,-1.28)
  pinMenu(b,f,3.836)
  b.cub(f,.351,1.143,-.039,.439,.232,.177,steel,M.panel)
  b.cub(f,.351,1.284,-.011,.483,.284,.071,0x1c2434,M.metal)
  b.face(f,.351,1.285,.027,.431,.231,0x8ca2ce,M.screen)
  b.cub(f,-.531,1.079,.031,.467,.122,.187,blue,M.panel)
  for(let j=0;j<3;j++){
    const x=-.688+j*.141
    b.post(...f(x,.049),1.141,1.291,.048,milk,10,.058,M.paint)
    b.post(...f(x,.049),1.177,1.254,.053,blue,10,.058,M.paint)
    b.post(...f(x,.049),1.288,1.31,.063,shade,10,.064,M.matte)
  }
}

function pinMenu(b,f,x){
  b.cub(f,x,1.494,-.139,.578,.915,.133,edge,M.metal)
  b.face(f,x,1.511,-.068,.543,.848,blue,M.paint)
  b.label(f,x,1.846,-.063,.378,.081,'COFFEE',milk,{size:22})
  for(let i=0;i<6;i++){
    b.cub(f,x-.068,1.721-i*.099,-.056,.256,.023,.019,milk)
    b.cub(f,x+.178,1.721-i*.099,-.056,.069,.018,.019,milk)
  }
}

function deckchair(b,f){
  const dark=0x3f4446
  for(let s of [-1,1]){
    const x=.262*s
    b.rod([x,.005,-.29],[x,.568,.213],.021,steel,7,.021,M.metal)
    b.rod([x,.005,.293],[x,.831,-.323],.022,steel,7,.022,M.metal)
    b.rod([x,.524,-.266],[x,.524,.217],.02,steel,7,.02,M.metal)
  }
  for(let i of [-1,1])b.cub(f,0,.103,.213*i,.527,.043,.039,dark,M.metal)
  b.cub(f,0,.423,0,.544,.059,.455,dark,M.canvas)
  b.cub(f,0,.709,-.274,.532,.236,.045,dark,M.canvas)
  b.cub(f,0,.816,-.272,.538,.017,.052,0x797969,M.canvas)
}

export function coffeeCart(ctx){
  const {b,site}=ctx
  const g=frame(-31.725,-291.73,Math.PI/2)
  const pad=site.plaza(-31.844,-291.886,8.612,10.971,0,'stone')
  pad.draw=b=>b.floor(pad.x,-.053,pad.z,8.612,10.971,0xc0bcb4,0,M.plazaStone)
  b.cub(g,0,.106,0,9.263,.366,2.713,steel,M.metal)
  b.cub(g,0,.577,0,9.254,.839,2.677,blue,M.metal)
  b.cub(g,0,1.631,-.194,9.266,1.395,2.247,milk,M.metal)
  b.cub(g,0,2.629,0,9.399,.584,2.755,blue,M.metal)
  b.cub(g,0,2.953,0,9.813,.096,3.224,milk,M.metal)
  b.cub(g,0,3.013,0,9.841,.052,3.237,steel,M.metal)
  site.block(...g(),9.311,2.782,g.a,'prop',3.032)
  const front=g.sub(0,1.346)
  server(b,front)
  for(let s of [-1,1]){
    const end=g.sub(4.636*s,0,s*Math.PI/2)
    for(let j of [-1,1]){
      b.cub(end,.874*j,1.643,.012,.437,1.252,.042,0x292838,M.metal)
      b.cub(end,0,1.644+j*.298,.03,1.038,.25,.057,steel,M.metal)
    }
    b.cub(end,0,2.62,.066,2.733,.54,.097,blue,M.paint)
    b.cub(end,0,3.177,0,.114,.337,.092,edge,M.metal)
    medallion(b,end,0,3.604,.039,1.017)
    for(let j=-3;j<=3;j++)b.ball(...point(end,j*.275,2.482,.125),.024,.024,.014,milk,6,4,M.light)
    b.cub(end,0,2.32,.073,2.941,.063,.396,edge,M.metal)
    b.cub(end,0,1.003,.05,2.816,.057,.285,edge,M.metal)
    b.cub(front,s*4.572,1.617,-.091,.14,1.247,.247,milk,M.panel)
  }
  const face=g.sub(0,1.367)
  b.cub(face,0,3.323,0,3.346,.597,.119,blue,M.metal)
  b.label(face,-.312,3.331,.067,2.545,.421,'luckin coffee',milk,{size:39,font:'Arial, sans-serif',space:.012})
  for(const j of [-1,1]){
    b.cub(face,j*1.633,3.066,0,.044,.286,.077,edge,M.metal)
    b.label(face,1.289,3.325+j*.121,.067,.471,.191,j===1?'瑞幸':'咖啡',milk,{size:28})
  }
  for(const x of [-3.743,-2.942]){
    b.cub(front,x,1.496,-.108,.807,2.13,.198,edge,M.metal)
    b.face(front,x,1.815,.002,.687,.949,0x3e536d,M.screen)
    b.cub(front,x,.693,.051,.744,.877,.165,blue,M.metal)
    b.cub(front,x-Math.sign(x+3.343)*.308,1.187,.09,.043,.534,.144,milk,M.metal)
  }
  b.cub(front,4.167,.052,.351,.898,.194,.77,0x986c42,M.wood)
  b.cub(front,4.167,.182,.163,.893,.142,.388,0xb48c68,M.wood)
  site.block(...front(4.167,.308),.913,.851,g.a,'prop',.251)
  canopy(ctx,front.sub(.953,2.045,.213))
  const table=front.sub(-.39,1.919)
  b.post(...table(),-.053,.021,.22,steel,16,.179,M.metal)
  b.post(...table(),0,.594,.042,steel,12,.042,M.metal)
  b.post(...table(),.581,.625,.349,0x474348,22,.35,M.paint)
  site.pole(...table(),.323,'prop',.621)
  for(let i of [-1,1]){
    const chair=table.sub(.79*i,0,-i*.522)
    place(ctx,'coffee-seat',chair,-.053,deckchair,84)
    site.block(...chair(),.55,.641,chair.a,'prop',.833)
    ctx.seats.push({x:chair.x,z:chair.z,y:-.061,a:chair.a,coffee:true})
  }
  site.teachingCoffee=g
}
