import {M} from './mesh.js'
import {point} from './route-facade.js'
import {lit,notice} from './shop-graphics.js'
import {shopLight,shopGlow} from './arcade-light.js'

// The four quilted winter door strips share a rail. The clear rectangles
// in their upper halves are open geometry, not dark stickers on the door.
function winterDoor(ctx,g){
  const {site,b}=ctx,k=g.sub(0,.219)
  const axis=[Math.cos(k.a),-Math.sin(k.a)]
  site.firstCurtain=[...k(),...axis]
  b.cub(k,0,3.045,0,3.981,.118,.236,0x34343a,M.metal)
  for(const s of [-1,1])b.cub(k,s*1.943,1.542,0,.073,3.03,.148,0x43454a,M.metal)
  for(const s of [-1,1]){
    const x=s*2.28
    // Fixed panes, marked glass and the two small dark bins flanking the strips.
    b.cub(k,x,3.022,0,.522,.137,.116,0x343437,M.metal)
    b.cub(k,x,.159,0,.523,.244,.131,0x403f3e,M.metal)
    b.cub(k,x,1.163,0,.518,.093,.034,0x829958,M.panel)
    b.cub(k,2.516*s,1.546,0,.071,3.072,.108,0x343439,M.metal)
    ctx.clear.face(k,x,1.581,0,.528,2.794,0xa3b7c6,M.clear)
    site.block(...k(x,0),.594,.092,k.a,'wall',3.059)
    b.cub(k,x,.514,.32,.508,.881,.453,0x2e3035,M.metal)
    b.cub(k,x,.912,.561,.406,.093,.026,0x171718,M.panel)
    b.cub(k,x,.998,.321,.517,.094,.487,0x434247,M.metal)
    b.cub(k,x,1.059,.31,.419,.032,.357,0x788361,M.hedge)
    for(let i=-2;i<=2;i++)b.ball(...point(k,x+.069*i,1.092+.028*Math.cos(2*i),.283+.07*Math.sin(i*2)),.106,.073,.102,0x415e33,7,4,M.hedge)
    b.label(k,x,.695,.557,.409,.113,s===1?'可回收物':'其他垃圾',0xf4f5f8,{size:19})
    const plate=k.sub(x,.559)
    for(let i=0;i<3;i++){
      const a=i*2*Math.PI/3,r=.073
      const tick=(p,q)=>point(plate,p*Math.sin(a)+q*Math.cos(a),.496+p*Math.cos(a)-q*Math.sin(a),.011)
      b.rod(tick(r,-.082),tick(r,.042),.008,0xe5e5d9,5)
      b.tri(tick(r-.029,.031),tick(r+.033,.031),tick(r,.094),0xf4f4ef,M.paint)
    }
    site.block(...k(x,.313),.507,.477,k.a,'prop',1.143)
  }
  for(let i=0;i<4;i++){
    const x=(i-1.5)*.914
    const phase=i*3.846
    const coords=(u,y)=>{
      const sag=1-y/3.048
      const curve=.61*Math.sin(y*1.9+phase)+u*.38
      const fold=.011+.052*Math.pow(2*Math.abs(u),1.44)
      const v=fold*Math.sin(u*23.21+phase+curve)+sag*(.041*Math.cos(u*16-y*.375+phase)+.026*Math.sin(phase))+.018*(i%2)
      const tuck=.014*Math.sin(u*36+y*.77+phase)*(1+.5*Math.cos(y*4.5+i*2))
      return point(k,x+u+.014*Math.cos(y*1.8+phase)*sag,y+.013*Math.cos(11*u+i)*sag,v+tuck)
    }
    function panel(u,v,lo,hi,tint,n){
      const step=(v-u)/n
      for(let i=0;i<n;i++){
        const a=u+i*step,d=a+step
        b.quad(coords(a,lo),coords(d,lo),coords(d,hi),coords(a,hi),tint,M.stripCurtain,
          [x+a,lo,x+d,lo,x+d,hi,x+a,hi])
      }
    }
    for(let [lo,hi,tint] of [[.078,.13,0x454448],[.13,.728,0x636264],[.728,.787,0x404044],
      [1.947,2.009,0x39383a],[2.009,2.901,0x585758],[2.901,3.05,0x353536]]){
      const n=hi-lo>.498?4:1
      for(let j=0;j<n;j++)panel(-.452,.452,lo+(hi-lo)*j/n,lo+(hi-lo)*(j+1)/n,tint,18)
    }
    for(const s of [-1,1]){
      for(let j=0;j<5;j++){
        const a=.787+.232*j
        panel(.309*s,.452*s,a,a+.232,0x565457,5)
        panel(.281*s,.309*s,a,a+.232,0x3c3939,1)
      }
      panel(.443*s,.456*s,.078,3.05,0x373435,1)
    }
  }
}
function panel(ctx,g,s){
  const {b,site}=ctx
  const sign=g.sub(3.455*s,1.502,-s*.734)
  b.cub(sign,0,2.447,-.069,1.366,4.89,.139,0x85827e,M.panel)
  b.cub(sign,0,.208,-.067,1.357,.419,.151,0x95948d,M.granite)
  for(let j=1;j<=5;j++)b.cub(sign,0,.841*j,.002,1.37,.01,.009,0x959593,M.metal)
  site.block(...sign(0,-.072),1.334,.154,sign.a,'column',4.895)
  // Two ten-line coloured directories are visible in the clip. Recreate
  // the hierarchy and use food categories where the print blows out.
  const words=s>0?['八宝炒饭','二楼自选餐','特色快餐','盖浇饭','麻辣烫','铁板烧饭','风味小吃','鲜果饮品','手工水饺','营养早餐']:
    ['一楼餐厅','金牌小炒','中式快餐','特色面食','现炒盖饭','鲜榨饮品','美味小吃','早点面包','西式简餐','砂锅米线']
  const colors=s>0?[0xfff7dc,0x92aefc,0xffe5be,0xff8889,0xffa196,0xffebe0,0x94e4fc,0x82f1eb,0xffbda8,0x98d3f5]:
    [0xff5c4c,0xffb64e,0xfff7d7,0xffcaa9,0x68e8bc,0xffc770,0x79bcff,0x59d6fc,0xbba7fb,0xff876c]
  for(let [i,word] of words.entries()){
    const h=3.911-.306*i
    b.cub(sign,-s*.066,h,.013,1.011,.261,.018,0x767270,M.panel)
    lit(b,sign,-s*.066,h,.032,.973,.249,word,colors[i],39,{space:word.length===3?.461:.146,bold:700,pad:.029})
  }
  // A narrow illuminated floor marker sits outside the main lettering.
  b.cub(sign,s*.493,1.691,.021,.021,1.69,.033,0xe1edff,M.lightBox)
  lit(b,sign,s*.603,1.472,.036,.182,.852,s>0?'二楼餐厅':'一楼餐厅',0xe7f3ff,31,{vert:true,space:.213})
  notice(b,g,2.771*s,1.91,1.109,.396,.611,s>0?'营业时间':'请勿吸烟',s>0?0x325a88:0xad2f27,'第一食堂')
}
function projector(ctx,g){
  const {b,site}=ctx
  const center=g.sub(-3.182,10.065)
  site.badgeProjector=[...center(),Math.cos(g.a),-Math.sin(g.a)]
  const base=point(g,-3.34,4.696,5.942),delta=point(g,-3.629,4.342,6.398)
  b.cub(g,-3.34,4.815,5.942,.334,.167,.313,0x383939,M.metal)
  b.rod(base,delta,.159,0x343638,16,.128,M.metal)
  site.firstLens=point(g,-3.641,4.322,6.422)
  b.rod(delta,site.firstLens,.101,0xdadfff,16,.101,M.lightBox)
}
export function entranceEffects(ctx,g){
  const {b,site}=ctx
  winterDoor(ctx,g)
  for(let s of [-1,1])panel(ctx,g,s)
  projector(ctx,g)
  // The high-gloss ceiling picks up the gold of the sign between lamps.
  b.cub(g,0,4.862,3.138,7.728,.017,5.932,0xc0aea0,M.awningMirror)
  for(let s of [-1,1])b.cub(g,3.319*s,4.839,3.126,.097,.045,5.987,0x322a2b,M.metal)
  for(let j=-2;j<=2;j++)b.cub(g,j*1.316,4.846,3.142,.016,.021,5.932,0x6c6764,M.metal)
  for(let j=0;j<5;j++)b.cub(g,0,4.846,.785+1.214*j,7.711,.022,.014,0x5d5551,M.metal)
  for(let x of [-1.911,-.957,0,.957,1.911])
    shopGlow(site,g,x,3.867,1.248,4.022,[1,.785,.376],.176)
  // Light spilled by the angled menu strips follows the folded
  // corners. Keep it slightly in front of the projecting letter cases.
  for(let s of [-1,1]){
    const display=g.sub(3.455*s,1.502,-s*.734)
    for(const h of [1.731,2.852,3.633])shopGlow(site,display,0,h,.101,3.514,[.718,.803,1],.221)
    for(const h of [2.281,3.311])shopGlow(site,g,2.726*s,h,1.207,3.073,[1,.851,.592],.115)
    for(const v of [1.924,3.241,4.558,5.875])shopGlow(site,g,1.511*s,4.797,v,2.197,[1,.877,.629],.164)
  }
  shopLight(site,g.sub(0,1.049),5.214,1.486,7.517,[1.027,.782,.43])
  shopLight(site,g.sub(0,4.021),5.207,3.718,5.971,[.714,.682,.712],.223)
  for(const s of [-1,1])shopLight(site,g.sub(3.443*s,1.966),1.318,1.717,3.943,[.623,.727,1.01],.092)
}
