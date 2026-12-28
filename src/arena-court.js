import {arena as f} from './blocks.js'
import {point,curtain,alloy} from './route-facade.js'
import {M} from './mesh.js'
import {graniteFlight,parapet} from './outdoor-flight.js'
import {castLetter} from './lettering.js'
import {dist,middle,rng,TAU} from './math.js'
import {windblown} from './roadside.js'
import {courtyard} from './arena-garden.js'
import {cycleRow} from './quad-cycles.js'
import {cone,sharedCycle} from './shared-cycles.js'
import {parkedCar} from './vehicles.js'
import {chain} from './route-profile.js'

export const northEdge=-40.75
const white=0xe7e8e6,panel=0xe2e1dc,ash=0xb8b9b6,stone=0xd3d5d3
const steel=0x586066,edge=0x393e42,glass=0x6c7984,granite=0xb9b8b4
const raised=5.063,half=1.652
const turnN=-39.172,topN=-31.815,topS=18.085
const along=(x,v)=>f.sub(x,v,Math.PI*.5)

function entrance(ctx,face,n,w,h=3.377,y=-.055){
  const {b,site}=ctx
  curtain(b,face,0,y,.013,w,h,Math.round(w/1.07),[2.553],0x46515d,edge,.093)
  const ds=Math.max(1,Math.round(w/2.71))
  for(let k=0;k<ds;k++){
    const x=(k-(ds-1)*.5)*w/ds
    for(let s of [-1,1]){
      b.cub(face,x+s*.134,y+1.203,.225,.041,1.33,.063,alloy,M.metal)
      for(let y0 of [.609,1.792])b.cub(face,x+s*.134,y+y0,.163,.039,.042,.146,steel,M.metal)
    }
    b.cub(face,x,y+1.289,.065,.055,2.553,.106,edge,M.metal)
  }
  for(let s of [-1,1])b.cub(face,s*(w*.5+.089),y+h/2,.078,.212,h+.16,.506,stone,M.panel)
  b.cub(face,0,y+h+.557,.037,w+.422,1.145,.26,stone,M.panel)
  const c=n===1?0xf1f2ee:0x474d51
  castLetter(b,face,-.501,y+h+.558,.222,.377,.547,.046,String(n),c,steel,{size:40})
  castLetter(b,face,.241,y+h+.663,.219,.849,.359,.046,'入口',c,steel,{size:36})
  b.label(face,.241,y+h+.43,.219,.885,.109,'ENTRANCE',c,{size:21,space:.028})
  site.block(...face(0,-.018),w+.36,.356,face.a,'wall',y+h+1.118)
}

export function galleryWalls({b},g){
  // Four deep lower window reveals terminate at the east corner.
  b.cub(g,42.321,12.885,1.32,27.472,.135,1.117,ash,M.metal)
  for(let s of [-1,1])b.cub(g,42.031+s*13.738,10.926,1.179,.431,4.172,1.431,white,M.frostStone)
}

function sidePane(ctx,face,w){
  const {b}=ctx
  curtain(b,face,0,raised,.058,w,8.403,Math.round(w/1.716),[2.928,4.031,6.651],0x8f969b,edge,.079)
  for(let j=-3;j<=3;j++){
    const x=j*5.441
    if(Math.abs(x)+1.594>=w/2)continue
    const door=face.sub(x,.194)
    curtain(b,door,0,raised,.057,2.772,2.957,2,[2.364],0x465465,edge,.064)
    b.cub(door,0,raised+2.979,.331,3.233,.118,.891,steel,M.metal)
    for(let s of [-1,1]){
      const p=(t,y,z)=>point(door,s*t,raised+y,z)
      // The cheek plates widen towards the head of every door.
      for(let u of [1.356,1.467])b.quad(p(u,0,.061),p(u,.023,.406),p(u,2.941,.826),p(u,2.941,.061),0x878e91,M.metal)
      b.quad(p(1.356,0,.406),p(1.467,0,.406),p(1.467,2.96,.826),p(1.356,2.96,.826),0x9d9fa0,M.metal)
      ctx.site.block(...door(1.412*s,.194),.112,.455,door.a,'wall',raised+3.02,raised-.021)
      b.cub(door,s*.156,raised+1.243,.237,.042,.91,.058,alloy,M.metal)
    }
  }
}

// The outside corridor faces the courtyard. Ground-level doors and two
// overhead bridges leave a clear passage below, on the same axis as the gate.
function bridges(ctx){
  const {site,b}=ctx
  for(let s of [-1,1]){
    const v=s<0?northEdge+5.685:18.065
    const link=f.sub(14.5,v,s<0?Math.PI:0)
    b.cub(link,0,16.546,0,27.164,7.592,11.453,white,M.frostStone)
    site.block(...link(),27.164,11.45,link.a,'canopy',20.334,12.43)
    b.cub(link,0,12.619,0,27.208,.302,11.461,0xb2b2aa,M.soffit)
    b.near(137,()=>{
      for(let n=-34;n<=34;n++)b.cub(link,0,12.405,n*.163,26.962,.133,.057,0xc0c0b7,M.metal)
    })
    for(let k=-2;k<=2;k++)b.cub(link,k*4.816,12.328,0,.114,.041,8.897,0xffeecd,M.light)
    const inner=link.sub(0,-5.78,Math.PI)
    curtain(b,inner,0,14.416,.011,20.277,3.315,13,[1.498,2.997],0x637487,edge,.09)
    for(let t of [-1,1]){
      b.cub(inner,t*10.119,16.074,.126,.234,3.608,.234,ash,M.metal)
      b.cub(inner,0,16.074+t*1.749,.096,20.484,.171,.238,ash,M.metal)
    }
    const head=f.sub(14.5,s<0?-26.426:12.378,s>0?Math.PI:0)
    // Low glazed openings below the high parapet.
    for(let [x,w] of [[6.992,11.843],[22.318,11.284]]){
      const d=f.sub(x,s>0?12.29:-26.317,s>0?Math.PI:0)
      b.cub(d,0,2.376,-.316,w,4.92,.554,panel,M.panel)
      const n=Math.round(w/1.091)
      // Recessed stone sill, anodised frames and short sections of vents.
      // Set the lower windows back from the panel grid above the lawn.
      b.cub(d,0,.352,.028,w,.733,.214,0xd6d1c7,M.frostStone)
      b.cub(d,0,.674,.151,w,.116,.321,ash,M.granite)
      curtain(b,d,0,.729,.053,w-.287,3.004,n,[1.674,2.24],0x536574,steel,.082)
      for(let sign of [-1,1])b.cub(d,(w/2-.054)*sign,2.238,.064,.126,3.293,.193,panel,M.panel)
      b.cub(d,0,4.309,.058,w,1.152,.21,white,M.panel)
      for(let k=0;k<6;k++)b.cub(d,0,3.827+.082*k,.211,w-.036,.041,.106,0x9ba1a0,M.metal)
      for(let i=0;i<=n;i++){
        const u=w*(i/n-.5)
        b.cub(d,u,4.024,.218,.041,.547,.132,ash,M.metal)
        if(i%2===0)b.cub(d,u,2.249,.163,.052,3.018,.122,0x47515b,M.metal)
        if(i===n)continue
        b.cub(d,u+w/(n*2),4.624,.178,.012,.644,.056,ash,M.panel)
      }
    }
    b.cub(head,0,raised-.48,0,27.021,1.054,.264,panel,M.clad)
    // The low stone panels run continuously behind the handrail.
    for(let i=-23;i<=23;i++)b.cub(head,i*.566,raised-.484,.144,.011,1.042,.029,0xacaaa8,M.metal)
    b.cub(head,0,raised-.42,.155,27.122,.012,.022,ash,M.metal)
    site.lights.push({x:head.x,z:head.z,r:9.981})
  }
  // Across the light well, the windows jump by half a storey in alternating bays.
  const training=f.sub(27.967,-7.012,-Math.PI/2)
  b.cub(training,0,9.734,.039,51.457,19.788,.143,white,M.frostStone)
  for(let j=0;j<6;j++){
    const x=(j-2.5)*6.077
    for(let i=0;i<2;i++){
      const y=1.759+3.109*i+(j%2)*1.541
      const h=training.sub(x,.167)
      curtain(b,h,0,y,0,5.779,1.397,4,[],0x89999f,steel,.054)
      b.cub(h,0,y-.073,.088,6.012,.139,.341,ash,M.panel)
      b.cub(h,0,y+1.435,.054,6.013,.064,.527,white,M.panel)
    }
  }
  curtain(b,training,0,9.171,.157,42.743,4.397,25,[1.537,2.979],0x849298,edge,.082)
  for(let y of [9.06,13.68])b.cub(training,0,y,.166,43.937,.254,.62,white,M.panel)
  for(let s of [-1,1]){
    const col=training.sub(19.438*s,3.388)
    b.cub(col,0,8.784,0,1.248,7.831,1.345,white,M.panel)
    site.block(...col(),1.264,1.379,col.a,'column',12.69,4.701)
    const q=training.sub(19.629*s,1.789)
    b.cub(q,0,8.929,0,6.323,.537,3.477,white,M.panel)
    b.cub(q,0,9.321,1.616,6.335,.438,.254,white,M.panel)
    b.cub(q,0,9.916,1.649,6.322,.063,.069,alloy,M.metal)
    b.cub(q,0,7.35,1.263,6.319,2.991,.315,glass,M.curtain)
    for(let u=-3;u<=3;u++)b.cub(q,u,7.316,1.461,.074,3.022,.088,steel,M.metal)
  }
  const main=along(1.052,-6.774)
  sidePane(ctx,main,48.078)
  site.block(...main(0,.3),48.08,.741,main.a,'wall',14.64,4.732)
  b.cub(main,0,16.575,.233,47.913,6.466,.517,white,M.frostStone)
  b.cub(main,0,3.612,.093,47.834,3.019,.382,white,M.panel)
}

function galleryDeck(ctx){
  const {site,b}=ctx,lo=13.071,hi=16.668
  const spans=[[topN,-26.365],[12.344,topS]]
  const lane=14.911
  const release=[-40.517,26.341]
  const pass=site.gymPass={
    frame:f,lo,hi,lane,raised,spans,release,
    inside(x,z){
      const [u,v]=f.local(x,z)
      return v>release[0]&&v<release[1]&&u>9.44&&u<(v>topS?hi+.1:27.944)
    },
    soffit(x,z){
      const [u,v]=f.local(x,z)
      return u>lo-.15&&u<hi+.15&&spans.some(([a,c])=>v>a-.12&&v<c+.12)?raised-.982:0
    },
    // Start at door 1, ascend to the return, then go out beside door 2.
    route:[[15.15,-48.298],[14.816,-41.592],[7.449,-41.592],[7.449,-30.691],
       [6.443,-22.149],[6.443,15.428],[22.021,15.428],[22.021,32.142],[21.167,38.063]].map(p=>f(...p))
  }
  const slab=(l,r,a,c,bridge=false)=>{
    const q=f.sub((l+r)/2,(a+c)/2),w=r-l,d=c-a
    const depth=bridge?.938:raised+.153
    b.cub(q,0,raised-depth/2-.014,0,w,depth,d,white,M.panel)
    b.floor(q.x,raised,q.z,w,d,0xbdbfc0,q.a,M.cutStone,[l,c,r,c,r,a,l,a])
    const surface=site.platform(...q(),w+.012,d+.01,q.a,raised)
    if(bridge){
      surface.overpass=pass
      b.cub(q,0,raised-.956,0,w,.091,d,0x989d99,M.soffit)
      site.block(...q(),w,d,q.a,'ceiling',raised-.023,raised-1.041).belowFlight=true
      for(let i of [-1,1])b.cub(q,.928*i,raised-1.023,0,.071,.045,d,0xffe3a8,M.light)
    }else site.block(...q(),w,d,q.a,'wall',raised-.04).belowFlight=true
  }
  for(let [a,c] of spans){
    slab(1,lo,a,c)
    slab(lo,hi,a,c,true)
    slab(hi,28,a,c)
  }
  slab(1,10.114,spans[0][1],spans[1][0])
  // Just a few dry leaves are trapped against the parapet of the bridge.
  const leaf=rng(4017)
  for(let i=0;i<36;i++){
    const q=f.sub(i<22?leaf(9.169,9.781):leaf(2.718,8.8),leaf(-25.842,11.684),leaf(0,TAU))
    windblown(ctx,q,raised+.003,i,leaf(.459,.787))
  }
  const mid=along(9.994,(-26.365+12.344)*.5)
  parapet(ctx,mid,38.851,raised,1.029,.292)
  for(const v of [-26.465,12.468])parapet(ctx,f.sub(18.917,v),18.074,raised,1.028)
  // Two landings meet flush at the lower end of the north stair.
  const landing=f.sub(5.645,-41.518)
  b.cub(landing,0,half-.392,0,7.159,.759,4.735,white,M.panel)
  b.cub(landing,-.321,.479,.227,5.977,1.237,3.194,0xababa6,M.panel)
  b.floor(landing.x,half,landing.z,7.157,4.733,granite,f.a,M.tile)
  site.platform(...landing(),7.165,4.746,f.a,half)
  parapet(ctx,f.sub(5.554,-43.863),7.391,half,1.072)
  site.block(...f(5.563,-43.833),7.32,.293,f.a,'wall',half+1.087)
  parapet(ctx,along(2.164,-41.559),4.609,half)
  const first=along(10.969,-41.571)
  graniteFlight(ctx,first,4.257,3.548,-.057,half,10,{sides:[-1,1],hanging:true,width:.219})
  const middleY=half+(raised-half)/2
  for(let [low,high,z] of [[half,middleY,-37.599],[middleY,raised,-33.381]]){
    const q=f.sub(5.682,z,Math.PI)
    graniteFlight(ctx,q,6.875,3.172,low,high,10,{rails:[0],sides:[-1,1],width:.24,previous:low>half,next:high<raised,guard:1.094})
  }
  const rest=f.sub(5.682,-35.495)
  b.cub(rest,0,middleY*.5-.072,0,6.888,middleY+.133,1.105,white,M.panel)
  b.floor(rest.x,middleY,rest.z,6.891,1.108,granite,f.a,M.tile)
  site.platform(...rest(),6.887,1.112,f.a,middleY)
  for(let side of [-1,1]){
    const x=5.682+3.55*side
    parapet(ctx,along(x,-35.496),1.119,middleY)
    site.block(...f(x,-35.493),.244,7.391,f.a,'wall',middleY+.341)
    const q=along(x,-35.518)
    b.cub(q,0,.746,0,7.387,1.852,.234,stone,M.panel)
  }
  for(const x of [-3.277,0,3.277]){
    const h=x?.91:.991
    b.rod(point(rest,x,middleY+h,-.553),point(rest,x,middleY+h,.554),x?.034:.038,0xbac0c2,10,x?.034:.038,M.metal)
  }
  site.block(...rest(),.064,1.159,f.a,'rail',middleY+1.001)
  parapet(ctx,f.sub(18.645,topN+.089),18.593,raised)
  parapet(ctx,f.sub(1.644,topN+.089),1.32,raised)
  const lower=f.sub(8.748,topS-.094)
  parapet(ctx,lower,15.518,raised)
  // The broad south stair has three aisles and a full-width landing.
  const top=16.82,far=27.586,cx=(top+far)/2,w=far-top,d=5.37,lowerY=(raised-.057)/2
  const toe=topS+2*d+1.231
  const options={sides:[-1,1],rails:[-w/6,w/6],width:.311,guard:1.093}
  graniteFlight(ctx,f.sub(cx,topS+d/2-.018),w,d+.041,lowerY,raised,15,{...options,previous:true})
  graniteFlight(ctx,f.sub(cx,toe-d/2),w,d+.04,-.057,lowerY,15,{...options,next:true})
  const q=f.sub(cx,topS+d+.616)
  b.cub(q,0,lowerY/2-.073,0,w,lowerY+.133,1.257,stone,M.panel)
  b.floor(q.x,lowerY,q.z,w,1.26,granite,f.a,M.tile)
  site.platform(...q(),w,1.269,f.a,lowerY)
  for(let s of [-1,1]){
    const x=cx+s*(w/2+.153)
    b.cub(f,x,lowerY*.5-.06,topS+d+.612,.307,lowerY+.138,1.295,white,M.panel)
    parapet(ctx,along(x,topS+d+.611),1.27,lowerY)
    site.block(...f(x,topS+d+.606),.305,1.317,f.a,'wall',lowerY+.537)
    for(const x of [s*w/6,s*(w/2-.163)]){
      const h=Math.abs(x)>3?.91:.991
      b.rod(point(q,x,lowerY+h,-.632),point(q,x,lowerY+h,.623),.037,0xbac0c2,10,.037,M.metal)
    }
    site.block(...q(s*w/6,0),.073,1.263,f.a,'rail',lowerY+1.028)
  }
  const n=f.sub(20.435,-36.418,Math.PI)
  b.cub(n,0,2.391,-2.338,7.69,4.918,4.683,stone,M.panel)
  site.block(...n(0,-2.338),7.693,4.693,n.a,'wall',4.865)
  entrance(ctx,n.sub(0,.068),1,7.084)
  // Side returns close the view into the two solid entrance volumes.
  b.cub(n,0,8.616,-2.411,7.61,7.586,4.723,0x71787a,M.panel)
  for(let side of [-1,1])curtain(b,n.sub(3.86*side,-2.322,side*Math.PI/2),0,4.82,.016,4.715,7.648,4,[3.019,5.951],glass,edge,.11)
  site.block(...n(0,-2.338),7.68,4.7,n.a,'wall',12.38,4.816)
  curtain(b,n.sub(0,-4.802,Math.PI),0,4.812,.016,7.657,7.575,6,[2.754,5.856],0x7a848a,edge,.11)
  curtain(b,n,0,4.836,.079,7.562,7.751,5,[3.005,5.946],glass,edge,.128)
  const s=f.sub(10.361,21.38)
  b.cub(s,0,2.425,-1.681,5.537,5.023,3.39,white,M.panel)
  site.block(...s(0,-1.681),5.537,3.391,s.a,'wall',4.91)
  entrance(ctx,s.sub(0,.086),2,5.085)
  // From the gallery the second entrance reads as a raked pier.
  // The glazed strip above its doors is recessed on the street side.
  const sl=(x,t,v)=>point(s,x-1.924*t,4.853+7.592*t,v)
  for(const u of [-2.684,2.693]){
    b.quad(sl(u,0,-3.329),sl(u,1,-3.329),sl(u,1,.15),sl(u,0,.15),white,M.frostStone)
    for(let i=1;i<4;i++)b.rod(sl(u,0,-3.312+i*.883),sl(u,1,-3.312+i*.883),.014,ash,5,.014,M.panel)
  }
  b.quad(sl(-2.686,0,-3.317),sl(2.693,0,-3.317),sl(2.693,1,-3.317),sl(-2.686,1,-3.317),white,M.frostStone)
  b.quad(sl(-2.686,0,.058),sl(2.693,0,.058),sl(2.693,1,.058),sl(-2.686,1,.058),glass,M.curtain,[0,0,4,0,4,3,0,3])
  for(let i=0;i<=4;i++){
    const u=-2.686+i*1.345
    b.rod(sl(u,0,.109),sl(u,1,.109),.064,edge,6,.064,M.metal)
    b.rod(sl(u,0,-3.314),sl(u,1,-3.314),.014,ash,6,.014,M.panel)
  }
  for(let h of [0,.39,.76,1])b.rod(sl(-2.719,h,.109),sl(2.719,h,.109),.064,edge,6,.064,M.metal)
  site.block(...s(0,-1.598),5.334,3.271,f.a,'wall',12.501,4.864)
  b.cub(f,10.109,2.441,-7.01,.209,5.041,38.709,white,M.panel)
}

export function galleryCourt(ctx){
  galleryDeck(ctx)
  bridges(ctx)
  courtyard(ctx)
}


export function traverseGates(ctx){
  const {site,b}=ctx
  const green=0x285c42
  for(const g of [...site.trackGates,...site.northGates]){
    b.cub(g,0,3.321,0,6.052,.076,.094,green,M.metal)
    b.cub(g,0,2.708,0,5.967,.078,.096,green,M.metal)
    b.face(g,0,3.022,0,5.924,.612,green,M.wire,58,6)
    site.block(...g(),5.927,.101,g.a,'canopy',3.315,2.668)
    const width=site.northGates.includes(g)?.311:1.178,mid=3-width/2
    for(let s of [-1,1]){
      const post=g.sub(s*(3-width),.008)
      b.cub(post,0,1.336,0,.102,2.794,.109,green,M.metal)
      b.cub(g,s*mid,.068,0,width,.059,.065,green,M.metal)
      b.face(g,mid*s,1.371,.009,width,2.591,0x346949,M.wire,Math.round(width*10),26)
      site.block(...g(mid*s,0),width,.138,g.a,'rail',2.759)
      const door=g.sub(s*2.99,-.046)
      b.post(...door(),1.322,3.346,.06,green,8,.058,M.metal)
      for(let j=0;j<3;j++)b.post(...post(),.373+j*.935,.499+j*.935,.077,0x5c6962,9,.077,M.metal)
    }
    const p=g.sub(width<.9?-3.58:-2.358,.098)
    b.cub(p,0,1.468,0,.865,1.102,.058,0x788385,M.metal)
    b.face(p,0,1.453,.033,.827,1.067,0xeeece3,M.panel)
    b.label(p,0,1.809,.055,.747,.101,'场地使用须知',0xae2e24,{size:26})
    b.cub(p,0,1.935,.041,.797,.076,.013,0x395590,M.panel)
    for(let j=0;j<9;j++){
      const w=j%3?.683:.487
      b.cub(p,(w-.693)/2,1.649-.069*j,.041,w,.018,.009,0x716e66,M.metal)
    }
    b.cub(p,0,2.445,0,.564,.434,.052,0x315595,M.panel)
    b.label(p,0,2.365,.044,.448,.103,'视频监控',0xf1f3ee,{size:22})
    b.cub(p,0,2.518,.045,.198,.093,.057,white,M.panel)
  }
  const g=site.trackGates[2]
  // The side gate opens against the two continuous yellow stripes.
  const approach=middle(g(0,.823),f(37.189,-43.145))
  site.plaza(...approach(),dist(g(0,.823),f(37.189,-43.145)),5.353,approach.a,'stone')
}

export function hallAprons(ctx){
  const {site,b}=ctx,lane=site.trackLane
  site.gymPass.laneRoad=chain(lane.path)
  const at=site.gymPass.laneRoad
  const t=at.project(...f(1,-61))
  const hatch=at(t+1.877,0)
  const c=0xe2b64d
  for(let n of [-1,1]){
    b.cub(hatch,0,.013,1.518*n,6.854,.005,.109,c,M.stripe)
    b.cub(hatch,3.389*n,.013,0,.11,.005,3.112,c,M.stripe)
  }
  b.floor(hatch.x,.017,hatch.z,4.382,.731,c,hatch.a,M.sign,b.atlas.text('消防车道',{size:37,space:.21}))
  const a=f.sub(26.421,-44.518,-Math.PI*.67)
  b.cub(a,0,1.114,0,.981,2.361,.156,0x334d78,M.panel)
  b.cub(a,.109,1.273,.08,.696,1.571,.078,0xe1e2e1,M.panel)
  b.label(a,.116,1.713,.131,.551,.17,'1 入口',0x244d77,{size:30})
  b.label(a,.107,1.2,.131,.595,.141,'北区运动场',0x345172,{size:24})
  site.block(...a(),.994,.219,a.a,'prop',2.319)
  for(const [x,v] of [[25,-44.756],[7.313,-46.448],[2.98,-46.448],[-.71,-46.448],[-4.03,-46.448]]){
    const p=f.sub(x,v)
    cone(ctx,p,site.floor(...p()))
  }
  // Parked yellow shared bicycle at the training field entrance.
  const bike=site.trackGates[2].sub(2.636,.835,1.153)
  if(!site.roadAt(...bike(),.57)){
    const y=site.floor(...bike())
    sharedCycle(ctx,bike,y,.983,1)
    site.block(...bike(),.518,1.673,bike.a,'prop',1.129)
  }
  for(let x of [-43.527,-20.142,-7.931,35.94,48.923]){
    const q=f.sub(x,35.378)
    cycleRow(ctx,q,15,.735,357+Math.round(x*81),true,.162)
  }
  for(let x of [-47.711,-41.443,-35.172,-28.903,3.812,7.227,10.639,27.263,31.398,43.691]){
    const g=f.sub(x,40.294)
    if(site.roadAt(...g(),.55)||!site.valid(...g(),.6))continue
    cone(ctx,g,site.floor(...g()))
  }
  for(let x of [-41,-34,-29,-23,-19]){
    const g=f.sub(x,-45.854,Math.PI)
    if(!site.valid(...g(),1.441)||site.roadAt(...g(),2.891))continue
    parkedCar(ctx,g,site.floor(...g()),x===-29?3:0)
  }
}

