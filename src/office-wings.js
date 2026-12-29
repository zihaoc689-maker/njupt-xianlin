import {M} from './mesh.js'
import {serviceCenter as f} from './blocks.js'
import {place} from './details.js'
import {curtain,shades,stoneSteps,point} from './route-facade.js'
import {glazing} from './public-facade.js'
import {acUnit} from './facade.js'
import {lantern} from './pavilion.js'

const ivory=0xe0e1df,clad=0xdddeda,grey=0xa8acac,dark=0x67696a
const frame=0x697986,glaze=0x526775,alloy=0xa2a9ac
const quarter=Math.PI/2

function bay(b,g,wide=false){
  const w=wide?2.907:1.782
  b.cub(g,0,1.304,.064,w+.124,2.717,.137,0x676f76,M.metal)
  curtain(b,g,0,0,.144,w,2.601,wide?4:2,[1.926],glaze,frame,.058)
  b.cub(g,0,-.113,.164,w+.211,.149,.389,grey,M.granite)
  if(wide)shades(b,g,0,.163,.279,w-.061,16,.117,.047,0x777f7f)
}

function finBay(b,g){
  // Each blade is set back from the tile lip. The dark return and the
  // light folded front edge separate the blades even along the facade.
  for(let h of [3.996,8.236,12.481]){
    b.cub(g,0,h,.582,4.573,.46,1.221,clad,M.smallTile)
    b.cub(g,0,h-.236,.692,4.573,.025,.85,0x807d77,M.soffit)
    b.cub(g,0,h+.212,1.161,4.573,.083,.103,0xb0aea8,M.curb)
  }
  for(let j=0;j<4;j++){
    const x=-2.151+j*.409
    for(const y of [6.116,10.356]){
      b.cub(g,x,y,.781,.079,3.777,.66,j%2?0x828582:0x949693,M.metal)
      b.cub(g,x,y,1.127,.097,3.777,.043,0xebeae2,M.metal)
      for(const s of [-1,1]){
        b.cub(g,x,y+s*1.811,.367,.055,.064,.669,alloy,M.metal)
        b.cub(g,x,y+s*1.754,1.152,.034,.048,.017,dark,M.metal)
      }
    }
  }
  for(let y of [4.319,8.539]){
    curtain(b,g,.137,y+.331,.137,2.938,2.954,3,[.391,2.224],glaze,frame,.056)
    b.cub(g,.217,y+.283,.16,3.141,.129,.318,grey,M.granite)
    b.cub(g,1.917,y+1.661,.123,.07,3.921,.161,dark,M.metal)
  }
}
function grilleWing(ctx,g){
  const {b,site}=ctx
  for(let j=0;j<8;j++){
    const a=g.sub(-1.613+(j+.5)*4.573,.028),c=j>=5?0x959494:ivory
    place(ctx,'clinic:blades',a,0,finBay,215)
    b.cub(a,-1.776,1.871,.509,1.028,3.941,1.218,c,M.smallTile)
    b.cub(a,0,3.586,.515,4.573,.528,1.203,c,M.smallTile)
    b.cub(a,.518,3.311,.681,3.512,.047,.851,0x797775,M.soffit)
    b.cub(a,.423,.592,.056,3.733,1.594,.149,c,M.smallTile)
    b.cub(a,.416,1.029,.161,3.692,.234,.376,c,M.concrete)
    site.block(...a(-1.776,.509),1.028,1.218,g.a,'column',3.957)
    place(ctx,'clinic:screen',a.sub(.326,.109),1.351,(b,f)=>bay(b,f,true),165,1,.808,1)
    if(j!==3){
      const q=a.sub(-.399,.411)
      place(ctx,'ac',q,.612,acUnit,108)
      site.block(...q(),.866,.442,q.a,'prop',.919)
    }
    if(j%3===1)place(ctx,'ac',a.sub(1.362,.697),4.864,acUnit,108)
  }
  b.cub(g,34.769,2.036,.512,.371,4.311,1.077,grey,M.smallTile)
  site.block(...g(34.769,.551),.389,1.11,g.a,'column',4.113)
  // A narrow stair window marks the change of tile colour at the join.
  b.cub(g,-2.927,6.48,.619,2.628,13.162,1.371,0x848687,M.smallTile)
  curtain(b,g,-1.875,6.059,1.326,.424,6.174,1,[1.604,2.436,4.105,5.529],glaze,alloy)
  b.cub(g,-2.512,3.706,1.337,3.389,.719,.278,0x818486,M.panel)
  site.block(...g(-2.928,.669),2.683,1.426,g.a,'wall',13.037)
}

function security(ctx,g){
  const {b,site}=ctx
  const door=g.sub(-7.457,.328)
  const h=.362
  b.cub(door,0,1.996,-.079,6.151,4.138,.619,ivory,M.smallTile)
  // Two separate door banks, each with a transom and stainless pulls.
  // A narrow pier clad in the same small tiles separates the two pairs.
  b.cub(door,0,2.088,.315,.417,3.465,.265,clad,M.smallTile)
  for(let s of [-1,1]){
    const q=door.sub(s*1.388,.287)
    curtain(b,q,0,h,.032,2.319,3.103,4,[.177,2.294],0x5d666a,0x68645b,.049)
    b.cub(q,0,h+.922,.094,2.275,.053,.023,0x28394e,M.panel)
    for(let a of [-1,1]){
      b.post(...q(a*.104,.239),h+.691,h+1.779,.022,alloy,8,.022,M.metal)
      for(let y of [h+.751,h+1.711])b.cub(q,a*.104,y,.162,.031,.041,.154,alloy,M.metal)
    }
    b.cub(q,0,3.632,.106,2.366,.327,.193,0x867961,M.panel)
    for(let i=0;i<4;i++)b.cub(q,0,3.516+.075*i,.206,2.347,.012,.02,0x4b4339,M.metal)
  }
  b.face(g,-2.928,6.547,1.309,2.479,12.933,0x8a8683,M.flutedMetal,58,4)
  b.cub(door,0,.088,1.196,6.179,.549,2.245,0xbbbdbe,M.granite)
  site.platform(...door(0,1.196),6.213,2.253,door.a,h)
  site.block(...door(),6.186,.837,door.a,'wall',3.98)
  stoneSteps(ctx,door.sub(0,2.835),6.154,1.062,h+.047,3,-.047)
  const width=6.792
  ctx.clear.cub(door,0,4.031,1.829,width,.041,3.631,0x9ca09a,M.clear)
  b.cub(door,0,4.03,3.644,width+.051,.052,.027,0x767772,M.metal)
  for(let j=-3;j<=3;j++){
    b.cub(door,j*1.118,3.874,1.793,.119,.207,3.631,0x858a8c,M.metal)
    b.cub(door,j*1.118,3.985,1.782,.163,.042,3.618,alloy,M.metal)
    b.near(71,()=>{
      for(let z of [.472,1.837,3.485])for(let s of [-1,1]){
        if(Math.abs(j*1.118+s*.131)>3.358)continue
        const x=j*1.118+s*.131
        b.rod(point(door,j*1.118,3.931,z),point(door,x,4.001,z),.021,dark,6,.019,M.metal)
        b.post(...door(x,z),3.965,4.081,.022,dark,8,.024,M.metal)
        b.post(...door(x,z),3.992,4.014,.044,alloy,8,.045,M.metal)
        b.post(...door(x,z),4.045,4.063,.043,dark,8,.042,M.metal)
      }
    })
  }
  for(let s of [-1,1]){
    const glow=door.sub(s*1.689,2.214,.267)
    place(ctx,'lantern',glow,3.316,lantern,97,1.578,1.033,1.561)
    for(const sign of [-1,1]){
      const ribbon=glow.sub(0,0,sign*.37)
      b.label(ribbon,0,3.342,.428,.173,.168,sign<0?'平':'安','#f2c971',{size:32,bold:600})
    }
    b.cub(door,s*2.781,1.927,.233,.573,3.854,.354,clad,M.smallTile)
  }
  site.block(...door(0,1.796),width,3.617,door.a,'canopy',4.106,3.753)
  const plaque=door.sub(2.872,.56,.182)
  b.cub(plaque,0,3.137,0,.593,.59,.136,0xe5dbb9,M.metal)
  b.face(plaque,0,2.997,.077,.536,.279,0x243452,M.panel)
  b.label(plaque,0,3.049,.086,.455,.125,'保卫处',0xebeae6,{size:29,space:.09})
  b.face(plaque,0,2.929,.083,.372,.017,0xb7b9bc)
  for(let [r,c] of [[.089,0x2d3542],[.061,0xb19952],[.037,0x922e34]])b.rod(point(plaque,0,3.269,.106-r*.38),point(plaque,0,3.269,.113-r*.38),r,c,11,r,M.metal)
  site.services.security=door
  site.lights.push({x:door.x,z:door.z,r:7.46,y:3.626})
}

function administration(ctx,g){
  const {b}=ctx
  for(let i=0;i<8;i++){
    const x=-36.164+i*4.061
    for(let k=0;k<3;k++){
      if(k===0&&x> -11.149)continue
      const p=g.sub(x,.057)
      place(ctx,'clinic:casement',p,1.024+k*4.024,bay,178,k===0?.774:1,1,1)
      if(k>0&&i%3!==0)place(ctx,'ac',p.sub(0,.479),k*4.024+.499,acUnit,108,.882,.913,1)
    }
    const a=g.sub(x+1.496,.375)
    for(let y of [4.213,4.624,12.427])b.cub(a,0,y,.002,.128,.066,.874,dark,M.metal)
    if(i!==6)b.cub(a,0,8.327,-.086,.081,8.019,.086,alloy,M.metal)
    if(i%2===0)for(let j=0;j<3;j++)b.cub(a,j*.243,8.398,.219,.102,8.311,1.307,ivory,M.smallTile)
  }
  for(let y of [4.08,12.528])b.cub(g,-21.876,y,.539,36.532,.607,1.358,tile,M.smallTile)
}

function westEdge(ctx){
  const {b,site}=ctx,g=f.sub(-38.276,0,-quarter)
  b.cub(g,2.736,4.113,1.112,25.874,.223,2.507,0xc8c9c7,M.soffit)
  b.cub(g,3.103,4.481,2.318,26.962,.787,.184,ivory,M.smallTile)
  b.cub(g,3.103,8.781,1.781,26.961,8.604,.13,clad,M.smallTile)
  site.block(...g(3.09,1.196),26.98,2.414,g.a,'canopy',4.73,3.991)
  for(let i=0;i<7;i++){
    const x=-8.515+3.861*i,q=g.sub(x,.996)
    for(let y of [5.088,9.214])place(ctx,'clinic:casement',g.sub(x,1.838),y,bay,178)
    b.post(...q(),3.927,4.014,.143,alloy,11,.123,M.metal)
    b.post(...q(),3.91,3.932,.113,0xfeedcd,11,.13,M.light)
    if(i<3)place(ctx,'clinic:screen',g.sub(x,.114),1.01,(b,f)=>bay(b,f,true),165)
  }
  b.cub(g,7.296,.059,1.032,17.604,.457,2.132,0xb1b1ae,M.granite)
  site.platform(...g(7.296,1.049),17.613,2.129,g.a,.287)
  stoneSteps(ctx,g.sub(7.296,2.477),17.614,.737,.334,2,-.047)
  b.cub(g,6.247,1.848,.059,3.996,3.287,.058,dark,M.panel)
  b.cub(g,6.247,1.888,.119,3.844,3.177,.084,0x838284,M.metal)
  for(let x of [4.238,6.247,8.251])b.cub(g,x,1.891,.172,.036,3.237,.071,grey,M.metal)
  for(let s of [-1,1]){
    b.cub(g,6.247+s*.193,1.503,.217,.043,.547,.072,steel,M.metal)
    const door=g.sub(6.234+s*3.312,.059)
    glazing(ctx,door,1.039,.29,2.931,2,2,1,glaze,grey)
    b.cub(door,.811,2.862,.14,.449,.324,.056,0xbcb39a,M.metal)
  }
  site.lights.push({x:g.x,z:g.z,y:3.783,r:8.681})
}
const tile=0xe1e2df,steel=0x6b7070

// The clinic and administration wings present two charcoal stair towers
// to the service drive. The lower service door and the far return open
// from the upper ends of the two paths through the planted embankment.
function serviceDoor(ctx,g,y){
  const {b,site}=ctx
  b.cub(g,0,y+1.276,.138,1.921,2.641,.281,0x494e4e,M.metal)
  glazing(ctx,g.sub(0,.294),1.704,y+.067,2.624,2,2,1,0x53636c,alloy)
  for(let s of [-1,1]){
    b.cub(g,.433*s,y+.525,.356,.791,.887,.055,0x858983,M.panel)
    b.cub(g,.433*s,y+1.413,.38,.229,.099,.028,0xeee9d9)
    b.cub(g,.986*s,y+1.373,.175,.066,2.78,.363,alloy,M.metal)
  }
  b.cub(g,0,y+2.748,.285,2.164,.117,.685,alloy,M.metal)
  b.cub(g,0,y+.036,.349,2.078,.092,.848,grey,M.granite)
  site.block(...g(0,.218),2.048,.424,g.a,'wall',y+2.707)
}

function stairTower(ctx,x,z,w,h,west){
  const {b,site}=ctx
  const g=f.sub(x,z,Math.PI)
  const tile=west?0x69686c:0x71757e
  // The western sleeve wraps the overhanging storeys. Leave the
  // existing portico clear below them.
  const lower=west?1.801:0
  b.cub(g,-lower/2,1.995,.114,w-lower,4.255,.257,tile,M.smallTile)
  b.cub(g,0,(h+4.122)/2,.133,w,h-4.122,.273,tile,M.smallTile)
  site.block(...g(-lower/2,.121),w-lower,.253,g.a,'wall',h)
  const depth=west?4.061:6.731
  const roof=west?12.946:9.389
  b.cub(g,0,(h+roof)/2,-depth/2,w,h-roof,depth,tile,M.smallTile)
  b.cub(g,0,h+.054,-depth/2+.165,w+.149,.154,depth+.652,grey,M.metal)
  const first=west?1.413:1.58
  for(let s of [-1,0,1]){
    const q=g.sub(s*.954,.296)
    curtain(b,q,0,first,.036,.782,h-first-1.043,1,
      Array.from({length:west?10:8},(_,i)=>(i+1)*(h-first-1.043)/(west?11:9)),
      0x6a818c,0x474b4d,.043)
    shades(b,q,0,first+.147,.162,.759,6,.087,.156,0x635f5e)
    b.cub(q,.426,(h+first-1.04)/2,.124,.075,h-first-.939,.309,west?0x828381:grey,M.metal)
    b.cub(q,0,h-1.021,.115,.945,.109,.257,dark,M.metal)
  }
  if(!west)return
  const d=g.sub(-3.89,.267)
  serviceDoor(ctx,d,1.271)
  b.cub(g,-4.9,11.967,.311,1.914,.743,.138,0xd3d0c5,M.concrete)
  site.services.rear=d
}
function rearOffice(ctx){
  const {b,site}=ctx
  const g=f.sub(-20.584,-10.352,Math.PI)
  stairTower(ctx,-34.746,-10.352,10.642,16.169,true)
  stairTower(ctx,3.331,-14.132,10.192,13.457,false)
  // The strip of narrow silver sun fins changes spacing at the transom.
  b.cub(g,0,9.334,.094,17.833,7.802,.215,0xb7b9b9,M.smallTile)
  b.cub(g,0,13.288,.278,17.961,.257,.787,0xdfe0dc,M.smallTile)
  for(let i=0;i<5;i++){
    const x=(i-2)*3.534
    const a=g.sub(x,.273)
    for(let j=0;j<2;j++){
      const y=j?9.561:5.919
      curtain(b,a,-.327,y,.028,2.322,j?3.137:2.647,3,[.65,1.994],glaze,frame,.06)
      const n=(i+j)%3===0?5:3
      for(let k=0;k<n;k++){
        const u=1.389+.286*(k-(n-1)/2)-(n===5?.238:0)
        b.cub(a,u,y+1.27,.274,.089,j?3.99:3.473,.663,ivory,M.metal,-.138)
      }
    }
    if(i===0||i===4){
      place(ctx,'clinic:screen',a.sub(.293,-.225),1.806,(b,f)=>bay(b,f,true),165,.742,.791,1)
    }
  }
  for(let y of [5.371,9.184]){
    b.cub(g,0,y,.311,17.886,.211,.751,0xaaa9a7,M.smallTile)
    b.cub(g,0,y+.091,.654,17.886,.049,.162,alloy,M.metal)
  }
  for(let j=0;j<4;j++)for(let y of [6.063,9.242]){
    place(ctx,'clinic:casement',f.sub(-11.641,-8.818+j*2.549,quarter),y,bay,178,.814,.94,1)
  }
  const wing=f.sub(-1.765,-7.323,-quarter)
  b.cub(wing,0,11.183,-5.063,13.619,3.982,10.126,clad,M.smallTile)
  b.cub(wing,0,13.193,-5.067,13.847,.19,10.29,ivory,M.metal)
  for(let j=0;j<4;j++)for(let k=0;k<3;k++){
    const a=wing.sub(5.012-j*3.165,.053),y=2.126+3.713*k
    place(ctx,'clinic:casement',a,y,bay,178,j===0?1.327:.667,1,1)
    if((k+j)%5===3)b.cub(a,0,y+1.015,.313,1.209,.107,.466,grey,M.metal)
  }
  for(let i=0;i<3;i++){
    const q=f.sub(8.439,-12.277+i*4.348,quarter)
    place(ctx,'clinic:casement',q,9.998,bay,178)
  }
  const door=f.sub(-6.668,.285,Math.PI)
  serviceDoor(ctx,door,1.271)
  site.services.courtDoor=door
}

function returns(ctx){
  rearOffice(ctx)
  for(let [x,z,w,n,s] of [[-6.713,.299,9.81,3,3],[19.928,-14.132,23.039,6,2]]){
    const g=f.sub(x,z,Math.PI)
    for(let k=0;k<n;k++){
      const u=(k+.5-n/2)*w/n
      for(let j=0;j<s;j++){
        if(x<0&&!j)continue
        const y=(x<0?1.13:1.926)+j*3.815
        place(ctx,'clinic:casement',g.sub(u,.052),y,bay,178)
        if(k%3===0)place(ctx,'ac',g.sub(u+1.436,.371),y+.513,acUnit,108)
      }
    }
    for(let h=1;h<s;h++)ctx.b.cub(g,0,h*4.103,.213,w,.266,.487,ivory,M.smallTile)
  }
}

export function officeWings(ctx){
  const g=f.sub(0,16.544)
  grilleWing(ctx,g)
  administration(ctx,g)
  security(ctx,g)
  westEdge(ctx)
  returns(ctx)
}
