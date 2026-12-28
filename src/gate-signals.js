import {frame,TAU} from './math.js'
import {wenyuan as w,streetProfile} from './perimeter.js'
import {place} from './details.js'
import {M} from './mesh.js'
import {point} from './route-facade.js'
import {round} from './route-signs.js'
import {topiary} from './topiary.js'

const silver=0xb6babd,metal=0x899495,alloy=0xd9dad5,dark=0x262b30,black=0x141c22
const blue=0x2868af,white=0xf5f7f5,amber=0xefba35
const {far}=streetProfile
function lantern(b,g,u,y,k,timer=false,r=.337){
  const A=timer?.862:r,B=timer?.762:r,x=k*2
  const uv=[x,0,x+1,0,x+1,1,x,1]
  b.face(g,u,y,.322,A,B,black,M.signal,1,1,uv)
  if(timer){
    b.cub(g,u,y+.467,.327,1.078,.042,.463,black,M.metal)
    b.cub(g,u,y,.229,1.081,.16,.156,dark,M.metal)
    b.cub(g,u,y,.266,1.057,.937,.091,black,M.metal)
    return
  }
  const p=(i,z,d=1)=>point(g,u+.55*A*Math.cos(i*Math.PI/12)*d,y+.55*A*Math.sin(i*Math.PI/12)*d,z)
  b.rod(point(g,u,y,.262),point(g,u,y,.31),A*.563,black,18,A*.568,M.matte)
  for(let i=-1;i<=12;i++){
    const depth=t=>.469+.068*Math.sin(t*Math.PI/12)
    b.quad(p(i,.288),p(i+1,.288),p(i+1,depth(i+1),.986),p(i,depth(i),.986),0x161c23,M.matte)
  }
}

function cabinet(b,g,x,h,cross=false,scale=1){
  const w=.504*scale,d=1.432*scale
  b.cub(g,x,h,.141,w+.076,d+.052,.083,0xc7c8bc,M.panel)
  b.cub(g,x,h,.201,w,d,.148,dark,M.metal)
  b.cub(g,x,h,.108,w*.762,d*.899,.157,metal,M.metal)
  for(let i=0;i<3;i++){
    const y=h+(.437-i*.437)*scale
    lantern(b,g,x,y,i+(cross?3:0),false,.343*scale)
  }
  for(let s of [-1,1]){
    b.cub(g,x+s*w*.314,h,.041,.054,d*.926,.043,0x717e85,M.metal)
    b.cub(g,x,h+s*d*.311,.023,w*.762,.066,.137,metal,M.metal)
  }
}

function foot(b,f){
  b.post(0,0,-.07,.083,.337,0x626768,12,.319,M.metal)
  b.post(0,0,.079,.144,.278,silver,12,.264,M.metal)
  b.post(0,0,.138,.676,.252,alloy,12,.174,M.metal)
  for(let j=0;j<8;j++){
    const g=f.sub(0,0,j*TAU/8)
    b.post(...g(.286,0),.072,.112,.028,0x7b7872,6,.026,M.metal)
    b.tri([0,.089,0],point(g,.296,.104,0),point(g,.206,.483,0),metal,M.metal)
  }
}

function cantilever(b,f,cross){
  foot(b,f)
  const y=6.178,span=cross?7.218:8.029
  b.post(0,0,.623,y+.343,.16,alloy,16,.122,M.metal)
  b.post(0,0,y+.312,y+.376,.144,silver,16,.127,M.panel)
  b.rod([0,y,0],[-span,y,0],.139,alloy,12,.082,M.metal)
  b.rod([-.077,y-.944,0],[-1.074,y,0],.076,alloy,10,.067,M.metal)
  for(let u of [-1.224,-1.153,-2.717,-3.946,-5.33]){
    b.rod([u-.023,y,0],[u+.023,y,0],.148,metal,10,.14,M.metal)
  }
  if(cross){
    cabinet(b,f,-5.277,y,true)
    cabinet(b,f,-4.713,y,true)
    lantern(b,f,-3.812,y,7,true)
    round(b,f,-1.474,y,'park',.431)
  }else{
    round(b,f,-7.527,y,40,.436)
    round(b,f,-6.471,y,'horn',.436)
    cabinet(b,f,-5.34,y)
    lantern(b,f,-4.081,y,6,true)
    round(b,f,-2.489,y,'park',.438)
  }
  b.cub(f,-.214,3.116,0,.084,.278,.139,metal,M.metal)
  b.cub(f,-.208,3.109,0,.094,.257,.133,0x7b8d96,M.metal)
  for(let y of [.726,2.462,4.711,5.191])b.post(0,0,y,y+.044,.167,silver,16,.167,M.metal)
  b.cub(f,-.17,1.3,0,.141,.561,.307,alloy,M.metal)
  b.cub(f,-.244,1.3,0,.018,.521,.269,metal,M.metal)
}

function splitSign(b,f){
  b.post(0,0,0,2.753,.062,silver,12,.057,M.metal)
  for(const h of [1.642,2.453]){
    b.rod([0,h,.064],[0,h,.115],.401,white,30,.399,M.panel)
    b.rod([0,h,.113],[0,h,.125],.371,blue,30,.368,M.panel)
  }
  b.rod([-.19,2.665,.139],[.103,2.315,.139],.032,white,7)
  b.tri([.158,2.267,.141],[.119,2.457,.141],[-.029,2.311,.141],white)
  const p=(x,y)=>[x,y+1.644,.142]
  for(let x of [-.181,.181])for(let i=0;i<14;i++){
    const a=j=>p(x+.103*Math.cos(j*TAU/14),-.094+.103*Math.sin(j*TAU/14))
    b.rod(a(i),a(i+1),.014,white,5)
  }
  for(let [a,q] of [[[-.18,-.094],[-.061,.065]],[[-.061,.065],[.127,.065]],[[.127,.065],[.18,-.094]],
    [[.126,.067],[.029,-.096]],[[.029,-.096],[-.18,-.094]],[[.029,-.096],[-.08,.118]],[[-.139,.118],[-.029,.118]],
    [[.139,.066],[.113,.162]],[[.113,.162],[.181,.162]]])b.rod(p(...a),p(...q),.013,white,6)
}

function pedestrian(b,g,cross){
  b.post(0,0,-.073,.071,.117,0x656b6b,10,.107,M.metal)
  b.post(0,0,.065,3.114,.054,silver,10,.043,M.metal)
  b.cub(g,0,2.632,.161,.34,.668,.187,dark,M.matte)
  b.cub(g,0,2.632,.241,.318,.628,.103,black,M.matte)
  b.cub(g,0,2.983,.309,.371,.039,.291,dark,M.metal)
  for(let k of [0,2])lantern(b,g,0,2.783-k*.152,k+(cross?3:0),false,.218)
  b.cub(g,0,1.132,.068,.131,.234,.092,0xfbc444,M.panel)
  b.rod([0,1.108,.092],[0,1.108,.132],.041,0x37393c,12,.039,M.metal)
  for(let j=0;j<3;j++)b.post(0,0,.248+.291*j,.363+.291*j,.055,blue,10,.055,M.paint)
}

function transitSign(b,f){
  foot(b,f)
  b.post(0,0,.651,3.84,.107,silver,14,.099,M.metal)
  for(let j=0;j<12;j++){
    const at=i=>[.639*(1-Math.cos(i*TAU/48)),3.84+.639*Math.sin(i*TAU/48),0]
    b.rod(at(j),at(j+1),.101,silver,12,.1,M.metal)
  }
  b.rod([.612,4.476,0],[3.583,4.476,0],.097,silver,12,.063,M.metal)
  b.post(0,0,1.988,2.787,.111,blue,16,.111,M.paint)
  b.post(0,0,2.132,2.232,.113,white,16,.113,M.paint)
  b.cub(f,1.969,3.844,0,2.851,1.212,.081,metal,M.metal)
  for(let y of [3.516,4.136])b.cub(f,1.969,y,-.062,2.799,.056,.087,alloy,M.metal)
  for(let u of [1.016,2.938]){
    b.cub(f,u,3.951,-.092,.064,1.074,.051,alloy,M.metal)
    b.cub(f,u,4.478,0,.078,.245,.236,metal,M.metal)
  }
  b.face(f,1.969,3.844,.049,2.842,1.204,white,M.panel)
  b.face(f,1.969,3.844,.055,2.779,1.144,blue,M.panel)
  const print=(u,y,w,h,t)=>b.label(f,u,y,.066,w,h,t,white,{size:46,space:.04,pad:.028,bold:700})
  print(2.037,4.047,1.014,.396,'地铁站')
  print(1.889,3.756,.723,.194,'Metro')
  print(1.935,3.487,.798,.236,'900m')
  b.face(f,1.038,3.844,.064,.697,.825,white,M.panel)
  b.face(f,1.038,3.844,.07,.643,.776,blue,M.panel)
  b.face(f,1.038,3.886,.073,.416,.466,white,M.panel)
  b.face(f,1.038,3.953,.078,.362,.169,blue,M.panel)
  for(let s of [-1,1]){
    const x=1.038+s*.116
    b.rod([x,3.739,.078],[x,3.739,.088],.035,blue,12,.035,M.panel)
    b.rod([x,3.677,.079],[x+s*.083,3.508,.082],.021,white,7)
  }
  b.face(f,2.914,3.911,.068,.465,.076,white,M.panel)
  b.tri([2.996,4.081,.069],[3.263,3.911,.069],[2.996,3.741,.069],white)
}

function mast(b,f){
  foot(b,f)
  b.post(0,0,.3,9.622,.157,alloy,14,.087,M.metal)
  b.post(0,0,9.622,9.782,.099,silver,14,.053,M.metal)
  for(let s of [-1,1]){
    const reach=s>0?3.568:2.647,h=s>0?9.228:8.456
    const p=u=>[s*reach*u,h+.618*(1-(1-u)**2),0]
    for(let i=0;i<8;i++)b.rod(p(i/8),p((i+1)/8),.067-i*.004,alloy,9,.063-i*.004,M.metal)
    b.ball(s*reach,h+.619,0,.562,.117,.14,metal,12,6,M.metal)
    b.cub(f,s*reach,h+.573,0,.872,.043,.327,0xf6e6c9,M.light)
    if(s<0)continue
    b.rod([.03,7.621,0],[5.949,7.751,0],.071,silver,10,.049,M.metal)
    b.rod([.03,6.561,0],[1.73,7.653,0],.048,alloy,9,.042,M.metal)
    for(let u of [2.221,5.769]){
      b.post(u,0,7.391,7.721,.042,alloy,10,.042,M.metal)
      b.ball(u,7.39,0,.149,.138,.149,0x38404a,11,6,M.windshield)
      b.post(u,0,7.383,7.519,.166,white,14,.103,M.metal)
      b.post(u,0,7.369,7.394,.167,metal,14,.167,M.metal)
    }
  }
}

export function gateSignals(ctx){
  const {site,b}=ctx,gate=site.southGate
  const locate=(key,f,y,body,rad,height,range=198)=>{
    place(ctx,'wenyuan:'+key,f,y,body,range)
    gate.fixtures.push(site.pole(...f(),rad,'light',y+height))
  }
  // The countdown on the west island faces arriving traffic. The two
  // heads on the school-side arm look straight across the junction.
  const across=(b,g)=>cantilever(b,g,true),along=(b,g)=>cantilever(b,g,false)
  for(let [a,d,v,side] of [[-91.773,-36.308,-7.969,-1],[34.772,84.657,18.346,1]]){
    const g=w((a+d)/2,v),len=d-a
    b.cub(g,0,.047,0,len,.249,1.445,0xbdb8ac,M.curb)
    b.cub(g,0,.167,0,len-.132,.047,1.241,0x746451,M.gravel)
    const head=g.sub(-side*len*.5,0)
    b.post(...head(),-.077,.175,.718,0xb9b5a9,21,.712,M.granite)
    gate.fixtures.push(site.block(...g(),len,1.449,g.a,'island',.166))
    for(let k=0;k<(len-3.785)/1.584;k++){
      const p=g.sub(-side*(len*.5-3.785-k*1.584),0)
      topiary(ctx,p,.137,1.998,1.364,.989,'laurel',true)
    }
    const f=g.sub(-side*(len*.5-1.963),0,-side*Math.PI*.5)
    locate('arm',f,.167,along,.216,6.71)
    locate('split',g.sub(-side*(len*.5-.254),0,-side*Math.PI*.5),.168,splitSign,.069,2.951)
    for(let i=0;i<7;i++){
      const p=g.sub(-side*(len*.5-1.179-i*1.344),-.599*side)
      b.post(...p(),.118,.443,.074,0xc6c2b5,9,.071,M.concrete)
      b.post(...p(),.336,.392,.076,white,9,.076,M.paint)
    }
  }
  locate('double',w(24.798,-15.698),-.056,across,.234,6.701)
  locate('double',w(-25.162,far+1.159).sub(0,0,Math.PI),.069,across,.234,6.701)
  locate('metro',w(8.092,far+.662).sub(0,0,-.873),.069,transitSign,.146,4.564)
  for(let t of gate.crossings){
    const s=Math.sign(t)
    const near=w(t+s*2.913,-14.623),opposite=w(t+s*2.913,far+1.487).sub(0,0,Math.PI)
    for(let f of [near,opposite]){
      if(site.blocked(...f(),.36)||site.roadAt(...f(),.309)||Math.abs(Math.abs(f.x)-28.8)<6.52&&f.z<127)continue
      locate('pedestrian',f,site.floor(...f()),(b,g)=>pedestrian(b,g,true),.082,3.151,112)
    }
  }
  for(let t of [-64.312,-32.543,27.127,55.513]){
    const g=w(t,far+1.288).sub(0,0,Math.PI/2)
    if(!site.blocked(...g(),.438)){
      locate('mast',g,.069,mast,.171,10.092)
      const [x,z]=g(3.512,0)
      site.lights.push({x,z,y:9.688,r:17.2})
    }
  }
}
