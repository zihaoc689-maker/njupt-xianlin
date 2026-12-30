import {frame} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {windmillPalm} from './fan-palm.js'
import {topiary} from './topiary.js'
import {point,alloy,whiteTile} from './route-facade.js'
import {bareTree,shadeTree} from './route-grove.js'
import {coffeeCart} from './teaching-coffee.js'
import {parked} from './cycle-parking.js'
import {halls} from './teaching-plan.js'
import {cycleRow} from './quad-cycles.js'


function emergencyPole(ctx,g){
  const {b,site}=ctx,c=0x364f86
  site.pole(...g(),.251,'prop',4.879)
  b.cub(g,0,.096,0,.54,.286,.426,0x8b8881,M.granite)
  b.cub(g,0,1.179,0,.479,2.164,.34,c,M.metal)
  b.cub(g,0,2.284,0,.342,.154,.346,c,M.metal)
  b.post(...g(),2.117,4.931,.061,c,10,.055,M.metal)
  for(let s of [-1,1]){
    b.cub(g,.225*s,1.207,.174,.023,2.038,.019,alloy,M.metal)
    b.cub(g,.136*s,2.399,0,.048,.18,.251,c,M.metal)
  }
  b.cub(g,0,1.247,.191,.284,.557,.045,0xced3d6,M.metal)
  for(let i=-3;i<=3;i++)b.cub(g,0,1.366+i*.019,.214,.161,.009,.006,0x344149)
  b.ball(...point(g,0,1.139,.232),.069,.069,.013,0xb62827,12,6,M.paint)
  b.label(g,0,1.818,.173,.369,.101,'校园服务',0xfafdff,{size:29})
  b.label(g,0,1.677,.173,.33,.061,'SERVICE',0xffffff,{size:19})
  b.cub(g,0,2.025,.177,.217,.117,.035,0x295cd6,M.light)
  const f=g.sub(0,0,.25)
  for(let i=0;i<7;i++){
    const a=t=>point(f,0,4.914+.213*Math.sin(t*.2244),.221*(1-Math.cos(t*.2244)))
    b.rod(a(i),a(i+1),.053,c,8,.053,M.metal,false)
  }
  b.rod(point(f,0,5.126,.211),point(f,0,5.126,.889),.052,c,9,.045,M.metal)
  const [x,z]=f(0,.865)
  b.post(x,z,4.868,5.133,.08,whiteTile,11,.071,M.panel)
  b.post(x,z,4.73,4.984,.173,whiteTile,15,.127,M.paint)
  b.ball(x,4.73,z,.167,.246,.167,0x263344,16,8,M.paint)
  b.post(x,z,4.713,4.764,.187,0x4e5860,14,.182,M.metal)
}

function parkingSign(ctx,g){
  const {site,b}=ctx
  site.block(...g(),1.378,.42,g.a,'prop',.925)
  for(const s of [-1,1]){
    const f=g.sub(.669*s,0)
    const c=0x6a7880
    b.cub(f,0,.101,0,.039,.296,.043,c,M.metal)
    b.cub(f,0,.037,0,.074,.061,.626,c,M.metal)
    for(let t of [-1,1]){
      b.rod(point(f,0,.076,.262*t),point(f,0,.396,.08*t),.024,c,7,.024,M.metal)
      const q=f.sub(0,.273*t)
      b.ball(q.x,-.017,q.z,.033,.057,.057,0x252626,9,6,M.matte)
    }
  }
  b.cub(g,0,.546,0,1.496,.746,.088,0xb9c1cb,M.metal)
  b.face(g,0,.546,.046,1.42,.68,0x2c5898)
  b.label(g,0,.68,.049,1.142,.157,'请有序停放车辆',0xffffff,{size:22})
  b.label(g,0,.43,.049,1.334,.128,'请勿占用消防通道',0xf9ffff,{size:22})
}

function patch(ctx,x,z,w,d){
  const {b,site}=ctx
  b.box(x,.011,z,w,.123,d,0x656452,0,M.gravel)
  b.floor(x,.081,z,w-.136,d-.161,0xa89869,0,M.grass)
  for(let s of [-1,1]){
    b.box(x,.056,z+s*(d*.5-.055),w,.156,.113,0xb1b0a5,0,M.curb)
    b.box(x+s*(w*.5-.054),.056,z,.108,.156,d-.194,0xbab9ae,0,M.curb)
  }
  site.platform(x,z,w,d,0,.084)
}

function shrub(ctx,x,z,d){
  topiary(ctx,frame(x,z),.084,d,d*.95,.37+d*.393,'privet',true)
  ctx.site.pole(x,z,.438*d,'hedge',1.194)
}

export function teachingGarden(ctx){
  const {b,site}=ctx,f=site.teachingArcade.f
  const g=site.plaza(-54.681,-360.312,54.218,10.224,0,'stone')
  g.draw=b=>b.floor(g.x,-.054,g.z,54.218,10.224,0xb2ada3,0,M.plazaStone)
  emergencyPole(ctx,f.sub(8.873,3.864,.319))
  coffeeCart(ctx)
  for(let side of [-1,1]){
    // Keep a continuous path between the north bed and the bicycle row.
    if(side>0)patch(ctx,-30.565,-325.12-20.977*side,3.238,12.257)
    else patch(ctx,-30.327,-311.878,3.714,4.913)
    for(let j=0;j<(side>0?3:1);j++){
      const f=frame(side>0?-30.232:-29.122,-325.12-(side>0?16.512+j*4.509:13.125)*side,1.207*j*side)
      const s=[.891,1.06,.967][j]
      place(ctx,'windmill-palm-'+j,f,.083,b=>windmillPalm(b,j),165,s,s,s)
      site.pole(...f(),.176,'tree',s*4.863)
    }
    for(let j=0;j<(side>0?5:2);j++)shrub(ctx,side>0?-30.027:-29.416,-325.12-((side>0?16.16:12.12)+j*2.326)*side,j%2?1.851:1.616)
  }
  patch(ctx,-56.011,-354.349,48.813,2.234)
  for(let j=0;j<24;j++)shrub(ctx,-32.981-j*1.985,-354.374,1.742+j%3*.157)
  patch(ctx,-55.165,-366.99,50.074,2.926)
  for(let j=0;j<10;j++){
    const q=frame(-31.692-5.123*j,-366.846,j*1.56)
    if(site.valid(...q(),.897))bareTree(ctx,q,.639+j%4*.058)
  }
  parkingSign(ctx,frame(-28.952,-357.759,2.321))
  for(let i=0;i<3;i++){
    const x=-30.731-i*1.934,z=-356.366
    b.post(x,z,-.054,.06,.235,0xaaa9a1,19,.205,M.granite)
    b.ball(x,.276,z,.272,.271,.272,0xe5e4d8,18,11,M.concrete)
    site.pole(x,z,.271,'bollard',.551)
  }
}

export function teachingCycleBays(ctx){
  shadeTree(ctx,frame(-31.235,-347.719),.676)
  for(let j=0;j<8;j++)shadeTree(ctx,frame(-35.053-6.164*j,-354.791),.663+j%3*.074,'cedar')
  for(let i=0;i<3;i++){
    const g=frame(-39.784-i*15.382,-357.163,Math.PI)
    cycleRow(ctx,g,19,.735,352+i,true,.094)
  }
  // Leave the full width of the north–south path clear, including its
  // western edge at x = -24.92. Both cycles sit on the stone apron.
  for(const [x,z,a,size,type] of [[-25.897,2.651,-.381,.866,4],[-26.932,3.847,.093,.946,2]]){
    const p=halls[4].f(x,z),y=ctx.site.floor(...p)
    parked(ctx,p[0],y,p[1],a,size,type)
    ctx.site.block(...p,.439*size,1.765*size,a,'prop',y+1.067*size)
  }
  cycleRow(ctx,frame(-28.134,-303.899,Math.PI/2),14,.691,125,false,.062)
}

