import {groveAxis as F,groveLine as at,vergeAt} from './grove-plan.js'
import {TAU,rng,lerp} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {card} from './leaves.js'
import {firePlug} from './ju-verge.js'
import {bareTree,shadeTree} from './route-grove.js'
import {topiary} from './topiary.js'
import {leaves,windblown} from './roadside.js'

// The walk has its own low, square-section lights. The first short arm
// folds away from the pavement before the long LED strip comes back over it.
export function pathLight(b,f){
  const iron=0x545963,zinc=0x747b85
  b.cub(f,0,.014,0,.338,.139,.324,0x928d80,M.concrete)
  b.cub(f,0,.096,0,.231,.032,.246,iron,M.metal)
  for(const i of [-1,1])for(const j of [-1,1])b.post(.091*i,.093*j,.109,.144,.015,zinc,6,.014,M.metal)
  b.cub(f,0,1.319,0,.093,2.429,.121,iron,M.paint)
  b.cub(f,0,.496,.061,.062,.292,.006,0x414953,M.metal)
  b.cub(f,0,1.346,.062,.012,2.327,.005,zinc,M.metal)
  function box(y,z,Y,Z,w,h,color,m){
    const q=h*.5/Math.hypot(Y-y,Z-z),dy=(Z-z)*q,dz=(y-Y)*q
    const a=(x,t)=>[x*w*.5,y+t*dy,z+t*dz],c=(x,t)=>[x*w*.5,Y+t*dy,Z+t*dz]
    for(const s of [-1,1]){
      b.quad(a(-s,s),c(-s,s),c(s,s),a(s,s),color,m)
      b.quad(a(s,s),c(s,s),c(s,-s),a(s,-s),color,m)
    }
    b.quad(c(-1,-1),c(1,-1),c(1,1),c(-1,1),color,m)
    b.quad(a(-1,1),a(1,1),a(1,-1),a(-1,-1),color,m)
  }
  box(2.503,.004,2.818,-.207,.093,.101,iron,M.paint)
  box(2.76,-.216,3.295,.432,.105,.102,iron,M.metal)
  box(2.78,-.12,3.228,.421,.08,.049,0x252f39,M.metal)
  box(2.781,-.092,3.19,.401,.063,.025,0xfff0d6,M.light)
}
function lamps(ctx){
  const {site}=ctx,S=site.grove
  for(const d of [9.87,24.178,37.482,51.176,64.517,78.316,92.224,106.058,118.783,130.557,142.57]){
    const g=at(d,-1.591),y=site.floor(...g())
    place(ctx,'grove:elbow',g,y,pathLight,136)
    const [x,z]=g(0,.329)
    site.lights.push({x,z,y:y+3.013,r:7.349})
    S.lamps.push(site.pole(...g(),.139,'light',y+3.37))
  }
  const g=at(15.405,1.985)
  firePlug(ctx,g)
  S.hydrant=site.blocked(...g(),.051)
  serviceBox(ctx)
}

// Low, weathered cabinet and the short white marker behind the hydrant.
// Both sit on the leaf-covered verge, off the concrete.
function serviceBox({b,site}){
  const g=F.sub(-61.069,14.362,.158),y=site.floor(...g())
  const box=(u,h,v,w,H,d,c)=>b.cub(g,u,y+h,v,w,H,d,c,M.paint)
  const paint=0x998678,hinge=0x655751
  box(0,.053,0,.797,.163,.461,0x8a8379)
  box(0,.57,0,.714,.946,.34,paint)
  box(0,1.05,0,.756,.054,.413,0x757263)
  box(0,.609,.18,.621,.804,.038,hinge)
  for(let j=0;j<2;j++){
    const h=j*.401+.399
    box(0,h,.204,.606,.376,.034,j?0x879181:0x92877c)
    box(.239,h,.231,.047,.079,.032,0x4f453b)
    for(let k=0;k<3;k++)box(-.008,h+.064-.031*k,.225,.391,.014,.017,0x625e55)
    for(let h1 of [h-.123,h+.123])box(-.311,h1,.196,.033,.065,.059,0x75665b)
  }
  const stake=g.sub(.641,1.333,-.097)
  b.cub(stake,0,.233,0,.149,.739,.15,0xdcd8c7,M.concrete)
  b.cub(stake,0,.564,0,.152,.095,.157,0xa24539,M.paint)
  b.face(stake,0,.381,.078,.079,.199,0x64615b)
  b.cub(g,.455,y+.012,.738,.665,.065,.544,0x827d73,M.concrete)
  b.cub(g,.455,y+.047,.738,.476,.017,.412,0x514c45,M.metal)
  site.grove.fixtures.push(site.block(...g(),.761,.428,g.a,'prop',y+1.091),
    site.pole(...stake(),.11,'prop',.622))
}

// The last pairs of leaves on the sunlit twigs have folded blades. Seen
// against the sky these still have an edge when the sprig is side-on.
function leafPair(b,base,angle,r){
  const tint=[0x84924e,0x44602b,0x435c3e,0x839552,0x57703d,0xa7b478]
  for(const side of [-1,1]){
    const phi=angle+side*r(.47,1.19),dx=Math.sin(phi),dz=Math.cos(phi)
    const size=r(.072,.144),width=size*r(.161,.25),rise=size*r(-.586,.719)
    const roll=side*r(-.64,.17),c=tint[Math.floor(r(0,6))]
    const p=(v,u,y)=>[base[0]+size*v*dx-width*u*dz,base[1]+rise*v+width*(roll*u+y),base[2]+size*v*dz+width*u*dx]
    const tip=p(1,0,-.196),mid=p(.518,0,.459)
    for(const k of [-1,1]){
      const l=p(.389,k*.93,.052),m=p(.695,.795*k,-.121)
      b.tri(base,l,mid,c,M.shoot,k===1?.9:1.16)
      b.tri(l,m,mid,c,M.shoot,k===1?.786:1.33)
      b.tri(m,tip,mid,c,M.shoot,k===1?.766:1.116)
    }
  }
}

// Broad glossy leaves stay on the small trees in December. Three different
// branch fans and separately culled fine shoots break up the two long rows.
function laurel(b,id,fine){
  const r=rng(44519+918*id),p=rng(1547+127*id),shoot=rng(26219+id*419),bark=0x654c38
  const fork=[r(-.043,.035),.602,r(-.04,.041)]
  const polar=(a,d,h)=>[Math.sin(a)*d,h,Math.cos(a)*d]
  if(!fine){
    b.rod([0,-.094,0],fork,.074,bark,9,.059,M.bark)
    b.rod(fork,[.037,1.943,.034],.061,0x5b4734,7,.024,M.bark)
    for(let j=0;j<5;j++)b.rod([0,.111,0],polar(j*1.295,.174,-.039),.049,bark,5,.024,M.bark,false)
  }
  const tint=[[0x344635,0x435e46,0x738f65,0xaabb8f],[0x29362d,0x3c5b48,0x68876b,0xb2bf8b],
              [0x2a432d,0x515e39,0x739251,0xb5c584]][id]
  for(let j=0;j<26;j++){
    const v=(j+.5)/26,theta=j*2.39996+r(-.183,.183)
    const h=1.095+v*1.872+r(-.183,.172)
    const d=(.765+r(-.199,.146)+.09*Math.cos(3*theta+id))*Math.sqrt(1-(v-.461)**2*3.16)
    const knee=polar(theta+.183,d*.487,.661+v*1.085)
    const tip=polar(theta,d,h),size=r(.396,.621)
    if(!fine){
      b.rod([fork[0],.547+v*1.026,fork[2]],knee,.027,bark,5,.016,M.bark,false)
      b.rod(knee,tip,.016,bark,4,.005,M.bark,false)
      for(let k=0;k<3;k++)card(b,4,...tip,size*1.75,size*1.776,theta+k*1.119,k*.732-.861,
        tint[1],[tip[0]*.49,h+.625,tip[2]*.49],k*.532)
    }
    const base=[tip[0]*.59,h+.691,tip[2]*.59]
    for(let k=0;k<14;k++){
      const v=Math.asin((k+.5)/7-1),a=theta+k*2.39996+p(-.393,.321)
      const rad=size*p(.577,1.086)*(fine?1.154:1),len=rad*Math.cos(v)
      const x=tip[0]+len*Math.sin(a),z=tip[2]+len*Math.cos(a),y=h+rad*Math.sin(v)
      const q=size*p(1.117,1.526)*(fine?1.23:1),roll=p(-1.424,1.419)
      const hue=(y>2.473?1:0)+(p()>(fine?.54:.729)?2:1)
      if(fine&&k%3===1){
        b.rod(tip,[x,y,z],.008,bark,3,.003,M.bark,false)
        leafPair(b,[x,y,z],a,shoot)
      }
      if(!fine&&k%3===1||fine&&k%4===2)continue
      card(b,fine?14:k%3===2?1:4,x,y,z,q,q*.944,a+roll*.614,-v*.876+.092,
        tint[hue],base,roll,!fine&&k%7===1?.078:0)
    }
  }
}
export function groveTree(ctx,g,w,h,id){
  const {site}=ctx,y=site.floor(...g()),n=id%3
  if(!site.valid(...g(),.61)||site.roadAt(...g(),.756))return
  place(ctx,'grove:broad'+n,g,y,b=>laurel(b,n,false),137,w/2.76,h/3.494,w/2.892)
  place(ctx,'grove:bud'+n,g,y,b=>laurel(b,n,true),32,w/2.76,h/3.494,w/2.892,false)
  site.grove.trees.push(site.pole(...g(),.062*w,'tree',y+h))
}

function litter(ctx){
  const {site}=ctx,r=rng(16813)
  for(let s of [-1,1]){
    for(let j=0;j<253;j++){
      const d=j<113?r(4.7,29):r(13,at.lengthM-4)
      const v=r()<.213?r(.848,.986):r(1.329,3.289)
      const g=at(d,s*v).sub(0,0,r(-.24,.24)),y=site.floor(...g())
      if(y<-.119||y>-.03||site.blocked(...g(),.22)||v>1.14&&site.roadAt(...g(),.107))continue
      const n=j%4,k=r(.929,1.678)
      place(ctx,'windfall-'+n,g,y+.002,b=>leaves(b,n),26,k,1,.828,false)
      if(d<23&&j%3===1)windblown(ctx,g,y+.005,j,k*.66)
    }
  }
}

function sedge(b,id){
  const r=rng(77815+id*137)
  for(let j=0;j<17;j++){
    const a=r(0,TAU),x=r(-.26,.26),z=r(-.098,.098),h=r(.068,.28)
    const c=[0x937d44,0x898036,0x827335,0x958548,0xb1a15e][j%5]
    for(let i=0;i<5;i++){
      const t=a+i*2.399,dx=Math.cos(t),dz=Math.sin(t),w=r(.005,.014)
      const reach=h*r(.293,.974)
      const p=(d,y,u)=>[x+dx*d+dz*w*u,y,z+dz*d-dx*w*u]
      const left=p(reach*.39,h*.48,-.61),right=p(reach*.39,h*.48,.61)
      b.quad(p(0,-.046,-1),p(0,-.046,1),right,left,c)
      b.tri(left,right,p(reach,h*r(.638,1.247),0),c)
    }
  }
}
// Dry culms at the rim of the shallow channel, with a russet seed head.
function reeds(b,id){
  const r=rng(1334+id*35)
  for(let i=0;i<31;i++){
    const a=r(0,TAU),x=r(-.463,.519),z=r(-.203,.234),h=r(.206,.83)
    const t=[x+h*.354*Math.sin(a),h,z+h*.354*Math.cos(a)]
    const c=[0x997539,0x9e8d5f,0xb1995b,0x9f8651,0x67592e][i%5]
    const k=.012,u=k*Math.cos(a),v=k*Math.sin(a)
    const m=[lerp(t[0],x,.41),h*.755,lerp(t[2],z,.41)]
    b.quad([x-u,-.08,z-v],[x+u,-.08,z+v],[m[0]+u,m[1],m[2]+v],[m[0]-u,m[1],m[2]-v],c)
    b.tri([m[0]-u,m[1],m[2]-v],[m[0]+u,m[1],m[2]+v],t,c)
    if(i%11===1)b.rod(t,[t[0]+.043,h+.143,t[2]],.021,0xa99969,4,.008,M.wood,false)
  }
}
function forest(ctx){
  const {site}=ctx,r=rng(135731)
  for(let i=0;i<3;i++)for(let j=0;j<27;j++){
    const x=-62.313-j*5.08+r(-1.628,1.241)
    const v=vergeAt(x)+5.8+i*5.496+r(-1.033,1.229)
    const g=F.sub(x,v,r(0,TAU))
    if(!site.valid(...g(),.881)||site.roadAt(...g(),1.692))continue
    if(i===1&&j%4===0)shadeTree(ctx,g,r(.768,.978))
    else if(i===0&&j%4===0&&x< -115)groveTree(ctx,g,3.74,3.166,j)
    else {
      const young=i===0||r()<.372
      bareTree(ctx,g,young?r(1.197,1.915):r(.81,1.167),young,!young&&j%3===1)
    }
  }
  const rows=site.grove.swale.rows
  for(let i=1;i<rows.length-1;i++){
    const [u,v,y]=rows[i][i%7?4:1]
    const g=F.sub(u,v+.017,r(-.276,.331)),s=r(.715,1.461),id=i%2
    place(ctx,'grove:reed'+id,g,y,b=>reeds(b,id),41,s,s,s,false)
    if(i%4===2){
      const bushes=F.sub(u,v+.921,r(0,TAU))
      topiary(ctx,bushes,site.floor(...bushes()),r(1.27,1.784),1.252,r(.705,1.173),'dormant',true)
    }
  }
  // Low growth in the second depression leaves the distant wall visible.
  const lower=site.grove.meadow.rows
  for(let i=2;i<lower.length-2;i++){
    const [u,v,h]=lower[i][i%4?3:2]
    const g=F.sub(u,v,r(-.16,.24)),size=r(.486,1.12),id=i%2
    place(ctx,'grove:reed'+id,g,h,b=>reeds(b,id),44,size,size*.768,size,false)
    if(i%11===2){
      const q=g.sub(.013,-1.584)
      topiary(ctx,q,site.floor(...q()),r(1.571,2.503),1.389,r(.613,1.14),'dormant',true)
    }
  }
  const tuft=rng(13137)
  for(const drain of [rows,lower])for(let i=1;i<drain.length-1;i++){
    for(let j=0;j<5;j++){
      const [u,v]=drain[i][1+Math.floor(tuft(0,4))]
      const g=F.sub(u+tuft(-.688,.683),v+tuft(-.198,.198),tuft(-.3,.423)),size=tuft(.685,1.379)
      place(ctx,'grove:sedge'+j%2,g,site.floor(...g()),b=>sedge(b,j%2),26,size,size,size,false)
    }
  }
  // A second group on the distant edge of the meadow. Leave the view
  // across the grass towards the red materials wing open.
  for(let i=0;i<17;i++){
    const g=F.sub(-91-i*4.539+r(-.848,.527),-44.116+r(-2.978,2.232),r(0,TAU))
    if(site.valid(...g(),1.224)&&!site.roadAt(...g(),2.053))bareTree(ctx,g,r(.739,.98),false,i%2===1)
  }
}

export function grovePlanting(ctx){
  lamps(ctx)
  const {site}=ctx,r=rng(72994)
  for(let j=0;j<21;j++){
    const d=18.883+j*6.146+r(-.366,.239)-(j===14?.936:0)
    const g=at(d,2.874+r(-.173,.167)).sub(0,0,r(0,TAU))
    groveTree(ctx,g,r(2.443,3.044),r(2.591,3.568),j)
  }
  for(let j=0;j<15;j++){
    const d=[13.91,19.259][j]??(67.943+(j-2)*6.112+r(-.394,.469))
    const g=at(d,-3.309+r(-.284,.231)).sub(0,0,r(0,TAU))
    groveTree(ctx,g,r(3.293,3.807),r(3.813,4.835),j+1)
  }
  for(let [i,d,v] of [[1,8.5,-3.7],[2,12.718,4.575],[3,21.754,5.34],[4,32.421,6.526],[5,26.598,-3.179],
    [6,34.714,-4.969],[7,52.26,-5.629],[8,59.527,-5.627],[9,65.367,-5.227],[10,145.117,-4.384]]){
    groveTree(ctx,at(d,v).sub(0,0,i*1.152),r(2.869,3.747),r(3.475,4.969),i)
  }
  for(const [d,v,w,h] of [[23.449,-2.827,1.87,2.769],[29.734,-3.404,2.567,3.233],
    [17.503,5.952,2.501,3.109],[27.66,4.748,2.893,3.741],[37.214,-4.373,2.949,4.017],
    [121.057,4.067,3.124,3.716],[138.877,4.321,3.129,4.112]]){
    groveTree(ctx,at(d,v).sub(0,0,d),w,h,Math.floor(d))
  }
  forest(ctx)
  // The small clearing inside the first bend opens onto a band of bare
  // branches, then gives way to the meadow on the right.
  for(const [i,[d,v,h]] of [[19.331,-8.138,1.47],[23.721,-5.087,1.355],[26.787,-6.802,1.271],
    [32.291,-4.988,1.365],[28.852,8.826,1.276],[25.731,7.672,1.14],[35.38,5.543,1.12],
    [31.563,4.669,1.43],[30.559,10.367,1.382],[35.054,9.212,1.454],
    [136.517,-5.152,1.63],[143.311,-4.682,1.632],[150.178,-4.856,1.753]].entries()){
    const g=at(d,v).sub(0,0,d*1.518)
    if(site.valid(...g(),.733)&&!site.roadAt(...g(),1.315))bareTree(ctx,g,h,true,!!(i%2))
  }
  litter(ctx)
}
