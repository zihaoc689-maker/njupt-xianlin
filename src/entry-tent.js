import {frame,lerp,TAU} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {scanner,retracting} from './entrance.js'

const steel=0x81888b, bright=0xc6ccca, ink=0x293448, indigo=0x2c4689, binding=0x213965
const span=3.478,leg=3.314,rim=2.378,peak=3.571

// Four sewn panels, each with tension from the mast to two corners.
// The alternating folds flatten at the hems. The scalloped valance is
// a separate double-sided piece so it can be viewed from under the tent.
function cover(b,f){
  const x0=0x3c59a3
  for(let edge=0;edge<4;edge++){
    const q=f.sub(0,0,edge*Math.PI/2)
    const P=(s,t,e=0)=>{
      const split=Math.cos(TAU*s*5)+.42*Math.sin(TAU*s*17+t*2)
      const a=Math.sin(s*Math.PI),l=t*(1-t)
      const h=lerp(peak,rim,t)-l*(.628+.319*a)+l*.121*split-.081*a*t*t
      return point(q,(2*s-1)*span*t,h+e,span*t)
    }
    const panels=40
    for(let j=0;j<panels;j++){
      const a=j/panels,c=(j+1)/panels
      const k=j%5===0||j%5===4?indigo:x0
      b.tri(P(a,.125),P(c,.125),P(.5,0),indigo,M.canvas)
      for(let i=1;i<8;i++){
        let t=i/8,u=(i+1)/8
        b.quad(P(a,u),P(c,u),P(c,t),P(a,t),k,M.canvas)
      }
      // Five shallow scallops on each half of the awning.
      const bottom=(s,h=0)=>{
        const [x,y,z]=P(s,1)
        return [x,y-.173-.068*Math.sin(s*10*Math.PI)**2+h,z]
      }
      b.quad(bottom(a),bottom(c),P(c,1),P(a,1),indigo,M.canvas)
      const b1=P(a,1),b2=P(c,1)
      b.rod(bottom(a),bottom(c),.009,binding,4,.009,M.canvas,false)
      b.rod(b1,b2,.012,0x4965a4,5,.012,M.canvas,false)
    }
    for(let j=0;j<8;j++){
      const a=j/8,c=(j+1)/8
      b.rod(P(1,a,.008),P(1,c,.008),.019,binding,6,.019,M.canvas,false)
      b.rod(P(.5,a,.011),P(.5,c,.011),.011,0x505ea1,4,.011,M.canvas,false)
      b.rod(P(1,a,-.056),P(1,c,-.056),.027,steel,6,.027,M.metal,false)
    }
    if(edge%2===0)for(let i=-1;i<=1;i+=2){
      const p=q(i*leg,leg)
      b.post(...p,-.02,2.311,.043,ink,8,.038,M.metal)
      b.post(...p,1.426,2.332,.041,steel,8,.041,M.metal)
      for(const y of [.095,1.435,2.105])b.post(...p,y,y+.081,.054,ink,8,.054,M.metal)
      b.cub(q,i*leg,.015,leg,.206,.049,.166,ink,M.metal)
    }
    b.cub(q,0,2.22,leg,2*leg,.047,.051,steel,M.metal)
    for(let j=0;j<6;j++){
      const a=leg*(j/3-1),d=a+leg/3
      for(let s of [-1,1]){
        const pole=(x,y)=>point(q,x,y,leg+s*.018)
        b.rod(pole(a,2.117),pole(d,2.271),.014,bright,5,.014,M.metal)
        b.rod(pole(d,2.117),pole(a,2.271),.014,steel,5,.014,M.metal)
      }
      b.cub(q,a+.55,2.199,leg,.032,.039,.119,ink,M.metal)
    }
    b.cub(q,0,2.173,leg-.363,1.167,.053,.102,0x555658,M.metal)
    b.cub(q,0,2.137,leg-.363,1.062,.026,.079,0xffe5bd,M.light)
    for(let s of [-1,1])b.cub(q,s*.499,2.212,leg-.163,.018,.036,.373,steel,M.metal)
  }
  b.post(0,0,2.448,peak,.071,steel,9,.057,M.metal)
  for(let j=0;j<4;j++){
    const a=f.sub(0,0,j*Math.PI/2)
    const vectors=[point(a,leg,2.132,leg),point(a,2.344,2.429,2.344),point(a,0,2.46,0)]
    for(let i=1;i<3;i++)b.rod(vectors[i-1],vectors[i],.022,steel,6,.022,M.metal,false)
  }
  b.post(0,0,peak-.03,peak+.082,.116,binding,12,.055,M.canvas)
  b.ball(0,peak+.073,0,.064,.047,.064,indigo,10,6,M.paint)
}

function channel(b,f){
  b.cub(f,0,.413,0,.31,.826,1.863,0x949b9b,M.metal)
  b.cub(f,0,.094,0,.348,.174,1.925,0x323c42,M.metal)
  b.cub(f,0,.892,0,.338,.137,1.881,0xc9ccca,M.metal)
  for(let s of [-1,1]){
    const g=f.sub(0,0,s>0?0:Math.PI)
    for(let v of [-.681,.017,.684]){
      b.cub(g,.164,.502,v,.021,.599,.584,0x697474,M.metal)
      b.cub(g,.177,.502,v,.007,.567,.566,0xb9bcb7,M.metal)
      b.cub(g,.182,.716,v-.183,.008,.036,.024,ink,M.metal)
    }
    b.cub(g,0,.549,.962,.286,.486,.058,ink,M.panel)
    b.cub(g,0,.723,.998,.221,.063,.015,0x60deb7,M.light)
    b.cub(g,0,.965,.741,.244,.039,.289,0x343f47,M.matte)
    b.cub(g,0,.983,.741,.127,.028,.146,0x376172,M.ice)
    b.post(...g(0,.448),.941,1.271,.041,bright,9,.038,M.metal)
    b.cub(g,0,1.309,.448,.235,.416,.092,ink,M.metal)
    b.face(g,0,1.317,.498,.194,.358,0x13212f,M.panel)
    b.cub(g,0,1.333,.504,.146,.123,.011,0x507ea3,M.screen)
    b.cub(g,0,1.207,.505,.115,.026,.015,0x68ffdc,M.light)
    b.rod(point(g,0,1.45,.493),point(g,0,1.45,.521),.028,0x263546,10,.028,M.ice)
    b.cub(g,.168,.993,0,.071,.073,1.018,steel,M.metal)
  }
}

// Scissor gate parked at the pool side, a wider bicycle channel first,
// then two pedestrian channels. Nothing transparent runs across a lane.
export function tent(ctx,s){
  const {b,site}=ctx,{z,fixtures,tents}=site.southGate
  const f=frame(s*11.889,z)
  place(ctx,'south:canvas',f,-.054,cover,202)
  for(let a of [-1,1])for(let d of [-1,1])fixtures.push(site.pole(...f(a*leg,d*leg),.061,'column',2.322))
  site.block(...f(),span*2,span*2,0,'canopy',peak,2.004)
  tents.push(f)
  site.lights.push({x:f.x,z,y:2.178,r:6.74})
  const rail=frame(s*9.061,z)
  for(let j=-3;j<=3;j++)place(ctx,'south:folded',rail.sub(j*.249,0),-.029,retracting,96,.57,1.067,1.174)
  for(let i of [-1,1]){
    for(let h of [.153,1.348])b.cub(rail,0,h,i*.12,1.842,.047,.055,bright,M.metal)
    b.cub(rail,i*.855,.708,0,.087,1.31,.394,steel,M.metal)
  }
  fixtures.push(site.block(...rail(),1.82,.44,0,'rail',1.458))
  const unit=rail.sub(s*1.115,0)
  b.cub(unit,0,.699,0,.371,1.547,.616,0x919894,M.metal)
  b.cub(unit,0,1.491,0,.396,.084,.641,0x464f54,M.metal)
  b.cub(unit,0,1.596,0,.096,.154,.136,0xffb252,M.light)
  for(let d of [-1,1]){
    const cover=unit.sub(0,0,d>0?0:Math.PI)
    b.cub(cover,0,1.121,.318,.298,.397,.069,0x202e35,M.metal)
    b.label(cover,0,1.129,.358,.245,.258,'行',0x92ffb9,{size:28})
    for(let h of [.315,.458,.602])b.cub(cover,0,h,.315,.265,.06,.031,steel,M.metal)
    const q=frame(s*10.201,z+1.694*d,d<0?Math.PI:0)
    place(ctx,'reader',q,-.045,scanner,96)
    fixtures.push(site.block(...q(),.42,.582,0,'prop',1.583))
  }
  fixtures.push(site.block(...unit(),.394,.63,0,'prop',1.7))
  for(let x of [12.969,14.064,15.159]){
    const g=frame(x*s,z)
    place(ctx,'south:channel',g,-.056,channel,109)
    fixtures.push(site.block(...g(),.346,2.01,0,'prop',1.522))
  }
  if(s<0){
    const q=frame(-10.036,z-3.112,Math.PI)
    b.cub(q,0,.803,0,.966,1.325,.084,0xa5352f,M.panel)
    b.cub(q,0,.806,.049,.91,1.269,.02,0xbf4738,M.panel)
    for(const d of [-1,1]){
      b.cub(q,d*.432,.719,0,.026,1.56,.055,bright,M.metal)
      b.cub(q,d*.432,-.023,0,.111,.055,.688,steel,M.metal)
    }
    for(const [i,t] of ['校园通行','请有序排队','刷卡通行'].entries())
      b.label(q,0,1.231-i*.273,.066,.764,.232,t,0xfff4d6,{size:33})
    b.label(q,0,.32,.066,.717,.112,'南京邮电大学',0xffedcf,{size:21})
    fixtures.push(site.block(...q(),.963,.197,0,'prop',1.473))
  }
}
