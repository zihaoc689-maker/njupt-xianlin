import {M} from './mesh.js'
import {TAU,rng} from './math.js'
import {place} from './details.js'
import {porchY as floor} from './meilan.js'
import {point} from './route-facade.js'

const iron=0x313335,white=0xe3e2d9
// Lan, 00:16–00:20. Open corrugated cases are edged in a darker kraft
// paper. Separate flaps, folds, tape and the handling marks catch the light.
function boxes(b,f){
  const card=0xc39962,inside=0xb18553,cut=0x87683d,tape=0xebc580
  const marks=b.atlas.draw('arcade:packing',131,66,c=>{
    c.strokeStyle=c.fillStyle='#533a29'
    c.lineWidth=1.6
    for(let j=0;j<3;j++)c.strokeRect(j*23+4,4,19,21)
    for(let j of [9,17]){
      c.fillRect(j-1,9,2,12)
      c.beginPath();c.moveTo(j-4,12);c.lineTo(j,7);c.lineTo(j+4,12);c.fill()
    }
    c.beginPath();c.arc(36.5,14,7,Math.PI,0);c.fill()
    c.fillRect(36,14,1.5,7)
    c.fillRect(58,13,2,7);c.fillRect(55,20,8,1)
    c.beginPath();c.arc(59,9,5,0,Math.PI);c.fill()
    for(let j=0;j<25;j++)c.fillRect(76+j*2,6,j%3===1?1:1.7,17)
    c.font='bold 15px Microsoft YaHei';c.fillText('小 心 轻 放',4,51)
    for(let j=0;j<3;j++)c.fillRect(85,34+6*j,39-6*j,2)
  })
  b.box(0,.145,0,.492,.29,.444,card,0,M.canvas)
  b.box(0,.146,0,.056,.293,.449,tape,0,M.panel)
  b.face(f,-.097,.119,.224,.218,.113,0xffffff,M.sign,1,1,marks)
  const t=f.sub(.011,-.007,.081)
  b.cub(t,0,.306,0,.488,.027,.39,inside,M.canvas)
  for(const s of [-1,1]){
    b.cub(t,.238*s,.413,0,.012,.23,.391,card,M.canvas)
    b.cub(t,0,.413,.191*s,.489,.229,.012,card,M.canvas)
    b.cub(t,0,.526,.191*s,.489,.005,.013,cut,M.wood)
    const h=.532+(s===1?.031:.129),z=s===1?.366:-.301
    b.quad(point(t,-.242,.524,.19*s),point(t,.242,.524,.19*s),
      point(t,.242,h,z),point(t,-.242,h,z),card,M.canvas)
    b.rod(point(t,-.242,h,z),point(t,.242,h,z),.0038,cut,5)
    const x=s*(s<0?.288:.337),y=s<0?.711:.663
    b.quad(point(t,.24*s,.521,-.187),point(t,x,y,-.185),
      point(t,x,y,.177),point(t,.24*s,.521,.188),tape,M.canvas)
    b.rod(point(t,x,y,-.185),point(t,x,y,.177),.003,inside,5)
  }
  b.face(t,0,.391,.199,.207,.095,0xffffff,M.sign,1,1,marks)
  for(let x of [-.128,.142])b.cub(t,x,.322,.013,.2,.005,.31,0x946c43,M.canvas)
}
function table(b){
  b.box(0,.724,0,1.288,.047,.539,white,0,M.panel)
  b.box(0,.692,0,1.182,.024,.477,0x4b5257,0,M.metal)
  for(let s of [-1,1]){
    for(let j of [-1,1]){
      const u=s*.498,v=j*.214
      b.rod([u,.674,v],[u*1.06,.032,v],.016,iron,8,.016,M.metal)
      b.rod([u*1.06,0,v],[u*1.06,.049,v],.021,iron,8)
      b.rod([u,.366,v],[u*.499,.696,v],.007,iron,6)
      b.box(u*.745,.545,v,.032,.034,.056,0x555858)
    }
    b.rod([s*.513,.291,-.208],[s*.513,.291,.208],.012,iron,6)
  }
}
// The small yellow four-wheeler is tucked up against the low wall at
// the end of the Mei screening tiles in the downward pan at 00:41.8.
function balanceBike(b){
  const yellow=0xffda29,blue=0x323888
  for(const s of [-1,1])for(let j of [-1,1]){
    const z=s*.178
    const rim=(x0,x1,r,c)=>b.rod([j*x0,.078,z],[j*x1,.078,z],r,c,18)
    rim(.077,.113,.079,0xcbcdd0)
    rim(.071,.117,.052,blue)
    rim(.035,.12,.017,yellow)
    for(let k=0;k<5;k++){
      const a=k*TAU/5
      b.rod([.12*j,.078,z],[.118*j,.078+.049*Math.sin(a),z+.049*Math.cos(a)],.005,white,6)
    }
  }
  b.rod([0,.091,-.178],[0,.091,.186],.047,yellow,10)
  b.rod([0,.085,-.172],[0,.381,-.126],.024,yellow,10)
  b.rod([0,.129,-.117],[0,.182,.113],.048,yellow,9)
  b.rod([0,.189,-.108],[0,.189,.085],.053,blue,10,.067)
  b.ball(0,.239,.04,.086,.034,.133,yellow,15,7,M.paint)
  b.rod([-.164,.38,-.126],[.164,.38,-.126],.016,yellow,12)
  for(let j of [-1,1])b.rod([.132*j,.38,-.126],[.167*j,.38,-.126],.021,blue,9)
  b.rod([0,.183,-.159],[0,.257,-.147],.036,blue,10)
}

function easel(b){
  const menu=b.atlas.draw('arcade:menu',176,215,(c,w,h)=>{
    c.fillStyle='#ebe9d8';c.fillRect(0,0,w,h)
    c.fillStyle='#173f37';c.fillRect(0,0,w,30)
    c.font='bold 16px Microsoft YaHei';c.fillStyle='#fffdeb'
    c.fillText('咖 啡 · 茶 饮',41,21)
    for(let i=0;i<4;i++){
      const x=i%2*84+43,y=i<2?71:157
      c.fillStyle=i<2?'#e2dac0':'#c7d4c5';c.beginPath();c.arc(x,y,28,0,TAU);c.fill()
      c.fillStyle=['#784933','#b17b4e','#7c9d61','#d8a058'][i]
      c.beginPath();c.moveTo(x-14,y-21);c.lineTo(x+14,y-21);c.lineTo(x+10,y+18);c.lineTo(x-10,y+18);c.fill()
      c.fillStyle='#f8edda';c.fillRect(x-15,y-23,30,5)
      c.fillStyle='#2b6244';c.beginPath();c.arc(x,y-1,7,0,TAU);c.fill()
      c.fillStyle='#203e34';c.font='bold 12px Microsoft YaHei'
      c.fillText(['美式咖啡','拿铁咖啡','抹茶拿铁','红茶拿铁'][i],x-24,y+39)
      c.fillRect(x-22,y+44,44,1)
    }
  })
  for(const s of [-1,1]){
    const leg=(x,y)=>[x*s,y,.249-y*.255]
    for(const side of [-1,1]){
      b.rod(leg(.321*side,.018),leg(.321*side,.954),.018,iron,7,.018,M.metal)
      b.box(.321*side,.031,.24*s,.049,.048,.061,0x191b1c)
    }
    const p=(x,y)=>[s*x,y,(.259-y*.255)*s]
    const panel=(x,h,l,col,kind,uv)=>{
      const edge=(a,y)=>[s*a,y,(.259+l-y*.255)*s]
      b.quad(edge(-x,.137-h),edge(x,.137-h),edge(x,.889+h),edge(-x,.889+h),col,kind,uv)
    }
    panel(.319,.028,0,iron,M.panel)
    panel(.293,0,.003,0xffffff,M.sign,menu)
    for(const y of [.113,.914])b.rod(p(-.327,y),p(.327,y),.014,iron,7)
    b.rod([.318*s,.337,-.159],[.318*s,.337,.159],.012,0x677177,7)
    b.rod([.31*s,.937,0],[.339*s,.937,0],.033,0x424449,10)
  }
}
// A splash with a few broken tracks along a paving joint at 00:43.
// Keep the gaps transparent so the original stone and reflected light show.
function trackedStain(b){
  const texture=b.atlas.draw('arcade:spill',148,240,c=>{
    const random=rng(121),blob=(x,y,w,h)=>{
      for(let i=0;i<45;i++){
        const a=random(0,TAU),r=Math.sqrt(random())
        c.fillStyle=['#7c7161','#645b51','#706456','#8a8176'][i%4]
        c.beginPath()
        c.ellipse(x+w*r*Math.cos(a),y+h*r*Math.sin(a),w*random(.072,.56),h*random(.16,.41),random(-.46,.46),0,TAU)
        c.fill()
      }
    }
    for(let i=0;i<110;i++){
      c.fillStyle='#796e60';c.beginPath();c.arc(random(17,128),random(56,220),random(.39,1.61),0,TAU);c.fill()
    }
    blob(72,151,23,26);blob(75,180,16,18);blob(82,209,14,5)
    blob(79,111,8,4);blob(63,99,11,7);blob(66,70,13,10);blob(77,53,9,8)
    blob(56,32,14,9);blob(74,24,11,7)
  })
  b.floor(0,.0063,0,.777,1.406,0xdddddd,0,M.sign,texture)
}
export function arcadeProps(ctx,L,E){
  const items=[]
  const set=(name,f,model,w,d,h)=>{
    place(ctx,'arcade:'+name,f,floor,model,44)
    items.push(ctx.site.block(...f(),w,d,f.a,'prop',floor+h))
  }
  set('boxes',L.g.sub(26.827,4.427,-1.575),boxes,.566,.514,.697)
  set('table',L.g.sub(35.727,.71),table,1.288,.539,.762)
  set('toy',E.g.sub(15.342,3.887,Math.PI-.146),balanceBike,.334,.509,.407)
  set('easel',E.g.sub(38.327,1.307,-.699),easel,.658,.497,.967)
  place(ctx,'arcade:spill',E.g.sub(22.409,2.982,Math.PI),floor,trackedStain,37,1,1,1,false)
  ctx.site.southRide.arcadeProps=items
}
