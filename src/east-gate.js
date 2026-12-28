import {TAU} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {retracting} from './entrance.js'
import {fenceSpan,speedPad} from './road-marks.js'
import {E,checkpoint,readerLine,readerPitch} from './east-plan.js'
import {point,tile,steel,iron,blue,notice} from './east-props.js'

const champagne=0xb29873,edge=0xddceb4,dark=0x292e32
function booth(ctx){
  const {b,site}=ctx,f=E.sub(checkpoint,0)
  b.cub(f,0,.093,0,6.34,.192,1.694,0x887859,M.concrete)
  for(let side of [-1,1]){
    for(let k=0;k<19;k++)b.cub(f,(k-9)*.334,.095,.83*side,.335,.187,.064,k%2?0xe3af38:0x353238,M.paint)
    for(let k=-2;k<=2;k++)b.cub(f,3.146*side,.094,k*.326,.064,.185,.334,k%2?0xe3af38:0x353238,M.paint)
  }
  site.eastGate.island=site.block(...f(),6.38,1.717,f.a,'island',.196)
  site.block(...f(),2.172,1.47,f.a,'building',2.851)
  b.cub(f,0,.714,0,2.164,1.071,1.413,0x9b8668,M.metal)
  b.cub(f,0,1.912,0,2.037,1.38,1.309,0x454540,M.panel)
  b.cub(f,0,2.698,0,2.469,.206,1.718,champagne,M.metal)
  b.cub(f,0,2.807,0,2.511,.042,1.77,edge,M.metal)
  b.cub(f,0,2.59,0,2.326,.048,1.686,0x51473a,M.metal)
  for(let k=0;k<4;k++){
    const g=f.sub(0,0,k*Math.PI/2).sub(0,k%2?1.053:.685),w=k%2?1.389:2.097
    b.cub(g,0,.721,.039,w,.888,.074,k===1?0x9d8461:champagne,M.metal)
    b.cub(g,0,1.929,.005,w-.073,1.311,.047,0x46616b,M.curtainedGlass,k%2?1:2,1)
    for(let side of [-1,1]){
      b.cub(g,side*(w/2-.037),1.409,.036,.071,2.392,.103,edge,M.metal)
      b.cub(g,side*(w/2-.095),.712,.084,.024,.819,.016,0xbda98d,M.metal)
    }
    for(const y of [.25,1.18,1.248,2.52])b.cub(g,0,y,.061,w+.054,.046,.11,edge,M.metal)
    b.cub(g,0,1.212,.133,w+.058,.061,.273,champagne,M.metal)
    b.cub(g,0,1.92,.058,.041,1.307,.071,steel,M.metal)
    if(k===3){
      b.cub(g,.134,1.925,.112,.788,1.139,.022,0xe1a53a,M.canvas)
      notice(b,g,.221,2.164,.136,.223,.283)
    }else{
      b.cub(g,0,1.694,.067,w,.044,.073,champagne,M.metal)
      b.cub(g,0,2.458,.078,w-.166,.026,.049,0xffedc2,M.light)
    }
  }
  for(let s of [-1,1]){
    const u=checkpoint-2.432*s,v=s*.566
    b.cub(E,u,.662,v,.433,.961,.406,0xa48768,M.metal)
    b.cub(E,u,1.163,v,.464,.061,.436,edge,M.metal)
    b.cub(E,u,1.021,v,.46,.221,.218,iron,M.metal)
    b.cub(E,u+.817*s,.788,v,.212,1.233,.23,champagne,M.metal)
    b.cub(E,u+.817*s,1.364,v,.227,.133,.246,0x34363a)
    b.cub(E,u+.687*s,1.366,v,.035,.08,.152,0x9b2a23,M.light)
    site.block(...E(u,v),.452,.4,E.a,'island',1.2)
    site.eastGate.arms.push({u,v,s})
  }
  site.lights.push({x:f.x,z:f.z,r:8.3,y:2.71})
}
function sleeve(b,s){
  // A gathered cover over the two idle readers on the middle pedestal.
  const p=(i,j)=>{
    const t=i%16*TAU/16+j*.116,r=[.073,.14,.128,.152,.148,.128,.078][j]
    const ripple=.011*Math.sin(t*6+j*.83)+.009*Math.sin(t*3-j*1.1)
    return [(r+ripple)*Math.sin(t)+.019*Math.sin(j*.98*s),
      [1.089,1.165,1.265,1.415,1.662,1.745,1.781][j]+.016*Math.cos(t*3-.65*j),
      s*.488+(r*.81+ripple)*Math.cos(t)]
  }
  for(let i=0;i<16;i++){
    for(let j=0;j<6;j++)b.quad(p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1),0xcccac3,M.canvas)
    b.tri(p(i,6),p(i+1,6),[0,1.8,s*.488],0xd8d5ca,M.canvas)
  }
  b.post(0,s*.488,1.091,1.108,.09,0x82817c,11,.093,M.canvas)
}
function pedestal(b,f,wrapped){
  b.box(0,.041,0,.317,.082,1.614,iron)
  b.box(0,.171,0,.263,.267,1.571,steel,0,M.metal)
  b.box(0,.805,0,.279,.151,1.571,steel,0,M.metal)
  b.box(0,.516,0,.267,.455,.101,steel,0,M.metal)
  for(let s of [-1,1]){
    b.box(s*.13,.179,0,.024,.211,1.367,0x919797,0,M.metal)
    b.box(s*.141,.827,0,.014,.027,1.293,0x343b43)
    b.box(s*.142,.762,0,.017,.044,1.343,0xc6c7c3,0,M.metal)
    for(let v of [-.691,.691])b.box(s*.103,.477,v,.077,.787,.155,steel,0,M.metal)
    const q=f.sub(0,.801*s,s<0?Math.PI:0)
    b.cub(q,0,.469,0,.281,.819,.067,0xc4c4bf,M.metal)
    b.cub(q,0,.45,.04,.211,.741,.013,0x293870,M.paint)
    b.label(q,0,.475,.055,.128,.618,'人行自行车通道',0xffffff,{size:21,vert:true})
    // Rounded reader with a black face, raised lens and status strip.
    b.post(0,s*.486,.904,1.382,.039,iron,9,.036,M.metal)
    if(wrapped){
      sleeve(b,s)
      continue
    }
    b.cub(q,0,1.429,-.329,.218,.427,.129,0x666865,M.metal)
    b.ball(0,1.636,.472*s,.109,.114,.064,0x6c706e,12,6,M.metal)
    b.ball(0,1.249,.472*s,.108,.092,.062,0x6c706e,12,6,M.metal)
    b.cub(q,0,1.431,-.257,.187,.403,.017,0x17222a,M.pane)
    b.ball(0,1.634,.548*s,.094,.096,.014,dark,12,5)
    b.ball(0,1.637,.567*s,.035,.035,.015,iron,10,5,M.pane)
    b.cub(q,0,1.357,-.245,.146,.182,.023,0x34455a,M.pane)
    b.cub(q,0,1.53,-.246,.108,.016,.019,0x79c7b3,M.light)
    b.cub(q,0,.93,-.133,.17,.025,.081,0x68e7c7,M.light)
  }
  b.box(0,.888,0,.312,.078,1.673,0xd2d0c8,0,M.metal)
  b.box(0,.935,0,.177,.025,1.185,0x323938,0,M.pane)
}
function turnstiles(ctx){
  const {b,site}=ctx
  const pad=E.sub(32.35,-10.686)
  b.cub(pad,0,-.027,0,9.611,.23,4.872,0xc2bcb0,M.paving)
  site.platform(...pad(),9.611,4.872,pad.a,.088)
  const apron=E.sub(35.789,-10.783)
  site.plaza(...apron(),14.61,5.26,apron.a,'slab')
  for(let i=0;i<5;i++){
    const v=readerLine(i),g=E.sub(checkpoint,v,Math.PI/2)
    place(ctx,i===2?'east:covered':'east:reader',g,.088,(b,f)=>pedestal(b,f,i===2),119)
    site.block(...g(),.325,1.662,g.a,'prop',1.847)
    if(i<4){
      const center=v-readerPitch*.5
      site.eastGate.lanes.push(center)
      for(let j=0;j<3;j++)place(ctx,'traffic-cushion',E.sub(checkpoint-1.493,center+(j-1)*.521),.088,speedPad,96,.654,.771,.516,false)
    }
  }
  // Small folding shade over the northern service opening. No spanning
  // roof or oversized masonry gate across the street.
  const g=E.sub(checkpoint,-13.498)
  for(let s of [-1,1]){
    b.cub(g,s*1.878,1.378,0,.093,2.807,.091,steel,M.metal)
    site.pole(...g(s*1.878,0),.089,'prop',2.812)
    b.rod(point(g,s*1.878,2.206,0),point(g,s*1.878,2.522,2.873),.027,iron,7)
    b.rod(point(g,s*1.878,2.933,0),point(g,s*1.878,2.515,2.901),.033,steel,7)
  }
  b.cub(g,0,2.949,-.092,4.124,.163,.235,iron,M.metal)
  const p=(u,v)=>point(g,u,2.946-v*.147,v)
  for(let i=0;i<16;i++){
    const x=-2.072+i*.259
    b.quad(p(x,2.912),p(x+.259,2.912),p(x+.259,0),p(x,0),i%2?0xbdbdb8:0xc6c6c0,M.canvas)
    b.cub(g,x+.129,2.469,2.912,.257,.127,.045,0xa7a8a4,M.canvas)
    b.ball(...point(g,x+.129,2.411,2.919),.124,.054,.021,0x9b9c98,7,3,M.canvas)
  }
  const pillar=E.sub(32.762,-13.413,Math.PI/2)
  b.cub(pillar,0,1.584,0,.694,3.357,.67,tile,M.smallTile)
  b.cub(pillar,0,3.276,0,.771,.098,.755,0xaca69b,M.limestone)
  b.cub(pillar,0,.149,0,.731,.428,.702,0x938f84,M.granite)
  site.block(...pillar(),.712,.684,pillar.a,'prop',3.301)
  const q=pillar.sub(-.466,.218,-Math.PI/2)
  b.cub(q,0,2.512,0,.825,.596,.124,0x394044,M.metal)
  for(let s of [-1,1]){
    const f=q.sub(0,0,s<0?Math.PI:0)
    b.cub(f,0,2.582,.064,.781,.408,.028,0xd5a858,M.panel)
    b.cub(f,0,2.326,.067,.766,.159,.029,0x293656,M.panel)
    b.label(f,0,2.581,.083,.614,.193,'校卫队',0x9c2d2b,{size:22})
    b.label(f,0,2.331,.089,.696,.084,'南京邮电大学保卫处',0xe6e5d9,{size:15})
  }
  b.cub(pillar,0,1.745,.344,.366,.554,.041,blue,M.panel)
  b.label(pillar,0,1.593,.37,.316,.082,'监控区域',0xf4f2ec,{size:14})
  b.cub(pillar,0,1.833,.377,.21,.089,.026,0xdbe1e4)
  b.cub(pillar,-.109,1.824,.375,.038,.065,.033,0x383c41)
  b.cub(pillar,.049,1.751,.374,.028,.083,.023,steel)
  b.cub(g,0,2.925,.082,3.706,.058,.081,0xffefc5,M.light)
  site.lights.push({x:g.x,z:g.z,y:2.778,r:7.32})
}
function rails(ctx,start,end,v,striped=false){
  const run=end-start,n=Math.round(run/2.9),step=run/n
  for(let i=0;i<n;i++){
    const g=E.sub(start+(i+.5)*step,v)
    place(ctx,striped?'median-blue':'median-panel',g,0,(b,f)=>fenceSpan(b,f,striped),152,step/2.83)
  }
  ctx.site.eastGate.rails.push(ctx.site.block(...E((start+end)/2,v),run,.16,E.a,'divider',1))
}
function stopSign(ctx){
  const {b,site}=ctx,f=E.sub(27.648,-5.235,-Math.PI/2)
  for(let side of [-1,1]){
    b.cub(f,side*.469,.874,0,.033,1.74,.036,iron,M.metal)
    b.cub(f,side*.469,.049,0,.049,.068,.587,iron,M.metal)
  }
  b.cub(f,0,1.024,0,.961,1.411,.06,0xc55c34,M.panel)
  for(let [i,text] of ['校园专属','共享单车','校内绿色出行','请勿骑出校园'].entries()){
    b.label(f,0,1.508-i*.281,.042,i===3?.841:.756,i<2?.223:.153,text,0xfff4db,{size:26})
  }
  b.cub(f,0,.477,.043,.731,.019,.013,0xffe2ad)
  site.eastGate.rails.push(site.block(...f(),.97,.206,f.a,'prop',1.747))
}
function foldedGate(ctx){
  const {site,b}=ctx
  for(let side of [-1,1]){
    const g=E.sub(34.29,side*(side<0?5.252:5.438),-Math.PI/2)
    for(let i=-2;i<=2;i++)place(ctx,'east:folding',g.sub(i*.173,0),.008,retracting,98,.553,1.066,1)
    b.cub(g,-.42*side,.732,0,.187,1.365,.468,0x9a9d98,M.metal)
    for(let s of [-1,1]){
      b.cub(g,-.52*side,.639,s*.161,.036,.966,.036,iron)
      b.cub(g,-.52*side,.378*s+.528,0,.031,.032,.35,steel)
    }
    b.cub(g,-.527*side,1.185,0,.053,.283,.37,0x141e25)
    b.cub(g,-.56*side,1.173,0,.022,.101,.26,0xd42c1f,M.light)
    site.eastGate.rails.push(site.block(...g(),1.113,.469,g.a,'prop',1.462))
  }
  for(let x of [34.146,34.421])b.cub(E,x,.017,0,.023,.009,10.866,0x878880,M.metal)
}
export function eastGate(ctx){
  booth(ctx)
  turnstiles(ctx)
  rails(ctx,14.842,28.4,0)
  rails(ctx,34.82,39.3,0)
  rails(ctx,20.798,27.384,-4.697,true)
  rails(ctx,27.995,33.884,-4.711)
  rails(ctx,33.627,39.449,4.662,true)
  stopSign(ctx)
  foldedGate(ctx)
}
