import {oldHall as f} from './blocks.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {solid} from './architecture.js'
import {castLetter} from './lettering.js'
import {acUnit} from './facade.js'
import {alloy,point,shades,curtain} from './route-facade.js'
import {glazing,visor} from './public-facade.js'
import {sharedCycle,cone} from './shared-cycles.js'
import {topiary} from './topiary.js'

const cream=0xe2e2df,wall=0xd2d3cf,slate=0x8b959c,iron=0x58616c
const pane=0x758898,gold=0xad893e
const left=-59.067,right=-19.95,front=36.291,end=-19.55,high=17.647
const court=f.sub(left,front),w=right-left,depth=front-end

// Cast reliefs between the two levels of windows. The short, tapered brass
// rods are built on the wall plane, including the racket and shuttle.
function sportsman(b,g,i){
  const p=(x,y,d=0)=>point(g,x,y,.59+d)
  const line=(path,r=.072)=>{
    for(let j=1;j<path.length;j++){
      b.rod(p(...path[j-1]),p(...path[j]),r,gold,8,r*.763,M.gold)
    }
  }
  const bodies=[
    [[.027,.55],[-.05,.113],[-.241,-.269],[[-.06,.319],[-.372,.78],[-.596,.614]],[[.02,.272],[.214,.077],[.716,.447]],[[-.164,-.229],[-.691,-.412],[-.834,-.797]],[[-.244,-.251],[.158,-.499],[.573,-.966]]],
    [[-.219,.536],[-.075,.199],[.327,-.243],[[-.116,.297],[-.43,.285],[-.815,.641]],[[-.079,.262],[.188,.592],[.401,.798]],[[.237,-.193],[.027,-.642],[.537,-.777]],[[.304,-.226],[.549,-.504],[.888,-.444]]],
    [[.224,.586],[.032,.261],[-.169,-.192],[[.061,.308],[.379,.031],[.739,.098]],[[.051,.253],[-.442,.521],[-.594,.952]],[[-.159,-.186],[-.647,-.557],[-.92,-.461]],[[-.137,-.182],[.293,-.276],[.628,-.761]]],
    [[.044,.572],[-.078,.305],[-.156,-.171],[[-.068,.343],[-.451,.541],[-.644,.803]],[[-.057,.313],[.424,.572],[.548,.84]],[[-.116,-.147],[-.424,-.539],[-.797,-.844]],[[-.104,-.15],[.288,-.692],[.394,-.872]]]
  ]
  const [head,chest,hip,...limbs]=bodies[i]
  b.post(...g(head[0],.568),head[1]-.056,head[1]+.046,.11,gold,11,.11,M.gold)
  b.rod(p(head[0],head[1],-.082),p(head[0],head[1],.077),.139,gold,17,.132,M.gold)
  b.rod(p(...chest),p(...hip),.177,gold,10,.104,M.gold)
  limbs.forEach((v,k)=>line(v,k<2?.066:.091))
  if(i===0||i===3){
    const [x,y]=limbs[1][2]
    const ring=Array.from({length:20},(_,j)=>[x+.245+.135*Math.cos(j*6.283/19),y+.199+.161*Math.sin(j*6.283/19)])
    line([[x,y],[x+.168,y+.11]],.028)
    line(ring,.026)
  }
  if(i===1||i===3)for(let h of [-.86,-1.018])line([[-.84,h],[.84,h-.027]],.058)
}

function sashes(b,g){
  b.cub(g,0,2.247,.051,5.413,4.637,.181,0x939693,M.granite)
  // A deep metal sill separates the six glazed casements and the
  // ventilating grilles below. Folded shades, with two partly drawn.
  curtain(b,g,0,1.269,.155,5.326,2.708,8,[1.838],0x697b85,alloy,.067)
  for(let x of [-2.484,2.31])for(let k=0;k<5;k++){
    b.cub(g,x+.072*(k-2),2.201,.182,.083,1.733,.018,k%2?0x969f9e:0xb4bfc0,M.canvas,(k%2?1:-1)*.493)
  }
  b.cub(g,0,1.178,.241,5.499,.132,.542,0xb8b9b6,M.metal)
  b.cub(g,0,.614,.161,3.657,.916,.12,iron,M.metal)
  shades(b,g,0,.226,.282,3.626,11,.076,.127,alloy)
  for(let k=-2;k<=2;k++)b.cub(g,k*.906,.611,.312,.041,.939,.076,cream,M.metal)
}
function panels(b,g){
  b.cub(g,0,2.843,.097,5.896,5.797,.163,0x63717c,M.panel)
  curtain(b,g,0,.079,.198,5.746,5.519,7,[.92,1.84,2.76,3.68,4.6],pane,0x6e8196,.064)
  b.cub(g,0,.023,.307,5.977,.122,.429,slate,M.metal)
}

function frontWall(ctx){
  const {site,b}=ctx,g=court
  // The lettering stands on the end screen of a recessed porch. It is
  // across the lane from the training wing, not over its angular windows.
  const plaque=site.sportsPlaque=g.sub(6.552,2.593)
  b.cub(plaque,0,4.034,-.177,6.611,8.297,.381,cream,M.frostStone)
  b.cub(plaque,0,8.209,-.167,6.688,.071,.395,0xb9b9b2,M.granite)
  for(let j=0;j<4;j++)b.cub(plaque,0,1.162+1.838*j,.018,6.6,.018,.018,0xb9b7b1,M.granite)
  site.block(...plaque(0,-.177),6.647,.414,g.a,'wall',8.274)
  castLetter(b,plaque,-.461,4.992,.086,3.987,1.102,.113,'爱运动',0xbd2635,0x721e27,{size:56,space:.286,bold:800})
  castLetter(b,plaque,.589,3.179,.086,3.987,1.102,.113,'邮未来',0xbd2635,0x721e27,{size:56,space:.286,bold:800})
  const door=g.sub(5.016,.136)
  glazing(ctx,door,8.924,.041,3.672,8,3,2,0x516370,iron)
  b.cub(g,5.063,4.251,1.207,9.939,.511,2.604,wall,M.frostStone)
  site.block(...g(4.992,1.197),9.917,2.624,g.a,'canopy',4.541,3.952)
  b.cub(g,.196,2.176,1.213,.451,4.476,2.814,cream,M.frostStone)
  site.block(...g(.198,1.341),.444,2.595,g.a,'column',4.446)
  for(let h of [4.618,4.831,5.047,5.263,5.474])b.cub(g,4.895,h,2.294,9.631,.036,.045,alloy,M.metal)
  for(let j=0;j<10;j++)b.cub(g,.193+j*1.018,4.979,2.284,.041,1.146,.059,slate,M.metal)
  for(let i=0;i<4;i++){
    const u=13.174+i*6.843
    if(i<3)place(ctx,'old-gym:sash',g.sub(12.743+i*5.303,.032),0,sashes,174,.896,1,1)
    place(ctx,'old-gym:athlete'+i,g.sub(u,0),7.297,(b,q)=>sportsman(b,q,i),127)
  }
  for(let j=0;j<6;j++){
    const u=3.262+j*6.514
    place(ctx,'old-gym:grid',g.sub(u,.093),9.783,panels,236)
    b.cub(g,u,16.556,.114,6.331,1.092,.149,0x536d80,M.glass)
    b.cub(g,u-3.037,16.582,.212,.284,1.194,.439,cream,M.frostStone)
  }
  b.cub(g,17.995,4.467,.257,16.371,.788,.679,wall,M.smallTile)
  for(let i=0;i<4;i++){
    const u=10.077+5.302*i
    b.cub(g,u,2.034,.257,.692,4.263,.749,wall,M.smallTile)
  }
  b.cub(g,24.445,6.872,.207,29.341,4.453,.618,cream,M.frostStone)
  b.cub(g,19.517,17.514,.428,39.606,.822,1.807,cream,M.panel)
  b.cub(g,19.517,17.074,.428,39.613,.094,1.726,0xb2b4b1,M.soffit)
  const lobby=g.sub(29.067,.736)
  glazing(ctx,lobby,5.416,.03,3.742,6,3,2,0x4b687a,iron)
  visor(ctx,lobby,3.783,6.41,2.72,6)
  site.block(...g(29.067,.427),5.647,.997,g.a,'wall',3.773)
  b.cub(g,35.907,2.398,.322,6.463,5.036,.657,wall,M.clad)
  place(ctx,'old-gym:sash',g.sub(35.812,.669),0,sashes,174)
  site.block(...g(17.992,.286),16.467,.659,g.a,'wall',4.569)
  site.block(...g(35.904,.483),6.482,.965,g.a,'wall',4.569)
  for(let [x,v] of [[1.585,1.768],[21.61,1.387],[37.322,1.811]]){
    const a=g.sub(x,v)
    place(ctx,'ac',a,.756,acUnit,119,1.062,2.126,1.346)
    site.block(...a(),1.483,.827,g.a,'prop',1.533)
  }
}

function outerFaces(ctx,rings){
  const {b,site}=ctx
  const west=f.sub(left,(front+end)/2,-Math.PI/2)
  const east=f.sub(right,(front+19.61)/2,Math.PI/2)
  const rear=f.sub((left-40.05)/2,end,Math.PI)
  rings(b,west,11.707,11.345,.126,1.638)
  for(let y of [.208,5.238,17.412]){
    b.cub(west,0,y,.023,depth+.071,.057,.057,0xaeb0ae,M.panel)
  }
  const door=west.sub(15.787,.126)
  glazing(ctx,door,2.682,-.029,3.711,4,2,2,0x536a74,iron)
  b.cub(door,0,3.887,.462,3.756,.318,1.416,cream,M.frostStone)
  site.block(...door(0,.357),3.694,1.558,door.a,'canopy',4.07,3.659)
  for(let d of [-1,1]){
    b.post(...door(1.538*d,.392),-.182,3.739,.063,slate,9,.064,M.metal)
    site.pole(...door(1.538*d,.392),.081,'column',3.751)
  }
  site.plaza(...west(0,2.41),depth+2.16,4.954,west.a,'pavers')
  for(let j=0;j<3;j++){
    place(ctx,'old-gym:grid',rear.sub((j-1)*6.274,.092),9.914,panels,236)
    place(ctx,'old-gym:sash',rear.sub((j-1)*6.274,.069),.029,sashes,174)
  }
  for(let j=0;j<2;j++){
    const q=east.sub((j-.5)*7.118,.287)
    place(ctx,'old-gym:grid',q,9.782,panels,236)
    place(ctx,'old-gym:sash',q,.119,sashes,174)
  }
  for(let g of [rear,west,east]){
    const W=g===rear?19.216:g===west?56.493:17.042
    b.cub(g,0,17.629,.113,W,.493,.513,cream,M.metal)
    b.cub(g,0,17.942,.137,W+.191,.164,.632,slate,M.metal)
  }
  const roof=f.sub((left+right)/2,(front+end)/2)
  // Low double-pitch insulated sheets under a white coping.
  for(let s of [-1,1]){
    const p=(x,z,y)=>point(roof,x*s*w/2,y,z*depth/2)
    b.quad(p(0,-1,18.846),p(0,1,18.846),p(1,1,17.761),p(1,-1,17.761),
      0x98a6b2,M.standingSeam,[0,0,67,0,67,1,0,1])
    b.tri(p(-1,s,17.584),p(0,s,18.861),p(1,s,17.584),cream,M.soffit)
  }
  b.cub(roof,0,18.836,0,.423,.147,depth+.118,0xd4d4d3,M.metal)
  for(let s of [-1,1]){
    const q=west.sub(s*(depth*.5-.451),.218)
    b.post(...q(),-.158,17.554,.088,0xd0d1ce,10,.087,M.metal)
    for(let k=0;k<5;k++)b.cub(q,0,.667+3.682*k,0,.247,.047,.251,slate,M.metal)
  }
}

function approach(ctx){
  const {b,site}=ctx
  site.plaza(...f(-59.381,42.419),13.051,13.882,f.a,'pavers')
  site.plaza(...f(-30,42.043),7.127,13.416,f.a,'pavers')
  site.plaza(...f(-42.356,37.229),41.282,1.667,f.a,'pavers')
  site.reserve(...f(-41.147,41.042),39.163,13.843,f.a).meadow=true
  for(let j=0;j<4;j++){
    const p=f.sub(-56.251+1.664*j,46.227)
    if(site.valid(...p(),.486)&&!site.roadAt(...p(),.459))cone(ctx,p,site.floor(...p()))
  }
  for(let j=0;j<5;j++){
    const g=f.sub(-62.108,37.987+1.371*j,1.304+(j%2)*.274)
    if(!site.valid(...g(),.81)||site.roadAt(...g(),.784))continue
    sharedCycle(ctx,g,site.floor(...g()),.976,j%3)
    site.block(...g(),.553,1.611,g.a,'prop',1.086)
  }
  for(let [x,z] of [[-21.163,42.382],[-24.634,41.146]]){
    const q=f.sub(x,z)
    b.post(...q(),-.18,1.778,.156,0x5d5240,8,.107,M.bark)
    topiary(ctx,q,1.077,3.264,3.281,3.236,'laurel',true)
    site.pole(...q(),.218,'tree',4.271)
  }
  const banner=f.sub(-16.724,45.338)
  const width=10.873
  for(let s of [-1,1]){
    const q=banner.sub(width*.5*s,0)
    b.post(...q(),-.142,2.714,.035,alloy,8,.034,M.metal)
    site.pole(...q(),.045,'prop',2.712)
  }
  const text='羽落惊风雨，拍起定乾坤'
  b.cub(banner,0,1.833,0,width,1.029,.036,0xb72930,M.canvas)
  b.label(banner,0,1.851,.027,width-.633,.638,text,0xf7eddf,{size:44,space:.142})
  for(let h of [1.332,2.322])b.cub(banner,0,h,.021,width,.023,.022,0xcf5b47,M.canvas)
  site.block(...banner(),width,.054,f.a,'rail',2.368,1.289)
}

// West hall with the recessed return facing the new gym. Preserve the
// existing northeastern classrooms and the two axial forecourt routes.
export function sportsWall(ctx,rings){
  solid(ctx,f.sub((left+right)/2,(front+end)/2),w,depth,high,cream,M.frostStone)
  frontWall(ctx)
  outerFaces(ctx,rings)
  approach(ctx)
}
