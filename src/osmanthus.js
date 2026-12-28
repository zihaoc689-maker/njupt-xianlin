import {M} from './mesh.js'
import {TAU,rng} from './math.js'
import {sweep} from './spline.js'
import {place} from './details.js'
import {card} from './leaves.js'

// The trees on the bank have several trunks from a single stool.
// Branch centres are also the attachment points for the foliage, including
// the low outer boughs seen against the sky from the access road.
const shades=[0x2e4124,0x38502b,0x4a6236,0x617e42,0x758d45,0x95a468]
const bark=[0x736451,0x594936,0x665a4c,0x635341]
const polar=(a,r,h)=>[Math.sin(a)*r,h,Math.cos(a)*r]
const bend=(a,b,t,x,y,z)=>[a[0]+(b[0]-a[0])*t+x,a[1]+(b[1]-a[1])*t+y,a[2]+(b[2]-a[2])*t+z]
const offset=(q,x,y,z)=>[q[0]+x,q[1]+y,q[2]+z]
function branches(b,variation,near){
  const rand=rng(13668+variation*79),fans=[]
  const points=(a,r,h)=>polar(a+rand(-.086,.086),r,h)
  const curve=(path,radii,n,shade)=>{
    if(!near)sweep(b,path,radii,shade,M.bark,n,(j,t)=>1+.065*Math.sin(t*3+j*.47)+.033*Math.sin(7*t-.2*j))
  }
  curve([[0,-.146,0],[.04,.077,.012],[.01,.318,.059],[-.046,1.272,.138],[.203,2.278,.242],[-.14,3.768,.43]],
    [.297,.235,.152,.106,.086,.046],10,bark[0])
  const n=6+variation%2
  for(let i=0;i<n;i++){
    const a=i*TAU/n+rand(-.198,.172),color=bark[i%4]
    const lo=points(a,.103,-.085),base=points(a,.169,.181)
    const knee=points(a,rand(.22,.391),rand(.617,.916))
    const joint=points(a,rand(.395,.744),rand(1.124,1.49))
    const head=points(a,rand(.751,1.002),rand(2.01,2.417))
    curve([lo,base,knee,joint,head],[.15,.12,.088,.069,.055],8,color)
    const toe=points(a+.269,rand(.392,.578),-.146)
    curve([knee,base,bend(base,toe,.64,0,-.039,0),toe],[.062,.111,.076,.026],6,color)
    const mid=points(a+.17,rand(1.264,1.594),rand(2.843,3.538))
    const crown=points(a+rand(-.498,.343),rand(.721,1.126),rand(4.11,4.722))
    const branch=points(a-.185,rand(1.099,1.363),rand(1.616,1.983))
    const side=points(a-.233,rand(1.712,2.09),rand(2.074,2.543))
    const fork=points(a+.314,rand(1.642,2.11),rand(2.437,3.065))
    const forward=points(a+.085,rand(1.627,1.951),rand(3.36,3.924))
    const upright=bend(head,crown,.476,-.024,.01,.133)
    curve([joint,branch,side],[.055,.041,.016],6,color)
    curve([branch,bend(branch,fork,.53,.12,-.08,-.04),fork],[.041,.032,.013],6,color)
    curve([head,mid,forward],[.056,.033,.012],6,color)
    curve([head,upright,crown],[.054,.031,.014],6,color)
    const tuck=points(a+.358,1.267,rand(3.264,3.893))
    curve([upright,tuck],[.029,.014],5,color)
    fans.push([side,.751,a-.233],[fork,.771,a+.314],[forward,.836,a],[crown,.927,a-.065],[tuck,.876,a+.358])
  }
  for(let j=0;j<3;j++){
    const end=points(2.18*j,.369,rand(4.733,5.058))
    curve([[-.14,3.768,.43],end],[.041,.014],6,bark[j])
    fans.push([end,.783,2.18*j])
  }
  return fans
}

function tree(b,variation,near){
  const fans=branches(b,variation,near)
  const rngA=rng(268937+variation*34)
  const r=(a,c)=>rngA(a,c)
  for(const [tip,radius,a] of fans){
    const upper=tip[1]>3.75,lower=tip[1]<2.52
    const h=radius*r(.825,1.213),w=radius*r(.911,1.187)
    const surface=(v,t,d)=>offset(tip,w*d*Math.sin(v)*Math.cos(t),h*d*Math.sin(t),d*radius*Math.cos(v)*Math.cos(t))
    const first=upper?2:lower?0:1
    if(!near){
      // A small irregular heart per bough keeps the centre in shadow.
      // Its envelope stays behind the fine silhouette at the perimeter.
      b.ball(...tip,w*.563,h*.574,radius*.584,upper?0x283b1a:0x162718,7,4,M.hedge,
        (x,y,z)=>[x*(1+.12*Math.sin(a+13*y)),y+.083*x*z,z*(1+.085*Math.sin(a+x*4))])
    }
    for(let j=0;j<24;j++){
      const v=j*2.3999+a+r(-.207,.217),t=Math.asin((j+r(.133,.967))/12-1)
      const d=r(.567,.921),q=surface(v,t,d)
      const tone=first+(j>13?1:0)+(r(0,1)>.7?1:0)
      const col=shades[tone]
      const growth=[tip[0]*.658,tip[1]+.689,tip[2]*.658]
      const reach=r(.926,1.34)*radius
      const sway=r(-.93,.919),roll=r(-.878,.754)
      if(!near){
        if(j%5===2)b.rod(tip,q,.017,bark[j%4],4,.007,M.bark,false)
        card(b,j%3===0?4:12,...q,reach,reach*.888,v+sway,.11-t,col,growth,roll,j%6===1?.126:0)
      }else{
        const end=surface(v,t,d+.123)
        const tint=shades[tone===4&&j%5===1?5:Math.min(4,tone+1)]
        card(b,14,...end,reach*.651,reach*.689,v-sway*.716,-t-.317,tint,growth,-roll)
        if(j%3===0){
          const end=surface(v+.104,t-.149,d+.192)
          b.rod(q,end,.0066,bark[1],3,.003,M.bark,false)
          card(b,14,...end,reach*.454,reach*.571,v+1.261,-t+.14,col,growth,.37+roll)
        }
      }
    }
  }
}

export function osmanthus(ctx,g,y,h,key){
  const i=key%3
  place(ctx,'osmanthus:crown'+i,g,y,b=>tree(b,i,false),182,h,h,h)
  place(ctx,'osmanthus:tips'+i,g,y,b=>tree(b,i,true),36,h,h,h,false)
}
