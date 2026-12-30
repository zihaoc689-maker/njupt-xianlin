import {Vector3} from 'three'
import {M} from './mesh.js'
import {point,alloy} from './route-facade.js'
import {china,partition,skirting,pool,west,glassBank} from './teaching-kit.js'
import {rails} from './teaching-wing.js'
import {noBikes} from './teaching-objects.js'

const black=0x3f4343

// At 76.8 s the chairs have very different profiles. The black patch
// belongs to the low sling. Its taller neighbour has a tan headrest.
function campChair(ctx,f,y,tall){
  const {b,site}=ctx,rail=tall?0x9c7e52:0x3e4044
  const top=tall?1.084:.733,seat=tall?.396:.356
  const u=tall?.315:.287,front=tall?.346:.319,back=tall?-.392:-.305
  const cloth=tall?0xe9e3c6:0xeee9d1
  const at=(x,h,d)=>point(f,x,y+h,d)
  const tube=(a,c,r=.012,tone=rail)=>b.rod(a,c,r,tone,7,r,M.metal)
  // Fabric drops between the two front poles, and cups around the
  // sitter at the back. Each row defines depth, height and side rise.
  const rows=[
    [front,seat+.007,.114],[front-.082,seat-.014,.119],
    [.043,seat-.027,.118],[-.101,seat-.01,.124],
    [-.179,seat+.062,.126],[back*.634,seat+.169,.108],
    [back+.05,top-(tall?.159:.094),.063],[back,top,.019]
  ]
  const p=(i,k)=>{
    const [d,h,lift]=rows[i],edge=k/5
    return at(u*edge*(.973+.053*Math.cos(i*.82)),h+lift*edge*edge+.007*Math.cos(k*2.2),
      d+.051*edge*edge-(.027*Math.cos(edge*2.6)+.009*Math.sin(k*2.35))*(i>3?1:0))
  }
  // Continuous normals across the canvas keep a soft crease at the
  // lip and avoid the hard diagonal between the two halves of the seat.
  const delta=(a,b)=>new Vector3().fromArray(a).sub(new Vector3().fromArray(b))
  const normals=rows.map((_,i)=>Array.from({length:11},(_,j)=>{
    const k=j-5,dx=delta(p(i,k+1),p(i,k-1))
    const dy=delta(p(Math.min(rows.length-1,i+1),k),p(Math.max(0,i-1),k))
    return dx.cross(dy).normalize()
  }))
  for(let i=0;i<rows.length-1;i++)for(let k=-5;k<5;k++){
    const pad=i===6&&(tall||Math.abs(k+.5)<3)
    const c=pad?(tall?0xb6995b:0x383731):cloth
    const a=p(i,k),v=p(i,k+1),d=p(i+1,k),e=p(i+1,k+1)
    const j=k+5,n=[normals[i][j],normals[i][j+1],normals[i+1][j+1],normals[i+1][j]]
    const u=j*.062,v0=i*.119
    b.quad(a,v,e,d,c,M.canvas,[u,v0,u+.062,v0,u+.062,v0+.119,u,v0+.119],1,n)
    b.quad(d,e,v,a,c,M.canvas,undefined,1,n.reverse().map(a=>a.clone().negate()))
    if(i===0||i===6||i===3)tube(a,v,.0036,tall?0x957d59:0x89836b)
  }
  for(const s of [-1,1]){
    const foot=at(u*s*.818,.016,-.241),toe=at(u*s*.794,.016,.245)
    const hip=at(u*s*.822,seat-.039,-.066)
    tube(foot,p(0,s*5))
    tube(toe,hip)
    tube(hip,p(7,s*5),.014)
    tube(toe,at(-u*s*.842,seat-.04,-.051))
    tube(foot,at(-u*s*.804,seat-.051,.134))
    for(let j=0;j<7;j++)tube(p(j,s*5),p(j+1,s*5),.006,0xb1a783)
    for(const leg of [toe,foot])b.ball(...leg,.028,.021,.026,0x343238,6,4,M.panel)
    b.ball(...hip,.037,.032,.035,0x393333,7,4,M.metal)
  }
  if(tall){
    for(const h of [.98,1.013])b.cub(f,-.138,y+h,back+.041,.093,.012,.045,0x57452c,M.panel)
    // A canvas pocket hangs from the outside edge, gathered at the base.
    const edge=(i,j)=>at(-u-(.009+.046*Math.sin(i*Math.PI/6))*j,.443-.177*j+.034*j*Math.cos(i*1.047),-.093+.041*i)
    for(let i=0;i<6;i++){
      const a=edge(i,0),v=edge(i+1,0),d=edge(i,1),e=edge(i+1,1)
      b.tri(a,e,v,0xcec7ac,M.canvas)
      b.tri(a,d,e,0xd8cfae,M.canvas)
      tube(a,v,.008,0x88795e)
      tube(d,e,.004,0xa3997e)
    }
  }
  site.block(...f(0,-.026),u*2+.028,.627,f.a,'prop',y+top)
  const [x,z]=f(0,tall?.086:.114),seatDrop=.429-seat
  ctx.seats.push({x,z,a:f.a,y:y-seatDrop,inside:true,club:true,seatDrop})
}

// 77.0–77.4 s. The camera turns back from the chairs. The bottom
// flight climbs to the right of the terrace door. The second flight
// crosses the open landing, with a recessed white door behind it.
function eastFlight(ctx,g,y){
  const {b,site}=ctx
  const f=g.sub(-.438,.964,west),span=1.502,n=9,rise=.184,step=.192
  const run=step*n,top=rise*n
  // Back wall and short reveal beside the terrace opening.
  const cheek=g.sub(-1.444,.149)
  partition(ctx,cheek.sub(0,-.079),2.01,.177,y)
  skirting(b,cheek,2.001,y)
  b.cub(cheek,.982,y+1.363,.148,.194,2.751,.312,china,M.hallWall)
  const switchWall=cheek.sub(1.079,.152,west)
  b.cub(switchWall,0,y+1.266,.018,.094,.084,.014,0xd7d6d2,M.panel)
  b.cub(switchWall,0,y+1.266,.029,.061,.067,.011,china,M.metal)
  for(let j=0;j<n;j++){
    const v=-(j+.5)*step,h=(j+1)*rise
    b.cub(f,0,y+h/2,v,span,h,step+.001,0x93938b,M.granite)
    b.cub(f,0,y+h-.017,v+step/2,span,.035,.024,0xc2c3bc,M.granite)
    b.cub(f,0,y+h+.001,v+.056,span,.006,.023,0x4d5150,M.metal)
    b.cub(f,-.664,y+h-.091,v,.194,.184,step+.008,0x4f5052,M.granite)
    b.cub(f,-1.581,y+2*top-h+.091,v,span,.216,step+.022,0x82847f,M.granite)
    if(!(j%2)){
      b.post(...f(-.707,v),y+h,y+h+.951,.022,black,7)
      b.post(...f(-.86,v),y+2*top-h+.138,y+2*top-h+1.128,.022,black,7)
    }
  }
  for(const t of [.25,.449,.64,.839,1.045]){
    const r=t>1?.041:.017
    b.rod(point(f,-.707,y+t+.036,0),point(f,-.707,y+t+top+.036,-run),r,black,7)
    b.rod(point(f,-.86,y+t+2*top+.036,0),point(f,-.86,y+t+top+.036,-run),r,black,7)
  }
  const a=point(f,-2.355,y+2*top-.219,0),c=point(f,-2.355,y+top-.236,-run)
  const d=point(f,-.815,y+top-.236,-run),e=point(f,-.815,y+2*top-.219,0)
  b.quad(a,c,d,e,0xafaead,M.hallWall)
  b.quad(a,e,d,c,0xafaead,M.hallWall)
  for(const [x,m,v] of [[-2.355,a,c],[-.815,e,d]]){
    const p=point(f,x,y+2*top-.03,0),q=point(f,x,y+top-.034,-run)
    b.quad(m,p,q,v,0xa3a6a2,M.hallWall)
    b.quad(v,q,p,m,0xa3a6a2,M.hallWall)
  }
  b.cub(f,-.789,y+top-.104,-run-.142,3.116,.212,.317,0x898985,M.granite)
  b.cub(f,-1.576,y+3.197,.624,1.557,.312,1.264,china,M.hallWall)
  site.block(...f(0,-.971),1.595,1.957,f.a,'wall',3.717)
  // Headroom falls off along the return. Leave the tiled floor in
  // front of the sign clear, but keep the player away from its low edge.
  site.block(...f(-1.593,-1.636),1.695,.747,f.a,'wall',3.75)
  b.cub(g,-2.324,y+1.625,2.396,.103,3.255,4.703,china,M.hallWall)
  const store=g.sub(-1.511,5.561)
  partition(ctx,store,1.856,1.639,y)
  noBikes(b,store.sub(.423,-.821,Math.PI),y+.216)
  const door=store.sub(.929,-.185,west)
  b.cub(door,0,y+1.143,.011,1.026,2.286,.061,0xbfbfb5,M.metal)
  b.cub(door,0,y+1.103,.051,.925,2.206,.055,china,M.schoolDoor)
  b.cub(door,.361,y+1.077,.102,.056,.204,.043,alloy,M.metal)
  b.cub(door,.313,y+1.11,.147,.143,.026,.031,0xa3a29b,M.metal)
  skirting(b,store.sub(.93,.505,west),.359,y)
  const pipe=store.sub(1.033,.542)
  b.post(...pipe(),y,3.882,.056,0xd4d1bd,9,.053,M.metal)
  for(const v of [.141,.894,2.251])b.post(...pipe(),y+v,y+v+.035,.065,0x938e82,9,.064,M.metal)
  // Ceiling trim and the off-white round fitting over the seats.
  b.cub(g,.511,3.766,3.274,3.583,.126,.231,0xe2e1dc,M.hallWall)
  b.post(...g(1.003,2.883),3.779,3.858,.169,0xa3a5a5,13,.173,M.metal)
  b.post(...g(1.003,2.883),3.756,3.782,.141,0xe5e1cd,13,.145,M.panel)
  pool(ctx,g.sub(-.413,3.986),3.318,4.418,.531)
}

// Barred window over the light well. The inside frame is offset toward
// the chairs. The outer opening stays aligned with the south facade.
function lightWell(ctx,g,y){
  const {b,clear,site}=ctx
  const end=g.sub(0,6.302,Math.PI),near=end.sub(-1.357,0)
  const height=3.827-y,width=1.813,depth=7.418
  const rear=end.sub(-.911,-depth,Math.PI)
  partition(ctx,end.sub(1.006,-.082),2.922,.177,y)
  skirting(b,end.sub(.065,0),.764,y)
  const steel=0x3a4653
  clear.face(near,0,y+height/2,0,width,height,0x839cab,M.clear)
  site.block(...near(),width,.105,near.a,'wall',3.837)
  for(const v of [-width/2,0,width/2])
    b.cub(near,v,y+height/2,0,.063,height,.096,steel,M.metal)
  for(const v of [.053,1.181,2.876,height-.04])
    b.cub(near,0,y+v,0,width,.087,.101,steel,M.metal)
  rails(b,near.sub(0,.154),y,width-.061,2)
  b.cub(near,0,y+1.104,.153,width,.104,.118,steel,M.metal)
  b.cub(end,-1.013,y-.051,-depth/2,2.604,.109,depth,0x747367,M.granite)
  b.cub(end,-1.013,4.098,-depth/2,2.604,.576,depth,0x94928c,M.hallCeiling)
  for(const x of [-2.309,.239])b.cub(end,x+.071,2.178,-depth/2,.117,4.34,depth,0x484b4a,M.hallWall)
  b.cub(end,-1.977,2.163,-depth/2-.017,.067,4.189,depth-.068,0x353c3b,M.hallWall)
  glassBank(ctx,rear,2.266,y,3.984,0xb5c0c1,0,false)
  b.cub(rear,0,2.138,.074,.055,3.47,.076,steel,M.metal)
}

export function eastLanding(ctx,g,y){
  const {b}=ctx
  lightWell(ctx,g,y)
  eastFlight(ctx,g,y)
  campChair(ctx,g.sub(1.759,1.147,-west),y,true)
  campChair(ctx,g.sub(1.824,2.018,-west+.101),y,false)
  const side=g.sub(2.251,0,-west)
  b.cub(side,.446,y+1.453,-.004,.082,.087,.076,0x94372b,M.panel)
  b.cub(side,-.068,y+2.214,0,.363,.217,.248,0xbaa47b,M.metal)
  b.rod(point(side,2.524,y+2.422,.015),point(side,2.524,y+2.422,.094),.168,0x57616b,20)
  b.label(side,2.524,y+2.422,.103,.142,.236,'1',0xe8e6d6,{size:24})
  pool(ctx,g.sub(1.577,1.254),1.437,2.187,.321)
}
