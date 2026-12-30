import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {rng} from './math.js'
import {china,base,partition,skirting} from './teaching-kit.js'

// 7.4 s, at the north end of the lime-green entrance strip. The
// composition differs from the fine line print at the other end.
export function northPrint(ctx,g,y){
  const {b}=ctx
  const uv=b.atlas.draw('school:qiushi-north-print',97,217,(c,w,h)=>{
    c.fillStyle='#f8f7f5';c.fillRect(0,0,w,h)
    const red='#ac2834',navy='#1e2751',ink='#2b2732'
    const band=(x,z,width,height,angle,color)=>{
      c.save();c.translate(x,z);c.rotate(angle);c.fillStyle=color
      c.fillRect(-width/2,-height/2,width,height);c.restore()
    }
    band(62,56,2,81,.044,ink)
    band(67,56,2,73,.052,ink)
    band(49,78,43,9,.803,'#bbb343')
    band(32,68,12,12,.83,red)
    band(18,58,13,19,.888,red)
    band(51,91,69,17,.766,red)
    band(31,95,52,17,.765,navy)
    band(19,121,18,17,.811,navy)
    band(34,135,11,9,.68,red)
    band(16,163,2,28,-.131,ink)
    band(40,155,26,4,.86,red)
    band(59,186,24,8,.63,red)
    band(26,174,11,5,.47,'#b6a950')
    for(let j=0;j<6;j++)band(16+j*10,35+j*21,1,14,.59,ink)
  })
  partition(ctx,g,.688,.473,y,3.796,0xbebdb6,M.metal)
  b.face(g,0,y+1.975,.241,.639,1.41,china,M.sign,1,1,uv)
  skirting(b,g.sub(0,.239),.699,y,false)
}

// Only the blue and green fronts and the edge of the glass are visible
// when approaching the gallery. The dark bay sits under the return flight.
export function northMachines(ctx,g,y){
  const {b}=ctx
  for(const j of [-1,1]){
    const q=g.sub(j*.438,0),accent=j>0?0x5caa72:0x6ebcdb
    b.cub(q,0,y+1.018,0,.866,1.966,.712,0xced6d5,M.metal)
    b.cub(q,0,y+.087,.016,.781,.173,.655,base,M.metal)
    b.cub(q,0,y+.471,.36,.849,.691,.037,accent,M.panel)
    b.cub(q,-.129,y+1.291,.361,.544,1.255,.064,0x303e4a,M.glass)
    b.cub(q,.278,y+1.068,.371,.244,.593,.048,accent,M.panel)
    b.face(q,.279,y+1.462,.401,.134,.197,0x152f45,M.glass)
    b.cub(q,0,y+1.942,.371,.823,.076,.042,0xe8eef1,M.schoolLight)
    b.cub(q,-.128,y+.476,.381,.43,.132,.029,0x344350,M.metal)
    b.near(29,()=>{
      for(let i=0;i<5;i++){
        const h=y+.812+i*.214
        b.cub(q,-.128,h,.397,.529,.019,.016,0xb6c2c4,M.metal)
        for(let k=0;k<4;k++){
          const x=-.318+k*.125,c=[accent,0x536974,0x98554f,0xb4a071][(i*3+k)%4]
          b.face(q,x,h+.084,.399,.084,.113,c,M.panel)
          b.face(q,x,h+.154,.399,.041,.03,0x9aa2a7,M.metal)
        }
      }
      b.face(q,.277,y+1.462,.405,.108,.132,0x97e2da,M.schoolLight)
      b.face(q,.278,y+1.19,.401,.137,.048,0x222937,M.glass)
      for(let i=0;i<4;i++)b.face(q,-.121,y+.19+i*.037,.384,.487,.017,0x445862,M.metal)
      ctx.clear.face(q,-.128,y+1.298,.408,.537,1.246,0x88aabb,M.clear)
    })
    ctx.site.block(...q(0,.022),.872,.781,q.a,'prop',y+2.006)
  }
}

// The rear opening looks onto a small paved landing. The yellow
// crossed box is just beyond the dark mat, between two bicycle rows.
export function westApron(ctx,face){
  const {b,site}=ctx,top=.006
  const pad=face.sub(0,3.154),width=10.268,depth=4.811
  b.cub(pad,0,top-.071,0,width,.142,depth,0xa4a19a,M.roadSlab)
  site.platform(...pad(),width,depth,pad.a,top)
  site.reserve(...pad(),width,depth,pad.a)
  const box=face.sub(0,3.615)
  for(const s of [-1,1]){
    b.cub(box,0,top+.007,s*1.689,3.633,.008,.089,0xe9b649,M.stripe)
    b.cub(box,s*1.778,top+.006,0,.084,.007,3.371,0xe9b649,M.stripe)
    b.cub(box,0,top+.003+s*.001,0,.089,.005,4.823,0xe1b342,M.stripe,s*.812)
    b.cub(box,s*1.989,top+.003,-.328,.069,.006,4.389,0xe7e3d4,M.stripe)
  }
  const rug=face.sub(0,1.434)
  b.cub(rug,0,top+.01,0,2.276,.019,1.095,0x493d38,M.canvas)
  b.near(26,()=>{
    for(let i=-11;i<=11;i++)b.cub(rug,0,top+.02,i*.044,2.201,.006,.017,0x3c3733,M.panel)
  })
  site.platform(...rug(),2.276,1.095,rug.a,top+.021)
}

// Rounded umber urns, raised rims and a gilt scroll pattern. The feather
// leaflets follow each arched rib, including its narrower, drooping tip.
function pottedCycad(b,f){
  const rnd=rng(3453),gold=0xd0ab58
  const ring=(a,z,r,s,c)=>b.post(0,0,a,z,r,c,20,s,M.ceramic)
  ring(0,.064,.331,.344,0x46362a)
  ring(.064,.467,.304,.406,0x604831)
  ring(.468,.51,.438,.436,0x3f2e24)
  ring(.457,.475,.411,.408,gold)
  ring(.076,.097,.311,.318,0xb78c4a)
  ring(.511,.516,.382,.378,0x342b1e)
  for(let j=0;j<20;j++){
    const a=.314159*(j+.5),q=f.sub(0,0,a)
    const loc=(u,h)=>point(q,u,h,.307+(h-.064)*.251)
    for(const s of [-1,1]){
      const h=.271+.033*(j%2?1:-1)
      b.quad(loc(-.053,h-.013),loc(0,h+.037*s),loc(.061,h+.091*s),loc(.022,h+.014*s),gold,M.panel)
      b.quad(loc(.022,h+.014*s),loc(.061,h+.091*s),loc(0,h+.037*s),loc(-.053,h-.013),gold,M.panel)
    }
  }
  const trunk=t=>[.095*t,.459+1.107*t,.022*t*t]
  for(let i=0;i<13;i++){
    const h=i/13
    b.rod(trunk(h),trunk(h+.084),.152-h*.038,i%3?0x523825:0x6b5136,9,.163-.036*h,M.bark,false)
  }
  const palette=[0x415a28,0x556e2a,0x496629,0x608436,0x385f2c]
  for(let j=0;j<27;j++){
    const t=j/26,q=f.sub(.088,.014,2.399*j+rnd(-.09,.09)),c=palette[j%5]
    const span=rnd(.853,1.016)-.38*t*t,tilt=1.012+t*1.752
    const p=(v,u=0,r=0)=>point(q,u,1.441+t*.129+v*(tilt-v*1.431)+r,v*span)
    for(let k=0;k<5;k++)b.rod(p(k/5),p((k+1)/5),.015-k*.002,0x6e772f,4,.013-k*.002,M.bark,false)
    for(let k=0;k<18;k++){
      const v=.086+k*.05,w=.159*Math.pow(Math.sin(v*3.1416),.496)
      for(let s of [-1,1]){
        const A=p(v),B=p(v+.047),C=p(v+.154,s*w*.886,-.063),D=p(v+.094,s*w,-.044)
        b.quad(A,B,C,D,c,M.shoot)
        b.quad(D,C,B,A,c,M.shoot)
      }
    }
  }
}
export function cycad(ctx,f,y,s=1){
  place(ctx,'school:cycad',f,y,pottedCycad,44,s,s,s,false)
  // The lowest fronds reach shoulder and eye height well outside the pot.
  ctx.site.pole(f.x,f.z,.912*s,'prop',y+s*1.884)
}
