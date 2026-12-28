import {M} from './mesh.js'
import {solid} from './architecture.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {thirdEast} from './blocks.js'
import {point,curtain,shades,landing,stoneSteps,pinboard} from './route-facade.js'
import {castLetter} from './lettering.js'
import {schoolScript,relief} from './identity.js'
import {plate,windbreak,fluted,smile,cooler,dishes,white,green,navy} from './third-signs.js'

const zinc=0xb5bec0,ivory=0xfffdf1,graphite=0x32393d,frameBlue=0x293e61,tile=0xe7e6df
function name(b,g,y,v,w,h){
  castLetter(b,g,0,y,v,w,h,.094,'柚子能量餐厅',ivory,0x16295c,{size:46,space:.156,bold:900},M.litSign)
}
function light(site,g,v,r){
  const [x,z]=g(0,v)
  site.lights.push({x,z,r})
}

// A tapered opening cut through a deep fascia, with separate white,
// brushed-metal and coloured returns along both inclined reveals.
function reveal(ctx,g,y0,y1,outer,foot,head,v,col,edge){
  const {b,site}=ctx
  for(let s of [-1,1]){
    const loc=(x,y,z)=>point(g,x*s,y,z)
    const panel=(a,d,c,e,z,tint)=>{
      const p=[loc(a,y0,z),loc(d,y0,z),loc(e,y1,z),loc(c,y1,z)]
      b.quad(...(s<0?p.reverse():p),tint,M.panel)
    }
    panel(foot,foot+.11,head,head+.11,v+.048,white)
    panel(foot+.11,foot+.173,head+.11,head+.173,v+.044,edge)
    panel(foot+.173,foot+.221,head+.173,head+.221,v+.039,zinc)
    panel(foot+.221,outer,head+.221,outer,v+.028,col)
    const p=[loc(foot,y0,v+.048),loc(foot,y0,.316),loc(head,y1,.316),loc(head,y1,v+.048)]
    b.quad(...(s>0?p.reverse():p),0xc2c4c1,M.panel)
    b.cub(g,s*outer,(y0+y1)*.5,(v+.316)*.5,.061,y1-y0,v-.316,edge,M.metal)
    // The player and the bike meet the foot of the taper.
    site.block(...g(s*(foot+outer)/2,(v+.316)/2),outer-foot,v-.316,g.a,'column',y1+.08)
  }
  for(const [dy,d,c] of [[.034,.124,white],[.113,.044,edge],[.157,.043,zinc]])
    b.cub(g,0,y1+dy,v+.013,head*2+.44,d,.104,c,M.metal)
  b.cub(g,0,y1+.115,.5*v,outer*2,.243,v,graphite,M.soffit)
  b.near(116,()=>{
    const n=Math.floor(head*10)
    for(let i=1;i<n;i++)
      b.cub(g,(i/n-.5)*head*2,y1-.021,v/2+.092,.066,.119,v-.187,0x7d898c,M.metal)
    for(let s of [-1,1])
      b.cub(g,s*head*.734,y1-.09,v/2,.079,.03,v-.693,0xfff6d6,M.lightBox)
  })
}

function glassBay(b,g,x,w,y,h,shop=false){
  const count=Math.round(w/1.16),c=shop?frameBlue:graphite
  b.cub(g,x,y+h/2,.128,w,h,.134,0xa5a194,M.panel)
  b.face(g,x,y+h/2,.202,w,h,shop?0xebdfbd:0xa79e8c,shop?M.frostLite:M.curtain,count,2)
  for(let k=0;k<=count;k++)
    b.cub(g,x+w*(k/count-.5),y+h/2,.243,.076,h,.102,c,M.metal)
  for(let t of [0,.207,.731,1])b.cub(g,x,y+t*h,.252,w,.071,.098,c,M.metal)
  if(!shop)for(let t of [-1,1]){
    b.face(g,x+w*t*.248,y+h*.426,.211,w*.485,h*.39,0xadb6b4,M.frostLite,3,1)
    b.cub(g,x+w*t*.248,y+h*.689,.278,w*.483,.074,.079,0xebe2c6,M.lightBox)
  }
}

function louvres(b,g,x,w,y=5.517){
  b.cub(g,x,6.967,.137,w,4.133,.257,0x182933,M.matte)
  curtain(b,g,x,5.038,.32,w-.081,3.882,5,[1.614,3.062],0x374b53,graphite,.056)
  for(let u of [-.47,0,.47])b.cub(g,x+u*w,6.881,1.866,.084,3.799,.142,0x455c60,M.metal)
  for(let j=0;j<4;j++){
    const h=y+j*.813
    b.cub(g,x,h,1.939,w,.212,.789,0x466b69,M.metal)
    b.cub(g,x,h,2.336,w,.195,.069,0x658981,M.panel)
    b.cub(g,x,h+.094,2.349,w,.022,.071,0x8aa6a1,M.metal)
  }
  b.cub(g,x,8.692,1.912,w,.622,.696,0xe6e8e6,M.mosaic)
}

function badgeRow(b,g){
  const text='南邮时光餐厅',roman=['NAN','YOU','SHI','GUANG','CAN','TING']
  for(let j=0;j<6;j++){
    const x=(j-2.5)*4.836,f=g.sub(x,2.528)
    b.cub(f,0,6.395,0,1.583,2.486,.203,0x4f7270,M.panel)
    for(let s of [-1,1]){
      b.cub(f,.744*s,6.395,.119,.026,2.382,.041,0xe2d5b4,M.metal)
      b.cub(f,0,6.395+s*1.164,.119,1.494,.029,.042,0xe2d5b4,M.metal)
    }
    b.label(f,0,7.129,.126,1.084,.345,roman[j],0xe8debf,{size:24,space:.064,font:'Georgia,serif'})
    castLetter(b,f,0,6.127,.186,1.271,1.625,.069,text[j],0xffe8bc,0x806b51,{size:52,font:'SimHei, Microsoft YaHei, sans-serif'})
  }
}

export function eastArcade(ctx){
  const {b,site}=ctx,g=thirdEast
  // Five bays, from Health to Delicious. The wide landing falls gently
  // towards the existing sill. The steps stop short of both stair runs.
  landing(ctx,g.sub(0,1.688),42.304,3.376,.352,.04,0xc2bcb4)
  stoneSteps(ctx,g.sub(0,3.951),42.303,1.15,.399,3,-.047,0xaca59e)
  b.cub(g,0,4.743,1.103,42.57,.694,2.433,tile,M.mosaic)
  site.block(...g(0,1.213),42.575,2.526,g.a,'canopy',5.112,4.046)
  for(let j=-2;j<=2;j++){
    const f=g.sub(8.4*j,0)
    louvres(b,f,0,7.686)
    if(Math.abs(j)===1){
      const open=j<0
      reveal(ctx,f,.211,3.961,4.136,3.334,2.754,2.591,white,green)
      if(open){
        b.cub(f,0,3.834,.076,5.314,1.501,.404,0x354853,M.panel)
        b.cub(f,0,3.169,.293,5.118,.1,.147,zinc,M.metal)
      }else glassBay(b,f,0,7.888,.124,3.893)
      for(let s of [-1,1]){
        b.cub(f,3.383*s,2.122,.265,1.529,4.086,.222,zinc,M.panel)
        b.face(f,3.35*s,2.091,.383,1.307,3.38,0x9fa7a8,M.curtain)
        pinboard(b,f,s*3.774,1.744,2.682,.49,.792,2,2)
      }
      windbreak(b,f,0,.133,open?1.213:.56,5.498,2.641,open)
      plate(b,f,0,3.401,open?1.358:.742,5.263)
      light(site,f,3.354,6.6)
    }else{
      const central=j===0
      glassBay(b,f,0,7.894,.112,4.064)
      for(let s of [-1,1]){
        const p=f.sub(3.747*s,2.167)
        solid(ctx,p,.818,.967,4.104,white,M.panel,0,'column')
        b.cub(p,.41*s,2.165,.487,.054,3.837,.132,green,M.metal)
        b.cub(p,0,.342,.026,.852,.336,1.013,0xbbbbb4,M.granite)
        for(let t of [-1,1]){
          const y=t===1?3.912:.427
          const tri=[point(p,s*.347,y,.495),point(p,-s*.289,y,.495),point(p,s*.347,y-t*.436,.495)]
          b.tri(...(t*s<0?tri.reverse():tri),green,M.panel)
        }
        if(central)pinboard(b,p,.021,1.912,.532,.54,.85,2,2)
        b.cub(f,s*2.917,3.697,2.135,.079,.091,.894,zinc,M.metal)
        const pt=(x,y)=>point(f,s*x,y,2.58)
        const a=[pt(2.583,3.317),pt(3.591,3.317),pt(3.591,4.116),pt(3.321,4.116)]
        b.quad(...(s<0?a.reverse():a),white,M.panel)
      }
      b.cub(f,0,4.124,1.376,8.328,.231,2.486,0x636768,M.soffit)
      if(central){
        b.cub(f,0,3.736,2.483,5.469,.743,.157,graphite,M.panel)
        b.cub(f,0,3.356,2.537,5.343,.076,.113,white,M.panel)
        b.label(f,0,3.747,2.576,3.549,.387,'不仅仅是吃饭的地方',white,{size:31})
      }else{
        const label=j<0?'Health':'Delicious'
        b.cub(f,0,4.663,2.411,8.37,1.063,.39,white,M.panel)
        castLetter(b,f,0,4.601,2.709,5.696,1.033,.092,label,green,0x244f48,{font:'Arial',size:41,space:.049})
      }
    }
  }
  for(let j=0;j<=5;j++)
    b.cub(g,(j-2.5)*8.4,7.116,1.18,.897,4.016,2.412,tile,M.mosaic)
  fluted(b,g,0,4.68,2.622,25.214,1.2)
  for(let dy of [-.582,.582])b.cub(g,0,4.683+dy,2.626,25.222,.077,.094,green,M.metal)
  name(b,g,4.721,2.782,5.862,.989)
  badgeRow(b,g)
  for(let j=-21;j<=21;j++)b.cub(g,j*.376,4.154,2.734,.081,.203,.121,0xd1d6cf,M.lightBox)
  // The escalator bays are open below the landings with louvres on the
  // inside wall. Keep the projecting parts clear of the stair nosings.
  for(let s of [-1,1]){
    const p=g.sub(25.187*s,0)
    b.cub(p,0,7.168,.213,7.456,4.452,.475,tile,M.mosaic)
    for(let j=0;j<2;j++)curtain(b,p,s*(1.569+j*1.217),5.319,.472,1.106,2.767,1,[1.263])
    b.cub(p,0,2.336,.126,7.369,4.68,.268,0x28343b,M.matte)
    shades(b,p,0,.59,.312,7.23,6,.672,.505,0x60847c)
    for(let j=0;j<2;j++){
      const end=j===1,u=s*(end&&s<0?38.541:32.516+j*7.079)
      curtain(b,g,u,5.185,.148,end&&s<0?4.961:6.501,3.203,5,[1.19,2.338],0x657a88)
      glassBay(b,g,u,end&&s<0?4.91:6.427,.176,3.927,end)
      b.cub(g,u,4.466,.398,end&&s<0?5.926:7.123,.562,.852,tile,M.mosaic)
      if(!end)b.cub(g,u+3.491*s,4.652,.291,.617,9.093,.832,tile,M.mosaic)
    }
    // Small tiled returns beyond the grid.
    b.cub(g,s*29.074,6.903,.274,.661,4.671,.704,tile,M.mosaic)
  }
}

export function endPortal(ctx,g,s){
  const {b,site}=ctx,south=s>0,base=south?.139:.678
  const span=south?9.86:9.675,depth=south?3.575:3.859
  b.cub(g,0,base*.5-.104,depth/2,span,base+.188,depth,0xc4c1b9,M.granite)
  site.platform(...g(0,depth/2),span,depth,g.a,base)
  b.cub(g,0,base-.048,depth/2,span,.095,depth,0xbbb8b0,M.granite)
  const run=south?.473:1.891
  stoneSteps(ctx,g.sub(0,depth+.5*run),span,run,base+.047,south?1:5,-.047,0xb1b0ad)
  glassBay(b,g,0,10.218,base,4.321-base)
  const v=2.765,y=3.745
  reveal(ctx,g,base,y,4.932,4.365,3.999,v,navy,green)
  fluted(b,g,0,4.339,v+.059,9.877,.987)
  b.cub(g,0,4.865,1.447,10.073,.146,3.074,tile,M.mosaic)
  for(let k of [-1,1])for(let i=0;i<2;i++)
    b.cub(g,k*(4.943+i*.079),2.475,v+.043,.079,4.864,.186,i?white:green,M.metal)
  name(b,g,4.346,v+.211,4.591,.879)
  // The north door is five risers higher and the lightbox hangs closer
  // to the soffit. Both curtain sets have dark, separately framed panes.
  windbreak(b,g,0,base,.763,5.421,south?2.314:2.141)
  plate(b,g,0,south?3.043:3.346,.924,south?5.527:5.221)
  for(let j=0;j<2;j++){
    const f=g.sub(s*(3.656+j*.3),1.389,-s*(j?1.347:.408))
    dishes(b,f,0,3.061,0,1.006,1.297,j?0:2)
  }
  if(south){
    cooler(ctx,g.sub(3.593,2.032,-.536),base)
    pinboard(b,g,-3.834,1.322,1.553,.881,1.39,3,3)
  }else for(let k of [-1,1])dishes(b,g,k*3.357,1.86,1.045,1.017,1.923,k===1?0:1)
  // Offset support and red-curtain access beside the inclined steel casing.
  const foot=g.sub(-s*5.496,2.898)
  solid(ctx,foot,.197,.29,4.441,0x467699,M.metal,0,'column')
  glassBay(b,g,-s*8.273,5.94,.091,4.248)
  const side=g.sub(6.71*s,1.988)
  b.cub(side,0,2.346,-.976,3.35,4.866,2.165,0xc8c7c0,M.panel)
  fluted(b,side,0,2.926,.208,3.425,3.918)
  b.cub(side,0,.387,.101,3.467,1.119,.357,0xbec0c1,M.mosaic)
  site.block(...side(0,-.972),3.35,2.214,side.a,'wall',4.81)
  smile(b,side.sub(0,.215),2.496)
  if(south){
    // Blue campaign wall wraps the southeast corner below the gallery.
    const p=g.sub(16.813,0)
    fluted(b,p,0,4.523,.772,16.708,9.159,0x53b9d8,.479)
    b.cub(p,0,.218,.714,16.745,.461,.216,0x4387a4,M.panel)
    b.cub(p,0,8.971,.745,16.72,.159,.207,white,M.metal)
    b.cub(p,0,4.528,.239,16.754,9.035,.486,0x529cb1,M.panel)
    b.cub(p,-4.721,7.374,.812,5.877,.473,.081,0x47a694,M.panel)
    b.label(p,-4.721,7.38,.868,4.793,.418,'柚子能量餐厅',white,{size:31,space:.169})
    castLetter(b,p,0,6.112,.924,12.192,1.046,.101,'巨百餐饮',ivory,0x4689a5,{size:42,space:.221})
    b.label(p,0,4.865,.841,9.82,.426,'南京邮电大学  ·  第三食堂',0x246777,{size:29,space:.203})
    for(let i=0;i<8;i++)b.cub(p,(i-3.5)*2.075,4.251,.797,.029,8.342,.033,0x7fc4d5,M.metal)
    site.block(...p(0,.404),16.76,.808,p.a,'wall',9.07)
  }else{
    for(let j=0;j<2;j++){
      const q=g.sub(-12.571-8.4*j,0)
      glassBay(b,q,0,7.671,.361,3.931)
      b.cub(q,0,4.405,.362,8.421,.506,.752,tile,M.mosaic)
      b.cub(q,-4.017,2.174,.311,.452,4.341,.702,tile,M.mosaic)
      for(let k of [-1,0,1])place(ctx,'ac',q.sub(k*1.385,.739),4.438,acUnit,108,1.21,1.21,1.21)
    }
  }
  light(site,g,3.31,6.742)
}

function storeDoor(ctx,g){
  const {b}=ctx
  b.cub(g,0,1.612,.343,3.716,2.934,.117,0x474e52,M.metal)
  // The lit display is a shop-window treatment on the existing wall.
  // Hang separate clear PVC strips in front of it and hinge the two
  // blue-framed glass panels out onto the covered forecourt.
  const display=b.atlas.draw('third:market',352,268,(c,w,h)=>{
    const wash=c.createLinearGradient(0,0,0,h)
    for(const [t,color] of [[0,'#9f9070'],[.23,'#ffe39e'],[.58,'#fae3ae'],[1,'#96775c']])wash.addColorStop(t,color)
    c.fillStyle=wash;c.fillRect(0,0,w,h)
    for(let x of [38,204,268]){
      c.fillStyle='#fffce4';c.fillRect(x,29,57,6)
    }
    for(const [x,y,n] of [[-15,94,11],[233,46,9],[184,128,5]]){
      const step=15
      c.fillStyle='#786551';c.fillRect(x-3,y,n*step+6,h-y)
      for(let j=0;j<5;j++){
        const top=y+39*j
        c.fillStyle='#d8b479';c.fillRect(x,top,n*step,31)
        for(let i=0;i<n;i++){
          const height=18+9*Math.sin(17*i+6*j)
          c.fillStyle=['#aea164','#f2d690','#ab6244','#895745','#efebcc','#757c66'][(i+3*j)%6]
          c.fillRect(x+i*step,top+31-height,13,height)
          c.fillStyle='#fff3cf';c.fillRect(x+i*step+1,top+28-height/2,11,5)
        }
        c.fillStyle='#f0dfb3';c.fillRect(x,top+31,n*step,3)
      }
    }
  })
  b.face(g,0,1.587,.412,3.56,2.672,white,M.litSign,1,1,display)
  for(let j=-7;j<=7;j++){
    const x=j*.236
    const p=(s,t)=>point(g,x+s*.116+.011*t*Math.cos(j),2.915-2.703*t,
      .512+.049*Math.sin(3.18*t)+.015*Math.cos(j*4)+.011*s)
    for(let i=0;i<4;i++){
      const hi=i/4,lo=(i+1)/4
      ctx.clear.quad(p(-1,lo),p(1,lo),p(1,hi),p(-1,hi),0xe4e3da,M.vinylFlap,
        [0,1-lo,1,1-lo,1,1-hi,0,1-hi])
    }
    b.cub(g,x,2.914,.515,.23,.044,.053,frameBlue,M.metal)
    b.cub(g,x,.247,.517,.229,.082,.046,0x777264,M.metal)
  }
  for(let s of [-1,1]){
    const p=g.sub(s*1.817,.593,1.163*s).sub(-.538*s,0)
    ctx.clear.face(p,0,1.517,0,1.09,2.791,0xabc3c8,M.clear)
    for(let t of [-1,1]){
      b.cub(p,.525*t,1.519,0,.065,2.789,.072,frameBlue,M.metal)
      b.cub(p,0,1.519+t*1.364,0,1.101,.052,.064,frameBlue,M.metal)
    }
    b.cub(p,0,1.212,.016,1.115,.102,.058,0xb02d26,M.panel)
    b.cub(p,-.383*s,1.366,.104,.029,.667,.147,zinc,M.metal)
    ctx.site.block(...p(),1.073,.131,p.a,'wall',2.934)
  }
  b.cub(g,0,3.404,.493,4.841,.971,.166,0xae362c,M.lightBox)
  b.label(g,0,3.424,.592,3.351,.716,'超市出入口',ivory,{size:38})
  for(let s of [-1,1]){
    const q=g.sub(s*2.006,.592)
    for(let t of [-1,1]){
      b.cub(q,.283*t,3.408,.006,.019,.612,.013,ivory,M.lightBox)
      b.cub(q,0,3.408+.306*t,.006,.589,.022,.013,ivory,M.lightBox)
      b.rod(point(q,.145*t,3.399,.021),point(q,0,3.253,.021),.048,ivory,6,.048,M.lightBox)
    }
    b.cub(q,0,3.443,.021,.122,.285,.028,ivory,M.lightBox)
    b.cub(g,2.531*s,3.932,.417,.227,.121,.415,ivory,M.metal)
    b.cub(g,2.531*s,3.902,.631,.16,.087,.048,0x343942,M.matte)
  }
  schoolScript(b,g,1.426,4.191,.458,1.64,0x294179)
  relief(b,g,.379,4.191,.437,.37)
  b.label(g,6.728,4.138,.362,3.811,.447,'厚德弘毅  求是笃行',0x243458,{size:24})
  dishes(b,g,2.413,2.273,.391,.591,.95,0)
  light(ctx.site,g,1.655,5.32)
}

export function market(ctx,g){
  const {b,site}=ctx
  const p=g.sub(-22.236,0)
  b.cub(p,0,4.738,1.955,22.517,.626,4.249,tile,M.mosaic)
  b.cub(p,0,4.403,2.012,22.337,.069,3.973,0xd3cdbf,M.soffit)
  site.block(...p(0,1.99),22.512,4.17,p.a,'canopy',5.053,4.368)
  b.cub(p,0,.003,1.968,22.447,.221,4.01,0xbcbbb3,M.granite)
  site.platform(...p(0,1.968),22.447,4.01,p.a,.114)
  for(let j=0;j<4;j++){
    const x=(j-1.5)*7.269
    solid(ctx,p.sub(x,3.579),.721,.764,4.467,tile,M.mosaic,0,'column')
    b.cub(p,x,.187,3.579,.778,.291,.842,0x929295,M.granite)
    if(j===3)continue
    const f=p.sub(x+3.6345,0)
    glassBay(b,f,0,7.133,.107,4.258,true)
    b.cub(f,0,4.089,.317,7.152,.617,.051,0xe7e4da,M.panel)
    for(let k=0;k<=3;k++)b.cub(f,k*2.381-3.572,4.098,.332,.042,.631,.044,frameBlue,M.metal)
    for(let k=-1;k<=1;k++){
      b.cub(f,k*2.19,4.352,2.84,1.045,.045,.121,0xffefcb,M.lightBox)
      if(j===0)place(ctx,'ac',f.sub(k*1.227,.711),2.599,acUnit,108,1.33,1.33,1.38)
    }
    if(j===1)storeDoor(ctx,f)
    if(j>0)for(let i=-3;i<3;i++){
      const x=(i+.5)*1.189
      if(j===1&&Math.abs(x)<2||j===2&&x>1.3)continue
      b.face(f,x,1.643,.284,1.095,1.354,0xf5d89a,M.lightBox)
      ctx.clear.face(f,x,1.643,.292,1.096,1.355,0xc4d3e1,M.clear)
      b.cub(f,x,2.349,.299,1.168,.064,.053,frameBlue,M.metal)
    }
    if(j===2){
      b.cub(f,2.464,1.589,.419,2.055,2.945,.179,0x656964,M.metal)
      b.face(f,2.464,1.604,.519,1.979,2.832,0xe5dcc0,M.curtain,2,1)
      b.cub(f,2.464,1.604,.574,.046,2.832,.058,zinc,M.metal)
    }
  }
  for(let i=0;i<7;i++)b.cub(p,-10.805+i*3.603,4.361,1.895,.028,.041,3.734,0x91897b,M.metal)
  b.cub(p,0,.092,4.048,22.467,.06,.109,zinc,M.metal)
}

function arches(b,g){
  const gold=0xffbf17
  b.cub(g,0,3.644,.148,5.611,4.597,.276,0x45382e,M.panel)
  for(let j=-13;j<=13;j++)b.cub(g,0,3.628+j*.16,.326,5.576,.073,.117,0x624c40,M.metal)
  // Two oval arches projected off the horizontal timber slats. Each
  // ribbon has yellow returns, including the short centre leg.
  for(let s of [-1,1]){
    const p=(i,a,z)=>{
      const t=Math.PI*i/24
      return point(g,s*(1.002+(1.002+a)*Math.cos(t)),2.012+.59*t/Math.PI+(2.851+a)*Math.sin(t),z)
    }
    for(let j=0;j<24;j++){
      const q=(i,a)=>p(i,a,.674)
      const face=[q(j,-.188),q(j,.188),q(j+1,.188),q(j+1,-.188)]
      b.quad(...(s<0?face.reverse():face),gold,M.lightBox)
      for(let a of [-.188,.188]){
        const side=[p(j,a,.365),q(j,a),q(j+1,a),p(j+1,a,.365)]
        b.quad(...(a*s>0?side.reverse():side),0xd08b0e,M.metal)
      }
    }
  }
}

function menuStand(ctx,g,y,id){
  const {b,site}=ctx
  b.cub(g,0,y+.073,0,.919,.146,.637,graphite,M.metal)
  b.cub(g,0,y+1.048,0,.864,1.843,.21,0x343331,M.panel)
  dishes(b,g,0,y+1.132,.118,.783,1.528,id)
  site.block(...g(),.912,.526,g.a,'prop',y+1.992)
}

export function terrace(ctx,g){
  const {b,site}=ctx
  const wing=g.sub(22.976,5.068),front=g.sub(22.976,10.136),side=g.sub(12.772,5.068,-Math.PI/2)
  solid(ctx,wing,20.408,10.136,7.815,tile,M.mosaic)
  b.cub(wing,0,7.821,0,20.721,.292,10.431,white,M.limestone)
  b.cub(wing,0,7.995,0,20.276,.094,9.884,0x999d9e,M.roof)
  b.cub(side,0,5.933,.137,10.147,3.445,.273,0x262f42,M.panel)
  const uv=b.atlas.draw('third:fascia',268,86,(c,w,h)=>{
    c.fillStyle='#dfbf8c'
    c.beginPath();c.moveTo(0,0);c.lineTo(67,0);c.bezierCurveTo(52,41,21,54,0,49);c.fill()
    c.beginPath();c.arc(202,h,70,0,Math.PI*2);c.fill()
  })
  b.face(side,0,5.939,.289,10.124,3.436,white,M.sign,1,1,uv)
  b.cub(side,0,5.069,.387,8.962,.133,.356,graphite,M.metal)
  castLetter(b,side,0,5.718,.527,7.756,1.241,.158,"McDonald's",ivory,0x272933,
    {size:39,font:'Arial, sans-serif',space:-.018,bold:900},M.litSign)
  glassBay(b,side,0,9.386,.636,3.736,true)
  for(let x of [-4.81,-2.371,1.775,4.851])b.cub(side,x,2.362,.313,.263,4.272,.676,graphite,M.metal)
  arches(b,front.sub(-3.183,0))
  for(let k=0;k<4;k++){
    const x=1.308+k*2.445
    glassBay(b,front,x,2.321,.232,3.315,true)
    if(k<3)place(ctx,'ac',front.sub(x,.828),.824,acUnit,108,1.286,1.324,1.342)
    if(k===1)dishes(b,front,x,2.423,.367,1.107,1.342,1)
  }
  for(let k of [-9.978,-7.195,.034,4.868,9.94]){
    b.cub(front,k,3.789,.293,.468,7.682,.667,tile,M.mosaic)
    b.cub(front,k,.166,.346,.527,.465,.74,0xa6aaa7,M.granite)
  }
  const service=front.sub(-8.495,0)
  b.cub(service,0,1.458,.131,1.984,2.961,.281,0xaeb1ae,M.metal)
  for(let s of [-1,1]){
    b.cub(service,s*.469,1.491,.294,.873,2.802,.091,0xd0d1cc,M.panel)
    b.cub(service,s*.122,1.416,.384,.041,.421,.103,graphite,M.metal)
  }
  const f=g.sub(11.336,5.698)
  b.cub(f,0,.209,0,2.927,.67,11.394,0xc6c1b5,M.granite)
  site.platform(...f(),2.927,11.394,g.a,.544)
  stoneSteps(ctx,g.sub(11.336,12.035),2.936,1.284,.591,4,-.047)
  const rail=f.sub(-1.384,.071,Math.PI/2)
  for(let k=-4;k<=4;k++)b.post(...rail(1.358*k,0),.525,1.587,.043,zinc,7,.043,M.metal)
  for(let h of [.839,1.198,1.565])b.cub(rail,0,h,0,10.94,.061,.064,zinc,M.metal)
  site.block(...rail(),11.047,.116,rail.a,'rail',1.582)
  for(let x of [-1.383,1.397]){
    const a=point(g,11.336+x,1.564,11.231),q=point(g,11.336+x,1.054,12.794)
    b.rod(a,q,.043,zinc,9,.043,M.metal)
    b.rod(q,[q[0],-.048,q[2]],.044,zinc,9,.044,M.metal)
  }
  for(let j=0;j<3;j++)dishes(b,rail,(j-1)*2.131,1.196,.112,1.393,.969,j)
  menuStand(ctx,g.sub(13.653,11.856,-.263),-.047,1)
  menuStand(ctx,g.sub(4.987,9.428,-.564),-.047,2)
  for(let j=0;j<3;j++){
    const h=g.sub(5.286,5.442+j*1.107,-1.148+j*.081)
    b.cub(h,0,.134,0,1.033,.086,.631,zinc,M.metal)
    pinboard(b,h,0,.871,0,.984,1.338,3,4)
    for(let x of [-.436,.436])b.cub(h,x,.792,-.024,.046,1.572,.069,zinc,M.metal)
    site.block(...h(),1.01,.336,h.a,'prop',1.569)
  }
  light(site,g.sub(10.308,0),9.846,6.53)
}
