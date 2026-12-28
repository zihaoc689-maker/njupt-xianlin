import {M} from './mesh.js'
import {postOffice,depot} from './blocks.js'
import {rng} from './math.js'
import {hall,trim,ink,iron,side} from './architecture.js'
import {place} from './details.js'
import {castLetter} from './lettering.js'
import {glazing,visor} from './public-facade.js'
import {bed} from './south.js'

const green=0x14624d,leaf=0x298563,brass=0xe6c474,blue=0x2675a6,dark=0x244056,cream=0xe6e4da,steel=0xc0cbcb
function letterbox(ctx,f){
  const {b,site}=ctx,y=-.053
  const cap=(low,high,r,R,c)=>b.post(f.x,f.z,y+low,y+high,r,c,24,R,M.metal)
  cap(0,.075,.346,.346,iron)
  cap(.075,.136,.321,.301,green)
  cap(.136,.257,.287,.24,leaf)
  cap(.257,1.285,.247,.247,green)
  cap(1.287,1.338,.261,.299,leaf)
  cap(1.338,1.367,.311,.311,green)
  cap(1.367,1.408,.289,.216,leaf)
  cap(1.408,1.459,.214,.053,green)
  for(let h of [.265,1.272,1.324])cap(h,h+.015,.254,.254,brass)
  b.cub(f,0,y+.618,.235,.288,.478,.062,0x0a4437,M.metal)
  b.cub(f,0,y+.622,.274,.259,.443,.031,0x207457,M.metal)
  b.cub(f,0,y+.673,.299,.17,.166,.043,cream,M.panel)
  for(let j=0;j<4;j++)b.cub(f,0,y+.627+j*.028,.324,.132,.007,.012,ink)
  b.cub(f,.088,y+.454,.304,.051,.04,.013,brass,M.metal)
  b.cub(f,0,y+1.121,.223,.378,.164,.125,leaf,M.metal)
  b.cub(f,0,y+1.112,.299,.302,.066,.028,0x122826)
  b.cub(f,0,y+1.212,.267,.416,.034,.22,green,M.metal)
  b.label(f,0,y+.941,.269,.256,.1,'信 件',brass,{size:31})
  site.pole(...f(),.311,'prop',1.41)
}
function office(ctx){
  const {b,site}=ctx,f=postOffice,g=side(f,19.87,19.23,3)
  hall(ctx,f,19.87,19.23,2,'admin',{color:0xe0ddc9,accent:green,skip:[3]})
  site.plaza(...g(0,5.77),21.12,11.638,g.a)
  site.plaza(...g(-12.861,7.53),5.417,8.067,g.a,'stone')
  glazing(ctx,g.sub(0,.219),17.38,-.049,3.35,14,2,3,0x355d67,iron)
  glazing(ctx,g.sub(0,.234),17.171,4.997,2.762,12,3,0,0x466b78,iron)
  b.cub(g,0,8.046,.339,19.577,.301,1.297,green,M.panel)
  b.cub(g,0,4.608,.211,19.238,.502,.771,0xe6ddc5,M.limestone)
  for(let i=-3;i<=3;i++){
    b.cub(g,i*2.892,6.415,.376,.251,2.974,.667,trim,M.limestone)
    b.cub(g,i*2.892,6.415,.709,.102,2.942,.061,green,M.metal)
  }
  for(let t of [-1,1]){
    b.cub(g,9.116*t,2.297,.226,.799,4.737,.61,0xc6bb9e,M.limestone)
    b.cub(g,6.36*t,.272,.511,5.329,.682,.733,green,M.panel)
    b.cub(g,6.36*t,.628,.544,5.373,.093,.808,brass,M.metal)
    b.cub(g,6.315*t,1.156,.452,4.923,.194,.088,0x339569,M.panel)
    b.cub(g,6.315*t,1.346,.452,4.923,.096,.088,brass,M.metal)
    bed(ctx,g.sub(7.838*t,3.448),2.873,1.332,'lime',.234,.456)
  }
  visor(ctx,g,3.321,19.271,2.063,14,green)
  b.cub(g,0,3.871,2.035,19.541,1.144,.268,green,M.panel)
  b.cub(g,0,4.466,2.091,19.682,.074,.359,brass,M.metal)
  b.cub(g,0,3.304,2.123,19.734,.073,.363,leaf,M.metal)
  castLetter(b,g,-1.431,3.889,2.296,4.308,.762,.114,'校园邮局',trim,iron,{size:44,space:.149})
  b.label(g,2.71,3.897,2.189,3.179,.368,'POST OFFICE',brass,{font:'Arial',size:34})
  for(let j=0;j<4;j++)b.cub(g,-6.179+j*.137,4.093-j*.142,2.258,1.933-j*.27,.072,.089,brass,M.metal)
  letterbox(ctx,g.sub(-4.831,2.515))
  b.cub(g,4.739,1.568,.556,1.282,1.706,.141,cream,M.panel)
  b.cub(g,4.739,1.987,.654,1.138,.525,.041,green,M.panel)
  b.label(g,4.739,1.992,.681,1.012,.237,'邮政服务',trim,{size:31})
  for(let [i,name] of ['信函  /  包裹','报刊  /  邮票'].entries())b.label(g,4.739,1.46-i*.311,.651,.941,.161,name,green,{size:24})
  site.lights.push({x:g.x,z:g.z,r:6})
}

function shelves(b,f){
  const r=rng(154)
  const cardboard=[0xc58e56,0xb69c7f,0xb38255,0xd4ac78,0xa06f42]
  b.box(0,1.056,-.271,2.54,2.127,.064,0x344856)
  for(let h=0;h<=4;h++){
    const y=h*.49+.119
    b.box(0,y,0,2.554,.061,.641,steel,0,M.metal)
    if(h===4)break
    const n=5-(h%2)
    for(let i=0;i<n;i++){
      if(r()<.13)continue
      const w=r(.293,.448),d=r(.324,.489),t=r(.194,.387),x=(i-(n-1)*.5)*(2.297/n)
      const box=f.sub(x,.278-d/2,r(-.086,.086))
      b.cub(box,0,y+.032+t*.5,0,w,t,d,cardboard[Math.floor(r(0,5))],M.canvas)
      b.cub(box,.02,y+.036+t,.001,.055,.008,d+.01,0xd5b273,M.panel)
      b.cub(box,.02,y+.036+t*.5,d*.5,.055,t,.012,0xe7bc76,M.panel)
      b.cub(box,-.065,y+.037+t*.54,d*.5+.004,.113,.101,.009,0xebe9e1)
      b.cub(box,-.065,y+.04+t*.44,d*.5+.011,.078,.021,.006,iron)
    }
  }
  for(let x of [-1.234,1.234])b.box(x,1.076,.31,.058,2.147,.055,blue,0,M.metal)
}
function lockers(b){
  b.box(0,1.091,0,2.57,2.183,.665,dark,0,M.panel)
  for(let j=-2;j<=2;j++){
    const count=j%2?6:5
    for(let i=0;i<count;i++){
      const y=.109+2*(i+.5)/count
      b.box(j*.498,y,.364,.479,2/count-.018,.073,(i+j)%4===0?blue:0xdfe7e3,0,M.panel)
      b.box(j*.498+.151,y+.047,.414,.092,.049,.029,iron)
      b.box(j*.498+.149,y+.05,.432,.079,.012,.009,0xa8cdc8)
    }
  }
  b.box(0,1.366,.451,.516,.761,.102,dark,0,M.panel)
  b.box(0,1.47,.506,.418,.387,.029,0x5daaba,0,M.light)
  b.box(0,1.143,.539,.285,.144,.099,0x151f2b,0,M.panel)
  b.box(0,1.152,.586,.192,.025,.018,0x81d38f,0,M.light)
}

function courier(ctx){
  const {b,site}=ctx,f=depot,g=f.sub(0,7.23)
  hall(ctx,f,39.4,14.46,1,'meal',{skip:[0],flat:true,color:0xc7d5d9,accent:blue})
  site.plaza(...g(0,6.02),41.21,12.164,f.a)
  glazing(ctx,g.sub(-.01,.197),38.082,0,3.494,28,3,0,0x364953,dark)
  glazing(ctx,g.sub(-11.74,.43),6.625,-.06,3.122,6,2,3,0x355468,iron)
  for(let i=-3;i<=3;i++)b.cub(g,i*6.351,2.021,.402,.203,4.228,.957,0xc0b99e,M.limestone)
  // Keep the queue and doors west of the gate guardhouse.
  visor(ctx,g,3.176,39.428,2.837,26,blue)
  b.cub(g,0,3.588,2.794,39.588,.844,.299,0x15669b,M.panel)
  b.cub(g,0,4.047,2.805,39.696,.111,.377,trim,M.metal)
  castLetter(b,g,-11.551,3.59,3.051,6.308,.637,.081,'快递服务中心',trim,dark,{size:50,space:.223})
  b.label(g,10.31,3.596,2.959,6.732,.439,'自 助 取 件 区',trim,{size:41})
  site.block(...g(0,1.412),39.46,2.937,g.a,'canopy',4.123,3.015)
  for(let i=0;i<7;i++){
    const x=i<2?-17.852+i*2.648:i<5?1.831+2.796*(i-2):12.819+(i-5)*2.82
    const rack=g.sub(x,1.319)
    if(i<2)place(ctx,'campus-parcel-rack',rack,-.056,shelves,66)
    else place(ctx,'campus-lockers',rack,-.057,lockers,72)
    b.cub(rack,0,2.281,.056,2.606,.419,.724,i<2?blue:dark,M.panel)
    b.label(rack,0,2.286,.432,1.613,.236,i<2?'寄 件  /  0'+(i+1):'快 递 柜  /  0'+(i-1),trim,{size:23})
    site.block(...rack(),2.621,.845,rack.a,'prop',2.452)
  }
  for(let x of [-11.162,5.312,14.18]){
    const [u,v]=g(x,2.217)
    site.lights.push({x:u,z:v,r:5.04})
  }
}
export function postal(ctx){office(ctx);courier(ctx)}
