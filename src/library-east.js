import {M} from './mesh.js'
import {libraryBlock} from './blocks.js'
import {castLetter} from './lettering.js'
import {border} from './topiary.js'
import {alloy,curtain,gasket,point,shades,stoneSteps,whiteTile} from './route-facade.js'

const f=libraryBlock.sub(0,-32,Math.PI)
const steel=0x44515f,stone=0xebebe8,blue=0x5481a4
export const yiban=f.sub(-9.187,8.91)

// Facade facing the second canteen. The central window is continuous between
// two narrower stair towers. Keep the west entrance and reading room separate.
function arcade(ctx){
  const {site,b}=ctx
  for(let s of [-1,1]){
    const u=s*15.584
    b.cub(f,u,16.762,-.56,6.949,33.658,3.599,stone,M.limestone)
    curtain(b,f,u,1.081,1.25,2.322,30.151,3,
      [2.076,3.12,4.426,6.37,8.18,10.086,12.084,13.177,14.561,16.613,18.62,20.512,21.585,23.093,24.498,25.713,28.084],
      0x365577,steel,.089)
    for(let y of [4.918,11.981,18.727,25.316])
      b.cub(f,u,y,1.306,2.44,.939,.36,whiteTile,M.limestone)
    for(let side of [-1,1]){
      b.cub(f,u+side*2.237,16.092,1.431,2.067,32.248,.568,stone,M.limestone)
      b.cub(f,u+side*1.223,15.939,1.74,.079,31.812,.076,0xd4d6d3,M.metal)
    }
    site.block(...f(u,.19),6.94,3.074,f.a,'wall',33.58)
    // Vertical paired slots in the two reading wings.
    const a=f.sub(s*37.956,0)
    b.cub(a,0,12.198,.401,38.861,24.512,.408,0xe6e6e1,M.limestone)
    b.cub(a,0,.285,.484,38.898,.661,.532,0x898781,M.granite)
    for(let j=0;j<9;j++){
      const x=4.017*(j-4)
      for(let i=0;i<5;i++){
        const y=.598+i*4.48
        curtain(b,a,x,y,.62,1.921,i===4?2.623:3.611,2,[1.869],0x495c75,gasket,.045)
        b.cub(a,x,y+1.824,.806,.211,4.639,.412,whiteTile,M.limestone)
        b.cub(a,x,y-.071,.726,2.184,.156,.384,0xc6c7c6,M.metal)
      }
      if(j%2===0)for(let s of [-1,1])b.cub(a,x+s*1.139,11.169,.768,.199,21.511,.316,whiteTile,M.limestone)
    }
    b.cub(a,0,23.92,.746,38.667,.564,.84,whiteTile,M.limestone)
    b.cub(a,0,25.183,.234,38.765,2.334,.911,gasket,M.panel)
    shades(b,a,0,24.266,1.097,38.409,8,.279,.662,steel)
    b.cub(a,0,26.854,.78,39.822,1.179,2.648,stone,M.limestone)
    b.cub(a,0,27.507,.612,39.915,.146,3.189,alloy,M.metal)
    site.block(...a(0,.431),38.865,.969,a.a,'wall',26.931)
  }
  curtain(b,f,0,.309,.561,24.321,26.406,14,
    [1.082,2.685,4.38,6.278,8.31,10.359,12.397,14.464,16.504,18.553,20.592,22.634,24.673],
    blue,0x283f50,.08)
  for(let i=-1;i<=1;i++){
    const x=i*8.282
    b.cub(f,x,29.759,.689,7.672,6.137,.866,0x253642,M.metal)
    shades(b,f,x,26.941,1.457,7.761,17,.316,.762,0x45515a)
    for(let j=0;j<=4;j++)b.cub(f,x+1.925*(j-2),29.59,1.731,.114,5.641,.298,0x202c34,M.metal)
  }
  for(let j=-1;j<=1;j+=2)b.cub(f,j*4.139,29.5,1.665,.705,5.852,1.203,whiteTile,M.limestone)
  for(let k=-9;k<=9;k++){
    b.cub(f,k*1.35,32.342,2.635,.444,.556,5.469,stone,M.concrete)
    b.cub(f,k*1.35,32.215,5.123,.473,.17,.548,alloy,M.metal)
  }
  b.cub(f,0,33.293,4.936,42.54,1.544,1.818,whiteTile,M.limestone)
  b.cub(f,0,33.287,.986,42.36,1.534,6.211,stone,M.limestone)
  b.cub(f,0,34.236,1.743,42.866,.359,8.493,0xd4d5d6,M.metal)
  b.cub(f,0,32.463,5.145,42.625,.193,1.643,alloy,M.metal)
  site.block(...f(0,.461),24.349,.824,f.a,'building',33.687)
}

function glassPorch(ctx){
  const {b,site,clear}=ctx
  site.plaza(...f(0,10.294),39.074,20.663,f.a,'stone')
  site.plaza(...f(0,18.258),25.264,7.403,f.a,'stone')
  stoneSteps(ctx,f.sub(0,7.981),32.194,1.227,.407,3)
  b.cub(f,0,.107,3.742,32.238,.479,7.267,0xcdcbc3,M.granite)
  site.platform(...f(0,3.742),32.238,7.267,f.a,.347)
  // Transparent covered walk. The ends are sealed in the same anodised
  // aluminium as the mullion caps, with gusset plates under the roof ribs.
  for(let k=-7;k<=7;k++){
    const x=k*1.733
    b.cub(f,x,5.281,2.812,.097,.188,4.65,gasket,M.metal)
    b.rod(point(f,x,6.413,.608),point(f,x,5.31,4.52),.027,steel,6)
    if(k===7)continue
    const p=(s,z)=>point(f,x+.083+1.567*s,5.394,z)
    clear.quad(p(0,5.091),p(1,5.091),p(1,.616),p(0,.616),0x7f9eaf,M.clear)
    if(k%2===0)b.cub(f,x+.884,5.132,3.765,1.126,.092,.166,0xffebc2,M.light)
  }
  for(let z of [1.016,2.984,5.124])b.cub(f,0,5.226,z,24.491,.381,.185,gasket,M.metal)
  for(let s of [-1,1]){
    for(let u of [5.152,11.876]){
      b.cub(f,s*u,2.782,4.876,.236,4.851,.237,steel,M.metal)
      b.cub(f,s*u,.659,4.875,.329,.609,.335,0xbab8b3,M.granite)
      site.block(...f(s*u,4.876),.317,.321,f.a,'column',5.335)
    }
    b.cub(f,s*6.581,1.172,1.397,3.221,1.762,1.473,0xe7e6dd,M.panel)
    b.cub(f,s*6.581,1.913,1.435,3.259,.419,1.594,0x236393,M.panel)
    b.label(f,s*6.581,1.931,2.241,2.4,.308,s<0?'南邮易班':'校园服务',0xfaf6ef,{size:28,space:.22})
    b.near(72,()=>{
      for(let j=0;j<6;j++)for(let i=0;i<3;i++){
        const x=s*6.581+(j-2.5)*.519,y=.676+i*.394
        b.cub(f,x,y,2.148,.486,.369,.042,j%3===2?0x99bbca:0xd3d4cd,M.panel)
        b.cub(f,x+.108,y+.062,2.179,.123,.067,.033,gasket,M.metal)
      }
    })
    site.block(...f(s*6.581,1.403),3.284,1.62,f.a,'prop',2.147)
  }
  b.cub(f,0,1.998,1.253,7.877,3.394,1.104,0x9f876b,M.wood)
  b.cub(f,0,3.926,1.471,8.18,1.027,1.743,0x295986,M.panel)
  b.label(f,0,3.925,2.357,4.436,.701,'南邮易班',0xffffff,{size:47,space:.232})
  for(let j=-3;j<=3;j++){
    b.cub(f,j*1.053,1.881,1.881,1.022,3.029,.213,0xc6ae8a,M.wood)
    b.cub(f,j*1.053,2.024,2.002,.364,.473,.028,0x303535,M.panel)
  }
  b.cub(f,0,3.422,2.254,8.182,.154,.363,0xd9dddc,M.metal)
  site.block(...f(0,1.409),7.99,1.362,f.a,'wall',4.39)
  site.lights.push({x:f.x,z:f.z,r:9.7})
}

function parasol(ctx,g){
  const {site,b}=ctx,c=0xedece3
  b.post(g.x,g.z,.371,3.629,.051,alloy,12,.049,M.metal)
  b.cub(g,0,.409,0,.776,.165,.834,0x999997,M.rock)
  b.post(g.x,g.z,.514,.821,.132,steel,10,.093,M.metal)
  b.post(g.x,g.z,3.634,3.758,.112,alloy,10,.041,M.metal)
  const p=point(g,0,3.621,0)
  for(let j=0;j<4;j++){
    const h=g.sub(0,0,j*Math.PI*.5)
    for(let i=0;i<6;i++){
      const edge=(k,drop=0)=>point(h,(k-3)*.645,2.834-.074*Math.sin(k*Math.PI/6)-drop,1.935)
      const a=edge(i),q=edge(i+1)
      b.tri(a,q,p,c,M.canvas,(j%2?.992:.976)+i*.005)
      b.quad(edge(i,.122),edge(i+1,.122),q,a,c,M.canvas)
      if(i===0||i===3){
        const m=a.map((v,i)=>v*.581+p[i]*.419)
        b.rod(a,p,.023,alloy,5,.022,M.metal)
        b.rod(point(g,0,2.146,0),m,.021,steel,5,.015,M.metal)
      }
    }
  }
  site.pole(...g(),.272,'prop',3.692)
  site.block(...g(),3.876,3.876,g.a,'canopy',3.616,2.696)
}
function letters(ctx){
  const {site,b}=ctx
  const col=[0xda4e7c,0x63b7e9,0x38a08b,0xf5f6fc]
  b.cub(yiban,0,.109,0,9.371,.279,.709,0x494d4e,M.metal)
  b.cub(yiban,0,.233,.211,9.422,.086,.356,steel,M.metal)
  for(let i=0;i<4;i++){
    const u=(i-1.5)*2.247
    castLetter(b,yiban,u,1.117,.289,2.571,2.573,.523,'南邮易班'[i],col[i],0x2b313c,
      {font:'Microsoft YaHei, sans-serif',size:67,space:0,bold:900,pad:.038})
    for(let s of [-1,1])b.rod(point(yiban,u+s*.729,.188,-.301),point(yiban,u+s*.521,1.148,-.191),.037,steel,6)
  }
  site.block(...yiban(),9.383,.784,yiban.a,'prop',2.324)
}
export function eastLibrary(ctx){
  arcade(ctx)
  glassPorch(ctx)
  for(let x of [-6.667,8.588,12.85])parasol(ctx,f.sub(x,5.387))
  letters(ctx)
  for(let s of [-1,1]){
    for(const [a,z] of [[15.099,8.495],[23.591,12.015],[26.874,19.52]]){
      if(s>0&&z>16)continue
      const len=z>16?13:z>11?18.133:21.34
      border(ctx,f(s*a,z),f(s*(a+len),z),-.079,1.234,z>16?.696:1.081,z>16?'privet':'laurel')
    }
    for(let [x,z] of [[14.62,11.044],[19.985,5.998],[25.878,10.442],[34.033,6.027],[42.155,9.735],[49.237,7.131]])
      ctx.trees.push([...f(x*s,z),x>21?1.239:.934,'camphor'])
  }
}

