import {hall100,halls,linkFrame,linkName,lectureTarget,studies,names,westNames} from './teaching-plan.js'
import {serviceCenter as service,stageEntry,clubEntry,arena,oldHall,diningOne,diningThree,thirdEntry,courtBlock,southCourts,courtPlan} from './blocks.js'
import {track} from './track-plan.js'
import {E,checkpoint} from './east-plan.js'
import {pt,X,Z,frame,DEG,dist} from './math.js'
import {yiban} from './library-east.js'
import {exteriorPlaces} from './exterior-places.js'
import {dx,walkEdge} from './dingxin.js'

export const categories=['精选','教学','风景','运动','生活','校门','宿舍']
export const markerColor={'校门':'#29628a','教学':'#3565a0','风景':'#138170','运动':'#c35f3d','生活':'#ae6f21','宿舍':'#886b9a','标记':'#086760'}
export const shortDistance=m=>m<1000?Math.round(m)+' 米': (m/1000).toFixed(2)+' 公里'
export const formatDistance=m=>m<1000?Math.round(m)+' m':(m/1000).toFixed(2)+' km'
const hot=['south','lake','library','lawn','teach3','peak','club','south2','square','track1','theatre','gym','wisteria','westflowers','gallery','north']

// A pin names the actual building or place. Walk targets are on the approach
// to the entrance so that the user arrives facing it, with room for the camera.
export function places(ctx){
  const {site}=ctx
  const all=[]
  const add=(id,label,kind,pos,target,yaw,blurb,opts={})=>{
    const reach=site.safe(...target,.52)
    const p={id,label,kind,pos,target:reach,yaw,pitch:-.025,blurb,stamp:hot.indexOf(id)+1,radius:24,short:label,...opts}
    all.push(p)
    return p
  }
  const area=(id,name,type,u,v,a,off,desc,options={})=>{
    const f=frame(...pt(u,v),a)
    return add(id,name,type,f(),f(0,off),a,desc,options)
  }
  const rot=28.65*DEG,west=-Math.PI/2,east=Math.PI/2
  add('south','南门','校门',[0,site.southGate.z],[site.southGate.pass,72],0,'从旗台东侧向北穿过蓝色雨棚，绕过彩色石球间的校徽装置，便是鼎新大道。',{radius:39,pitch:.019,alias:'正门 主入口 仙林南大门 门岗'})
  add('gallery','求是楼与圆楼','风景',[0,-47],[0,7],0,'两栋楼由高架门廊相连。站在路中央，抬头能看见金色校名。',{short:'鼎新大道',alias:'校名 教一 门廊 大门',pitch:.048})
  add('dingxin',dx.name,'风景',[20.85,-228],[20.52,-209.1],0,'左手是法桐树带，右手是栗子山。沿铺砖小道向北，可以走进紫藤花下的时光长廊。',{short:'鼎新东侧步道',alias:'鼎新大道东侧的人行小道 鼎新大道东侧人行小道 鼎新大道东侧小道 鼎新大道东侧人行道 鼎新大道东侧人行步道 林荫道 法桐',pitch:-.046,radius:66})
  add('wisteria','时光长廊 · 紫藤长廊','风景',[23.83,-dx.trellis-21],[21.27,-dx.trellis+7.7],-.083,'鼎新大道东侧，弧形花架沿着山脚延伸。靠近紫藤下的木椅，按 E 坐下，面朝教学楼。',{short:'时光长廊',alias:'鼎新大道 紫藤花架 紫藤萝',pitch:.069,radius:38})
  add('lake','中博湖','风景',[111,-90],pt(1443.2,2827.6),111.6*DEG,'沿湖向西看圆楼和甘霖榭的倒影。顺着岸边小径走，就能到三好亭。',{radius:34,alias:'甘霖榭 环湖步道 喷泉',pitch:-.042})
  area('pavilion','三好亭','风景',1458,2824,-.5,12,'中博湖畔的六角亭，沿岸边向南是镌刻南邮校风的四面碑墙。',{radius:14,alias:'校风 勤奋 求实 进取 创新'})
  add('bridge','文鼎路湖桥','风景',pt(1340,2958),pt(1340,2958),.39,'横跨两片水面的弧形桥，顺着栏杆往东北走可以回到湖东岸。',{short:'湖桥',radius:13})
  add('round','圆楼 · 校史馆','教学',[55,-55],[6,-55.1],west,'临湖的弧形窗带与列柱是这座楼的标志。换到对岸可以看清圆楼的全貌。',{short:'圆楼',alias:'通信展览馆 邮政文化馆',pitch:.1})
  add('teach1','教一 · 求是楼','教学',[-54,-54],[-15,-55.2],east,'从鼎新大道一侧的正门进入旗厅，门上有黄绿色防撞条。沿右侧竹林旁的走廊到西厅，绕过中庭从南廊返回。',{short:'教一',alias:'教1 三维通信楼',pitch:.065,radius:19})
  const inside=(id,label,p,yaw,text,alias='')=>add(id,label,'教学',p,p,yaw,text,{indoor:true,radius:6,short:label,alias,pitch:.013})
  for(const h of halls.slice(1)){
    const i=h.id
    inside('lobby'+i,names[i],h.f(h.front-1.684,0),east,i===1?
      '校徽下方是校训，两侧是波特兰学院和海外教育学院的旗阵。右转可沿竹林走到西厅。':
      '从大屏右侧进北廊，走到底后左转，沿另一侧回到这座门厅。',h.name+'一楼 正门 门厅 '+(i===4?'人工智能学院':i===1?'旗阵 校徽':''))
    if(i===1)continue
    inside('rear'+i,westNames[i],h.f(-188.212,h.id===4?-2.142:-2.675),Math.PI,'两侧走廊在这里连通。靠近长椅按 E 坐下，也可以穿过玻璃门到西侧步道。',h.name+'西门 一层')
    if(i!==2)inside('gym'+i,h.name+' · 健身厅',h.f(-106.773,h.side*11.115),i===4?1.451:1.701,'玻璃窗旁有健身车、划船机和移动金属架。'+(i===3?'两侧玻璃外是露台和连廊。沿南廊往西走，蓝色双门通往阶梯教室。':'沿北廊向西是电梯和西院。南侧三组玻璃门通往露台。'),'健身房 健身器材')
  }
  for(const {h,id,label,target,g,sign} of studies){
    const side=sign>0?'南':'北'
    inside(id,label,target,g.a,'沿木色排椅间的过道往前走，按 E 就座。回到'+side+'廊向东走，能回到正门。','教'+h.id+' 自习室 课桌 教室 '+side+'廊')
  }
  inside(hall100.id,hall100.label,hall100.target,-Math.PI/2,
    '从教二教三东连廊的两扇玻璃门进入。座椅向后逐排升高，沿过道找到空位，按 E 就座。','2-100 2100 教二100 教2-100 教二大自习室 教二教三东连廊 阶梯教室')
  add('between23',linkName,'教学',linkFrame(-130.514,0),linkFrame(-130.514,-9.596),Math.PI,
    '沿两栋楼之间的小路向西，经过两处连廊。下车沿东连廊走向教二，左边的玻璃门通往 2-100 自习教室。',{short:'教二教三连廊',radius:25,alias:'教2教3 过道 连廊 自行车道'})
  area('admin','行政楼','教学',910,3054,0,33,'由南楼与北楼围成的小院，走出连廊就是西南角的林荫道。',{short:'行政楼',alias:'行政北楼 行政南楼'})
  area('motto','校训石','风景',747,3109,1.23,10,'“厚德弘毅，求是笃行”。石碑位于行政楼西侧的林地中。',{radius:13})
  area('limitless','无涯亭','风景',881,2911,0,12,'从教学区穿过小径，在红柱与飞檐下稍作休息。',{radius:13})
  for(const [i,v,title,blurb] of [
    [2,2784,'教二 · 知行楼','从大屏右侧沿北廊前往西厅。越过南侧露台后，能看到一间亮灯的自习教室。'],
    [3,2641,'教三 · 博雅楼','从门厅右转，经露台到西厅。南廊的荣誉墙和玻璃展柜后是健身厅，旁边能进入阶梯教室。'],
    [4,2492,'教四','从人工智能学院的蓝色墙标向西，经健身厅到西厅，再沿南廊与露台回到门厅。']
  ]){
    const short='教'+' 一二三四'[i]
    add('teach'+i,title,'教学',pt(1054,v),[-4,Z(v)],east,blurb,{short,alias:'教'+i+(i===2?' 理学学科楼':i===3?' 阶梯教室 通信原理':''),pitch:.066,radius:22})
  }
  add('teach5','教五 · 化生学科楼','教学',pt(987,2351),[-53.8,Z(2351)+10.4],east,'教学组团北端的教五，往东北方向可找到天道酬勤石。',{short:'教五',alias:'教5 教五楼',pitch:.045})
  area('diligence','天道酬勤石','风景',1114,2321,1.22,14,'教学楼前一方题字石。向北越过鼎山南路，就是大草坪。',{radius:15})
  area('dingshan-east','鼎山东路','风景',1384,2443,7*DEG,0,'这里向北可到鼎山南路，左侧是栗子山的林地，右侧是梅兰西街。沿路往南可到中博湖。',{radius:39,alias:'鼎山东路 林荫道 栗子山东坡 骑行',pitch:-5*DEG})
  area('hill','栗子山','风景',1308,2451,.05,1,'在教学楼和梅兰生活区之间的小山上，沿树下的步道可以一路走到湖边。')
  area('eightyseven','八七亭','风景',1293,2253,0,12,'沿栗子山小径向北，树间能看见一座橙瓦小亭。',{radius:14})
  add('library','图书馆','教学',[52,-590.08],[-34.2,-590.08],west,'面向图书馆，走上七彩台阶，从正门进入阅览室。回头看，可以望见大草坪。',{radius:47,alias:'阅览室 书架 彩虹阶梯 档案馆',pitch:.073})
  add('yiban','南邮易班','生活',yiban(),yiban(0,9.832),east-.159,'在南二食堂对面，看四色立字、白色遮阳伞和图书馆东侧的蓝色玻璃幕墙。',{alias:'易班 图书馆东侧',radius:12,pitch:.094})
  add('lawn','大草坪','风景',pt(1036,2070),[-82,-585.8],west+.12,'在草坪上找到 I ♥ NJUPT，穿过标志旁的小径，继续向东便是图书馆。',{alias:'I LOVE NJUPT',radius:42,pitch:-.058})
  add('wish','许愿树','风景',pt(944,2089),pt(912.3,2078),west-.051,'从 WE LOVE NJUPT 字牌望向图书馆，树下三块青石都能坐下歇脚。',{alias:'WE LOVE NJUPT 许愿树 青石',radius:24,pitch:.066})
  area('plaza','青春广场','风景',1191,1918,0,18,'广场中央立着一尊鼎，从这里向北可登鼎山。',{radius:20})
  const peach=site.peach.f
  add('peach','嘉环桃李园','风景',peach(1,-4.442),peach(-2.722,1.23),peach.a-.495,
    '从电光学科楼旁的石墙出发，顺着桃李树间的小径往东走，可以到青春广场。',{short:'桃李园',alias:'嘉环桃李苑 桃李苑',pitch:-.098})
  area('laurel','丹桂苑','风景',966,1908,-1.41,0,'鼎山脚下的林间步道。顺坡向南可抵达草坪。')
  area('peak','鼎山','风景',1142,1656,0,14.2,'登山步道在山顶的小亭前交会。绕亭一周，往南可以俯瞰校区。',{short:'鼎山',alias:'山顶 亭 登山步道',radius:23,pitch:.052})
  area('square','战邮广场','风景',1393,1500,Math.atan2(75,22),26,'图腾柱顶的红色飞鸟面朝环岛。绕到柱后，沿半圆看台登高俯瞰广场。',{radius:30,pitch:.19,alias:'三维通信战邮广场 图腾柱'})
  const arbor=ctx.lots[0]
  add('arbor','战邮广场花架','风景',arbor(),arbor(0,9),arbor.a,'沿廊柱走进花荫，长廊尽头是战邮广场一侧的绿地。',{radius:14})
  area('westflowers','西区花田','风景',694,1317,rot,17,'学科楼西北侧的一片花田。绕过林荫路，向西南还能找到向日葵。',{alias:'花海',radius:30,pitch:-.075})
  const flexible=site.westRide.flex
  add('flex','柔性电子全国重点实验室','教学',flexible(0,2.739),flexible(0,17.575),flexible.a,'从彩色拱形雕塑旁向材料学科楼北面看，沿石坡可达实验室门口。',{pitch:.177,alias:'柔性电子 材料楼北门 全国重点实验室',short:'柔性电子',radius:16})
  add('sunflowers','向日葵花田','风景',site.westSide.summer(),site.westSide.summer(0,9),site.westSide.summer.a,'穿过西区宿舍的架空门廊，在第四食堂后方寻找金黄色花盘。',{short:'向日葵',pitch:-.116})
  for(const [id,title,u,v,yaw,hint] of [
    ['material','材料学科楼',855,1371,rot,'红色格栅围绕着中庭，楼顶有成排的通风管道。柔性电子全国重点实验室在北侧。'],
    ['computer','计算机学科楼',753,1546,-1.94,'两翼之间是报告厅，面向一片铺石广场。'],
    ['electronics','电子学科楼 B',718,1701,rot,'从这一侧沿路往南，依次经过自动化和电光学科楼。'],
    ['training','工程训练楼',836,1635,rot,'鼎山西侧的工程实践区。'],
    ['auto','自动化学科楼',753,1772,rot,'沿楼前的小路可到相邻学科楼。'],
    ['optics','电光学科 A 楼',848,1842,.01,'面朝南面的桃李园，门前可以远眺草坪。'],
    ['geography','地生学科楼',870,1713,rot,'沿着建筑东侧的林地，可以接上鼎山环路。']
  ])area(id,title,'教学',u,v,yaw,id==='material'?48:id==='computer'?44:24,hint,{pitch:id==='computer'?.144:.071,alias:id==='computer'?'中兴报告厅':''})
  add('theatre','青春剧场','生活',stageEntry(0,-12),stageEntry(0,33.7),stageEntry.a,'沿台阶穿过雨棚下的玻璃门，可以走进观众席，按 E 就座。',{pitch:.16,alias:'安恒青春剧场'})
  add('club','大学生活动中心','生活',clubEntry(0,-4),clubEntry(0,20.271),clubEntry.a,'从鼎山东路往西，金色门框嵌在玻璃幕墙中间。向北绕过庭院，可以到安恒青春剧场。',{short:'活动中心',alias:'大活 中华优秀传统文化传承基地 龙狮舞',pitch:.193})
  add('grove','林间小路','风景',service(-121,21.683),service(-121,21.683),service.a+east,
    '从事务中心西侧转入小路，顺着草地边的折臂灯往西走，尽头是文科楼外的钢楼梯。',{radius:14,pitch:-.062,alias:'小树林 事务中心小路 学科楼小路 林间漫步'})
  add('arts','文科楼','教学',service(-223.61,3.58),service(-223.61,17.316),service.a,
    '沿水泥广场绕到红砖窗带的东端，可以从室外钢楼梯上到三层。',{radius:18,pitch:.217,alias:'文科楼外梯 钢楼梯'})
  add('police','仙林大学城中心警务室','生活',service(-249.92,11.872),service(-249.382,17.589),service.a+.09,
    '沿小砖路向西，橙色门柱间是警务室的玻璃门。对面有自行车棚和咖啡亭。',{radius:13,short:'中心警务室',pitch:.294,alias:'移民事务服务站 瑞幸咖啡 警务室'})
  add('cs-vines','学科楼花架','风景',service(-336.572,4.494),service(-336.572,16.839),service.a+.035,
    '穿过两排绿篱间的小径，在藤架下抬头就能看到连接两翼的浅色连廊。',{short:'藤架',radius:14,pitch:.167,alias:'计算机学科楼花架 葡萄架 廊架'})
  add('computer-south','计算机学科楼南侧','教学',service(-396.78,5.029),service(-396.78,16.726),service.a+.319,
    '过了玻璃围护和百叶通风井，沿树荫下的车道继续往西就是鼎山西路。',{radius:20,pitch:.109,short:'计算机楼南侧',alias:'计算机楼南侧 计算机学院 林间漫步'})
  add('clinic','学生事务服务中心','生活',service(34.956,7.174),service(48.051,7.174),rot+east,
    '从竖排楼名下的坡道上去，是事务中心的双扇玻璃门。右边的弧形雨棚通向门诊部。',{short:'事务中心',alias:'大学生事务中心 学生事务中心',radius:16,pitch:.204})
  add('outpatient','门诊部','生活',service(31.469,-3.027),service(51.511,-3.027),rot+east,
    '沿七级台阶或两侧坡道走到门诊部。雨棚两边悬着红灯笼，东边草坪上是一丛棕榈。',{alias:'校医院 医务室',radius:16,pitch:.129})
  add('security','保卫处','生活',service(-7.457,16.872),service(-7.457,25.54),rot,
    '沿事务中心南侧的水泥路前行，灰色瓷砖旁的小雨棚下就是保卫处入口。',{radius:17,pitch:.202})
  for(const [id,name,u,v,yaw] of [['track1','南区运动场',1581,1633,0],['track2','北区运动场',901,879,rot]]){
    const field=frame(...pt(u,v),yaw)
    add(id,name,'运动',field(),field(11.5,81.1),yaw+.14,'踏上红色跑道，穿过草足球场，或者沿着跑道慢跑一圈。',{alias:'操场 足球场 田径场 跑道 '+(id==='track1'?'南操 南操场 南操漫步':'北操 北操场'),radius:56})
  }
  add('gym','主体育馆','运动',pt(940,1116),arena(14.5,37.8),rot+.16,'沿折线窗带找到中庭，穿过主场馆与训练馆之间的通道就是北区运动场。',{alias:'新体育馆 训练馆 南门 二号门 2号门',pitch:.246})
  add('gym2','体育馆','运动',pt(1116,1008),oldHall(10,47.22),rot,'沿鼎山北路前往体育馆，向南望去可以看到青春剧场。',{pitch:.208})
  const {left,tennisBay,tennisPitch,tennisStart,first,bay,pitch}=courtPlan
  const tennis=southCourts.sub(left+1.5*tennisBay,tennisStart+tennisPitch*.5)
  const ball=southCourts.sub(left+bay*1.5,first+pitch*2.5)
  add('court1','南区网球场','运动',southCourts(2,tennisStart+tennisPitch*.5),tennis(0,9.31),0,'从战邮路上台阶，穿过第一道绿网门就是五片蓝色网球场。沿西侧砖路下坡可到排球场。',{alias:'南区球场 南网球场 南操网球场 南操场网球场',pitch:.045})
  add('volley1','南区排球场','运动',southCourts(2.75,tennisStart+tennisPitch*1.5+.923),track(58.4,-83.61),-1.83,'白色高网立在蓝色网柱之间。出西门，沿着南操往南走，能看到两排弧形顶棚。',{alias:'南排球场 南操排球场 南操场排球场 排球网',pitch:.035})
  add('fitness','南操健身区','运动',track(32,-107),track(47.937,-113.84),1.854,'网球场对面有一片树荫，林下排着黄紫相间的健身器材。',{radius:13,alias:'南操场 健身器材 单杠 双杠 单双杠 爬梯',pitch:-.057})
  add('trackside','南操东看台','运动',track(50.89,17),track(53.34,16),Math.PI/2,'旗杆南边的弧形棚下有饮料机和蓝色寄存柜。走到木椅旁按 E 坐下，能看到整条直道。',{radius:9,alias:'南操场 南操看台 雨棚 遮阳棚 南操补给点 饮料机 自动售货机 寄存柜 储物柜',pitch:-.109})
  add('basket1','南区篮球场','运动',ball(),ball(2.36,4.72),.154,'南操东侧的蓝绿球场紧挨着看台。沿球场西边往南走，上台阶就是菊苑 21 栋。',{alias:'南区球场 南篮球场 南操篮球场 南操场篮球场'})
  add('court2','北区篮球场','运动',courtBlock(0,14.32),courtBlock(0,8),rot,'从球场西侧的出入口穿过鼎山北路，可到北区运动场。',{alias:'北区球场 北篮球场 北操场篮球场'})
  add('tennis2','北区网球场','运动',courtBlock(0,-34.54),courtBlock(0,-25.48),rot,'从篮球场向北，隔网相对的是一排网球场。夜间可沿步道灯返回东看台。',{alias:'北区球场 北网球场 北操场网球场',pitch:.035})
  area('handball','手球场','运动',1565,1400,rot+Math.PI/2,22.96,'战邮路北侧，两块场地上立着红白相间的球门柱。',{alias:'南区手球场 战邮路手球场 学鼎路手球场'})
  area('south1','南一食堂','生活',1524,2674,west+.286,42,'红色雨棚下是第一食堂。夜里，门前的铺砖上会亮起盾形校徽投影。',{alias:'仙林湾 一食堂 校徽投影 梅兰夜行',pitch:.068})
  add('south2','南二食堂','生活',pt(1463,2099),[127.3,Z(2099)],west,'穿过树荫下的铺石广场，从银色玻璃幕墙下走进餐厅，能看到五个餐饮窗口。',{alias:'二食堂 餐厅',pitch:.052})
  add('south3','南三食堂','生活',diningThree(5,-3),thirdEntry(0,20.98),thirdEntry.a,
    '从桃李路望向南邮时光餐厅的六块竖牌，沿台阶走到蓝色门头下。左侧入口可进入一楼餐厅。',{alias:'第三食堂 三食堂 柚子能量餐厅 南邮时光餐厅 桃李路 青春路 环骑南三',pitch:.158,radius:33})
  const west4=site.westSide.food
  add('fourth','第四食堂','生活',west4(0,-12.21),west4(-6.281,9.23),west4.a,'在鼎山西路弯道边，红白色格栅沿着外侧台阶展开，往北走可到 K 组团。',{pitch:.064,alias:'四食堂 西区'})
  const [{g:lan},{g:mei}]=site.southRide.arcades
  add('street','梅兰西街','生活',pt(1414,2355),pt(1405,2226),Math.PI,'梅兰一条街外侧的铺砖路沿着蓝白柱廊向南。经过兰苑和梅苑的两个拱门，可以走到南一食堂。',{alias:'商业街 超市 书店 生活街 梅兰西街'})
  add('meilan','梅兰一条街','生活',lan(33.115,2.94),lan(-9.9,2.416),-3.15,'顺着紫色灯箱走进兰苑外廊，穿过绿篱旁的短道和梅苑的店铺，到南一食堂看校徽投影。',{alias:'梅兰街 梅兰夜行 梅兰一条街 兰苑商铺 丹阳眼镜 南邮图文 中国移动 校之友 超市 水果 夜景',pitch:-.015,radius:16})
  add('mei-coffee','梅苑咖啡店','生活',mei(34.117,.781),mei(28.028,8.016),-2.025,'暖色灯带在咖啡店上方转角。穿过梅苑门洞，继续向南是书店、文具店和红色公告栏。',{alias:'梅兰一条街 星巴克 咖啡 奶茶 蜜雪冰城 便利店 邮苑书店 晨光文具 百度洗衣 自助洗衣 水果园 荔枝',pitch:.024,radius:21})
  add('post','快递服务中心','生活',E(5,-36),E(-16,-35.69),E.a-Math.PI/2,'沿邮局西侧的水泥巷向北走，右拐进入有蓝绿篷布和转运车的分拣通道。',{short:'快递点',alias:'快递柜 收发点 圆通速递',pitch:-.07,radius:16})
  add('mail','南邮仙林邮局','生活',E(-10.8,-12.31),E(-19.55,-8.47),E.a-1.067,'从战邮路拐入侧巷，门口的蓝色邮袋旁是邮局的玻璃门。',{short:'仙林邮局',alias:'校园邮局 邮筒 邮政所 中国邮政',pitch:.031,radius:12})
  add('east-boxes','东门信箱廊','生活',E(10.5,12.86),E(9.6,6.84),E.a-.17,'战邮路南侧的白砖廊架下，成排信箱沿着青色雨棚排开。',{short:'信箱廊',alias:'信箱 投信筒 邮箱',pitch:.016,radius:10})
  add('east-lockers','东门取餐柜','生活',E(31.2,13.46),E(25.143,6.887),E.a-2.053,'从蓝色帐篷旁的小路进入树下的取餐区，围栏边的白色柜墙内外两面都能走到。',{short:'取餐柜',alias:'外卖柜 外卖 取餐点',pitch:-.056,radius:11})
  add('shuttle','学科楼转盘 · 交通车站','生活',pt(943,1218),pt(937,1217),-112*DEG,'鼎山北路旁停着一辆校区交通车。沿人行道往东北，可以走到青春剧场。',{short:'交通车站',alias:'候车 校车 班车 公交站 鼎山北路',radius:14,pitch:.018})
  area('north','北门','校门',641,834,rot,27,'沿鼎峰路向北走向校门，西侧是青年教师公寓，东侧是北区运动场。')
  area('west','西门','校门',700,2089,east,29,'从西门向东走，经过鼎山西路就能到许愿树。')
  add('east','东门','校门',E(checkpoint,0),E(10.08,2.51),E.a-Math.PI/2,'沿战邮路向东，岗亭左边是人行和自行车通道。出校后右转可绕到取餐柜外侧。',{alias:'战邮路 学鼎路 东大门 门岗',radius:22,pitch:-.036})
  for(const [id,label,x,z,a,desc] of [
    ['reading','图书馆 · 阅览室',40.4,-590.08,west,'沿两侧书架慢慢走，尽头是借阅服务台。'],
    ['class','教三 · 教室',...lectureTarget,0,'沿着过道向前走，看看讲台和黑板上的内容。'],
    ['dining','南二食堂 · 餐厅',167,Z(2099),west,'看看五个窗口的招牌，在靠窗的一排餐桌旁坐坐。']
  ])add(id,label,'教学',[x,z],[x,z],a,desc,{kind:id==='dining'?'生活':'教学',radius:10,indoor:true,short:label.split(' · ')[1],alias:id==='class'?'教室 阶梯教室 教3':''})
  add('dining1','南一食堂 · 餐厅','生活',diningOne(0,12.48),diningOne(0,13.55),diningOne.a,
    '环形灯下是一排排浅色木桌，前方是取餐区。',{indoor:true,radius:10,short:'第一食堂',alias:'第一食堂 木色餐厅'})
  add('dining3','南三食堂 · 餐厅','生活',thirdEntry(0,-9.32),thirdEntry(0,-8.29),thirdEntry.a,
    '回头看看邮政主题格栅和取件牌，在餐桌旁按 E 坐下。',{indoor:true,radius:10,short:'第三食堂',alias:'第三食堂 邮局主题餐厅'})
  add('audience','安恒青春剧场 · 观众席','生活',stageEntry(0,-19.8),stageEntry(0,-11.4),stageEntry.a,
    '沿中央过道走到舞台前，找一张空椅坐下。身后是通往广场的门厅。',{indoor:true,radius:12,short:'观众席',alias:'剧场 礼堂 舞台'})
  for(const {id,label,u,kind,pos,target,approach,a} of site.pads){
    const name=u>55?'K'+(u-55)+' 号楼':kind==='dorm'?label+' 舍':label+' 栋'
    const group=label.replace(/\d+/g,'')
    const tag=u>55?'新宿舍 K组团':kind==='dorm'?'学生宿舍 '+u+'号宿舍 '+u+'舍':'青教公寓 青年教师公寓'
    // Preserve a full view of the entrance when a street tree is directly
    // behind the normal map landing. Stay within the same paved forecourt.
    const landing=frame(...(approach||target),a)
    let spot=approach||target
    for(const x of [0,.968,-.968,1.59,-1.59]){
      const [u,v]=landing(x,0)
      if(!site.valid(u,v,.61)||!site.canRide(u,v,a))continue
      const eye={x:u,y:site.floor(u,v)+1.615,z:v}
      const dir={x:Math.sin(a)*Math.cos(.085),y:-Math.sin(.085),z:Math.cos(a)*Math.cos(.085)}
      if(site.cameraRange(eye,dir,6)<6)continue
      spot=[u,v]
      break
    }
    add(id,name,'宿舍',pos,spot,a,(kind==='dorm'?'学生公寓':'青年教师公寓')+'门前。沿楼间小路可以穿行到相邻院落。',{group,alias:tag,short:name.replace(/\s/g,''),radius:14,pitch:.085,flat:true})
  }
  exteriorPlaces(site,add)
  // Large sports grounds extend far beyond a single pin. Assign each
  // painted surface to the closest matching venue, once at load time.
  for(const [type,ids] of Object.entries({
    track:['track1','track2'],tennis:['court1','tennis2'],
    volleyball:['volley1'],basketball:['basket1','court2'],handball:['handball']
  })){
    const venues=ids.map(id=>all.find(p=>p.id===id))
    for(const p of venues)p.fields=[]
    for(const field of site.tracks)if(field.type===type){
      const point=field.f()
      const owner=venues.reduce((a,b)=>dist(a.pos,point)<=dist(b.pos,point)?a:b)
      owner.fields.push(field)
    }
  }
  return all
}

export function nearest(placeList,x,z) {
  // Follow the laid bricks through intersecting paths. The two short
  // approaches are included so a photo stop can look into the arbour.
  const flower=-z>=dx.trellis-12&&-z<=dx.trellis+dx.pitch*dx.bays+7
  if(-z>=dx.start&&-z<=dx.end&&x>=dx.left&&x<=walkEdge(z)+(flower?1.33:0)){
    const entry=placeList.find(p=>p.id===(flower?'wisteria':'dingxin'))
    if(entry)return entry
  }
  let nearest=null,min=Infinity
  for(const p of placeList){
    if(p.id==='dingxin'||p.id==='wisteria')continue
    const d=Math.min(Math.hypot(p.target[0]-x,p.target[1]-z),Math.hypot(p.pos[0]-x,p.pos[1]-z))
    if(p.fields&&d<120){
      for(const {f,w,d:depth,type} of p.fields){
        const [u,v]=f.local(x,z)
        if(type==='track'){
          if(Math.hypot(u,Math.max(0,Math.abs(v)-(depth-w)/2))<=w/2)return p
        }else if(Math.abs(u)<=w/2&&Math.abs(v)<=depth/2)return p
      }
    }
    if(d<min&&d<p.radius){nearest=p;min=d}
  }
  return nearest
}
