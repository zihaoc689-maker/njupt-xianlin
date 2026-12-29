import * as T from 'three'
import {basin,bridgeLine as bridges} from './basins.js'
import {eastApproach,postalLanes} from './east-plan.js'
import {groveRoads,groveExit} from './grove-plan.js'
import {gateApproaches} from './perimeter.js'
import {chestnutStairs} from './hill-steps.js'
import {eastWalk,promenadePaving} from './dingxin.js'
import {planTraffic} from './transport.js'
import {planWest,westernBlocks} from './west-route.js'
import {chain,planSouthRide} from './route-profile.js'
import {layPavements,pave,markCrossings,utilities,serviceEdge} from './pavement.js'
import {M} from './mesh.js'
import {junctions,carriageway} from './road-joins.js'
import {pt,pts,X,Z,TAU,S,DEG,lerp,clamp,frame,curve,arc,offset,dist,middle,along,segmentDistance,contains,rng} from './math.js'
import {track,axis as trackAxis,juBack,juToe,juRoadY,juPathY} from './track-plan.js'
import {faculty,northeast,taoyuan,diningThree,training,opticsWing,opticsA,activities,serviceCenter,arena,labCourt,athletics,fieldGate,courtPortals,libraryEntry,courtCrossings,courtPlan} from './blocks.js'

export const rounds = [[835,2994,10],[1519,2852,10],[1468,1522,10],[1232,1043,9.8],[871,1243,10]]


export function layRoads(site){
  function road(name,width,points,walk=2.7,type='street',bend=0){
    return site.road(curve(points,false,bend),width,type,name,walk)
  }
  const blocks=(f,...points)=>points.map(p=>f(...p))
  const lane=(f,...points)=>road('',4.1,blocks(f,...points),0)
  const north=(...p)=>blocks(northeast,...p)
  const path=(width,...p)=>road('',width,pts(...p),0,'path')
  const trail=(name,...p)=>road(name,3.1,pts(...p),0,'trail',2)
  // Main axis, ring roads and links to the four gates.
  road('鼎新大道',20.4,pts(1180,2994,1180,2189),6.25,'axis')
  road('青春广场',8.2,pts(1180,2190,1180,1990,1191,1954,1191,1931),0,'path',1)
  road('文鼎路',11.4,pts(696,2995,835,2994,1180,2994))
  road('文鼎路',12.4,bridges,3.1,'bridge')
  road('文鼎路',9,pts(1519,2852,1732,2727),2.5)
  road('鼎山南路',10.4,pts(834,2189,1180,2189,1374,2189,1602,2192))
  const westRing=road('鼎山西路',10.2,pts(834,2994,838,2731,842,2446,841,2225,813,2096,770,1985,715,1903,651,1824,614,1741,610,1641,626,1530,680,1418,751,1324,818,1272,871,1243),2.9,'street',2)
  const gateDrive=road('西门',12,pts(663,2089,805.721,2089))
  // The drive ends *at* the west road. Its mathematical round end must
  // not lower the walk on the opposite (lawn) side of this T junction.
  gateDrive.endX=gateDrive.path.at(-1)[0]
  gateDrive.survey=()=>true
  road('鼎山北路',10.5,pts(871,1243,1232,1043))
  const gateRoad=road('鼎山北路',8.5,pts(1256,1086,1315,1066,1481,965,1643,879),2.1,'street',1)
  const trackRoad=road('鼎山北路',8,pts(1232,1043,1053,713,1033,673),2)
  const woods=road('鼎山北路',8.5,[athletics(135.95,104.483),athletics(294.511,103.422),...north([179,-316],[191,-310])],1.46,'street',1)
  const quarter=site.northeastRide={gateRoad,trackRoad,woods,parked:[],stops:[],racks:[]}
  gateRoad.survey=(x,z)=>{const [u]=athletics.local(x,z);return u>192&&u<325}
  trackRoad.survey=(x,z)=>athletics.local(x,z)[1]<155
  // The two concrete drives have flush shoulders, including the white
  // parking line facing the training pitch. Leave the foot route free.
  trackRoad.apron=(x,z)=>{const v=athletics.local(x,z)[1];return Math.min(6,Math.max(v-137.1,17.72-v))}
  gateRoad.apron=(x,z)=>{const u=athletics.local(x,z)[0];return Math.min(6,Math.max(u-287,211-u))}
  trackRoad.slabs=true
  woods.survey=(x,z)=>athletics.local(x,z)[0]<318
  woods.dark=true
  woods.verge=(x,z)=>athletics.local(x,z)[0]<288.25
  road('鼎峰路',11.4,pts(871,1243,628,807),2.6)
  road('鼎峰路',8.2,pts(722,974,277,1217),2)
  road('鼎峰路',7.6,blocks(faculty,[27.25,-2],[27.25,-107]),1.8)
  // End at the ring road. The narrower return serves the west wing,
  // leaving the full arc of the stone forecourt open for pedestrians.
  const labTurn=faculty(28.25+.75*(242.72-130)/127,242.72)
  road('鼎峰路',7.6,[...blocks(faculty,[27.25,-2],[27.25,88],[28.25,130]),labTurn],1.8)
  const stands=athletics.sub(-57.8,0,Math.PI/2)
  const access=road('鼎峰路',7.5,[pt(699,935),stands(30.24,-52.306),stands(30.115,-44.078),stands(30.227,-35.59),
    stands(34.521,-33.467),stands(52.712,-33.384),stands(64.923,-17.487),...pts(729,820,661,864)],1.3,'street',2)
  access.survey=()=>true
  road('鼎山东路',10.4,pts(1232,1043,1365,1280,1426,1407,1468,1522,1482,1626,1470,1744,1436,1848,1397,1963,1374,2057,1374,2189,1374,2396,1396,2520,1440,2651,1519,2852),2.75,'street',2)
  eastApproach(road('战邮路',11,pts(1468,1522,1837,1317),2.75))
  road('鼎山东路',7.3,pts(1456,1787,1575,1787,1629,1787,1702,1787),1.9).rise=juRoadY
  // The south end opens into the first canteen's forecourt, clear of the
  // parallel tree pits and the two groups of shared bikes.
  // The paving between the canteens is one 5.5 m footpath. Separate
  // sidewalks here would reserve an extra 3.2 m through its planting beds.
  // Hold the tangent until the end of the Lan colonnade, then bend
  // east in the open link between the two shop rows.
  site.meilanWalk=road('梅兰西街',5.5,pts(1405,2191,1405,2379,1405,2388,1446,2595,1479,2687),0,'path',1)
  const westGui=quarter.westGui=road('桃李路',7.8,[...pts(1664,1304,1573.639,1140.011,1556,1108,1473,968),northeast(69,-344)],1.7)
  // Poured concrete continues past the dining forecourt as far as
  // Qingchun Road. The bike bays, trees and kerb are individually set out.
  westGui.slabs=westGui.survey=(x,z)=>diningThree.local(x,z)[1]<56.1
  westGui.apron=(x,z)=>diningThree.local(x,z)[1]<56.1?0:6
  const qingchun=quarter.qingchun=road('青春路',6,north([-91,-66],[72,-66],[190,-66]),1.8)
  qingchun.survey=qingchun.slabs=(x,z)=>diningThree.local(x,z)[0]<56.6
  qingchun.apron=(x,z)=>diningThree.local(x,z)[0]<56.6?0:6
  road('桂苑路',6,pts(1430,1423,1649,1307,1796,1228),1.4)
  // Plazas and quieter lanes across the teaching courtyards.
  for(const v of [2861,2558,2418,2284]){
    const passage=path(7,841,v,1180,v)
    if(v===2558)site.teachingLink={left:passage,f:frame(...passage.path[0]),cars:[],trees:[],lights:[]}
  }
  path(7.6,841,2709,1046,2709)
  path(9,1102,2706,1180,2706)
  path(10,1009,2994,1009,2699)
  path(10,1013,2618,1013,2510)
  path(6,1073,2421,1073,2242)
  path(4.4,863,2284,863,2860)
  path(4.4,1009,2784,924,2784)
  path(4.4,1035,2705,1035,2860)
  path(5,1009,2913,1053,2913)
  path(3.6,841,2911,866,2911,881,2894,939,2861)
  path(3,881,2894,881,2930,911,2994)
  path(3.6,847,2730,780,2730,780,2810,835,2810)
  // West of Dingxin, continue past the grove to the library crossing.
  const teachingWalk=site.teachingWalk=path(6.32,1146,2189,1146,2860)
  teachingWalk.name='鼎新大道西侧步道'
  path(5,794,2992,780,3027,780,3157,965,3157,1031,3119,1026,3053,988,3019,851,3016,845,2993)
  path(4,822,2992,822,3092,780,3092)
  path(4,1030,3096,1118,3096,1128,3004)
  path(3.8,822,3092,866,3092,869,3077,951,3077,954,3092,1031,3092)
  path(3.8,846,3157,761,3213)
  road('南门',8.8,pts(1135,3188,1135,2994),2)
  road('南门',8.8,pts(1225,3150,1225,3030,1225,2994),2)
  // Lake walk and wooded slopes.
  trail('环湖步道',1180,2742,1232,2720,1288,2714,1341,2744,1397,2762,1448,2787,1478,2827,1466,2854,1435,2896)
  trail('栗子山小径',1180,2688,1220,2686,1310,2633,1380,2643,1437,2647)
  trail('栗子山小径',1174,2530,1230,2515,1262,2478,1308,2451,1379,2438)
  trail('栗子山小径',1180,2312,1231,2320,1280,2292,1293,2271,1335,2266,1374,2305)
  trail('栗子山小径',1293,2190,1293,2238,1293,2259,1293,2271,1331,2341, 1305,2404,1308,2451,1269,2530,1321,2597,1340,2684,1356,2751)
  trail('栗子山小径',1180,2395,1242,2370,1318,2405,1376,2381)
  path(3.5,1389,2410,1608,2410)
  site.canteenNorthLane=path(3.5,1427,2601,1619,2601,1625,2519)
  site.canteenSouthLane=path(3.4,1469,2758,1597,2758,1597,2600)
  path(4.4,1522,2192,1522,2000)
  path(5,1392,2000,1655,2000)
  path(3.3,1420,1906,1672,1906)
  // Pass around the projecting east wing of Ju 21, then rejoin the
  // existing inner walk. Retain the original crossing opposite the steps.
  site.juTrackPath=road('',3.5,[courtCrossings[1],track(trackAxis,juBack),track(trackAxis,105.4),
    track(52.48,107.1),track(60.8,112.5),track(64,113.44),track(64,juToe),
    ...pts(1681,1816,1681,1849,1655,1875,1655,2000)],0,'path')
  site.juTrackPath.rise=juPathY
  path(3.7,1506,2003,1506,2189)
  // The library fronts the lawn to the west.
  site.archiveLane=road('',5,pts(1180,1973,1337,1973,1393,2000),0,'path')
  site.archiveLane.finish='service'
  path(5.2,1354,1982,1354,2189)
  site.libraryWalk=road('',6,[pt(1180,2078),libraryEntry(0,14.28)],0,'path')
  trail('丹桂苑',842,1874,854,1898,887,1904,962,1909,1064,1916,1172,1918)
  // The peach garden opens by the optics building, beyond the last
  // stretch of uninterrupted lawn. Its entrance faces Dingshan West.
  const peach=chain(westRing.path)(653.627,8).sub(0,0,Math.PI)
  const peachRoute=road('嘉环桃李园',2.119,[
    ...blocks(peach,[-3.083,.372],[-3.083,-5.35],[-3.919,-10.1],[-4.176,-16.33],[-1.433,-23.976]),
    ...pts(832,1959,886,1970,956,1952,1029,1967,1190,1973)
  ],0,'trail',2)
  site.peach={f:peach,route:peachRoute,solids:[],benches:[]}
  site.plaza(...peach(.862,-3.011),11.247,6.445,peach.a,'stone')
  trail('登山步道',1191,1902,1192,1874,1168,1844,1180,1802,1144,1752,1148,1716,1142,1681,1142,1656)
  trail('登山步道',1142,1656,1142,1635,1101,1611,1136,1581,1203,1540,1219,1495,1296,1447,1394,1430,1421,1454,1451,1476,1455,1489,1441,1506,1423,1495,1415,1488)
  // The hill path comes down to the east side of the humanities block.
  // The concrete shortcut across the meadow is a separate, level walk.
  road('鼎山环路',2.76,[...pts(980,1800,966,1832,947,1831,951,1737,945,1665,910,1582),
    ...blocks(serviceCenter,[-246,36.19],[-220.3,32.616],[-207.813,29.84],[-207.813,19.327])],0,'trail',2)
  const meadow=curve(pts(1067,1454,1246,1417,1361,1343,1396,1344),false,2).slice(-11)
  const stones=road('草地汀步',2.19,meadow,0,'trail')
  stones.draw=b=>meadowSlabs(b,site,meadow,stones)
  trail('鼎山环路',1212,1973,1317,1921,1362,1841,1377,1752,1400,1627,1415,1488).running=true
  // Western academic quarter and northern residences.
  const lab=(...p)=>lane(training,...p),ne=(...p)=>lane(northeast,...p)
  const west=(...p)=>lane(faculty,...p)
  const scienceNorth=groveRoads(site,road).west
  // Between the two laboratories the avenue has a continuous planted
  // kerb. The internal lane turns behind the hedge, not across the walk.
  const scienceCourt=lab([-137.194,27],[30,27])
  const labCross=lab([-157,78],[30,79],[30,137])
  lab([30,-190],[30,79])
  lab([-38,-26],[-38,79])
  road('',4.1,[training(139,-192),training(138,-98),serviceCenter(...groveExit)],0)
  site.labAccess=road('',4.1,[labTurn,...curve([labCourt(-47.09,65.2),training(-21,-154),
    labCourt(-53.89,57.23)],false,2),training(30,-154)],0)
  const spur=road('',4.1,[...blocks(training,[30,-99],[173,-99]),activities(-14.311,36)],0)
  spur.slabs=true
  spur.flush=true
  spur.survey=()=>true
  const office=serviceCenter
  // Approach from Dingshan East, turn past the lanterns at the security
  // office and follow the west loading apron to the activities block.
  const link=activities(95,53),corner=office(-45.616,-39.172)
  const loop=road('',5.633,[office(64.017,25.683),office(-41.411,25.683),
    ...curve([office(-41.411,25.683),office(-45.616,25.683),office(-45.616,21.441)],false,2).slice(1),
    corner,link],0)
  loop.slabs=true
  loop.flush=true
  loop.survey=()=>true
  // Follow the continuous drive from the theatre forecourt, past the
  // garage mouth, back to the *same* west wall of the clinic. There is no
  // dog-leg through the field. Short front spurs join the ring roads.
  const act=(width,...path)=>{
    const r=road('',width,blocks(activities,...path),0)
    r.flush=true
    r.slabs=true
    r.survey=()=>true
    return r
  }
  const entry=act(5.728,[30.281,-70.14],[30.281,-46.829])
  const face=act(5.381,[95.278,-44.631],[67,-46.829],[-26.445,-46.829])
  const westLane=act(5.214,[-14.311,-46.829],[-14.311,53.081])
  westLane.lift=.0026
  entry.lift=.0032
  site.activity={frame:activities,entry,face,westLane,spur,parked:[],cycles:[],fittings:[],lights:[],trees:[]}
  site.services={frame:serviceCenter,loop,linkWest:westLane,ramps:[],parked:[],cycles:[],fittings:[]}
  const [,sportsJunction]=athletics.local(...courtPortals[1])
  // The service lane follows the south and east fences of the practice
  // lawn. Its bend also reaches the cross path to the basketball courts.
  const back=quarter.back=road('',5.414,[...pts(1073,1145,988,1002),
    ...curve(blocks(athletics,[39.74,91.012],[48.953,87.714],[60.428,76.006],[77.035,52.331],
      [82.931,27.446],[86.938,22.691],[95.42,22.663],[120.447,22.658],[125.339,21.498],
      [126.031,15.667],[126.031,sportsJunction]),false,2)],0)
  back.slabs=true
  back.survey=()=>true
  // The service drive bends along the track, then follows the short
  // training wing and ends flush on the straight lane beside the gym.
  const junction=pt(988+85*.021,1002+143*.021)
  const bend=curve([stands(-30.279,-41.147),stands(-51.962,-41.256),stands(-57.719,-39.823),
    stands(-62.815,-24.134),stands(-65.227,-21.358),stands(-71.764,-19.429),arena(-16.882,-65.672),arena(6.16,-59.915),
    arena(18.932,-55.168),arena(31.886,-50.503),arena(44.065,-48.227),arena(53.91,-48.33),junction],false,2)
  const service=site.trackLane=road('',5.134,[pt(742,1018),stands(-30.117,-50.547),...bend],0)
  service.gym=true
  road('',4.1,[...pts(674,896,705,857),stands(30.248,-40.811)],0)
  road('',4.1,pts(746,836,757,801),0)
  ne([-88,-370],[39,-370],[39,-344])
  ne([-88,-344],[69,-344])
  // The concrete lane reaches the blue shed. It terminates before the
  // tree belt where the video turns back onto asphalt.
  quarter.westGui.stop=athletics(294.58,74.632)
  const serviceDrive=ne([-25,-192],[-25,-66])
  serviceDrive.flush=serviceDrive.slabs=true
  serviceDrive.survey=()=>true
  ne([-85,-254],[69,-254])
  road('',3.3,blocks(taoyuan,[-96,.251],[-18,.251],[-7,2.85],[72,2.85]),0,'path')
  // Keep the service lane outside the full run-off of both handball courts.
  ne([-37,115],[-37,94],[59,94],[59,115])
  ne([170,52],[190,-66],[191,-191],[191,-310])
  road('',3.3,north([69,-124.62],[191,-124.62]),0,'path')
  road('',3.3,north([69,-251.5],[191,-251.5]),0,'path')
  const shops=quarter.shops=ne([79,-316],[79,-191])
  shops.slabs=true
  shops.survey=()=>true
  ne([62,-66],[62,51])
  road('',3.3,north([72,-3.92],[181,-3.92]),0,'path')
  west([-134.4,-91],[198,-91])
  west([-137,-43],[198,-43])
  west([-138.31,-2],[-125.9,-2])
  west([-140,77],[29,77])
  west([-140,131],[28,131])
  west([-140,202],[28,202])
  const {k}=site.westSide=westernBlocks(westRing)
  lane(faculty,[-140,233],faculty.local(...k(58.827,-22.613)),faculty.local(...k(69.721,-10.683)),[28,233])
  // At K the flat access bends south of the broad entrance steps. Use
  // the same spine for the stone strip, lowered kerb and route finder.
  site.kLane=road('',4.1,[faculty(-108,287),k(-20.426,-28),k(-13.52,-25.043),
    k(-10.404,-22.57),k(-8.678,-19.034),k(-8.678,3.784),k(-8.135,6.312),
    k(-6.973,8.45),k(-5.4,10.58),k(-4.354,12.83),k(-4.121,15.543),k(-4.121,18.934)],0)
  // Only the routing line runs into the avenue. End the surface at
  // the dropped kerb, short of the yellow fire access restriction.
  site.kLane.draw=b=>band(b,[...site.kLane.path.slice(0,-2),k(-4.235,13.656)],4.1,.005,0xc2bdb7,M.forecourt)
  west([-134.4,-91],[-137,-43],[-138.31,-2],[-141,77],[-141,274],[-108,287])
  west([-30,-91],[-30,77])
  west([85,-91],[85,79],[27,79])
  west([-84,-91],[-84,78])
  west([-134.9,-82],[198,-82])
  west([-140,37],[27,37])
  const entranceDrive=site.services.drive=road('',4.42,[activities(77,-45.981),activities(77,40),
    office(49.397,-27.68),office(49.397,25.683)],0)
  entranceDrive.lift=.0026
  entranceDrive.flush=true
  entranceDrive.survey=()=>true
  entranceDrive.slabs=true
  for(const [u,v,r] of rounds) {
    const x=X(u),z=Z(v)
    site.road(arc(x,z,r+6.4,48),10,'round','环岛',2.2)
    site.pole(x,z,r,'island',1.1)
    site.reserve(x,z,2*r+7,2*r+7)
  }
  eastWalk(site)
  const westEntry=fieldGate(-1,34),eastEntry=fieldGate(-1,8)
  site.northSportsWalks=courtPortals.map((portal,i)=>{
    const [,v]=athletics.local(...portal)
    const path=i===0?[eastEntry(),eastEntry(0,6.19),athletics(65.4,v)]:[athletics(65.66,v)]
    return road('',i?3.125:3.064,[...path,portal],0,'path')
  })
  site.northSportsWalks.push(road('',3.572,[westEntry(),pt(757,801)],0,'path'))
  site.southCourtWalk=road('',courtPlan.walk,courtCrossings,0,'path')
  // The brick footway, landings and flight are built with the courts.
  // Keep one centreline for the survey and the map.
  site.southCourtWalk.edging=courtPlan.edging
  // The paving ends at the two benches behind the parking bays. There
  // is open grass between them and the first bend of the grove walk.
  site.services.lawn=road('',1.634,blocks(serviceCenter,[-45.416,-14.267],[-65.663,-14.267]),0,'path')
  site.activity.east=act(5.268,[77,10.227],[95.66,10.227])
  // Two parallel service lanes between teaching blocks 3 and 4.
  // The north one rejoins the existing paved walk at the inner crossing.
  const drive=site.teachingLink,len=(1009-841)*S
  drive.len=len
  drive.right=road('',4.28,[drive.f(0,9.798),drive.f(len,9.798)],0,'path')
  drive.left.survey=(x,z)=>x<drive.f.x+len
  drive.left.draw=b=>{
    band(b,[drive.f(),drive.f(len,0)],7.04,-.031,0x7e8083,M.asphalt)
    band(b,[drive.f(len-.028,0),drive.left.path[1]],7,-.037,0xd5cbbd,M.paving)
  }
  drive.right.draw=b=>band(b,drive.right.path,4.307,-.031,0x777b83,M.asphalt)
  chestnutStairs(site)
  // At the far end of the orchard a surfaced lane reaches the path up
  // the hill and bends around the projecting end of Electrical A. Use a
  // circular quarter-turn and a small fillet between the two wings.
  const eastReturn=labCross.path[1],turnU=opticsA.local(...eastReturn)[0],y=20.428,r=11.864
  const turn=Array.from({length:13},(_,i)=>{
    const a=Math.PI*i/24
    return opticsA(turnU-r+Math.sin(a)*r,y-r+Math.cos(a)*r)
  })
  const optic=site.westOptic=road('电光学科楼前路',6.64,[
    chain(westRing.path)(701.734)(),opticsWing(-19.133,26.887),opticsWing(19.621,26.887),
    opticsWing(23.329,26.641),opticsA(-19.017,y+.452),opticsA(-14.359,y),
    ...turn,eastReturn
  ],0)
  optic.survey=()=>true
  optic.at=chain(optic.path)
  const inner=road('',5.122,blocks(training,[-132.87,-28.669],[-136.264,-14.762],
    [-137.194,1.918],[-137.194,59.552],[-135.811,78.113]),0)
  // Separate the incoming and outgoing channels at the small planted
  // refuge. Both connect to the access road south of the main court.
  const fork=road('',4.323,blocks(training,[-155.481,84.833],[-139.261,84.833],
    [-136.023,84.292],[-133.91,82.689],[-130.894,79.512],[-127.626,78.157]),0)
  for(let r of [inner,labCross,scienceCourt,scienceNorth,fork])r.survey=()=>true
  labCross.flush=fork.flush=inner.flush=true
  site.scienceFront={inner,fork,north:scienceNorth,court:scienceCourt,cross:labCross,fixtures:[],parked:[]}
  gateApproaches(site)
  const {east}=planSouthRide(site)
  // Across from Canteen 1 the gap beside the cloth banner continues
  // into a tree-lined walk. The camera sees the first stretch only.
  // Blend its far bend into the nearest point of the existing lake loop.
  const start=east(109.245)
  const shorePath=site.streets.find(r=>r.name==='环湖步道').path
  const target=start(-12.78,-69.91)
  const join=shorePath.reduce((a,b)=>dist(b,target)<dist(a,target)?b:a)
  site.canteenGrove=road('南一食堂对面林间小路',2.396,[
    ...blocks(start,[0,-7.463],[.097,-15.97],[.441,-26.748],[-.017,-34.15],
      [-3.381,-39.983],[-9.313,-52.47],[-10.53,-60.17]),join
  ],0,'path',1)
  planWest(site)
  planTraffic(site)
  postalLanes(site)
  layPavements(site)
}

function band(batch,points,w,height,tint,mode=0,land=null,margin=0){
  const pa=offset(points,margin-w*.5),pb=offset(points,margin+w*.5)
  let l=0
  for(let i=1;i<points.length;i++){
    const a=pa[i-1],b=pb[i-1],c=pb[i],d=pa[i]
    const end=l+dist(points[i-1],points[i])
    if(land){
      land.drape([[...a,0,l],[...b,w,l],[...c,w,end],[...d,0,end]],height,
        (p,q,r,uv)=>batch.tri(p,q,r,tint,mode,1,uv))
    }else{
      const v=p=>[p[0],typeof height==='function'?height(...p):height,p[1]]
      const material=typeof mode==='function'?mode(...points[i-1]):mode
      const width=material===M.asphalt?1:w
      const tone=material===M.roadSlab?0xbab9b7:typeof tint==='function'?tint(...points[i-1]):tint
      batch.quad(v(a),v(b),v(c),v(d),tone,material,[0,l,width,l,width,end,0,end])
    }
    l=end
  }
}
// Two irregular rows set directly in grass. Drape each individual slab
// onto the same height grid as the hillside, even at the western crest.
function meadowSlabs(b,site,path,trail){
  const rand=rng(145536)
  const tint=[0xd0c7b6,0xc8bdab,0xe3d9c4,0xb4aa9c,0xe5dfd1]
  along(path,.711,(x,z,a)=>{
    for(let s of [-1,1]){
      const g=frame(x,z,a).sub(s*.107+rand(-.037,.044),s*rand(.34,.521),rand(-.154,.155))
      if(site.roadAt(...g(),.274,trail))continue
      const w=rand(.367,.464),d=rand(.423,.655)
      const pts=[[-1,1],[1,1],[1,-1],[-1,-1]].map(([u,v])=>[...g(w*u*.5,d*v*.5),u*w*.5,v*d*.5])
      const col=tint[Math.floor(rand(0,tint.length))]
      site.land.drape(pts,-.068,(p,q,r,uv)=>b.tri(p,q,r,col,M.meadowStone,1,uv))
      for(let j=0;j<4;j++){
        const p=pts[j],q=pts[(j+1)%4]
        const at=([x,z],h)=>[x,site.elevation(x,z)+h,z]
        b.quad(at(p,-.135),at(q,-.135),at(q,-.068),at(p,-.068),0x9d927f,M.concrete)
      }
    }
  },.296)
}
export function renderRoads(b,site){
  for(const {x,z,w,d,angle,type,draw} of site.squares) {
    if(draw){draw(b);continue}
    if(type==='slab'){
      b.floor(x,-.047,z,w*2,d*2,0xb9b8b4,angle,M.roadSlab)
      continue
    }
    const color={forecourt:0xbab8b1,pavers:0xe4dfd3,gravel:0xe3d6b7,stone:0xc8c4bb,red:0xdfb49b,blue:0xa2bdc9,parking:0xbab7ac}[type]
    b.floor(x,-.061+(type==='stone'?.006:0),z,w*2,d*2,color,angle,type==='gravel'?M.gravel:type==='parking'?M.paving:type==='forecourt'?M.forecourt:M.tile)
  }
  const joins=junctions(site.streets)
  let roadId=0
  for(const r of site.streets){
    const {path,width:w,type,walk}=r
    const axis=type==='axis', trail=type==='trail',sidewalk=type==='path'
    const height=roadId++*.000003
    if(r.draw){r.draw(b);continue}
    if(r.promenade){
      promenadePaving(b,r,M)
      continue
    }
    const at=h=>r.rise?(x,z)=>h+r.rise(x,z):h
    if(trail||sidewalk){
      if(r===site.peach.route)band(b,path,w,-.037+height,0xb8b6ad,M.cutStone,site.land)
      else if(trail)band(b,path,w+.24,(r.running?-.047:-.037)+height,r.running?0xc97f67:0xd0b792,M.path,site.land)
      else {
        band(b,path,w+.24,at(-.046+height),0xafa295,M.gravel)
        if(r===site.teachingWalk)band(b,path,w,-.037+height,0xb6afa3,M.westPaving)
        else if(r===site.canteenGrove)band(b,path,w,-.037+height,0xaca390,M.cutStone)
        else if(r.finish==='service')band(b,path,w,-.037+height,0xa8a7a5,M.asphalt)
        else if(r.name==='青春广场')band(b,path,w,-.037+height,0xc8c6be,M.libraryCourt)
        else band(b,path,w,at(-.037+height),0xd5cbbd,M.paving)
      }
      continue
    }
    // A few millimetres of priority at the crossings keep the poured
    // concrete from flickering through the adjoining blacktop.
    const poured=r===site.northeastRide.trackRoad||r===site.northeastRide.westGui
    const roadY=(type==='round'?.006:poured?.0032:r.lift||0)+height
    const asphalt=r.finish??(r.survey?(x,z)=>r.survey(x,z)?0xa8a7a7:0x6b7076:0x6b7076)
    const mode=typeof r.slabs==='function'?(x,z)=>r.slabs(x,z)?M.roadSlab:M.asphalt:
      r.slabs?M.roadSlab:axis?M.avenue:M.asphalt
    if(walk){
      const gate=r===site.northeastRide.gateRoad
      band(b,path,w+walk*2,at(-.026+height),gate?0x595d66:0xd5cdc1,poured||r===site.northeastRide.qingchun?mode:gate?M.asphalt:M.tile)
    }
    carriageway(b,joins.get(r),roadY,axis?0xcfc5b4:r.dark?0x5f6266:r===site.northeastRide.gateRoad?0x595d66:asphalt,mode)
    if(walk)pave(b,r,roadId-1)
    else if(!r.flush)b.near(141,()=>serviceEdge(b,site,r,roadY))
    b.near(97,()=>utilities(b,site,r))
    if(!axis && type!=='round' && w>=7.6 && type!=='bridge'){
      along(path,5.75,(x,z,a,k)=>{
        if(r.survey?.(x,z))return
        const hit=site.roadAt(x,z,2,r)
        if(hit&&hit.width>6||r.crossings?.some(f=>Math.hypot(x-f.x,z-f.z)<4.82))return
        b.floor(x,.013,z,2.4,.12,0xf9e4af,a,M.stripe)
      },3)
    }
  }
  for(const [u,v,r] of rounds){
    const x=X(u), z=Z(v)
    b.post(x,z,-.24,.27,r+.3,0xc2bcb3,48,r+.3,M.rock)
    b.post(x,z,.26,.31,r,0x7ea04f,48,r,M.grass)
  }
  markCrossings(b,site)
  // Streets outside the campus boundary, visible from gates and terraces.
  let level=0
  for(const r of site.outside){
    const {width:w,path,walk}=r,h=r.height??(-.021+level++*.002)
    band(b,path,w+walk*2,h-.021,0xc5bfb5,M.paving)
    band(b,path,w,h,0x777b80,M.asphalt)
    for(const line of r.striping||[path])for(const s of [-1,1]){
      band(b,line,.133,h+.009,0xf2ce77,M.stripe,null,s*.14)
      const lane=w>32?4:w>20?3:2
      for(let j=1;j<lane;j++)along(offset(line,s*w*.5*j/lane),6.1,(x,z,a)=>{
        if(!site.outerRoadAt(x,z,2,r))b.floor(x,h+.009,z,2.68,.137,0xf1f0e1,a,M.stripe)
      })
      along(offset(line,s*(w*.5-.39)),2.23,(x,z,a)=>{
        if(!site.outerRoadAt(x,z,1.08,r))b.floor(x,h+.009,z,2.235,.153,0xecece4,a,M.stripe)
      })
    }
  }
  for(const {width:w,path,walk} of site.approaches){
    band(b,path,w+walk*2,-.034,0xd6cdbf,M.paving)
    band(b,path,w,-.025,0x6e747a,M.asphalt)
    if(dist(...path)>14){
      const [p,q]=path,f=middle(p,q)
      const stripe=f.sub(.83-dist(p,q)*.5,0)
      const n=Math.round((w-.4)/.985)
      for(let j=0;j<n;j++){
        const [x,z]=stripe(0,(j+.5-n*.5)*.985)
        b.floor(x,.011,z,1.62,.49,0xfff9e3,f.a,M.stripe)
      }
    }
  }
}
export function terrain(b,site) {
  // Cut out the joined basin, retaining the original flat meadow beyond
  // its bounds. Keep the inner perimeter identical to the bank mesh.
  const patch=(left,right,north,south)=>b.floor((left+right)*.5,-.118,(north+south)*.5,right-left,south-north,0x96b96a,0,M.grass)
  // The garage ramp and both woodland channels cut below the grass.
  const holes=[site.activity?.ramp?.hole,site.grove?.swale.hole,site.grove?.meadow.hole].filter(Boolean)
  if(holes.length){
    const points=holes.flat(),xs=points.map(p=>p[0]),zs=points.map(p=>p[1])
    const l=Math.min(...xs)-2,r=Math.max(...xs)+2,n=Math.min(...zs)-2,s=Math.max(...zs)+2
    patch(-5120,5120,-5730,n);patch(-5120,5120,s,-180)
    patch(-5120,l,n,s);patch(r,5120,n,s)
    const vector=p=>new T.Vector2(...p)
    const frame=[[l,n],[r,n],[r,s],[l,s]].map(vector)
    const edge=[...frame,...points.map(vector)]
    const at=i=>[edge[i].x,-.118,edge[i].y]
    site.grove?.swale.draw(b)
    site.grove?.meadow.draw(b)
    for(const [i,j,k] of T.ShapeUtils.triangulateShape(frame,holes.map(loop=>loop.map(vector))))
      b.tri(at(i),at(k),at(j),0x96b96a,M.grass)
  }else patch(-5120,5120,-5730,-180)
  patch(-5120,5120,64,4170)
  patch(-5120,0,-180,64);patch(234,5120,-180,64)
  const outer=[[0,-180],[234,-180],[234,64],[0,64]]
  const polygon=[...outer,...basin].map(([x,z])=>new T.Vector2(x,z))
  const point=i=>[polygon[i].x,-.118,polygon[i].y]
  for(const [i,j,k] of T.ShapeUtils.triangulateShape(polygon.slice(0,4),[polygon.slice(4)]))
    b.tri(point(i),point(k),point(j),0x96b96a,M.grass)
  site.land.mesh((a,q,c,n)=>b.tri(a,q,c,0x93b466,M.grass,1,undefined,n))
}
