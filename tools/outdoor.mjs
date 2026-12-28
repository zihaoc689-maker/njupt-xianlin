// Runs in the game's own browser context. First/third person views use the
// usual controller; only the roof survey has a separate elevated camera.
export function prepareExterior(){
  window.exteriorSequence=({g,q,ease,buttons,spawn,fps})=>{
    const shots=[
      [4,'鼎新大道东侧步道','教三对面　·　沿法桐向北步行','path',[1211.6,2612,0,-4],39],
      [4,'时光长廊','栗子山脚　·　紫藤花架南入口','vine',[1214,2519,0,3],36],
      [5,'花下骑行','B 上车　·　W 前进　·　按住 Alt 环顾四周','bike',[1212.56,2509,0,-8]],
      [3,'长椅小憩','走到木椅旁，按 E 坐下或起身','sit',[1215,2489,-89,0],43,1],
      [3,'鼎新大道北端','从鼎山南路向南看彩色石球与林荫道','balls',[1180,2180,180,-1],43],
      [3,'教学四楼','遮阳板、挑檐与窗前栏杆','teach',[1165,2500,82,12],66],
      [4,'鼎山东路','沿栗子山东坡骑行　·　Shift 加速','east',[1387,2461,7,-12]],
      [3,'梅苑','灰绿色小砖与宿舍门牌','dorm',[1528,2596,0,7],56],
      [3,'材料学科楼','成对的窗格，外挑的红色金属百叶','red',[884.732,1448.232,27,14],64],
      [4,'学科楼群','从上方看屋面风管与中庭','aerial',[982,1405,73,-13],52],
      [3,'天道酬勤石','从教五旁的草地看题字石','scholar',[1132,2328,70,4],46],
      [3,'大草坪','树下的石凳正对图书馆','grass',[907,2078,-90,-.1],39],
      [3,'南门广场','鼎新石与校名门廊','gate',[1163,3130,-6,4],39],
      [3,'圆楼外阶','拾级而上，登上室外平台','steps',[1232.9,2969.7,0,14],66],
      [3,'文鼎路桥','从南岸看连通的水面和桥孔','bridge',[1325.3,3053.3,-16,0],42],
      [3,'三好亭','中博湖北岸的青石与垂柳','bank',[1344,2781,-116,0],21],
      [3,'甘霖榭','临水的弧形玻璃与灯带','pier',[1446,2841,117,4.5],24,2],
      [3,'薄暮的紫藤','M 打开地图　·　搜索「时光长廊」','evening',[1214,2518,-3.8,3],36,1]
    ]
    let yaw,pitch,st
    const timeline=shots.map(([sec,name,hint,id])=>[sec*fps,name,hint,id])
    function start(j){
      const [,,,id,pose,,mode=0]=shots[j]
      g.control.reset()
      g.action('time'+mode)
      g.action(j>=6&&j<12?'style1':'style0')
      spawn(...pose)
      q.first=!['bike','sit','east'].includes(id)
      q.boom=5.83
      if(id==='bike'||id==='east')g.action('cycle')
      if(id==='sit'){
        const seat=g.world.ctx.seats.find(s=>s.promenade&&s.x>25&&s.z< -326&&s.z> -333&&!s.occupied)
        q.spawn(seat.x-1.427,seat.z,seat.a)
        q.findSeat()
        if(q.nearSeat!==seat||!q.seat())throw Error('Seat unavailable')
      }
      yaw=q.yaw;pitch=q.pitch;st=q.pos.clone()
    }
    function input(j,f,r){
      const id=shots[j][3]
      switch(id){
        case 'path':
          buttons('KeyW')
          q.yaw=.004-.026*r;q.pitch=-.091+.071*r
          break
        case 'vine':
          buttons('KeyW')
          q.freeLook=true;q.orbitYaw=-.049-.057*r;q.pitch=.016+.126*r
          break
        case 'bike':
          buttons('KeyW','ShiftLeft')
          q.pitch=-.186+.157*r
          q.freeLook=true;q.orbitYaw=-.342*Math.sin(f*Math.PI)**2
          break
        case 'sit':
          q.yaw=yaw-2.178-.438*r;q.pitch=-.128+.082*r
          break
        case 'balls':
          buttons('KeyW')
          q.pitch=-.088+.086*r
          break
        case 'teach':
          q.yaw=yaw+.269-.491*r;q.pitch=.249-.083*r
          break
        case 'east':
          buttons('KeyW','ShiftLeft')
          q.yaw=.122*(1-ease((f-.72)*3.2));q.pitch=-.17+.164*r
          break
        case 'dorm':
          buttons('KeyW')
          q.pitch=.264-.111*r
          break
        case 'red':
          q.yaw=yaw+.293-.533*r;q.pitch=.42-.146*r
          break
        case 'scholar':
          q.yaw=yaw+.118-.211*r
          break
        case 'grass':
          q.yaw=yaw+.127-.19*r;q.pitch=.092-.142*r
          break
        case 'gate':
          q.yaw=yaw-.073+.131*r;q.pitch=.126-.106*r
          break
        case 'steps':
          buttons('KeyW','ShiftLeft')
          q.pitch=.26-.171*r
          break
        case 'bridge':
          q.yaw=yaw-.217+.412*r
          break
        case 'bank':
          q.yaw=yaw-.097+.181*r;q.pitch=.015-.042*r
          break
        case 'pier':
          q.yaw=yaw-.152+.251*r;q.pitch=.034+.068*r
          break
        case 'evening':
          buttons('KeyW')
          q.yaw=0;q.freeLook=true;q.orbitYaw=yaw
          q.pitch=.041+.038*r
          break
      }
    }
    function camera(j,f,r){
      const [,,,id,,fov]=shots[j],cam=g.camera
      if((id==='bike'||id==='east')&&!q.riding)throw Error('Dismounted during '+id)
      if(g.indoor)throw Error('Unexpected indoor shot '+id)
      if(id==='steps'&&f>.94&&q.pos.y<st.y+5.3)throw Error('Stair landing missed')
      if(id==='aerial'){
        const a=1.053+.324*r,radius=89-9*r
        cam.position.set(-208+Math.sin(a)*radius,33-6*f,-1042.56+Math.cos(a)*radius)
        cam.rotation.set(-.256+.058*f,a-.02,0,'YXZ')
      }
      if(fov){
        const zoom=['pier','red','evening','scholar','gate','bank','grass'].includes(id)?2.46*r:0
        cam.fov=fov-zoom;cam.updateProjectionMatrix()
      }
    }
    return {timeline,start,input,camera}
  }
}
