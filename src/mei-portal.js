import {M} from './mesh.js'
import {point,landing,stoneSteps,whiteTile,alloy,gasket} from './route-facade.js'
import {shopGlow,shopLight} from './arcade-light.js'
import {notice} from './shop-graphics.js'

// View east from the coffee shop. The passage rises behind the columns
// and remains open through the two glazed wings to the residence court.
const blue=0x344777,steel=0x737c7e,ivory=0xd9d9cf
function crossing(ctx,f){
  const {b,site}=ctx
  const slab=(v,y,d,h,w,mode,c)=>{
    b.cub(f,0,y,v,w,h,d,c,mode)
    site.block(...f(0,v),w,d,f.a,'roof',y+h*.5,y-h*.5)
  }
  slab(-5.197,3.581,4.591,.402,8.459,M.mosaic,ivory)
  slab(-5.18,6.989,4.733,.34,8.586,M.concrete,0xe9e9e0)
  b.cub(f,0,3.399,-3.014,8.528,.488,.391,ivory,M.mosaic)
  b.cub(f,0,3.188,-2.812,8.538,.067,.033,alloy,M.metal)
  b.cub(f,0,3.518,-2.787,1.121,.382,.063,0xdacebb,M.granite)
  b.label(f,0,3.518,-2.751,.737,.212,'梅苑',0x953c2d,{size:35,space:.395})
  site.block(...f(0,-3.014),8.528,.391,f.a,'roof',3.68,3.147)
  for(const v of [-2.942,-7.377]){
    b.cub(f,0,3.846,v,8.536,.189,.192,0xced2d1,M.mosaic)
    for(let y of [4.092,4.291,4.518,4.799])b.cub(f,0,y,v,8.388,.029,y>4.7?.071:.038,gasket,M.metal)
    for(let j=-4;j<=4;j++)b.cub(f,j*1.012,4.324,v,.042,.952,.049,0x454f55,M.metal)
  }
  // Cut-out parapet with a hanging jacket and two planters breaks the
  // silhouette of the upper footbridge against the bright entrance.
  const rail=f.sub(-1.656,-2.853)
  b.rod(point(rail,-.242,4.816,0),point(rail,.247,4.811,0),.044,0x242731,12)
  for(let i=-5;i<5;i++){
    const rim=(j,high)=>point(rail,j*.047,high?4.82:4.421+.022*Math.cos(j*.918),
      high?.017:.045+.027*Math.sin(j*2.29))
    b.quad(rim(i,0),rim(i+1,0),rim(i+1,1),rim(i,1),0x343243,M.canvas)
  }
  for(let x of [1.42,3.634]){
    b.post(...f(x,-3.263),3.793,4.249,.178,0x7e5942,11,.233,M.ceramic)
    for(let j=0;j<7;j++)b.ball(...point(f,x+.168*Math.cos(j),4.356+.082*Math.sin(j*4),-3.265+.121*Math.sin(j)),
      .159,.151,.164,j%2?0x507335:0x324e26,7,4,M.hedge)
  }
  for(let s of [-1,1]){
    for(const v of [-3.097,-7.231]){
      const x=(v< -5?3.672:2.429)*s,p=f(x,v)
      b.post(...p,-.105,6.91,.198,0x999f9c,24,.198,M.metal)
      for(const y of [.244,2.261,3.092,3.847,5.613,6.718]){
        b.post(...p,y,y+.014,.202,gasket,20,.201,M.metal)
      }
      site.pole(...p,.207,'column',6.91)
    }
    b.cub(f,4.078*s,3.377,-4.826,.351,7.002,4.103,ivory,M.mosaic)
    site.block(...f(4.078*s,-4.826),.355,4.094,f.a,'wall',6.906)
    b.cub(f,3.832*s,5.162,-5.094,.132,2.301,3.694,0x7191a3,M.glassBrick)
    b.cub(f,3.87*s,3.443,-5.152,.602,.441,4.448,ivory,M.mosaic)
    b.cub(f,3.972*s,7.358,-5.287,.347,.488,4.478,ivory,M.mosaic)
    b.cub(f,3.971*s,7.616,-5.323,.441,.056,4.661,alloy,M.metal)
  }
  // The underside of the upper landing is visible through the light well.
  for(let i=-2;i<=2;i++){
    b.cub(f,i*1.817,6.648,-5.16,.223,.351,4.531,ivory,M.concrete)
    if(i%2!==0)b.cub(f,i*1.818,6.438,-5.159,.113,.077,2.467,0xbde8f9,M.lightBox)
  }
}

function entry(ctx,f){
  const {site,b,clear}=ctx
  const c=f.sub(0,-9.016)
  // Low threshold and two bypass ramps. Neither path terminates at a
  // painted door. The columns and each reader have their own footprint.
  const foot=f.sub(0,-8.992)
  b.cub(foot,0,-.097,0,8.499,.088,6.071,0xbbbbb7,M.paving)
  site.platform(...foot(),8.499,6.071,f.a,-.053)
  stoneSteps(ctx,c.sub(0,1.969),6.128,.79,.242,2,-.052,0xc7c9bf)
  for(let s of [-1,1])landing(ctx,c.sub(3.655*s,2.195),1.162,1.233,-.052,.19,0xb5b4ae)
  b.cub(c,0,.059,0,8.431,.261,3.166,0xbbbfbe,M.granite)
  site.platform(...c(),8.43,3.16,c.a,.19)
  landing(ctx,c.sub(0,-2.256,Math.PI),8.429,1.356,-.052,.191,0xbbbbb4)
  b.cub(c,0,3.365,-.718,8.21,.326,4.651,0xd8d8ce,M.panel)
  b.cub(c,0,3.184,.062,8.066,.068,3.184,0x51575a,M.soffit)
  for(let j=-22;j<=22;j++){
    const x=j*.177
    b.cub(c,x,3.073,.09,.065,.179,3.233,whiteTile,M.panel)
    if(Math.abs(j)%7===4)b.cub(c,x,2.982,.093,.102,.021,2.847,0xf8ffff,M.lightBox)
  }
  b.cub(c,0,2.959,-.723,8.13,.174,.229,whiteTile,M.panel)
  site.block(...c(0,-.709),8.343,4.691,c.a,'roof',3.564,2.871)
  // The rear glazing has a central opening and two transparent returns.
  // Fold the gates against the stiles, leaving the three walking lanes.
  for(let s of [-1,1]){
    const leaf=c.sub(2.436*s,-.886,Math.PI*.5*s)
    const indigo=0x445862
    b.cub(leaf,.577*s,1.394,0,1.163,.049,.053,indigo,M.metal)
    b.cub(leaf,.577*s,2.508,0,1.163,.069,.063,alloy,M.metal)
    b.cub(leaf,.577*s,.308,0,1.163,.137,.065,alloy,M.metal)
    for(let x of [.022,1.137])b.cub(leaf,x*s,1.357,0,.047,2.27,.058,alloy,M.metal)
    clear.face(leaf,.577*s,1.398,0,1.121,2.175,0x98b4b7,M.clear)
    site.block(...leaf(.577*s,0),1.157,.063,leaf.a,'prop',2.55)
  }
  for(let s of [-1,1]){
    const k=c.sub(2.797*s,-.694)
    b.cub(k,0,1.681,0,.523,3.182,.528,0xb7ad99,M.panel)
    b.cub(k,0,.34,0,.576,.312,.591,0x878787,M.granite)
    b.cub(k,0,1.593,.278,.46,2.196,.025,0xeee6c6,M.lightBox)
    b.label(k,0,1.598,.296,.374,1.911,s<0?'梅苑公寓':'刷卡通行',blue,{vert:true,size:37,space:.258})
    site.block(...k(),.587,.592,k.a,'column',3.384)
    const w=c.sub(3.568*s,-.777)
    b.cub(w,0,1.572,0,1.157,2.887,.251,0xebe9df,M.mosaic)
    b.face(w,0,1.809,.147,1.011,1.822,0xeff6f2,M.glassBrick)
    for(let j=-1;j<=1;j++)b.cub(w,0,1.883+j*.698,.165,1.122,.037,.059,alloy,M.metal)
    notice(b,w,0,1.458,.231,.681,.922,s<0?'社区公告':'温馨提示',0x617ab6,'梅苑')
    site.block(...w(),1.134,.269,w.a,'wall',3.12)
    for(let j=0;j<2;j++){
      const q=c.sub(s*(1.386+.949*j),-.062)
      b.cub(q,0,.764,0,.146,1.142,.914,alloy,M.metal)
      b.cub(q,0,.387,0,.187,.384,.936,0x4b5859,M.metal)
      b.cub(q,0,1.343,0,.173,.073,.956,0x1e3840,M.metal)
      for(let t of [-1,1]){
        b.cub(q,0,1.246,.468*t,.132,.038,.019,0x79ede1,M.lightBox)
        b.cub(q,0,1.389,.302*t,.102,.019,.189,0x96cadd,M.lightBox)
      }
      b.post(...q(0,.209),1.371,1.694,.022,steel,8,.022,M.metal)
      b.cub(q,0,1.743,.213,.146,.216,.079,0x192329,M.panel)
      b.face(q,0,1.744,.254,.119,.179,0x81b0c9,M.lightBox)
      site.block(...q(),.199,.977,q.a,'prop',1.858)
      clear.face(q,0,.872,.073,.167,.664,0xbadedf,M.clear)
    }
    for(let x of [1.254,2.488])b.cub(c,s*x,2.776,-.773,.041,.361,.074,alloy,M.metal)
    shopGlow(site,c,s*1.251,2.93,.735,3.356,[.817,.902,1],.176)
  }
  b.cub(c,0,2.781,-.826,5.148,.362,.099,0xf1e7c7,M.lightBox)
  b.cub(c,0,2.571,-.804,5.141,.054,.114,alloy,M.metal)
  shopLight(site,c.sub(0,-.417),6.452,2.441,6.896,[.841,.853,.774],.35)
  shopLight(site,c.sub(0,1.809),4.986,2.015,4.337,[.216,.242,.219],.137)
}

export function meiPortal(ctx,lane){
  const f=lane.g.sub(lane.gate,0)
  crossing(ctx,f)
  entry(ctx,f)
}
