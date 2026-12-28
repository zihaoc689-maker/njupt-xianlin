import {diningTwo} from './blocks.js'
import {meiBoard} from './meilan-board.js'
import {linkCourt} from './mei-end.js'
import {dist,middle,frame,rng} from './math.js'
import {M} from './mesh.js'
import {border,topiary} from './topiary.js'
import {sharedCycle,serviceTrike,cone} from './shared-cycles.js'
import {routeLamp} from './route-light.js'
import {electricBike} from './electric-bike.js'
import {parkedRoadBike} from './road-bike.js'
import {parkedCar} from './coachwork.js'
import {shopLight} from './arcade-light.js'
import {windblown,leaves} from './roadside.js'
import {place} from './details.js'
import {curbing} from './service-garden.js'
import {point,alloy,whiteTile} from './route-facade.js'

const grey=0x7a8284,blue=0x26588b
function paved(ctx,g,w,d,ink=0xaeada8,mat=M.roadSlab,y=-.047){
  const {site}=ctx
  const shape=site.plaza(...g(),w,d,g.a,'slab')
  shape.draw=b=>b.floor(g.x,y,g.z,w,d,ink,g.a,mat)
  if(y!==-.047)site.platform(...g(),w,d,g.a,y)
}
function cycle(ctx,lane,f,id,style=0){
  const {site}=ctx,y=site.floor(...f())
  let body
  if(style)body=electricBike(ctx,f,y,id%4,.967)
  else{
    sharedCycle(ctx,f,y,.957,id)
    body=site.block(...f(),.503,1.61,f.a,'prop',y+1.142)
  }
  lane.parked.push(body)
}
function hazard(ctx,foot){
  // Stand the plate off the pole. At an oblique angle the zinc upright
  // used to run straight through the white bar of the no-entry disc.
  const g=foot.sub(0,.102)
  const {site,b}=ctx
  b.post(...foot(),-.064,.162,.293,0x272a2a,14,.222,M.metal)
  b.post(...foot(),.026,2.154,.047,alloy,10,.047,M.metal)
  b.post(...foot(),.153,.937,.074,0x2a3033,10,.074,M.metal)
  for(let y of [.375,.681])b.post(...foot(),y,y+.089,.077,0xe7bd4d,10,.077,M.paint)
  for(const y of [1.349,1.778,2.107]){
    b.cub(foot,0,y,.037,.198,.056,.098,grey,M.metal)
    b.post(...foot(),y-.023,y+.026,.058,grey,10,.058,M.metal)
  }
  b.rod(point(g,0,1.914,-.061),point(g,0,1.914,.011),.412,whiteTile,32,.412,M.metal)
  b.rod(point(g,0,1.914,.012),point(g,0,1.914,.026),.384,0xcd181b,32,.384,M.paint)
  b.face(g,0,1.914,.029,.578,.129,whiteTile,M.paint)
  b.cub(g,0,1.336,.023,.682,.312,.053,blue,M.panel)
  b.label(g,0,1.337,.052,.601,.18,'禁止驶入',whiteTile,{size:24})
  site.pole(...foot(),.293,'prop',2.367)
}
function gardenLamp(ctx,f){
  const {site,b}=ctx
  const y=site.floor(...f())
  b.post(...f(),y,4.611,.062,0xa9a9a4,12,.046,M.metal)
  b.post(...f(),y,.583,.128,grey,12,.111,M.metal)
  b.post(...f(),4.571,4.758,.077,grey,8,.134,M.metal)
  b.post(...f(),4.72,5.183,.124,0xfff6dc,8,.371,M.lightBox)
  b.post(...f(),5.175,5.219,.422,0x465357,8,.423,M.metal)
  b.post(...f(),5.211,5.347,.391,grey,8,.077,M.metal)
  site.pole(...f(),.126,'light',5.359)
  site.lights.push({x:f.x,z:f.z,y:4.968,r:7.7})
  shopLight(site,f,.2,9.737,9.737,[.142,.18,.213])
}
function cover(ctx,q,y){
  const {b}=ctx
  b.post(...q(),y-.061,y+.013,.337,0x383d40,32,.337,M.metal)
  b.post(...q(),y+.012,y+.021,.299,0x6a6560,32,.299,M.metal)
  for(let i=-4;i<=4;i++){
    const w=Math.sqrt(.261**2-(i*.051)**2)
    b.cub(q,0,y+.026,i*.051,2*w,.014,.012,0x444744,M.metal)
  }
  for(let s of [-1,1])b.cub(q,.26*s,y+.026,0,.031,.014,.088,0x1e2123,M.metal)
}

// A second row behind the two striped cones faces Ding Shan South Road.
// Leave the gap by the little garden lamp open for the canteen side door.
function lanBays(ctx,lane){
  const {site,b}=ctx,g=lane.g,r=rng(33984)
  const apron=g.sub(-13.695,-18.73)
  paved(ctx,apron,3.775,11.083,0x8d877e,M.herringbone,-.052)
  const other=g.sub(-13.325,-28.439)
  paved(ctx,other,3.918,5.809,0x8c877e,M.herringbone,-.056)
  for(const [i,[u,v,id]] of [[-13.89,-19.361,1],[-13.021,-20.188,0],
    [-13.697,-21.221,0],[-13.541,-21.937,1],[-13.052,-22.613,6],[-14.23,-23.551,0],
    [-13.571,-26.329,0],[-13.941,-27.072,0],[-13.477,-27.986,1],
    [-13.36,-28.752,4],[-14.243,-29.766,1],[-13.244,-30.416,7]].entries()){
    cycle(ctx,lane,g.sub(u,v,(i%3?1:-1)*Math.PI/2+r(-.21,.13)),id,i===8||i===11)
  }
  for(const v of [-21.636,-23.39]){
    const f=g.sub(-15.342,v,r(-.16,.19))
    site.southRide.furniture.push(cone(ctx,f,-.05))
  }
  routeLamp(ctx,g.sub(-15.013,-18.322,-1.894),-1,-.049,true)
  const sign=g.sub(-15.177,-24.722,-.708)
  b.post(...sign(),-.146,2.394,.044,alloy,10,.044,M.metal)
  b.post(...sign(),-.127,.381,.085,grey,10,.079,M.metal)
  b.cub(sign,0,2.243,.044,1.492,.467,.071,alloy,M.metal)
  for(const s of [-1,1]){
    const f=sign.sub(0,.044,Math.PI*(s>0?0:1))
    b.cub(f,0,2.243,.069,1.476,.441,.039,0x214689,M.panel)
    b.label(f,0,2.299,.09,1.051,.206,'鼎山南路',whiteTile,{size:27,space:.167})
    b.label(f,0,2.134,.091,1.063,.082,'DINGSHAN S. RD.',whiteTile,{size:16,space:.064})
  }
  site.southRide.furniture.push(site.pole(...sign(),.091,'prop',2.484))
  border(ctx,g(-9.178,-22.51),g(-9.178,-17.29),-.072,.894,.977,'laurel')
  for(const [x,z,k] of [[-14.127,-25.094,1.316],[-9.392,-13.767,1.104],
    [-9.984,-8.812,1.053],[-9.693,-31.401,1.017],[-9.475,-25.097,1.223]])
    site.southRide.trees.push([...g(x,z),k,'camphor'])
  // A broad pool over the zebra and much weaker reflected light on
  // the car and the little raised island of herringbone brick.
  shopLight(site,g.sub(-23.822,5.672),2.831,10.527,9.592,[.332,.334,.233])
  shopLight(site,g.sub(-15.623,-20.547),3.957,8.744,9.132,[.077,.086,.075])
  shopLight(site,g.sub(-13.709,5.337),3.822,4.452,5.826,[.138,.124,.103])
}
function linkParking(ctx,L){
  const {site,b}=ctx,g=L.g
  const trike=g.sub(113.995,-.013,Math.PI+.084)
  paved(ctx,trike,1.888,3.618,0x87878a,M.roadSlab,-.041)
  L.parked.push(serviceTrike(ctx,trike,-.041,false,true))
  for(let s of [-1,1]){
    b.cub(trike,s*.862,-.036,0,.074,.006,3.547,whiteTile,M.stripe)
    b.cub(trike,0,-.036,s*1.743,1.717,.006,.077,whiteTile,M.stripe)
  }
  const bay=g.sub(120.49,.598)
  paved(ctx,bay,2.789,6.188,0x8f887e,M.paving,-.048)
  for(const [i,z] of [-2.238,-1.09,-.371,.422,1.887].entries())
    cycle(ctx,L,bay.sub(-.109+(i%2)*.276,z,i%3?1.531:-1.747),[6,8,7,1,0][i])
  gardenLamp(ctx,bay.sub(.078,2.779))
  const guide=bay.sub(1.543,2.053,-2.45)
  b.cub(guide,0,.169,0,.664,.483,.369,0x9b9a91,M.granite)
  b.cub(guide,0,1.344,0,.658,2.286,.164,0x254791,M.panel)
  for(let [i,name] of ['梅苑','兰苑','鼎山东路','南一食堂'].entries()){
    const y=2.098-i*.432
    b.label(guide,0,y,.085,.517,.157,name,whiteTile,{size:22,space:.064})
    b.cub(guide,0,y-.193,.086,.526,.012,.013,whiteTile,M.paint)
  }
  site.southRide.furniture.push(site.block(...guide(),.67,.384,guide.a,'prop',2.496))
  const h=site.southRide.arcades[1].g
  border(ctx,h(-7.151,-2.892),h(-7.151,-.937),-.098,1.019,1.348,'laurel')
  border(ctx,g(100.374,-6.833),g(106.072,-9.05),-.093,.916,1.047,'privet')
  for(const [u,v] of [[110.739,-10.615],[119.762,12.903],[124.396,14.147],[113.181,13.543]])
    site.southRide.trees.push([...g(u,v),.973,'camphor'])
}

// The short stamped-earth trail in front of Lan is interrupted by a
// transverse row of five small stones and turns onto the longer flags.
// Give the player the same sloping tread planes as the visible top faces.
function steppingStones(ctx,g){
  const {b,site}=ctx,r=rng(80151)
  const soil=g.sub(-13.83,.327)
  const lot=site.plaza(...soil(),4.56,7.938,soil.a,'gravel')
  lot.draw=b=>b.floor(soil.x,-.057,soil.z,4.56,7.938,0x62543e,soil.a,M.footworn,
    [-16.11,4.296,-11.55,4.296,-11.55,-3.642,-16.11,-3.642])
  const flags=[]
  function flag(q,w,d,h,ink){
    const a=w/2,c=d/2,s=r(-.027,.029),t=r(-.035,.037)
    // Keep even the low corner above the zero-height terrain reference
    // or floor() would return the path beneath it for a single stride.
    h=Math.max(h,.004+a*Math.abs(s)+c*Math.abs(t))
    const y=(x,z)=>h+s*x+t*z
    const bed=(x,z)=>y(...q.local(x,z))
    const cap=site.platform(...q(),w,d,q.a,h,h,0,bed)
    flags.push(cap)
    const chip=()=>r(.012,.065)
    const ring=[[-a+chip(),c],[a-chip(),c],[a,c-chip()],[a,-c+chip()],
      [a-chip(),-c],[-a+chip(),-c],[-a,-c+chip()],[-a,c-chip()]]
    const top=([x,z])=>point(q,x*.968,y(x*.968,z*.968),z*.968)
    const edge=([x,z],drop)=>point(q,x,y(x,z)-drop,z)
    const mid=point(q,0,h,0)
    for(let j=0;j<8;j++){
      const p=ring[j],v=ring[(j+1)%8],u=top(p),k=top(v)
      const a=edge(p,.014),c=edge(v,.014)
      b.tri(mid,u,k,ink,M.trailStone,1,[.5,.5,p[0]/w+.5,p[1]/d+.5,v[0]/w+.5,v[1]/d+.5])
      b.quad(a,c,k,u,ink,M.granite,undefined,.897)
      b.quad(edge(p,.203),edge(v,.203),c,a,0x6b665c,M.oldSteps,undefined,.678)
    }
  }
  const first=g.sub(-13.972,-.074,.247)
  for(const [i,level] of [.009,.028,.017,.055,.083].entries()){
    const q=first.sub(r(-.054,.041),.47*(i-2),r(-.068,.053))
    flag(q,.614,.432,level,[0x827963,0x9a9280,0x938c7c,0xaa9e89,0x908a7c][i])
    if(i===4){
      for(const side of [-1,1]){
        b.cub(q,side*.239,level+.006,0,.016,.005,.344,0x625a4a,M.metal)
        b.cub(q,0,level+.006,side*.168,.481,.005,.012,0x625a4a,M.metal)
      }
    }
  }
  for(const [x,z,a,w,d,h,ink] of [
    [-13.262,-.213,.112,.649,.90,.072,0xa49a87],[-12.622,-.306,.167,.569,.85,.041,0x928a79],
    [-11.953,-.421,.093,.723,.806,.061,0x988f80],[-11.186,-.456,-.013,.751,.758,.037,0xb2a99b],
    [-10.471,-.451,.015,.635,.763,.006,0xada798],
    [-15.633,2.614,.012,.691,.931,.007,0x8d8376],[-14.891,2.608,-.083,.677,.937,.048,0x9c9283],
    [-14.15,2.579,.088,.69,.916,.043,0x908578],[-12.669,2.316,-.082,.563,.649,.012,0x867f76],
    [-11.938,1.071,.164,.491,.645,.021,0x9b907c],[-13.357,1.761,.161,.537,.571,.044,0x898273]
  ])flag(g.sub(x,z,a),w,d,h,ink)
  site.lanFlags=flags
  const lids=[g.sub(-15.81,1.033,.801),g.sub(-14.943,1.694,-.25)]
  for(let [i,p] of lids.entries()){
    const h=i?.016:.008
    cover(ctx,p,h-.032)
    site.platform(...p(),.675,.675,p.a,h,h,0,(x,z)=>dist([x,z],p())<.337?h:-.057)
  }
  // Fit the curled leaves to the pitched stones instead of suspending a
  // horizontal layer at the height of the tallest slab.
  for(let i=0;i<191;i++){
    const q=g.sub(r(-16.072,-11.758),r(-3.535,4.187),r(-3.141,3.141))
    if(lids.some(a=>dist(a(),q())<.38))continue
    const slab=flags.find(a=>Math.abs((q.x-a.x)*a.c-(q.z-a.z)*a.s)<a.w+.045&&
      Math.abs((q.x-a.x)*a.s+(q.z-a.z)*a.c)<a.d+.045)
    if(slab&&r()<.786)continue
    const y=slab?slab.profile(q.x,q.z):-.057
    windblown(ctx,q,y+.003,i,r(.267,.897))
  }
}

// The white car in the night footage is seen from behind. Park parallel
// to the road, between the pedestrian strip and the clipped hedge. The
// arced end of the bay opens onto brick paving around a camphor tree.
function cornerParking(ctx,lane){
  const {b,site}=ctx,g=lane.g
  const turn=g.sub(-14.63,-1.503)
  const bay=g.sub(-14.726,-7.788)
  paved(ctx,bay,2.363,10.521,0x777779,M.asphalt,-.047)
  const white=g.sub(-14.781,-5.136,Math.PI+.015)
  const silver=g.sub(-14.729,-10.362,Math.PI-.041)
  lane.parked.push(parkedCar(ctx,white,-.047,0),parkedCar(ctx,silver,-.047,2))
  for(let u of [-.105,5.177,-5.196])b.cub(bay,.058,-.043,u,1.974,.005,.066,0xe9e4d3,M.wornPaint)
  const kerb=-13.567
  curbing(b,g(kerb,-12.927),g(kerb,-3.155),.049,.132)
  const centre=point(turn,0,.032,0)
  for(let i=0;i<6;i++){
    const at=j=>turn(-1.207*Math.cos(j*Math.PI/12),-1.171*Math.sin(j*Math.PI/12))
    const a=at(i),d=at(i+1)
    b.tri(centre,[d[0],.032,d[1]],[a[0],.032,a[1]],0x929088,M.herringbone)
    curbing(b,a,d,.051,.138)
  }
  curbing(b,turn(0,-1.171),g(-13.991,-2.674),.051,.138)
  curbing(b,g(-13.991,-2.674),g(kerb,-3.155),.051,.138)
  const base=g.sub(-15.231,-1.148)
  paved(ctx,base,1.207,.729,0x928e86,M.herringbone,.032)
  site.platform(...turn(-.6,-.6),1.2,1.2,g.a,.032,.032,0,(x,z)=>
    Math.hypot(...turn.local(x,z))<1.178?.032:-.057)
  hazard(ctx,g.sub(-14.795,-2.185,-.184))
  gardenLamp(ctx,g.sub(-12.488,-5.147))
  // Short brick return, one open tree well and a round drainage grate.
  const pad=g.sub(-13.346,5.74)
  paved(ctx,pad,5.18,3.518,0x858279,M.herringbone,.023)
  paved(ctx,g.sub(-15.077,3.611),1.776,1.273,0x867f77,M.herringbone,.024)
  curbing(b,g(-15.914,3.074),g(-15.914,7.373),.065,.134)
  curbing(b,g(-15.901,3.068),g(-12.874,3.068),.067,.128)
  curbing(b,g(-12.874,3.068),g(-12.25,3.982),.067,.128)
  const tree=g.sub(-14.653,4.482)
  b.cub(tree,0,.021,0,1.15,.038,1.113,0x594a3c,M.gravel)
  for(const s of [-1,1]){
    b.cub(tree,0,.043,.562*s,1.203,.064,.086,0xa09786,M.granite)
    b.cub(tree,.585*s,.043,0,.082,.064,1.059,0x928b7c,M.granite)
  }
  site.lanBeds=[[...tree(),1.173,'camphor']]
  cover(ctx,g.sub(-14.536,3.448,.027),.021)
  for(const [i,x] of [-14.526,-13.679,-12.832,-11.984,-11.137].entries()){
    const q=g.sub(x,6.374+(i%2)*.112,-.084+Math.sin(i*3.74)*.126)
    cycle(ctx,lane,q,[6,1,1,0,5][i],i===4)
  }
  for(let [i,v] of [-10.991,-10.266,-9.453,-8.722,-7.953,-7.186,-6.366].entries()){
    const f=g.sub(-11.715,v,Math.PI*.5+.109*Math.cos(i*1.77))
    cycle(ctx,lane,f,[1,1,0,4,5,1,0][i],i===3?1:0)
  }
  border(ctx,g(-13.089,-11.638),g(-13.089,-3.421),-.092,.573,1.548,'privet')
  border(ctx,g(-12.756,-11.724),g(-10.146,-11.724),-.103,.613,.812,'privet')
}

function takeawayCorner(ctx,L){
  const {site,b}=ctx,{g}=L
  // The desire line across the worn verge starts beyond the curb ramp
  // and ends in the pavers under the projecting fast-food awning.
  const r=rng(6439)
  const apron=g.sub(-9.86,-.954)
  paved(ctx,apron,3.724,10.639,0xbebcb1,M.paving)
  steppingStones(ctx,g)
  paved(ctx,g.sub(-11.528,-8.661),2.591,5.713,0x85847d,M.herringbone)
  cornerParking(ctx,L)
  // Two squared bushes behind the first bicycle row frame the shortcut.
  for(const [x,w,h] of [[-12.429,1.488,1.566],[-11.163,.926,1.472]]){
    const q=g.sub(x,-2.769,.118)
    topiary(ctx,q,-.122,w,1.121,h,'laurel')
    site.southRide.plantings.push(site.block(...q(),w,1.112,q.a,'hedge',h-.1))
  }
  // The low exposed blocks at the foot of the hedge.
  for(const [x,z,w,h] of [[-12.262,-1.744,.603,.281],[-11.866,-2.145,.413,.185]]){
    const q=g.sub(x,z,.124)
    b.cub(q,0,h/2-.114,0,w,h,.471,0x78695a,M.oldSteps)
    site.platform(...q(),w,.471,q.a,h-.114)
  }
  gardenLamp(ctx,g.sub(-12.111,-12.534))
  for(let j=0;j<3;j++){
    const f=g.sub(-10.296,-13.66-j*3.991)
    paved(ctx,f,4.156,4.053,0xbdbbb0,M.roadSlab,-.044)
  }
  for(let i=0;i<5;i++){
    const f=g.sub(-13.216,-14.547-i*.938,r(-.122,.135)+Math.PI/2)
    cycle(ctx,L,f,[0,5,0,2,0][i],i===3?1:0)
  }
  for(let [x,z] of [[-10.374,-2.136],[-11.053,3.261],[-9.167,-5.717],[-7.078,6.359]]){
    site.southRide.trees.push([...g(x,z),.871+r(-.043,.29),'camphor'])
  }
  for(const [x,z,size] of [[-13.729,-1.819,.811],[-12.398,1.673,.842]])
    site.lanBeds.push([...g(x,z),size,'camphor'])
  gardenLamp(ctx,g.sub(-10.153,7.123))
  lanBays(ctx,L)
  secondVerge(ctx,L)
  shopLight(site,g.sub(-14.953,2.7),1.441,8.551,7.756,[.073,.087,.086])
}


// From the crossing the second canteen is seen end-on through a row
// of camphor trees, parked bikes and a white bracket below the lamp.
function secondVerge(ctx,lane){
  const {site,b}=ctx,p=diningTwo.sub(50.08,0,Math.PI/2).sub(-7.77,0)
  // Follow the kerb (v=2.966 + .013*u). The tactile strip through
  // the centre of this sidewalk is the continuous accessible route.
  const verge=u=>2.491+.013*u
  for(const [u,w] of [[-16.647,.895],[-11.872,.927],[-6.324,1.036],[5.337,1.091],[13.762,1.168]]){
    const q=p.sub(u,verge(u),-.013)
    site.lanBeds.push([...q(),w,'camphor'])
    b.cub(q,0,.079,0,1.112,.034,.751,0x544c3b,M.gravel)
    for(const s of [-1,1]){
      b.cub(q,0,.091,s*.387,1.197,.049,.054,0x968c7c,M.granite)
      b.cub(q,s*.571,.091,0,.055,.049,.734,0xad9e8d,M.granite)
    }
  }
  for(const [j,u] of [-15.16,-13.302,-10.202,-8.321,7.204,9.102,11.221,15.669,17.497].entries())
    cycle(ctx,lane,p.sub(u,verge(u),(j%3===1?-1:1)*1.562+.109*Math.sin(3.765*j)),[0,2,1,1,8,6,0,2,1][j],+(j===3))
  const lamp=p.sub(-4.318,verge(-4.318))
  gardenLamp(ctx,lamp)
  b.cub(lamp,.623,3.708,.015,1.341,.081,.073,whiteTile,M.metal)
  b.post(...lamp(1.205,.017),3.71,3.894,.038,alloy,8,.052,M.metal)
  b.ball(...point(lamp,1.208,3.938,.012),.083,.086,.093,0xe6ebe9,10,5,M.metal)
  for(const y of [3.665,3.766])b.post(...lamp(),y,y+.028,.076,0x535551,8,.076,M.metal)
  for(const x of [-8.543,8.113]){
    const q=p.sub(x,.34)
    b.cub(q,0,.37,0,.561,.583,.293,0x626257,M.metal)
    b.cub(q,0,.673,0,.602,.048,.345,0x878c84,M.metal)
    for(const s of [-1,1])b.cub(q,s*.218,.403,.158,.024,.457,.036,alloy,M.metal)
    b.cub(q,0,.49,.165,.294,.121,.016,0x8e573a,M.panel)
    b.label(q,0,.493,.181,.242,.086,'注意安全',whiteTile,{size:17})
    site.southRide.furniture.push(site.block(...q(),.583,.312,q.a,'prop',.686))
  }
}

function middleLink(ctx,L,E){
  const {site}=ctx,g=L.g,h=E.g
  const p=g(97.631,2.562),q=g(117.065,-4.971),f=middle(p,q),len=dist(p,q)
  site.southRide.arcadeLink=f
  // The clipped hedge is on the street side. The building side opens
  // onto the cross aisle and the parking next to the 5G booth.
  paved(ctx,f,len+.347,5.128,0xaaa8a3,M.roadSlab)
  border(ctx,f(-len/2+1.647,2.582),f(len/2-6.922,2.582),-.072,.816,1.222,'laurel')
  linkCourt(ctx,L,E,f)
  const end=middle(q,h(-6.539,1.91))
  paved(ctx,end,6.732,5.364,0xb6b3a9,M.roadSlab,-.044)
  for(let s of [-1,1]){
    const offset=s<0?-.524:4.396
    border(ctx,h(s<0?-8.76:-9.437,offset),h(-5.825,offset),-.074,.742,1.53,'privet')
  }
  const rack=g.sub(111.307,2.135)
  paved(ctx,rack,7.066,3.473,0xa8a5a0,M.herringbone)
  for(let [i,x] of [-2.715,-1.828,.492,1.198,2.077].entries())cycle(ctx,L,rack.sub(x,.57,-.299+i*.097),[1,6,9,7,0][i])
  for(let [x,z] of [[102.131,5.389],[107.727,3.896]])site.southRide.trees.push([...g(x,z),.946,'camphor'])
  gardenLamp(ctx,g.sub(114.781,-.426))
  linkParking(ctx,L)
  shopLight(site,f.sub(-2.021,-.572),7.101,6.237,5.539,[.044,.042,.038])
  // The shaded approach looks straight into a brightly lit portico.
  shopLight(site,h.sub(-6.671,.864),2.61,3.816,4.595,[.062,.058,.067])
  // Spill from the end of the lit canopy projects the group's long
  // shadows down the unlit approach, before the overhead lamps take over.
  shopLight(site,h.sub(.308,1.887,-Math.PI/2),2.894,2.741,10.54,[.772,.742,.671])
  shopLight(site,h.sub(1.557,1.959,-Math.PI/2),2.369,2.457,12.159,[1.038,.962,.853])
}

function meiExit(ctx,E){
  const {site,b}=ctx,g=E.g
  // The long red notice case is beyond the crosswalk, facing back
  // towards the lit shop row, with bikes parked below the notices.
  const face=frame(...g(118.341,-4.171))
  const head=face.sub(0,0,Math.PI)
  meiBoard(ctx,head)
  paved(ctx,head.sub(-1.766,1.821),21.628,4.221,0x99978f,M.paving)
  // The last blue step-through sits between two light scooters. The
  // final one, with a floral quilt, projects past the edge of the sign.
  for(const [x,v,a,id,wrap,caseOn] of [
    [-11.584,1.222,-.061,0,0,2],[-10.691,1.01,.212,1,2],[-9.804,1.09,-.074,2],
    [-8.753,1.11,-.463,1,0,1],[-7.386,1.16,1.336,0,1],[-5.686,1.12,.095,3],
    [-4.805,1.102,-.273,1,0,1],[-3.76,1.147,.116,0,3],[-2.723,1.071,-.263,1,0,1],
    [-1.496,1.112,.48,2,2], [.359,1.031,1.421,0],[2.219,1.168,1.391,0,1],
    [4.763,1.086,1.521,4],[7.002,1.056,-1.296,0,2,2]
  ]){
    const q=head.sub(x,v,a)
    E.parked.push(electricBike(ctx,q,site.floor(...q()),id,.979,wrap,caseOn))
  }
  cycle(ctx,E,head.sub(-.779,1.997,2.548),0)
  E.parked.push(parkedRoadBike(ctx,head.sub(-6.363,2.268,1.632),-.047,true))
  const tail=head.sub(7.422,-.277)
  b.post(...tail(),-.067,3.844,.046,0x689ac5,10,.039,M.paint)
  site.pole(...tail(),.066,'prop',3.844)
  border(ctx,head(6.581,-1.474),head(8.668,-1.474),-.101,.799,.94,'laurel')
  for(const [x,v] of [[-11.091,-2.234],[-3.119,-2.799],[6.082,-2.112],[6.312,-6.415]])
    site.southRide.trees.push([...head(x,v),1.106,'camphor'])
  const p=g(96.683,2.344),q=g(112.443,1.606),lane=middle(p,q),d=dist(p,q)
  paved(ctx,lane,d+.263,5.681,0xa7a69e,M.roadSlab)
  for(let s of [-1,1]){
    border(ctx,lane(-d/2+1.595,s*2.889),lane(d/2-3.114,s*2.889),-.103,.721,.879,'privet')
    for(let i=0;i<2;i++)site.southRide.trees.push([...lane(-4.978+6.489*i,s*(s>0?2.934:3.834)),.851+i*.106,'camphor'])
  }
  const walk=middle(g(112.716,1.564),g(119.858,7.174))
  paved(ctx,walk,11.554,5.276,0x9e9c94,M.roadSlab,-.044)
  gardenLamp(ctx,lane.sub(4.142,2.944))
  shopLight(site,lane,10.879,6.172,7.634,[.121,.116,.117])
  shopLight(site,walk,10.212,6.267,6.267,[.125,.119,.106])
}

export function meilanAprons(ctx,L,E){
  takeawayCorner(ctx,L)
  middleLink(ctx,L,E)
  meiExit(ctx,E)
  meiyuanTrees(ctx,E)
}

// Winter at the west face of Mei. The pavement bends across the arcade
// axis, so the planted verge is almost a wedge at the southern end.
// Stop short of the service stairs and leave a wide path in the portal.
function meiyuanTrees(ctx,E){
  const {b,site}=ctx,{g}=E,random=rng(7251)
  const inner=E.r+.492,y=-.021,orchard=site.southRide.orchard=[]
  function outer(u){
    let a=inner,d=13.77
    for(let j=0;j<14;j++){
      const k=.5*(a+d),[x,z]=g(u,k)
      if(site.roads.at(x,z).some(seg=>seg.road===site.meilanWalk&&site.fromEdge(x,z,seg)<.177))d=k
      else a=k
    }
    return a
  }
  for(let [a,d,count] of [[-3.352,17.352,5],[21.554,28.714,2],[33.947,39.549,1],
    [50.346,56.352,1],[61.541,78.543,4],[83.796,94.032,2]]){
    const n=Math.ceil((d-a)/3.781)
    for(let i=0;i<n;i++){
      const l=a+(d-a)*i/n,r=a+(d-a)*(i+1)/n
      const start=outer(l),end=outer(r)
      b.quad(point(g,l,y,start),point(g,r,y,end),point(g,r,y,inner),point(g,l,y,inner),
        0x999554,M.winterSward,[l,start,r,end,r,inner,l,inner])
      curbing(b,g(l,start),g(r,end),.004,.091)
      const width=(start+end)/2-inner
      site.platform(...g((l+r)/2,inner+width/2),r-l,width,g.a,y)
    }
    curbing(b,g(a,inner),g(d,inner),.002,.076)
    for(const u of [a,d])curbing(b,g(u,inner+.042),g(u,outer(u)-.048),.003,.092)
    for(let i=0;i<count;i++){
      const u=a+(d-a)*(i+.5)/count+random(-.143,.144)
      const v=inner+(outer(u)-inner)*(i%2?.641:.389)
      const size=random(.844,1.061)
      orchard.push([...g(u,v),size,i%3?'plum':'cherry'])
    }
    for(let j=0;j<(d-a)*3.57;j++){
      const u=random(a+.422,d-.422),v=random(inner+.27,outer(u)-.334)
      const f=g.sub(u,v,random(-.551,.516)),i=j%4,k=random(.639,.991)
      place(ctx,'windfall-'+i,f,y+.003,b=>leaves(b,i),24,k,1,k,false)
    }
  }
  // A second staggered row across the footway, behind the last trees
  // by the bicycle bays. Keep the paths from the street unobstructed.
  for(let [u,v] of [[6.43,18.45],[11.39,18.54],[16.466,18.07],[26.273,17.58],
    [32.481,17.654],[37.472,17.395],[53.4,16.918],[58.647,16.348],
    [63.764,15.944],[69.082,15.536],[74.864,14.816],[80.124,14.12]]){
    const [x,z]=g(u,v)
    if(!site.roadAt(x,z,.79)&&!site.blocked(x,z,.91)&&site.floor(x,z)<-.055)
      orchard.push([x,z,random(.889,1.058),u<33?'cherry':'plum'])
  }
}

