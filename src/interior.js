import {side,cream,blue,glass,iron,trim,ink,gold,solid,kai} from './architecture.js'
import {M} from './mesh.js'
import {dishes,kitchen,payPanel,serviceBay} from './servery.js'
import {place} from './details.js'
import {volumes,lockers,laptop,opened} from './study.js'
import {lectureWall,terraces,tierZ,consoleDesk} from './learning.js'
import {plantPot,entranceGlazing,suspendedCeiling,wallClock} from './indoor-fittings.js'
export {plantPot}

// Public-room modules share a floor and an open entry with the exterior.
// No camera switch or loading screen is used to cross the threshold.
export function room(ctx,f,w,d,h,y,title,door=5.4,backDoor=false,custom=false,ownerFront=false){
  const {b,site}=ctx
  site.platform(f.x,f.z,w,d,f.a,y)
  site.rooms.push(Object.assign(site.reserve(f.x,f.z,w,d,f.a),{bottom:y,ceiling:y+h}))
  if(y>.15)b.cub(f,0,y*.5-.04,0,w,y,d,0xaeaca3,M.clad)
  b.cub(f,0,y-.049,0,w,.098,d,0xe3d7c8,M.tile)
  b.cub(f,0,y+h+.04,0,w,.21,d,0xf2efe8)
  const ac=title.startsWith('图书馆')?0x356959:title.startsWith('南二')?0xc67744:0x395e7c
  // Recessed ceiling, hung light fixtures, timber cornice and window blinds.
  b.near(78,()=>{
    for(let j=0;j<4;j++){
      const edge=side(f,w,d,j),len=j%2?d:w
      b.cub(edge,0,y+h-.28,-.68,len-.55,.46,.79,trim)
      b.cub(edge,0,y+h-.505,-.68,len-.55,.062,.85,0xb29072,M.wood)
      b.cub(edge,0,y+h-.235,-1.12,len-.64,.06,.08,0xffefc8,M.light)
      if(j%2){
        const n=Math.round(len/4)
        for(let k=0;k<=n;k++){
          const dx=len*(k/n-.5)
          b.cub(edge,dx,y+h*.5,-.397,.22,h-.15,.28,trim)
          b.cub(edge,dx,y+1.88,-.551,.049,1.84,.018,ac)
          if(k===n)continue
          for(let i=0;i<5;i++)b.cub(edge,dx+.5*len/n,y+h*.76-i*.067,-.371,len/n-.18,.036,.092,0xe4e3db)
        }
        b.cub(edge,0,y+.33,-.378,len-.5,.643,.125,ac)
        b.cub(edge,0,y+.692,-.415,len-.6,.091,.199,0xae7f54,M.wood)
      }
    }
    if(!custom)suspendedCeiling(ctx,f,w,d,h,y)
  })
  site.block(f.x,f.z,w,d,f.a,'ceiling',y+h+.16,y+h-.08)
  for(let j=0;j<4;j++){
    if(!j&&ownerFront)continue
    const outer=side(f,w,d,j),len=j%2?d:w
    const span=(j===0||(j===2&&backDoor))?door:0
    for(const s of [-1,1]){
      const half=(len-span)*.5,at=(len+span)*.25*s
      const g=outer.sub(at,-.116)
      if(j===0){
        entranceGlazing(ctx,g,half,h,y,ac)
        continue
      }
      solid(ctx,g,half,.32,h,j%2?0xdad6c7:cream,M.clad,y)
      b.face(outer,at,y+h*.54,.076,half-.24,j%2?h*.51:h*.877,glass,M.glass,Math.round(half/1.16),2)
      b.cub(outer,at,y+.23,-.301,half,.46,.06,0x918570)
      if(j%2){
        b.face(outer,at,y+h*.54,-.315,half-.3,h*.5,0xb1ced3,M.glass,Math.ceil(half/1.4),2)
        b.cub(outer,at,y+h*.27,-.4,half,.13,.41,0xc1ad98)
      }
    }
    if(span===0)continue
    for(let s of [-1,1]){
      b.cub(outer,s*(span/2+.06),y+h*.48,0,.22,h,.39,iron)
      b.cub(outer,s*(span/2+.56),y+1.36,.163,.06,.65,.12,0xb89969)
    }
    if(!custom){
      b.cub(outer,0,y+h-.6,0,span,1.2,.4,ink)
      b.label(outer,0,y+h-.63,.23,Math.min(span*.86,title.length*.73),.75,title,0xffffff,{space:.14,size:62})
      b.face(outer,0,y+h-.57,-.22,span*.8,.51,0x9ae9cb,M.light)
    }
    b.floor(outer.x,y+.009,outer.z,span-.33,1.67,0x566671,f.a,M.matte)
  }
  for(let i=-1;i<=1;i++)for(let k=-1;k<=1;k++){
    const p=f(i*w*.27,k*d*.289)
    if(!custom)b.near(78,()=>{
      for(const s of [-1,1])b.cub(f,i*w*.27+s*1.26,y+h-.301,k*d*.289,.021,.53,.021,iron)
      b.cub(f,i*w*.27,y+h-.576,k*d*.289,3.1,.096,.39,0x626a69)
      b.cub(f,i*w*.27,y+h-.63,k*d*.289,3,.042,.35,0xfff6eb,M.light)
    })
    site.lights.push({x:p[0],z:p[1],r:6})
  }
}
function notebook(b,f,y,color=0x356586){
  b.cub(f,0,y+.012,0,.245,.024,.32,color)
  b.cub(f,0,y+.027,0,.23,.014,.314,trim)
  b.cub(f,0,y+.037,0,.245,.009,.32,color)
  b.cub(f,.021,y+.042,-.077,.132,.003,.038,trim)
  b.cub(f,.083,y+.051,.06,.012,.012,.146,iron,0,.13)
}
function thermos(b,f,y,col){
  b.post(f.x,f.z,y,y+.216,.042,col,10,.04)
  b.post(f.x,f.z,y+.198,y+.216,.043,iron,10)
  b.post(f.x,f.z,y+.215,y+.233,.039,col,10)
}
export function chair(ctx,f,y,col,kind=0){
  const {site,seats}=ctx
  place(ctx,'chair:'+kind+':'+col,f,y,b=>{
    const legs=kind===1?0xc39867:kind===2?0x315c54:0x616565
    // Splayed legs, aprons and a seat with a thin contrasting welt.
    for(let s of [-1,1]){
      for(let t of [-1,1]){
        b.rod([.204*s,.014,.19*t],[.164*s,.448,.166*t],.019,legs,7,.027,kind?M.wood:M.metal)
        b.post(.204*s,.19*t,.004,.027,.023,iron,6)
      }
      b.box(.167*s,.39,0,.033,.061,.361,legs,0,M.wood)
      b.box(0,.391,.17*s,.367,.061,.032,legs,0,M.wood)
      b.rod([s*.171,.403,.172],[s*.204,.931,.252],.023,legs,7,.018,kind?M.wood:M.metal)
    }
    b.box(0,.431,0,.463,.039,.457,legs,0,M.wood)
    b.box(0,.462,0,.474,.062,.454,col,0,kind?M.wood:M.canvas)
    b.rod([-.232,.458,-.223],[.232,.458,-.223],.034,col,8,.034,kind?M.wood:M.canvas)
    if(kind===1){
      for(let i=-3;i<=3;i++)b.rod([i*.047,.471,.183],[i*.054,.898,.25],.012,legs,6,.014,M.wood)
      b.box(0,.91,.239,.466,.084,.048,legs,0,M.wood)
      b.box(0,.57,.201,.373,.034,.036,legs,0,M.wood)
    }else{
      const p=(x,t,z)=>[x,.604+t*.335,.198+.041*t-.036*(x/.241)**2+z]
      for(let j=0;j<5;j++){
        const x=(j-2.5)*.096,u=x+.096
        for(let z of [-.022,.022])b.quad(p(x,0,z),p(u,0,z),p(u,1,z),p(x,1,z),col,M.panel)
        b.quad(p(x,1,-.022),p(u,1,-.022),p(u,1,.022),p(x,1,.022),col,M.panel)
        b.quad(p(x,0,-.022),p(u,0,-.022),p(u,0,.022),p(x,0,.022),col,M.panel)
      }
      for(let x of [-.24,.24])b.quad(p(x,0,-.022),p(x,0,.022),p(x,1,.022),p(x,1,-.022),col,M.panel)
    }
  },72)
  site.block(f.x,f.z,.49,.49,f.a,'prop',y+.98)
  seats.push({x:f.x,z:f.z,y:y+.037,a:f.a+Math.PI,inside:true})
}
export function table(ctx,f,w,d,y,style=0){
  const {b,site}=ctx
  b.cub(f,0,y+.775,0,w,.082,d,style===1?0xecdbc1:0xc4905e,M.wood)
  for(let s of [-1,1]){
    if(style===1){
      b.cub(f,s*(w*.5-.218),y+.383,0,.077,.728,.417,0x414a4d,M.metal)
      b.cub(f,s*(w*.5-.218),y+.033,0,.413,.067,.694,0x546064,M.metal)
      b.cub(f,s*(w*.5-.218),y+.712,0,.36,.067,.619,0x717d7c,M.metal)
      b.cub(f,0,y+.738,s*(d*.5-.044),w-.032,.034,.041,0xb0895f,M.wood)
    }else b.cub(f,s*(w*.5-.12),y+.38,0,.096,.77,d*.88,style===2?0x93765f:0x9fa6a5)
  }
  site.block(f.x,f.z,w,d,f.a,'prop',y+.84)
  if(style===2){
    b.cub(f,0,y+1.038,0,w,.44,.046,0xefefdf)
    for(let s of [-1,1]){
      b.cub(f,.85*s,y+.85,.33*s,.25,.068,.32,0x537ea1)
      b.cub(f,.85*s,y+.9,.33*s,.23,.025,.3,trim)
      laptop(ctx,f.sub(-.68*s,.31*s,s>0?0:Math.PI),y+.817)
      opened(ctx,f.sub(.02,.344*s,s>0?0:Math.PI),y+.817,s===1?1:0)
      for(let i=-1;i<=1;i++){
        b.cub(f,i*1.52,y+.924,s*.036,.226,.111,.03,iron,M.metal)
        b.cub(f,i*1.52,y+.92,s*.052,.15,.068,.01,0xddd8c9)
        for(let t of [-1,1])b.cub(f,i*1.52+t*.022,y+.92,s*.059,.009,.03,.008,0x414444)
      }
      thermos(b,f.sub(1.39*s,.24*s),y+.82,s===1?ink:0xbf6953)
      b.cub(f,1.72*s,y+1.273,0,.043,.92,.043,0x40515a)
      b.cub(f,1.72*s,y+1.729,0,.92,.082,.154,0x305746)
      b.cub(f,1.72*s,y+1.691,0,.9,.048,.14,0xffedba,M.light)
    }
  }
  if(style===1){
    b.cub(f,0,y+.86,0,.25,.14,.176,trim)
    b.cub(f,0,y+.971,0,.117,.097,.011,0xffffff)
  }
}
function bookcase(ctx,f,w,y,type){
  const {b,site}=ctx
  const h=2.41
  site.block(f.x,f.z,w,.55,f.a,'prop',y+h)
  b.cub(f,0,y+h/2,0,w,h,.11,0x735242,M.wood)
  for(const s of [-1,1])b.cub(f,s*w/2,y+h/2,0,.096,h,.61,0xa57754,M.wood)
  for(let k=0;k<5;k++)b.cub(f,0,y+.072+k*.456,0,w,.08,.6,0xbf9363,M.wood)
  volumes(ctx,f,y,type)
  b.cub(f,0,y+2.369,0,w+.134,.105,.66,0x956337,M.wood)
}
export function readingRoom(ctx,f,y){
  const {b,site}=ctx
  room(ctx,f,24,27,5.1,y,'图书馆 · 阅览室',6.2)
  b.near(78,()=>{
    for(let s of [-1,1]){
      lockers(ctx,f.sub(7.274*s,12.604,Math.PI),y)
      for(let k=0;k<6;k++){
        const a=f.sub(s*9.17,-8.4+3.15*k)
        bookcase(ctx,a,3.9,y,k)
        const end=a.sub(-s*2.016,0,-s*Math.PI/2)
        b.cub(end,0,y+1.88,0,.52,.73,.04,0x245145)
        b.label(end,0,y+1.966,.023,.44,.22,['TP','TN','H','O','I','K'][k],0xf8d384,{size:38})
        b.label(end,0,y+1.73,.023,.462,.151,['计算机','电子技术','语言文字','数理科学','文学','历史'][k],trim,{size:27})
      }
      for(let j=0;j<3;j++){
        const desk=f.sub(s*4.23,-4.1+5.27*j)
        table(ctx,desk,4.6,1.26,y,2)
        for(let u of [-1.52,0,1.52])for(let v of [-1,1])chair(ctx,desk.sub(u,v*1.06,v<0?Math.PI:0),y,0x8b694e)
      }
      b.cub(f,s*4.5,y+2.91,-13.117,5.5,1.82,.1,ink)
      b.label(f,s*4.5,y+2.97,-13.053,4.89,1.22,s<0?'厚德弘毅':'求是笃行',gold,{font:kai})
      plantPot(ctx,f.sub(s*5.86,-10.28),y)
      plantPot(ctx,f.sub(s*8.73,10.81),y)
      for(let i=0;i<10;i++)b.cub(f,s*(7.68+.29*i),y+2.4,-13.033,.114,4.47,.085,0xb1825b,M.wood)
    }
    wallClock(ctx,f.sub(0,-12.924),y+4.142)
    b.cub(f,0,y+2.59,-13.042,2.97,4.91,.17,0x376054)
    b.label(f,0,y+3.092,-12.948,2.32,.52,'NJUPT',trim,{size:64,font:'Georgia'})
    b.label(f,0,y+2.69,-12.947,2.13,.25,'LIBRARY',0xfcd585,{space:.21,size:42})
    b.cub(f,0,y+.47,-10.51,10.25,.96,1.3,0xa08061,M.wood)
    b.cub(f,0,y+.985,-10.51,10.54,.14,1.51,trim)
    site.block(...f(0,-10.51),10.37,1.39,f.a,'prop',y+1.1)
    b.label(f,0,y+.565,-9.79,3.29,.59,'借阅服务台')
    for(let u of [-3,3]){
      b.cub(f,u,y+1.38,-10.4,.81,.51,.072,0x384954)
      b.cub(f,u,y+1.29,-10.47,.054,.46,.087,iron)
      b.cub(f,u,y+1.074,-10.47,.334,.026,.221,iron,M.metal)
      b.cub(f,u,y+1.393,-10.351,.124,.02,.033,0xc08e44,M.metal)
      b.cub(f,u,y+1.067,-10.806,.536,.019,.18,iron)
      laptop(ctx,f.sub(u*.442,-10.284),y+1.056)
      notebook(b,f.sub(u-.78,-10.27),y+1.058)
      for(let i=0;i<4;i++)notebook(b,f.sub(u+.82,-10.41,.11*i),y+1.058+i*.055,i%2?0xca8662:0x578473)
    }
    for(let i=0;i<5;i++)b.cub(f,0,y+.194+i*.128,-9.85,10.24,.033,.065,0x936745,M.wood)
  })
}

export function classroom(ctx,f,landing){
  const {site,b}=ctx
  room(ctx,f,18,10.236,4.54,.025,'博雅楼 · 阶梯教室',0,false,false,true)
  b.near(68,()=>{
    lectureWall(ctx,f.sub(0,2.882))
    const level=terraces(ctx,f,landing)
    b.cub(f,0,4.147,1.08,.064,.81,.062,iron)
    b.cub(f,0,3.766,1.08,.66,.21,.52,trim)
    b.cub(f,0,3.767,1.354,.54,.076,.037,iron)
    b.cub(f,.204,3.767,1.38,.039,.028,.018,0x8af4d9,M.light)
    b.cub(f,0,3.508,-4.398,5.14,.16,.18,0x777b74)
    b.cub(f,0,.079,-3.754,15.3,.226,2.376,0xc7b08e,M.wood)
    site.platform(...f(0,-3.754),15.3,2.376,f.a,.192)
    site.block(...f(0,-4.583),13.17,.344,f.a,'prop',3.12)
    table(ctx,f.sub(-2,-3.36),2.18,.96,.19)
    consoleDesk(ctx,f.sub(-2,-3.36),.19)
    notebook(b,f.sub(-1.527,-3.303,-.14),1.01,0xb56459)
    for(const sign of [-1,1])plantPot(ctx,f.sub(sign*6.977,-3.91),.19,.384)
    for(let j=0;j<5;j++)for(const s of [-1,1]){
      const at=f.sub(s*4.44,tierZ(j)-.279)
      const top=level(j)
      table(ctx,at,6.27,.542,top)
      for(let u=-2.58;u<2.8;u+=1.03)chair(ctx,at.sub(u,.565),top,0x7d9ea1)
      b.cub(at,0,top+.49,0,6.08,.42,.13,0xb58b6d,M.wood)
      notebook(b,at.sub(1.15*s,.013,j*.042),top+.817,j%2?0x467f80:0xac5b3b)
      notebook(b,at.sub(-1.54*s,.039,-.08),top+.817,j%2?0x7b715e:0x31588a)
      if((j+s)%3)opened(ctx,at.sub(s*.043,.026,.083*j),top+.817,j%2)
      thermos(b,at.sub((j%2?-1.948:2.273)*s,-.14),top+.818,s>0?0x577577:0x9d3736)
    }
    for(const [x,word] of [[5.294,'厚德'],[2.647,'弘毅'],[-4.529,'求是'],[-7.601,'笃行']]){
      const panel=f.sub(x,4.945,Math.PI)
      for(let t of [-1,1])b.cub(panel,t*.716,3.743,0,.019,1.28,.021,iron,M.metal)
      b.cub(panel,0,2.23,0,1.986,1.8,.062,0x305c79)
      b.cub(panel,0,2.23,.046,1.918,1.71,.04,0xeee6cf)
      b.label(panel,0,2.23,.074,1.508,.921,word,ink,{font:kai,size:62})
    }
  })
}
export function lunch(b,f,meal,drink){
  const y=.865
  const circle=(u,v,bottom,top,lo,hi,c)=>b.post(...f(u,v),y+bottom,y+top,lo,c,12,hi)
  b.cub(f,0,y,0,.493,.021,.327,0x7c9394)
  b.cub(f,0,y+.013,0,.468,.014,.305,0xb0c0c4)
  circle(-.086,0,.019,.048,.098,.119,0xfbf9ef)
  circle(-.086,0,.048,.06,.105,.105,meal)
  for(let k=0;k<4;k++){
    const [x,z]=f(-.086+.043*Math.cos(k*1.57),.039*Math.sin(k*1.57))
    b.ball(x,y+.064,z,.038,.02,.034,k%2?0x7e9b4b:0xe28d49,6,4)
  }
  circle(.113,-.02,.018,.095,.047,.081,trim)
  circle(.113,-.02,.095,.099,.077,.076,0xfff9ee)
  for(let s of [-.008,.008])b.cub(f,.021,y+.035,.132+s,.223,.009,.008,0x805234)
  circle(.371,-.084,0,.163,.04,.05,drink)
  circle(.371,-.084,.163,.176,.052,.052,trim)
  circle(.375,-.084,.175,.246,.006,.006,0x9c504d)
}
export function canteenHall(ctx,f){
  const {site,b}=ctx
  room(ctx,f,30,25,4.64,.04,'南二食堂',6.4)
  b.near(72,()=>{
    kitchen(ctx,f,4.58,30,25)
    const food=['面点','淮扬风味','盖浇饭','砂锅','手作茶饮']
    const menus=['生煎包  ·  葱油饼  ·  汤包','狮子头  ·  盐水鸭  ·  什锦菜','番茄炒蛋  ·  鱼香肉丝','豆腐煲  ·  牛肉粉丝','桂花乌龙  ·  柠檬茶']
    const colors=[0xc17837,0x9e473b,0x304956,0xbb6d50,0x48716a]
    for(let i=0;i<5;i++){
      const stall=f.sub((i-2)*5.81,-9.6)
      serviceBay(ctx,stall,5.702,true,i!==1)
      b.cub(stall,0,3.12,0,5.7,1.2,.52,colors[i])
      b.label(stall,.13,3.15,.28,food[i].length*.664,.85,food[i],trim)
      b.label(stall,-2.272,3.151,.28,.61,.39,'0'+(i+1),0xffdfb5,{font:'Georgia',size:39})
      b.cub(stall,0,2.438,.152,5.59,.15,.48,iron)
      b.cub(stall,0,2.354,.311,5.48,.062,.129,0xffedbd,M.light)
      b.cub(stall,0,2.078,-1.94,5.36,.666,.088,0x264242)
      b.label(stall,0,2.089,-1.876,4.7,.426,menus[i],0xffedb7,{size:38})
      b.cub(stall,0,.624,.48,5.62,.938,.057,colors[i])
      for(let j=-10;j<=10;j++)b.cub(stall,j*.263,.624,.525,.072,.89,.044,0xbb8a64,M.wood)
      b.cub(stall,-2.33,1.558,.546,.386,.287,.079,iron)
      b.cub(stall,-2.33,1.556,.597,.311,.194,.045,0x92c3bd,M.light)
      payPanel(b,stall,-2.33,1.556,.622)
      b.cub(stall,-2.33,1.349,.56,.047,.18,.063,iron)
      for(let j=-1;j<=1;j++){
        const [x,z]=stall(j*1.76,.82)
        b.post(x,z,3.702,4.617,.022,0x363d44,6)
        b.post(x,z,3.564,3.804,.218,0x344149,12,.089)
        b.ball(x,3.558,z,.137,.097,.137,0xffdf95,10,5,M.light)
      }
      b.cub(stall,0,.59,0,5.74,1.19,.93,0xa5a7a2,M.clad)
      b.cub(stall,0,1.21,.07,5.79,.14,1.18,0xe7dfcc)
      b.cub(stall,0,2.24,-2.44,5.77,4.42,.24,0xccc6b6,M.tile)
      dishes(ctx,stall.sub(.194,.101),1.282,5,i+3,true)
      for(const s of [-1,1])b.cub(stall,s*2.76,2,0,.14,2,.16,iron)
      site.block(stall.x,stall.z,5.8,1,stall.a,'wall',3.79)
    }
    for(const s of [-1,1])for(let k=0;k<3;k++)for(let j=0;j<4;j++){
      const desk=f.sub(s*(3.84+k*4.09),-4.17+j*4.39)
      table(ctx,desk,2.3,1,.041,1)
      if(k!==1||j%2===0)lunch(b,desk.sub(.556,.133),0xb77944,0x4d948d)
      if((k+j)%3!==1)lunch(b,desk.sub(-.581,-.143,Math.PI),0xb85223,0xddaa45)
      for(let u of [-.66,.66])for(let v of [-1,1])chair(ctx,desk.sub(u,.91*v,v===1?0:Math.PI),.04,[0xe1b44a,0x6c928c,0xce834c][k],k===1?2:1)
    }
    for(const sign of [-1,1]){
      plantPot(ctx,f.sub(sign*13.64,-7.94),.04)
      plantPot(ctx,f.sub(sign*4.16,11.36),.04)
    }
  })
}

