import {M} from './mesh.js'
import {place} from './details.js'
import {fruitLightBox} from './shop-graphics.js'
import {shopLight} from './arcade-light.js'
import {rng} from './math.js'

const stone=0x939492,cream=0xffecbc

// The north bay of Mei has frameless panes, a low produce display
// and a long, plain grey section under three spots. The yellow light
// box is on the right, just before the striped barber light.
export function produceFront(ctx,f){
  const {b,site}=ctx
  fruitLightBox(b,f)
  b.cub(f,1.253,1.739,.125,2.518,2.893,.184,0x666868,M.panel)
  b.cub(f,1.253,1.823,.219,2.502,2.691,.017,0x777675,M.panel)
  for(const h of [.453,2.708,3.131])b.cub(f,1.253,h,.231,2.492,.012,.011,0x53504e,M.metal)
  for(let j=-1;j<=1;j++){
    const x=1.246+j*.912
    b.cub(f,x,3.145,.356,.288,.042,.289,0xdeddd9,M.metal)
    b.post(...f(x,.365),3.089,3.125,.073,0xfffce7,10,.073,M.lightBox)
    shopLight(site,f.sub(x,.339),.171,.189,.976,[.116,.116,.084],.23)
  }
  // Inner pane of the door and its narrow stainless pull bar.
  for(const x of [-2.951,-1.152,-.059]){
    b.cub(f,x,1.741,.129,.018,2.783,.023,stone,M.metal)
    for(const y of [.494,2.907])b.cub(f,x,y,.135,.097,.122,.057,stone,M.metal)
  }
  for(let x of [-1.074,-1.218]){
    b.post(...f(x,.227),1.256,2.036,.014,0x41474b,8,.014,M.metal)
    for(let h of [1.284,1.971])b.cub(f,x,h,.163,.029,.024,.146,stone,M.metal)
  }
  b.cub(f,3.08,1.758,.137,1.128,2.886,.188,0xbca97d,M.metal)
  b.cub(f,3.08,1.783,.239,.962,2.703,.039,0xffe89b,M.lightBox)
  const image=b.atlas.draw('mei:orange',103,167,(p,w,h)=>{
    const bg=p.createLinearGradient(0,0,20,h)
    bg.addColorStop(0,'#fff6bf');bg.addColorStop(1,'#f3cb74')
    p.fillStyle=bg;p.fillRect(0,0,w,h)
    const oval=(x,y,a,c,angle,fill)=>{
      p.fillStyle=fill;p.beginPath();p.ellipse(x,y,a,c,angle,0,Math.PI*2);p.fill()
    }
    for(let i of [-1,1,0]){
      const x=49+i*23,y=93-i*9
      oval(x,y-22,14,5,-.37,'#637d45')
      oval(x,y,19,18,0,'#f6e2a6')
      oval(x,y,18,17,0,i<0?'#bf492d':i>0?'#ebb22a':'#dd6b23')
      oval(x-7,y-4,3,7,.31,'#ffdbae')
    }
    p.font='bold 15px Microsoft YaHei';p.textAlign='center';p.fillStyle='#684d21'
    p.fillText('每日鲜果',w*.5,32)
    p.font='bold 10px Georgia';p.fillText('FRESH FRUIT',w*.5,48)
    p.fillRect(27,134,49,1)
  })
  b.face(f,3.08,1.873,.263,.957,1.556,0xfff2c2,M.litSign,1,1,image)
  b.cub(f,0,3.145,.223,7.961,.061,.626,0xe9e5d7,M.soffit)
  b.cub(f,0,3.088,.444,7.945,.034,.075,0xffedbb,M.lightBox)
  site.block(...f(1.812,.11),3.681,.234,f.a,'wall',3.163)
  shopLight(site,f.sub(-1.815,.573),3.371,2.167,3.721,[.384,.218,.035],.109)
}

function bins(b){
  const r=rng(431)
  for(let j=0;j<3;j++){
    const y=.282+.285*j,z=.271-.302*j
    b.box(0,y-.061,z,1.445,.236,.349,0xb78a52,0,M.wood)
    b.box(0,y+.022,z+.173,1.452,.092,.039,0xefd2a5,0,M.wood)
    for(let k=-1;k<=1;k++){
      const x=.473*k
      const tint=[0xd84d2b,0xf9be31,0x9faf35,0xf1ba73,0xc73531,0xe79725][(k+1+2*j)%6]
      for(let n=0;n<8;n++){
        const u=x+.132*(n%3-1+(n>5?.5:0))
        b.ball(u,y+.107+r(-.013,.013)+(n>5?.109:0),z+(n<3?.078:n<6?-.069:0),.078,.083,.071,tint,7,4)
      }
      b.box(x,y+.014,z+.194,.159,.074,.021,cream)
      b.box(x,y+.02,z+.207,.102,.022,.012,0xc4562f)
    }
  }
}

export function produceWindow(ctx,f){
  const {b}=ctx
  for(let i=0;i<2;i++){
    const x=-2.835+i*1.476
    b.cub(f,x,.593,-.927,1.478,.452,1.122,0xcd955e,M.wood)
    place(ctx,'mei:bins',f.sub(x,-.965),.723,bins,48)
    b.cub(f,x,3.191,-.673,1.222,.043,.206,0xfffce9,M.lightBox)
  }
  b.cub(f,-1.89,2.358,-1.849,3.612,1.611,.094,0xefe8d6,M.panel)
  for(let j=0;j<3;j++){
    const y=1.652+j*.407
    b.cub(f,-1.89,y,-1.656,3.592,.042,.446,cream,M.wood)
    for(let k=0;k<19;k++){
      const tint=[0xc43d1f,cream,0x74ae59,0xea9143,0xf9c252][(j*11+Math.floor(k/3))%5]
      const q=f.sub(-3.518+k*.181,-1.636,.027*(k%4-2)),h=.257+.044*((k*13)%3)
      b.cub(q,0,y+.012+h*.5,0,.164,h,.246,tint,M.canvas)
      b.cub(q,0,y+.013+.51*h,.13,.125,.073,.023,0xf8efe1,M.panel)
      b.cub(q,0,y+h+.036,0,.164,.029,.12,tint,M.canvas)
    }
  }
}
