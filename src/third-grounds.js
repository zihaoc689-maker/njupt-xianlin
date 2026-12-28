import {M} from './mesh.js'
import {place} from './details.js'
import {leaves} from './roadside.js'
import {diningThree as T,thirdEast as E,thirdNorth as N} from './blocks.js'
import {rng} from './math.js'
import {stripe,slow} from './road-marks.js'
import {serviceTrike,sharedCycle,cone} from './shared-cycles.js'
import {electricBike} from './electric-bike.js'
import {deliveryTruck} from './delivery.js'
import {parkedCar} from './vehicles.js'
import {dishLamp} from './tao-service.js'
import {forecourtBin} from './forecourt-bin.js'
import {shadeTree,bareTree} from './route-grove.js'
import {border,topiary} from './topiary.js'
import {point,pinboard} from './route-facade.js'

const zinc=0x9a9fa1
function shrubs(ctx,rows){
  for(const [x,z,r,kind='laurel'] of rows){
    const g=T.sub(x,z,.713*x)
    const y=ctx.site.floor(...g())
    topiary(ctx,g,y,r*1.58,r*1.51,r,kind,true)
    ctx.site.southRide.plantings.push(ctx.site.pole(...g(),r*.552,'hedge',y+r))
  }
}

// Small, irregular groups instead of a full rack across the entrance.
function twoWheelers(ctx,g,points,seed,electric=.34){
  const {site}=ctx,r=rng(seed)
  for(let [x,z] of points){
    const f=g.sub(x,z,r(-.324,.316)+(r()>.56?Math.PI:0)),y=site.floor(...f())
    if([-.69,0,.69].some(v=>!site.valid(...f(0,v),.349)||Math.abs(site.floor(...f(0,v))-y)>.106))continue
    const scale=r(.936,1.024)
    let body
    if(r()<electric)body=electricBike(ctx,f,y,Math.floor(r(0,4)),scale,r()<.4?1:0,r()<.35?1:0)
    else{
      sharedCycle(ctx,f,y,scale,Math.floor(r(2,12)))
      body=site.block(...f(),.513*scale,1.627*scale,f.a,'prop',y+1.12)
    }
    site.third.parked.push(body)
  }
}

function porcelainBall(ctx,x,z,r=.304){
  const {site,b}=ctx
  const g=T.sub(x,z),y=site.floor(...g())
  b.post(...g(),y-.056,y+.076,r*.868,0xbfbfb7,16,r*.699,M.granite)
  b.post(...g(),y+.077,y+.148,r*.712,0xc5c4bd,16,r*.603,M.granite)
  b.ball(...point(g,0,y+r+.052,0),r,r,r,0xc4c4bd,18,11,M.granite)
  const post=site.pole(...g(),r,'prop',y+2*r+.051)
  site.third.bollards.push(post)
  return post
}

function forecourt(ctx){
  const {site,b}=ctx
  // Keep parking at the street edge. The middle crossing is aligned to
  // the left portal as seen from Taoli Road.
  // Taoli Road is skewed relative to the columns. Use the same slope
  // for the kerb, the parking paint, the lamp bases and the parked wheels.
  const row=u=>12.488-.03528*u
  const p=site.plaza(...E(0,7.51),72.521,15.08,E.a,'slab')
  p.taper=(x,z)=>{
    const [u,v]=E.local(x,z)
    return v<=row(u)+1.27
  }
  p.draw=b=>{
    const l=-36.26,r=36.26,a=row(l)+1.27,d=row(r)+1.27
    b.quad(point(E,l,-.047,a),point(E,r,-.047,d),point(E,r,-.047,0),point(E,l,-.047,0),
      0xcac6c0,M.roadSlab,[0,a,r-l,d,r-l,0,0,0])
    for(let i=0;i<=12;i++){
      const u=(i-6)*5.989
      b.cub(E,u,-.044,(row(u)+1.18)*.5,.018,.009,row(u)-3.4,0x777675,M.slate)
    }
    for(let v of [4.694,8.393])
      b.cub(E,0,-.045,v,72.354,.011,.031,0x969798,M.slate)
  }
  // Low granite kerb and flush breaks for bicycles entering the plaza.
  for(let [a,d] of [[-35.97,-22.21],[-18.543,-11.029],[-5.431,6.417],[10.302,23.632],[27.405,36.041]]){
    const u=(a+d)*.5
    const kerb=E.sub(u,row(u)-1.224,Math.atan(.03528))
    b.cub(kerb,0,-.066,0,d-a,.232,.193,0xa9a7a2,M.granite)
    for(let x=a+.353;x<d-.5;x+=1.08)b.cub(kerb,x-u,.047,0,.012,.008,.196,0x635f5c,M.slate)
    for(let side of [-1,1])stripe(b,E(a,row(a)+side*1.019),E(d,row(d)+side*1.019),.071,0xf5f3e9,-.038)
    for(let x of [a,d])stripe(b,E(x,row(x)-1.012),E(x,row(x)+1.012),.071,0xf5f3e9,-.037)
  }
  for(let [x,z] of [[-16.512,8.682],[4.227,8.218],[16.997,8.139]]){
    const g=E.sub(x,z)
    b.post(...g(),-.064,-.034,.429,zinc,28,.429,M.metal)
    b.post(...g(),-.033,-.03,.382,0x696c6d,28,.382,M.metal)
    for(let i=-4;i<=4;i++)b.cub(g,i*.071,-.028,0,.022,.009,2*Math.sqrt(.116-(i*.071)**2),0x474e51,M.matte)
  }
  for(let u of [-26.653,-11.758,13.461,35.572])dishLamp(ctx,E.sub(u,row(u)-1.628))
  forecourtBin(ctx,E.sub(-22.241,6.428))
  forecourtBin(ctx,E.sub(23.287,5.762))
  const bikes=[-35.38,-34,-32.9,-32.014,-31.2,-29.4,-28.3,-27.39,-26,-25.19,-24.32,-23.308,
    -18.1,-17.109,-16.07,-14.26,-13.364,-12.368,-11.534,-5.05,-4.124,-3.308,-1.194,.078,1.247,2.355,4.235,5.159,
    11.416,12.881,13.848,14.856,16.014,17.221,18.374,19.734,20.587,21.597,22.966,
    28.93,30.287,31.251,32.664,33.41,34.221,35.491]
  twoWheelers(ctx,E,bikes.map((u,i)=>[u,row(u)+.123*Math.sin(i*4)]),145158)
  twoWheelers(ctx,E,[[-34.178,5.81],[-32.979,5.782],[-28.358,6.108],[29.496,6.228],[30.719,6.31]],1280,.67)
  for(let [x,z,h] of [[44.382,-42.591,1.179],[45.163,-46.987,1.071],[47.815,34.698,1.201],
    [44.811,39.236,1.153],[40.365,44.86,1.08],[56.943,45.966,1.142]]){
    if(!site.roadAt(...T(x,z),.714))shadeTree(ctx,T.sub(x,z),h,'camphor')
  }
  for(let [a,d] of [[-42.86,-36.434],[36.437,46.128]]){
    border(ctx,E(a,2.282),E(d,2.282),-.112,1.118,.868,'laurel')
  }
}

function northCourt(ctx){
  const {site,b}=ctx
  site.plaza(...N(3.187,8.259),23.82,16.524,N.a,'slab')
  site.plaza(...N(21.976,12.853),20.811,5.87,N.a,'slab')
  for(let u of [-4.304,4.952,13.373])cone(ctx,N.sub(u,14.089),-.047)
  for(let x of [-18.841,-10.325,-4.842])dishLamp(ctx,T.sub(x,-58.983))
  // A deep planted pocket screens the northeast corner. Leave the turn
  // and the view back to both escalators clear.
  border(ctx,T(18.164,-59.969),T(18.164,-49.213),-.103,1.288,1.068,'laurel')
  border(ctx,T(19.516,-59.328),T(32.181,-59.328),-.107,1.386,.776,'privet')
  for(let [x,z,h] of [[20.971,-54.393,1.229],[30.745,-51.282,1.152],[36.484,-46.682,1.157],
    [-7.191,-59.215,1.218],[-13.579,-58.983,1.12],[-20.92,-58.896,1.172]]){
    shadeTree(ctx,T.sub(x,z),h,'camphor')
  }
  for(const [x,z,h] of [[16.847,-57.82,.686],[16.961,-54.765,.641],[22.551,-57.16,.797]])bareTree(ctx,T.sub(x,z),h,true)
  shrubs(ctx,[[19.347,-58.641,2.106],[19.784,-56.813,1.824],[19.534,-54.314,1.277],
    [22.126,-51.822,1.403],[24.527,-55.108,1.068],[27.555,-55.323,1.66],[32.423,-55.697,1.314]])
  twoWheelers(ctx,N.sub(-6.758,9.48,-Math.PI/2),[[-2.31,0],[-1.279,.139],[-.268,.157],[.773,-.113],[2.015,.13]],4520,.238)
  twoWheelers(ctx,N,[[14.169,12.943],[15.071,13.724],[16.193,13.554],[17.367,13.646],[19.51,13.64]],5611,.34)
  twoWheelers(ctx,N,[[3.984,11.112],[5.032,11.407],[3.598,13.114],[5.172,13.052]],4223,.96)
  // Conifers behind the bicycle row on the opposite bank. The trunks
  // fit between the cycle boxes and the dormitory gallery.
  for(let [x,z,h] of [[-27.21,-77.537,1.17],[-18.65,-77.851,1.316],[-11.584,-78.013,1.169],
    [-4.884,-78.421,1.257],[2.319,-78.51,1.213],[12.636,-78.788,1.268],[22.694,-79.091,1.37],
    [32.76,-79.549,1.191]]){
    shadeTree(ctx,T.sub(x,z),h,'cedar')
  }
  // Weathered curb along the shrub strip, short return beside the terrace.
  b.cub(T,17.893,.031,-54.828,.258,.265,10.773,0xafa9a1,M.granite)
  b.cub(T,25.338,.031,-60.167,14.739,.263,.247,0xada9a2,M.granite)
  for(let j=0;j<9;j++)b.cub(T,17.893,.16,-59.673+j*1.23,.263,.008,.018,0x6f7168,M.matte)
  // Two clipped evergreens flank the side door on the raised landing.
  for(const z of [-50.136,-56.643]){
    const g=T.sub(-2.135,z)
    b.post(...g(),.544,1.034,.284,0x686965,12,.397,M.granite)
    b.post(...g(),1.028,1.094,.411,0x898782,12,.416,M.granite)
    b.post(...g(),1.092,1.102,.374,0x645441,12,.374,M.gravel)
    b.post(...g(),1.088,2.585,.084,0x655344,9,.046,M.bark)
    b.post(...g(),1.087,1.65,.087,0xe0dbcc,9,.073,M.matte)
    topiary(ctx,g,1.893,1.786,2.316,1.985,'laurel',true)
    site.pole(...g(),.415,'prop',2.472)
  }
  // Freestanding double-sided boards across the road.
  for(let s of [-1,1]){
    const g=T.sub(12.617+s*4.433,-77.718,.047)
    if(!site.valid(...g(),.455))continue
    const bottom=site.floor(...g())
    for(let x of [-1.469,1.469]){
      b.post(...g(x,0),bottom,2.604,.064,zinc,8,.064,M.metal)
      site.pole(...g(x,0),.092,'prop',2.61)
    }
    b.cub(g,0,1.621,0,3.897,1.881,.183,0x617380,M.metal)
    pinboard(b,g,0,1.636,.114,3.692,1.655,6,2)
    b.cub(g,0,2.626,0,4.131,.121,.598,0x536978,M.metal)
    site.block(...g(),3.817,.197,g.a,'prop',2.647,.521)
  }
}

function serviceBooth(ctx){
  const {site,b}=ctx,g=T.sub(-46.751,-25.581,Math.PI/2)
  b.cub(g,0,1.334,0,5.862,2.884,3.931,0xc6c8c3,M.standingSeam)
  site.block(...g(),5.862,3.969,g.a,'prop',3.278)
  b.cub(g,0,2.984,0,5.956,.591,4.041,0x386d9a,M.panel)
  b.cub(g,0,3.322,0,6.074,.116,4.128,0xc3c8cb,M.metal)
  const front=g.sub(0,1.998)
  b.cub(front,0,2.981,.056,5.86,.586,.112,0x4b98ce,M.panel)
  b.label(front,.182,2.992,.128,4.801,.443,'南邮云餐厅服务点',0xf5f3e6,{size:29,space:.132})
  b.cub(front,0,1.311,.014,5.577,2.487,.094,0xd5d5d1,M.louvre)
  for(let s of [-1,1]){
    b.cub(front,s*2.861,1.308,.027,.169,2.64,.201,0xe6e6dd,M.metal)
    const end=g.sub(s*2.931,0,s*Math.PI/2)
    b.cub(end,0,1.282,.031,3.686,2.498,.114,0xe2e1db,M.louvre)
    b.cub(end,0,2.607,.08,3.921,.144,.196,0xbdb4a4,M.metal)
    for(let k of [-1,1])b.cub(end,k*1.897,1.26,.053,.144,2.686,.121,0xe5e5dc,M.panel)
  }
  b.cub(front,0,.067,.116,5.656,.087,.189,0xcfae65,M.paint)
  b.cub(front,0,2.568,.083,5.906,.208,.212,0xb9ad99,M.metal)
  for(let i=0;i<8;i++){
    const x=(i-3.5)*.704
    b.cub(front,x,.01,.365,.687,.111,.407,0x494a48,M.matte)
    b.post(...front(x,.365),.065,.074,.019,zinc,6,.019,M.metal)
    b.cub(front,x,2.561,.199,.068,.123,.036,0x9b7b58,M.metal)
  }
  slow(ctx,()=>T.sub(-41.428,-27.461,-Math.PI/2),0,4.063)
  const scooter=T.sub(-44.043,-24.155,Math.PI+.133)
  site.third.parked.push(electricBike(ctx,scooter,site.floor(...scooter()),2,1.013,1,1))
  const trike=T.sub(-46.529,-21.128,1.351)
  site.third.parked.push(serviceTrike(ctx,trike,site.floor(...trike()),false,true))
  const box=T.sub(-48.947,-21.231)
  b.cub(box,0,.757,0,1.435,1.54,1.965,0xdddfdc,M.panel)
  b.cub(box,0,1.572,0,1.508,.097,2.062,zinc,M.metal)
  b.cub(box,0,.723,0,1.451,.073,1.979,0xb8ac70,M.paint)
  site.block(...box(),1.483,2.041,box.a,'prop',1.624)
}

function pickets(ctx,a,d){
  const {b,site}=ctx
  const length=d-a,f=T.sub(-32.922,(a+d)*.5,Math.PI/2)
  for(let u=0;u<length;u+=.301){
    const x=u-length/2,lean=.157+.034*Math.cos(u*5)
    const h=.619+.043*Math.cos(u*7)
    b.rod(point(f,x,-.082,0),point(f,x+.023,h,lean),.048,0xe8e8df,4,.043,M.paint)
    b.rod(point(f,x+.023,h,lean),point(f,x+.027,h+.067,lean+.022),.052,0xf6f4e9,4,.002,M.paint)
  }
  for(let y of [.134,.457])b.cub(f,0,y,.241*y,length,.047,.067,0xeeeeeb,M.paint)
  site.block(...f(0,.071),length,.147,f.a,'rail',.746)
}

function loadingYard(ctx){
  const {site,b}=ctx
  site.plaza(...T(-32.923,-8.496),18.407,111.913,T.a,'parking')
  site.plaza(...T(-43.61,-52.142),14.481,23.565,T.a,'slab')
  site.plaza(...T(-51.476,5.473),5.456,84.241,T.a,'slab')
  serviceBooth(ctx)
  pickets(ctx,25.132,31.947)
  pickets(ctx,34.137,44.828)
  const yard=T.sub(-29.424,1.566,-Math.PI/2)
  site.plaza(...yard(0,1.891),39.686,14.725,yard.a,'slab')
  for(let i=-3;i<=3;i++)b.cub(yard,i*6.432,-.044,1.747,.031,.009,12.456,0x818783,M.slate)
  twoWheelers(ctx,yard,[-16.407,-15.278,-14.177,-12.829,-11.743,-8.19,-7.13,-6.059,4.919,6.026,
    7.065,9.732,10.834,11.924,14.454,15.571,16.697].map((v,i)=>[v,-1.742+.22*Math.sin(i)]),145340,.782)
  for(let [x,z,a] of [[-27.212,2.669,.111],[-27.213,-8.924,-.211]]){
    const g=T.sub(x,z,Math.PI*.5+a)
    site.third.parked.push(serviceTrike(ctx,g,-.047,false))
  }
  for(let [x,z,id,a] of [[-36.579,-36.844,3,.05],[-36.664,-33.698,5,-.068],[-36.574,-27.238,0,.044],
    [-36.118,-16.264,4,.071],[-36.372,-12.992,1,.033],[-36.423,18.625,2,-.062],[-36.57,21.861,5,.024]]){
    const g=T.sub(x,z,Math.PI*.5+a)
    site.third.parked.push(parkedCar(ctx,g,site.floor(...g()),id))
    for(let s of [-1,1])stripe(b,g(1.558*s,-2.688),g(1.558*s,2.688),.064,0xece9db,site.floor(...g())+.009)
  }
  // The box truck marks the bend before the rear service drive.
  const van=T.sub(-33.386,-53.472,-.046)
  site.third.parked.push(deliveryTruck(ctx,van))
  for(let x of [-31.677,-35.093])stripe(b,T(x,-56.966),T(x,-49.818),.089,0xebecdf,-.043)
  for(let [a,d] of [[-43.78,-21.827],[24.134,38.406]])border(ctx,T(-28.421,a),T(-28.421,d),-.057,1.564,.889,'laurel')
  for(let z of [-26.677,-24.933,28.221,29.551])shrubs(ctx,[[-30.42,z,1.182]])
  // Whitewashed evergreens at the mouth of the service lane and the
  // smaller van bay on the opposite bank.
  for(let [x,z,h] of [[-27.84,-57.294,1.044],[-29.136,-51.836,1.167],[-30.142,-47.662,1.052],
    [-50.432,-48.281,1.135],[-50.971,-36.919,1.113],[-50.254,-29.11,1.052]]){
    shadeTree(ctx,T.sub(x,z),h,'camphor')
  }
  for(let x of [-46.331,-43.793,-39.014,-36.438])porcelainBall(ctx,x,-61.027)
  for(let s of [-1,1]){
    const g=T.sub(-47.871,-56.628+s*1.074,-Math.PI/2+.023*s)
    site.third.parked.push(serviceTrike(ctx,g,-.047,s>0))
  }
}

function roadEdges(ctx){
  const {site,b}=ctx,r=rng(881226)
  // The opposite sidewalk has a continuous belt of magnolias with
  // a few thin, winter-bare trees in the gaps by the fence.
  for(let z of [-58.384,-52.426,-45.137,-38.51,-30.831,-23.241,-16.24,-10.834,4.573,12.43,19.597,26.723,33.425,42.478]){
    const x=64.286+z*.033
    shadeTree(ctx,T.sub(x,z),r(.954,1.243),'camphor')
    if(z> -53&&z<31&&Math.cos(z)>.29){
      const p=T.sub(x+2.165,z+2.461,r(0,6.28))
      if(site.valid(...p(),.672)&&!site.roadAt(...p(),.812)&&!site.covered(...p()))bareTree(ctx,p,r(.67,.932),true)
    }
  }
  // Short curb sections, dark storm inlets and joints. Interrupt each
  // run at entrances, never adding a raised collision edge to the path.
  for(let [lo,hi,z] of [[-37.31,-31.8,49.976],[-26.432,-18.978,49.976],[-16.55,-2.704,49.976],
    [15.174,37.149,49.976],[-36.474,-21.282,59.71],[-3.381,19.914,59.71],[22.235,37.523,59.71]]){
    const side=z<55?-1:1,len=hi-lo
    b.cub(T,(lo+hi)/2,-.016,z,len,.168,.178,0xb6b4af,M.curb)
    b.cub(T,(lo+hi)/2,-.013,z-side*.202,len,.019,.209,0x908e86,M.gutter)
    for(let x=lo+.662;x<hi-.331;x+=1.061)b.cub(T,x,.069,z,.015,.006,.183,0x63645f,M.matte)
    const p=T.sub(lo+len*.7,z-side*.243)
    b.cub(p,0,-.018,0,.797,.044,.341,0x484f50,M.metal)
    for(let k=-6;k<=6;k++)b.cub(p,k*.057,.007,0,.029,.013,.303,0x343737,M.matte)
    for(let j=0;j<Math.ceil(len*.83);j++){
      const x=r(lo,hi),p=T.sub(x,z-side*r(.39,.79),r(-.36,.36)),id=j%4
      place(ctx,'windfall-'+id,p,site.floor(...p())+.006,b=>leaves(b,id),24,1,1,1,false)
    }
  }
  // A thin seam between adjacent parking slabs in the west yard and
  // a pair of battered black wheel stops in each of the far bays.
  for(let j=0;j<29;j++){
    if([3,11,14,17,20,22,23,24].includes(j))continue
    const z=46.447-3.069*j
    for(let s of [-1,1]){
      b.cub(T,-48.868,.016,z+s*.693,.131,.139,.588,0x434646,M.matte)
      for(let t of [-1,1])b.cub(T,-48.858,.088,z+s*.693+t*.139,.121,.015,.084,0xe3ba61,M.paint)
    }
  }
}

function southCourt(ctx){
  const {b,site}=ctx
  site.plaza(...T(-12.797,43.713),23.316,10.163,T.a,'slab')
  site.plaza(...T(6.941,44.95),16.497,12.61,T.a,'slab')
  site.plaza(...T(-31.876,50.058),20.174,6.812,T.a,'slab')
  // The south tree grates follow the trunks placed by taoGrove.
  for(let [x,z,h] of [[17.201,42.838,.531],[20.442,42.367,.496],[23.477,42.073,.581],[33.111,43.334,.497]]){
    bareTree(ctx,T.sub(x,z),h,true)
  }
  shrubs(ctx,[[16.54,42.133,.761],[18.17,42.371,.91],[22.212,42.297,.717],
    [24.585,43.166,.681],[26.912,42.507,.972],[30.674,41.209,.874]])
  // The transverse line of ball bollards has a central cycling gap.
  site.northeastRide.qingchun.bollards=new Set([52.576,53.418,56.27,57.112].map(z=>porcelainBall(ctx,-17.916,z,.283)))
  for(let [x,z] of [[-29.852,50.391],[-29.857,59.347],[-.745,50.379],[14.028,50.378]]){
    const g=T.sub(x,z)
    cone(ctx,g,site.floor(...g()))
  }
  for(let u of [-22.54,-10.24])forecourtBin(ctx,T.sub(u,42.056))
}

export function thirdGrounds(ctx){
  ctx.site.third={parked:[],bollards:[]}
  forecourt(ctx)
  northCourt(ctx)
  loadingYard(ctx)
  southCourt(ctx)
  roadEdges(ctx)
}
