import {TAU,rng} from './math.js'
import {point} from './route-facade.js'
import {M} from './mesh.js'
import {castLetter} from './lettering.js'
import {place} from './details.js'
import {shadeTree,bareTree} from './route-grove.js'
import {slatted} from './avenue.js'
import {firePlug} from './ju-verge.js'

// Clip a stone to its neighbours' bisectors, then draw a slightly recessed
// bevel around every face. Using one actual plane per facade keeps the
// mortar joints in scale on the short returns as well as on the frontage.
function flagstones(b,f,w,h,r){
  const nx=Math.ceil(w/.452),ny=Math.ceil(h/.362),cells=[]
  const palette=[0xbbac92,0xc1ac92,0xb8b2a4,0xa79882,0xc2b6a6,0xa59c8e,0xb18c70,0xb9a88c]
  for(let x=0;x<nx;x++)for(let y=0;y<ny;y++)
    cells.push([(x+r(.073,.935))*w/nx,(y+r(.093,.906))*h/ny])
  for(const [cx,cy] of cells){
    let face=[[0,0],[w,0],[w,h],[0,h]]
    for(const [u,v] of cells){
      const dx=u-cx,dy=v-cy
      if(!dx&&!dy)continue
      const side=([x,y])=>(x-(cx+u)/2)*dx+(y-(cy+v)/2)*dy
      const clipped=[]
      for(const [j,p] of face.entries()){
        const q=face[(j+1)%face.length],a=side(p),c=side(q)
        if(a<=0)clipped.push(p)
        if((a<=0)!==(c<=0))clipped.push(p.map((t,i)=>t+(q[i]-t)*a/(a-c)))
      }
      face=clipped
    }
    const tone=palette[Math.floor(r(0,palette.length))],v=r(.024,.057)
    const position=([x,y],k,d)=>point(f,cx+(x-cx)*k-w*.5,cy+(y-cy)*k-.056,d)
    const center=position([cx,cy],1,v+.005)
    for(const [i,a] of face.entries()){
      const d=face[(i+1)%face.length]
      const p=position(a,.914,v),q=position(d,.914,v)
      b.tri(center,p,q,tone,M.bank)
      b.quad(position(a,.984,.001),position(d,.984,.001),q,p,tone,M.bank)
    }
  }
}
function plaque(ctx,g){
  const {site,b}=ctx,r=rng(1887)
  const section=(x,width,h,depth)=>{
    const f=g.sub(x,0)
    b.cub(f,0,h/2-.062,0,width,h,depth,0x827d70,M.bank)
    for(let j=0;j<4;j++){
      const side=j%2?width:depth
      const front=f.sub(0,0,Math.PI*j/2).sub(0,side*.5)
      flagstones(b,front,j%2?depth:width,h-.014,r)
    }
    b.cub(f,0,h-.04,0,width+.067,.064,depth+.075,0xa69b8c,M.granite)
    site.peach.solids.push(site.block(...f(),width+.092,depth+.097,f.a,'wall',h+.009))
  }
  // The stone backing is stepped. The first character stands proud of
  // the shorter pier and the first and last characters overhang joints.
  section(-1.844,.53,.547,.737)
  section(-1.018,.871,1.053,.842)
  section(.527,1.897,1.101,.741)
  section(2.013,.782,1.334,.782)
  castLetter(b,g,.139,.928,.624,3.673,.577,.151,'嘉环桃李园',0xe3e1d6,0x717475,{font:'KaiTi, serif',space:.183,size:55,bold:700})
  for(let j=0;j<5;j++)for(let y of [.817,.953]){
    const x=-1.317+j*.732
    b.rod(point(g,x,y,.364),point(g,x,y,.504),.016,0x656561,7,.016,M.metal)
  }
}
function rootedTree(ctx,g,h){
  const {site,b}=ctx
  b.cub(g,0,-.008,0,1.94,.102,1.949,0xa99572,M.gravel)
  for(let j=0;j<4;j++){
    const f=g.sub(0,0,j*Math.PI/2)
    b.cub(f,-.057,.015,1.003,2.006,.174,.116,0xaaa598,M.granite)
    b.cub(f,-.057,.102,1.003,2.006,.021,.123,0xdad4c2,M.granite)
  }
  site.platform(...g(),2.105,2.106,g.a,.052)
  bareTree(ctx,g,h,false,false,{y:.028})
}
function lowSeat(ctx,g){
  const {site,seats}=ctx,y=site.floor(...g())
  place(ctx,'raceme-seat',g,y,(b,f)=>slatted(b,f,false),122)
  site.peach.solids.push(site.block(...g(),1.927,.562,g.a,'prop',y+.467))
  const seat={x:g.x,z:g.z,a:g.a,y:y-.01}
  seats.push(seat)
  site.peach.benches.push(seat)
}
function smallLamp(ctx,g){
  const {b,site}=ctx,y=site.floor(...g())
  b.cub(g,0,y+.273,0,.162,.565,.163,0x343c43,M.metal)
  b.cub(g,0,y+.522,0,.197,.057,.19,0x505353,M.panel)
  b.cub(g,0,y+.411,0,.179,.148,.177,0xffede0,M.light)
  for(let j=0;j<3;j++)b.cub(g,0,y+.37+.039*j,0,.184,.017,.185,0x36383a,M.metal)
  site.peach.solids.push(site.pole(...g(),.121,'light',y+.56))
  site.lights.push({x:g.x,z:g.z,y:y+.419,r:2.822})
}

export function peachGarden(ctx){
  const {site,b}=ctx,{f}=site.peach,r=rng(125064)
  plaque(ctx,f.sub(.453,-4.774,-.051))
  rootedTree(ctx,f.sub(1.273,-1.981),.748)
  rootedTree(ctx,f.sub(4.023,-2.871),.684)
  for(const [u,v,a] of [[-6.471,-12.423,1.545],[-5.671,-19.241,1.229],[8.061,-36.289,-2.548]])
    lowSeat(ctx,f.sub(u,v,a))
  for(const [u,v] of [[6.967,-4.635],[-1.761,-13.267],[.791,-22.17],[.115,-33.19]])
    smallLamp(ctx,f.sub(u,v))
  firePlug(ctx,f.sub(-11.121,-4.123,.362))
  for(const [u,v] of [[-10.769,-3.194],[-21.88,-4.463]]){
    const g=f.sub(u,v)
    b.post(...g(),-.159,-.081,.519,0xb5ae9f,22,.487,M.rock)
    b.post(...g(),-.084,-.064,.35,0x797568,24,.349,M.metal)
    b.post(...g(),-.062,-.052,.321,0x686761,24,.315,M.hatch)
  }
  for(let j=0;j<9;j++)for(let i=0;i<7;i++){
    const g=f.sub(-31.564+i*5.988+r(-1.55,1.93),-6.831-j*5.641+r(-1.2,1.7),r(0,TAU))
    if(!site.clear(...g(),1.683))continue
    if((j+i)%5===2)shadeTree(ctx,g,r(.486,.759),'cherry')
    else bareTree(ctx,g,r(.678,1.072),true)
  }
  for(let [t,v] of [[665,16.684],[672.54,11.383],[687.29,9.587],[695.716,9.797],[702.632,10.212]]){
    const g=site.westRide.west(t,v)
    if(site.clear(...g(),1.043))shadeTree(ctx,g,r(.756,.865),'camphor')
  }
}
