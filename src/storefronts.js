import {meiPortal} from './mei-portal.js'
import {frame,pt,rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {gallery,porchY,coffeeSign,cladColumn} from './meilan.js'
import {shopLight,shopGlow} from './arcade-light.js'
import {castLetter} from './lettering.js'
import {lit,burgerBoard,comboMenu,notice,flameBox,fireCabinet} from './shop-graphics.js'
import {teaWindow,teaFront,printFront,marketFascia} from './mei-tea.js'
import {produceWindow,produceFront} from './mei-produce.js'
import {lycheeFront,serviceYard} from './mei-court.js'
import {point,alloy,whiteTile,gasket} from './route-facade.js'
import {optician,serviceCounter,mobileHall,retailDoor,backDoors} from './lan-display.js'
import {laneDetail} from './shop-lane.js'
import {meilanAprons} from './meilan-aprons.js'

const cream=0xf9f1dd,iron=0x303a3b,brass=0xc5a270,metal=0x929998,red=0xc81e26,sky=0x1b639d
const north=-Math.PI*.5,lift=porchY+.051
const goods=[0xf1d7a0,0xcd4636,0x617992,0xe9a23c,0xf8e9c5,0x759e69,0x6ea3a6,0xbb6a63,0x525570]
function rack(b,f,type){
  const rand=rng(type.length*913),wood=0xb2875e
  b.box(0,.972,-.28,1.52,1.868,.084,0x534735,0,M.wood)
  for(const s of [-1,1])b.box(s*.748,.967,0,.052,1.891,.59,wood,0,M.wood)
  const drinks=type==='market'||type==='tea'
  for(let i=0;i<5;i++){
    const y=.093+i*.443
    b.box(0,y,0,1.526,.046,.584,wood,0,M.wood)
    b.box(0,y,.299,1.516,.037,.011,cream)
    if(i===4)break
    const n=drinks?9:14
    for(let j=0;j<n;j++){
      const x=((j+.5)/n-.5)*1.41
      const c=goods[drinks?Math.floor(j/3+i*2)%9:Math.floor(rand(0,9))]
      if(drinks){
        b.post(x,.123,.026+y,.27+y,.061,c,7)
        b.post(x,.123,.27+y,.343+y,.061,c,7,.032)
        b.post(x,.123,.339+y,.368+y,.037,cream,7)
        b.post(x,.123,.113+y,.193+y,.0625,cream,7)
      }else{
        const h=rand(.244,.374)
        b.box(x,y+.021+h*.5,.057,.094,h,.33,c,0,M.canvas)
        b.box(x,y+.071,.224,.071,.015,.01,cream)
        b.box(x,y+h-.071,.224,.056,.061,.01,0xefdfc0)
      }
    }
    for(const s of [-1,1])b.box(s*.366,y-.016,.313,.139,.063,.017,0xf4cd6b)
  }
}
function fruitStand(b,f){
  const colors=[0x90b33d,0xe04d26,0xf8a631,0xeece53,0x95b443,0xb4352d]
  const r=rng(44)
  b.box(0,.314,0,2.31,.647,.983,0x725034,0,M.wood)
  for(let i=0;i<6;i++){
    const x=(i%3-1)*.785,z=i>2?-.25:.25,h=i>2?.861:.681
    b.box(x,h-.12,z,.757,.32,.494,0xa97d4c,0,M.wood)
    b.box(x,h+.052,z,.767,.062,.511,0xd2a670,0,M.wood)
    for(let k=0;k<11;k++){
      const a=k<8?x+(k%4-1.5)*.17:x+(k-9)*.17
      b.ball(a,h+.113+r(-.02,.02)+(k<8?0:.124),z+(k<8?(k>3?-.104:.104):0),
        .093,.094,.102,colors[i],8,4)
    }
    b.box(x,h+.045,z+.264,.26,.092,.021,0xffedcd)
    b.box(x,h+.041,z+.276,.155,.018,.012,0xaf3931)
  }
}
function washer(b,f){
  b.box(0,.44,0,.82,.88,.778,0xd9e0dc,0,M.panel)
  for(const [z,r,c] of [[.385,.303,0x3e4c54],[.414,.278,0x9eafaf],[.446,.235,0x263644]]){
    b.rod([0,.385,z],[0,.385,z+.035],r,c,24,r,M.metal)
  }
  b.box(0,.777,.395,.767,.137,.067,0x34404b)
  b.box(.061,.775,.434,.196,.051,.017,0x689baf,0,M.light)
}



// A continuous tiled return at each tenancy. Setbacks are measured from
// the same arcade centre line as the columns and the paving, in metres.
function shell(ctx,lane,a,d,v,name,clad=0xe9e8e1){
  const {g}=lane,{b,site}=ctx
  const f=g.sub((a+d)*.5,v),w=d-a,D=v+2.577
  const body=site.block(...f(0,-D*.5),w,D,g.a,'building',4.593)
  lane.shops.push({f,a,d,v,name,body})
  b.cub(f,0,2.459,.092-D,w-.012,4.268,.184,clad,M.arcadeTile)
  b.cub(f,0,4.231,-D*.5,w-.022,.756,D,clad,M.panel)
  b.cub(f,0,.384,.086-D,w-.004,.127,.255,0x75767a,M.granite)
  b.cub(f,0,3.427,-D*.5,w-.018,.101,D,whiteTile,M.soffit)
  for(const s of [-1,1]){
    b.cub(f,s*(w/2-.083),2.133,-D*.5,.166,3.577,D,clad,M.arcadeTile)
    b.cub(f,s*(w/2-.089),.475,-D*.5,.181,.319,D+.037,0x90918d,M.granite)
  }
  b.cub(f,0,.373,-D*.5,w-.136,.092,D,0xccc7bc,M.tile)
  return {f,w,D}
}

// The existing displays are shallow models, visible through real window
// glass. Keep the collision plane at the storefront, including when open.
function display(ctx,f,w,D,type){
  const {b}=ctx
  if(type==='tea')return teaWindow(b,f)
  if(type==='produce')return produceWindow(ctx,f)
  const back=type==='market'||type==='fruit'||type==='coffee'?'market':'book'
  const n=Math.max(1,Math.floor((w-.414)/1.623)),l=(w-.422)/n
  b.face(f,0,1.912,.222-D,w-.322,2.984,type==='coffee'?0x826143:0xe4e2dc,type==='coffee'?M.wood:M.panel)
  for(let k=0;k<n;k++){
    const u=l*(k+.5-n/2),q=f.sub(u,.678-D)
    if(type==='wash'){
      for(const x of [-.426,.426])for(const y of [.05,.957])place(ctx,'washer',q.sub(x,0),lift+y,washer,64)
    }else if(type==='phone'){
      b.cub(q,0,.796,.288,l-.054,.829,.78,0xeeeeec,M.panel)
      b.cub(q,0,1.216,.291,l,.048,.828,0xb0dcf1,M.ice)
      notice(b,q,0,2.167,-.351,l*.758,1.425,k%2?'5G 校园':'中国移动',k%2?0x359ece:0x70b142,k%2?'服务指南':'宽带业务')
    }else if(type==='print'){
      b.cub(q,0,.914,.289,l-.073,.964,.826,0xf4f4eb,M.panel)
      for(let j=0;j<4;j++){
        b.cub(q,0,.612+.152*j,.708,l-.164,.133,.055,0xb6b6b4,M.panel)
        b.cub(q,.218,.64+.152*j,.745,.265,.051,.036,iron,M.metal)
      }
      b.cub(q,0,1.473,.28,l,.159,.931,0x717f82,M.panel)
      b.cub(q,-.174,1.603,.3,l*.65,.183,.794,0xe8e9e0,M.panel)
    }else if(type==='optics'){
      b.cub(q,0,1.479,0,l-.031,2.031,.274,0xf1ede1,M.panel)
      for(let j=0;j<5;j++){
        b.cub(q,0,1.184+.241*j,.255,l-.046,.036,.319,0xe3d5c3,M.panel)
        for(let k=-2;k<=2;k++){
          b.cub(q,.302*k,1.244+.241*j,.293,.169,.038,.109,0x3c3430,M.metal)
          b.cub(q,.302*k,1.238+.241*j,.282,.072,.054,.147,cream,M.panel)
        }
      }
      b.cub(q,0,2.545,.066,l-.04,.047,.49,cream,M.lightBox)
    }else if(type==='coffee'){
      b.cub(q,0,1.074,0,l,1.485,.73,0xb87949,M.wood)
      b.cub(q,0,1.802,.038,l,.113,.858,0xe8cfac,M.wood)
      b.cub(q,0,2.542,-.273,l-.137,.941,.14,0x273733,M.panel)
      const menu=b.atlas.draw('coffee:window',199,109,(c,w,h)=>{
        c.fillStyle='#21302a';c.fillRect(0,0,w,h)
        c.font='bold 14px Georgia';c.fillStyle='#f7ebc9';c.fillText('COFFEE',15,20)
        c.fillStyle='#ccad73';c.fillRect(13,27,172,1)
        for(const [i,q] of ['浓缩咖啡   Espresso','美式咖啡   Americano','拿铁           Caffè Latte','卡布奇诺   Cappuccino'].entries()){
          c.fillStyle='#fff8e3';c.font='12px Microsoft YaHei';c.fillText(q,15,44+18*i)
          c.fillStyle='#a7c3b4';c.fillRect(155,40+18*i,23,1)
        }
      })
      b.face(q,0,2.543,-.192,l-.166,.884,0xffffff,M.litSign,1,1,menu)
    }else place(ctx,'wall-rack:'+back,q,lift+.064,(b,f)=>rack(b,f,back),65,Math.min(1.25,l/1.53),1.14,1)
    b.cub(q,0,3.344,.513,l-.221,.043,.179,type==='coffee'?0xffd391:0xf2f6ff,M.lightBox)
  }
  for(let s of [-1,1]){
    if(w<4.28)continue
    const q=f.sub((w/4+.399)*s,-.823)
    if(type==='fruit')place(ctx,'fruit',q,lift+.061,fruitStand,76,Math.min(1,(w*.5-1.477)/2.5),1,1)
    if(type==='market')for(let j of [-1,1])place(ctx,'display:market',q.sub(.787*j,0),lift+.056,(b,f)=>rack(b,f,'market'),68,.96,.773,1)
    if(type==='coffee'||type==='phone'||type==='optics'){
      const wood=type==='coffee',p=w*.5-1.537
      b.cub(q,0,.773,0,p,.839,.699,wood?0x774531:0xdcdeda,wood?M.wood:M.panel)
      b.cub(q,0,1.241,0,p+.195,.089,.863,wood?0xd6a062:whiteTile,M.panel)
      if(type==='optics'){
        ctx.clear.cub(q,0,1.413,0,p,.251,.743,0xb8c8d1,M.clear)
        b.cub(q,0,1.532,0,p+.033,.032,.796,0xb6c4be,M.ice)
      }
      for(let j=-1;j<=1;j++){
        if(wood){
          b.post(...q(j*.29,.079),1.283,1.449,.057,cream,9,.071,M.ceramic)
          b.post(...q(j*.29,.079),1.443,1.457,.071,0x385547,9,.071)
        }else b.cub(q,j*.367,1.331,0,.169,.095,.244,j?sky:0x364042,M.panel)
      }
    }
  }
}

// Translucent strips fastened above the copy shop and barber entrances.
// A shallow crease, paired edge cords and individual kick weights catch
// grazing light on the walk past the window.
function vinylFlap(b,clear,f,x,i){
  const lift=.017*Math.cos(3.167*i+f.x),bulge=.042+.018*Math.sin(f.x+11*i)
  const h=.493+lift,z=.089+.013*(i%2)
  const p=(u,t)=>point(f,x+.116*u+.006*t*t*Math.sin(i*17),3.095-t*(3.095-h),
    z+bulge*Math.sin(2.81*t)*(.87+.184*u)+.012*u*u)
  for(let j=0;j<6;j++)for(let side of [-1,1]){
    const u=side<0?-1:0,t=j/6,v=(j+1)/6
    clear.quad(p(u,v),p(u+1,v),p(u+1,t),p(u,t),0xcbd9da,M.vinylFlap,
      [(u+1)*.5,1-v,(u+2)*.5,1-v,(u+2)*.5,1-t,(u+1)*.5,1-t])
  }
  b.cub(f,x,3.071,z+.021,.218,.053,.033,alloy,M.metal)
  b.cub(f,x+.006*Math.sin(i*17),h+.064,z+.019,.215,.136,.037,0x525553,M.metal)
  b.cub(f,x,h+.129,z+.04,.216,.013,.009,0xb1b4a8,M.metal)
  b.near(29,()=>{
    for(let j=0;j<6;j++)b.rod(p(.977,j/6),p(.977,(j+1)/6),.004,0xe7eeeb,5,.004,M.ice,false)
    for(let s of [-1,1]){
      b.ball(...point(f,x+.073*s,h+.088,z+.039),.009,.009,.007,alloy,7,4,M.metal)
      b.ball(...point(f,x+.073*s,3.073,z+.038),.008,.008,.006,iron,7,4,M.metal)
    }
  })
}

function glass(ctx,lane,a,d,v,name,sub,paint,light,type='market',text=0xffffff,trim=metal){
  const {b,clear,site}=ctx
  const {f,w,D}=shell(ctx,lane,a,d,v,name)
  const dark=type==='unlit',coffee=type==='coffee',curtain=type==='print'
  const retail=name.startsWith('校之友')
  const width=w-.392,side=(width-1.832)*.5
  if(type==='parcel')serviceCounter(ctx,f)
  else if(!dark)b.near(93,()=>display(ctx,f,w,D,type))
  b.cub(f,0,3.745,.051,w-.034,1.072,.397,paint,dark||coffee?M.panel:M.lightBox)
  for(const y of [3.204,4.266])b.cub(f,0,y,.257,w-.021,.046,.065,coffee?0xffc367:trim,coffee?M.lightBox:M.metal)
  if(coffee){
    castLetter(b,f,1.238,3.726,.338,5.635,.702,.089,name,text,0x654331,{size:58,font:'Arial',space:.011},M.litSign)
  }else if(name&&name!=='水果园'&&name!=='便利店'){
    lit(b,f,0,3.813,.273,Math.min(width-.1,name.length*.658),.639,name,text,54,{space:.111})
    if(sub)lit(b,f,0,3.397,.275,Math.min(width-.1,sub.length*.155),.175,sub,text,23,{space:.145})
  }
  if(coffee)coffeeSign(b,f,.155)
  if(!dark){
    const count=Math.max(2,Math.floor(w/1.755))
    const color=coffee?[1,.594,.172]:type==='print'?[.875,.871,1]:[.976,.928,.784]
    for(let j=0;j<count;j++)shopGlow(site,f,w*((j+.5)/count-.5),coffee?4.208:3.643,.363,3.766,color,coffee?.137:.087)
    if(coffee)shopGlow(site,f,-3.344,3.731,.621,2.145,[.772,1,.601],.134)
  }
  b.cub(f,0,3.103,.044,w-.21,.136,.21,trim,M.metal)
  b.cub(f,0,.424,.055,w-.283,.081,.149,trim,M.metal)
  for(let s of [-1,1]){
    const q=s*(.916+side*.5)
    if(side>.01){
      const n=Math.max(1,Math.round(side/1.495)),span=side/n
      for(let k=0;k<n;k++){
        const u=q+(k+.5-n/2)*span
        if(dark)b.face(f,u,1.777,.024,span-.032,2.723,0x354450,M.pane,1)
        else clear.face(f,u,1.777,.024,span-.032,2.723,0x74a0aa,M.arcadePane)
        b.cub(f,u+(s*span/2),1.777,.023,.054,2.727,.104,trim,M.metal)
      }
      if(!coffee)b.cub(f,q,2.729,.027,side,.049,.108,trim,M.metal)
      b.cub(f,q,.553,0,side,.292,.294,coffee?0x2c2825:whiteTile,M.granite)
    }
    const u=s*.457
    if(curtain){
      for(let z=0;z<4;z++){
        const x=s*(.122+z*.228)
        vinylFlap(b,clear,f,x,s<0?3-z:4+z)
      }
    }else if(retail&&s<0){
      clear.face(f,u,2.899,.047,.91,.326,0x7792a3,M.arcadePane)
      b.cub(f,u,2.732,.077,.926,.051,.122,trim,M.metal)
    }else{
      clear.face(f,u,1.577,.096,.904,2.298,0x98b3bf,M.arcadePane)
      clear.face(f,u,2.899,.047,.91,.326,0x7792a3,M.arcadePane)
      b.cub(f,u,2.732,.077,.926,.051,.122,trim,M.metal)
      b.cub(f,u,.498,.081,.913,.092,.082,trim,M.metal)
      if(type!=='optics'&&type!=='parcel'){
        b.cub(f,s*.124,1.583,.175,.039,coffee?1.356:.794,.048,coffee?brass:iron,M.metal)
        for(let y of coffee?[.952,2.217]:[1.206,1.943])b.cub(f,s*.124,y,.123,.04,.039,.149,trim,M.metal)
      }
    }
    b.cub(f,s*.919,1.791,.042,.069,2.759,.167,trim,M.metal)
  }
  if(retail)retailDoor(ctx,f,type==='market')
  else if(!curtain)b.cub(f,0,1.576,.087,.027,2.352,.061,trim,M.metal)
  b.cub(f,0,.372,.209,1.941,.091,.421,0xbdbbb1,M.granite)
  if(!dark){
    const c=coffee?0xffd47b:0xe9f4ff
    for(let j=0;j<4;j++)b.post(...f((j-1.5)*width*.242,.178),3.17,3.213,.069,c,10,.069,M.lightBox)
  }
  const litWidth=w*.734
  shopLight(site,f.sub(0,.317),litWidth,D+1.21,coffee?3.573:type==='print'?4.779:5.883,light)
  if(!dark)shopLight(site,f.sub(0,-1.725),litWidth,1.91,1.961,light.map(x=>x*.863))
  return f
}

function shutter(ctx,lane,a,d,v,name='',c=0x868b88,color=cream){
  const {f,w}=shell(ctx,lane,a,d,v,name)
  const {b}=ctx
  b.cub(f,0,1.784,0,w-.181,2.906,.142,0xadb2b2,M.louvre)
  b.cub(f,0,.427,.053,w-.177,.189,.137,metal,M.metal)
  for(let s of [-1,1])b.cub(f,s*(w/2-.156),1.773,.062,.123,2.933,.139,metal,M.metal)
  b.cub(f,0,3.628,.054,w-.011,1.017,.387,c,M.panel)
  if(name)b.label(f,0,3.667,.271,Math.min(w-.25,name.length*.568),.628,name,color,{size:42,space:.171})
  return f
}

function burger(ctx,lane){
  const {g}=lane,{b,site,clear}=ctx
  const a=-5.437,d=1.173,v=1.347
  const {f,w}=shell(ctx,lane,a,d,v,'汉堡炸鸡',0x332c39)
  const lemon=0xf5b925,green=0x76be49,neon=0xf357de
  // The north elevation opens across the uphill end of the lane. A lit
  // comb soffit turns the corner above a green and cream forecourt.
  const face=g.sub(a,-1.102,north)
  b.cub(face,0,2.394,0,4.876,4.113,.27,0x739540,M.panel)
  b.cub(face,0,1.063,.159,4.898,1.471,.127,green,M.lightBox)
  b.cub(face,0,3.618,.181,4.908,.839,.226,lemon,M.lightBox)
  // The yellow street sign and the pink poster facing into the arcade
  // carry different lettering in the recording.
  for(const [z,ink] of [[.313,0x307242],[.326,0xffffed]])
    lit(b,face,-1.171+(z-.326)*2,3.624+z-.326,z,2.267,.596,'Lord Burger',ink,65,{font:'Georgia,serif',space:-.039,bold:900})

  lit(b,face,1.214,3.688,.31,2.166,.509,'汉堡炸鸡',cream,46)
  lit(b,face,1.214,3.361,.311,1.928,.161,'LORD BURGER',cream,29,{font:'Arial Black',space:0})
  b.cub(face,0,3.144,.176,4.891,.083,.281,cream,M.lightBox)
  for(const y of [3.254,3.984])b.cub(face,0,y,.298,4.912,.024,.066,cream,M.lightBox)
  burgerBoard(b,face,1.267,2.281,.255,2.196,1.344,true)
  b.cub(face,-.439,2.125,.161,1.153,1.911,.086,0x478929,M.metal)
  comboMenu(b,face)
  // North window. The two sliding sashes close over the stainless
  // take-out ledge. A little illuminated order display hangs below.
  const pos=face.sub(-1.728,.185)
  b.cub(pos,0,1.836,0,1.271,2.417,.076,0x314637,M.metal)
  b.face(pos,0,1.971,.043,1.162,1.958,0xa9ceba,M.pane,2,1)
  for(let s of [-1,1]){
    const k=s<0?.074:.099
    for(let i of [-1,1])b.cub(pos,s*.286+i*.284,1.913,k,.025,2.063,.034,alloy,M.metal)
    for(let y of [.885,2.273,2.943])b.cub(pos,s*.286,y,k,.563,.034,.047,alloy,M.metal)
    clear.face(pos,s*.286,1.878,k,.529,1.993,0x92afae,M.arcadePane)
    b.cub(pos,s*.084,1.734,k+.043,.018,.234,.046,gasket,M.metal)
  }
  b.cub(pos,0,.762,.109,1.267,.907,.182,0x5fa549,M.panel)
  b.cub(pos,0,1.233,.267,1.42,.072,.427,alloy,M.metal)
  b.cub(pos,0,1.193,.226,1.255,.028,.293,gasket,M.metal)
  b.cub(pos,.031,2.733,.151,.969,.311,.069,0x272e33,M.metal)
  lit(b,pos,-.187,2.746,.188,.372,.148,'取餐',0xffd477,24)
  lit(b,pos,.241,2.747,.188,.362,.202,'031',0xb2efff,30,{font:'Consolas'})
  for(let x of [-.436,-.226]){
    b.cub(pos,x,1.428,.237,.167,.322,.154,0xc1986c,M.canvas)
    b.cub(pos,x,1.567,.237,.174,.046,.162,0xc5a273,M.canvas)
    b.face(pos,x,1.436,.318,.072,.107,0xefe7cb,M.paint)
  }
  site.block(...pos(0,.178),1.288,.442,pos.a,'prop',1.618)
  b.cub(face,0,3.094,.296,4.923,.059,.323,0xb6975c,M.metal)
  for(let i=-5;i<=5;i++){
    b.post(...face(i*.44,.366),3.048,3.087,.076,brass,12,.087,M.metal)
    b.post(...face(i*.44,.366),3.041,3.052,.061,0xffedbf,12,.061,M.lightBox)
  }
  for(const [i,name] of ['现制汉堡','鲜炸小食','缤纷饮品'].entries()){
    const u=.605+.671*i
    b.rod(point(face,u-.229,1.327,.232),point(face,u-.229,1.327,.245),.086,cream,12,.086,M.lightBox)
    lit(b,face,u+.071,1.327,.247,.401,.148,name,cream,20)
  }
  // The canopy and the striped landing do not cover the stair treads.
  const canopy=face.sub(-.274,1.748)
  b.cub(canopy,0,4.261,0,5.667,.223,3.598,0xe1e0d9,M.metal)
  for(let j=0;j<19;j++){
    b.cub(canopy,(j-9)*.296,4.048,0,.161,.198,3.511,whiteTile,M.panel)
    b.cub(canopy,(j-9)*.296,3.944,0,.126,.021,3.471,0xfff8ea,M.lightBox)
  }
  for(let s of [-1,1]){
    const q=canopy.sub(s*2.688,1.53)
    b.post(...q(),-.061,4.278,.068,0x285c42,12,.068,M.metal)
    b.post(...q(),-.066,.66,.113,0x254438,12,.111,M.paint)
    site.pole(...q(),.111,'column',4.288)
  }
  site.block(...canopy(),5.671,3.618,canopy.a,'roof',4.411,3.918)
  for(let j=-2;j<=2;j++)shopGlow(site,face,j*.994,3.663,.385,4.116,[1,.857,.416],.142)
  for(let x of [-2.74,-1.117,.62,2.592])shopGlow(site,f,x,3.775,.712,3.998,[1,.39,.789],.214)
  shopGlow(site,f,-2.592,2.074,.373,2.931,[1,.169,.872],.184)
  shopLight(site,face.sub(0,1.131),4.17,2.62,6.786,[1.359,1.37,.932],.147)
  shopLight(site,face.sub(0,.247),4.262,1.11,2.637,[.218,.371,.071])
  b.cub(f,0,2.147,.016,w,3.587,.144,0x271c2c,M.panel)
  b.cub(f,0,.898,.119,w,1.091,.103,0x161924,M.metal)
  for(let j=0;j<8;j++){
    const x=(j-3.5)*.801
    b.cub(f,x,.896,.183,.704,.907,.054,0x362632,M.metal)
    b.cub(f,x,.892,.215,.656,.856,.041,0x18151f,M.panel)
  }
  for(let h of [.446,1.407,1.48])b.cub(f,0,h,.18,w-.084,.024,.114,brass,M.metal)
  burgerBoard(b,f,-1.433,2.483,.219,1.459,1.858)
  b.near(92,()=>flameBox(b,f))
  lit(b,f,.995,3.527,.216,2.461,.302,'TRICKBURGER',0xffecbf,32)
  // Curved lip above the fryer poster, with two staggered rows of bulbs.
  const lip=f.sub(.862,.287)
  for(let i=0;i<20;i++){
    const j=t=>Math.PI*(t/20-.5),edge=t=>.39*Math.cos(j(t))
    const cap=(t,y)=>point(lip,1.47*Math.sin(j(t)),y,edge(t))
    b.quad(cap(i,3.81),cap(i+1,3.81),cap(i+1,3.944),cap(i,3.944),0x843452,M.metal)
    b.tri(point(lip,0,3.812,0),cap(i,3.812),cap(i+1,3.812),0x882c47,M.panel)
    if(i>2&&i<17){
      for(const n of [.437,.864])
        b.ball(...point(lip,1.386*Math.sin(j(i+(n<.5?.36:0))),3.786,edge(i)*n),.039,.044,.039,0xffc855,8,4,M.lightBox)
    }
  }
  shopLight(site,f.sub(2.176,.946),2.828,1.37,7.632,[.37,.103,.556])
  shopLight(site,f.sub(4.479,2.871),2.126,3.1,4.714,[.174,.048,.321])
  b.cub(f,0,1.472,.232,6.394,.016,.012,0xffeba9,M.lightBox)
  for(const s of [-1,1]){
    for(let j=-1;j<=1;j++){
      for(let k=0;k<16;k++){
        const p=t=>point(f,s*(2.702+.374*Math.cos(t)),2.621+j*.874+.44*Math.sin(t),.217)
        b.rod(p(-Math.PI/2+Math.PI*k/16),p(-Math.PI/2+Math.PI*(k+1)/16),.024,neon,6,.024,M.lightBox)
      }
      if(s<0)lit(b,f,-2.674,2.622+j*.874,.244,.513,.623,'堡汉鸡'[j+1],neon,35)
    }
  }
  shopLight(site,f.sub(0,.247),w-.71,1.865,6.472,[.671,.232,.99])
  shopLight(site,f.sub(-2.42,.272),.656,1.235,4.809,[.653,.094,.429])
}

function decalBand(b,f,w,color,caption){
  for(let s of [-1,1]){
    b.cub(f,s*w*.251,1.438,.121,w*.492,.123,.028,color,M.paint)
    const n=Math.max(1,Math.floor(w*.5/1.242))
    for(let j=0;j<n;j++)b.label(f,s*(j+.5)*w*.499/n,1.439,.141,.794,.102,caption,whiteTile,{size:19})
  }
}
function blade(b,f,u,h,words,col){
  const side=f.sub(u,.672,north)
  b.cub(side,0,h+.327,0,1.252,.051,.076,iron,M.metal)
  for(const [r,d,c] of [[.441,.096,col],[.408,.117,0xfffaf1]]){
    b.rod(point(side,0,h,-d),point(side,0,h,d),r,c,24,r,r<.42?M.lightBox:M.metal)
  }
  for(let a of [0,Math.PI])b.label(side.sub(0,0,a),0,h,.124,.619,.341,words,col,{size:39})
}
function panelColumn(ctx,lane,u,v,r=.306){
  const f=lane.g.sub(u,v)
  cladColumn(ctx.b,f,4.548,r)
  ctx.site.pole(...f(),r+.011,'column',4.561)
}
function lanShops(ctx,lane){
  const {b,site}=ctx,{g}=lane
  burger(ctx,lane)
  const dark=glass(ctx,lane,1.287,9.31,1.035,'','',0x666c71,[.027,.039,.092],'unlit',cream,gasket)
  for(let j=-1;j<=1;j++){
    b.face(dark,2.614*j,1.622,.106,1.531,1.097,0x557579,M.pane)
    notice(b,dark,2.614*j,1.604,.146,.534,.742,'服务时间',sky,'校园服务')
  }
  shutter(ctx,lane,9.42,14.81,.907)
  panelColumn(ctx,lane,14.954,1.083)
  const optical=glass(ctx,lane,15.343,25.469,1.239,'丹阳眼镜','DANYANG OPTICAL',0xb52a34,[1.136,1.101,1.145],'optics',0xfff7ea,gasket)
  blade(b,optical,-4.638,2.959,'眼镜',red)
  decalBand(b,optical,9.695,red,'丹阳眼镜')
  optician(ctx,optical)
  for(let s of [-1,1]){
    b.cub(optical,3.399*s,1.819,.098,1.416,.565,.068,red,M.panel)
    lit(b,optical,3.399*s,1.811,.136,1.249,.382,s>0?'配镜服务':'专业验光',0xffdf8b,28)
  }
  const print=glass(ctx,lane,25.739,32.558,1.482,'南邮图文','打印  复印  装订  证件照',0xffdb25,[1.293,1.174,.63],'print',0x96211c)
  place(ctx,'ac',print.sub(-2.719,.37),2.715,acUnit,83)
  notice(b,print,-2.588,1.539,.203,1.341,1.908,'南邮图文',0xe65429,'打印复印')
  const side=g.sub(32.697,.856,north)
  b.cub(side,0,1.993,0,1.93,3.267,.217,0xebe4b6,M.panel)
  for(let [i,name] of ['彩色打印','证件快照','论文装订','平面设计','海报展架','名片制作'].entries()){
    const y=3.327-i*.359
    b.cub(side,0,y,.105,1.59,.29,.056,[0xb62d2e,0xe56922,0xe6af0e,0x749b47,0x297995,0x3d325b][i],M.panel)
    b.label(side,0,y,.137,1.142,.247,name,cream,{size:25,space:.21})
  }
  b.cub(side,0,.754,.124,1.92,.641,.061,0x91372b,M.paint)
  b.label(side,0,.768,.158,1.492,.357,'南邮图文',cream,{size:34})
  site.block(...side(),1.94,.274,side.a,'wall',3.797)
  glass(ctx,lane,32.917,38.298,.122,'','',0xd4d4cf,[.549,.591,.614],'parcel',cream,0x728ba3)
  panelColumn(ctx,lane,37.715,.767,.356)
  // The wood terrace under the folded-out parasol precedes a dark row
  // of shutters. The main walkway remains on the stone at the same level.
  const patio=g.sub(51.633,-.981)
  b.cub(patio,0,.362,.457,5.196,.083,3.149,0x7c5442,M.wood)
  b.cub(patio,0,2.425,-1.369,5.115,4.274,.322,whiteTile,M.arcadeTile)
  b.face(patio,0,2.125,-1.201,3.343,2.408,0x534336,M.pane,3)
  site.block(...patio(0,-1.369),5.115,.322,g.a,'wall',4.537)
  site.platform(...patio(0,.457),5.194,3.149,g.a,.403)
  shopLight(site,patio.sub(0,1.371),3.211,3,4.8,[.121,.089,.146])
  const end=glass(ctx,lane,54.271,57.948,.832,'','',0xf26722,[.689,.583,.703],'print')
  lit(b,end,0,3.729,.275,2.438,.39,'TAKE AWAY',0xfff7ee,33)
  const closed=shutter(ctx,lane,58.027,62.123,.997)
  b.cub(closed,0,1.761,.079,3.727,2.702,.038,0x646566,M.louvre)
  panelColumn(ctx,lane,62.265,1.112)
  const phone=glass(ctx,lane,62.757,73.349,.5,'中国移动    5G','China Mobile',0x1267b0,[1.092,1.177,1.264],'phone',0xe5fbff,0x363e45)
  const returnWall=g.sub(62.827,-.849,north)
  b.cub(returnWall,0,2.113,.151,3.349,3.562,.172,0xf2f5f2,M.panel)
  lit(b,returnWall,0,1.96,.251,2.424,.412,'中国移动    5G',0x1961aa,34)
  lit(b,returnWall,-.39,1.65,.253,1.56,.231,'China Mobile',0x1961aa,22)
  panelColumn(ctx,lane,66.568,1.174,.331)
  panelColumn(ctx,lane,72.929,1.108,.326)
  mobileHall(ctx,phone)
  const fruit=glass(ctx,lane,73.664,81.833,1.153,'校之友水果','鲜   果   每   日   达',0xffe596,[.927,1.109,1.229],'fruit',0x285599)
  const market=glass(ctx,lane,82.023,92.773,1.153,'校之友超市','校园便利',0xd3e3eb,[1.112,1.149,1.327],'market',0x27548f)
  backDoors(ctx,lane)
  for(let [j,f] of [fruit,market].entries()){
    for(const [x,w] of [[j?-1.296:-2.417,j?.659:2.95],[j?2.561:1.244,j?5.061:2.404]]){
      b.cub(f,x,1.438,.121,w,.123,.028,0x285498,M.paint)
      const n=Math.max(1,Math.floor(w/1.132))
      for(let k=0;k<n;k++)b.label(f,x+w*((k+.5)/n-.5),1.439,.141,Math.min(.786,w-.059),.105,'欢迎光临',whiteTile,{size:19})
    }
    for(let s of [-1,1])b.cub(f,0,3.747+.486*s,.281,j?10.661:8.061,.086,.071,0x4074a6,M.paint)
  }
  panelColumn(ctx,lane,94.526,-.245,.367)
}


function tileReturn(ctx,lane,a,d,v){
  const {g}=lane,{b,site}=ctx
  b.cub(g,(a+d)*.5,2.456,v,d-a,4.27,.271,whiteTile,M.arcadeTile)
  b.cub(g,(a+d)*.5,.442,v,d-a-.046,.249,.298,0xaaa8a2,M.granite)
  site.block(...g((a+d)*.5,v),d-a,.287,g.a,'wall',4.591)
}

function meiShops(ctx,lane){
  const {b,site}=ctx,{g}=lane
  tileReturn(ctx,lane,-5.411,16.042,.159)
  for(let i=0;i<3;i++){
    const x=i*3.552-3.27
    b.cub(g,x,2.21,.333,2.091,1.63,.097,0xa4b3b4,M.panel)
    b.face(g,x,2.21,.386,1.967,1.511,0x718387,M.pane,2)
    b.cub(g,x,2.21,.39,.037,1.511,.032,metal,M.metal)
    b.cub(g,x,1.386,.383,2.123,.113,.24,0xaeada6,M.granite)
  }
  fireCabinet(b,g.sub(1.815,.261))
  b.cub(g,6.387,1.618,.324,1.861,2.581,.074,metal,M.metal)
  for(let j of [-1,1]){
    b.cub(g,6.387+j*.443,1.614,.369,.844,2.453,.032,0x697473,M.panel)
    b.cub(g,6.387+j*.082,1.605,.433,.038,.421,.111,iron,M.metal)
    b.cub(g,6.387+j*.44,1.964,.39,.664,.196,.017,0xe6e2d7,M.paint)
    b.label(g,6.387+j*.44,1.964,.403,.573,.162,j>0?'请勿停车':'安全通道',red,{size:22})
  }
  shopLight(site,g.sub(4.632,1.002),10.583,2.49,5.533,[.652,.667,.627])
  panelColumn(ctx,lane,10.207,.862,.344)
  const food=glass(ctx,lane,16.107,24.208,.919,'','',0xb4d6eb,[1.092,1.031,.939],'produce',cream,0xc9cecc)
  produceFront(ctx,food)
  const hair=glass(ctx,lane,24.318,28.884,.871,'美发造型','HAIR STUDIO',0x283550,[.67,.778,1.346],'print',0xcbe8ff,iron)
  for(let s of [-1,1]){
    const q=hair(s*2.013,.325)
    b.post(...q,1.91,3.098,.123,whiteTile,18,.123,M.barber)
    for(let y of [1.863,3.065])b.post(...q,y,y+.09,.144,metal,16,.144,M.metal)
    for(let j=0;j<7;j++)b.cub(hair,s*2.113,.616+j*.376,.164,.073,.277,.056,0xcad7ff,M.lightBox)
  }
  const coffee=glass(ctx,lane,29.019,39.724,.648,'STARBUCKS COFFEE','',0x42362d,[.566,.264,.077],'coffee',0xfff6da,0x373432)
  for(let s of [-1,1]){
    b.cub(coffee,s*1.701,1.772,.103,1.457,2.851,.173,0x40312c,M.wood)
    b.cub(coffee,s*3.187,1.793,.101,1.481,2.819,.169,0x483b32,M.wood)
    for(let j=-4;j<=4;j++)b.cub(coffee,s*3.187+.157*j,1.789,.192,.11,2.826,.044,0x493932,M.wood)
    b.cub(coffee,s*2.439,1.785,.218,.037,2.792,.031,brass,M.metal)
    b.cub(coffee,s*2.416,.469,.126,3.016,.163,.224,0x332926,M.granite)
    b.cub(coffee,s*.94,1.756,.103,.147,2.839,.254,0x362d27,M.metal)
    for(let j of [1,2,3])b.post(...coffee(s*(j+.684),.156),3.038,3.077,.057,0xffdf8f,10,.057,M.lightBox)
  }
  const blocks=g.sub(52.628,-.233)
  b.cub(blocks,0,2.472,0,4.832,4.238,.258,0xb7c9c9,M.glassBrick)
  b.cub(blocks,0,.576,0,4.864,.511,.393,0xb1b5b1,M.granite)
  for(let i of [-1,0,1])b.cub(blocks,2.394*i,2.458,0,.183,4.271,.39,whiteTile,M.arcadeTile)
  site.block(...blocks(),4.962,.392,blocks.a,'wall',4.648)
  shopLight(site,blocks,3.42,2.219,4.514,[.462,.49,.747])
  const board=g.sub(55.357,.599)
  tileReturn(ctx,lane,55.124,56.418,.236)
  notice(b,board,.363,1.909,-.192,.863,1.233,'社区公告',0x633492,'梅苑')
  const printing=glass(ctx,lane,56.506,59.917,.81,'','',0xe46222,[.906,.842,.639],'print')
  printFront(b,printing)
  const ice=glass(ctx,lane,60.057,65.073,1.068,'蜜雪冰城','冰淇淋与茶',0xe61528,[1.149,.788,.543],'tea',0xfffaf4,red)
  teaFront(ctx,ice)
  const kiosk=glass(ctx,lane,65.196,67.651,.479,'','',0x64655e,[.042,.057,.062],'unlit')
  for(let s of [-1,1])b.cub(kiosk,s*1.096,1.721,.143,.164,2.701,.123,0xab9a81,M.metal)
  serviceYard(ctx,g,67.651,70.18,false)
  const pillar=g.sub(68.862,.714)
  b.cub(pillar,0,2.482,0,.472,4.302,.499,whiteTile,M.arcadeTile)
  site.block(...pillar(),.481,.502,g.a,'column',4.63)
  const deli=glass(ctx,lane,70.18,74.823,-.114,'便利店','',0x2e2436,[.846,.881,.816],'market')
  marketFascia(b,deli)
  notice(b,deli,-1.751,1.651,.176,.738,1.611,'校园便利',0x365eae,'生活用品')
  const book=shutter(ctx,lane,75.014,79.472,-.392,'邮苑书店',0xa2221b,0xffc451)
  for(const s of [-1,1]){
    b.cub(book,s*1.531,1.781,.117,.918,2.034,.037,0xbd1c1c,M.paint)
    lit(b,book,s*1.531,1.82,.142,.498,1.782,s>0?'二手书':'教材回收',0xffdf6c,32,{vert:true})
  }
  shopLight(site,book,3.294,2.514,5.816,[.479,.445,.338])
  // The stationery fascia faces north across the recessed book store.
  const stationery=g.sub(79.896,-.451,north)
  b.cub(stationery,0,2.441,0,4.184,4.231,.353,whiteTile,M.arcadeTile)
  b.cub(stationery,0,3.574,.253,4.192,.931,.228,0xf5f5ee,M.panel)
  b.cub(stationery,0,3.148,.361,4.174,.224,.113,0xb6171e,M.panel)
  b.label(stationery,-1.372,3.685,.391,1.192,.632,'M&G',red,{size:37,font:'Arial'})
  b.label(stationery,.642,3.656,.394,2.357,.623,'晨光文具',0x181715,{size:52})
  lit(b,stationery,1.18,3.155,.428,1.113,.171,'仙林南邮店',whiteTile,23)
  b.cub(stationery,-1.339,1.713,.194,1.332,2.751,.162,0xaaaead,M.louvre)
  lit(b,stationery,-1.201,3.154,.428,1.339,.167,'体育  文具  礼品',whiteTile,19)
  b.cub(stationery,-1.007,1.734,.299,.582,2.524,.076,0xac2522,M.panel)
  for(let [i,t] of ['打印','复印','胶装','图书','文具'].entries()){
    b.label(stationery,-1.003,2.764-i*.424,.341,.475,.263,t,0xffd775,{size:23,space:.118})
  }
  // The two dark rectangles just below the red band are the glazed
  // doors of a fire cabinet. A pale diagonal seal crosses the latch.
  fireCabinet(b,stationery.sub(1.254,.209))
  b.rod(point(stationery,.906,1.941,.376),point(stationery,1.258,1.585,.376),.025,0xe3e5dc,6,.025,M.paint)
  b.cub(stationery,1.254,1.663,.381,.088,.039,.014,brass,M.metal)
  for(let j=0;j<3;j++){
    const y=2.067-.352*j
    b.cub(stationery,.002,y,.207,1.446,.354,.067,red,M.panel)
    lit(b,stationery,0,y,.251,1.214,.254,['论文胶装','专业打印','证件照打印'][j],0xffde6f,26)
  }
  site.block(...stationery(),4.184,.373,stationery.a,'wall',4.595)
  serviceYard(ctx,g,80.084,82.849,true)
  const wash=glass(ctx,lane,82.849,87.498,.58,'百度洗衣','',0x386da4,[.852,1.002,1.219],'wash')
  b.cub(wash,0,3.371,.276,4.593,.313,.036,0xe6f3f9,M.lightBox)
  lit(b,wash,.283,3.367,.304,2.153,.201,'校园洗护生活馆',0x2d5688,27,{space:.143})
  for(let x of [-1.932,-1.613,-1.294,-.975]){
    b.rod(point(wash,x,3.376,.296),point(wash,x,3.376,.313),.118,0x417ab5,6,.118,M.panel)
    b.cub(wash,x,3.37,.325,.108,.052,.014,whiteTile,M.lightBox)
  }
  for(let x of [-2.119,2.121])b.cub(wash,x,1.676,.211,.153,2.511,.121,0xb88843,M.metal)
  const mat=wash.sub(0,.728)
  b.floor(mat.x,.329,mat.z,1.991,1.239,0x92362c,wash.a,M.canvas)
  const lychee=glass(ctx,lane,87.677,93.735,1.017,'水果园','',0xc8d947,[1.239,1.212,.74],'fruit')
  const ad=g.sub(94.416,-.384,Math.PI*.5)
  tileReturn(ctx,lane,93.755,95.398,.835)
  b.cub(ad,0,2.327,0,2.675,4.011,.175,whiteTile,M.arcadeTile)
  // Opposite the green awning the last span is a tiled return, with
  // blue end piers. It stops before the descent onto the service lane.
  const end=g.sub(92.645,4.276,Math.PI)
  b.cub(end,0,2.386,0,5.612,4.137,.212,0xe1e3e8,M.arcadeTile)
  b.cub(end,0,.417,.119,5.612,.208,.043,0xaaa9a5,M.granite)
  b.cub(end,0,4.298,.122,5.628,.117,.061,0xc1c5c8,M.metal)
  site.block(...end(),5.614,.236,end.a,'wall',4.484)
  for(let v of [.741,4.284]){
    b.cub(g,95.551,2.381,v,.394,4.133,.448,0x789bc0,M.arcadeTile)
    b.cub(g,95.756,.689,v,.031,.751,.475,0x949798,M.granite)
    if(v<1)site.block(...g(95.551,v),.389,.456,g.a,'column',4.433)
  }
  lycheeFront(ctx,lychee)
  b.cub(ad,0,.458,.085,2.675,.273,.194,0xb3b1a2,M.granite)
  site.block(...ad(),2.675,.211,ad.a,'wall',4.552)
}

export function storefronts(ctx){
  const lan=frame(...pt(1421,2227),-Math.PI/2)
  const mei=frame(...pt(1434,2427),-Math.PI/2+Math.atan2(4.45*.64,17.78)).sub(0,-.65)
  const L=gallery(ctx,lan,96.654,43.607,false)
  const E=gallery(ctx,mei,95.77,45.015,true)
  lanShops(ctx,L)
  meiShops(ctx,E)
  laneDetail(ctx,L,E)
  meiPortal(ctx,E)
  meilanAprons(ctx,L,E)
}
