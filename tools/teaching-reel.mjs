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
const unobstructed=new Set(['t1-glass','t3-garden','t1-box','t2-wash','t2-open','t2-second','t2-pale','t2-low','t2-steel','t2-easel','t2-desks','t2-point','t3-meter','t4-return','t4-window','t3-racks','t3-spring','t3-class','t3-closers','t2-lift','t2-shrubs','t2-water','t3-study','t3-side','t3-second','t3-reader','t3-water',
  't3-118','t3-high','t4-access','t4-lift','t4-111','t4-weststep','t4-crossing','t4-yellow','t4-peg','t4-bluepair','t4-side','t4-service',
  't4-sight','t4-wait','t4-eaststep','t4-panda','t4-flake','t4-sink','t4-bamboo','t4-room','t4-tables','t4-ribbon'])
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
shot(10,14,'在校徽前右转',{glass:11.5})
look(16,18,'box','两组高窗之间的黄色小盒',-13)
shot(19.5,22.5,'竹影落在白瓷砖柱旁',{bamboo:20.5})
shot(26,32.5,'水池前方是北廊尽头',{clean:27,end:29.5,pane:31})
shot(33.5,39,'穿过西厅，向玻璃门外看',{rear:36,bikes:38})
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
look(48,50,'open','半开的蓝门对面是教室',-18)
look(50,52,'second','经过展板，右手又一间教室',-16)
look(52,54.5,'cabinet','消防柜后的绿色楼梯门',-9,{cabinet:53})
look(54.5,56.5,'lift','西梯厅的电梯',-12)
look(56.5,58.5,'flight','绿门后的扶手',-9)
look(58.5,61,'passage','转向西连廊，回看同一段楼梯',-31,{passage:59.5})
shot(67.5,72,'经过黄色洗眼器，走进西院暗廊',{rinse:69,west:70.5})
look(77,79,'pale','带两扇方窗的浅灰双门',-11)
const sign=pose('point')
sign[0]+=.39
sign[2]-=6
shot(82,86,'西厅转角与弯管排椅',{point:82.5,seats:85.5},[sign,pose('seats')])
look(87.5,90.5,'expo','玻璃前的四块展板',-16)
look(91.5,94.5,'easel','楼梯旁的画架与红枝',14)
look(98,101,'garden','从南廊望进西院',12)
look(101,103.5,'steel','灰门上的红色圆标',13,{steel:102})
look(107,110,'paper','向走廊敞开的春联门',13)
shot(111,114,'经过贴着春联的门',{couplets:112.5})
look(114,117,'southstep','楼梯下的门和带栏杆的窗',-20)
look(117,119.5,'mat','露台门口的红垫',-10,{mat:118.5})
look(119.5,121,'gate','玻璃门外是露台',9,{gate:120.5})
look(121,123,'parking','从露台向南看停车区')
look(123,125,'reverse','从露台回望西梯厅')
look(125,127.5,'shrubs','经过绿篱旁的木椅',-11,{shrubs:126})
look(128.5,131.5,'tower','玻璃砖塔楼上的知行楼题字')
shot(132,137,'经过三扇低窗',{low:136})
look(137.5,139.5,'apron','转身看台阶下的停车区',13)
look(141,144.5,'water','走出东梯厅，左边是饮水处',-17,{water:143})
// Turn beside the pillar before returning to the open classroom.
// A direct diagonal hides the glazed wall behind the pillar.
const approach=pose('side'),leave=pose('desks')
approach[0]-=.788
approach[1]-=.422
approach[2]+=17
leave[0]+=.725
leave[1]-=.537
leave[2]+=14
shot(147,152,'向右看，侧厅连着自习教室',{side:148.5,glazed:149.5,desks:151},
  [approach,pose('side'),pose('glazed'),pose('desks'),leave])
look(152,155.5,'lastbend','柱脚旁的两只蓝桶',-14,{lastbend:153})
// Turn across the south wall without spinning past the courtyard.
const mirror=pose('mirror')
mirror[2]-=360
shot(157.5,163.5,'饮料柜旁的移动镜',{drinks:159.5,mirror:162},[pose('drinks'),mirror])
shot(168.5,173,'从原来的正门走出',{avenue:171})

key='teach3'
shot(2,6,'登上博雅楼正门台阶',{entry:3.5})
look(6.5,9.5,'southwall','左边是蓝门与高窗',-11)
look(9.5,11.5,'northwall','北墙的三组窗帘')
look(11.5,14.5,'post','转过贴有告示的方柱',15)
shot(16,20.5,'庭院外系着红色警戒带',{garden:17,tape:19})
look(22,24.5,'study','北廊自习室的玻璃门',-16,{study:23.5})
look(24.5,26.5,'side','从方柱侧面望向敞厅',-15)
look(26.5,29.5,'second','窗边还有一道门',-12)
shot(30,35.5,'从水池走到露台的玻璃门',{sink:31.5,door:34.5})
look(35.5,37.5,'sashes','朝向北露台的三扇蓝框窗',13)
look(39.5,43,'north','格栅两边的空调外机',-23,{north:41})
look(43,45,'deck','北露台的木长椅',-10)
shot(45,51.5,'车排旁是西梯厅的玻璃门',{racks:47.5,landing:50})
shot(53.5,58.5,'穿过玻璃门，向右看西梯厅暗窗',{reenter:56,recess:57})
look(58.5,61.5,'water','开水器旁的红盖桶和绿色瓶子',-14)
shot(65.5,68.5,'树影中的西院',{court:66.5})
look(72,74,'closers','灭火器箱后的深色双门',13)
look(77,80,'rear','走进熄灯的西厅',-13)
look(80,82,'night','回望北边的楼梯')
look(82,84,'table','窗边的白桌和对座',-13)
look(84,86,'corner','从楼梯旁转进南廊',-17)
look(86,88,'118','3-118 蓝门旁的门禁与黑屏',12)
look(88,90,'awards','上排九块、下排八块的奖牌墙',18)
shot(94,96.5,'白墙尽头的红色灯牌',{red:95})
shot(98.5,102,'经过玻璃柜和立式空调',{cases:100.5,units:101.5})
look(102,104.5,'stools','白板支架后的叠凳',-11,{stools:103})
look(104.5,107,'easel','手写白板和板擦',-15,{easel:106})
shot(109,115.5,'灰门前向右看，玻璃门通往西连廊',{twin:112,southlink:113.5})
shot(115.5,120,'南廊的蓝门、灭火器箱和配电箱',{bars:116,dark:117,meter:118.5},[pose('bars'),pose('meter')])
shot(120,125.5,'从暗段走到健身厅',{cross:121.5,gym:123.5})
look(125.5,127.5,'bikes','玻璃旁的健身单车',-14,{bikes:127})
look(127.5,130.5,'reader','蓝门旁的门禁面板',-16)
shot(130.5,135.5,'春联旁的东侧楼梯',{spring:132,sideflight:134})
shot(136.5,141,'储物柜与敞开的教室',{lockers:138,class:140})
shot(151,155.5,'从红带旁沿高窗往回走',{return:151.5,high:154.5},[pose('return'),pose('high')])
shot(159.5,164.5,'在饮料柜前向左转出门',{avenue:162.5})

key='teach4'
shot(1,5,'从正门台阶进入教四',{entry:2.5})
look(6.5,8.5,'clock','黑屏上方的方钟',11)
shot(10,13,'人工智能学院的墙标',{ai:11.5})
look(15,18,'turn','绕过方柱看向东院',12)
look(19,22,'trees','从北廊看东院',-16)
shot(23,28,'紫帘旁的拖把池',{purple:24,mop:26.5})
look(30.5,33,'dark','北廊旁的暗门',-22,{dark:32})
look(33,35.5,'stair','灰门里的双道地砖线和楼梯',-23,{stair:34.5})
look(35.5,37,'notes','高窗旁的显示器',-7,{notes:36.2})
look(37,38.5,'access','4-114 旁的两台门禁',-19,{access:37.8})
look(38.5,40,'fu','经过福字门走进健身厅',12,{fu:39.2})
shot(40,44,'从北廊进入健身厅',{fitness:41.5})
look(44,47,'rower','窗边的划船机',-19)
shot(48,54,'健身单车与出口处的空架子',{bikes:49.5,stand:52.5})
look(56,58,'lift','门边的红色阀门',13)
look(58,60,'111','4-111 和电梯',-10)
look(60,62,'weststep','右侧灰门里的楼梯',-14)
look(62,63,'crossing','穿过灰门，左边是红色报警按钮',7)
look(63,65,'yellow','黄色转角的两排字',12)
look(65,67,'peg','洞洞板和三层搁板',-9)
look(67,68,'bluepair','蓝色双门对着消防箱',-8)
look(68,70,'side','暗侧廊尽头的玻璃门',-8)
look(70,72,'service','过两扇单门进入西院',-10)
look(74.5,76.5,'panda','柱脚的熊猫图案',15)
shot(77.5,80.5,'西院石景',{rocks:79})
shot(82,85.5,'北楼梯的禁停牌和扶手',{blue:82.5,hand:85},[pose('blue'),pose('hand')])
shot(85.5,87.5,'窗边的木椅',{chairs:86})
look(88.5,90.5,'plaques','玻璃上的金色牌匾',-11)
look(90.5,92.5,'rear','沿倒影望向南侧楼梯',8)
look(92.5,94.5,'flights','蓝门下的旧漆',9)
look(95,97,'return','南廊的蓝色指路牌',11)
look(97,100,'notice','三角警示与门禁',-12)
look(102,105,'flake','两扇门之间的六张通知',-14)
look(106,108.5,'window','西院转角的长窗',-13,{window:107})
look(108.5,111,'wash','开水器、绿边小桶与半开的门',-14,{wash:109.5})
shot(111,114,'第一道玻璃门',{threshold:112.5})
shot(114,116.5,'蓝框窗里人影旁的竖排字',{sashes:114.5,reflection:116},[pose('sashes'),pose('reflection')])
look(116.5,118.5,'sill','隔窗望向蓝帘',-10)
look(118.5,119.5,'inner','窗边的转角楼梯',-8)
look(119.5,120.5,'sight','从楼梯前回望暗侧廊',-7)
// Keep the same sight line as the leaves part. The next view at
// the curtain follows this opening in the same direction of travel.
shot(120.5,124.5,'从第二道玻璃门走上露台',{second:121,cover:124},[pose('second'),pose('cover')])
look(124.5,126.5,'desks','从窗帘缝隙看进教室',14)
look(126.5,128.5,'parking','台阶下的停车区',-14)
look(128.5,130.5,'lookback','回望露台西侧',-12)
look(130.5,132.5,'court','通往健身厅的门廊',-14)
look(132.5,134.5,'deck','蓝帘窗旁的外机与支架',-9)
shot(134.5,138.5,'沿露台回到东梯厅',{eastern:136.5})
shot(140.5,143.5,'从两把折叠椅转向楼梯下的白门',{wait:141,eaststep:143},[pose('wait'),pose('eaststep')])
look(145,147.5,'sink','水槽旁的蓝桶和单门',-9,{sink:146.5})
look(147.5,149.5,'bamboo','沿着竹丛往东看',14)
look(149.5,151.5,'room','望进亮灯的自习教室',9)
look(151.5,153.5,'tables','白色吊顶下的长桌',-10)
look(153.5,155.5,'doors','通向同一间教室的两扇门',12)
{
  const [x,z,yaw,pitch]=pose('ribbon')
  shot(156,159,'红带系在最后两根柱子上',{ribbon:157.5},
    [[x-1.23,z,yaw-5,pitch],[x+1.23,z,yaw+5,pitch]])
}
look(160,162,'exit','从南廊望向正门',-11)
look(162,165,'drinks','六扇饮料柜与 101–102 教室的指示牌',-14)
shot(167,172,'回到鼎新大道一侧',{avenue:171})

key='link'
shot(.5,3.5,'教二旁的车棚',{shed:1.5})
shot(10,13.5,'向西进入两楼之间的车道',{lane:11.5})
shot(16,22,'从三轮车旁看台阶与柱廊',{trikes:17,portico:20.5})
look(23,26,'curtains','透过高窗看蓝色窗帘',-14)
look(27,30,'slits','两侧的高窗和竖窗',-18)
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
