import {M} from './mesh.js'
import {place} from './details.js'
import {frame} from './math.js'
const metal=0x53666e,limestone=0xe2e1d8,white=0xf2f0e6,grey=0x8a938e
function bay(b){
  b.box(-.789,.064,.048,.073,2.97,.133,metal,0,M.metal)
  b.box(0,.588,.076,1.618,.043,.144,metal,0,M.metal)
  b.box(0,-.83,.067,1.616,.039,.122,0x8b989b,0,M.metal)
  b.box(0,1.366,.082,1.626,.085,.141,0xb8bfbe,0,M.metal)
  b.box(0,-1.363,.078,1.626,.08,.285,white,0,M.panel)
}
function underlight(b){
  b.box(0,0,0,.418,.075,1.216,0x687477,0,M.metal)
  b.box(0,-.043,0,.358,.052,1.096,0xffe7ae,0,M.light)
  for(let k=-3;k<=3;k++)b.box(0,-.071,k*.142,.361,.009,.013,grey)
}
export function connector(ctx,f,len,w,y,h,c,covered){
  const {b,site}=ctx
  b.cub(f,0,y+h/2,0,len,h,w,c,M.clad)
  site.block(f.x,f.z,len,w,f.a,'canopy',y+h,y)
  const levels=Math.max(1,Math.round(h/4.13)),H=h/levels
  const n=Math.max(2,Math.round((len-.38)/1.629)),spacing=(len-.38)/n
  for(let s of [-1,1]){
    const face=f.sub(0,s*w/2,s>0?0:Math.PI)
    for(let j=0;j<levels;j++){
      const lo=y+j*H
      b.cub(face,0,lo+.254,.091,len,.51,.342,c,M.panel)
      if(covered){
        b.cub(face,0,lo+H*.511,.053,len,H*.81,.126,0xefeada,M.slate)
        b.cub(face,0,lo+.296,.174,len,.095,.126,0xa4a29e,M.metal)
        for(let i=0;i<=n;i++)b.cub(face,(i-n/2)*spacing,lo+H*.51,.122,.016,H*.811,.031,0x8b908d)
      }else{
        b.face(face,0,lo+H*.532,.044,len-.38,H*.67,0x415e6c,M.glass,1,1,
          [0,j,n,j,n,j+1,0,j+1])
        b.cub(face,0,lo+H*.198,.172,len,.13,.26,0xc6c5bd,M.metal)
        for(let k=0;k<n;k++){
          const g=face.sub((k+.5-n*.5)*spacing,.079)
          place(ctx,'bridge-bay',g,lo+H*.531,bay,124,spacing/1.614,H*.246,1,false)
        }
        for(let k=0;k<=n;k+=5){
          b.cub(face,(k-n*.5)*spacing,lo+H*.513,.172,.201,H,.388,0xb9bcb6,M.panel)
        }
      }
      b.cub(face,0,lo+H-.146,.153,len,.346,.42,c,M.clad)
    }
    b.cub(face,0,y+h+.103,.221,len+.26,.159,.576,0x8a9798,M.metal)
    b.cub(face,0,y+h+.212,-.014,len+.073,.201,.167,0xb7b8af,M.panel)
    b.cub(face,0,y-.012,-.046,len,.148,.353,0xb2b5b3,M.metal)
  }
  b.near(126,()=>{
    const spans=Math.max(1,Math.round(len/3.56))
    for(let i=0;i<spans;i++){
      const x=(i+.5-spans*.5)*len/spans
      b.cub(f,x-.51*len/spans,y-.052,0,.136,.159,w-.11,0xa6a9a2,M.metal)
      if(i%2===0)place(ctx,'under-light',f.sub(x,0),y-.092,underlight,99)
    }
    for(let s of [-1,1])b.cub(f,0,y-.045,w*.377*s,len,.157,.202,0xbab9af,M.panel)
  })
}
export function teaching(ctx,f,width,floors,h){
  const {b}=ctx
  for(let k=0;k<floors;k++){
    const t=4.6+h*k,span=width/6
    for(let i=0;i<=6;i++)b.cub(f,(i-3)*span,t+h*.511,.232,.376,h,.576,0xd5d1c6,M.clad)
    b.cub(f,0,t+.632,.249,width+.48,.19,.536,0xc7c7bc,M.panel)
    b.cub(f,0,t+3.609,.287,width+.57,.171,.774,white,M.panel)
    for(let i=0;i<18;i++){
      const x=(i-8.5)*span/3
      b.cub(f,x-span/6,t+h*.534,.128,.057,h*.657,.119,metal,M.metal)
    }
    if(k===floors-1)for(let j=0;j<3;j++)b.cub(f,0,t+2.987+j*.22,.644,width+.48,.075,.577,0x7e898c,M.metal)
  }
  for(let s of [-1,1]){
    b.cub(f,s*12.28,2.17,.728,.425,4.36,1.421,limestone,M.slate)
    for(let i=0;i<6;i++)b.cub(f,s*(10.63+i*.35),2.29,.532,.086,3.403,.818,grey,M.metal)
  }
}
// Projecting sunshades over the classroom window bands. The lower rail is
// pulled out from the glass on the upper storeys, with a return at each end.
function lightShelf(b,f){
  b.cub(f,0,0,0,4.26,.114,.682,limestone,M.panel)
  b.cub(f,0,-.074,.282,4.241,.055,.081,0x7a8080,M.metal)
  for(const s of [-1,1]){
    b.cub(f,s*1.912,-.116,-.038,.091,.186,.531,grey,M.metal)
    b.rod([s*1.892,-.31,-.318],[s*1.892,-.109,.139],.021,metal,6,.021,M.metal)
  }
  for(let y of [.171,.349,.532])b.cub(f,0,y,.228,4.194,.031,y>.5?.072:.038,metal,M.metal)
  for(let j=-2;j<=2;j++)b.cub(f,j*.978,.298,.214,.046,.484,.048,grey,M.metal)
}
export function teachingFront(ctx,end,block){
  const {b}=ctx
  const centre=block===3,w=centre?25.46:26.24,d=w/6,y=centre?4.6:4.16
  for(let i=0;i<4;i++){
    const base=y+4.16*i,sill=base+(centre?.92:1.046)
    for(let j=0;j<6;j++){
      const q=end.sub(d*(j-2.5),.446)
      place(ctx,'teaching-shelf',q,sill-.119,lightShelf,142,d/4.26,1,1,false)
      if(i!==3)continue
      for(let n=0;n<3;n++)b.cub(q,(n-1)*d/3,sill+2.455,.06,.053,.813,.637,metal,M.metal)
    }
    for(let j=-3;j<=3;j++){
      const u=j*d
      b.cub(end,u,base+2.128,.394,.279,4.19,.762,0xe1e0d6,M.clad)
      b.cub(end,u,base+.248,.751,.363,.282,.162,0xb9beba,M.slate)
      b.cub(end,u,base+.412,.744,.374,.078,.199,0xecf1e8,M.panel)
    }
    b.cub(end,0,base+.113,.337,w+.881,.288,.717,0xe8e6da,M.clad)
    b.cub(end,0,base-.094,.559,w+.951,.102,.448,0x92968e,M.metal)
  }
  const h=y+16.64
  b.cub(end,0,h+.303,.677,w+2.843,.417,2.329,white,M.panel)
  b.cub(end,0,h+.538,.719,w+3.006,.124,2.383,0x919a99,M.metal)
  b.cub(end,0,h+.063,1.672,w+2.889,.079,.25,grey,M.metal)
  for(let j=-9;j<=9;j++)b.cub(end,j*w/18,h-.11,.765,.121,.306,1.381,limestone,M.panel)
  // The sign tower stands off the facade. Twin diagonal struts suspend the
  // entrance canopy, clear of the two notice boards and walking routes.
  for(let s of [-1,1])for(let x of [3.45,8.881]){
    const u=s*x
    const point=(v,y)=>{const [x,z]=end(u,v);return [x,y,z]}
    b.cub(end,u,5.882,.376,.209,.282,.627,metal,M.metal)
    b.rod(point(.609,5.933),point(3.591,4.175),.031,0x566675,7,.031,M.metal)
    b.rod(point(2.756,4.667),point(3.041,4.501),.058,grey,8,.058,M.metal)
    b.cub(end,u,4.226,3.482,.191,.181,.364,metal,M.metal)
  }
  for(let j=-7;j<=7;j++){
    const f=end.sub(j*1.764,3.76)
    b.cub(f,0,4.226,.035,1.746,.205,.088,0xdce0d9,M.metal)
    b.cub(f,0,3.872,-.105,1.751,.089,.124,metal,M.metal)
    if(j%2===0)for(let s of [-1,1])b.cub(f,s*.716,4.209,.082,.026,.029,.018,0x919999,M.metal)
  }
}

export function teachingTower(ctx,tower,h){
  const {b}=ctx
  for(let s of [-1,1]){
    b.cub(tower,s*2.883,h*.499,7.858,.231,h-.217,.319,0xd1cfc5,M.slate)
    b.cub(tower,s*2.453,h*.519,7.874,.054,h-.938,.186,0x93978f,M.metal)
    for(let i=0;i<6;i++)b.cub(tower,s*2.467,1.116+i*4.035,7.977,.438,.116,.204,0xaeaaa3,M.metal)
    const flank=tower.sub(s*3.112,0,s*Math.PI/2)
    for(let j=0;j<5;j++)for(let i=0;i<3;i++){
      const u=i*1.333-1.333
      b.cub(flank,u,j*4.12+3.01,.091,.833,1.37,.233,0xc5c4bf,M.panel)
      b.face(flank,u,j*4.12+3.01,.222,.673,1.207,0x394f5e,M.glass,1,2)
    }
  }
  // Recessed dark vents behind the cap, a folded coping and rain chains.
  b.cub(tower,0,h-1.991,7.814,5.392,1.586,.077,0x4a5b66,M.perforated)
  b.cub(tower,0,h-.416,8.009,6.511,.389,.832,limestone,M.panel)
  for(let s of [-1,1]){
    b.cub(tower,s*2.612,h-2.034,8.013,.204,1.872,.524,limestone,M.panel)
    b.cub(tower,s*2.676,10.997,8.056,.093,20.106,.126,0x717f83,M.metal)
    for(let j=0;j<6;j++){
      b.cub(tower,s*2.673,1.432+3.711*j,8.031,.216,.069,.283,grey,M.metal)
      b.cub(tower,s*2.678,1.435+3.711*j,8.174,.109,.081,.056,metal,M.metal)
    }
  }
  b.cub(tower,0,.426,7.87,6.256,.883,.324,0x868784,M.slate)
  b.cub(tower,0,.894,7.942,6.384,.124,.424,0xbdbbae,M.panel)
  for(let k=0;k<4;k++)b.cub(tower,0,h-2.51+k*.271,7.977,5.492,.078,.432,0x969d9c,M.metal)
  for(let s of [-1,1])b.cub(tower,0,6.481+1.119*s,7.94,2.281,.064,.055,0xa4b5b8,M.metal)
}
export function teachingCanopy(ctx,end){
  const {b}=ctx
  for(let i=-10;i<=10;i++){
    const x=i*1.243
    b.cub(end,x,3.819,1.892,.077,.167,3.458,0x8c9391,M.metal)
    if(i%3===0)b.cub(end,x,3.817,2.204,.72,.073,.287,0xffe7c1,M.light)
  }
  b.cub(end,0,4.083,3.747,26.654,.151,.168,grey,M.metal)
  for(let s of [-1,1]){
    const g=end.sub(s*7.728,.873)
    ctx.site.block(g.x,g.z,2.883,.324,g.a,'prop',2.57)
    b.cub(g,0,1.674,.029,2.88,1.739,.312,0x506772,M.metal)
    b.cub(g,0,2.541,.056,3.041,.086,.382,0x9fadae,M.metal)
    for(let i=0;i<4;i++){
      b.cub(g,(i-1.5)*.675,1.652,.197,.587,1.167,.034,i===0?0xb6d0dc:0xe6ddd0)
      b.cub(g,(i-1.5)*.675,2.127,.223,.554,.106,.014,i===0?0x366678:0xaa6054)
      for(let j=0;j<9;j++)b.cub(g,(i-1.5)*.675,1.928-j*.084,.224,.442,.016,.013,0x626e6d)
    }
    b.label(g,0,2.351,.212,1.604,.182,'教 务 公 告',0xffffff,{size:29})
    for(let u of [-1,1])b.cub(g,1.287*u,.439,.002,.059,.923,.094,0x54646e,M.metal)
  }
}
