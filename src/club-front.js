import {M} from './mesh.js'
import {activities as f,clubEntry as door} from './blocks.js'
import {solid,kai} from './architecture.js'
import {curtain,shades,stoneSteps,alloy} from './route-facade.js'
import {glazing} from './public-facade.js'
import {fence,tile,band,frame,dark,glass,trimRoof,vent} from './activity-parts.js'
import {place} from './details.js'
import {acUnit} from './facade.js'

const quarter=Math.PI*.5,gold=0xc49a6b
// The base is printed on the inside of the door glass. The external jamb
// and canopy, the horizontal locks and the curtain grid remain separate.
function doorway(ctx){
  const {b,site}=ctx,g=door,h=.537,w=18.765
  const rails=[2.693,3.792,5.714,7.507,9.219,11.098,13.013,14.656]
  b.cub(g,0,8.496,.032,w+.62,16.942,.22,0x45515a,M.panel)
  curtain(b,g,0,h,.169,w,16.112,10,rails,0x748695,frame,.087)
  for(let a of [5.714,11.098,16.112])b.cub(g,0,a+h,.282,w+.189,.137,.178,frame,M.metal)
  const L=8.365
  b.cub(g,0,6.576,1.122,L+.07,.423,1.942,gold,M.metal)
  b.cub(g,0,6.301,1.065,L-.848,.124,1.757,0x5d4f48,M.soffit)
  for(let s of [-1,1]){
    b.cub(g,4.007*s,3.562,1.122,.426,6.089,1.942,gold,M.metal)
    b.cub(g,3.801*s,3.342,1.044,.052,5.711,1.757,0x6d5143,M.metal)
    b.cub(g,4.011*s,1.759,2.101,.427,.031,.061,0x87705c,M.metal)
    b.cub(g,4.011*s,4.514,2.101,.427,.024,.061,0x87705c,M.metal)
    site.block(...g(4.01*s,1.121),.422,1.95,g.a,'column',6.628)
    for(let i=0;i<3;i++)b.post(...g(s*(.687+1.15*i),1.318),6.219,6.24,.086,0xffe0ad,10,.086,M.light)
  }
  site.block(...g(0,1.122),8.421,1.93,g.a,'canopy',6.791,6.226)
  glazing(ctx,g.sub(0,.343),7.353,h,2.856,8,2,3,0x48657a,frame)
  const banner=b.atlas.draw('dragon-lion-gold',684,151,(p,w,h)=>{
    p.fillStyle='#efe0ae';p.textAlign='center';p.textBaseline='middle'
    p.font='bold 44px '+kai
    p.fillText('中华优秀传统文化传承基地',w/2,48,w-42)
    p.font='bold 25px '+kai
    p.letterSpacing='7px'
    p.fillText('中华龙狮舞',w/2+4,108)
    p.strokeStyle='#e4d1a2';p.lineWidth=2
    for(let s of [-1,1]){
      p.beginPath();p.moveTo(w/2+101*s,109);p.lineTo(w/2+151*s,109);p.lineTo(w/2+155*s,102);p.lineTo(w/2+174*s,102);p.lineTo(w/2+171*s,109);p.lineTo(w/2+211*s,109);p.stroke()
    }
  })
  b.face(g,0,4.481,.363,7.272,1.669,0xffffff,M.sign,1,1,banner)
  const pattern=b.atlas.draw('dragon-cloud',294,108,(p,w,h)=>{
    p.lineWidth=1.33;p.strokeStyle='#c5b792'
    for(let j=0;j<7;j++){
      const y=j===0?51:25+51*((j+1)%2)
      for(let k=1;k<8;k++){
        p.beginPath()
        p.arc(9+46*j,y,k*4.12,-2,3.18);p.bezierCurveTo(7+46*j-k*8,y-16,46*j-19,y+37,46*j-72,y+9)
        p.stroke()
      }
    }
  })
  for(let s of [-1,1]){
    b.face(g,s*6.789,4.959,.359,5.023,1.814,0xb6aa92,M.sign,1,1,pattern)
    b.cub(g,s*9.244,2.313,.297,.163,.729,.157,dark,M.metal)
    b.face(g,s*9.244,2.313,.379,.083,.585,0xffedbe,M.light)
    for(let j=0;j<11;j++)b.cub(g,s*(4.363+j*.418),1.648,.311,.291,.043,.022,0xc2cbd1,M.panel)
  }
  b.cub(g,0,.156,1.796,18.583,.761,3.671,0xb5b6b3,M.granite)
  site.platform(...g(0,1.796),18.574,3.672,g.a,h)
  stoneSteps(ctx,g.sub(0,4.282),18.594,1.317,h+.047,4,-.047,0xb1b1ae)
  site.lights.push({x:g.x,z:g.z,y:5.877,r:11.422})
}

function stairsPier(ctx,s){
  const {b}=ctx
  const g=door.sub(12.171*s,2.298)
  solid(ctx,g.sub(0,-1.401),5.583,2.853,17.831,tile,M.smallTile)
  for(let d of [-1,1]){
    const q=g.sub(1.044*d,.047)
    for(let j=0;j<3;j++){
      const y=2.26+j*4.973
      b.cub(q,0,y+2.103,.01,1.651,4.311,.039,dark,M.panel)
      b.face(q,0,y+2.093,.036,1.551,4.157,0xa7b7c2,M.glassBrick,7,17)
    }
    vent(ctx,q.sub(0,.053),1.43,1.219,.998)
  }
  b.cub(g,0,8.946,.204,.339,17.967,.493,tile,M.smallTile)
  b.cub(g,0,17.881,-.923,5.842,.286,2.973,band,M.granite)
}

function terraces(ctx,s){
  const {b,site}=ctx
  const g=door.sub(s*20.744,.316)
  for(let i=0;i<3;i++){
    const y=i*5.389
    glazing(ctx,g.sub(0,.108),10.653,y+.329,4.726,8,3,i?0:2,glass,frame)
    b.cub(g,0,y+.193,1.738,11.982,.538,3.581,tile,M.smallTile)
    b.cub(g,0,y+.032,1.816,11.691,.183,3.632,band,M.soffit)
    if(i)fence(ctx,g.sub(0,3.444),11.44,y+.462)
    else {
      site.platform(...g(0,1.714),11.949,3.572,g.a,.464)
      stoneSteps(ctx,g.sub(0,4.151),5.482,1.314,.511,4,-.047)
      for(let side of [-1,1])fence(ctx,g.sub(side*4.227,3.487),2.946,.454,1.059,true)
    }
  }
  b.cub(g,0,16.676,1.847,11.948,1.551,3.995,tile,M.smallTile)
  for(let x of [-5.528,5.528]){
    b.cub(g,x,8.527,3.203,.549,17.391,.74,tile,M.smallTile)
    site.block(...g(x,3.19),.566,.777,g.a,'column',17.413)
  }
  b.cub(g,5.911*s,8.883,1.584,1.139,17.916,3.93,tile,M.smallTile)
  site.block(...g(5.911*s,1.612),1.144,3.913,g.a,'wall',17.849)
  site.block(...g(0,1.738),11.987,3.588,g.a,'canopy',17.727,5.209)
}

// Eastern office wing, twin glass-brick service towers, and the secondary
// northern porch beside the gold theatre sign, visible from the junction.
export function clubFront(ctx){
  const {site,b}=ctx,g=door
  site.activity.front=g
  const main=f.sub(59.186,7.974)
  solid(ctx,main,14.686,64.452,17.192,tile,M.smallTile)
  trimRoof(b,main,14.686,64.451,17.188)
  site.plaza(...g(0,4.318),66.214,8.516,g.a,'slab')
  site.plaza(...f(59.751,-32.074),24.617,25.441,f.a,'slab')
  doorway(ctx)
  for(let s of [-1,1]){
    stairsPier(ctx,s)
    terraces(ctx,s)
  }
  for(let y of [1.343,6.528,11.818]){
    curtain(b,g,30.318,y,.075,5.634,3.78,5,[.724,2.767],glass,frame)
    shades(b,g,30.319,y+1.4,.299,5.654,8,.32,.317,alloy)
  }
  const end=f.sub(59.183,-24.253,Math.PI)
  for(let j=0;j<3;j++){
    const y=j*5.445
    glazing(ctx,end.sub(0,.126),14.521,y+.247,4.789,9,3,2)
    b.cub(end,0,y+5.119,.749,14.694,.596,1.719,tile,M.smallTile)
    for(let i=0;i<5;i++)b.cub(end,0,y+4.711+.08*i,.859,14.633,.071,1.823,alloy,M.metal)
  }
  const canopy=end.sub(1.683,3.694)
  b.cub(canopy,0,6.857,0,10.321,.32,7.617,0x997952,M.metal)
  site.block(...canopy(),10.345,7.635,end.a,'canopy',7.015,6.683)
  for(let u of [-3.721,0,3.721]){
    b.cub(canopy,u,3.335,3.462,.27,6.857,.266,gold,M.metal)
    site.pole(...canopy(u,3.462),.195,'column',6.864)
  }
  for(let side of [-1,1]){
    for(let j=0;j<3;j++)b.post(...end(6.328*side,.883),.04+j*5.43,5.444+j*5.43,.361,0xbbbdc0,12,.355,M.metal)
    site.pole(...end(6.328*side,.883),.365,'column',16.464)
  }
  b.cub(end,0,.546,5.697,14.054,1.271,11.676,0xc0bebb,M.granite)
  site.platform(...end(0,5.697),14.05,11.697,end.a,1.181)
  stoneSteps(ctx,end.sub(0,12.98),14.056,2.906,1.228,8,-.047)
  for(let s of [-1,1]){
    const guard=end.sub(7.149*s,5.757,quarter)
    b.cub(guard,0,.573,0,11.899,1.433,.243,tile,M.smallTile)
    fence(ctx,guard,11.901,1.263,.931,true)
    const t=end.sub(7.103*s,12.975)
    for(let j=0;j<8;j++){
      const h=(8-j)*.154+.169
      b.cub(t,0,h*.5-.074,(j-3.5)*.365,.243,h+.115,.374,band,M.granite)
    }
    site.block(...t(),.263,2.978,t.a,'rail',1.288)
  }
  const ret=f.sub(51.841,16.628,-quarter)
  for(let j=0;j<3;j++)curtain(b,ret,0,.801+j*5.161,.086,14.317,3.451,9,[.752,2.611],glass,frame)
  const south=f.sub(59.184,40.211)
  for(let j=0;j<3;j++){
    curtain(b,south,0,.993+j*5.277,.031,12.975,3.189,8,[1.981],glass,frame)
    place(ctx,'ac',south.sub(4.237,.327),.276+5.279*j,acUnit,111)
  }
}
