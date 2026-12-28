import {M} from './mesh.js'
import {hall,solid} from './architecture.js'
import {curtain,point,stoneSteps,whiteTile} from './route-facade.js'
import {castLetter} from './lettering.js'
import {rails} from './teaching-wing.js'
import {topiary} from './topiary.js'

const oxide=0xa44d43,rust=0x934139,charcoal=0x3d4c52,pale=0xe4e4df,alum=0xb2b8b9
const deck=1.061

function tallGlass(ctx,g,w,n){
  const {b}=ctx,d=w/n
  curtain(b,g,0,deck,.022,w,4.056,n*2,[.782,2.899,3.661],0x5d6d74,charcoal,.088)
  curtain(b,g,0,5.156,.157,w,4.266,n*2,[.963,3.62],0x737889,rust,.085)
  for(let i=0;i<=n;i++){
    const x=d*(i-n*.5)
    if(i%3===0&&Math.abs(x)>1.37)b.cub(g,x,5.225,.266,.493,8.382,.578,pale,M.panel)
    b.cub(g,x,7.231,.463,.18,4.546,.444,rust,M.panel)
    if(i===n)continue
    b.cub(g,x+d/2,5.132,.349,d,.178,.429,oxide,M.metal)
    b.cub(g,x+d/2,9.326,.326,d,.16,.475,rust,M.metal)
  }
}

function stairEdge(ctx,g,w){
  const {b,site}=ctx
  stoneSteps(ctx,g.sub(0,5.337),w,2.818,deck+.057,7,-.057,0xb8b7b5)
  for(let i=1;i<=7;i++){
    const y=deck-(deck+.057)*(7-i)/7
    b.cub(g,0,y-.026,6.762-(i-1)*.402,w,.034,.034,0xd9dad8,M.granite)
  }
  b.cub(g,0,.002,6.836,w,.014,.204,0x7c7b76,M.gutter)
}

function plinth({site,b},g,w){
  b.cub(g,0,.458,1.983,w,1.203,3.975,0xbcbcb8,M.granite)
  b.floor(...point(g,0,deck,1.983),w,3.975,0xd1cfc5,g.a,M.tile)
  site.platform(...g(0,1.983),w,3.975,g.a,deck)
}

export function fourth(ctx){
  const {b,site}=ctx,{food:f}=site.westSide
  // The setback grows at the two ends of the bend. Overlap the adjoining
  // sidewalk slightly, below its surface and above the lawn.
  const apron=f.sub(4.388,6.311)
  const pad=site.plaza(...apron(),79.078,13.23,f.a,'stone')
  pad.draw=b=>b.floor(apron.x,-.053,apron.z,79.078,13.23,0xd1b3a6,f.a,M.paving)
  for(let x of [-27.363,32.36]){
    const g=f.sub(x,12)
    site.plaza(...g(),16.176,6.347,f.a,'red')
  }
  // The south end has a square stone surround to the large recessed
  // window. A lower two-storey glazed hall steps out at the north end.
  const center=f.sub(-6.28,-14.498)
  hall(ctx,center,55.328,29,4,'meal',{skip:[0,1,3],floor:4.974,color:pale,flat:true})
  const south=f.sub(-33.944,-14.507,-Math.PI/2)
  b.cub(south,0,11.403,.085,28.867,17.379,.238,pale,M.panel)
  curtain(b,south,1.932,5.672,.237,20.886,12.072,12,[1.136,2.394,4.122,5.367,6.882,8.33,10.257],0x7e8990,charcoal,.106)
  for(let s of [-1,1]){
    b.cub(south,1.936+s*11.518,11.64,.764,2.206,16.729,2.229,whiteTile,M.panel)
    b.cub(south,1.936,11.779+s*7.294,.759,23.44,2.476,2.251,whiteTile,M.panel)
  }
  for(let x of [-6.43,-3.004,.422,3.805,7.325,10.721]){
    b.cub(south,x,2.643,.589,.597,5.319,1.601,pale,M.panel)
  }
  curtain(b,south,1.81,.157,.231,22.4,4.258,16,[2.851,3.69],0x586464,charcoal)
  site.block(...south(0,.634),28.773,1.522,south.a,'wall',19.916)
  const front=f.sub(-6.28,0)
  plinth(ctx,front,55.329)
  tallGlass(ctx,front,55.179,23)
  b.cub(front,0,9.716,.665,55.825,.748,2.264,pale,M.panel)
  b.cub(front,0,9.307,.614,55.72,.078,2.29,alum,M.metal)
  b.cub(front,0,14.417,.188,55.389,10.302,.484,0xe7e6e1,M.panel)
  for(let j=0;j<17;j++){
    const x=3.102*(j-8)
    const g=front.sub(x,.541)
    curtain(b,g,0,10.143,.011,2.84,8.598,2,[3.454,4.155,4.852,7.943],0x7d8287,charcoal,.093)
    b.cub(g,0,14.338,.076,2.877,.963,.194,0xc2bcb5,M.panel)
    b.cub(g,-1.245,14.447,.463,.364,8.953,.828,j%3===2?oxide:0xb14945,M.panel,.13)
    b.cub(g,1.416,14.467,.526,.343,9.683,1.243,pale,M.panel)
  }
  b.cub(front,0,19.479,.742,55.851,1.212,2.631,pale,M.panel)
  b.cub(front,0,20.136,.811,56.055,.132,2.769,alum,M.metal)
  for(const s of [-1,1])b.cub(front,s*26.843,14.567,.847,2.024,10.131,2.129,pale,M.panel)
  stairEdge(ctx,front,26.671)
  for(const s of [-1,1]){
    const g=front.sub(s*20,0)
    for(let i=0;i<3;i++){
      const h=deck-.343*i,z=4.411+i*.878
      for(let k=-9;k<=9;k++)b.cub(g,k*.696,h*.5-.033,z,.693,h+.063,.913,(s+i+k)%2?0xaeaba4:0x868986,M.granite)
      b.cub(g,0,h,z,13.217,.052,.907,0xc5c3bf,M.granite)
      if(i===0)topiary(ctx,g.sub(0,z),h+.017,12.677,.825,.533,'dormant')
      site.block(...g(0,z),13.223,.876,g.a,'hedge',h+.427)
    }
  }
  // Recess in the long band above the glass doors.
  for(const s of [-1,1]){
    const q=front.sub(2.635*s,.699)
    b.cub(q,0,2.841,0,.451,3.747,.483,oxide,M.panel)
    site.block(...q(),.456,.489,q.a,'column',4.755)
    b.cub(front,s*.174,2.33,.287,.058,.936,.091,alum,M.metal)
    for(let j=0;j<9;j++)b.cub(q,j*.051-.207,2.947,.252,.018,3.32,.131,0x8c4539,M.metal,-.21)
    for(const h of [1.946,2.697])b.cub(front,s*.174,h,.222,.059,.071,.169,charcoal,M.metal)
    const door=front.sub(1.17*s,.159)
    b.face(door,0,2.513,0,2.317,2.875,0x44545b,M.curtain,2,1)
    for(let i=-1;i<=1;i++)b.cub(door,i*1.163,2.54,.027,.056,2.942,.061,charcoal,M.metal)
    b.cub(door,0,2.227,.061,2.32,.057,.042,0xc6cfcb,M.panel)
    b.cub(door,0,1.217,.059,2.32,.118,.061,alum,M.metal)
    const bush=front.sub(4.245*s,1.61)
    b.post(...bush(),deck,deck+.643,.339,0x8b8781,12,.493,M.granite)
    b.post(...bush(),deck+.583,deck+.687,.534,0xaaa598,12,.54,M.granite)
    topiary(ctx,bush,deck+.64,.88,.88,.702,'laurel')
    site.block(...bush(),.943,.941,bush.a,'hedge',deck+1.33)
  }
  b.cub(front,0,4.776,1.067,7.114,.856,2.509,oxide,M.panel)
  b.cub(front,0,4.277,1.082,7.06,.119,2.811,0xcac6bd,M.soffit)
  castLetter(b,front,0,4.801,2.461,4.163,.702,.079,'第四食堂',0xf4ebe0,0x754737,{size:49,space:.21})

  const end=f.sub(32.497,-11.87)
  solid(ctx,end,22.351,22.19,9.151,pale,M.panel)
  const north=end.sub(0,11.108)
  b.cub(north,-6.761,7.078,.122,8.88,3.882,.403,oxide,M.panel)
  for(let i=-30;i<=-7;i++)b.cub(north,i*.361,7.161,.429,.104,3.759,.413,i%2?rust:0xb2625d,M.metal,.231)
  b.cub(north,-6.741,5.334,.504,8.98,.467,1.526,oxide,M.panel)
  curtain(b,north,0,deck,.033,22.102,4.052,14,[.811,3.097],0x526468,alum)
  for(let i=-3;i<=3;i++)b.cub(north,i*3.136,3.07,.187,.104,4.162,.238,charcoal,M.panel)
  // The large lower flight splits at the landing. Glass doors sit on the
  // left. Four stainless rails climb the second flight on the right.
  b.cub(north,0,.452,3.899,22.315,1.203,7.83,0xbcbcb8,M.granite)
  b.floor(...point(north,0,deck,3.899),22.315,7.83,0xd1cfc5,north.a,M.tile)
  site.platform(...north(0,3.899),22.315,7.83,north.a,deck)
  stairEdge(ctx,north.sub(0,3.857),22.344)
  const wing=site.westSide.fourthRise=north.sub(4.074,0)
  const head=4.72,top=1.148,toe=6.812,run=toe-top
  stoneSteps(ctx,wing.sub(0,(top+toe)/2),11.187,run,head-deck,20,deck,0xb3b4b4)
  b.cub(wing,0,(head+deck)*.5,.588,11.187,head-deck,1.188,0xb3b4b4,M.granite)
  site.platform(...wing(0,.588),11.187,1.188,wing.a,head)
  for(let s of [-1,1]){
    const p=wing.sub(5.986*s,0)
    b.cub(p,0,4.67,3.413,.79,7.29,6.92,oxide,M.panel)
    b.cub(p,0,8.473,3.415,.865,.38,6.973,oxide,M.panel)
    site.block(...p(0,3.412),.797,6.917,p.a,'wall',8.654)
  }
  b.cub(wing,0,8.311,3.42,12.846,1.805,7.07,oxide,M.panel)
  b.cub(wing,0,7.419,3.49,11.174,.073,6.99,0xe2dfd4,M.soffit)
  site.block(...wing(0,3.432),11.74,6.919,wing.a,'ceiling',9.214,7.359)
  curtain(b,wing,0,head,.618,11.274,2.786,9,[.318,1.171,2.361],0x546068,alum,.064)
  site.block(...wing(0,.44),11.197,.542,wing.a,'wall',7.486)
  for(let j=-2;j<=2;j++){
    const x=2.649*j
    const p=(i,off)=>point(wing,x,deck+(head-deck)*i/20+off,toe-run*i/20)
    for(let i=0;i<=20;i+=4)b.rod(p(i,-.017),p(i,.976),.024,alum,7,.024,M.metal)
    for(const h of [.504,.987])b.rod(p(-.5,h),p(20.6,h),.032,alum,8,.032,M.metal)
    site.block(...wing(x,(toe+top)*.5),.059,run+.136,wing.a,'rail',head+.95)
  }
  rails(b,north.sub(-8.511,6.801),deck,4.33,4)
  site.block(...north(-8.511,6.801),4.347,.071,north.a,'rail',deck+1.07)
  b.cub(north,0,9.313,.123,22.664,.273,1.587,whiteTile,M.panel)
  const face=north.sub(11.193,-10.952,Math.PI/2)
  curtain(b,face,0,1.761,.022,20.819,5.944,13,[2.652,3.37],0x64717e,rust)
  for(let j=-10;j<=10;j++)b.cub(face,j*.989,4.677,.212,.171,6.731,.441,oxide,M.panel)
  const high=f.sub(21.421,-13.12,Math.PI/2)
  curtain(b,high,0,10.28,.035,22.221,8.222,14,[3.852,4.872],0x616a74,rust)
  rails(b,high.sub(0,1.68),9.294,20.131,15)
  for(let x of [-16.65,3.05,15.472]){
    const roof=center.sub(x,-2.19)
    b.cub(roof,0,20.528,0,7.618,.315,8.642,0x99a1a1,M.metal)
    b.floor(roof.x,20.719,roof.z,7.112,8.19,0x60727a,roof.a,M.curtain)
    for(let j=-3;j<=3;j++)b.cub(roof,j*1.151,20.763,0,.095,.085,8.241,alum,M.metal)
    for(let j=-3;j<=3;j++)b.cub(roof,0,20.76,j*1.356,7.164,.097,.085,alum,M.metal)
  }
  site.westSide.fourthPortal=front
}
