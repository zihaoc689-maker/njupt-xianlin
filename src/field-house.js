import {M} from './mesh.js'
import {hall,side} from './architecture.js'
import {point,curtain} from './route-facade.js'
import {castLetter} from './lettering.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {TAU} from './math.js'

const tile=0xe1e1dc,frame=0xb8bfc4,iron=0x4b5765,cream=0xebebe6,red=0xa3242b
const gap=9.621,offset=8.29,bay=7.27,tower=36.658

function balcony(b,f){
  b.cub(f,0,1.608,.033,bay,3.218,.116,0xbebcb6,M.mosaic)
  for(let s of [-1,1]){
    b.face(f,s*1.011,1.343,.124,1.117,2.336,0x404851,M.soffit)
    b.face(f,s*1.011,1.193,.141,.967,1.905,0x384654,M.metal)
    curtain(b,f,s*2.343,.84,.109,1.359,1.531,2,[1.049],0x5b7181,0x929da4,.054)
    b.cub(f,s*1.745,2.619,.216,.272,.137,.363,0xfbf2d1,M.light)
    b.cub(f,s*3.558,1.517,.443,.109,3.232,.831,0xb3b6b8,M.metal)
  }
  b.cub(f,0,.125,.922,bay,.279,1.951,tile,M.concrete)
  b.cub(f,0,.338,1.807,bay,.178,.167,frame,M.slate)
  b.cub(f,0,.851,1.784,4.89,1.137,.169,0xb9bbc1,M.mosaic)
  b.cub(f,0,1.438,1.791,4.972,.065,.261,0x808890,M.metal)
  b.cub(f,0,3.046,1.083,bay,.326,1.713,tile,M.mosaic)
  b.cub(f,0,2.858,1.756,bay,.039,.369,0x8d9491,M.metal)
}
function balconyRail(b,f){
  b.cub(f,0,1.677,.143,.465,.478,.038,0xd7e4cc,M.panel)
  b.cub(f,0,1.731,.179,.434,.042,.023,0x6b9d82,M.panel)
  for(let s of [-1,1]){
    for(let y of [.631,.872,1.125,1.407])b.cub(f,s*2.923,y,1.797,1.021,.033,.034,iron,M.metal)
    b.cub(f,s*2.83,.93,1.791,.033,.992,.034,iron,M.metal)
    for(let j=0;j<5;j++)b.cub(f,s*1.011,2.163+j*.065,.156,.976,.023,.06,iron,M.metal)
    for(let i=0;i<8;i++)b.cub(f,s*(1.71+i*.181),1.603,.208,.018,1.508,.033,0x93999c,M.metal)
  }
}

function bridges(ctx,g){
  const {site,b}=ctx,w=gap
  const a=g.sub(0,-5.9)
  b.cub(g,0,1.717,-5.994,w+.038,3.726,14.898,0xcbcdca,M.mosaic)
  b.cub(g,0,18.544,-5.994,w+.038,3.838,14.898,tile,M.mosaic)
  site.block(...a(),w+.01,14.89,g.a,'building',3.596)
  site.block(...a(),w+.01,14.89,g.a,'ceiling',20.467,16.628)
  for(let i=0;i<4;i++){
    const y=3.57+i*3.284
    b.cub(g,0,y-.1,.069,w+.15,.322,3.25,0x909baa,M.concrete)
    b.cub(g,0,y-.059,1.631,w+.096,.294,.25,0x405d89,M.paint)
    b.cub(g,0,y-.255,1.491,w+.06,.133,.369,0x3f5266,M.metal)
    b.cub(g,-3.371,y+1.501,-2.414,2.876,3.219,6.692,0xb5babc,M.concrete)
    curtain(b,g,-3.366,y+.524,.977,2.573,2.299,3,[1.474],0x536f7b)
    for(let h of [.236,.879,1.023])b.cub(g,0,y+h,1.626,w,.039,.047,iron,M.metal)
    for(let j=0;j<18;j++)b.cub(g,w*((j+.5)/18-.5),y+.552,1.631,.039,1.062,.04,iron,M.metal)
  }
  for(let i=-17;i<=17;i++)b.cub(g,i*.259,16.581,-4.062,.078,.107,11.042,iron,M.metal)
  curtain(b,g,0,.211,1.511,w-.314,2.736,9,[1.224,2.279],0x546574,iron,.065)
  b.cub(g,0,3.009,2.269,8.824,.597,1.982,0x653739,M.metal)
  b.cub(g,0,2.976,3.27,8.544,.379,.089,0x202832,M.panel)
  b.cub(g,0,.016,2.529,9.142,.221,2.764,0xbdbbb8,M.concrete)
  for(let s of [-1,1]){
    b.cub(g,4.071*s,1.472,2.912,.332,2.854,.398,0xb28575,M.mosaic)
    site.block(...g(4.071*s,2.905),.359,.416,g.a,'column',3.087)
  }
  b.label(g,0,2.962,3.323,2.945,.316,'菊苑  21 舍',0xffdd92,{size:26})
  site.platform(...g(0,2.529),9.142,2.764,g.a,.128)
}

// Thin, folded protective sheeting caught on the inner stair rails.
function wraps(b,g,side){
  const p=(u,v)=>{
    const w=1.896+.17*Math.sin(12*v),y=2.522+v*15.274
    const seam=.5+.5*Math.cos(v*TAU*4.739)
    const x=-side*(3.461+u*w+.217*Math.sin(5*v)+.127*Math.cos(7*u+v))
    const z=2.673+.454*Math.sin(u*Math.PI)+.072*Math.sin(36*u+11*v)-.166*seam
    return point(g,x,y,z)
  }
  for(let j=0;j<26;j++)for(let i=0;i<13;i++){
    const a=i/13,x=(i+1)/13,c=j/26,d=(j+1)/26
    b.quad(p(a,c),p(x,c),p(x,d),p(a,d),j<14?0x809ecc:0xbfc5c6,M.canvas)
  }
  for(let j of [.077,.188,.383,.541,.763,.969])for(let k=0;k<9;k++)
    b.rod(p(k/9,j),p((k+1)/9,j),.024,0x596476,5,.024,M.metal)
}

function stairTower(ctx,g,s){
  const {b,site}=ctx
  b.cub(g,0,11.713,1.306,4.978,23.631,2.967,tile,M.mosaic)
  b.cub(g,0,23.611,1.007,8.933,.519,3.551,cream,M.concrete)
  b.cub(g,0,23.931,1.003,9.153,.136,3.665,0xb3b8b8,M.metal)
  b.cub(g,-3.894*s,21.951,-.011,2.179,3.982,.669,0xc4c9c9,M.slate)
  b.cub(g,s*4.136,11.61,.45,.303,23.722,1.117,tile,M.mosaic)
  site.block(...g(0,1.309),8.484,2.896,g.a,'wall',23.977)
  for(let j=0;j<=5;j++){
    const y=3.619+j*3.243
    b.cub(g,0,y-.143,1.541,8.563,.212,2.652,0x8e8d8e,M.concrete)
    b.cub(g,0,y-.108,2.866,8.681,.156,.135,0x96999b,M.metal)
    for(let t of [-1,1]){
      const x=t*3.333
      for(let h of [.153,.373,.73,.984,1.162])b.cub(g,x,y+h,2.676,1.787,.038,.037,iron,M.metal)
      for(let u of [-.794,0,.791])b.cub(g,x+u,y+.569,2.673,.052,1.199,.062,iron,M.metal)
      for(let i=0;i<4;i++)b.cub(g,t*3.326,y+.16+i*.331,.53+i*.48,1.379,.18,.55,0xb6b7b7,M.concrete)
    }
  }
  wraps(b,g,s)
  const inscription=s<0?'锻造绝对忠诚绝对纯洁绝对可靠的举旗人':'培养有灵魂有本事有血性有品德的国防生'
  // Individually cast glyphs respect the floor seams on both towers.
  for(let j=0;j<inscription.length;j++){
    const y=22.443-1.137*j
    castLetter(b,g,0,y,2.936,1.338,1.095,.109,inscription[j],red,0x742f2f,{size:50,bold:900})
  }
  if(s<0)b.post(...g(1.709,.344),23.79,26.492,.046,0x66676a,8,.028,M.metal)
}

function fieldFacade(ctx,f,w,d){
  const {b,site}=ctx,g=side(f,w,d,2).sub(-offset,0)
  site.southRide.juField=g
  bridges(ctx,g)
  for(let s of [-1,1]){
    const inner=gap/2,edge=tower-3.129
    const len=(edge-inner)*.25
    const centre=s*(inner+edge)/2
    b.cub(g,centre,1.728,.843,edge-inner,3.673,2.046,tile,M.mosaic)
    site.block(...g(centre,.927),edge-inner,1.874,g.a,'wall',20.563)
    for(let j=0;j<4;j++){
      const x=s*(inner+len*(j+.5)),q=g.sub(x,0)
      for(let n=0;n<4;n++){
        const y=3.521+n*3.268
        place(ctx,'field:apartment',q,y,balcony,315,len/bay,1,1)
        place(ctx,'field:rail',q,y,balconyRail,173,len/bay,1,1)
      }
      for(let k of [-1,1]){
        const u=x+k*len*.264
        curtain(b,g,u,.937,1.884,1.816,2.087,2,[1.488],0x576875,0x8d969d,.044)
        for(let a=-6;a<=6;a++)b.cub(g,u+a*.142,1.987,1.973,.027,2.141,.026,0xacafa8,M.metal)
      }
    }
    for(let j=0;j<=4;j++){
      const x=s*(inner+len*j)
      b.cub(g,x,9.946,1.364,.972,13.495,1.27,tile,M.mosaic)
      b.cub(g,x,9.994,2.013,.116,13.034,.055,0xbcbfbe,M.concrete)
    }
    const x1=tower+4.156,x2=w*.5+s*offset
    const n=Math.max(2,Math.round((x2-x1)/3.252)),cell=(x2-x1)/n
    for(let k=0;k<n;k++){
      const q=g.sub(s*(x1+cell*(k+.5)),0)
      for(let j=0;j<6;j++){
        curtain(b,q,0,j*3.34+.653,.061,cell*.747,2.246,3,[1.197,1.727],0x778897,frame,.056)
        if(j>0&&k%3===0)place(ctx,'ac',q.sub(s*cell*.26,.398),.914+j*3.34,acUnit,137)
      }
      b.cub(q,cell*.5,10.056,.196,.29,20.183,.428,tile,M.mosaic)
    }
    for(let j=1;j<7;j++)b.cub(g,s*(x1+x2)*.5,j*3.321-.122,.31,x2-x1,.222,.811,0xb2b7b7,M.concrete)
    stairTower(ctx,g.sub(tower*s,0),s)
  }
  b.cub(g,0,17.105,.913,66.697,1.871,1.933,tile,M.mosaic)
  b.cub(g,0,20.056,1.046,66.738,1.414,2.105,0xd1d3ce,M.mosaic)
  curtain(b,g,0,17.919,.081,65.629,1.531,39,[1.111],0x4d5e6d,frame,.046)
  for(let j=-10;j<=10;j++)b.cub(g,j*3.218,18.662,.938,.176,1.498,1.729,0x7091ae,M.metal)
  const words='铁心跟党历练过硬本领　知识报国争当信息尖兵'
  for(let j=0;j<words.length;j++){
    if(j===10)continue
    castLetter(b,g,(j-10)*1.941,17.104,2.033,1.544,1.362,.123,words[j],red,0x793635,{size:56,bold:900})
  }
}

// Split the main block at the breezeway. Floor plates, gallery roofs and
// the bridges frame a real opening through to the next courtyard.
export function fieldHouse(ctx,f,w,d,top,core,tint,accent){
  for(let s of [-1,1]){
    const width=w/2-gap/2-s*offset,x=offset+s*(gap+width)/2
    hall(ctx,f.sub(x,0),width,d,top,'dorm',{color:tint,accent,core:core-x,skip:[1,2,3],rail:'steel',material:M.mosaic,flat:true})
  }
  fieldFacade(ctx,f,w,d)
}
