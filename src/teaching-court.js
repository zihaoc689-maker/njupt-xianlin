import {rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {bareTree} from './route-grove.js'
import {windmillPalm} from './fan-palm.js'
import {topiary} from './topiary.js'
import {point,alloy} from './route-facade.js'
import {rails} from './teaching-wing.js'
import {base,china,canopy,pillar,finish,skirting,luminaire,tubeLight,vents,pool,grate} from './teaching-kit.js'

function bamboo(b){
  const rand=rng(3924)
  for(let j=0;j<8;j++){
    const a=j*2.401,h=rand(3.7,6.45)
    const stem=t=>[Math.sin(a)*(.167+t*.887),h*t,Math.cos(a)*(.209+t*.765)]
    b.rod(stem(0),stem(1),.045,0x777948,6,.021,M.bark)
    for(let k=1;k<10;k++){
      const q=k*.098
      b.rod(stem(q),stem(q+.006),.052-.024*q,0xb0a971,6,.05-.026*q)
      if(k<5)continue
      const p=stem(q),angle=a+rand(-1.108,1.108),dx=Math.sin(angle),dz=Math.cos(angle)
      const at=t=>[p[0]+dx*t,p[1]+.302*t,p[2]+dz*t]
      b.rod(p,at(.758),.014,0x738548,4,.007)
      for(let i=0;i<9;i++){
        const c=at(rand(.119,.771)),theta=angle+rand(-1.42,1.42)
        const len=rand(.272,.596),u=len*Math.sin(theta),v=len*Math.cos(theta)
        const mid=s=>[c[0]+u*.495-v*s,c[1]+.118,c[2]+v*.495+u*s]
        const end=[c[0]+u,c[1]+rand(-.267,.014),c[2]+v]
        const col=i%2?0x56763b:0x779553
        b.quad(c,mid(.087),end,mid(-.087),col)
        b.quad(c,mid(-.087),end,mid(.087),col)
      }
    }
  }
}
function clump(ctx,g,y,scale=1){
  place(ctx,'school:bamboo',g,y,bamboo,59,scale,scale,scale)
}
function palm(ctx,g,y,size){
  place(ctx,'school:palm',g,y,b=>windmillPalm(b,1),71,size,size,size)
}
function stones(b){
  const rnd=rng(352)
  for(let j=0;j<5;j++){
    const size=rnd(.392,.72),a=j*2.11
    b.ball(Math.sin(a)*1.132,.27,Math.cos(a)*.694,size,.31+j*.146,size*.97,j%2?0x968c7c:0x837b69,8,5,M.rock,
      (x,y,z,i)=>{const k=1+.187*Math.sin(i*3+2*y);return [x*k,y,z*k]})
  }
}

// The red tie is knotted around the tiled piers. Use both faces of the
// same ribbon so the colour is visible from either side of the court.
function ribbon(b,g,y,width,n){
  for(let i=0;i<n;i++){
    const step=width/n
    const p=k=>point(g,(i+k)*step,y+1.282-.133*Math.sin(Math.PI*k),0)
    for(let j=0;j<3;j++){
      const a=p(j/3),z=p((j+1)/3)
      const c=[z[0],z[1]+.083,z[2]],d=[a[0],a[1]+.083,a[2]]
      b.quad(a,z,c,d,0xc12927,M.panel)
      b.quad(d,c,z,a,0xb92b26,M.panel)
    }
    if(i===0)continue
    b.post(...g(i*step,0),y,y+1.412,.021,alloy,7,.023,M.metal)
  }
}

function fourthGarden(ctx,g,y,rear){
  const {b}=ctx
  const groups=rear?[[ -13.327,-6.61],[-10.926,-3.04],[ -8.297,-6.97],[-6.545,4.409],[2.32,4.884],[7.216,-2.998],[9.013,2.232]]:
    [[-6.671,-5.266],[-2.681,-2.941],[1.727,-5.333],[5.981,-3.145],[9.211,-3.851]]
  for(const [j,[u,v]] of groups.entries()){
    const f=g.sub(u,v,j*1.87),scale=.862+.133*Math.cos(j*2.871)
    const root=point(f,0,y-.084,0),knee=point(f,.092,y+.762,.026)
    b.rod(root,knee,.116,rear?0xe7e6dd:0x675039,8,.096,rear?M.limewash:M.bark)
    for(const s of [-1,1]){
      const mid=point(f,s*.326,y+1.242,.048),top=point(f,s*.651,y+2.987,s*.276)
      b.rod(knee,mid,.081,rear?0xe7e6dc:0x785634,7,.069,rear?M.limewash:M.bark)
      b.rod(mid,top,.071,0x4a392a,7,.043,M.bark)
      b.rod(point(f,s*.461,y+1.968,.142),point(f,s*1.372,y+2.83,.732),.039,0x4e392d,6,.017,M.bark)
    }
    if(!rear){
      for(let k=0;k<4;k++){
        const a=k*1.551+.077*j
        b.rod(point(f,.069,y+.203,-.026),point(f,Math.sin(a)*.457,y+.009,Math.cos(a)*.46),.068,0x463824,6,.019,M.bark)
      }
    }
    topiary(ctx,f,y+1.93,5.719*scale,5.067*scale,4.663*scale,'laurel',true)
    if(!rear&&j%2===0)topiary(ctx,f.sub(.66,-.716),y,2.271,1.893,.862,'laurel',true)
  }
  if(!rear)return
  pool(ctx,g.sub(-11.49,-6.435),13.48,4.244,.227)
  for(const [x,z,size] of [[-15.352,-7.223,1.138],[-13.984,-6.817,.882],[ -7.181,7.156,.717],[-4.424,7.267,.62]]){
    const p=g.sub(x,z,x*.569)
    place(ctx,'school:rocks',p,y,stones,69,1.291*size,.733*size,size)
    if(z>0||x< -15)topiary(ctx,p.sub(.193,.339),y+.543,1.422,1.399,1.151,'privet',true)
    pool(ctx,p,3.788,2.081,z<0?.463:.224)
  }
}

// The gardens are outside the roof footprint. The blue doors on the far
// side, trees and the opposite balustrades remain in view from both aisles.
// The sheltered tables behind the clock wall look into a narrow raised
// bed. Keep all three pillars on the garden side of the walking line.
function discussionGarden(ctx,h){
  const {b}=ctx,y=h.level,f=h.f.sub(-47.726,0)
  for(const z of [-5.586,.562,6.741]){
    const p=f.sub(0,z)
    pillar(ctx,p,y,4.544,.61,.648)
    if(z>0){
      b.cub(p,0,y+1.973,-.343,.266,.239,.043,0xd5ad59,M.metal)
      b.face(p,0,y+1.967,-.375,.212,.089,0xb59352,M.panel)
    }
  }
  b.cub(f,0,3.929,0,.66,.703,19.022,china,M.smallTile)
  b.cub(f,.046,3.683,0,.744,.132,19.022,0xb3b3ac,M.smallTile)
  b.cub(f,-.067,y+.01,0,.535,.021,18.988,base,M.hallFloor)
  const bed=f.sub(-2.223,.812,Math.PI/2)
  b.cub(bed,0,y+.134,0,12.879,.517,2.836,0xa5a69a,M.granite)
  b.cub(bed,0,y+.389,0,13.021,.112,2.943,0xd4d3c6,M.granite)
  b.cub(bed,0,y+.452,0,12.71,.032,2.601,0x55533c,M.gravel)
  for(let j=0;j<9;j++){
    const p=bed.sub((j-4)*1.384,.53+.236*Math.sin(j*6.864),j*2.291)
    topiary(ctx,p,y+.469,1.615,1.446,.837+.392*Math.cos(4.521*j),'privet',true)
    if(j%2===0)clump(ctx,p.sub(-.162,.238),y+.491,.869+j*.032)
  }
  for(const [j,hgt] of [[-4.396,1.514],[-.683,1.607],[2.618,1.777],[4.926,1.381]]){
    const p=bed.sub(j,-.542,j)
    b.post(...p(),y+.446,y+2.582,.106,0x5e5441,8,.059,M.bark)
    for(let s of [-1,1])b.rod(point(p,0,y+1.231,0),point(p,s*.469,y+2.937,.524),.057,0x655943,7,.027,M.bark)
    topiary(ctx,p,y+1.891,3.843,3.363,hgt*1.682,'laurel',true)
  }
}
export function garden(ctx,h,start,end,half,rear=false){
  const {b,site}=ctx,y=h.level-.114,w=end-start,d=half*2
  const g=h.f.sub((start+end)/2,0)
  b.cub(g,0,y/2-.079,0,w,y+.158,d,0x617548,M.grass)
  pool(ctx,g,w-.06,d-.089,h.id===4?.092:.061)
  site.reserve(...g(),w,d)
  site.block(...g(),w-.198,d-.193,g.a,'bed',y+.326)
  for(let s of [-1,1]){
    const outer=g.sub(0,s*(half-.147))
    grate(b,outer,y+.107,w,.295,0x71746e,.139)
    b.cub(outer,0,y+.057,-.138*s,w,.127,.049,0x939287,M.granite)
    const hedge=h.id===1?s>0:h.id!==4||!rear&&s===1
    if(hedge){
      const tall=h.id===3||h.id===2&&rear
      const thickness=tall?1.396:1.164
      const width=h.id===1?.566:tall?.895:.784
      // The stainless water recess occupies the first bay on the court side.
      // Trim along the drain so neither foliage nor tape passes through a sink.
      const tools=!rear&&s<0&&(h.id===4||h.id===2)
      const bay=rear&&s<0&&(h.id===3||h.id===2)
      const recess=tools||!rear&&h.id!==1&&s===(h.id===3?-1:1)
      const notch=bay?6.559:rear&&s>0&&h.id===2?6.523:0
      const cut=recess?Math.max(0,(tools?8.214:6.69)-w*(1-width)/2):notch
      topiary(ctx,g.sub(h.id===1?4.191:(notch?-cut:cut)*.5,s*(half-.316-thickness/2)),y,w*width-cut,thickness,h.id===1?1.172:tall?.883:s<0?.576:.709)
    }
    // Light spilling just over the drain makes the first ranks of
    // leaves legible against the much darker garden behind.
    pool(ctx,g.sub(0,s*(half-1.021)),w-.6,1.314,h.id===1&&s>0?.437:rear&&s<0&&h.id===2?.049:.194)
    for(let j=0;j<3;j++){
      const q=g.sub((j-1)*w*.311,s*(half-2.863)+Math.cos(j*2.77),s*j)
      if(h.id===4&&s<0&&rear)continue
      if(h.id===2&&rear||h.id===3&&s>0&&rear||j===1&&!rear&&h.id===2){
        topiary(ctx,q,y,3.921,3.375,2.032+.407*(j%2),'laurel',true)
        for(const k of [-1,1])topiary(ctx,q.sub(k*1.45,.86),y,1.712,1.473,1.293,'privet',true)
      }
    }
  }
  if(h.id===1||h.id===2&&rear||h.id===3&&rear||h.id===4&&!rear){
    const s=h.id===1||h.id===2&&rear?-1:1
    const length=h.id===1?12.18:w*.601
    for(let j=0;j<8;j++){
      const offset=j/7-.5
      clump(ctx,g.sub(offset*length,s*(half-1.413)+Math.cos(2*j)*.493,j*1.24),y,.819+j%3*.113)
    }
  }
  if(h.id===2&&rear){
    for(const x of [-13.27,-9.047,5.994,9.42])topiary(ctx,g.sub(x,-6.931),y,2.913,2.794,2.972,'laurel',true)
  }
  if(h.id===1){
    // Two dense stands right at the entrance to the bamboo side, and
    // the short run of laid stones towards the hedge on the return.
    for(const [u,v,size] of [[11.647,-8.606,1.09],[11.238,-8.823,.831],[10.494,-8.753,1.01],[10.28,-8.087,.876],[9.86,-8.778,.981],[8.849,-8.946,1.029]]){
      clump(ctx,g.sub(u,v,u*4.74),y,size)
    }
    bareTree(ctx,g.sub(10.066,6.821,.917),.855,false,true,{y,enclosed:true})
    bareTree(ctx,g.sub(11.326,7.905,1.312),.719,false,true,{y,enclosed:true})
    for(let j=0;j<7;j++)b.cub(g,12.117,y+.011,(j-3)*2.351,1.467,.049,.743,0xada993,M.granite)
    for(const x of [-9.796,-8.075,-6.285])topiary(ctx,g.sub(x,-6.723),y,1.977,1.6,1.436,'privet',true)
  }
  if(!rear&&(h.id===3||h.id===4)){
    const east=w/2-.313,n=Math.ceil(w/5.69)
    const west=w/2-(h.id===4?1:2)*w/n
    const r=half+.128
    for(const s of h.id===3?[-1,1]:[1]){
      ribbon(b,g.sub(west,s*r),y,east-west,h.id===3?2:1)
      for(const k of [west,east]){
        const knot=g.sub(k,s*r)
        b.cub(knot,0,y+1.317,0,.611,.078,.596,0xa72c29,M.panel)
        b.cub(knot,.125,y+1.279,s*.316,.139,.079,.104,0xad2828,M.panel,.704)
        b.rod(point(knot,.102,y+1.283,s*.337),point(knot,.235,y+1.143,s*.351),.019,0x9f2323,5)
      }
    }
    if(h.id===3){
      ribbon(b,g.sub(east,-r,-Math.PI/2),y,r*2,4)
      topiary(ctx,g.sub(east-1.181,0,Math.PI/2),y,2*half-3.35,1.63,1.013)
    }
  }
  if(h.id===2&&!rear)discussionGarden(ctx,h)
  if(h.id===4)fourthGarden(ctx,g,y,rear)
  for(let j=0;j<4;j++){
    const q=g.sub(w*(j/4-.37),Math.sin(j*4.92+h.id)*3.959,j*.993)
    if((j===1||j===2)&&!rear&&h.id>1)palm(ctx,q,y,j===1?1.05:.82)
    else bareTree(ctx,q,j%2?.87:.721,false,false,{y,plane:true,enclosed:true})
    if(j!==1)topiary(ctx,q.sub(1.523,.742),y,2.663,2.47,1.689,'privet',true)
  }
}

// The low panda box, cloth and small cup in 2ef2ebef at 38.8 s sit
// against one specific pillar, opposite the last glazed double doors.
function pipeAndBox(ctx,post,y){
  const {b,site}=ctx,g=post.sub(.305,0,Math.PI/2)
  const pipe=g.sub(.168,.084),box=g.sub(-.176,.254)
  b.post(...pipe(),y+.003,3.819,.068,0xdeddd4,10,.068,M.panel)
  b.cub(box,0,y+.224,0,.514,.435,.416,0x88867e,M.metal)
  b.cub(box,0,y+.44,0,.536,.035,.432,0x95928b,M.metal)
  site.block(...box(),.526,.44,box.a,'prop',y+.463)
  b.near(31,()=>{
    for(const h of [.33,1.181,2.579]){
      b.post(...pipe(),y+h,y+h+.031,.078,alloy,10,.078,M.metal)
      b.cub(pipe,0,y+h+.014,-.078,.108,.045,.059,alloy,M.metal)
    }
    // Hanging over a short bracket, with an uneven double hem.
    b.cub(pipe,0,y+1.032,.084,.251,.064,.198,alloy,M.metal)
    for(let j=0;j<6;j++){
      const u=(j-2.5)*.039,fall=.216+.043*Math.sin(j*1.58)
      const v=.179+.019*Math.cos(j*2.391),color=j%2?0x67483a:0x795647
      b.cub(pipe,u,y+1.079,.106,.046,.037,.177,color,M.canvas)
      b.cub(pipe,u,y+1.064-fall/2,v,.046,fall,.042,color,M.canvas)
      b.cub(pipe,u,y+1.092-fall,v+.019,.045,.017,.009,0x986d57,M.canvas)
    }
    const dark=0x262627
    const dot=(u,z,r,d,c)=>b.rod(point(box,u,y+z,d),point(box,u,y+z,d+.008),r,c,15,r,M.panel)
    for(const s of [-1,1])dot(-.19,.223+s*.151,.056,.211,dark)
    dot(-.058,.223,.194,.218,dark)
    dot(-.058,.223,.177,.227,china)
    for(const s of [-1,1]){
      b.rod(point(box,-.084,y+.223+s*.072,.239),point(box,-.048,y+.223+s*.095,.239),.031,dark,7,.023,M.panel)
      dot(-.061,.223+s*.072,.009,.267,china)
    }
    dot(-.012,.224,.022,.235,dark)
    for(const s of [-1,1])b.rod(point(box,.005,y+.224,.239),point(box,.026,y+.224+.025*s,.24),.007,dark,6)
    b.post(...box(-.113,-.05),y+.458,y+.501,.104,0x253680,12,.122,M.panel)
    b.post(...box(-.113,-.05),y+.501,y+.507,.1,0x1d2149,12,.096)
    const cup=post(-.387,-.24)
    b.post(...cup,y+.015,y+.106,.035,0x894d36,9,.046,M.canvas)
    b.post(...cup,y+.106,y+.112,.047,0xe6d9b3,9,.047)
    b.post(...cup,y+.112,y+.114,.041,0x3f3429,9,.043)
  })
}

// Recessed hatches on the approach to the flag hall and the west stair.
function accessHatch(b,p,y){
  b.cub(p,0,y+1.168,.021,.356,.381,.059,0xaaa99c,M.metal)
  b.face(p,0,y+1.164,.054,.273,.302,0x828378,M.panel)
  b.face(p,0,y+1.164,.058,.251,.277,0xc4c3b9,M.panel)
  b.near(24,()=>{
    b.cub(p,.107,y+1.166,.064,.012,.039,.014,0x62635f,M.metal)
    for(let t of [-.087,.087])b.cub(p,-.13,y+1.166+t,.062,.009,.051,.009,alloy,M.metal)
  })
}

export function gallery(ctx,h,start,end,outer,inner,s,rear=false){
  const {b}=ctx,y=h.level,L=end-start,width=outer-inner,n=Math.ceil(L/5.69)
  const front=(start+end)/2,a=s<0?0:Math.PI
  const lane=h.f.sub(front,(outer+inner)*s/2,a)
  const wall=h.f.sub(front,s*(outer-.161),a),lo=3.779-(h.id===1?.215:0)
  const label=h.name+(rear?' · 西院':' · 东院')+(s<0?'北廊':'南廊')
  // At night the west garden of 2 has its north lights switched off.
  // The opposite side remains lit all the way to the wash station.
  const dark=rear&&s<0&&h.id===2
  const awardWall=rear&&s>0&&h.id===3
  const power=dark?.092:h.id===1?.735:rear&&h.id===3?s<0?.387:.448:rear&&s>0?.734:.621
  const threshold=!rear&&s>0&&(h.id===2||h.id===4)
  finish(ctx,h,lane,L,width,label,rear?'rear'+h.id:'lobby'+h.id,threshold?.244:power)
  if(threshold)pool(ctx,lane.sub(2.731,0),L-5.462,width,power)
  canopy(ctx,lane,L,width,lo,4.476)
  const curb=h.f.sub(front,inner*s,a)
  b.cub(curb,0,y+.001,-.134,L,.011,.265,base,M.hallFloor)
  b.cub(curb,0,4.172,.093,L,.807,.357,china,M.smallTile)
  b.cub(curb,0,lo+.257,-.137,L,.846,.489,china,M.smallTile)
  for(let i=0;i<n;i++){
    const x=L*((i+.5)/n-.5)
    if(dark||awardWall&&i===4||threshold&&i===0||rear&&h.id===3&&s<0&&i===0){
      const q=lane.sub(x,0)
      b.post(...q(),lo-.046,lo,.176,0xaaaaa7,12,.18,M.metal)
      b.post(...q(),lo-.059,lo-.045,.151,0xc8c8c1,12,.153,M.panel)
    }else if(h.id===1)tubeLight(ctx,lane.sub(x,0),lo,.868)
    else if(h.id!==3||rear||i!==0)luminaire(ctx,lane.sub(x,0),lo,.838)
    if(h.id!==1&&i%3===1)b.near(37,()=>vents(b,lane.sub(x+.856,.917),lo))
  }
  for(let i=0;i<=n;i++){
    // At the award wall the pier is opposite the closed leaves, with
    // the wastebasket between it and the half-open door (52.6 s).
    const offset=awardWall?(i===5?1.221:i===4||i===6?.633:0):0
    const z=L*(i/n-.5)+(i===0?.313:i===n?-.313:0)-offset
    const q=curb.sub(z,-.128)
    const basin=!rear&&h.id!==1&&q.x<=-77&&(s<0||h.id!==3)
    const westBasin=rear&&q.x>-144&&(h.id===3&&s<0||h.id!==3&&s>0)
    const service=!rear&&s<0&&(h.id===4||h.id===2)&&q.x< -71.929
    const rinse=rear&&h.id===2&&s<0&&q.x>-148.66
    if(!basin&&!westBasin&&!service&&!rinse)pillar(ctx,q,y,4.534,.596,.58)
    if(rear&&s<0&&h.id===4&&i===3)pipeAndBox(ctx,q,y)
    if(rear&&s<0&&h.id!==4&&i===0)accessHatch(b,q.sub(.299,-.065,Math.PI/2),y)
    if(rear&&s<0&&(h.id===4&&i<2||h.id===2&&i===0)){
      const p=q.sub(.352,h.id===4?-.149:.167)
      b.post(...p(),y+.013,3.814,.043,0xe9e9d9,9,.043,M.panel)
      for(let v of [.636,1.845,2.772])b.post(...p(),y+v,y+v+.039,.052,alloy,9,.052,M.metal)
    }
    if(h.id===1&&s>0&&i===0){
      accessHatch(b,q.sub(0,-.291,Math.PI),y)
      b.cub(q,0,y+2.589,-.302,.248,.094,.029,0x415581,M.panel)
    }
    b.cub(q,0,12.651,0,.493,16.377,.526,china,M.smallTile)
    if(!service)b.cub(q,0,y+.005,-.229,.919,.011,.414,base,M.hallFloor)
  }
  for(let j=0;j<4;j++){
    const u=4.49+4.144*j
    b.cub(lane,0,u-.168,0,L,.362,width,0xdbdcd8,M.smallTile)
    b.cub(curb,0,u-.271,.144,L,.553,.398,0xe1e2dc,M.smallTile)
    b.cub(curb,0,u+.483,.169,L,1.012,.163,0xd2d6d4,M.smallTile)
    b.cub(curb,0,u+1.019,.161,L,.078,.234,alloy,M.metal)
  }
  return wall
}
