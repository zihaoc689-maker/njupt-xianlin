import {M} from './mesh.js'
import {arcadeProps} from './arcade-props.js'
import {TAU,rng} from './math.js'
import {point,alloy,whiteTile} from './route-facade.js'
import {place} from './details.js'
import {parkedRoadBike} from './road-bike.js'
import {electricBike} from './electric-bike.js'
import {sharedCycle,serviceTrike} from './shared-cycles.js'
import {pickupBays} from './pickup-bays.js'
import {porchY as y} from './meilan.js'
import {lanVerge} from './lan-verge.js'

const black=0x383a3b,ruby=0xc42b2e
// The square vents are apertures through the tiled wall, with individual
// deep blue reveals. A low, capped masonry rail continues past the screen.
function windScreen(ctx,lane,len,mei){
  const {site,b}=ctx,{g}=lane,v=lane.r-.332
  const a=-5.329,n=mei?9:7,w=(len-a)/n
  const spans=[[y,1.062],[1.461,2.296],[2.682,3.317],[3.715,4.621]]
  for(const [bottom,top] of spans)b.cub(g,(len+a)*.5,(bottom+top)*.5,v,len-a,top-bottom,.249,whiteTile,M.arcadeTile)
  for(let k=0;k<n;k++){
    const t=a+w*(k+.5)
    for(let i=1;i<4;i++){
      const lo=spans[i-1][1],hi=spans[i][0],mid=(hi+lo)*.5
      for(let s of [-1,1]){
        b.cub(g,t+s*(w+.396)/4,mid,v,(w-.396)/2,hi-lo,.249,whiteTile,M.arcadeTile)
        b.cub(g,t+s*.196,mid,v,.021,hi-lo,.252,0x284a84,M.ceramic)
        b.cub(g,t,mid+s*(hi-lo-.014)*.5,v,.392,.018,.25,0x2b518a,M.ceramic)
      }
    }
  }
  b.cub(g,(len+a)*.5,.424,v,len-a,.213,.29,0xb2b2a9,M.granite)
  site.block(...g((len+a)/2,v),len-a,.264,g.a,'wall',4.604)
  const end=len+(mei?5.212:5.049)
  b.cub(g,(len+end)/2,.695,v,end-len,.751,.249,whiteTile,M.arcadeTile)
  b.cub(g,(len+end)/2,1.079,v,end-len,.072,.319,0x9ea3a0,M.granite)
  b.rod(point(g,len,1.352,v),point(g,end,1.352,v),.064,alloy,12,.064,M.metal)
  for(let i=0;i<=4;i++)b.post(...g(len+(end-len)*i/4,v),1.103,1.347,.031,alloy,10,.031,M.metal)
  site.block(...g((len+end)*.5,v),end-len,.284,g.a,'wall',1.4)
  const inner=g.sub(-1.619,v-.148,Math.PI)
  b.cub(inner,0,1.89,0,.817,.378,.032,ruby,M.panel)
  b.label(inner,0,1.883,.02,.725,.271,'禁止停车',whiteTile,{size:27})
}

// At the end of the blue vent wall an aluminium stepladder is folded
// nearly flat. Its rails stop short of the parked bikes. The orange
// hinge caps and the curved top are visible above the handlebars.
function storedLadder(b){
  const rail=0xabb1ad,orange=0xf07c2f
  const pos=(x,h,k=0)=>[x,h,.071-.095*h/1.745+k*(.066-.037*h)]
  for(let s of [-1,1])for(let k of [0,1]){
    const x=.211*s
    b.rod(pos(x,.023,k),pos(x,1.734,k),.024,rail,8,.024,M.metal)
    b.rod(pos(x,0,k),pos(x,.083,k),.031,black,8,.03,M.matte)
    for(let h of [.13,.704,1.014,1.509]){
      const [u,v,w]=pos(x,h,k)
      b.box(u,v,w,.063,.032,.058,orange,0,M.paint)
    }
    b.rod(pos(x,1.427,k),pos(x,1.544,k),.026,orange,8,.026,M.paint)
  }
  for(let i=0;i<5;i++){
    const h=.236+.281*i,z=pos(0,h)[2]
    b.box(0,h,z,.396,.057,.088,rail,0,M.metal)
    b.box(0,h,z+.043,.369,.021,.012,0x454b48,0,M.metal)
  }
  const a=t=>[.211*Math.cos(t),1.731+.205*Math.sin(t),-.019]
  for(let i=0;i<12;i++)b.rod(a(i*Math.PI/12),a((i+1)*Math.PI/12),.025,orange,7,.026,M.paint)
  b.box(0,1.755,0,.367,.122,.033,orange,0,M.paint)
  for(let s of [-1,1])b.rod([s*.184,1.719,0],[s*.245,1.719,0],.048,orange,10,.049,M.metal)
}
function wallCamera(b,f){
  b.box(0,0,0,.08,.167,.137,whiteTile,0,M.metal)
  const axis=(u,h)=>[u,h,0]
  b.rod(axis(0,0),axis(-.231,.013),.018,alloy,8)
  b.ball(-.231,.01,0,.041,.041,.041,0x7c8287,9,4,M.metal)
  b.rod([-.229,.011,0],[-.284,-.038,-.01],.027,whiteTile,8)
  const p=t=>[-.282-.181*t,-.041-.115*t,-.005-.261*t]
  b.rod(p(-.201),p(.588),.088,0xe9ecee,12,.081,M.panel)
  b.rod(p(.593),p(.703),.075,0x272729,12,.069,M.metal)
  b.rod(p(.707),p(.717),.047,0x55555c,12,.048,M.clearcoat)
  b.rod(p(.723),p(.74),.021,0x24262c,9,.02,M.pane)
  b.ball(-.447,-.108,-.159,.011,.011,.011,0xbd2914,5,3,M.light)
}
function arcadeLintels(ctx,L,E){
  const {site,b}=ctx,g=L.g
  const ladder=g.sub(4.858,4.661,Math.PI)
  place(ctx,'lan:ladder',ladder,y,storedLadder,49)
  L.parked.push(site.block(...ladder(0,.06),.479,.212,g.a,'prop',y+1.95))
  for(const lane of [L,E]){
    const v=lane.r-.313,f=lane.g
    const length=lane.gate-5.107-lane.left-.28
    const step=length/Math.round(length/(lane===L?5.54:5.91))
    for(let j=0;j<4;j++){
      const x=lane.left+.28+j*step
      b.cub(f,x,4.371,v*.5+.451,.355,.514,v-.623,0xc6c3bd,M.concrete)
      b.cub(f,x,4.119,v*.5+.451,.372,.051,v-.608,whiteTile,M.panel)
      b.cub(f,x,4.506,v*.5+.451,.414,.072,v-.555,0xa9a6a0,M.panel)
      // Cable trunking and fixing straps in the shadow of the beam.
      b.cub(f,x,4.527,1.39,step+.02,.137,.117,0x807975,M.metal)
      b.cub(f,x-1.311,4.529,1.387,.031,.158,.152,alloy,M.metal)
      if(j===0||j===2){
        const k=f.sub(x-.048,v-.247,-Math.PI/2)
        place(ctx,'lan:cctv',k,3.773,wallCamera,54)
        b.cub(f,x,2.087,v-.218,.208,.103,.016,ruby,M.panel)
        b.label(f.sub(x,v-.227,Math.PI),0,2.089,.003,.177,.068,'禁停',whiteTile,{size:20})
      }
    }
    b.cub(f,-5.651,4.303,v*.5+.488,.146,.517,v-.568,whiteTile,M.arcadeTile)
    b.cub(f,-5.743,4.087,v*.5+.488,.061,.053,v-.561,alloy,M.metal)
    const entry=f.sub(-5.678,v+.57,-Math.PI/2)
    b.cub(entry,0,2.331,-.332,1.298,4.617,.393,whiteTile,M.arcadeTile)
    b.cub(entry,0,3.119,-.107,.841,.785,.092,0x718484,M.metal)
    b.face(entry,0,3.119,-.055,.797,.713,0x354549,M.louvre)
    b.cub(entry,0,2.694,-.062,.897,.068,.216,alloy,M.metal)
    b.cub(entry,0,.521,-.069,1.261,.386,.244,0x8c8e8d,M.granite)
    site.block(...entry(0,-.291),1.264,.428,entry.a,'wall',4.587)
  }
  // Public notices face the entrance at eye height between the darker
  // glazed units.
  const frame=g.sub(5.791,1.243)
  b.cub(frame,0,1.965,0,1.315,1.626,.114,0x817f78,M.metal)
  b.face(frame,0,1.966,.063,1.267,1.554,0xe1dfcc,M.canvas)
  b.face(frame,0,2.554,.066,1.254,.291,0x976849,M.panel)
  b.label(frame,0,2.554,.073,.876,.203,'服务公告',whiteTile,{size:31,space:.29})
  for(let j=0;j<3;j++)for(let i=0;i<8;i++){
    const w=i===7?.217:.33-.021*Math.cos(i*17+j*5)
    b.face(frame,(j-1)*.395-(.336-w)*.5,2.247-i*.105,.073,w,i?.022:.064,i?0x777163:0x79543c,M.paint)
  }
}

function fleet(ctx,lane,rows){
  for(const [x,v,id,sign=1,angle=.013,caseOn=false,quilt=false] of rows){
    const f=lane.g.sub(x,v,sign*Math.PI/2+angle)
    if(id>=10)lane.parked.push(parkedRoadBike(ctx,f,y,id===11))
    else if(id<4){
      lane.parked.push(electricBike(ctx,f,y,id,1,quilt===true?(id===1?2:1):quilt||0,caseOn?1:0))
    }else{
      sharedCycle(ctx,f,y,.946,id)
      lane.parked.push(ctx.site.block(...f(),.524,1.581,f.a,'prop',y+1.057))
    }
  }
}
function freight(ctx,lane){
  const q=lane.g.sub(-.493,3.448,-Math.PI/2)
  lane.parked.push(serviceTrike(ctx,q,y,false))
  const {b}=ctx
  for(const s of [-1,1]){
    const h=q.sub(s*.657,.668,s*Math.PI*.5)
    b.cub(h,0,y+.816,0,1.435,.123,.036,0xf1b532,M.paint)
    b.cub(h,0,y+.956,.019,1.135,.167,.066,0x9d2722,M.panel)
    b.label(h,0,y+.956,.058,.976,.148,'校园配送',0xffd563,{size:21})
    b.rod(point(h,-.596,y+1.258,.015),point(h,.616,y+1.258,.015),.032,0x5ab7d1,8,.032,M.paint)
    for(let k of [-1,1])b.post(...h(.596*k,.015),y+1.054,y+1.267,.033,0x5ab7d1,8,.033,M.paint)
  }
}


function water(b){
  for(let i=-2;i<=2;i++)for(let j of [-1,0,1]){
    const x=i*.099,z=j*.104
    b.post(x,z,.017,.234,.045,0xdce3e3,7,.045,M.ice)
    b.post(x,z,.068,.153,.046,0xa32927,7,.046,M.panel)
    b.post(x,z,.231,.278,.045,0xdfe7e8,7,.02,M.ice)
    b.post(x,z,.278,.295,.021,0xb33228,7,.021,M.paint)
  }
  b.box(0,.028,0,.509,.046,.329,0xcdd4da,0,M.canvas)
  b.box(0,.181,0,.504,.033,.32,0xf4eddf,0,M.canvas)
}
function packs(ctx,lane,u,v,cols,rows){
  const f=lane.g.sub(u,v)
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
    if(i===cols-1&&j>0&&j===rows-1)continue
    place(ctx,'shop-water',f.sub(.519*(i+.5-cols*.5),0),y+j*.299,water,37)
  }
  ctx.site.block(...f(),cols*.521,.339,f.a,'prop',y+.303*rows)
}
function trolley(b,f){
  const tube=(a,d,r=.014,c=alloy)=>b.rod(a,d,r,c,6,r,M.metal)
  for(let s of [-1,1]){
    const x=.236*s
    for(let h of [.164,.471,.823])tube([x,h,-.362],[x,h,.348],.018)
    tube([x,.159,-.347],[x,.822,-.381])
    tube([x,.158,.25],[x,.948,.471],.021)
    for(let i=0;i<=9;i++)tube([x,.462,i*.071-.312],[x,.827,i*.071-.339],.006)
    for(let i=0;i<5;i++)tube([x,.503+i*.064,-.355],[x,.503+i*.064,.347],.006)
    for(let z of [-.298,.267]){
      tube([x,.184,z],[x,.073,z])
      tube([x-.023,.072,z],[x+.023,.072,z],.069,black)
      tube([x-.026,.072,z],[x+.026,.072,z],.038,metal)
    }
  }
  for(let z of [-.353,.337]){
    for(let h of [.171,.476,.821])tube([-.237,h,z],[.237,h,z])
    for(let i=-3;i<=3;i++)tube([i*.065,.474,z],[i*.065,.82,z],.006)
  }
  tube([-.267,.945,.473],[.267,.945,.473],.027,0x3f5471)
  b.box(0,.458,0,.48,.016,.721,0x686d73,0,M.wire)
}
const metal=0x747a7e
function shopping(ctx,lane){
  const {g}=lane,{b,site}=ctx
  for(let [u,v,a] of [[85.079,1.847,1.501],[86.108,1.719,1.628]]){
    const q=g.sub(u,v,a)
    place(ctx,'shop-trolley',q,y,trolley,61)
    site.block(...q(),.513,.877,q.a,'prop',1.285)
  }
  const f=g.sub(91.556,4.328)
  b.post(...f(),y,.978,.231,0x4674c8,18,.301,M.paint)
  b.post(...f(),.977,1.042,.332,0x363637,18,.322,M.metal)
  b.post(...f(),1.042,1.053,.297,0x22252b,18,.286,M.matte)
  b.post(...f(),1.047,1.057,.217,0x3b3233,18,.217)
  site.pole(...f(),.312,'prop',1.057)
}
function parasol(ctx,L){
  const {site,b}=ctx,f=L.g.sub(51.592,-.211)
  const pos=t=>point(f,1.438*Math.sin(t),2.636,1.438*Math.cos(t)),top=point(f,0,3.062,0)
  b.post(...f(),.411,3.196,.038,metal,10,.038,M.metal)
  b.post(...f(),.414,.513,.348,black,10,.341,M.metal)
  b.post(...f(),.513,1.081,.461,black,12,.053,M.metal)
  b.post(...f(),1.064,1.127,.497,0x9d6449,21,.497,M.wood)
  site.pole(...f(),.493,'prop',1.132)
  for(let i=0;i<10;i++){
    const a=pos(i*TAU/10),d=pos((i+1)*TAU/10),skirt=p=>[p[0],p[1]-.129,p[2]]
    const cloth=i%2?0x843134:0x9c3932
    b.tri(a,d,top,cloth,M.canvas)
    b.rod(a,[top[0],top[1]-.061,top[2]],.017,black,6)
    b.quad(skirt(a),skirt(d),d,a,cloth,M.canvas)
    b.rod(skirt(a),skirt(d),.011,0xc68560,6)
  }
  for(let s of [-1,1]){
    const h=f.sub(s*.94,.139,s*1.173)
    b.post(...h(),.838,.883,.234,0x956345,17,.231,M.wood)
    for(let v of [-.137,.137])for(let a of [-1,1])b.rod(point(h,.209*a,.407,v*1.26),point(h,.139*a,.839,v),.018,black,6)
    for(let i=0;i<9;i++){
      const at=(t,y)=>point(h,.246*Math.sin(t),y,.246*Math.cos(t))
      b.rod(at(i*.328-1.472,.878),at(i*.328-1.472,1.259),.013,black,6)
      b.rod(at(i*.328-1.472,1.26),at((i+1)*.328-1.472,1.26),.023,black,6)
    }
    site.pole(...h(),.272,'prop',1.287)
  }
  site.block(...f(),2.712,2.711,f.a,'canopy',3.173,2.49)
}
function fireGear(ctx,E){
  const g=E.g.sub(22.449,4.388),{site,b}=ctx
  for(let s of [-1,1]){
    b.post(...g(.111*s,0),y,.843,.085,ruby,12,.085,M.paint)
    b.post(...g(.111*s,0),.831,.908,.084,ruby,12,.031,M.paint)
    b.post(...g(.111*s,0),.466,.704,.087,0xe8e4dd,12,.087,M.panel)
    b.cub(g,s*.111,.932,0,.174,.033,.045,black,M.metal)
    b.rod(point(g,.111*s,.914,0),point(g,.185*s,.612,-.051),.017,black,7)
  }
  site.block(...g(),.416,.197,g.a,'prop',.947)
}


export function laneDetail(ctx,L,E){
  windScreen(ctx,L,5.354,false)
  windScreen(ctx,E,11.148,true)
  freight(ctx,E)
  arcadeLintels(ctx,L,E)
  fleet(ctx,L,[
    [-4.067,4.195,1,-1,-.062,true],[-2.098,4.184,0,1,.093,true,true],[-.244,4.152,2,-1,.069,true],
    [1.729,4.193,10,-1,.023],[3.477,4.106,11,-1,.032],[5.395,4.036,0,1,-.049,false,true],[7.156,4.167,10],
    [9.017,4.135,4,-1,.143],[14.161,4.236,3,1,.026,false,true],[16.424,4.181,0,-1,.031,true,true],
    [24.241,4.17,1,-1,.082,true,true],[33.961,1.127,2,-1,-.121,false,4],
    [34.519,4.136,2,1,.058,true],[36.752,4.176,1,1,.11,true,true],[93.729,4.189,9,-1,-.217]
  ])
  fleet(ctx,E,[
    [1.852,3.555,10,-1,.061],[3.585,3.49,11,1,-.048],[5.281,3.684,1,-1,-.069,true,true],
    [7.211,3.586,7],[9.184,3.593,0,1,.141,true,true],[11.266,3.622,2,-1,-.057,true],[13.344,3.77,0,1,.016,false,true],
    [62.528,3.618,6,1,.157],[64.673,3.624,0,-1,-.036,false,true],[66.539,3.667,0,-1,.016,true,true]
  ])
  for(let args of [[18.848,1.611,2,2],[24.661,1.612,3,3],[40.723,.176,3,2],[53.468,1.113,2,1]])packs(ctx,L,...args)
  pickupBays(ctx,L,E)
  shopping(ctx,L)
  parasol(ctx,L)
  fireGear(ctx,E)
  arcadeProps(ctx,L,E)
  lanVerge(ctx,L)
  // Fasten to the inside of the last tiled pier before the coffee shop.
  const post=E.g.sub(E.gate-5.107-(E.gate-5.107-E.left-.28)/6,E.r-.313-.225,Math.PI)
  ctx.b.cub(post,0,2.115,0,.391,.612,.03,0xffd63d,M.panel)
  for(let j of [-1,1])ctx.b.label(post,0,2.101+j*.121,.018,.362,.139,j<0?'严禁停车':'公共区域',ruby,{size:22})
}

