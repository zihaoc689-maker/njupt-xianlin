import {M} from './mesh.js'
import {place} from './details.js'
import {parked} from './cycle-parking.js'
import {castLetter} from './lettering.js'
import {kai,iron,trim,side,solid,cream,ink} from './architecture.js'

const dark=0x3c484c, metal=0x9da6a6,stainless=0xb5c0bd,limestone=0xd8d6ca
const point=(f,u,y,v)=>{const [x,z]=f(u,v);return [x,y,z]}

export function gateCanopy(ctx,span){
  const {b}=ctx
  // Looking out of the flag hall at the end of the walk. Keep both
  // groups on the portico paving and leave the central crossing open.
  for(const [u,v,a,i] of [[-18.139,-4.315,.446,4],[-17.321,-4.576,.031,5],
    [-19.882,-5.316,-.447,2],[-18.87,4.638,-.249,5],[-18.003,4.845,-.373,4],
    [-17.281,4.59,-.258,0],[-20.812,5.044,.436,2]]){
    const q=span.sub(u,v,a),y=ctx.site.floor(...q())
    parked(ctx,q.x,y,q.z,q.a,.977,i)
    ctx.site.block(...q(),.471,1.686,q.a,'prop',y+1.151)
  }
  // Folded edge flashing, fascia joints, drip moldings and the recessed
  // panel ceiling can also be seen from beneath the cross-campus gateway.
  for(let s of [-1,1]){
    const face=span.sub(0,s*7.897,s<0?Math.PI:0)
    b.cub(face,0,16.142,.03,66.93,.139,.211,0x978f82,M.metal)
    b.cub(face,0,16.974,.092,67.01,.072,.232,0xc9c7ba,M.metal)
    b.cub(face,0,17.255,.333,67.68,.173,.112,metal,M.metal)
    b.near(185,()=>{
      for(let j=-14;j<=14;j++){
        b.cub(face,j*2.264,16.514,.026,.021,.822,.072,0x968f83,M.metal)
        b.cub(face,j*2.264,15.97,-1.09,.051,.081,1.87,stainless,M.metal)
      }
    })
  }
  // The columns on the cross-campus portico have rolled circular
  // aluminium jackets. Each course has a black joint and a hairline seam.
  for(let side of [-1,1])for(let x of [-23.033,-13.877,13.377,22.678]){
    const g=span.sub(x,side*5.141)
    const r=Math.abs(x)>20?.676:.618
    ctx.site.pole(...g(),r+.041,'column',16.317)
    b.post(...g(),-.136,.272,r+.034,0x757778,24,r+.034,M.granite)
    b.post(...g(),.167,16.15,r-.025,0x515355,22,r-.025,M.metal)
    for(let j=0;j<9;j++){
      const y=.29+j*1.761
      b.post(...g(),y,y+1.742,r,j%3?0xc3c6c6:0xbec5cb,28,r,M.metal)
    }
    b.near(87,()=>{
      for(let k=0;k<4;k++)b.cub(g.sub(0,0,k*Math.PI/2),0,8.106,r,.009,15.69,.008,0x53565f,M.metal)
    })
    b.cub(g,0,15.901,0,r*2.36,.211,r*2.36,0x828484,M.metal)
  }
  b.near(165,()=>{
    for(let i=-13;i<=13;i++){
      b.cub(span,i*2.34,15.968,0,.052,.094,15.68,0xa8a79d,M.metal)
    }
    for(let j of [-3,-2,-1,1,2,3])b.cub(span,0,15.978,j*2.01,65.86,.083,.074,0xa8a79d,M.metal)
    for(let x of [-19,-9,0,9,19]){
      for(let y of [-1,1])b.cub(span,x,15.86,y*2.35,1.41,.174,.544,0x73797b,M.soffit)
      for(let k=-2;k<=2;k++)b.cub(span,x+k*.218,15.811,0,.018,.047,1.264,0xc7be99,M.metal)
    }
  })
}
export function lettering(ctx,face){
  // Six independent vertical cages, open to the sky between characters.
  // Each truss steps down to two legs on the north side of the roof.
  const {b}=ctx
  Array.from('南京邮电大学').forEach((letter,i)=>{
    const g=face.sub((i-2.5)*4.685,0)
    castLetter(b,g,0,19.602,.27,2.849,3.971,.178,letter,0xf4d99a,0xa5793d,
      {size:160,font:kai,space:0,pad:.039,bold:400},M.gilded)
    const rod=(u,y,v,x,h,z,r=.026)=>b.rod(point(g,u,y,v),point(g,x,h,z),r,0x5e686f,6,r,M.metal)
    for(let j of [-1,1]){
      const x=j*.965
      b.cub(g,x,19.342,0,.058,4.124,.068,0x52636c,M.metal)
      b.cub(g,x,17.375,-.979,.133,.099,2.21,iron,M.metal)
      rod(x,21.371,0,x,17.383,-2.01,.041)
      rod(x,19.31,0,x,19.34,-1.024,.029)
      rod(x,19.31,0,x,17.406,-2.01)
      b.cub(g,x,17.427,0,.174,.236,.158,iron,M.metal)
      for(let h of [18.738,20.446]){
        b.cub(g,j*.349,h,.079,.473,.067,.078,0x9e8f73,M.metal)
        b.cub(g,j*.349,h,.044,.048,.249,.092,metal,M.metal)
      }
      b.cub(g,j*.682,17.412,.863,.46,.185,.258,dark,M.metal)
      b.cub(g,j*.682,17.517,.854,.371,.038,.186,0xffe29b,M.light)
    }
    for(let y of [17.49,18.738,20.446,21.371])b.cub(g,0,y,.008,1.968,.054,.056,0x606871,M.metal)
    rod(.971,21.37,0,-.966,17.394,0,.022)
    rod(-.966,21.37,0,.971,17.394,0,.022)
  })
}
export function scanner(b,f){
  b.box(0,.404,0,.365,.872,.526,0xadb6b3,0,M.metal)
  b.box(0,.864,0,.401,.127,.565,dark,0,M.metal)
  b.box(0,.927,0,.309,.047,.416,0x374c50)
  b.box(0,.954,.142,.249,.022,.088,0x66e4cf,0,M.light)
  b.post(0,-.137,.891,1.268,.042,0xaeb9bb,8,.039,M.metal)
  b.box(0,1.39,-.119,.226,.337,.104,dark,0,M.metal)
  b.box(0,1.39,-.064,.184,.269,.016,0x21465e)
  b.box(0,1.329,-.052,.141,.028,.02,0x80ddc6,0,M.light)
  b.rod([0,1.444,-.066],[0,1.444,-.039],.027,0x12202e,10)
  b.box(0,.044,0,.41,.109,.572,dark,0,M.metal)
}
export function retracting(b,f){
  for(const s of [-1,1]){
    b.box(0,.711,.103*s,.067,1.199,.036,stainless,0,M.metal)
    b.rod([-.256,.18,.131*s],[.256,1.247,.131*s],.02,metal,6,.02,M.metal)
    b.rod([-.256,1.247,.172*s],[.256,.18,.172*s],.022,stainless,6,.022,M.metal)
    b.rod([0,.72,.14*s],[0,.72,.205*s],.052,iron,9,.049,M.metal)
  }
  for(const h of [1.301,.123])b.box(0,h,0,.171,.087,.341,dark,0,M.metal)
  b.rod([0,.042,-.081],[0,.042,.08],.092,0x353a3b,10)
}
function lantern(b,f){
  b.box(0,0,0,.181,.534,.128,0x303c42,0,M.metal)
  b.box(0,.022,.081,.137,.411,.062,0xffebc6,0,M.light)
  for(let i=-1;i<=1;i++)b.box(0,.12*i,.116,.16,.012,.022,0xadada1,0,M.metal)
}
// Two-sided guard booths, paired readers, a folded gate and passage lights.
// The carriageway, tactile paving and the bicycle lane stay unobstructed.
export function campusGate(ctx,f,name){
  const {site,b}=ctx
  const en={'北门':'NORTH GATE','西门':'WEST GATE'}[name]
  const stone=0x8b8c87,darkBlue=0x194563
  for(let s of [-1,1]){
    const g=f.sub(s*11.42,0)
    solid(ctx,g,4.39,6.42,4.17,cream)
    b.cub(g,0,.431,0,4.511,1.019,6.571,stone,M.slate)
    b.cub(g,0,.987,0,4.709,.151,6.729,0xb1b4af,M.metal)
    b.cub(g,0,4.161,0,5.372,.323,7.423,trim,M.soffit)
    b.cub(g,0,4.393,0,5.457,.151,7.495,0x6a787c,M.metal)
    for(let k=0;k<4;k++){
      const q=side(g,4.39,6.42,k),n=k%2?5:3,width=k%2?5.91:3.937
      b.face(q,0,2.273,.024,width,2.356,0x3b6276,M.glass,n,2)
      for(let i=0;i<=n;i++){
        const x=(i/n-.5)*width
        b.cub(q,x,2.283,.073,.065,2.402,.168,dark,M.metal)
        if(i===0||i===n)b.cub(q,x,2.282,.088,.119,2.388,.171,0xd0d2ca,M.panel)
      }
      for(const y of [1.093,2.243,3.061,3.468])b.cub(q,0,y,.082,width+.099,.059,.163,dark,M.metal)
      b.cub(q,0,1.079,.147,width+.169,.109,.447,stainless,M.metal)
      b.cub(q,0,3.778,.09,width+.183,.512,.154,darkBlue,M.panel)
      if(k%2===0){
        b.label(q,0,3.789,.179,1.246,.455,name,0xfff6dd,{size:50})
        const u=-s*(k===0?1:-1)
        b.cub(q,-u*1.565,2.22,.139,.672,2.25,.18,darkBlue,M.panel)
        b.label(q,-u*1.565,2.306,.249,.491,1.862,'校园安保',0xf5e8bb,{size:35,vert:true})
        b.cub(q,0,.569,.079,2.917,.556,.047,0xb4b8b2,M.slate)
        b.label(q,0,.563,.121,1.837,.263,en,darkBlue,{size:27})
        place(ctx,'gate-light',q.sub(u*1.821,.193),2.282,lantern,89)
      }else{
        b.cub(q,1.66,1.527,.245,1.17,2.894,.256,iron,M.metal)
        b.face(q,1.66,1.808,.398,1.042,2.036,0x456479,M.glass,1,2)
        b.cub(q,1.66,.413,.392,1.13,.657,.068,stainless,M.metal)
        b.cub(q,1.263,1.434,.497,.037,.469,.163,0xe8e9e5,M.metal)
        for(let a=0;a<4;a++)b.cub(q,-1.37,.31+a*.124,.146,2.53,.051,.115,iron,M.metal)
      }
      b.cub(q,0,4.928,.085,width+.134,.968,.447,stone,M.slate)
      for(let a=0;a<4;a++)b.cub(q,0,4.539+a*.203,.285,width+.073,.093,.175,metal,M.metal)
    }
    for(let j of [-1,1]){
      b.cub(g,j*1.617,4.928,0,.298,1.242,6.673,iron,M.metal)
      b.cub(g,0,4.998,j*2.793,4.188,.432,.48,iron,M.metal)
      const q=g.sub(-s*2.664,4.786*j,j>0?0:Math.PI)
      if(!site.roadAt(...q(),.292)){
        place(ctx,'reader',q,-.052,scanner,96)
        site.block(...q(),.396,.543,g.a,'prop',1.566)
      }
    }
    // Folded fence rails remain on the outside of the pedestrian strip.
    const fence=g.sub(1.816*s,4.017)
    for(let k=-2;k<=2;k++)place(ctx,'retracting-gate',fence.sub(k*.528,0),-.053,retracting,83)
    site.block(...fence(),2.677,.392,g.a,'prop',1.365)
    b.cub(fence,-s*1.361,.7,0,.43,1.556,.53,iron,M.metal)
    b.cub(fence,-s*1.361,1.53,0,.167,.17,.131,0xffbf65,M.light)
  }
  b.cub(f,0,5.671,0,31.83,.619,8.293,0xd0cfca,M.soffit)
  b.cub(f,0,6.028,0,32.201,.159,8.531,iron,M.metal)
  b.cub(f,0,6.142,0,32.464,.105,8.706,stainless,M.metal)
  for(let u=-10;u<=10;u++){
    const x=u*1.482
    b.cub(f,x,5.339,0,.112,.189,8.231,0x8d989a,M.metal)
    if(u%2===0&&Math.abs(u)<6)for(let s of [-1,1]){
      b.cub(f,x+.339,5.296,s*2.19,.396,.135,1.291,0x6a7476,M.metal)
      b.cub(f,x+.339,5.212,s*2.19,.323,.073,1.184,0xffebbc,M.light)
    }
  }
  for(const s of [0,Math.PI]){
    const q=f.sub(0,0,s)
    b.cub(q,0,5.553,4.158,31.865,.191,.063,0x717979,M.metal)
    b.cub(q,0,5.784,4.171,31.917,.064,.073,0xf3e1ac,M.panel)
    b.cub(q,0,6.947,3.661,20.485,1.934,.532,darkBlue,M.panel)
    for(let k of [-1,1]){
      b.cub(q,k*10.242,6.947,3.686,.072,2.121,.619,metal,M.metal)
      b.cub(q,0,6.95+k*.986,3.709,20.621,.089,.616,stainless,M.metal)
      b.cub(q,k*5.185,4.979,3.369,3.164,.501,.199,0x19393b,M.metal)
      b.label(q,k*5.185,4.983,3.486,2.325,.379,k>0?'非机动车':'机动车',0xe2eee0,{size:35})
      for(let j of [-1,1])b.cub(q,k*5.185+j*1.298,5.291,3.369,.066,.274,.066,iron,M.metal)
    }
    for(let j=-6;j<=6;j++)b.cub(q,j*1.518,6.619,3.288,.144,1.093,.222,iron,M.metal)
    b.cub(q,5.384,6.961,3.948,.068,1.486,.08,0xb5ad8f,M.metal)
    b.label(q,-2.443,6.951,3.967,13.821,1.697,'南京邮电大学',0xffe4a1,{font:kai,size:85,space:.191,bold:500})
    b.label(q,7.774,7.178,3.968,2.724,1.148,name,0xffe4a1,{size:60})
    b.label(q,7.774,6.397,3.968,3.022,.304,en,0xf2f5e4,{size:27})
  }
  for(let s of [-1,1]){
    const [x,z]=f(5.113*s,0)
    site.lights.push({x,z,r:9.4})
  }
  site.plaza(f.x,f.z,37.6,18.6,f.a)
  site.block(...f(),32.1,8.281,f.a,'canopy',6.16,5.113)
}
