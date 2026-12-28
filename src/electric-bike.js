import {TAU} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {sweep} from './spline.js'

const rubber=0x26252a,gunmetal=0x363e44,silver=0xc0c5c7,red=0xc33621

function tyre(b,z,c,trim){
  const point=(a,x,r)=>[x,.214+Math.sin(a)*r,z+Math.cos(a)*r]
  if(trim){
    for(let s of [-1,1]){
      for(let j=0;j<6;j++){
        const a=j*TAU/6
        b.rod(point(a,s*.037,.062),point(a+.325,s*.023,.16),.011,silver,5,.014,M.metal)
      }
      b.rod([s*.061,.213,z],[s*.061,.491,z+.086],.022,gunmetal,7,.033,M.metal)
      b.rod([s*.059,.215,z],[s*.079,.215,z],.032,silver,6,.026,M.metal)
    }
    return
  }
  const w=[[-.017,.142],[-.046,.163],[-.041,.197],[-.023,.214],[.023,.214],[.041,.197],[.046,.163],[.017,.142]]
  for(let i=0;i<20;i++){
    const a=i*TAU/20,t=a+TAU/20
    for(let j=0;j<w.length;j++){
      const u=w[j],v=w[(j+1)%w.length]
      b.quad(point(a,...u),point(t,...u),point(t,...v),point(a,...v),j===0||j>5?silver:rubber,j===0||j>5?M.metal:M.matte)
    }
    if(i<8||i===19){
      b.quad(point(a,-.054,.233),point(t,-.054,.233),point(t,.054,.233),point(a,.054,.233),c,M.paint)
      for(let s of [-1,1])b.quad(point(a,s*.046,.203),point(t,s*.046,.203),point(t,s*.054,.233),point(a,s*.054,.233),c,M.paint)
    }
  }
  b.rod([-.049,.214,z],[.049,.214,z],z<0?.059:.107,gunmetal,12,undefined,M.metal)
}

function stepThrough(b,id,trim){
  const c=[0xf1f0e9,0x343943,0xb7cfd5,0xa22f26,0x7294bf][id]
  const strut=(a,t,r=.012,col=gunmetal)=>b.rod(a,t,r,col,8,r,M.metal)
  for(let s of [-1,1])tyre(b,.531*s,c,trim)
  if(trim){
    for(let s of [-1,1]){
      const x=s*.181
      strut([s*.047,.925,-.362],[x,.982,-.345],.019)
      strut([x,.98,-.344],[s*.315,.975,-.303],.023,rubber)
      strut([x,.966,-.397],[s*.307,.971,-.361],.008,silver)
      strut([x,.957,-.353],[s*.222,1.145,-.408],.009)
      b.ball(s*.222,1.15,-.408,.065,.042,.016,gunmetal,9,6,M.metal)
      b.ball(s*.222,1.15,-.398,.06,.037,.012,0xb3d0da,9,6,M.glass)
      b.rod([s*.109,.835,-.444],[s*.14,.843,-.466],.023,0xfeb338,7)
      for(let j=0;j<5;j++)strut([s*.14,.57+j*.032,-.739],[s*.14,.57+j*.032,-.498],.004)
      strut([s*.148,.628,.274],[s*.183,.661,.641],.012,silver)
      strut([s*.046,.311,.322],[s*.119,.007,.222],.016)
    }
    b.box(0,.588,.736,.216,.05,.041,red,0,M.paint)
    b.box(0,.465,.734,.19,.116,.026,0x458872,0,M.panel)
    for(let k=-2;k<=2;k++)b.box(.031*k,.461,.751,.012,.028,.007,0xf8f8df)
    b.box(0,.548,-.618,.285,.023,.248,gunmetal,0,M.metal)
    for(let j=0;j<10;j++)strut([(j-4.5)*.027,.547,-.741],[(j-4.5)*.032,.733,-.767],.005)
    for(let z of [-.497,-.767])strut([-.154,.734,z],[.154,.734,z],.008)
    return
  }
  const body=(x,y,z,w,h,d,col)=>b.ball(x,y,z,w,h,d,col,12,7,M.paint,
    (a,t,u)=>[a,t,Math.sign(u)*Math.abs(u)**.834])
  b.box(0,.202,-.102,.349,.112,.67,c,0,M.paint)
  b.box(0,.265,-.102,.307,.021,.641,gunmetal,0,M.matte)
  body(0,.402,.272,.202,.254,.272,c)
  body(0,.532,.42,.176,.104,.33,c)
  body(0,.645,.319,.17,.078,.301,rubber)
  if(id!==2&&id!==4){
    body(0,.686,.506,.152,.078,.179,rubber)
    b.box(0,.731,.694,.2,.175,.05,gunmetal,0,M.matte)
    body(0,.832,.678,.144,.084,.057,rubber)
  }
  b.box(0,.422,-.41,.231,.409,.119,c,0,M.paint)
  body(0,.639,-.438,.172,.194,.106,c)
  strut([0,.478,-.466],[0,.899,-.363],.054)
  sweep(b,[[0,.219,-.248],[0,.377,-.317],[0,.623,-.404],[0,.815,-.361]],[.076,.088,.099,.071],c,M.paint,9)
  body(0,.903,-.379,.117,.092,.084,c)
  b.rod([0,.911,-.436],[0,.911,-.478],.071,gunmetal,14,.071,M.metal)
  b.rod([0,.911,-.476],[0,.911,-.493],.061,0xfff6db,14,.057,M.ice)
}

function cover(b,style){
  const [fabric,seam,lining]=[[0xe4ddd5,0x93877e,0xbbb1ac],
    [0x363442,0x9a7a64,0x504851],[0xb58d91,0x705766,0x976d75],
    [0xe0cc8c,0xad9278,0xc6b292]][style-1]
  // Fold the two side flaps back over the rider's knees. The leading
  // edge stays above the mudguard and the two mirrors clear the mitts.
  const at=(u,t)=>{
    const bend=Math.max(0,Math.abs(u)-.469)*1.883
    const a=u*2.37,w=.349-.082*t+.022*Math.sin(7.11*t+u)
    const fold=Math.sin(24*u+t*1.35)+.47*Math.cos(13*t+u*9.03)
    const x=Math.sin(a)*(w+.02*fold+.062*bend)
    const y=1.022+.034*Math.sin(3.91*u)-t*(.557+.16*Math.abs(u)+.052*Math.sin(u*9.93))+.024*fold
    const z=-.374-.093*Math.cos(a)+.176*t+.497*bend*(.663+.35*t)+.013*fold
    return [x,y,z]
  }
  const uv=(u,t)=>[u*.918+.987,t*.761]
  for(let j=0;j<10;j++)for(let i=0;i<24;i++){
    const l=i/12-1,r=(i+1)/12-1,t=j/10,v=(j+1)/10
    const a=at(l,t),c=at(r,t),d=at(r,v),e=at(l,v)
    b.quad(a,c,d,e,fabric,M.quilt,[...uv(l,t),...uv(r,t),...uv(r,v),...uv(l,v)])
    if(i===0||i===23)b.rod(i?c:a,i?d:e,.009,seam,6)
    if(!j||j===9)b.rod(j?e:a,j?d:c,.008,seam,6)
    if(!j){
      const fold=(u,p)=>[p[0]*.896,p[1]-.077,p[2]+.062-.115*u*u]
      b.quad(a,fold(l,a),fold(r,c),c,lining,M.canvas)
    }
  }
  for(const s of [-1,1]){
    const cuff=t=>[s*(.289+.121*Math.cos(t)),.96+.091*Math.sin(t),-.141]
    b.ball(s*.287,.982,-.293,.127,.107,.191,fabric,12,7,M.canvas)
    b.rod([s*.294,.96,-.17],[s*.285,.96,-.139],.084,lining,12,.092,M.canvas)
    for(let k=0;k<12;k++)b.rod(cuff(k*TAU/12),cuff((k+1)*TAU/12),.009,seam,6)
    b.rod([s*.281,.85,-.284],[s*.186,.962,-.364],.011,seam,6)
  }
}
function trunk(b,id){
  const shell=id===2?0xe6e6dc:0x212532,lid=id===2?0x393b40:0x48505e
  b.box(0,.738,.535,.391,.041,.32,gunmetal,0,M.metal)
  b.box(0,.873,.526,.479,.234,.399,shell,0,M.paint)
  b.box(0,.987,.533,.493,.057,.407,lid,0,M.paint)
  b.box(0,.908,.739,.366,.079,.033,0xa61a21,0,M.paint)
  b.box(0,.905,.761,.08,.083,.035,silver,0,M.metal)
  if(id===2)for(const s of [-1,1]){
    b.box(s*.24,.824,.526,.009,.048,.392,0x477ab9,0,M.panel)
    for(let k=0;k<5;k++)b.box(s*.242,.886,.401+.053*k,.011,.069,.031,
      [0xe7b24e,0x506eaa,0x73b2bf,0xd8683b,0x8d9748][k],0,M.paint)
  }
}

export function electricBike(ctx,g,y,id=0,scale=1,apron=0,cargo=0){
  if(cargo)place(ctx,'e-bike:luggage'+cargo,g,y,b=>trunk(b,cargo),47,scale,scale,scale)
  if(apron)place(ctx,'e-bike:quilt'+apron,g,y,b=>cover(b,apron),49,scale,scale,scale)
  for(let trim of [false,true])place(ctx,'e-bike:'+id+(trim?':trim':''),g,y,b=>stepThrough(b,id,trim),
    trim?32:101,scale,scale,scale,!trim)
  return ctx.site.block(...g(),.554*scale,1.531*scale,g.a,'prop',y+1.178*scale)
}
