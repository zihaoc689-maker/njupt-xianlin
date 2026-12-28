import {M} from './mesh.js'
import {point,curtain,stoneSteps} from './route-facade.js'
import {rail} from './stand-track.js'

const wall=0xdeddd3,white=0xe9e8e0,limestone=0xd4d0c8
const steel=0x787f85,metal=0xb8bfbe,dark=0x4c5359,wood=0x865538
const edge=-24.894,inner=-16.751,half=47.632,from=-28.584,outer=16.225
const east=(f,u,v)=>f.sub(u,v,Math.PI/2)

function shoulder(ctx,f,u,v,l,h,r){
  const {b,site}=ctx
  b.post(...f(u,v),l,h,r,wall,22,r,M.smallTile)
  b.post(...f(u,v),l,l+.277,r+.031,0xb3ada3,21,r+.037,M.granite)
  b.post(...f(u,v),h-.152,h,r+.092,white,19,r+.116,M.clad)
  site.pole(...f(u,v),r+.023,'column',h,l-.11)
}

function galleryDoor(b,f,y,bronze=false){
  const c=bronze?0x85654a:0x7d847a
  b.cub(f,0,y+1.291,.062,1.153,2.579,.174,0xf1eede,M.panel)
  b.cub(f,0,y+1.081,.142,1.032,2.155,.066,c,M.panel)
  for(let k=0;k<3;k++)for(let side of [-1,1]){
    const h=k?.431:.797,v=k===0?.542:.825+k*.538
    b.cub(f,side*.239,y+v,.176,.409,h,.028,0x968675,M.metal)
    b.cub(f,side*.239,y+v,.188,.352,h-.072,.022,c,M.metal)
  }
  b.cub(f,0,y+2.352,.132,1.019,.332,.073,dark,M.glass)
  b.face(f,0,y+2.35,.182,1,.326,0xbab8b3,M.wire,12,4)
  b.cub(f,.398,y+1.021,.209,.061,.285,.041,metal,M.metal)
  b.cub(f,.326,y+1.077,.257,.229,.043,.074,0xdbd3b9,M.metal)
}

function portals(ctx,bank){
  const {b,site}=ctx,{f,rear,landing,level,centre,passage,pitch,high,deck}=bank
  const lip=centre(landing)-pitch/2,rise=level(landing)-deck
  const gap=2.114,depth=2.357
  for(let sign of [-1,1]){
    const u=sign*passage,cap=f.sub(u,lip+.029)
    // Six visible risers and the lip of the gallery meet the cross-aisle.
    const steps=f.sub(u,lip-depth/2-.005,Math.PI)
    stoneSteps(ctx,steps,4.219,depth+.041,rise,7,deck,0xb6b6b2)
    const h=level(landing)+2.46
    const z=(lip+inner)/2,d=lip-inner
    b.cub(f,u,(deck-.124)/2,z,4.369,deck+.124,d,wall,M.smallTile)
    site.platform(...f(u,z),4.375,d+.017,f.a,deck)
    b.cub(f,u,(h+high+.746)/2,z,4.526,high+.746-h,d+.047,wall,M.smallTile)
    site.block(...f(u,z),4.516,d+.106,f.a,'canopy',high+.75,h)
    for(let s of [-1,1]){
      const x=u+s*gap
      b.cub(f,x,(h+deck)/2,z,.196,h-deck+.018,d+.046,wall,M.smallTile)
      b.cub(f,x,(level(landing)+high)/2,lip-.106,.238,high-level(landing)+.034,.244,0xdddcd5,M.smallTile)
      site.block(...f(x,z),.221,d+.027,f.a,'wall',high)
      rail(ctx,east(f,x,z+1.74),d-3.527,high+.032,.922)
      b.cub(cap,x-u,level(landing)+1.241,0,.126,2.512,.14,steel,M.metal)
    }
    for(let k=0;k<8;k++){
      const v=lip-.389-k*1.987
      b.cub(f,u,h-.143,v,4.208,.297,.243,white,M.panel)
      if(k%3===1){
        b.post(...f(u,v+.764),h-.146,h-.01,.232,steel,12,.232,M.metal)
        b.post(...f(u,v+.764),h-.198,h-.14,.178,0xfff2de,12,.227,M.light)
      }
    }
    for(let k=0;k<3;k++)b.cub(cap,0,h-.063+k*.169,.076,4.08,.077,.093,steel,M.metal)
    rail(ctx,cap.sub(0,-.119),4.309,high+.694,.853)
    const enter=f.sub(u,inner-.063,Math.PI)
    b.cub(enter,1.962,deck+1.164,-.382,.123,1.426,.449,0x773d33,M.panel)
    b.cub(enter,1.902,deck+.834,-.377,.051,.619,.383,steel,M.metal)
    b.post(...enter(1.867,-.433),deck+1.173,deck+1.472,.124,0xc9c2a4,8,.109,M.canvas)
    const plate=enter.sub(1.992,-.331,-Math.PI/2)
    b.cub(plate,0,deck+1.811,.15,.907,.611,.079,0x447f62,M.panel)
    b.label(plate,0,deck+1.916,.197,.839,.293,'主席台',0xeae9dc,{size:31})
    b.label(plate,0,deck+1.678,.197,.582,.151,'（入口）',0xeae9dc,{size:23})
    galleryDoor(b,enter.sub(2.994,-.027),deck,true)
    for(let x of [-3.609,4.45])curtain(b,enter,x,deck+1.726,.049,1.183,.492,3,[],0x6c756d,steel,.051)
    for(let x of [-1,1])b.cub(enter,2.218*x,deck+.111,.04,.187,.223,.158,0xb0a999,M.granite)
  }
  // Close only the solid bays. The through-openings on the sides of
  // the press box remain accessible from the wraparound terrace.
  for(let [lo,hi] of [[-half,-passage-gap],[gap-passage,passage-gap],[passage+gap,half]]){
    const g=f.sub((lo+hi)/2,inner,Math.PI),w=hi-lo
    b.cub(g,0,high/2-.065,(inner-rear)/2,w,high+.137,rear-inner,wall,M.smallTile)
    // These three infills reach the ground. Only the two tunnels have a
    // walkable upper surface and the lower concourse ends at "inner".
    site.block(...g(0,(inner-rear)/2),w,rear-inner-.025,g.a,'wall',high)
    for(let k=-2;k<=2;k++){
      const x=5.636*k
      if(Math.abs(x)+3.96>w/2)continue
      if(k%2){
        galleryDoor(b,g.sub(x,.006),deck)
        b.cub(g,x+.884,deck+2.203,.036,.268,.237,.068,0x48516c,M.metal)
      }else curtain(b,g,x,deck+1.638,.056,2.624,.612,4,[],0x708181,steel,.049)
      b.cub(g,x,deck+.135,.036,5.651,.269,.105,0x9ca09c,M.panel)
    }
    for(let side of [-1,1]){
      const u=side*(w/2-.299)
      b.post(...g(u,.109),deck+.022,deck+3.769,.074,steel,11,.074,M.metal)
      b.rod(point(g,u,deck+3.757,.108),point(g,u-side*.176,deck+3.86,.389),.075,steel,8,.078,M.metal)
    }
  }
}

function concourse(ctx,bank){
  const {site,b}=ctx,{f,deck}=bank,w=half*2,d=inner-edge,mid=(inner+edge)/2
  const pass=site.standPass={
    frame:f,lane:-21.364,
    guide:{frame:east(f,0,0),lane:21.164,release:[-half-2.024,half+2.024],limits:[16.852,28.425],middle:0},
    inside(x,z){
      const [u,v]=f.local(x,z)
      return Math.abs(u)<half+.219&&v<inner+.049&&v>(Math.abs(u)<=outer+.25?from-.05:edge-.926)
    },
    soffit(x,z){
      const [u,v]=f.local(x,z)
      if(Math.abs(u)>half+.156||v>inner+.044)return 0
      const stair=Math.abs(u)<=outer+.23&&v>=from-.046
      if(v<edge-.062&&!stair)return 0
      return stair&&v<edge?deck-.657+(v-edge)*.465:deck-.669
    }
  }
  b.cub(f,0,deck-.313,mid,w,.597,d,wall,M.smallTile)
  b.floor(...point(f,0,deck,mid),w,d,0xb9b5af,f.a,M.cutStone)
  site.platform(...f(0,mid),w+.009,d+.034,f.a,deck).overpass=pass
  site.block(...f(0,mid),w,d,f.a,'canopy',deck-.022,deck-.629).belowFlight=true
  b.cub(f,0,deck-.099,edge,w,.246,.153,0xd1d0c8,M.smallTile)
  const building=f.sub(0,inner+.047,Math.PI)
  b.cub(building,0,deck/2-.066,-.227,w,deck+.123,.489,wall,M.smallTile)
  site.block(...building(0,-.306),w,.667,f.a,'wall',deck-.041).belowFlight=true
  for(let j=-7;j<=7;j++){
    const u=j*6.579
    shoulder(ctx,f,u,edge+5.481,-.119,deck-.519,.317)
    b.cub(f,u,deck-.722,mid,.326,.358,d+.036,white,M.panel)
    b.post(...f(u,inner-.189),.417,deck-.52,.058,steel,10,.058,M.metal)
    if(j===7)continue
    if(j%3===1||j===-5){
      curtain(b,building,u+3.29,.008,.079,3.49,3.049,4,[2.179],0x394650,dark,.085)
      b.cub(building,u+3.29,3.306,.068,3.643,.469,.196,steel,M.metal)
    }else{
      curtain(b,building,u+3.29,1.156,.103,4.378,1.878,5,[1.33],0x657681,dark,.068)
      b.face(building,u+3.29,2.082,.229,4.41,1.929,0x555f5f,M.wire,31,13)
    }
    b.cub(building,u+3.29,3.852,1.289,2.238,.111,.186,0xffedcb,M.light)
    b.cub(building,u+3.29,.154,.094,6.624,.319,.185,0x989993,M.panel)
  }
  for(let s of [-1,1]){
    const length=half-outer,q=f.sub(s*(outer+length/2),edge+.085)
    b.cub(q,0,deck+.151,0,length,.328,.227,0xc2bbb0,M.smallTile)
    rail(ctx,q,length,deck,1.158,4,0,.268)
    if(s>0)rail(ctx,east(f,s*(half-.026),mid),d,deck,1.114)
    else rail(ctx,east(f,-half+.026,edge+2.458),4.916,deck,1.114)
  }
}

function grandFlight(ctx,bank){
  const {site,b}=ctx,{f,deck}=bank,w=outer*2,pass=site.standPass
  const y0=-.057,rest=y0+(deck-y0)*11/28
  const a=edge-6.281,bottom=a-1.486-3.991
  const rails=[-outer+.072,-8.112,0,8.112,outer-.072]
  const underside=(z,h)=>h-.664
  function flight(low,high,start,end,n){
    const d=end-start,h=high-low,m=(start+end)/2,g=f.sub(0,m,Math.PI)
    const t=d/n
    const surface=site.platform(...g(),w,d+.011,g.a,high,low,n)
    if(end===edge)surface.overpass=pass
    for(let i=0;i<n;i++){
      const v=start+(i+.5)*t,y=low+(i+1)*h/n
      b.cub(f,0,y-.278,v,w,.557,t+.004,0xb7b5ae,M.oldSteps)
      b.cub(f,0,y-.026,v-t/2-.005,w,.052,.056,0xd5d3cd,M.frostStone)
      for(let j=-15;j<16;j++)b.cub(f,j*w/32,y-.069,v,.012,.159,t+.029,0x666760,M.panel)
      b.near(68,()=>{
        for(let k=0;k<3;k++)b.cub(f,0,y+.002,v-t*.32+k*.013,w-.018,.003,.005,0x737573,M.metal)
      })
    }
    for(let u of rails){
      // Horizontal rails also run under the stair where it spans the
      // maintenance lane, so the lower slab never shows open risers.
      const lowY=underside(start,low),highY=underside(end,high)
      for(const sign of [-1,1]){
        const x=u+sign*.146
        b.quad(point(f,x,lowY-.286,start),point(f,x,highY-.286,end),point(f,x,highY+.171,end),point(f,x,lowY+.171,start),0xc1bcaf,M.panel)
      }
      b.quad(point(f,u-.146,lowY-.286,start),point(f,u-.146,highY-.286,end),point(f,u+.146,highY-.286,end),point(f,u+.146,lowY-.286,start),0xa6a49f,M.panel)
      rail(ctx,east(f,u,m),d,high,1.066,4,-h,.111)
    }
    b.quad(point(f,-outer,low-.619,start),point(f,-outer,high-.619,end),point(f,outer,high-.619,end),point(f,outer,low-.619,start),0xbdbdb5,M.panel)
    for(let s of [-1,1]){
      const P=(v,y)=>point(f,s*outer,y,v)
      b.quad(P(start,low-.629),P(end,high-.629),P(end,high-.117),P(start,low-.117),wall,M.smallTile,[0,0,d,0,d,.51,0,.51])
    }
  }
  flight(y0,rest,bottom,a-1.486,11)
  flight(rest,deck,a,edge,17)
  const landing=f.sub(0,a-.743)
  b.cub(landing,0,rest-.281,0,w,.549,1.5,wall,M.panel)
  b.floor(...point(landing,0,rest,0),w,1.493,0xb0afa9,f.a,M.oldSteps)
  site.platform(...landing(),w,1.508,f.a,rest)
  for(let u of rails)rail(ctx,east(f,u,a-.743),1.5,rest,1.066,4,0,.11)
  b.cub(f,0,.885,(from+a)/2-.765,w-.041,1.97,1.786,wall,M.smallTile)
  site.block(...f(0,from-.184),w,.44,f.a,'wall',2.853).belowFlight=true
  for(let k=0;k<7;k++){
    const v=from+(edge-from)*(k+.5)/7
    const h=pass.soffit(...f(0,v))
    site.block(...f(0,v),w,(edge-from)/7,f.a,'canopy',h+.422,h-.148).belowFlight=true
  }
  bank.grand={foot:bottom,rest:a-.743,top:edge}
  pass.route=[[-58,-21.364],[-42,-21.364],[2,-21.364],[29,-21.364],[30,-35.698]].map(p=>f(...p))
}

function roof(ctx,bank){
  const {b,site}=ctx,{f,rear,high,deck}=bank
  const L=46.826,n=52,back=-20.304,front=5.629
  const rod=(a,c,d=.054,col=metal)=>b.rod(a,c,d,col,7,d,M.metal,false)
  const top=x=>18.084-3.223*(x/L)**2
  const rib=(x,v,dy=0)=>point(f,x,top(x)+.058*v+dy,v)
  site.block(...f(0,(back+front)/2),L*2,front-back,f.a,'canopy',18.73,12.326)
  const y=deck+4.57
  for(let j=-6;j<=6;j++){
    const x=7.314*j
    shoulder(ctx,f,x,rear-.811,high-.039,top(x)-1.412,.399)
    shoulder(ctx,f,x,-18.752,deck,y+.477,.352)
    b.cub(f,x,y, -14.609,.349,.519,10.421,white,M.panel)
    rod(rib(x,rear-.88,-2.891),rib(x,front-.479,-.81),.123,steel)
    rod(rib(x,rear-.88,-2.503),rib(x,back+.771,-.921),.104,steel)
    rod(rib(x,back+.312,-.914),rib(x,front-.154,-.894),.085,metal)
    for(let i=0;i<=15;i++){
      const v=back+.523+i*1.576
      rod(rib(x,v,-.874),rib(x,v+.603,-.071),.052,metal)
    }
  }
  const media=f.sub(0,-20.03,Math.PI)
  b.cub(media,0,y+.301,-4.756,88.259,.756,9.842,white,M.smallTile)
  b.cub(media,0,y+2.129,-3.318,67.338,3.069,6.934,wall,M.smallTile)
  curtain(b,media,0,y+1.048,.226,65.871,2.053,53,[1.449],0x859399,0x818987,.084)
  for(let h of [y+.204,y+3.759])b.cub(media,0,h,.273,69.309,.311,.936,white,M.smallTile)
  for(let s of [-1,1]){
    b.cub(media,s*34.187,y+2.584,.016,.749,2.574,.67,white,M.smallTile)
    for(let i=0;i<4;i++)b.cub(media,0,y+3.979+i*.12,-1.392,68.399,.089,.557,metal,M.metal)
  }
  site.block(...media(0,-4.741),89,9.93,media.a,'canopy',y+3.894,y-.231)
  for(let j=0;j<n;j++){
    const x=L*(2*j/n-1),u=x+2*L/n
    b.quad(rib(x,front),rib(u,front),rib(u,back),rib(x,back),0xd3d7d6,M.standingSeam,[j*6,0,j*6+6,0,j*6+6,1,j*6,1])
    b.quad(rib(x,back,-.047),rib(u,back,-.047),rib(u,front,-.047),rib(x,front,-.047),
      0x686e75,M.standingSeam,[j*6,0,j*6+6,0,j*6+6,1,j*6,1])
    for(let v of [front,back]){
      b.quad(rib(x,v,-.826),rib(u,v,-.826),rib(u,v,.064),rib(x,v,.064),v===front?0xa7acb2:white,M.panel)
      rod(rib(x,v,-.853),rib(u,v,-.853),.08,steel)
      rod(rib(x,v,.068),rib(u,v,.068),.069,white)
      rod(rib(x,v,.018),rib(x,v,-.794),.031,steel)
    }
    for(let v of [front-.606,front-5.629,rear+.719,-13.476,back+.631]){
      rod(rib(x,v,-.069),rib(u,v,-.069),.063,metal)
      rod(rib(x,v,-.935),rib(u,v,-.935),.073,metal)
      rod(rib(x,v,-.912),rib(x+.879,v,-.15))
      rod(rib(x+.879,v,-.15),rib(u,v,-.912))
    }
    if(j%2===0)rod(rib(x,back,-.083),rib(x,front,-.083),.077,steel)
    if(j%4===1){
      // Small fixtures along the canopy edge keep the sight line from
      // the running track to the training hall free of lighting towers.
      const z=front-2.412,y=top(x)-.822
      b.cub(f,x,y,z,1.23,.129,.351,0xfff2cf,M.light)
      b.cub(f,x,y+.086,z,1.326,.133,.493,steel,M.metal)
      if(j%12===1){
        const [u,v]=f(x,z)
        site.lights.push({x:u,z:v,y:y-.073,r:21.533})
      }
    }
  }
  // The permanent name, the red sports-meet banner and the blue
  // tournament board at track level occupy three different planes.
  const backSign=f.sub(0,rear-.486)
  const banner='南京邮电大学第五十七届田径运动会'
  // The field banner is pulled taut at regular eyelets. Both the cloth
  // and the lettering follow the same folds to keep them registered.
  const uv=b.atlas.text(banner,{size:46,space:.216})
  const fabric=(u,t,h)=>{
    const x=55.216*(u-.5),d=Math.sin(Math.PI*t)
    const w=.037*d*Math.cos(x*1.927+2.55*t)+.018*Math.sin(x*3.714-5.828*t)
    return point(backSign,x,high+.361+3.192*t-.063*(1-Math.cos(Math.PI*24*u))*(1-t),-.05+w+h)
  }
  const cloth=(n,m,ink)=>{
    for(let j=0;j<m;j++)for(let i=0;i<n;i++){
      const v=j/m,y=(j+1)/m,s=i/n,t=(i+1)/n
      const p=(a,z)=>ink?fabric(.5+.8655*(a-.5),.5+.7218*(z-.5),.032):fabric(a,z,0)
      const rect=ink?[uv[0]+s*(uv[2]-uv[0]),uv[1]+v*(uv[5]-uv[1]),
        uv[0]+t*(uv[2]-uv[0]),uv[1]+v*(uv[5]-uv[1]),
        uv[0]+t*(uv[2]-uv[0]),uv[1]+y*(uv[5]-uv[1]),
        uv[0]+s*(uv[2]-uv[0]),uv[1]+y*(uv[5]-uv[1])]:[s*55,v*3,t*55,v*3,t*55,y*3,s*55,y*3]
      b.quad(p(s,v),p(t,v),p(t,y),p(s,y),ink?0xf6f3e9:0xb12639,ink?M.sign:M.canvas,rect)
    }
  }
  cloth(142,5,false)
  cloth(132,5,true)
  for(let j=0;j<=12;j++){
    const a=fabric(j/12,0,.011),q=fabric(j/12,1,.014)
    rod(a,[a[0],a[1]-.239,a[2]-.057],.02,white)
    rod(q,[q[0],q[1]+.154,q[2]-.035],.017,white)
  }
  for(let sign of [-1,1])b.cub(backSign,0,high+1.939+1.614*sign,-.041,55.414,.069,.077,metal,M.metal)
  site.block(...backSign(0,-.07),55.313,.138,backSign.a,'wall',high+3.521,high+.208)
  for(let k=-3;k<=3;k++)rod(rib(k*4.286,front-.621,-.881),point(f,k*4.286,13.557,front-.621),.044,dark)
  b.cub(f,0,14.786,front-.585,27.685,2.074,.153,0x92212c,M.canvas)
  b.label(f,0,14.778,front-.486,15.862,1.501,'南京邮电大学',white,{size:78,space:.36})
}

export function mainStand(ctx,bank){
  const f=bank.f
  ctx.site.plaza(...f(0,-40.659),119.087,48.518,f.a,'slab')
  ctx.site.plaza(...f(-59.802,-21.785),23.38,10.147,f.a,'slab')
  ctx.site.plaza(...f(-55.296,-8.858),22.724,22.944,f.a,'stone')
  ctx.site.plaza(...f(50.122,-12.385),6.669,15.897,f.a,'stone')
  bank.deck=bank.level(bank.landing)-1.157
  portals(ctx,bank)
  concourse(ctx,bank)
  grandFlight(ctx,bank)
  sideAccess(ctx,bank)
  roof(ctx,bank)
}

// Side entrance seen on the turn past the south bend. The last two
// steps lead to a landing that turns north along the tiled flank wall.
function sideAccess(ctx,bank){
  const {b,site}=ctx,{f,deck}=bank
  const end=-51.029,lo=-61.429,len=end-lo,cx=(end+lo)/2,z=-13.243,w=4.882
  const g=f.sub(cx,z,-Math.PI/2)
  const deckZ=-15.357,top=f.sub((end-half)/2,deckZ),dw=-half-end,d=9.31
  const n=28,h=deck+.057
  site.platform(...g(),w,len+.018,g.a,deck,-.057,n)
  for(let i=0;i<n;i++){
    const pos=lo+len*(i+.5)/n,hh=h*(i+1)/n-.057
    b.cub(f,pos,(hh-.149)/2,z,len/n+.004,hh+.149,w,0xbebaad,M.oldSteps)
    b.cub(f,pos-len/(2*n),hh-.036,z,.062,.069,w,0xd4cfcb,M.granite)
    b.cub(f,pos,hh-.067,z+.458,.331,.159,.013,0x585b5c,M.metal)
  }
  for(let s of [-1,1]){
    const v=z+s*(w/2+.075)
    const p=(x,y,dx)=>point(f,x,y,v+dx)
    for(let a of [-.083,.083])b.quad(p(lo,-.117,a),p(end,-.119,a),p(end,deck+.12,a),p(lo,.069,a),wall,M.smallTile,[0,0,len,0,len,h+.19,0,.19])
    b.quad(p(lo,.068,-.082),p(end,deck+.12,-.082),p(end,deck+.12,.082),p(lo,.068,.082),white,M.panel)
    site.block(...f(cx,v),len,.172,f.a,'wall',deck+1.157)
    rail(ctx,f.sub(cx,v),len,-.057,1.168,5,h,.129)
  }
  b.cub(top,0,deck/2-.079,0,dw+.04,deck+.151,d,wall,M.smallTile)
  b.floor(...point(top,0,deck,0),dw+.016,d,0xb6b3ad,f.a,M.oldSteps)
  site.platform(...top(),dw+.027,d+.029,f.a,deck)
  site.block(...top(),dw-.012,d-.014,f.a,'wall',deck-.072).belowFlight=true
  rail(ctx,top.sub(0,d/2-.088),dw,deck,1.139)
  rail(ctx,top.sub(0,-d/2+.067),dw,deck,1.139)
  rail(ctx,east(f,end+.068,-17.878),4.27,deck,1.139)
  bank.side=[f(lo-2.264,z),f(cx,z),f(-49.677,z),f(-49.677,-18.31),f(-45.685,-18.31),f(-44.124,-21.351)]
}

