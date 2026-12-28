import {M} from './mesh.js'
import {place} from './details.js'
import {TAU} from './math.js'
import {crossing} from './wayfinding.js'

const white=0xfffdfa,red=0xd4253b,silver=0xbbc2c4,blue=0x2c69ae,ink=0x252c34,yellow=0xf6cd3c
// Aluminium returns, rear channel stiffeners and clamps stay visible from the
// oncoming lane. The letters and pictograms have no baked-in camera angle.
export function round(b,f,x,y,kind,r=.313){
  const disc=(z,rad,c,k=M.panel)=>b.rod([x,y,z-.008],[x,y,z],rad,c,36,rad,k)
  for(let s of [-1,1]){
    b.cub(f,x,y+s*r*.545,.065,r*1.536,.041,.041,silver,M.metal)
    b.cub(f,x,y+s*r*.545,-.02,.117,.043,.065,0x90999d,M.metal)
  }
  b.rod([x,y,.081],[x,y,.119],r,0x929ba3,36,r,M.metal)
  disc(.122,r*.99,white)
  disc(.128,r*.951,kind==='ring'?blue:red)
  if(kind!=='ring')disc(.134,r*.796,kind==='park'?blue:white)
  const point=(u,v,z=.141)=>[x+u*r,y+v*r,z]
  const segment=(a,d,c,w,z)=>b.rod(point(...a,z),point(...d,z),w*r,c,7,w*r,M.panel)
  const bar=s=>segment([-.597,.597*s],[.597,-.597*s],red,.069,.164)
  if(kind==='horn'){
    for(let k of [-1,1]){
      const start=-.166*k
      segment([-.152,start],[.375,start],ink,.047)
      segment([.375,start],[.47,0],ink,.046)
    }
    b.tri(point(-.221,.063),point(-.53,.235),point(-.53,-.235),ink)
    segment([-.471,0],[.228,0],ink,.054)
    segment([-.14,.19],[-.27,-.142],ink,.038)
    bar(1)
  }else if(kind==='park'){
    bar(1);bar(-1)
  }else if(kind==='ring'){
    for(let j=0;j<3;j++){
      const xy=(t,d=.551)=>[d*Math.cos(t+TAU*j/3),d*Math.sin(t+TAU*j/3)]
      for(let i=0;i<7;i++)segment(xy(.199*i),xy(.199*(i+1)),white,.067)
      b.tri(point(...xy(1.329,.283)),point(...xy(1.366,.824)),point(...xy(1.94,.536)),white)
    }
  }else b.label(f,x,y,.145,(kind===5?.914:1.325)*r,1.304*r,String(kind),ink,{size:54,font:'Arial, sans-serif',bold:800,space:0,pad:.034})
}
function triangle(b,f,x,y,kind,r=.446){
  const invert=kind==='yield',s=invert?-1:1
  function plate(z,d,c){
    const p=(u,v)=>[x+u*r*d,y+v*r*d*s,z]
    b.tri(p(-1,-.683),p(1,-.683),p(0,1.039),c,M.panel)
  }
  plate(.078,1.032,0x949c9d)
  plate(.091,1.012,invert?red:ink)
  plate(.098,.827,invert?white:yellow)
  if(kind==='walk'){
    const p=(u,v)=>[x+u*r,y+v*r,.105]
    const limb=(a,q,w)=>b.rod(p(...a),p(...q),w*r,ink,6,w*r)
    b.ball(x-.079*r,y+.289*r,.116,.087*r,.087*r,.019,ink,9,6)
    limb([-.07,.15],[0,-.098],.067)
    limb([-.08,.149],[-.303,-.111],.041)
    limb([-.07,.141],[.247,.011],.039)
    limb([0,-.141],[-.238,-.359],.048)
    limb([0,-.141],[.258,-.359],.043)
    for(let i=-2;i<=2;i++)b.cub(f,x+i*r*.192,y-r*.49,.108,r*.121,r*.044,.008,ink)
  }else b.label(f,x,y-(invert?-.034:.018),.108,r*.823,r*.897,invert?'让':'慢',ink,{size:48,pad:.03})
  for(const t of [-1,1])b.cub(f,x,y+.124*t,.056,t*s>0?r*.736:r*1.331,.029,.045,silver,M.metal)
}
function pole(b,y,warning=false){
  b.post(0,0,-.069,.041,.123,0x8c8a81,8,.116,M.granite)
  b.post(0,0,.039,y,.038,silver,10,.031,M.metal)
  for(let i=0;i<6;i++)b.post(0,0,.696+i*.161,.862+i*.161,.039,
    i%2?(warning?ink:red):(warning?yellow:white),10,.039,M.paint)
}
function suspended(b,f){
  b.cub(f,-.831,4.851,.004,1.757,.062,.061,0xc8d0d6,M.metal)
  b.cub(f,-.836,4.593,.011,1.746,.064,.054,0xa9b2b2,M.metal)
  triangle(b,f,-1.594,4.748,'yield',.279)
  round(b,f,-1.013,4.735,30,.282)
  round(b,f,-.435,4.735,'horn',.275)
}
function icons(b,f,kind){
  if(kind==='slow'){
    pole(b,3.042,true)
    triangle(b,f,0,2.035,'slow')
    triangle(b,f,0,2.883,'walk')
  }else if(kind==='five'){
    pole(b,2.216);round(b,f,0,2.143,5,.34)
  }else if(kind==='ring'){
    pole(b,1.841);round(b,f,0,1.775,'ring',.427)
  }else if(kind==='cross'){
    crossing(b,f)
    b.post(0,0,2.819,3.641,.045,silver)
    b.cub(f,0,3.469,0,.512,.55,.266,0x232a2e,M.panel)
    b.cub(f,0,3.768,.11,.553,.041,.539,ink,M.metal)
    b.rod([0,3.47,.129],[0,3.47,.154],.208,0x5e4d24,24)
    for(let i=0;i<13;i++){
      const a=i*TAU/13
      b.ball(.157*Math.cos(a),3.47+.157*Math.sin(a),.162,.024,.024,.012,0xffb619,6,3,M.light)
    }
  }else if(kind==='fire'){
    b.post(0,0,-.12,2.51,.052,silver)
    b.box(0,2.057,0,1.617,.873,.066,silver,0,M.metal)
    b.box(0,2.057,.037,1.596,.858,.024,0x175597,0,M.panel)
    for(let i=0;i<2;i++)b.label(f,.212,2.173-i*.285,.057,.924,.218,i?'禁止占用':'消防车道',white,{size:34})
    b.rod([-.496,2.029,.046],[-.496,2.029,.072],.207,white,26)
    b.label(f,-.496,2.033,.081,.283,.292,'停',ink,{size:33})
    b.rod([-.629,2.174,.089],[-.356,1.892,.089],.017,red,6)
  }else{
    const stop=kind==='park'
    pole(b,stop?3.557:2.971)
    round(b,f,0,2.013,30)
    round(b,f,0,2.701,'horn')
    if(stop)round(b,f,0,3.39,'park')
  }
}

export function cameraArm(b,f,short){
  const y=short?5.871:6.653,d=short?.41:4.624
  b.cub(f,0,.113,0,.436,.24,.436,0xc1bfb3,M.rock)
  b.post(0,0,.22,y+.21,.109,white,12,.073,M.metal)
  for(let j=0;j<2;j++){
    b.cub(f,.163,2.824+j*.662,0,.207,.538,.347,0xe0e5e4,M.panel)
    b.cub(f,.173,2.832+j*.662,.177,.186,.476,.017,0xbbbebb,M.metal)
  }
  b.rod([.114,y,0],[-d,y,0],.059,white,9,.046,M.metal)
  if(!short)b.rod([.018,y+.734,0],[-d+.248,y,0],.017,silver,7,.015,M.metal)
  if(!short)b.post(0,0,y+.074,y+.792,.057,white)
  for(let x of (short?[-.337]:[-d+.202,-d*.47])){
    b.post(x,0,y-.244,y,.03,white)
    b.post(x,0,y-.283,y-.202,.122,white,12,.091,M.panel)
    b.ball(x,y-.307,0,.104,.114,.104,0x273448,12,6,M.windshield)
    b.ball(x,y-.353,.079,.035,.035,.035,0x43728b,8,5,M.glass)
  }
}

function sortingLabel(atlas,i){
  return atlas.draw('sort-bin:'+i,118,111,(c,w,h)=>{
    c.textAlign='center'
    c.lineCap='round';c.lineJoin='round'
    c.fillStyle=c.strokeStyle='#f1f1e7'
    c.lineWidth=4
    const line=(...a)=>{
      c.beginPath()
      for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
      c.stroke()
    }
    c.save();c.translate(w/2,36)
    if(i===1){
      for(let s of [-1,1]){
        line(-16*s,-12,16*s,12)
        for(let u of [-1,1]){c.beginPath();c.arc(s*u*16,u*12,3.1,0,Math.PI*2);c.fill()}
      }
    }else for(let j=0;j<3;j++){
      line(-23,11,-12,-8,-16,-8)
      line(-12,-8,-10,-3)
      if(i===0)line(-23,11,-12,11)
      else line(-23,11,-21,15,-9,15)
      c.rotate(TAU/3)
    }
    c.restore()
    c.font='bold 20px Microsoft YaHei'
    c.fillText(['其他垃圾','有害垃圾','可回收物'][i],59,81)
    c.font='bold 9px Arial'
    c.fillText(['RESIDUAL WASTE','HAZARDOUS WASTE','RECYCLABLES'][i],59,99)
  })
}

export function waste(b,f){
  // One open-sided folded-steel hood with three separate lift-out bins.
  // The grey, red and blue panels repeat on the pavement side.
  const dark=0x414447,edge=0x646564
  b.cub(f,0,.047,0,1.181,.095,.454,dark,M.metal)
  b.cub(f,0,1.172,0,1.185,.051,.484,dark,M.metal)
  for(let s of [-1,1]){
    b.cub(f,s*.589,.581,0,.028,1.114,.479,dark,M.metal)
    b.rod([s*.559,1.137,-.239],[s*.559,1.137,.239],.052,dark,10,.052,M.metal)
    b.cub(f,0,1.184,.233*s,1.175,.022,.013,edge,M.metal)
    const g=f.sub(.604*s,0,s*Math.PI/2)
    b.cub(g,0,.963,.002,.052,.153,.011,0x823334,M.panel)
    b.cub(g,0,.973,.009,.029,.057,.009,0xb95a4b,M.metal)
    for(let h of [.116,1.051])for(let x of [-.183,.183])
      b.cub(g,x,h,.005,.015,.015,.013,0x89898a,M.metal)
  }
  const colors=[0x474b50,0x9c3040,0x31559f]
  for(let i=0;i<3;i++){
    const x=(i-1)*.378
    b.cub(f,x,.433,0,.373,.769,.437,colors[i],M.paint)
    b.cub(f,x,.826,0,.372,.037,.451,edge,M.metal)
    b.cub(f,x,.842,0,.314,.012,.339,0x16191d,M.matte)
    for(let s of [-1,1]){
      const g=f.sub(x,0,s>0?0:Math.PI)
      b.face(g,0,.498,.221,.281,.275,0xffffff,M.sign,1,1,sortingLabel(b.atlas,i))
      b.cub(g,0,.736,.22,.121,.049,.012,dark,M.metal)
      b.cub(g,0,.738,.229,.099,.037,.005,0x232527,M.matte)
      b.cub(g,0,.762,.231,.124,.01,.016,0x858482,M.metal)
      b.cub(g,0,.078,.221,.355,.013,.014,edge,M.metal)
    }
  }
}

export function trafficSign(ctx,t,kind,angle=0){
    const {site}=ctx,R=site.southRide
    const f=t.sub(0,0,-Math.PI/2+angle),y=site.floor(...f())
    const camera=kind.startsWith('camera')
    const build=camera?(b,g)=>cameraArm(b,g,kind==='camera-short'):(b,g)=>icons(b,g,kind)
    place(ctx,'traffic-'+kind,f,kind==='ring'?.31:y,build,camera?182:132)
    if(kind!=='ring')R.furniture.push(site.pole(...f(),camera?.158:.083,'light',y+(camera?7.48:3.78)))
}

export function roadSigns(ctx){
  const {site}=ctx,R=site.southRide,{bridge,east,ring,south}=R
  const install=(...args)=>trafficSign(ctx,...args)
  const arm=bridge(40.45,6.753)
  place(ctx,'yield-arm',arm.sub(0,0,-Math.PI/2),site.floor(...arm()),suspended,145)
  install(bridge(39.116,6.867),'quiet')
  install(south(11.664,-5.971).sub(0,0,Math.PI/2),'camera-short')
  install(bridge(204.532,6.839),'slow',.031)
  install(bridge(216.773,7.362),'camera')
  install(ring(157,9.284),'ring',Math.PI/2)
  install(ring(-33,9.27),'ring',Math.PI/2)
  install(ring(-106,9.24),'ring',Math.PI/2)
  install(east(29.621,5.95),'park',-.073)
  install(east(57.522,10.612),'fire',-.94)
  install(east(77.685,5.748),'five')
  install(east(103.782,5.734),'cross')
  for(const [d,v] of [[224.92,5.773],[293.31,5.739],[366.32,5.683],[420.459,5.77],[482.318,8.271],[552.337,5.743]]){
    install(east(d,v),'cross')
  }
  install(east(161.22,11.313),'fire',-1.202)
  install(east(301.451,9.306),'fire',-1.203)
  install(east(555.177,10.397),'fire',-1.201)
  install(east(573.506,8.355),'five')
  install(east(693.226,5.693),'park')
  install(R.fieldRoad(19.521,6.393),'five')
  install(east(735.273,5.69),'camera')
  install(east(792.566,5.715),'camera-short')
  install(east(817.13,5.756),'slow')
  for(let d of [866.43,884.33])install(east(d,1.13),'ring',d>880?Math.PI:0)
  for(const t of [bridge(37.895,6.977),ring(69,22.992),east(122.297,5.737),
    east(180.748,5.77),east(276.38,5.744),east(362.51,5.746),east(464.448,8.246),
    east(488.53,8.238),east(549.02,7.996),east(620.46,5.728),east(725.843,8.293),
    east(770.46,-5.768),east(831.746,5.747)]){
    const y=site.floor(...t())
    const f=t.sub(0,0,Math.PI)
    place(ctx,'road-recycling',f,y,waste,89)
    R.furniture.push(site.block(...f(),1.206,.487,f.a,'prop',y+1.294))
  }
}
