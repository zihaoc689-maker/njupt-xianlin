import {M} from './mesh.js'
import {printCourt} from './print-court.js'
import {rng} from './math.js'
import {lit} from './shop-graphics.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {point,alloy,whiteTile,curtain} from './route-facade.js'
import {shopLight,shopGlow} from './arcade-light.js'

const dark=0x344337,trim=0x998c6e
function lycheePoster(b){
  return b.atlas.draw('mei-lychee-window',178,334,(c,w,h)=>{
    const r=rng(3856),s=c.createLinearGradient(0,0,w,h)
    s.addColorStop(0,'#132c13');s.addColorStop(.54,'#416232');s.addColorStop(1,'#184413')
    c.fillStyle=s;c.fillRect(0,0,w,h)
    const oval=(x,y,a,d,color,t=0)=>{
      c.fillStyle=color;c.beginPath();c.ellipse(x,y,a,d,t,0,Math.PI*2);c.fill()
    }
    const words=(s,x,y,size,angle=0)=>{
      c.save();c.translate(x,y);c.rotate(angle)
      c.fillStyle='#fffbec';c.font='bold '+size+'px "Microsoft YaHei",sans-serif'
      c.textAlign='center';c.fillText(s,0,0);c.restore()
    }
    c.strokeStyle='#ffffc6';c.lineWidth=1.7
    c.beginPath();c.arc(119,54,39,-.38,3.97);c.stroke()
    words('荔枝',40,42,29);words('来了',40,77,29)
    words('time to',119,49,12);words('eat lychee',119,65,12)
    for(let j=0;j<11;j++)oval(r(-21,159),r(115,245),33,12,j%2?'#90aa4f':'#628532',j*2.399)
    for(let j=0;j<10;j++){
      const x=(j%4)*51+8+10*r(-1,1),y=139+j*.51+42*Math.floor(j/4)+r(-9,9)
      oval(x,y,30,29,'#8c2016')
      for(let i=0;i<142;i++){
        const t=i*2.4,q=Math.sqrt(i)*2.32
        oval(x+q*Math.cos(t),y+q*Math.sin(t),2.28,2.21,r(0,1)<.5?'#db4928':'#b93124',t)
      }
      if(j%4===1){
        oval(x-6,y-9,25,25,'#efc8ab')
        oval(x-9,y-12,22,23,'#f9e5d2');oval(x-19,y-21,6,3,'#fff8da',-.48)
      }
    }
    words('Bonjour',58,139,18,-.12);words('Kalimera',127,169,17,.096)
    words('Hello!',118,204,23,-.13)
    oval(83,299,119,62,'#335314',.17)
    words('正 在 这 里',98,259,21,.176)
    words('✧',34,306,25)
    c.fillStyle='#d6dfb5';c.fillRect(59,315,61,1)
  })
}

export function lycheeFront(ctx,f){
  const {site,b}=ctx
  // 58–59 s. The luminous lime box is a folded awning above a much
  // narrower glass door. Its sign is separate from the lychee poster.
  const v=.811,span=1.119,corner=(i,y,z)=>point(f,i*span,y,z)
  const light=0xedf7bc
  b.quad(corner(-1,3.546,v),corner(1,3.546,v),corner(1,4.274,.281),corner(-1,4.274,.281),light,M.lightBox)
  b.cub(f,0,3.371,.526,2*span,.351,.581,0xd9e893,M.lightBox)
  b.cub(f,0,3.174,.522,2*span+.034,.058,.604,0xb5cc51,M.metal)
  lit(b,f,0,3.367,v+.016,1.598,.241,'水 果 园',0xfffee8,36)
  for(let side of [-1,1]){
    const x=side*2.059
    const a=corner(side,3.549,.26),d=corner(side,3.549,v)
    const p=corner(side,4.273,.268)
    b.tri(...(side>0?[a,p,d]:[d,p,a]),0xb5d35e,M.panel)
    b.cub(f,x,3.72,.279,1.876,1.041,.033,0xb2c55b,M.panel)
    b.near(56,()=>{
      for(let j=-14;j<=14;j++)b.cub(f,x+j*.064,3.738,.307,.026,1.009,.038,0xc3d880,M.metal)
    })
    b.cub(f,x,3.216,.324,1.883,.047,.085,0xf7ffca,M.lightBox)
    for(let [u,w] of [[1.263,.606],[2.743,.524]]){
      u*=side
      b.cub(f,u,1.759,.133,w,2.857,.177,whiteTile,M.mosaic)
      b.cub(f,u,1.773,.242,.089,1.451,.047,0xffdf99,M.lightBox)
      b.cub(f,u,1.773,.274,.047,1.437,.038,0x584933,M.metal)
      b.cub(f,u,.406,.142,w+.02,.151,.216,0x8e816d,M.granite)
    }
    b.cub(f,side*2.024,.753,.169,.935,.761,.105,whiteTile,M.mosaic)
    b.cub(f,side*2.024,1.132,.143,.935,.057,.196,trim,M.metal)
    for(let x of [1.586,2.46])b.cub(f,side*x,2.113,.131,.054,2.041,.117,trim,M.metal)
    b.cub(f,side*.472,3.069,.153,.936,.092,.092,trim,M.metal)
    b.cub(f,side*.47,.436,.141,.922,.11,.089,dark,M.metal)
    // Mild backlighting through the display windows.
    shopGlow(site,f,side*1.271,1.832,.35,1.898,[1,.735,.421],.071)
  }
  b.face(f,2.023,2.092,.128,.842,1.831,0xffffff,M.mural,1,1,lycheePoster(b))
  // The little dark green lettering is on the ribbed end of the fascia.
  b.label(f,2.469,3.497,.346,.693,.224,'水果园',dark,{size:29})
  for(const i of [-1,1])b.ball(...point(f,2.464+.058*i,3.907,.338),.145,.191,.035,0xf3f0d8,13,7,M.panel)
  b.rod(point(f,2.465,4.015,.354),point(f,2.551,4.163,.363),.019,dark,7)
  b.ball(...point(f,2.398,4.115,.356),.118,.049,.031,0x577b2c,12,5)
  b.cub(f,2.743,2.884,.234,.431,.483,.036,whiteTile,M.panel)
  b.cub(f,2.743,3.079,.26,.415,.072,.015,0x285478,M.panel)
  for(let j=0;j<7;j++)b.cub(f,2.741,3.00-.049*j,.261,j%2?.235:.336,.012,.011,0x878e92,M.panel)
  site.block(...f(0,.528),2.281,.606,f.a,'roof',4.289,3.142)
}

// Two narrow openings between tenancies are visible beyond the pillars
// at 54 and 57 seconds. The raised floor continues to the back step.
export function serviceYard(ctx,g,a,d,high){
  const {site,b}=ctx,w=d-a,x=(a+d)/2
  if(high)printCourt(ctx,g,a,d)
  const grass=g.sub(x-.331,-1.616)
  b.floor(grass.x,.327,grass.z,w-.872,2.26,0x9da65e,g.a,M.winterSward)
  const r=rng(high?552:901)
  b.near(46,()=>{
    for(let j=0;j<69;j++){
      const u=r(-.43,.43)*(w-.872),v=r(-1.11,1.11)
      const p=point(grass,u,.328,v),t=r(0,6.28)
      for(let k=0;k<3;k++){
        const dx=Math.cos(t+k*2.39),dz=Math.sin(t+k*2.39)
        b.tri(p,point(grass,u+dz*.023,.329,v-dx*.023),
          point(grass,u+.024*dx,r(.35,.413),v+.024*dz),j%3?0x77944b:0xd0ba67,M.blade)
      }
    }
  })
  const edge=d-.718
  b.cub(g,edge,.334,-1.62,.083,.024,2.33,0xb2ada0,M.concrete)
  b.cub(g,x-.312,.329,-.463,w-.744,.017,.064,0x888175,M.concrete)
  b.cub(g,x-.33,.329,-2.76,w-.846,.018,.072,alloy,M.drain)
  // The glazed return faces the opening. The lower unit has security
  // bars and the higher one has small transoms over a fan and drainpipe.
  const f=g.sub(d,-1.252,-.5*Math.PI)
  const base=high?2.959:1.158,h=high?.83:2.375
  curtain(b,f,-.048,base,.019,2.241,h,4,high?[]:[.461,1.751],0x849397,0x5e686b,.049)
  b.cub(f,-.047,base-.059,.062,2.306,.119,.243,0xb6b6a9,M.granite)
  if(high)b.near(41,()=>{
    for(let j=-8;j<=8;j++){
      b.post(...f(-.045+.127*j,.114),base,base+h,.014,0x505457,5,.014,M.metal)
    }
  })
  const y=high?2.252:.795
  place(ctx,'ac',f.sub(.368,.226),y,acUnit,69)
  site.block(...f(.368,.226),.901,.45,f.a,'prop',y+.32,Math.max(.322,y-.531))
  b.post(...f(1.233,.093),.329,4.565,.038,0xc1bcab,9,.038,M.panel)
  for(let z of [.54,1.743,2.953,3.943])
    b.post(...f(1.233,.093),z,z+.056,.051,0x939390,9,.051,M.metal)
  b.rod(point(f,.788,y,.114),point(f,1.201,y-.251,.095),.019,0x706852,6)
  const gable=g.sub(x,-1.092)
  b.cub(gable,0,4.511,0,w-.075,.137,2.957,whiteTile,M.soffit)
  b.cub(gable,0,4.418,.944,w-.016,.201,.177,alloy,M.panel)
  b.cub(gable,0,4.29,.936,w-.339,.039,.088,0xbac5c7,M.lightBox)
  shopLight(site,gable,w-.86,1.917,2.54,high?[.126,.136,.102]:[.241,.237,.212],.078)
}

