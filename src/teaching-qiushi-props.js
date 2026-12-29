import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {rng} from './math.js'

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
    const span=rnd(.965,1.136)-.47*t*t,tilt=1.012+t*1.752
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
  ctx.site.block(f.x,f.z,.832*s,.832*s,f.a,'prop',y+s*1.241)
}
