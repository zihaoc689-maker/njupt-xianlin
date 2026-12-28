import {shopLight,shopGlow} from './arcade-light.js'
import {lit} from './shop-graphics.js'
import {sideCounter} from './side-counter.js'
import {M} from './mesh.js'
import {diningTwo as f} from './blocks.js'
import {hall,kai,solid} from './architecture.js'
import {castLetter} from './lettering.js'
import {canteenHall,plantPot} from './interior.js'
import {border} from './topiary.js'
import {alloy,bulletin,curtain,gasket,landing,point,shades,stoneSteps,whiteTile} from './route-facade.js'

const g=f.sub(0,21.35),edge=0xe6e7e8,pearl=0xd1d3d4,concrete=0xe7e6e1,steel=0x868f96
function wings(ctx,s){
  const {b,site}=ctx,h=f.sub(s*32.5,0),p=h.sub(0,21.35)
  hall(ctx,h,35.16,42.7,3,'meal',{flat:true,skip:s<0?[0,3]:[0,1],color:0xe6e5dd,accent:0xc0bfb8})
  const pitch=32/5
  for(let j=0;j<5;j++){
    const x=(j-2)*pitch
    for(let i=0;i<3;i++){
      const y=i*4.55
      if(!i&&j===2){
        curtain(b,p,x,.11,.178,5.411,3.787,6,[1.095,2.801],0x40595d)
        b.cub(p,x,3.642,1.362,6.391,.346,2.863,steel,M.soffit)
        b.cub(p,x,3.767,2.781,6.48,.536,.207,pearl,M.metal)
        b.label(p,x,3.762,2.898,1.896,.397,s>0?'学生社区':'风味餐厅',0x233c4a,{size:29})
        continue
      }
      curtain(b,p,x,y+.691,.187,5.697,3.092,5,[.914,2.311],0x6b8391,alloy)
      b.cub(p,x,y+.382,.431,6.398,.775,.956,concrete,M.limestone)
      b.cub(p,x,y+4.147,.521,6.398,.886,1.11,concrete,M.limestone)
      b.cub(p,x,y+3.723,.669,6.398,.194,1.461,edge,M.concrete)
      if(j===2||i===2)shades(b,p,x,y+3.119,.678,5.812,3,.196,.453,pearl)
    }
  }
  for(let i=0;i<=5;i++){
    const x=(i-2.5)*pitch
    b.cub(p,x,6.827,.627,.617,13.933,1.408,concrete,M.limestone)
    b.cub(p,x,.473,.641,.651,1.143,1.419,0x8b8a82,M.granite)
    site.block(...p(x,.663),.648,1.369,p.a,'column',13.86)
  }
  b.cub(g,17.83*s,7.73,1.446,5.046,15.792,3.331,whiteTile,M.limestone)
  b.cub(g,17.846*s,15.661,1.587,5.127,.134,3.724,0xc9ccce,M.metal)
  b.cub(g,17.807*s,1.474,3.131,2.956,2.913,.107,0x818585,M.metal)
  for(let i=0;i<3;i++){
    const x=17.817*s+(i-1)*.921
    b.cub(g,x,1.426,3.204,.872,2.693,.123,0xa2a8a9,M.metal)
    b.cub(g,x-.267,1.136,3.289,.055,.306,.043,gasket,M.metal)
    shades(b,g,x,.214,3.277,.742,5,.088,.085,steel)
  }
  shades(b,g,17.821*s,3.094,3.169,3.241,6,.144,.314,alloy)
  site.block(...g(17.83*s,1.454),5.073,3.393,g.a,'wall',15.71)
  // Recess between the side stair and serving wing.
  b.cub(p,16.908*s,6.836,.397,1.363,13.783,1.052,concrete,M.limestone)
  b.cub(p,0,13.884,1.06,35.245,.563,2.557,whiteTile,M.concrete)
  b.cub(p,0,14.176,1.107,35.283,.112,2.659,edge,M.metal)
}

function atrium(ctx,leaf){
  const {b,site}=ctx
  canteenHall(ctx,g.sub(0,-12.5))
  solid(ctx,f.sub(0,-12.51),29.99,17.74,4.66)
  hall(ctx,f,30,42.9,2,'meal',{y:4.7,color:0xe1e1db,flat:true,skip:[0]})
  leaf(ctx,g,6.4,3.421)
  for(let s of [-1,1]){
    curtain(b,g,s*9.216,.236,.408,11.929,4.399,8,[.952,1.46,2.68,3.37,3.971],0x425161,alloy)
    b.cub(g,s*9.223,.117,.36,12.157,.32,.811,0x88877f,M.granite)
    plantPot(ctx,g.sub(s*9.393,1.261),.158)
    for(let j=0;j<4;j++){
      const x=s*(3.667+j*1.009)
      b.cub(g,x,1.544,.683,.995,2.731,.163,0xc6bfb6,M.metal)
      b.cub(g,x,1.871,.771,.359,.638,.033,gasket,M.metal)
      b.face(g,x,1.874,.797,.302,.564,0x384c51,M.curtain)
      b.cub(g,x-s*.344,1.23,.818,.032,.498,.045,alloy,M.metal)
    }
    b.cub(g,s*3.556,1.812,.356,.478,3.783,.92,alloy,M.metal)
    b.cub(g,s*7.419,3.971,2.352,.662,8.003,.637,pearl,M.panel)
    b.cub(g,s*7.421,4.682,1.331,.679,9.419,2.644,pearl,M.panel)
    site.block(...g(s*7.419,1.357),.68,2.651,g.a,'column',9.397)
  }
  b.cub(g,0,4.141,.371,6.918,1.353,.211,gasket,M.metal)
  curtain(b,g,0,3.484,.492,6.483,1.271,5,[.613],0x456875)
  curtain(b,g,0,4.603,.483,30.238,9.886,20,[.765,1.853,2.939,4.022,5.241,6.033,8.111,9.263],0x9aaebe,pearl,.069)
  // Seven repeating bays, silver mullion caps, recessed horizontal shades
  // and a band of much deeper ribs projecting beyond the upper glass.
  for(let j=-3;j<=3;j++){
    const x=j*5.028
    b.cub(g,x,9.361,.934,.193,10.745,1.124,pearl,M.metal)
    b.cub(g,x,9.355,1.489,.086,10.754,.091,edge,M.metal)
    if(Math.abs(j)>=2){
      b.cub(g,x,2.416,.746,.204,4.78,.816,pearl,M.metal)
      site.block(...g(x,.749),.217,.871,g.a,'column',4.847)
    }
    if(j===3)continue
    const u=x+2.514
    shades(b,g,u,8.689,.946,4.831,4,.561,.932,edge)
    for(let i=-1;i<=1;i++)b.cub(g,u+i*1.392,9.553,1.193,.042,2.513,.052,steel,M.metal)
    for(let i=0;i<4;i++){
      const dx=u+(i-1.5)*1.256
      b.cub(g,dx,14.416,1.939,.338,.536,3.709,pearl,M.metal)
      b.cub(g,dx,14.592,1.944,.372,.115,3.743,edge,M.metal)
    }
  }
  b.cub(g,0,14.424,.245,30.361,.831,.922,steel,M.concrete)
  b.cub(g,0,14.8,2.088,31.34,.303,4.863,pearl,M.metal)
  b.cub(g,0,15.609,4.334,41.61,1.476,.761,whiteTile,M.limestone)
  b.cub(g,0,16.406,4.304,41.762,.162,.939,pearl,M.metal)
  b.cub(g,0,15.417,1.468,41.475,1.108,5.371,concrete,M.concrete)
  b.cub(g,0,5.06,2.662,15.527,.334,5.237,steel,M.soffit)
  b.cub(g,0,5.171,5.211,15.716,.735,.378,0x898e95,M.panel)
  b.cub(g,0,5.619,5.224,15.799,.277,.476,pearl,M.metal)
  b.cub(g,0,4.825,4.964,15.581,.136,1.037,alloy,M.metal)
  for(let s of [-1,1]){
    b.cub(g,s*7.564,5.197,2.794,.481,.979,5.241,0x8e969c,M.panel)
    b.cub(g,s*7.463,5.052,4.853,.514,10.238,.736,pearl,M.panel)
    b.cub(g,s*7.472,7.798,2.934,.519,4.738,3.817,0xc6cccf,M.panel)
    b.cub(g,s*7.466,2.368,5.208,.441,4.827,.074,edge,M.metal)
    site.block(...g(s*7.474,4.833),.527,.756,g.a,'column',10.17)
    for(let i=0;i<6;i++)b.cub(g,s*7.463,.742+i*.74,5.259,.472,.019,.018,steel,M.metal)
  }
  for(let j=-3;j<=3;j++){
    const x=j*2.091
    b.cub(g,x,4.859,2.821,.07,.083,4.493,alloy,M.metal)
    b.cub(g,x+.601,5.992,5.08,.08,.547,.08,alloy,M.metal)
    for(let z of [2.717,4.138])b.cub(g,x+.643,4.843,z,.544,.112,.305,0xfff0cf,M.light)
  }
  b.cub(g,0,6.169,5.166,13,.062,.091,steel,M.metal)
  castLetter(b,g,0,6.558,5.384,12.418,1.956,.237,'第二食堂',0xfffcf8,0x74797c,{font:kai,size:75,space:.477})
  site.block(...g(0,2.782),15.71,5.212,g.a,'canopy',5.743,4.72)
  site.lights.push({x:g.x,z:g.z,r:10.3})
}

function forecourt(ctx){
  const {b,site}=ctx
  site.plaza(...g(0,3.775),101.9,8.58,f.a,'stone')
  site.plaza(...g(0,16.936),23.98,23.002,f.a,'stone')
  site.plaza(...g(0,11.524),35.27,12.973,f.a,'stone')
  stoneSteps(ctx,g.sub(0,6.018),29.981,1.331,.317,3)
  landing(ctx,g.sub(0,2.707),29.983,5.297,.257,.04)
  for(let j=1;j<4;j++){
    const z=j*5.354+4.223
    b.cub(g,0,-.052,z,23.729,.017,.441,0x999c9c,M.granite)
    for(let i=-3;i<=3;i++)b.cub(g,i*3.622,-.05,z,.342,.022,.552,0x70767a,M.granite)
  }
  for(let s of [-1,1]){
    const x=s*13.344
    b.cub(g,s*10.852,-.049,16.932,.321,.014,20.226,0x929496,M.granite)
    b.cub(g,s*11.322,-.05,16.932,.104,.017,20.228,0x686d72,M.granite)
    for(let j=0;j<4;j++){
      const z=8.691+j*4.91
      b.cub(g,10.847*s,-.04,z,.914,.013,.911,0x777975,M.granite)
      b.cub(g,10.847*s,-.026,z,.66,.014,.661,0xb7b7b4,M.granite)
    }
    const m=g.sub(x,6.941,s*-.044)
    b.cub(m,0,1.676,0,2.133,.657,.093,0x949791,M.metal)
    b.face(m,0,1.68,.053,2.06,.591,0xf8f5e4,M.panel)
    b.label(m,0,1.702,.062,1.638,.284,'文明就餐',0x547474,{size:29,space:.167})
    for(let j of [-1,1]){
      b.cub(m,.858*j,.994,0,.056,2.049,.069,alloy,M.metal)
      b.cub(m,.858*j,.067,0,.13,.122,.785,steel,M.metal)
    }
    site.block(...m(),2.17,.219,m.a,'prop',2.061)
    bulletin(ctx,g.sub(s*19.139,6.644,-s*.101),4.099)
    const a=s===1?43.66:41.29
    for(let z of [9.731,16.661,21.33]){
      const start=z<14?21.7:13.371,end=s===-1&&z>19?26.681:a
      const p=g(s*start,z),q=g(s*end,z)
      border(ctx,p,q,-.095,1.436,z<18?1.153:.789,z===16.661?'laurel':'privet')
    }
    for(let [u,v] of [[16.31,19.338],[19.67,11.725],[24.544,18.736],[29.22,12.078],[36.66,12.737],[42.7,19.63]])
      ctx.trees.push([...g(s*u,v),u>23?1.497:1.687,'camphor'])
    // Separate passages lead to the recessed side doors.
    site.plaza(...g(s*32.496,5.278),7.83,9.871,g.a,'stone')
  }
}
// South end seen back across Dingshan South Road. Keep the frontage
// flush with the pavement. Only the high canopy projects over it.
// Five separately hung, wrinkled plastic flaps at the small side door.
// Keep these independent of the four spring-loaded strips at South One.
// Variable width windows have a welded black hem and recessed backlight.
function sideCurtains(b,p){
  const metal=0x4a5152
  b.cub(p,0,1.324,.149,4.216,2.723,.031,0x544d45,M.panel)
  for(let j=0;j<5;j++){
    const x=(j-2)*.822,phase=1.936*j
    const half=[.174,.207,.123,.16,.193][j],h=1.624+(j%2)*.013
    const make=(u,y)=>{
      const t=(2.62-y)*.372
      const pleat=Math.sin(phase+17*u+y*.623)*.027+Math.cos(u*34.126+phase-y*1.18)*.014
      return point(p,x+u+t*.018*Math.cos(phase+1.572*y),y+.018*t*Math.sin(u*19+phase),
        .241+pleat+t*t*(.071+.04*Math.cos(phase+u*9)))
    }
    function patch(a,z,lo,hi,n,rows,tint){
      for(let k=0;k<rows;k++)for(let i=0;i<n;i++){
        const u=a+(z-a)*i/n,v=a+(z-a)*(i+1)/n
        const f=lo+(hi-lo)*k/rows,l=lo+(hi-lo)*(k+1)/rows
        b.quad(make(u,f),make(v,f),make(v,l),make(u,l),tint,M.paddedDoor,
          [x+u+.411,f,x+v+.411,f,x+v+.411,l,x+u+.411,l])
      }
    }
    patch(-.404,.404,.055,.123,16,1,0x817d73)
    patch(-.404,.404,.123,h-.296,16,6,0xbdb8ac)
    patch(-.404,.404,h+.296,2.567,16,4,0xc8c2b7)
    patch(-.404,.404,2.567,2.643,16,1,0x7e7b76)
    const side=half+.024
    patch(-.404,-side,h-.296,h+.296,5,3,0xbcb7ac)
    patch(side,.404,h-.296,h+.296,5,3,0xbcb7ac)
    for(let s of [-1,1]){
      patch(side*s,.411*s,h-.322,h-.295,5,1,0x9b968e)
      patch(.392*s,.407*s,.055,2.583,1,12,0x76716a)
      patch(half*s,side*s,h-.296,h+.296,1,4,metal)
      const y=h+s*.282
      patch(-side,side,y-.015,y+.015,8,1,metal)
    }
    b.cub(p,x,h,.174,half*2+.039,.583,.019,j===1?0xffead1:0xf6f4e8,M.lightBox)
    if(j===1||j===3)b.face(p,x-.047,1.562,.19,.103,.041,0xbc6947,M.paint)
  }
  b.cub(p,0,2.668,.256,4.234,.087,.152,metal,M.metal)
  for(let x of [-2.081,2.081])b.cub(p,x,1.347,.217,.063,2.697,.156,metal,M.metal)
  b.cub(p,0,.023,.286,4.222,.139,.459,0xbfbfbc,M.granite)
}
function southDoor(ctx){
  const {b,site}=ctx,h=f.sub(50.08,0,Math.PI/2)
  const spacing=5.18
  for(let i=0;i<8;i++){
    const x=(i-3.5)*spacing
    for(let j=0;j<3;j++){
      const y=j*4.55
      b.cub(h,x,y+4.406,.077,spacing,.348,.193,pearl,M.mosaic)
      if(!j&&i>=1&&i<=3)continue
      b.cub(h,x,y+.529,.066,spacing,1.057,.169,whiteTile,M.mosaic)
      curtain(b,h,x,y+1.057,.04,4.373,3.159,4,[1.281,2.687],0x81969e,steel)
      b.cub(h,x,y+4.108,.229,4.396,.211,.521,0xd5dad9,M.panel)
      if(j)b.cub(h,x,y+.926,.236,4.551,.129,.572,whiteTile,M.granite)
    }
    b.cub(h,x-spacing*.5,6.791,.063,.629,13.591,.242,whiteTile,M.mosaic)
    b.cub(h,x-spacing*.5,9.481,.213,.673,8.365,.32,0xd6dbd8,M.mosaic)
  }
  const p=h.sub(-1.5*spacing,0),metal=0x596467
  b.cub(p,0,2.029,.101,14.721,4.201,.063,0xe3e7e2,M.mosaic)
  for(let s of [-1,1]){
    const x=4.824*s
    b.face(p,x,2.382,.141,4.781,3.352,0xeeeada,M.frostLite,4,1)
    for(let i=-1;i<=1;i++){
      b.cub(p,x+1.167*i,2.497,.199,.032,.307,.036,0x90908c,M.metal)
      b.cub(p,x+1.167*i,2.598,.229,.096,.029,.061,metal,M.metal)
    }
    for(let i=-2;i<=2;i++)b.cub(p,x+1.167*i,2.412,.163,.052,3.323,.037,metal,M.metal)
    for(let y of [.785,2.689,3.608,4.034])b.cub(p,x,y,.168,4.822,.064,.051,metal,M.metal)
    b.cub(p,2.258*s,2.274,.153,.309,4.375,.09,pearl,M.mosaic)
  }
  sideCurtains(b,p)
  b.cub(p,0,3.456,.208,4.19,1.532,.108,metal,M.metal)
  b.cub(p,0,3.456,.259,4.121,1.461,.013,0xf6f5ec,M.lightBox)
  lit(b,p,0,3.743,.269,2.832,.563,'南邮二食堂',0x465d90,56)
  lit(b,p,0,3.138,.269,2.208,.57,'欢迎您',0x665c50,53,{font:kai,space:.168})
  b.cub(p,0,4.394,1.004,6.338,.339,2.094,pearl,M.mosaic)
  b.cub(p,0,4.212,1.103,5.949,.033,1.754,metal,M.metal)
  b.cub(p,0,4.193,1.103,5.851,.012,1.671,0xfff5e3,M.lightBox)
  for(let i=-2;i<=2;i++)b.cub(p,i*1.144,4.184,1.103,.021,.011,1.704,0xadb3ac,M.metal)
  for(let side of [-1,1]){
    const edge=side*7.232
    b.cub(p,4.829*side,.708,.219,4.752,.069,.261,0xbcbdb4,M.granite)
    b.cub(p,4.829*side,.615,.184,4.752,.043,.098,0x8c8883,M.metal)
    b.cub(p,4.829*side,3.879,.156,4.598,.337,.021,0xb6af94,M.panel)
    b.post(...p(edge,.244),-.092,3.71,.061,0xbfbbad,10,.061,M.metal)
    for(let y of [.518,1.691,3.096])b.cub(p,edge,y,.214,.169,.046,.178,metal,M.metal)
    b.cub(p,2.234*side,.273,.218,.278,.69,.092,0x8a8880,M.granite)
  }
  site.block(...p(0,1.013),6.339,2.147,p.a,'canopy',4.578,4.207)
  for(let x of [-5.037,-2.427,0,2.427,5.037])shopGlow(site,p,x,2.883,.514,5.263,[.767,.881,1],.102)
  shopLight(site,p,11.722,1.584,8.688,[.567,.516,.511])
}
export function secondCanteen(ctx,leaf){
  southDoor(ctx)
  for(let s of [-1,1])wings(ctx,s)
  atrium(ctx,leaf)
  forecourt(ctx)
  sideCounter(ctx)
}
