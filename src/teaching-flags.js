import {M} from './mesh.js'
import {point,alloy} from './route-facade.js'
import {rng} from './math.js'

// The camera sees two staggered rows under each of the college names.
// Most folds hide their pattern. Keep the prominent flags by the carpet
// identifiable and use the colours of the fabric behind them for the rest.
const red='#c93236',navy='#243975',cream='#f7f6ec',gold='#f3c33f',green='#2e8853',sky='#5090c1'
const designs=[
  [sky,cream,green],[green,cream,red],'kr',[navy,cream,red],[red,cream,navy],
  [gold,navy,red],[navy,cream,red],[cream,sky,red],'us',[green,cream,red],
  [green,cream,green],[cream,sky,cream],[red,gold,red],[red,red,red],'cn',
  [red,red,red],[red,gold,red],[green,red,gold],[red,cream,navy],[navy,cream,red],
  [red,cream,green],[sky,cream,sky],[sky,sky,gold],[cream,sky,cream],[red,cream,red],
  [navy,navy,red],[red,cream,red],[green,cream,green],[cream,sky,red],[green,cream,red]
]
function paint(c,w,h,kind,portrait){
  const star=(x,y,r,a=0)=>{
    c.beginPath()
    for(let i=0;i<10;i++){
      const s=i%2?r*.382:r,t=a+i*Math.PI/5
      c.lineTo(x+s*Math.sin(t),y-s*Math.cos(t))
    }
    c.fill()
  }
  if(kind==='cn'){
    c.fillStyle='#de2910';c.fillRect(0,0,w,h)
    c.scale(w/30,h/20);c.fillStyle='#ffde00';star(5,5,3)
    for(const [x,y] of [[10,2],[12,4],[12,7],[10,9]])star(x,y,1,Math.atan2(5-x,y-5))
  }else if(kind==='us'){
    c.fillStyle=cream;c.fillRect(0,0,w,h)
    c.fillStyle='#b22234'
    for(let i=0;i<13;i+=2)c.fillRect(0,i*h/13,w,h/13)
    c.fillStyle=navy
    c.fillRect(0,0,.423*w,7*h/13)
    c.fillStyle=cream
    for(let i=1;i<=9;i++)for(let j=i%2?1:2;j<12;j+=2)star(j*.423*w/12,i*h*7/130,h*.026)
  }else if(kind==='kr'){
    c.fillStyle=cream;c.fillRect(0,0,w,h)
    c.translate(w/2,h/2);c.rotate(.588);c.scale(h*.25,h*.25)
    c.fillStyle=red;c.beginPath();c.arc(0,0,1,0,Math.PI*2);c.fill()
    c.fillStyle=navy;c.beginPath()
    c.arc(0,0,1,0,Math.PI);c.arc(-.5,0,.5,Math.PI,0,true);c.arc(.5,0,.5,Math.PI,0);c.fill()
    c.fillStyle='#222328'
    for(const [a,s,gap] of [[0,-1,0],[0,1,7],[-1.176,-1,2],[-1.176,1,5]]){
      c.save();c.rotate(a)
      for(let i=0;i<3;i++){
        const x=(1.374+.244*i)*s-.077
        if(gap&(1<<i)){
          c.fillRect(x,-.5,.151,.459);c.fillRect(x,.041,.151,.459)
        }else c.fillRect(x,-.5,.151,1)
      }
      c.restore()
    }
  }else for(let j=0;j<3;j++){
    c.fillStyle=kind[j]
    if(portrait)c.fillRect(j*w/3,0,w/3+1,h)
    else c.fillRect(0,j*h/3,w,h/3+1)
  }
}

function standard(b,q,y,n){
  const kind=designs[n],r=rng(197+n),ht=2.924+r(-.119,.128),brass=0xd4b066
  const crisp=typeof kind==='string',phase=crisp?-.3:r(-2.95,2.95)
  const fold=r(2.78,3.575),drop=r(.104,.197),width=r(.169,.233)
  const sway=r(-.156,.125),twist=r(-.51,.38)
  const uv=b.atlas.draw('school:drape'+(crisp?kind:n),crisp?210:36,crisp?140:24,(p,w,h)=>paint(p,w,h,kind,!crisp&&(n%4<2||n===4)))
  const tex=(u,v)=>[uv[0]+v*(uv[2]-uv[0]),uv[1]+(1-u)*(uv[7]-uv[1])]
  const p=(u,v)=>{
    const a=(u-.5)*fold-.321+.47*v+phase*.116+twist*(1-v)
    const wave=Math.cos(22.1*u+phase+v*1.76)+.44*Math.cos(u*37.414-v*2.71)
    const t=(.032+Math.sqrt(v)*width)*(1+.229*wave)
    const tuck=Math.sin(v*3.142)*sway
    return point(q,t*Math.sin(a)+v*sway*.671+tuck-.017*wave*v,
      y+ht-.083-.39*u*(1-v)-v*(ht-drop-.074+.089*Math.sin(14*u+phase)),
      t*(Math.cos(a)+.152*wave)+.124*v+.159*tuck)
  }
  b.post(...q(),y,y+.045,.19,brass,15,.177,M.metal)
  b.post(...q(),y+.046,y+.139,.15,n%2?brass:alloy,12,.046,M.metal)
  b.post(...q(),y+.132,y+ht,.017,n%2?brass:alloy,9,.019,M.metal)
  b.ball(q.x,y+ht+.018,q.z,.049,.073,.049,alloy,8,4,M.metal)
  for(let j=0;j<19;j++){
    const u=j/19,m=(j+1)/19
    for(let k=0;k<6;k++){
      const v=k/6,t=(k+1)/6
      const shade=.673+.232*Math.cos((u+m)*11+phase+v*1.76)+.083*Math.sin(j*2.6-2.71*v)
      const a=p(u,v),z=p(u,t),c=p(m,t),d=p(m,v)
      const A=tex(u,v),B=tex(u,t),C=tex(m,t),D=tex(m,v)
      b.quad(a,z,c,d,0xffffff,M.sign,[...A,...B,...C,...D],shade)
      b.quad(d,c,z,a,0xffffff,M.sign,[...D,...C,...B,...A],shade)
    }
  }
}

export function flags(b,bay,y,s){
  b.near(66,()=>{
    for(let j=0;j<15;j++){
      const n=(s<0?0:15)+j
      standard(b,bay.sub(s*(2.216-j*.317),j%2?-.066:n===8?.774:.496+Math.sin(n*5.44)*.069,Math.cos(n*3.67)*.379),y,n)
    }
  })
}
