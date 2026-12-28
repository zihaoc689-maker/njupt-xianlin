import {M} from './mesh.js'
import {TAU,dist,middle,clamp} from './math.js'
import {point,curtain,alloy,stoneSteps,pinboard} from './route-facade.js'
import {topiary} from './topiary.js'
import {castLetter,glyph} from './lettering.js'
import {relief} from './identity.js'
import {bareTree} from './route-grove.js'

const neutral=0xb7babc,cool=0x6b7479,iron=0x42484e,ivory=0xedeae4
const terracotta=0xac614e,ox=0x924538,clay=0xb56751,shadow=0x74382e
export function opticsEnd(ctx,g,d,h){
  const {b,site}=ctx
  const limestone=0xe1d6b7
  b.cub(g,0,h/2,.442,d,h,.697,limestone,M.clad)
  curtain(b,g,-3.076,.487,.797,8.791,15.913,7,[2.952,3.784,6.519,8.256,10.718,12.389,14.677],0x566778,cool,.092)
  // Rust coloured reveal around the end window, hollow in the middle.
  // A narrow slit remains between it and the inscription wall.
  for(let s of [-1,1]){
    b.cub(g,-4.342+s*3.416,10.638,1.108,.89,12.341,1.331,0xb5765c,M.panel)
    b.cub(g,-4.342,10.638+s*5.728,1.114,7.71,.932,1.357,0xa5664c,M.panel)
    for(let j=-5;j<=5;j++)b.cub(g,-4.342+j*.653,10.638+s*5.728,1.804,.014,.921,.026,0x865f54,M.panel)
  }
  for(let y of [4.09,4.571,8.437,8.83,12.515,12.96,16.622,17.043,20.846]){
    const lo=y>16.96?-8.733:1.45
    b.cub(g,(8.73+lo)/2,y,.817,8.73-lo,.138,.135,0xc8ba9f,M.clad)
  }
  curtain(b,g,3.183,17.653,.815,1.799,2.676,2,[1.894],0x67767c,alloy)
  for(let j=-3;j<=3;j++)b.cub(g,3.183+.23*j,18.636,.948,.03,1.989,.127,alloy,M.metal)
  castLetter(b,g,4.942,12.914,.992,1.127,6.759,.136,'电光学科楼',0x818fa5,0x464955,{vert:true,size:54,space:.31})
  b.cub(g,0,h-.119,.927,d+.337,.246,1.033,0xaa9f8d,M.panel)
  site.block(...g(0,.578),d,1.29,g.a,'wall',h)
  const q=site.westRide.west(709.483,10.255).sub(0,0,Math.PI+.301)
  site.westRide.optics=g
  const o=q.sub(0,0,.144)
  if(site.valid(...o(),1.28)&&!site.roadAt(...o(),1.266)){
    for(let s of [-1,1])b.post(...o(s*.868,0),-.19,2.579,.046,0x727674,8,.042,M.metal)
    b.cub(o,0,1.334,0,1.655,2.159,.113,0x787c79,M.metal)
    b.cub(o,0,2.327,0,1.419,.484,.121,0x7b7c75,M.metal)
    pinboard(b,o,0,1.316,.07,1.505,1.541,4,2)
    b.label(o,0,2.305,.078,1.115,.151,'南 京 邮 电 大 学',ivory,{size:23})
    site.block(...o(),1.865,.169,o.a,'prop',2.58)
  }
  for(let x of [-5,5.564,10.733]){
    const a=g.sub(x,6.366)
    if(!site.valid(...a(),1.74)||site.roadAt(...a(),1.5))continue
    ctx.trees.push([...a(),.853,'camphor'])
    topiary(ctx,a,-.111,3.22,1.243,.631,'dormant')
    site.block(...a(),3.166,1.173,a.a,'hedge',.526)
  }
  for(let x of [-7.883,-3.31,3.793,8.252]){
    const a=g.sub(x,15.828)
    if(!site.valid(...a(),1.452)||site.roadAt(...a(),1.447))continue
    bareTree(ctx,a,.609,true)
  }
}

// View from the road shows the back of the sign (M A heart I).
function materialsLetters(ctx,f){
  const {site,b}=ctx,c=0xf1efe5,h=1.684
  b.cub(f,0,.032,0,6.861,.256,1.167,0xab3138,M.panel)
  b.cub(f,0,.196,0,6.904,.073,1.163,0xc93f38,M.metal)
  glyph(b,f,-3.201,[[0,0],[.504,0],[.504,h],[0,h]],c)
  const heart=Array.from({length:48},(_,j)=>{
    const t=TAU*j/48
    return [.958*Math.sin(t)**3,.054*(17+13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))]
  })
  glyph(b,f,-1.526,heart,0xdd233b)
  glyph(b,f,-.468,[[0,0],[.448,0],[.535,.307],[1.223,.307],[1.322,0],[1.784,0],[1.162,h],[.614,h]],c,[[.663,.669],[1.109,.669],[.874,1.332]])
  glyph(b,f,1.484,[[0,0],[.403,0],[.403,1.056],[.7,0],[1.103,0],[1.423,1.06],[1.423,0],[1.843,0],[1.843,h],[1.209,h],[.906,.697],[.623,h],[0,h]],c)
  site.block(...f(),6.814,1.008,f.a,'prop',h+.223)
}
function pylons(ctx,f){
  const {b,site}=ctx,gold=0xc39b49,blue=0x364985
  b.cub(f,-.587,2.97,0,1.533,6.172,.404,blue,M.panel)
  b.cub(f,-1.375,2.973,-.036,.061,6.143,.416,ivory,M.metal)
  b.cub(f,.607,2.337,.112,1.811,4.872,.489,gold,M.panel)
  b.cub(f,.624,.169,.11,1.872,.496,.547,neutral,M.metal)
  for(let s of [-1,1]){
    const side=f.sub(0,0,s<0?Math.PI:0)
    b.label(side,.681*s,2.563,s>0?.369:.15,.459,3.579,'柔性电子全国重点实验室',0xf9f4dd,{size:31,vert:true,space:.17})
    b.label(side,-.84*s,3.824,.221,.416,2.631,'南京邮电大学',ivory,{size:34,vert:true,font:'KaiTi, serif'})
    relief(b,side,-.823*s,5.618,.232,.615)
  }
  site.block(...f(),2.932,.399,f.a,'prop',6.118)
}

function labTower(ctx,f){
  const {site,b}=ctx,g=f.sub(30.045,1.948)
  b.cub(g,0,10.613,-.469,5.748,21.374,1.861,terracotta,M.panel)
  for(let j=1;j<=23;j++)b.cub(g,0,j*.891,.466,5.756,.019,.038,0x815145,M.panel)
  for(let s of [-1,1])for(let j=0;j<4;j++){
    curtain(b,g,s*2.039,1.045+j*4.736,.487,.876,3.194,1,[2.201],0x65717a,iron,.048)
    b.cub(g,s*2.485,2.863+j*4.736,.524,.186,4.218,.128,clay,M.panel)
  }
  castLetter(b,g,0,11.329,.648,1.467,9.177,.114,'材料学科楼',ivory,shadow,{vert:true,size:54,space:.41})
  site.block(...g(0,-.41),5.762,1.794,f.a,'wall',21.396)
}

function labDoor(ctx,f){
  const {b,site}=ctx
  b.cub(f,0,10.39,1.413,20.942,20.888,2.774,0x8c8d89,M.panel)
  b.cub(f,0,15.902,2.994,20.543,9.734,1.315,0x475457,M.panel)
  curtain(b,f,0,12.09,3.719,20.266,8.069,14,[.526,1.842,3.225,4.318,5.671,7.426],0x607280,iron,.107)
  b.cub(f,0,20.445,3.132,21.147,.748,2.042,neutral,M.panel)
  b.cub(f,0,20.868,3.117,21.282,.14,2.273,iron,M.metal)
  for(let s of [-1,1]){
    b.cub(f,10.137*s,16.376,3.083,.572,8.447,1.914,0x8a8780,M.metal)
    b.cub(f,8.385*s,5.94,2.994,4.175,12.117,4.238,ox,M.panel)
    b.cub(f,8.395*s,5.778,5.135,.335,11.941,.199,ivory,M.clad)
    b.cub(f,6.358*s,4.372,4.804,.095,8.646,.777,ivory,M.metal)
    for(let j=0;j<12;j++)b.cub(f,(6.565+j*.332)*s,6.044,5.116,.014,11.604,.016,shadow,M.panel)
    const q=f.sub(7.405*s,5.254)
    b.cub(q,0,2.636,0,.766,3.882,.058,ivory,M.panel)
    b.label(q,0,2.67,.042,.406,3.421,s>0?'材料学科楼':'南京邮电大学',0x373945,{size:32,vert:true,space:.16,font:'KaiTi, serif'})
    site.block(...f(8.366*s,2.64),4.146,5.28,f.a,'wall',12.286)
  }
  b.cub(f,0,10.585,3.124,20.964,3.84,4.064,ox,M.panel)
  b.cub(f,0,10.94,5.231,17.198,.372,.172,ivory,M.panel)
  b.cub(f,0,8.653,5.123,12.76,.184,.185,ivory,M.panel)
  for(let j=-31;j<=31;j++)b.cub(f,j*.328,10.589,5.16,.017,3.789,.02,shadow,M.panel)
  castLetter(b,f,0,11.762,5.344,12.862,1.009,.136,'柔性电子全国重点实验室',ivory,shadow,{size:51,space:.233})
  b.label(f,0,9.743,5.239,11.981,.63,'State Key Laboratory of Flexible Electronics',0xf6eee4,{font:'Georgia, serif',size:27,space:.012})
  curtain(b,f,0,.348,4.528,12.665,8.38,12,[2.897,3.982,4.942,6.015,7.99],0x4e5b62,iron,.099)
  for(let j=-2;j<=2;j++){
    const u=2.104*j
    for(let s of [-1,1]){
      b.cub(f,u+.106*s,1.573,4.795,.044,1.278,.052,alloy,M.metal)
      for(let h of [.982,2.12])b.cub(f,u+.106*s,h,4.684,.042,.038,.216,alloy,M.metal)
    }
  }
  site.block(...f(0,2.379),13.424,4.768,f.a,'wall',10.021)
  ctx.clear.cub(f,0,4.847,5.791,12.731,.082,2.692,0x68818b,M.canopyGlass)
  for(let i=-6;i<=6;i++){
    const u=i*1.038
    b.cub(f,u,4.711,5.795,.099,.199,2.855,iron,M.metal)
    b.rod(point(f,u,5.946,4.62),point(f,u,4.914,6.796),.03,alloy,7,.03,M.metal)
  }
  site.block(...f(0,5.913),12.699,2.64,f.a,'canopy',4.931,4.617)
  for(const z of [5.139,6.071,7.114])b.cub(f,0,4.772,z,12.743,.09,.116,iron,M.metal)
}

// An inclined stone apron carries the entry across the height change.
// Split the return stair and leave the full central gradient rideable.
function ramp(ctx,f){
  const {b,site}=ctx,Y=.346
  const landing=f.sub(0,7.611)
  b.cub(landing,0,.126,0,18.733,.424,6.196,0xb7b6b2,M.granite)
  b.floor(landing.x,Y,landing.z,18.737,6.201,0xbbbcb8,landing.a,M.tile)
  site.platform(...landing(),18.734,6.199,f.a,Y)
  const x=9.364,t=10.689,end=24.174
  const p=(u,y,v)=>point(f,u,y,v)
  // The left parapet bends back where the sidewalk curves around
  // the circle. Use this polygon for both the stone and the ground sampler.
  const v0=15.971
  const left=v=>-x+4.98*clamp((v-v0)/(end-v0))
  const grade=v=>Y-(Y+.05)*clamp((v-t)/(end-t))
  const ramp=(u,v)=>p(u,grade(v),v)
  for(let [a,c] of [[t,v0],[v0,end]]){
    b.quad(ramp(left(c),c),ramp(x,c),ramp(x,a),ramp(left(a),a),0xb9bcb9,M.tile,
      [left(c)+x,end-c,2*x,end-c,2*x,end-a,left(a)+x,end-a])
    for(const h of [left,()=>x])b.quad(p(h(c),-.116,c),p(h(a),-.116,a),ramp(h(a),a),ramp(h(c),c),0xa3a19d,M.concrete)
  }
  site.platform(...f(0,(end+t)*.5),2*x,end-t,f.a,Y,-.05,0,(x,z)=>{
    const [u,v]=f.local(x,z)
    return u<left(v)?-1:grade(v)
  })
  for(let s of [-1,1]){
    const at=f.sub(s*9.981,8.234,s*Math.PI/2)
    stoneSteps(ctx,at,4.963,1.329,.403,3,-.057,0xb4b2ac)
    const low=10.777
    for(let [a,c] of (s>0?[[low,23.673]]:[[low,v0],[v0,23.929]])){
      const pos=v=>s>0?f(9.586,v):f(left(v)-.217,v)
      const q=middle(pos(a),pos(c)),len=dist(pos(a),pos(c))
      b.cub(q,0,.212,0,len+.004,.611,.48,0xb7b4a9,M.granite)
      b.cub(q,0,.535,0,len+.026,.057,.527,0xcccac0,M.panel)
      site.block(...q(),len,.483,q.a,'wall',.558)
      if(s===1)topiary(ctx,q,.527,len,.661,.431,'golden')
      else{
        const n=Math.ceil(len/1.542)
        for(let j=0;j<=n;j++)b.post(...q((j/n-.5)*(len-.118),0),.553,1.34,.026,alloy,7,.026,M.metal)
        b.cub(q,0,1.339,0,len,.048,.051,alloy,M.metal)
        site.block(...q(),len,.055,q.a,'rail',1.337)
      }
    }
  }
  site.plaza(...f(0,14.914),19.145,20.482,f.a,'pavers')
  site.plaza(...f(1.804,25.172),16.407,5.863,f.a,'forecourt')
  for(let u of [-5.893,-3.197,3.249,5.972,8.372]){
    const q=f.sub(u,25.524),x=q.x,z=q.z
    if(site.roadAt(x,z,.54))continue
    b.ball(x,.106,z,.337,.331,.335,0x626f89,6,4,M.granite)
    site.pole(x,z,.332,'prop',.433)
  }
}

function slabSeats(ctx,g){
  const {b,site}=ctx
  for(let x of [4.4,10.717,17.035,23.353]){
    const a=g.sub(x,12.586)
    b.cub(a,0,.32,0,3.683,.217,.806,0xc1bcae,M.granite)
    for(let s of [-1,1]){
      const p=(x,y,v)=>point(a,s*x,y,v)
      const q=(x,y,v)=>point(a,s*(x+y*.92),y,v)
      for(let v of [-.359,.359])b.quad(q(1,-.16,v),q(1.369,-.16,v),q(1.369,.323,v),q(1,.323,v),0xa39f95,M.granite)
      for(let u of [1,1.369])b.quad(q(u,-.165,-.359),q(u,-.165,.359),q(u,.324,.359),q(u,.324,-.359),0x938e85,M.granite)
      b.rod(p(1.119,.221,0),p(1.545,.236,0),.042,iron,5,.042,M.metal)
      ctx.seats.push({x:a(.849*s,0)[0],z:a(.849*s,0)[1],y:-.053,a:g.a,flex:true})
    }
    site.block(...a(),3.709,.799,a.a,'prop',.432)
    const q=a.sub(2.693,2.427)
    b.cub(q,0,.139,0,.127,.517,.132,iron,M.metal)
    b.cub(q,0,.417,0,.127,.177,.119,0xffe4a3,M.light)
    b.cub(q,0,.531,0,.165,.06,.161,iron,M.metal)
    site.block(...q(),.133,.136,q.a,'light',.543)
  }
}

export function flexLaboratory(ctx,g){
  const {b,site}=ctx,W=site.westRide
  labTower(ctx,g)
  const door=W.flex=g.sub(-21.498,0)
  labDoor(ctx,door)
  ramp(ctx,door)
  materialsLetters(ctx,g.sub(-9.614,9.796,-Math.PI/2))
  pylons(ctx,g.sub(-9.253,18.682,-.757))
  slabSeats(ctx,g)
  for(let j=0;j<17;j++){
    const q=g.sub(-10.19+2.273*j,0)
    for(let k=0;k<6;k++){
      b.cub(q,0,.773+k*.748,.754,1.039,.014,.022,0x888b8c,M.panel)
    }
    b.cub(q,1.133,.444,.418,1.198,.641,.149,neutral,M.panel)
    for(let i=0;i<6;i++)b.cub(q,1.127,.196+i*.094,.531,1.176,.03,.133,0x82888d,M.metal)
  }
  // Slender strip from the tower to the marked cycle spaces.
  site.plaza(...g(30.097,11.228),2.286,17.812,g.a,'parking')
  for(let x of [28.871,31.316])b.cub(g,x,-.061,11.177,.154,.147,17.807,0xc1bbb2,M.curb)
  for(let x of [-3.84,18.548,33.219]){
    const q=g.sub(x,8.658)
    if(site.clear(...q(),1.07))bareTree(ctx,q,.681,true)
  }
  site.lights.push({x:door.x,z:door.z,r:10.328})
}

