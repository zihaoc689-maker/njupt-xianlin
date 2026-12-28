import {M} from './mesh.js'
import {place} from './details.js'
import {castLetter} from './lettering.js'
import {acUnit} from './facade.js'
import {E} from './east-plan.js'
import {point,tile,steel,iron,notice,barredWindow,binBag,utilityCover,slab,carton} from './east-props.js'
import {mailGallery} from './mail-gallery.js'
import {parcelYard} from './east-yard.js'
import {eastGate} from './east-gate.js'
import {pickupBay} from './east-lockers.js'
import {zhanyouStreet} from './east-street.js'

const green=0x12624a,leaf=0x298563,brass=0xe6c474,ink=0x263137,cream=0xe6e4da
function letterbox(ctx,f){
  const {b,site}=ctx,y=site.floor(...f())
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
function postalMark(b,g,x,y,z,w){
  // Stylised postal wing and the two lines on the return of the fascia.
  const uv=b.atlas.draw('east:post',229,68,(c,W,H)=>{
    c.fillStyle='#f0e078'
    for(let k=0;k<4;k++){
      const y=12+k*10
      c.beginPath();c.moveTo(1+k*4,y);c.lineTo(58-k*3,y)
      c.lineTo(54-k*3,y+6);c.lineTo(3+k*4,y+6);c.fill()
    }
    c.beginPath();c.moveTo(37,5);c.lineTo(47,5);c.lineTo(26,56);c.lineTo(15,56);c.fill()
    c.fillStyle='#fffdf2';c.textAlign='left';c.font='bold 36px Microsoft YaHei,sans-serif'
    c.fillText('中国邮政',66,36,160)
    c.font='bold 22px Arial';c.letterSpacing='1px';c.fillText('CHINA POST',68,59,160)
  })
  b.face(g,x,y,z,w,w*68/229,0xf9f7e8,M.sign,1,1,uv)
}

function office(ctx){
  const {b,site}=ctx,g=E.sub(-12.6,-12.62,-Math.PI/2),front=E.sub(-4.86,-9.39)
  // The door belongs to the short west end, not the street elevation.
  // Stop the shell short of the reveal so there is real parallax through it.
  b.cub(g,0,1.846,-8.13,6.46,4.04,14.7,0x725341,M.wood)
  site.block(...g(0,-7.74),6.46,15.48,g.a,'building',4.234)
  slab(site,-14.78,-13.14,4.64,10.27)
  b.cub(g,0,.005,.116,6.53,.071,.66,0xafa89b,M.granite)
  // Recessed vestibule seen through the open leaf.
  b.cub(g,0,1.453,-.742,4.515,2.964,.052,0x232729)
  for(let i=0;i<3;i++){
    b.cub(g,-.074,1.489,-.656+i*.083,3.136-.586*i,2.789,.036,[0x192529,0x263439,0x192222][i],M.matte)
  }
  // Faint shapes behind the doors give the glass a second surface to
  // reflect against. The shop remains an exterior-only landmark.
  b.cub(g,-.01,1.791,-.456,1.994,.743,.055,0x193c35)
  b.cub(g,-.221,1.707,-.422,1.288,.034,.021,0x41624f)
  b.cub(g,0,.689,-.358,1.983,.101,.573,0x48433b,M.wood)
  for(let i=0;i<3;i++){
    const p=g.sub(-.651+i*.597,-.258,i*.15-.102)
    carton(ctx,p,.744,.479+i*.041,.307-i*.051,.332,i)
    if(i===1)carton(ctx,p.sub(-.038,0,.19),1,.384,.179,.284,3)
  }
  b.cub(g,0,2.745,.078,2.102,.098,.164,0x3a3e3e,M.metal)
  b.cub(g,0,.045,.237,2.315,.013,.384,0x595653,M.granite)
  for(const s of [-1,1]){
    b.cub(g,2.769*s,1.414,-.361,.922,3.07,.851,0x976943,M.wood)
    b.cub(g,s*1.674,1.432,-.384,1.296,2.879,.715,0xefece1,M.panel)
    for(const u of [1.02,2.33])b.cub(g,u*s,1.43,.036,.08,2.84,.104,0x242928,M.metal)
    b.cub(g,s*2.408,1.423,.085,.077,2.914,.114,0xb18654,M.bronze)
    b.cub(g,s*1.028,1.413,-.356,.056,2.914,.687,0x292827,M.metal)
    const door=g.sub(s*.992,.063,s<0?-1.285:1.667)
    const x=-s*.475
    ctx.clear.face(door,x,1.371,0,.951,2.589,0x9fbac2,M.clear)
    b.cub(door,x,1.197,.006,.948,.061,.016,0x32735d,M.paint)
    for(const y of [.087,2.663])b.cub(door,x,y,.001,.961,.081,.064,0x6e7979,M.metal)
    for(const a of [.014,.942])b.cub(door,-s*a,1.375,0,.022,2.631,.051,0x6c7876,M.metal)
    for(const y of [.228,2.519])b.cub(door,-s*.078,y,0,.153,.121,.075,0x3e4748,M.metal)
    if(s<0)notice(b,door,.51,1.66,.017,.19,.25,3)
    site.block(...door(x,0),.954,.081,door.a,'prop',2.707)
    for(const v of [-.111,.111]){
      b.post(...door(-s*.841,v),.944,1.771,.018,steel,9,.018,M.metal)
      for(let y of [1.051,1.656])b.cub(door,-s*.841,y,v*.5,.034,.037,.122,steel,M.metal)
    }
  }
  notice(b,g,1.91,1.759,.028,.58,.832,1)
  notice(b,g,1.353,1.932,.031,.383,.416,3)
  notice(b,g,1.365,1.566,.033,.373,.213)
  b.cub(g,0,3.495,-.137,6.762,1.406,.861,0x0c7054,M.panel)
  b.cub(g,0,2.784,.213,6.645,.028,.034,0xffedc9,M.light)
  b.cub(g,0,2.822,.301,6.771,.068,.047,0xe4dd54,M.paint)
  b.cub(g,0,4.209,-.131,6.878,.087,.953,0x1c594b,M.metal)
  b.cub(g,0,4.128,.299,6.776,.053,.061,0x203b30)
  postalMark(b,g,-2.348,3.853,.323,1.695)
  castLetter(b,g,.35,3.382,.402,3.859,.611,.087,'南邮仙林邮局',0xfffef1,0x7f877f,{size:46,space:.156})
  // The green street fascia has a short step down on its western return.
  b.cub(front,0,3.636,.048,15.813,1.092,.393,green,M.panel)
  b.cub(front,-6.958,2.934,.048,1.903,.321,.393,green,M.panel)
  b.cub(front,0,4.208,.045,15.882,.076,.493,0x225144,M.metal)
  b.cub(front,-6.958,2.804,.263,1.926,.064,.06,0xded862,M.paint)
  b.cub(front,.954,3.103,.263,13.916,.06,.06,0xded862,M.paint)
  b.rod(point(front,-6,2.807,.265),point(front,-5.71,3.11,.265),.038,0xded862,6)
  castLetter(b,front,-1.368,3.615,.339,4.565,.632,.08,'南邮仙林邮局',0xf9f9eb,0x7c817a,{size:44,space:.206})
  postalMark(b,front,6.241,3.622,.268,2.64)
  b.cub(front,0,.091,.012,15.59,.313,.192,0x7e7871,M.granite)
  // Close timber fins cast thin, continuous shadows on the brown cladding.
  b.near(71,()=>{
    for(let j=0;j<185;j++){
      const x=-7.707+j*.0837
      b.cub(front,x,1.621,.018,.068,2.974,.047,j%3?0x805e47:0x785541,M.wood)
    }
    for(let s of [-1,1])for(let k=0;k<11;k++)b.cub(g,s*(2.411+k*.078),1.397,.078,.058,2.807,.039,0x876142,M.wood)
  })
  for(let x of [-4.946,-.561])barredWindow(ctx,front.sub(x,.056),1.638,.812,1.882,false)
  for(let i=0;i<2;i++)notice(b,front,3.725+i*.391,1.592,.06,.361,.742,3)
  b.cub(front,4.862,1.637,.095,.184,.247,.156,0xb6996f)
  b.cub(front,4.862,1.637,.18,.115,.156,.026,0xf0e7d2)
  b.cub(E,-4.875,3.945,-12.723,15.572,.136,6.498,0x686866,M.standingSeam)
  b.cub(E,2.931,3.632,-12.626,.273,1.119,6.641,green,M.panel)
  b.cub(E,2.938,3.103,-12.616,.342,.06,6.644,0xdcd251)
  for(const [x,v,a,k] of [[1.41,.96,-.26,.97],[2.116,.769,.22,1.108],[2.836,.898,.62,.925],
    [1.736,1.484,-.218,1.06],[2.492,1.45,.276,.982]])
    binBag(ctx,g.sub(x,v,a),-.047,true,k)
  for(const [u,v,d] of [[1.307,2.663,.967],[-1.843,1.194,.791],[2.653,1.825,1.061]])
    utilityCover(ctx,g.sub(u,v),-.047,d)
  site.eastGate.post=g
}

function serviceWing(ctx){
  const {b,site}=ctx
  // The taller tiled wing sits behind the timber shop. Its projecting
  // square returns enclose the shut doors, leaving the side path outside.
  for(const [x,z,w,d,h] of [[8.147,-22.414,40.346,10.44,4.78],[15.43,-14.59,22.78,5.208,4.31],[25.219,-11.155,4.58,1.674,4.16]]){
    const f=E.sub(x,z)
    b.cub(f,0,h*.5-.119,0,w,h+.238,d,tile,M.smallTile)
    b.cub(f,0,h+.067,0,w+.123,.139,d+.134,0xcfcfc9,M.concrete)
    b.cub(f,0,.117,0,w+.078,.552,d+.087,0x87867f,M.granite)
    site.block(...f(),w,d,f.a,'building',h+.141)
  }
  const side=E.sub(15.83,-11.986)
  for(let x of [-10.226,-6.163,-2.14,1.889,5.846])barredWindow(ctx,side.sub(x,0),2.151,1.262,2.103)
  for(let [x,y] of [[-8.437,1.617],[-7.672,.758],[-4.228,1.113],[.42,.822],[3.026,2.139]]){
    place(ctx,'ac',side.sub(x,.235),y,acUnit,108)
    b.cub(side,x+.468,y*.5,.068,.037,y,.036,0xb2aa9a)
  }
  const flank=E.sub(-12.026,-22.414,-Math.PI/2)
  for(let x of [-3.421,.18,3.516])barredWindow(ctx,flank.sub(x,0),2.258,1.621,2.239)
  const back=E.sub(8.147,-27.634,Math.PI)
  for(let i=0;i<10;i++)barredWindow(ctx,back.sub(-18.003+4*i,0),2.74,1.882,1.44)
  for(let x of [4.14,12.35,22.721]){
    b.post(...E(x,-11.874),0,4.469,.067,0xb6b3a9,9,.067,M.panel)
    for(let h of [1.05,2.68,4.11])b.post(...E(x,-11.874),h,h+.043,.078,0x7c7b75,8)
  }
  const porch=E.sub(24.926,-10.316)
  b.cub(porch,0,1.371,.03,1.752,2.774,.123,iron,M.metal)
  b.cub(porch,0,1.321,.096,1.63,2.605,.082,0x727d7b,M.panel)
  b.cub(porch,0,1.302,.147,.045,2.58,.071,steel,M.metal)
  b.cub(porch,0,2.957,.435,3.553,.311,1.213,tile,M.smallTile)
  for(let s of [-1,1]){
    b.cub(porch,1.477*s,1.389,.42,.441,2.866,1.063,tile,M.smallTile)
    site.block(...porch(1.477*s,.42),.444,1.058,porch.a,'prop',2.826)
  }
  b.cub(porch,-2.146,.841,.292,.893,1.68,.57,0x9c4942,M.metal)
  b.cub(porch,-2.146,1.686,.291,.946,.096,.639,0xb0604e,M.metal)
  for(let x of [-2.331,-1.962])b.cub(porch,x,1.13,.596,.291,.522,.028,0x363738,M.pane)
  b.label(porch,-2.146,.54,.599,.636,.194,'消防器材',0xece9d7,{size:23})
  site.block(...porch(-2.146,.302),.912,.628,porch.a,'prop',1.746)
  slab(site,24.841,-9.476,5.346,2.782)
}
export function postal(ctx){
  office(ctx)
  serviceWing(ctx)
  mailGallery(ctx)
  parcelYard(ctx)
  eastGate(ctx)
  pickupBay(ctx)
  zhanyouStreet(ctx)
  letterbox(ctx,E.sub(-5.642,7.916,Math.PI-.324))
}
