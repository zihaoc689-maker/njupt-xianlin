import sharp from 'sharp'
import {mkdir,stat,writeFile} from 'node:fs/promises'
import {teachingCue} from './teaching-reel.mjs'
import {teachingViews} from '../src/teaching-views.js'
import {rideStops,pairs,extras} from '../src/visits.js'

// The IDs match the last six digits of the local video names or, for unnamed
// clips, the first eight characters. No absolute paths or clips are packaged.
export const films=[
  ['37e2371b','梅兰一条街夜行',0],
  ['72280ce7','门廊与校风墙',1],
  ['e924c796','文苑路对街回望',1],
  ['f3bd300d','旗台与校门外广场',1],
  ['155918','南门与校史馆',2],
  ['155810','中博湖圆楼岸线',2],
  ['155535','咖啡亭与栗子山',2],
  ['161255','文鼎路至鼎山北路',2],
  ['162426','北操场西看台',2],
  ['162539','桂苑至看台车道',2],
  ['162747','足球场与东看台',2],
  ['164251','新体育馆',2],
  ['164204','事务中心与门诊部',2],
  ['164219','青春剧场与活动中心',2],
  ['88a6d926','环骑南三食堂',3],
  ['145158','桃苑内街',3],
  ['145340','桃苑宿舍',3],
  ['145536','桃苑西侧草地',3],
  ['145810','战邮广场',3],
  ['150139','南区运动场',3],
  ['150338','微型消防站',3],
  ['150453','菊苑门前',3],
  ['150612','南二食堂北侧',3],
  ['150834','档案馆与校友之家',3],
  ['150939','图书馆西门',3],
  ['151145','图书馆南侧',3],
  ['151335','鼎新大道西侧',3],
  ['151751','教学楼架空层',3],
  ['141809','南门至南一食堂',4],
  ['cc7c657d','南一至南二食堂',4],
  ['8f928f6d','南二食堂至战邮广场',4],
  ['f227efb5','东门内外',5],
  ['1d2a4b05','取餐小道',5],
  ['389fecf8','战邮路和自行车',5],
  ['0fc9362a','邮局和红篷',5],
  ['1f57b915','快递区与林间路',5],
  ['771cb334','学生事务服务中心南侧',6],
  ['997834f8','林间小路和文科楼',6],
  ['f3169dfa','计算机学科楼南侧',6],
  ['6cf00b68','东门内的战邮路',7],
  ['baa2828b','宣传栏和北台阶',7],
  ['9d8d521c','网球场与林下健身区',7],
  ['9f69eab8','排球场西侧',7],
  ['0715ed95','篮球场和看台北端',7],
  ['b12e5fbd','从看台到直道',7],
  ['61609585','旗杆、饮料机与寄存柜',7],
  ['6c435ea8','看台南端和菊苑',7],
  ['00ccf299','起跑线与弯道',7],
  ['d687b09c','南弯道至微型消防站',7],
  ['6b14a19d','教一 · 求是楼',8,'teach1'],
  ['87293d1a','教二 · 知行楼',8,'teach2'],
  ['56e1a3ac','教三 · 博雅楼',8,'teach3'],
  ['2ef2ebef','教四 · 人工智能学院',8,'teach4'],
  ['6178eb23','教二教三连廊',8,'link'],
]

// A camera can be in open space now but completely obstructed in the
// original release. Those stops get a single photo instead of a wipe.
const solo=new Set(['stadium-gate','swing','shop-table','cargo-bike','mei-cross','mei-mart','partners','fire-case',
  'menu-rail','lan-parcels','lan-pickup','orange-ladder','print-table','coffee-stand','print-court','book-return','fruit-pass'])
// The previous version had sealed walls across the new interior paths.
// Only the four approaches and the lane have an unobstructed baseline.
const entrances=new Set(['t1-portland','t1-entry','t1-columns','t2-entry','t3-entry','t4-entry','link-shed',
  'link-lane','link-trikes','link-portico','link-steps','link-west','link-end'])
for(const [id] of teachingViews)if(!entrances.has(id))solo.add(id)
export const paired=([id])=>!solo.has(id)
export const all=[...rideStops,...pairs,...extras]
// Video seeking belongs to the album only. Daytime view stops must
// not advance the evening crowd clock when a player visits them.
const rideCue={
  'track-post':5.3,'track-hump':9.4,'track-cams':14.2,'track-cross':20.7,
  'track-give':26.3,'track-curb':28.6,'track-safety':34.2,'track-panel':35.9,
  'track-slope':38.1,'track-stairs':39.9,'track-nosings':41.7,'track-wall':42.2,
  'track-poster':45.1,'track-tennis':50.4,'track-gym':57.9,'track-gym2':61.3,
  'track-door':69.6,'track-rules':72.8,'track-descent':77.1,'track-shelter':81.2,
  'track-basket':86.5,'track-bin':87.4,'track-edge':93.5,'track-tiers':95.7,
  'track-straight':99.8,'track-grass':104.7,'track-flag':108.3,'track-kiosk':114.7,
  'track-cold':121.2,'track-lock':123.1,'track-seat':125.8,'track-tile':129.2,
  'track-truss':130.3,'track-bench':135.9,'track-light':138.5,'track-end':142.8,
  'track-dorm':144.4,'track-guy':145.4,'track-numbers':154.3,'track-nets':160.3,
  'track-bend':164.4,'track-line':166.8,'track-sectors':171.8,'track-drain':179.2,
  'track-marks':184.6,'track-grove':189.4,'track-poplar':192.7,'track-rail':195.8,
  'track-dorm2':202.1,'track-trail':203.2,'track-turn':212.35,'track-fire':215.4,
  'service-start':0,'service-lot':7.4,'service-fins':13.1,'service-red':22.4,'service-turn':34.7,
  'grove-entry':43,'grove-water':45.4,'grove-lamp':49.4,'grove-bend':57.1,'grove-field':66.2,
  'grove-straight':75.2,'grove-row':82.2,'grove-materials':85.8,'grove-end':96.5,'arts-square':100.1,
  'arts-stair':105.6,'arts-west':112.5,'arts-bays':115.4,'police-way':121.8,'police-room':126.5,
  'police-bike':136.4,'police-trees':141.4,'cs-bridge':154.9,'cs-span':156.5,'cs-lane':161.6,
  'cs-vine':167.6,'cs-tower':178.4,'cs-cross':185.4,'cs-glass':188.6,'cs-south':193.6,
  'east-gate':33.4,'east-shade':3.4,'east-notice':5.3,'east-lockers':12,'east-readers':22.7,
  'east-boxes':37.4,'east-trike':42,'east-stall':46.8,'east-sign':53.3,'east-bikes':57,
  'east-post':68.3,'east-lane':74.5,'east-truck':78.6,'east-parcels':84.4,'east-sort':89,
  'third-market':5,'third-south':9.5,'third-taoli':18.5,'third-health':22,
  'third-east':25.4,'third-stairs':27.3,'third-side':38.3,'third-north':42,
  'third-terrace':44.1,'third-pickup':54.2,'third-west':58.5,'third-lane':63.6,
  'third-corner':15,'third-tank':16.1,'third-parking':0.6,'third-kiosk':62.4,
  'south-departure':15,'bridge-cross':23,'east-junction':38,'east-start':53,
  'dining-lane':61,'red-canopy':65.6,'east-parking':73.3,shops:82,market:99.8,
  pedestrians:105,'south-bikes':111.5,'second-front':115.5,'east-library':125,
  'ju-lane':131,'slope-view':137.5,'track-side':149,'zhanyou-turn':161,'zhanyou-front':178
}
export async function photoIndex(base){
  const labels=all.map(row=>{
    const [id,title,text,pose,clip,cue]=row
    return {id,title,text,cue:cue??teachingCue[id]??rideCue[id],compare:!extras.includes(row)&&paired(row),
      ...(clip?{clip,cycling:!!pose[6],dusk:pose[4]===1,night:pose[4]===2}:{})}
  })
  const data='window.walkFilms = '+JSON.stringify(films)+'\nwindow.walkFrames = '+JSON.stringify(labels,null,2)+'\n'
  await mkdir(base+'/thumbs',{recursive:true})
  for(const {id} of labels){
    const src=base+'/'+id+'.jpg',dest=base+'/thumbs/'+id+'.webp'
    const input=await stat(src).catch(()=>null)
    if(!input)continue
    if((await stat(dest).catch(()=>null))?.mtimeMs>=input.mtimeMs)continue
    await sharp(src).resize(320,180).webp({quality:86}).toFile(dest)
  }
  await writeFile(base+'/frames.js',data)
}
