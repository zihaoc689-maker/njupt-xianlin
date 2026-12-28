import {M} from './mesh.js'
import {diningOne as f} from './blocks.js'
import {hall,side} from './architecture.js'
import {foodRoom,foyer,lobby} from './refectory.js'
import {castLetter} from './lettering.js'
import {shopLight,shopGlow} from './arcade-light.js'
import {lit} from './shop-graphics.js'
import {entranceEffects} from './first-entrance.js'
import {parkedRoadBike} from './road-bike.js'
import {courtWindows} from './first-court.js'
import {firstFascia} from './first-fascia.js'
import {alloy,bulletin,curtain,gasket,landing,pinboard,point,shades,stoneSteps,whiteTile} from './route-facade.js'

const enamel=0xf4f3ec,grey=0x888477,vinyl=0xca1d37
const g=f.sub(0,21.8)

function porch(ctx){
  const {b,site}=ctx
  stoneSteps(ctx,g.sub(-1.97,4.846),18.34,1.29,.35,4,-.06,0xa2a197)
  landing(ctx,g.sub(-1.97,2.132),18.34,4.14,.29,.04)
  for(const s of [-1,1]){
    // A folded white-metal reveal turns from the jamb to the facade.
    // The lit characters sit on its angled face, not on the glass.
    b.cub(g,s*3.567,2.418,.447,1.184,4.96,1.081,0xe0ded9,M.panel)
    b.cub(g,s*2.762,2.436,.511,.435,4.908,1.114,0xddad44,M.panel)
    b.cub(g,s*2.555,1.622,.516,.036,3.127,1.164,alloy,M.metal)
    for(let j=1;j<=5;j++)b.cub(g,2.768*s,.854*j,1.069,.434,.015,.021,0xb18332,M.metal)
    site.block(...g(3.315*s,.497),1.533,1.109,g.a,'column',4.91)
    b.cub(g,s*4.29,2.397,1.938,.646,4.844,.059,0xc1c2be,M.panel)
    b.near(107,()=>{
      b.face(g,4.287*s,1.741,1.973,.422,.59,0x436390,M.panel)
      for(let j=0;j<5;j++)b.face(g,4.287*s,1.905-j*.073,1.977,j?.283:.361,.022,0xf5f6ef)
    })
  }
  firstFascia(b,g)
  // Recessed upper window with salmon-coloured frame and diagonal hangers.
  const peach=0xebae98
  b.cub(g,0,8.02,.083,8.89,6.46,.161,whiteTile,M.mosaic)
  curtain(b,g,0,5.741,.205,4.22,3.742,4,[.855,2.98],0x7d8ca0)
  for(const s of [-1,1]){
    b.cub(g,s*2.283,7.619,.447,.387,4.529,.526,peach,M.mosaic)
    b.cub(g,0,7.619+s*2.097,.45,4.318,.336,.52,peach,M.mosaic)
    const x=s*2.924
    const end=(t)=>point(g,x,5.372+4.856*t,5.777-5.31*t)
    b.rod(end(0),end(1),.065,alloy,12,.065,M.metal)
    for(const a of [.025,.898])b.rod(end(a),end(a+.069),.098,0x8b9094,10,.098,M.metal)
    b.cub(g,x,10.209,.31,.309,.634,.426,gasket,M.metal)
    b.cub(g,x,5.521,5.654,.184,.448,.314,0x833435,M.metal)
  }
  b.cub(g,0,10.671,.914,8.9,.662,1.857,whiteTile,M.mosaic)
  b.cub(g,0,11.201,1.003,8.99,.433,2.05,enamel,M.mosaic)
  b.cub(g,0,5.138,3.048,8.27,.494,6.386,0x8e2431,M.metal)
  b.cub(g,0,5.187,6.251,8.413,.749,.227,vinyl,M.panel)
  b.cub(g,0,4.847,6.321,8.484,.154,.238,0xe72e4c,M.metal)
  for(let s of [-1,1])b.cub(g,s*4.091,5.189,2.996,.194,.752,6.406,vinyl,M.panel)
  b.near(137,()=>{
    for(let j=-3;j<=3;j++){
      const x=j*1.052
      b.cub(g,x,5.209,6.366,.021,.717,.017,0x94142a,M.metal)
      b.cub(g,x,4.886,3.426,.014,.012,5.51,0x532331,M.metal)
    }
    for(let j=0;j<4;j++){
      const v=1.441+j*1.317
      b.cub(g,0,4.881,v,8.121,.016,.015,0x672338,M.metal)
      for(let i=0;i<5;i++){
        const x=(i-2)*1.511
        b.post(...g(x,v+.487),4.841,4.902,.139,0x60222a,10,.139,M.metal)
        b.post(...g(x,v+.487),4.831,4.849,.094,0xfff5db,10,.091,M.lightBox)
      }
    }
  })
  site.block(...g(0,3.064),8.44,6.53,g.a,'canopy',5.58,4.79)
  entranceEffects(ctx,g)
  // Park on the landing, parallel to its slope contours, clear of
  // the end of Meilan West Street and the food board at the steps.
  const bike=g.sub(-5.327,3.517,-Math.PI*.5)
  site.firstBike=parkedRoadBike(ctx,bike,site.floor(...bike()))
}
function screen(ctx){
  const {b,site}=ctx
  const h=g.sub(-6.347,0)
  b.cub(h,0,6.228,1.335,3.603,12.536,2.767,0xccc8bd,M.panel)
  b.cub(h,0,9.144,2.717,3.276,5.283,.102,0x555658,M.metal)
  b.face(h,0,9.144,2.772,3.194,5.174,0x9e9b94,M.matte)
  b.cub(h,0,12.564,1.346,3.648,.174,2.853,0xbebfb9,M.metal)
  for(let j=1;j<7;j++){
    const y=1.306*j
    if(j<=5)b.cub(h,0,y,2.723,3.59,.026,.008,grey)
  }
  for(let s of [-1,1]){
    b.cub(h,1.132*s,3.337,2.733,.016,6.343,.009,grey)
    for(let j=1;j<=9;j++)b.cub(h,s*1.804,1.306*j,1.352,.031,.025,2.677,grey)
  }
  site.block(...h(0,1.376),3.62,2.734,h.a,'wall',12.681)
}

// A separate glazed take-away counter sits to the north of the porch.
// Use drawn food illustrations and typeset notices, never video textures.
function counter(ctx){
  const {b,site}=ctx,k=g.sub(-11.76,0),chrome=0xe2e2d9
  const prints=b.atlas.draw('hot-food',354,116,(c,w,h)=>{
    for(let i=0;i<3;i++){
      c.save();c.translate(118*i,0)
      c.fillStyle=['#43a5c9','#ffc843','#305981'][i];c.fillRect(0,0,118,h)
      c.fillStyle='#ffffdf';c.font='bold 16px Microsoft YaHei';c.textAlign='center'
      c.fillText(['营养早餐','新鲜出炉','暖心热饮'][i],59,23)
      c.fillStyle='#805536';c.beginPath();c.ellipse(63,82,45,18,0,0,Math.PI*2);c.fill()
      if(i===2){
        for(let j=0;j<3;j++){
          c.fillStyle=['#b55c34','#fff0ba','#f98743'][j];c.fillRect(22+j*25,36,23,53)
          c.fillStyle='#fefbeb';c.fillRect(20+j*25,33,27,5);c.fillRect(24+j*25,56,19,11)
        }
      }else{
        for(let r of [43,37,31]){
          c.fillStyle=r===43?'white':r===37?'#dde0cd':i?'#c57a2b':'#efc885'
          c.beginPath();c.ellipse(56,71,r,r*.725,0,0,Math.PI*2);c.fill()
        }
        for(let j=0;j<10;j++){
          c.fillStyle=['#e1891e','#eeeee0','#97a930','#c0562a'][j%4]
          c.beginPath();c.ellipse(56+Math.sin(j*2.46)*(.5+j*2.44),71+Math.cos(j*2.46)*j*1.82,9,6,j*.67,0,Math.PI*2);c.fill()
        }
      }
      c.restore()
    }
  })
  b.cub(k,0,.134,1.968,6.936,.383,4.102,0xb5b3a4,M.granite)
  b.cub(k,0,3.954,2.038,7.123,.641,4.249,chrome,M.panel)
  b.cub(k,0,3.727,4.073,7.184,.221,.477,chrome,M.metal)
  b.cub(k,0,4.074,4.207,7.047,.649,.191,0x7091bd,M.lightBox)
  b.cub(k,-1.973,4.079,4.308,3.055,.623,.016,0xc33b4e,M.lightBox)
  lit(b,k,-1.962,4.076,4.323,2.378,.507,'美食窗口',0xfff1df,35)
  lit(b,k,1.524,4.212,4.315,3.596,.242,'面点小吃   广式茶餐厅',0xfffcf6,32)
  lit(b,k,1.524,3.936,4.315,3.558,.239,'自选小火锅      烧烤',0xfff0db,32)
  b.cub(k,0,3.397,4.269,7.109,.629,.097,0xa42322,M.canvas)
  b.label(k,0,3.389,4.333,5.964,.409,'南邮第一食堂    取餐入口',0xffca4e,{size:28,space:.169})
  for(let x of [1.753,3.348]){
    b.cub(k,x,2.113,4.042,.181,1.672,.176,0x826439,M.metal)
    b.cub(k,x,2.113,4.145,.092,1.475,.087,0xffc750,M.lightBox)
    shopLight(site,k.sub(x,4.18),.109,1.431,2.309,[.819,.439,.11])
  }
  for(let x of [-2.526,-1.273,0,1.273,2.526])shopGlow(site,k,x,4.049,4.458,3.745,[.853,.757,1],.156)
  shopLight(site,k.sub(-.616,4.38),6.723,2.442,5.727,[.302,.302,.429])
  curtain(b,k,-1.262,.368,3.929,4.394,3.251,4,[1.573,2.89],0x77989a,chrome)
  for(const s of [-1,1]){
    const h=k.sub(s*3.437,1.995,Math.PI*.5*s)
    curtain(b,h,0,.356,.032,3.943,3.302,4,[1.329,2.664],0x88a0a8,chrome)
    b.face(h,0,1.044,.166,3.735,1.271,0xffffff,M.sign,1,1,prints)
    b.cub(k,3.472*s,1.94,3.958,.137,3.361,.148,chrome,M.metal)
  }
  b.face(k,-1.255,1.049,4.07,4.294,1.318,0xffffff,M.sign,1,1,prints)
  b.cub(k,-1.237,1.784,4.054,4.368,.176,.076,0x91ad42,M.panel)
  b.cub(k,2.215,1.98,2.417,2.494,3.321,2.902,0x393330,M.matte)
  b.cub(k,1.45,1.956,3.865,1.028,3.263,.24,0xc5bca7,M.panel)
  pinboard(b,k,1.452,2.156,3.982,.746,1.085,1)
  for(let i=0;i<4;i++)b.cub(k,3.04+i*.108,1.959,3.926,.047,3.227,.126,chrome,M.metal)
  b.cub(k,2.68,.412,3.962,1.453,.203,.147,0x908574,M.metal)
  site.block(...k(0,2.084),6.974,4.202,g.a,'wall',4.441)
  stoneSteps(ctx,g.sub(-12.812,4.846),3.344,1.29,.385,4)
  landing(ctx,g.sub(-15.18,4.807),1.357,1.589,-.061,.325)
  const m=g.sub(-6.381,4.769,.181)
  for(let s of [-1,1]){
    b.cub(m,.723*s,1.016,0,.066,1.961,.069,chrome,M.metal)
    b.cub(m,.723*s,.123,0,.123,.089,.872,chrome,M.metal)
    for(let z of [-.397,.397])b.rod(point(m,.725*s,.58,0),point(m,.725*s,.127,z),.023,chrome,7)
  }
  pinboard(b,m,0,1.518,0,1.447,1.226,3,2)
  site.block(...m(),1.548,.562,m.a,'prop',2.14)
  for(let i=0;i<2;i++)bulletin(ctx,g.sub(-18.351-i*4.176,4.13),3.976)
}

function tileBays(ctx,h,start,end,count,terrace=false){
  const {b,site}=ctx,pitch=(end-start)/count,width=pitch-.677
  for(let j=0;j<count;j++){
    const x=start+pitch*(j+.5)
    b.cub(h,x,5.544,.082,pitch+.002,11.147,.15,whiteTile,M.mosaic)
    b.cub(h,x,.244,.346,pitch,.633,.654,0x929087,M.granite)
    if(h===g&&start>0&&j<2){
      courtWindows(ctx,h,x,width,j)
    }else{
      if(!terrace||j%3!==1){
        curtain(b,h,x,.814,.184,width,3.504,Math.ceil(width/1.045),[.753,2.827],0x8494a1,alloy)
        b.cub(h,x,.721,.45,width+.16,.171,.774,enamel,M.mosaic)
      }else{
        const w=width*.763
        b.cub(h,x,2.158,.273,w,3.578,.193,0x656c6a,M.soffit)
        shades(b,h,x,.626,.448,w,16,.21,.236,alloy)
      }
      b.cub(h,x,4.759,.674,pitch,.856,1.419,whiteTile,M.mosaic)
      b.cub(h,x,4.276,.735,pitch,.17,1.552,enamel,M.mosaic)
      b.cub(h,x,5.416,.819,pitch,.497,1.744,enamel,M.mosaic)
      curtain(b,h,x,5.594,.181,width,4.015,Math.ceil(width/1.095),[.852,2.861,3.367],0x9baab9,0xd5d7d4)
      if(terrace){
        b.cub(h,x,6.403,1.161,width+.153,1.592,.236,0xd4dfd7,M.mosaic)
        b.cub(h,x,7.236,1.176,width+.193,.139,.356,enamel,M.mosaic)
        b.cub(h,x,7.939,1.217,width+.193,1.286,.089,0x9fc7bc,M.panel)
        b.cub(h,x,8.598,1.201,width+.19,.069,.146,0x687e7d,M.metal)
        for(let j=-1;j<=1;j++)b.cub(h,x+j*width*.253,7.932,1.275,.025,1.422,.034,0x858e89,M.metal)
        b.cub(h,x,10.046,.791,pitch,1.152,1.652,whiteTile,M.mosaic)
        b.cub(h,x,10.956,.891,pitch,.734,1.91,enamel,M.mosaic)
      }else{
        b.cub(h,x,9.726,.657,pitch,.432,1.375,whiteTile,M.mosaic)
        b.cub(h,x,10.641,.831,pitch,1.388,1.702,whiteTile,M.mosaic)
        shades(b,h,x,9.464,1.146,width+.06,3,.491,1.389,enamel)
      }
    }
    b.cub(h,x,11.461,.912,pitch,.243,2.059,enamel,M.mosaic)
    // Shadow gap below the projecting coping, continued around each corner.
    b.cub(h,x,11.732,1.393,pitch,.308,.296,0x727774,M.metal)
    b.cub(h,x,11.991,1.29,pitch,.294,1.18,enamel,M.mosaic)
    site.block(...h(x,.316),pitch,.686,h.a,'wall',4.7)
  }
  for(let i=0;i<=count;i++){
    const x=start+i*pitch
    b.cub(h,x,6.072,.942,.611,12.231,2.086,whiteTile,M.mosaic)
    b.cub(h,x,.196,.945,.654,.542,2.114,0xaba9a1,M.granite)
    site.block(...h(x,.941),.65,2.101,h.a,'column',12.18)
  }
}
export function firstCanteen(ctx){
  const {b,site}=ctx
  hall(ctx,f,74.2,43.6,2,'meal',{floor:5.695,skip:[0,1,3],flat:true,color:whiteTile,foyer})
  foodRoom(ctx,lobby(f,43.6),false)
  hall(ctx,f.sub(19.68,-23.32),29.7,15.7,2,'meal',{door:1,title:'仙林湾餐厅',accent:0x966347})
  site.plaza(...f(0,29.921),86,16.51,f.a)
  tileBays(ctx,g,-36.759,-8.186,4)
  tileBays(ctx,g,8.236,36.759,5,true)
  for(const i of [1,3])tileBays(ctx,side(f,74.2,43.6,i),-21.532,21.532,7,i===1)
  southReturn(ctx)
  b.cub(g,6.279,5.42,.438,4.157,11.165,.944,enamel,M.mosaic)
  b.cub(g,6.28,7.521,1.01,2.194,3.892,.164,0xbcc9c9,M.glassBrick)
  b.cub(g,6.28,2.202,.971,2.221,3.952,.169,0xafb9b5,M.glassBrick)
  b.cub(g,6.28,2.18,1.067,.042,3.936,.044,0x787e80,M.metal)
  for(let y of [4.712,5.297,9.627,10.347,11.284])b.cub(g,6.233,y,1.069,4.154,.329,1.482,whiteTile,M.mosaic)
  for(let s of [-1,1]){
    b.cub(g,6.28+s*1.226,5.337,1.046,.279,10.429,.462,whiteTile,M.mosaic)
    b.cub(g,s*4.281,6.003,.885,.65,12.157,2.077,enamel,M.mosaic)
    b.cub(g,6.28+s*.161,1.694,1.096,.039,.466,.065,grey,M.metal)
  }
  site.block(...g(6.176,.564),4.193,1.29,g.a,'wall',11.4)
  porch(ctx)
  screen(ctx)
  counter(ctx)
}

// From the roundabout the end of the first terrace is visible in profile.
// A return of glass blocks and slot windows closes the last stair landing.
function southReturn({b,site}){
  const end=side(f,74.2,43.6,1)
  for(const [h,u,n] of [[end,-18.487,5.514],[g,33.848,5.212]]){
    b.cub(h,u,8.217,1.513,n,5.042,.232,0xdddddb,M.mosaic)
    b.face(h,u,9.521,1.647,n-.21,1.743,0xbad0cf,M.glassBrick)
    b.cub(h,u,10.491,1.724,n+.085,.246,.402,enamel,M.mosaic)
    b.cub(h,u,8.521,1.727,n+.081,.236,.405,enamel,M.mosaic)
    for(let t of [-1,1])b.cub(h,u+t*(n*.5-.05),9.543,1.742,.153,2.011,.354,enamel,M.mosaic)
  }
  for(let i=0;i<2;i++){
    const u=-12.307+6.15*i
    b.cub(end,u,8.101,1.367,5.525,4.589,.17,0x596264,M.soffit)
    shades(b,end,u,6.462,1.617,5.597,6,.713,.672,enamel)
  }
  // Faded blue sign band overlooking the winter garden.
  const banner=g.sub(30.986,2.119)
  b.cub(banner,0,6.469,0,11.327,1.172,.126,0xc3a278,M.metal)
  b.cub(banner,0,6.459,.072,11.146,1.018,.056,0x79abb9,M.panel)
  b.cub(banner,0,6.466,.108,1.844,1.074,.064,0x314665,M.panel)
  b.label(banner,0,6.463,.156,1.223,.38,'南 邮',enamel,{size:37})
  b.label(banner,2.977,6.469,.121,3.226,.413,'校园生活',enamel,{size:39})
  b.label(banner,-2.977,6.469,.121,3.211,.411,'用心服务',enamel,{size:39})
  const k=site.southRide.east(68.624,12.758).sub(0,0,-2.373)
  b.cub(k,0,.062,0,1.637,.311,.701,0xa6a39a,M.granite)
  b.cub(k,0,2.01,0,1.433,3.661,.293,0x7c5450,M.metal)
  for(let s of [-1,1]){
    const h=k.sub(0,s*.153,s>0?0:Math.PI)
    b.cub(h,0,2.037,0,1.396,3.508,.065,0x865c5d,M.panel)
    b.cub(h,0,2.047,.041,1.178,.021,.021,0xf7e9cb,M.metal)
    for(let i=0;i<3;i++)castLetter(b,h,0,3.44-.528*i,.064,.498,.471,.045,'仙林湾'[i],enamel,0x57423f,{size:44})
    b.label(h,.412,2.414,.058,.302,.174,'三楼',enamel,{size:20})
    b.near(74,()=>{
      for(let i=0;i<4;i++)for(let j=0;j<6;j++){
        const x=(i-1.5)*.315,y=1.88-.197*j
        for(let k of [-1,0,1])b.face(h,x,y+.042*k,.045,k===0?.139:.106,.027,0xf6d8a1)
        b.face(h,x+.051,y,.047,.023,.127,0xfce8cb)
      }
    })
    b.cub(h,0,.567,.057,.823,.097,.023,0xf5cc61,M.paint)
    b.tri(point(h,.315*s,.411,.074),point(h,.619*s,.567,.074),point(h,.315*s,.719,.074),0xffd460,M.paint)
  }
  site.southRide.furniture.push(site.block(...k(),1.582,.605,k.a,'prop',3.837))
}

