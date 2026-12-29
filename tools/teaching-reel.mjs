// Each cut uses the live, 30 Hz guided walk. For a few off-axis details
// the player looks around at the matching first-person gallery position.
// No source video or stills are used to produce this film.
import {teachingViews} from '../src/teaching-views.js'
import {pt} from '../src/math.js'
import {hall100} from '../src/teaching-plan.js'

export const chapters={
  teach1:'教一 · 求是楼',teach2:'教二 · 知行楼',teach3:'教三 · 博雅楼',
  teach4:'教四 · 人工智能学院',link:'教二与教三之间'
}
export const cuts=[],teachingCue={}
export let duration=0
// Hide passing foreground actors only on these short detail shots.
// Anchor this to the stop, so retiming a chapter preserves visibility.
const unobstructed=new Set(['t1-box','t2-wash','t2-pale','t2-low','t2-steel','t3-racks','t3-spring','t3-class','t3-closers','t2-lift','t2-shrubs','t2-water','t3-study','t3-side','t3-reader','t3-water',
  't3-high','t4-flake','t4-sink','t4-bamboo'])
let key
function shot(from,to,label,marks,pose){
  const prev=cuts.at(-1)
  if(to<=from||prev?.key===key&&prev.to>from)throw Error('Out of order '+label)
  const prefix=key==='link'?'link-':'t'+key.at(-1)+'-'
  const clear=Object.keys(marks).some(id=>unobstructed.has(prefix+id))
  cuts.push({key,from,to,label,chapter:chapters[key],pose,clear})
  for(const [name,t] of Object.entries(marks)){
    if(t<from||t>=to||prefix+name in teachingCue)throw Error('Invalid cue '+name)
    teachingCue[prefix+name]=duration+t-from
  }
  duration+=to-from
}
function pose(name){
  const prefix=key==='link'?'link-':'t'+key.at(-1)+'-'
  const [u,v,yaw,pitch]=teachingViews.find(([id])=>id===prefix+name)[3]
  return [...pt(u,v),yaw,pitch]
}
function look(from,to,name,label,turn=11,marks){
  const [x,z,yaw,pitch]=pose(name)
  shot(from,to,label,marks||{[name]:(from+to)/2},
    [[x,z,yaw-turn/2,pitch],[x,z,yaw+turn/2,pitch]])
}

key='teach1'
look(0,2,'portland','圆柱后的 PORTLAND 门楣',10)
shot(2,9.5,'从正门走到旗厅',{entry:2.5,crest:7.5})
shot(10,14,'在校徽前右转',{glass:12})
look(16,18,'box','两组高窗之间的黄色小盒',-13)
shot(19.5,22.5,'竹影落在白瓷砖柱旁',{bamboo:20.5})
shot(26,32.5,'水池前方是北廊尽头',{clean:27,end:29.5,pane:31})
shot(33,38.5,'穿过西厅，向玻璃门外看',{rear:35,bikes:37})
shot(41.5,47.5,'绕过电梯，从南廊往回走',{lift:43,south:46})
shot(52.5,55.5,'从绿篱上方看两排旗帜',{drain:54})
look(56,58,'hatch','辩论队面试通知与方柱上的检修口',-9)
look(59,62,'map','门边的红框世界地图',-14)
shot(67,70,'从旗厅走回正门',{exit:69})
look(70,72,'columns','在柱廊里回望圆楼',-8)

key='teach2'
shot(1.5,6.5,'从正门走向方钟下的黑屏',{entry:2.5,clock:5.5})
look(6.5,9,'southstairs','南侧的楼梯和移动镜',-12,{southstairs:7.5})
shot(11,14,'向右看，沿高窗走进北廊',{northstairs:12.5})
look(17.5,20.5,'tables','钟墙背后的圆桌',-11)
shot(21,26.5,'北廊左侧的棕榈',{palm:25})
shot(27,29.5,'北廊的清洁角',{clean:28})
look(31.5,35,'bridge','向右看通往教三的连廊',-16,{bridge:33.5})
look(35,37.5,'lockers','回看另一侧的储物柜',-9,{lockers:36.5})
look(37.5,40.5,'stair','防火门后的楼梯')
shot(41,44,'沿着两侧高窗往西走',{inside:42.5})
const wash=pose('wash')
shot(44,46,'洗手间转角与蓝桶',{wash:45},[
  [wash[0]+.06,wash[1]-.13,129,-14],[wash[0]-.33,wash[1]-.13,119,-11]
])
look(46,48,'chalk','黑板顶栏上的节电提醒',-12)
look(48,51,'open','从敞开的门看进教室',-18)
shot(51,54.5,'消防柜旁的蓝色垃圾桶',{cabinet:53})
look(54.5,56.5,'lift','西梯厅的电梯',-12)
look(56.5,58.5,'flight','绿门后的扶手',-9)
look(58.5,61,'passage','从北廊通往西连廊',10,{passage:59.5})
shot(67.5,72,'经过黄色洗眼器，走进西院暗廊',{rinse:69,west:70.5})
look(77,79,'pale','带两扇方窗的浅灰双门',-11)
shot(82,86,'西厅转角与弯管排椅',{point:82.5,seats:85.5})
look(87.5,90.5,'expo','玻璃前的四块展板',-16)
shot(91.5,94.5,'楼梯旁的画架',{easel:93})
look(98,101,'garden','从南廊望进西院',12)
shot(101,103.5,'灰门上的红色圆标',{steel:102})
look(107,110,'paper','向走廊敞开的春联门',13)
shot(111,114,'经过贴着春联的门',{couplets:112.5})
shot(114,117,'楼梯下的护栏与窗',{southstep:115.5})
look(117,119.5,'mat','露台门口的红垫',-10,{mat:118.5})
look(119.5,121,'gate','玻璃门外是露台',9,{gate:120.5})
look(121,123,'parking','从露台向南看停车区')
look(123,125,'reverse','从露台回望西梯厅')
look(125,127.5,'shrubs','经过绿篱旁的木椅',-11,{shrubs:126})
look(128.5,131.5,'tower','玻璃砖塔楼上的知行楼题字')
shot(132,137,'经过三扇低窗',{low:135.5})
look(137.5,139.5,'apron','转身看台阶下的停车区',13)
shot(141,144.5,'穿过东梯厅，经过水池',{water:143})
shot(147,152,'向右看，侧厅连着自习教室',{side:148.5,glazed:149.5,desks:151})
shot(152,155.5,'柱脚旁的两只蓝桶',{lastbend:153})
shot(157.5,163.5,'饮料柜旁的移动镜',{drinks:159.5,mirror:162})
shot(168.5,173,'从原来的正门走出',{avenue:171})

key='teach3'
shot(2,6,'登上博雅楼正门台阶',{entry:3.5})
look(6.5,9.5,'southwall','左边是蓝门与高窗',-11)
look(9.5,11.5,'northwall','北墙的三组窗帘')
look(11.5,14.5,'post','转过贴有告示的方柱',15)
shot(16,20.5,'庭院外系着红色警戒带',{garden:17,tape:19})
look(22,24.5,'study','北廊自习室的玻璃门',-16,{study:23.5})
shot(24.5,26.5,'转头看侧厅',{side:25.5})
look(26.5,29.5,'second','窗边还有一道门',-12)
shot(30,35.5,'从水池走到露台的玻璃门',{sink:31.5,door:34.5})
look(35.5,37.5,'sashes','朝向北露台的三扇蓝框窗',13)
shot(39.5,43,'左手是教室与空调外机',{north:41})
look(43,45,'deck','北露台的木长椅',-10)
shot(45,51.5,'车排旁是西梯厅的玻璃门',{racks:47.5,landing:50})
shot(53.5,58.5,'穿过玻璃门，向右看西梯厅暗窗',{reenter:56,recess:57})
look(58.5,61.5,'water','开水器旁的红盖桶和绿色瓶子',-14)
shot(65.5,68.5,'树影中的西院',{court:66.5})
look(72,74,'closers','灭火器箱后的深色双门',13)
look(77,80,'rear','走进熄灯的西厅',-13)
look(80,82,'night','回望北边的楼梯')
look(82,84,'table','窗边的小圆桌与方凳',-13)
shot(84,86.5,'从楼梯旁转进南廊',{corner:85})
shot(90.5,96.5,'奖牌墙与红灯下的门',{awards:91.5,red:95.5})
shot(98.5,102,'经过宣传栏和立式空调',{cases:99.5,units:101})
look(102,104.5,'stools','白板支架后的叠凳',-11,{stools:103})
look(104.5,107,'easel','手写白板和板擦',-15,{easel:106})
shot(109,115.5,'灰门前向右看，玻璃门通往西连廊',{twin:112,southlink:113.5})
shot(115.5,120,'南廊的蓝门、灭火器箱和配电箱',{bars:116,dark:117,meter:118.5})
shot(120,125.5,'从暗段走到健身厅',{cross:121.5,gym:123.5})
look(125.5,127.5,'bikes','玻璃旁的健身单车',-14,{bikes:127})
shot(127.5,130.5,'蓝门旁的门禁面板',{reader:129})
shot(130.5,135.5,'春联旁的东侧楼梯',{spring:132,sideflight:134})
shot(136.5,141,'储物柜与敞开的教室',{lockers:138,class:140})
shot(151,155.5,'从红带旁沿高窗往回走',{return:152,high:154})
shot(159.5,164.5,'在饮料柜前向左转出门',{avenue:162.5})

key='teach4'
shot(1,5,'从正门台阶进入教四',{entry:2.5})
look(6.5,8.5,'clock','黑屏上方的方钟',11)
shot(10,13,'人工智能学院的墙标',{ai:11.5})
shot(15,18,'绕到大厅右侧',{turn:16.5})
look(19,22,'trees','从北廊看东院',-16)
shot(23,28,'紫帘旁的拖把池',{purple:24,mop:26.5})
shot(30.5,36,'暗门后的楼梯',{dark:32,stair:35})
shot(36,40,'经过门禁与福字门',{notes:36.5,fu:38.5})
shot(40,44,'从北廊进入健身厅',{fitness:41.5})
look(44,47,'rower','窗边的划船机',-19)
shot(48,54,'健身单车与出口处的空架子',{bikes:49.5,stand:52.5})
shot(56,58.5,'经过西侧的电梯',{lift:57.5})
look(58.5,61.5,'weststep','推开的绿门与扶手')
shot(61.5,65,'经过黄色转角',{yellow:63})
look(70.5,72.5,'panda','柱脚的熊猫图案',15)
shot(73.5,76.5,'西院石景',{rocks:75})
shot(78,81.5,'北楼梯的禁停牌和扶手',{blue:78.5,hand:81},[pose('blue'),pose('hand')])
shot(81.5,83.5,'窗边的木椅',{chairs:82})
look(84.5,86.5,'plaques','玻璃上的金色牌匾',-11)
look(86.5,88.5,'rear','沿倒影望向南侧楼梯',8)
look(88.5,90.5,'flights','蓝门下的旧漆',9)
shot(91,93,'南廊的蓝色指路牌',{return:92})
look(93,96,'notice','三角警示与门禁',-12)
look(98,101,'flake','两扇门之间的六张通知',-14)
shot(102,104.5,'西院转角的长窗',{window:103})
look(104.5,107,'wash','开水器、绿边小桶与半开的门',-14,{wash:105.5})
shot(107,110,'第一道玻璃门',{threshold:108.5})
shot(110,112.5,'沿蓝窗框走近玻璃里的倒影',{sashes:110.5,reflection:112},[pose('sashes'),pose('reflection')])
look(112.5,114.5,'sill','隔窗望向蓝帘',-10)
shot(114.5,116.5,'从楼梯前转向第二道玻璃门',{inner:115})
// Keep the same sight line as the leaves part. The next view at
// the curtain follows this opening in the same direction of travel.
shot(116.5,120.5,'从第二道玻璃门走上露台',{second:117,cover:120},[pose('second'),pose('cover')])
look(120.5,122.5,'desks','从窗帘缝隙看进教室',14)
look(122.5,124.5,'parking','台阶下的停车区',-14)
look(124.5,126.5,'lookback','回望露台西侧',-12)
look(126.5,128.5,'court','通往健身厅的门廊',-14)
look(128.5,130.5,'deck','蓝帘窗旁的外机与支架',-9)
shot(130.5,134.5,'沿露台回到东梯厅',{eastern:132.5})
shot(136.5,139.5,'楼层牌下的折椅',{wait:138})
shot(141,143.5,'楼梯口的水池',{sink:142.5})
look(143.5,145.5,'bamboo','沿着竹丛往东看',14)
look(145.5,147.5,'room','望进亮灯的自习教室',9)
look(147.5,149.5,'tables','白色吊顶下的长桌',-10)
look(149.5,151.5,'doors','通向同一间教室的两扇门',12)
shot(152,155,'红带系在最后两根柱子上',{ribbon:153.5})
look(156,158,'exit','从南廊望向正门',-11)
shot(158,161,'饮料柜前转身',{drinks:158.5})
shot(163,168,'回到鼎新大道一侧',{avenue:165.5})

key='link'
shot(.5,3.5,'教二旁的车棚',{shed:1.5})
shot(10,13.5,'向西进入两楼之间的车道',{lane:11.5})
shot(16,22,'从三轮车旁看台阶与柱廊',{trikes:17,portico:20.5})
look(23,26,'curtains','透过高窗看蓝色窗帘',-14)
shot(27,30,'两侧的高窗和竖窗',{slits:28.5})
shot(32,37,'先看北边通向教三的台阶',{steps:34,through:36})
shot(37,42.5,'向南转，在连廊左边找 2-100',{apron:38.5,tile:40.5,100:42})
// The two glass doors and pale banks of seats are visible from the
// arcade. These two cutaways show the inferred layout beyond them.
const room=(u,v,yaw,pitch)=>[...hall100.g(u,v),yaw,pitch]
shot(42.5,46,'走进 2-100 · 室内布局为推估',{},
  [room(-6.285,2.552,-90,-3),room(-6.285,-2.715,-109,0)])
shot(46,49,'从后排望向讲台 · 室内布局为推估',{},
  [room(-2.879,-26.462,81,-10),room(-2.879,-23.344,97,-8)])
look(49,51,'columns','顺着瓷砖墙看另一扇门',12)
shot(51,55,'从车排之间穿进内院',{cycles:52.5,garden:54})
shot(56,59,'沿停车线靠近车道',{line:57})
look(60,62.5,'yard','从内院看教三的宽阶',-14,{yard:61})
look(62.5,65.5,'front','宽阶后的玻璃门',11)
shot(65.5,68.5,'台阶旁的设备台',{rack:66.5})
shot(70,73,'西连廊的上下两层',{westside:71})
look(73,76,'north','西连廊北口',13)
shot(76,80,'沿柱廊走向教二',{pillars:77.5})
look(81,83,'across','从这里回望东连廊',-11)
shot(84,88,'西连廊南端的玻璃门',{south:86})
shot(97,100,'回望柱廊另一端的教三',{return:98.5})
look(103,105,'slats','下台阶回到车道',16)
shot(105,109,'从自行车旁沿车道向西',{west:107})
shot(115,118,'从白色树干旁经过',{trees:116})
shot(125,129,'连廊西边的路口',{end:127.5})

const times=teachingViews.map(([id])=>teachingCue[id])
if(Object.keys(teachingCue).length!==times.length||
  !times.every((t,i)=>Number.isInteger(t*30)&&t>(times[i-1]??0)&&t<duration))
  throw Error('Photo order must match the walk in every building')
