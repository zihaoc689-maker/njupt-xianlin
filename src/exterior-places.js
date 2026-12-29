import {halls,westEnd} from './teaching-plan.js'
import {E,lockerWall} from './east-plan.js'
import {track,foot,landing,west as courtWest,east as courtEast,juFoot,juEdge,coverRuns} from './track-plan.js'
import {cornerU} from './grove-plan.js'
import {arena,diningThree} from './blocks.js'
import {wenyuan,streetLimits,streetProfile} from './perimeter.js'

// Put the pins on the objects and the arrivals on open, cycle-friendly
// ground. Upper and lower galleries must not share a guessed spawn height.
export function exteriorPlaces(site,add){
  const ding=site.gatewayDing,coffee=site.teachingCoffee,k=site.westSide.k
  const west=site.standPass.frame,east=site.eastPass.frame
  const turf=site.northeastRide.lawn.g,micro=site.southRide.fire
  const north=site.archiveDoor,south=site.librarySouth
  const gate=site.southGate,street=wenyuan(2.815,26.309)
  add('school-spirit','南门校风墙','风景',[0,gate.z],[1.15,12.49],Math.PI-.067,
    '站在浅水池前读“勤奋 求实 进取 创新”。从雨棚下的宽通道可以骑到旗台旁。转身向北，能看到校名门廊。',
    {radius:12,pitch:-.031,alias:'南门广场 校风 景墙 喷泉 题字',short:'校风墙'})
  add('south-flag','南门旗台','校门',gate.flag(),[7.748,86.313],Math.PI-.315,
    '石板沿草坪铺向三根旗杆。走过路边的木花箱和石球，就是文苑路。',
    {radius:20,pitch:.164,alias:'旗杆 旗台 南门外 广场 石板路',short:'南门旗台'})
  add('wenyuan','文苑路 · 南门对街','校门',street(),street(),.116,
    '从街对面回望校门，左边是求是楼，右边是圆楼。两侧斑马线都能回到门前广场。',
    {radius:33,pitch:.067,alias:'南门外 校门外 文苑路9号 公交车 出租车 斑马线',short:'文苑路'})
  add('bronze','后母戊鼎','风景',ding(),ding(3.3,6),.197,
    '校门内侧两排银柱之间的青铜方鼎。绕过蓝色花盆，能在石座背面看到河南校友会的落款。',
    {radius:8.5,pitch:-.056,alias:'司母戊鼎 铜鼎 南门 鼎新大道 河南校友会'})
  add('coffee','教学区咖啡亭','生活',coffee(),coffee(-7,15),coffee.a-.196,
    '教三与教四之间的蓝色咖啡亭。沿斑马线过街，到蓝伞下的空座边按 E 坐下。',
    {radius:13,pitch:.033,alias:'瑞幸 瑞幸咖啡 luckin coffee 咖啡车',short:'咖啡亭'})
  add('k-court','K 组团入口','宿舍',k(site.westSide.kWalk.u,0),k(-7,21),k.a-.25,
    '从第四食堂往北，K5 与 K6 之间有两段台阶。沿旁边的弯道可以骑车进院。',
    {radius:18,pitch:.145,alias:'K组团 K5 K6 学生公寓',short:'K 组团'})
  add('west-stand','北区运动场西看台','运动',west(0,-15),west(-8,-46),west.a-Math.PI+.125,
    '走上两段宽台阶，穿过主席台入口就能看到球场。骑车可以从台阶旁绕到看台下方。',
    {radius:20,pitch:.086,alias:'北操场 主席台 看台停车场',short:'西看台'})
  add('east-stand','北区运动场东看台','运动',east(0,0),east(-39,16),east.a-.315,
    '从训练场和看台之间的通道走上外廊，穿过任意一个出口，都能俯瞰田径场。',
    {radius:17,pitch:.114,alias:'北操场 东看台外廊',short:'东看台'})
  add('practice','北区足球训练场','运动',turf(),turf(-13.8,21),turf.a-.135,
    '东看台旁的小球场。沿绿网找到两侧的开口，就能走进场地。',
    {radius:16,pitch:.012,alias:'小足球场 足球场 训练草坪',short:'足球训练场'})
  add('arena-one','新体育馆 1 号门','运动',arena(20.435,-36.418),arena(18,-49),arena.a-Math.PI-.195,
    '从北区运动场出来，沿折返楼梯可登上连桥。桥下另有一条通往中庭的路。',
    {radius:17,pitch:.182,alias:'新体育馆 北门 一号门 1号门 连桥 训练馆',short:'体育馆 1 号门'})
  add('archives','档案馆与校友之家','教学',north(),north(0,12),north.a,
    '图书馆北侧，彩绘台阶上方是档案馆和校友之家。沿旗杆往西能找到粉色的消防志愿服务车。',
    {radius:17,pitch:.163,alias:'图书馆北门 校友之家 消防志愿服务车',short:'档案馆'})
  add('library-south','图书馆南阶','教学',south(),south(-4,8),south.a-.07,
    '从鼎山南路走上星图台阶，玻璃雨棚下能看到网络思政工作中心的导向牌。',
    {radius:15,pitch:.139,alias:'图书馆南门 星图 网络思政工作中心'})
  add('fire-station','微型消防站','生活',micro(),micro(5,5),micro.a+.603,
    '沿鼎山东路从菊苑往北走，在运动场前的路口可以找到这座红白相间的小站。',
    {radius:8,pitch:.025,alias:'消防服 消防器材 南区消防站',short:'消防站'})
}

// Long structures extend beyond the radius of an entrance pin. Use their
// actual local frames, especially where a ride can pass underneath a stand.
export function exteriorLabel(site,x,y,z,local,street){
  if(local?.indoor)return local.label
  if(y<4&&x> -204&&x< -18&&z< -40&&z> -340){
    for(let j=1;j<halls.length;j++){
      const h=halls[j]
      if(Math.abs(z-h.z)>11.9)continue
      if(x>=h.front-.3&&x<=h.front+12.8)return h.name+' · 正门'
      const gate=j===1?-80.65:westEnd
      if(x>=gate-7.4&&x<=gate+.1)return h.name+' · 西门'
    }
  }
  if(x> -136&&x< -85&&z< -107&&z> -351){
    for(const {g,w,d,label} of site.terraces){
      const [u,v]=g.local(x,z)
      if(Math.abs(u)<w/2&&Math.abs(v)<=d/2+.2)return label
    }
  }
  if(x> -202&&x< -19&&z< -157&&z> -212){
    if(x> -48&&z> -181)return '教二教三 · 车棚'
    if(Math.abs(x+130.514)<3.17)return '教二教三 · 西连廊'
    if(Math.abs(x+83.07)<3.398&&Math.abs(z+184)<19.5)return '教二教三 · 东连廊'
    if(Math.abs(z+193.6)<3.52)return '教二教三 · 自行车道'
    if(x< -86.52&&x> -127.47&&Math.abs(z+184)<21.7)return '教二教三 · 庭院'
  }
  if(z>74&&x> -98&&x<86){
    const [u,v]=wenyuan.local(x,z)
    if(v>=streetProfile.near-.02&&v<streetLimits[2]+.1&&u>streetLimits[0]&&u<streetLimits[1])return v>streetProfile.far+.03?'文苑路 · 南门对街':'文苑路'
    if(v>=-21.842&&v<streetProfile.near-.02&&u>streetLimits[0]&&u<streetLimits[1]){
      if(u>=-18.4&&u<12.91)return '文苑路 · 出租车等候区'
      return '文苑路 · 南门外'
    }
  }
  const inside=(f,l,r,b,t)=>{
    const [u,v]=f.local(x,z)
    return u>=l&&u<=r&&v>=b&&v<=t
  }
  if(y<4&&inside(track,-72,55,-132,juEdge)){
    const [u,v]=track.local(x,z)
    if(u>=courtWest&&u<=courtEast){
      if(v>=foot&&v<landing)return '南操北台阶'
      if(v>=landing&&v< -94.5)return '南区网球场'
      if(v>=-94.5&&v< -62)return '南区排球场'
      if(v>=juFoot)return '南操南台阶'
    }
    if(v>14&&v<20.3&&u>49&&u<54.64)return '南操 · 补给点'
    if(u>=47.755&&u<=courtEast){
      if(coverRuns.some(([a,n,d])=>v>=a&&v<=a+n*d))return '南操东看台'
      if(v>=-62&&v<juFoot)return '南操东侧步道'
    }
    if(u>=-47.755&&u<=47.755&&(Math.abs(v)<=65.27||Math.hypot(u,Math.abs(v)-42.2)<=47.28))return '南区运动场'
    if(u< -44&&u> -65&&v>75&&v<90&&!street)return '南操西南角'
  }
  if(y<3&&x>305&&z< -996&&z> -1165){
    const [u,v]=E.local(x,z)
    if(u>26&&u<37&&v< -5.45&&v> -13.7)return '东门 · 人行自行车通道'
    if(u>25&&u<36.4&&Math.abs(v)<=5.45)return '东门 · 门岗'
    if(inside(lockerWall,-.64,18.76,-5.5,4.213))return '东门取餐柜'
    if(u>35&&u<80&&v<36&&v> -24)return '东门外'
    if(u> -20.9&&u<28.64&&v> -42.52&&v< -29.52)return '快递服务中心'
    if(u> -21.32&&u<3.23&&v> -18.179&&v< -7.26)return '南邮仙林邮局'
    if(u> -2.86&&u<21.08&&v>7.679&&v<14.2)return '东门信箱廊'
    if(u> -43.99&&u< -21.32&&v< -8.22&&v> -60.15)
      return v> -20?'战邮路 · 宣传栏':Math.abs(v+35.68)<1.58?'邮局西侧 · 林间横道':'邮局西侧 · 树林'
    if(street===site.eastGate.mail&&v< -8.22)return '邮局西侧 · 服务巷'
    if(street===site.eastGate.west&&v< -8.22)return '手球场东侧'
    if(street===site.eastGate.main)return '战邮路'
  }
  const [cx,cz]=diningThree.local(x,z)
  if(cx>-55&&cx<58&&cz>-72&&cz<56&&y<5.8){
    // Along the north kerb the opposite residence is closer than the
    // dining room pin. Stay on the street until the bike actually turns.
    if(cz<=-64.2&&street===site.northeastRide.gateRoad)return cx>=-24&&cx<34.7?'南三食堂 · 鼎山北路':street.name
    if(cz>=38.6&&cz<51.7&&cx>=-24&&cx<=35)return cx<-.9?'南三食堂 · 超市入口':'南三食堂 · 青春路入口'
    if(cz<=-47.8&&cz>-64.2&&cx>-24.2&&cx<35)return '南三食堂 · 鼎山北路入口'
    if(cx>34.35&&cz> -47.8&&cz<38.7)return '南三食堂 · 桃李路'
    if(cx<=-23.4&&cz>-60.9&&cz<49)return cx>=-31?'南三食堂 · 后勤长廊':'南三食堂 · 西侧停车场'
  }
  const [lan,mei]=site.southRide.arcades
  if(y<1){
    if(inside(lan.g,-47,-29.48,-4.71,9.49))return '南二食堂南侧'
    if(inside(lan.g,-32,-8.57,-5.71,4.337))return '梅兰一条街 · 兰苑街口'
    if(inside(mei.g,-14.72,-4.37,-29.61,-2.746))return '梅兰一条街 · 梅苑侧巷'
    if(inside(mei.g,80.064,82.913,-8.341,1.35))return '梅兰一条街 · 图文店小院'
    if(inside(lan.g,99.94,119.874,-7.341,6.298))return '梅兰一条街 · 林间小道'
    if(inside(mei.g,99.23,118.67,-6.384,5.171))return '梅兰一条街 · 梅苑公告栏'
    if(inside(mei.g,117.077,145.31,5.14,14.76))return '南一食堂北侧步道'
  }
  for(const a of site.southRide.arcades){
    if(y>4.66||!inside(a.g,a.left-2.836,a.right+3.471,-2.931,a.r+.66))continue
    const [u]=a.g.local(x,z)
    if(Math.abs(u-a.gate)<4.784)return '梅兰一条街 · '+a.name+'门廊'
    const name=a.shops.find(q=>q.name&&u>=q.a&&u<q.d)?.name
    return '梅兰一条街 · '+(name==='STARBUCKS COFFEE'?'星巴克':name||a.name)
  }
  const west=site.standPass.frame,east=site.eastPass.frame
  if(y<1.1&&inside(west,-48.6,48.6,-29.6,-16.3))return '西看台下停车道'
  if(inside(arena,11.9,18.34,-31.81,18.08))return y>4.6?'新体育馆连桥':'新体育馆中庭'
  if(site.grove.stair.inside(x,z))return '文科楼室外楼梯'
  if(local)return local.label
  if(street?.name)return street.name
  if(inside(west,-48.6,48.6,-47,4))return '北区运动场西看台'
  if(inside(east,-48.8,48.8,-8,13.8))return y<1.2?'东看台通道':'北区运动场东看台'
  if(inside(site.northeastRide.lawn.g,-24,24,-18,23))return '北区足球训练场'
  if(inside(arena,-3,22,-49.3,39.8))return y>4.6?'新体育馆连桥':'新体育馆中庭'
  if(inside(site.services.frame,-232,-195,-12,22.29))return '文科楼东侧广场'
  if(inside(site.services.frame,-275,-251,26,33))return '咖啡亭'
  if(inside(site.services.frame,cornerU,-232,10,33))return '文科楼南侧'
  if(inside(site.services.frame,-358,-314,-8,7))return '学科楼花架'
  if(inside(site.services.frame,-424,cornerU,6,21))return '计算机学科楼南侧'
  if(inside(site.services.frame,-195,-57,3,28))return '林间小路'
  // The first parking bays share an approach with the path to Taoyuan.
  if(inside(site.services.frame,53,65,19,45))return street===site.services.loop?'学生事务服务中心':'桃苑西侧'
  if(inside(site.services.frame,-56,55,-27.2,35.6))return '学生事务服务中心'
  if(inside(site.activity.frame,-24,75,-54,54.9))return '大学生活动中心'
  if(inside(site.southRide.memorial,-31,31,-37.52,18))return '战邮广场'
  if(inside(site.archiveDoor,-49,48,-8,15.42))return '图书馆北侧'
  if(inside(site.librarySouth,-49,48,-8,9.41))return '图书馆南侧'
  if(inside(site.westSide.k,-26,34,-12,22.88))return 'K 组团入口'
  const q=site.southRide.juSouth
  if(inside(q(0),-4,54,-7,7))return '南二食堂北侧'
  if(inside(site.southGate.flag,-26,26,-61.3,14.47))return '南门外广场'
  if(z< -94&&z> -162&&x>21&&x<59)return '中博湖西岸'
  return ''
}
