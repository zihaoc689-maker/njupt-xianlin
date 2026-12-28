import {M} from './mesh.js'
import {athletics as N} from './blocks.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {point,curtain} from './route-facade.js'
import {castLetter} from './lettering.js'
import {rock} from './stone.js'
import {cycleRow} from './quad-cycles.js'

const snow=0xe0e0dd,frost=0xd4d7d8,ash=0xa8adae,silver=0xbfc4c4
const glass=0x4e6476,bar=0x566168,ink=0x315287,red=0xb62840

function sash(b,g){
  b.cub(g,0,1.683,.051,1.019,2.418,.169,0xacaeae,M.mosaic)
  curtain(b,g,0,.562,.152,.875,2.243,1,[.714,1.432],0x8c9da6,ash,.043)
  b.cub(g,0,.478,.23,1.12,.11,.327,0xc9c9c6,M.granite)
}
function utility(b,g){
  b.cub(g,0,1.619,.081,2.986,2.938,.186,0x555655,M.soffit)
  b.cub(g,0,.153,.668,3.151,.355,1.553,frost,M.mosaic)
  b.cub(g,0,.617,1.297,3.059,.574,.218,snow,M.mosaic)
  for(let u of [-1.527,1.527])b.cub(g,u,1.718,.681,.184,3.512,1.515,snow,M.mosaic)
  b.cub(g,.629,1.866,.238,1.506,2.914,.144,ash,M.mosaic)
  curtain(b,g,.722,.504,.327,1.095,1.912,2,[1.32],glass,bar,.05)
  for(let h of [.986,1.218,1.376])b.cub(g,0,h,1.362,3.056,.037,.043,bar,M.metal)
  for(let i=-3;i<=3;i++)b.cub(g,.381*i,1.088,1.377,.023,.613,.032,bar,M.metal)
  b.post(...g(-1.321,.548),.136,3.405,.06,ash,8,.06,M.metal)
  b.cub(g,-.63,2.371,.252,1.059,.421,.102,0x404a53,M.perforated)
}

// White-tile end walls, slim stair windows and the circular blue number
// medallions seen over the single-storey shop ribbon. The bare south end
// of the adjoining Liuyuan faces the rider on the same approach.
export function northEnd(ctx,g,no,name,top,floors){
  const {b}=ctx,west=no>=40&&no<=45
  const direction=no===40||no===45||no===47?-1:1
  b.cub(g,0,top/2,.087,13.481,top+.263,.23,snow,M.mosaic)
  b.cub(g,0,.337,.129,13.505,.763,.33,0xa2a19d,M.granite)
  b.cub(g,-direction*4.865,top*.5,.177,3.832,top+.442,.244,0xced0d0,M.mosaic)
  for(let i=0;i<floors;i++){
    const y=i*3.34
    b.cub(g,0,y+3.247,.225,13.483,.169,.233,0xc9cac9,M.mosaic)
    const face=g.sub(.31*direction,.117)
    place(ctx,'gui:landing',face,y,sash,282)
    if(!west||i>0){
      const q=g.sub(-direction*4.803,.196)
      place(ctx,'gui:utility',q,y,utility,285)
      if(i>0&&(i+no)%3!==1)place(ctx,'ac',q.sub(-.675,.517),y+2.212,acUnit,141,.826,.934,.896)
    }
    if(i%2&&no!==40)curtain(b,g,4.997*direction,y+1.396,.244,1.223,1.306,2,[.863],0x738594,ash,.066)
  }
  for(const s of [-1,1]){
    const x=6.436*s
    b.post(...g(x,.394),-.087,top+.259,.061,0xb9b9b6,9,.061,M.panel)
    for(let i=0;i<floors;i++)b.post(...g(x,.394),.359+3.34*i,.421+3.34*i,.086,0x848a8b,9,.086,M.metal)
  }
  b.cub(g,-direction*4.736,top+.127,.776,4.161,.536,1.721,snow,M.mosaic)
  b.cub(g,0,top+.435,.267,13.598,.123,.617,0xd7d8d6,M.panel)
  const y=west?7.143:5.917,q=g.sub(2.459*direction,.341)
  b.rod(point(q,0,y,0),point(q,0,y,.066),.473,ash,32,.468,M.metal)
  b.rod(point(q,0,y,.067),point(q,0,y,.096),.445,ink,32,.445,M.paint)
  b.label(q,0,y-.086,.112,.611,.566,String(no),0xf2f4ee,{size:45,space:-.041})
  b.label(q,0,y+.196,.111,.464,.156,name,0xeef4fc,{size:23,space:.204})
}

function cornice(ctx,g,w,d,height=4.207){
  const {site,b}=ctx
  b.cub(g,0,height-.598,-d*.5,w,1.211,d,snow,M.mosaic)
  b.cub(g,0,height+.054,-d*.5,w+.111,.103,d+.173,0xb9b9b5,M.granite)
  b.cub(g,0,height+.113,-d*.5,w-.253,.067,d-.312,0x90928d,M.wall)
  b.cub(g,0,height-1.174,-d*.5,w-.051,.106,d+.013,0xa7a7a1,M.soffit)
  b.cub(g,0,height-1.167,.018,w+.015,.149,.167,0xcdcdca,M.panel)
  site.block(...g(0,-d/2),w,d,g.a,'canopy',height+.146,height-1.24)
}

function shutter(b,g,w,y=2.94){
  b.cub(g,0,y,.122,w+.237,.32,.386,0x818589,M.metal)
  for(let i=0;i<4;i++)b.cub(g,0,y-.199-i*.063,.138,w,.057,.102,0xbabbbb,M.metal)
}

function door(ctx,g,w,style){
  const {b,site}=ctx
  b.cub(g,0,1.526,-.168,w,3.327,.384,frost,M.mosaic)
  b.cub(g,0,.068,.387,w,.239,1.017,0xb9b7ae,M.granite)
  site.block(...g(0,.129),w,.648,g.a,'wall',3.162)
  if(style==='wall'){
    curtain(b,g,0,1.071,.051,w-.858,1.454,4,[.673],glass,ash,.058)
    const n=Math.floor(w/.173)
    b.near(91,()=>{
      for(let i=0;i<n;i++)b.cub(g,(i+.5-n*.5)*(w-.855)/n,1.792,.295,.029,1.477,.053,0xc1c6c2,M.metal)
    })
    for(let h of [1.026,1.833,2.548])b.cub(g,0,h,.207,w-.763,.052,.282,0xc5c9c5,M.metal)
  }else{
    const dark=style==='closed'
    const bays=Math.max(2,Math.round((w-.34)/1.203))
    curtain(b,g,0,.184,.042,w-.368,2.688,bays,[1.057,2.224],dark?0x4a5056:glass,bar,.063)
    if(dark){
      for(let i=0;i<7;i++)b.cub(g,(i-3)*(w-.445)/7,1.399,.129,(w-.412)/7-.022,2.451,.058,i%2?0x989689:0xaca99d,M.canvas)
      for(let i=0;i<3;i++)b.cub(g,0,1.644-i*.047,.182,.54,.023,.021,i?0xe9cf7a:red,M.panel)
    }else for(let s of [-1,1]){
      b.cub(g,s*.125,1.311,.197,.043,.681,.08,silver,M.metal)
      b.cub(g,s*w*.331,.772,.131,w*.27,.663,.022,style==='blue'?ink:0xbec5c5,M.panel)
    }
    shutter(b,g,w-.344)
  }
}

function print(b,g,w,side=false){
  b.cub(g,0,3.609,.178,w,1.186,.326,red,M.panel)
  b.cub(g,0,3.014,.21,w+.028,.071,.338,0x74212b,M.metal)
  castLetter(b,g,-.046*w,3.726,.391,w*.682,.721,.038,'汇嘉图文快印',0xfdf8e9,0x8f3747,{size:51,space:.08})
  b.label(g,-.423*w,3.754,.37,w*.107,.549,'HJ',0xf5e6e1,{size:33,font:'Georgia'})
  const x=w*.411
  b.cub(g,x,3.742,.366,.302,.302,.022,0xfff4d4,M.panel,Math.PI/4)
  b.label(g,-.006*w,3.273,.362,w*.838,.167,'文具用品　论文打印　讲义复印　彩色打印',0xede4de,{size:21,space:.171})
  if(!side){
    b.cub(g,-w*.281,1.37,-.137,w*.364,1.987,.084,0xdce1e5,M.panel)
    b.cub(g,-w*.281,2.084,-.051,w*.298,.193,.019,0x41749e,M.panel)
    for(let j=0;j<7;j++)b.cub(g,-w*.28,1.791-.147*j,-.067,w*(j%3?.293:.212),.024,.027,0x5e7889,M.metal)
  }
}

function forewall(ctx,g,w,d,uses){
  const {b,site}=ctx
  cornice(ctx,g,w,d)
  for(let [x,t,kind] of uses)door(ctx,g.sub(x,-.654),t,kind)
  for(let [x,t] of uses){
    const v=x-t*.5
    b.cub(g,v,1.506,-.37,.342,3.251,1.079,snow,M.mosaic)
    site.block(...g(v,-.411),.344,1.077,g.a,'column',3.158)
  }
  b.cub(g,w/2,1.538,-.367,.312,3.19,1.107,snow,M.mosaic)
  b.cub(g,0,1.527,-d+.289,w,3.191,.471,snow,M.mosaic)
  b.cub(g,0,.263,-d+.141,w,.652,.946,0x878885,M.granite)
  for(let s of [-1,1])b.cub(g,s*(w*.5-.095),1.52,-d*.5,.294,3.233,d,snow,M.mosaic)
  site.block(...g(0,-d*.5-.157),w+.183,d-.448,g.a,'building',4.23)
  site.plaza(...g(0,-.38),w+.872,4.149,g.a,'slab')
  site.lights.push({x:g.x,z:g.z,r:5.47,y:2.861})
}

function cornerShop(ctx,g){
  const {b}=ctx
  forewall(ctx,g,15.484,6.299,[[-5.932,3.62,'blue'],[-2.311,3.622,'shop'],[1.672,4.344,'shop'],[5.795,3.899,'shop']])
  print(b,g.sub(3.612,0),8.271)
  const side=g.sub(7.774,-3.126,Math.PI/2)
  print(b,side,6.276,true)
  curtain(b,side,0,.16,.211,5.877,2.69,5,[.962,2.231],glass,bar,.074)
  shutter(b,side.sub(0,.127),5.854)
  for(let i=0;i<3;i++)b.cub(side,0,.043-i*.061,.446+i*.264,5.999,.291,.341,i===1?0xb5b1a8:0xc4c1b8,M.granite)
  const q=g.sub(-4.12,0)
  b.cub(q,0,3.62,.187,7.192,1.154,.232,0xbb4b50,M.metal)
  castLetter(b,q,.067,3.725,.384,3.069,.693,.039,'鲸小忙',0xf3f3ed,0x733e46,{size:47})
  b.label(q,.329,3.303,.337,2.189,.203,'AI 无人便利店',0xefe1ce,{size:25})
  b.rod(point(q,-2.271,3.578,.303),point(q,-2.271,3.578,.373),.448,0x81bece,18,.443,M.paint)
  b.ball(...point(q,-2.121,3.57,.367),.232,.152,.061,0x3c86aa,9,5,M.paint)
  for(let x of [-6.993,-.781]){
    place(ctx,'ac',g.sub(x,.083),1.556,acUnit,101)
    b.post(...g(x+.294,.257),.044,3.098,.037,bar,7,.037,M.metal)
  }
}

function mobile(ctx,g){
  const {b,site}=ctx
  forewall(ctx,g,22.967,6.751,[[-9.136,4.694,'blue'],[-4.163,5.252,'shop'],[1.136,5.346,'wall'],[5.53,3.442,'wall'],[9.372,4.217,'wall']])
  const plaque=(x,w,c)=>{
    b.cub(g,x,3.619,.09,w,1.219,.293,0x8f8980,M.metal)
    b.cub(g,x,3.619,.243,w-.107,1.121,.071,c,M.panel)
  }
  plaque(-9.136,4.694,0x3267a6)
  b.cub(g,-7.663,3.619,.296,1.512,1.121,.044,0xf4f3ed,M.panel)
  b.label(g,-9.887,3.752,.312,2.419,.568,'中国电信',snow,{size:39})
  b.label(g,-9.889,3.375,.314,1.954,.178,'CHINA TELECOM',0xf4f2f1,{size:22})
  castLetter(b,g,-7.627,3.632,.389,1.133,.823,.048,'5G',red,0x644389,{size:44,space:-.018})
  plaque(-4.153,5.246,0xf4f0e8)
  castLetter(b,g,-3.997,3.662,.388,3.935,.778,.064,'M 芒果卡',0x554e4c,0x894233,{size:48,space:.16})
  b.label(g,-5.515,3.67,.406,.916,.811,'M',0xd45438,{size:42})
  b.cub(g,-4.112,3.058,.247,5.246,.059,.167,0xac4736,M.paint)
  b.cub(g,-6.089,1.437,-.427,1.052,2.567,.074,ink,M.panel)
  b.label(g,-6.089,1.585,-.381,.846,.215,'中国电信',0xebe9de,{size:30})
  b.cub(g,-7.951,1.536,-.277,1.172,2.322,.08,0xd2d4d0,M.panel)
  b.label(g,-7.951,1.975,-.206,.907,.588,'5G',red,{size:44,space:-.018})
  for(let x of [1.449,3.341,5.241,9.845]){
    place(ctx,'ac',g.sub(x,.042),3.703,acUnit,124,1.251,1.255,1.264)
    for(let k of [-1,1])b.cub(g,x+k*.432,3.149,.393,.081,.051,1.084,bar,M.metal)
  }
  const a=g.sub(-1.974,1.382,-.268)
  b.cub(a,0,.677,0,.757,1.269,.134,0xa62a2b,M.metal)
  for(let [i,t] of ['手机维修','免费清灰','重装系统','手机贴膜'].entries())b.label(a,0,1.09-.248*i,.079,.662,.201,t,0xfff5ec,{size:26})
  b.cub(a,0,.173,.012,.689,.068,.619,bar,M.metal)
  site.block(...a(),.737,.461,a.a,'prop',1.353)
}

function tea(ctx,g){
  const {b,site}=ctx
  forewall(ctx,g,18.624,6.931,[[-7.212,4.2,'wall'],[-3.012,4.2,'closed'],[1.413,4.65,'closed'],[6.525,5.575,'blue']])
  const q=g.sub(1.436,0)
  b.cub(q,0,3.633,.184,6.771,1.343,.235,0x433f3e,M.metal)
  b.cub(q,0,3.634,.319,6.654,1.254,.073,0xcf923e,M.paint)
  castLetter(b,q,.36,3.658,.443,4.076,.937,.089,'茶颜以沫',0xfaf8f1,0x815a45,{size:55,space:.232})
  b.rod(point(q,-2.298,3.677,.32),point(q,-2.298,3.677,.389),.464,0xf7f4e4,30,.469,M.paint)
  for(let s of [-1,1])b.label(q,-2.297,3.669+s*.162,.395,.565,.329,s===1?'CY':'YM',0x9a6f36,{size:25,space:.071})
  for(let j of [-2,0,2]){
    const a=q.sub(j,.923,.033*j)
    b.cub(a,0,.827,0,1.688,.079,.712,0xa7a6a1,M.metal)
    for(let s of [-1,1])for(let t of [-1,1])b.cub(a,.763*s,.369,.304*t,.046,.876,.046,bar,M.metal)
    for(let s of [-1,1])b.cub(a,s*.35,.379,.146,.552,.704,.397,0xb7b2aa,M.panel)
    site.block(...a(),1.685,.718,a.a,'prop',.888)
  }
}

export function guiStreet(ctx){
  const {b,site}=ctx
  // Fronts face the He court. Leave the axial sidewalk into Guiyuan
  // open beneath the tiled crossbeam and between the two store returns.
  const front=N.sub(309.087,0,-Math.PI/2)
  site.northeastRide.gui=front
  cornerShop(ctx,front.sub(202.879,0))
  mobile(ctx,front.sub(182.979,0))
  tea(ctx,front.sub(150.782,0))
  const frame=front.sub(165.583,0)
  cornice(ctx,frame,11.656,7.354,4.909)
  for(let s of [-1,1]){
    const q=frame.sub(s*5.293,-.822)
    b.cub(q,0,1.988,0,1.037,4.276,2.541,snow,M.mosaic)
    site.block(...q(),1.054,2.565,q.a,'column',4.13)
    b.cub(q,0,.116,0,1.077,.367,2.601,0xbeb9af,M.granite)
    b.cub(q,0,2.778,1.303,.249,.219,.112,0xacb4b4,M.metal)
  }
  rock(ctx,frame.sub(-2.543,.739,.137),1.813,2.611,1.138,'桂苑',true,0x94908a)
  site.plaza(...frame(0,-2.211),10.411,11.239,frame.a,'slab')
  // Racks set back beyond the lintel, with an unobstructed centre aisle.
  for(let d of [-2.813,4.178])cycleRow(ctx,frame.sub(d,-5.544,Math.PI/2),6,.763,9723+d*520,true,.118)
}
