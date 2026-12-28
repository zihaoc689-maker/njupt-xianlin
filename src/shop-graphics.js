import {M} from './mesh.js'
import {rng} from './math.js'

export function lit(b,f,x,y,v,w,h,text,c=0xffffff,size=44,opts={}){
  const uv=b.atlas.text(text,{size,...opts})
  b.face(f,x,y,v,w,h,c,M.litSign,1,1,uv)
}

// A pair of illustrated menu boxes for the two sides of the burger stand.
// These stay sharp up close without putting video frames on the walls.
export function burgerBoard(b,g,u,y,v,w,h,large=false){
  const uv=b.atlas.draw('shop:burger:'+large,large?552:282,large?261:346,(p,W,H)=>{
    const r=rng(9409)
    const bg=p.createLinearGradient(0,0,W,H)
    bg.addColorStop(0,large?'#174036':'#1e112b')
    bg.addColorStop(1,large?'#91c97a':'#6c1557')
    p.fillStyle=bg;p.fillRect(0,0,W,H)
    const ellipse=(x,y,a,d,c,angle=0)=>{
      p.fillStyle=c;p.beginPath();p.ellipse(x,y,a,d,angle,0,Math.PI*2);p.fill()
    }
    const slab=(x,y,w,h,c,corner=4)=>{
      p.fillStyle=c;p.beginPath();p.roundRect(x,y,w,h,corner);p.fill()
    }
    const text=(s,x,y,size,c,face='Microsoft YaHei')=>{
      p.fillStyle=c;p.font='900 '+size+'px "'+face+'",sans-serif';p.textAlign='center';p.fillText(s,x,y)
    }
    for(let i=0;i<47;i++)ellipse(r(0,W),r(0,H),r(2,8),r(1,6),'#ffd77a28',r(0,6))
    function burger(x,y,s){
      p.save();p.translate(x,y);p.scale(s,s)
      ellipse(0,69,117,18,'#180d2277')
      ellipse(0,57,105,22,'#9f4119')
      slab(-103,34,206,33,'#f3a943',18)
      for(let i=0;i<46;i++)ellipse(r(-100,100),r(22,39),r(11,19),r(4,9),i%2?'#b6ce55':'#6e9c27',r(-.63,.63))
      slab(-101,-2,206,33,'#692910',15)
      for(let i=0;i<155;i++)ellipse(r(-98,98),r(1,24),r(1,8),r(1,5),i%2?'#a34a13':'#4d1508')
      p.fillStyle='#ffce2f';p.beginPath();p.moveTo(-108,-10);p.lineTo(-46,15);p.lineTo(-18,3)
      p.lineTo(50,20);p.lineTo(107,-9);p.fill()
      slab(-96,-21,192,18,'#de4821',12)
      slab(-99,-25,198,9,'#ffe5b8',6)
      const bun=p.createLinearGradient(0,-98,0,-22)
      bun.addColorStop(0,'#fff098');bun.addColorStop(.4,'#ffbe52');bun.addColorStop(1,'#c06025')
      p.fillStyle=bun;p.beginPath();p.ellipse(0,-25,106,67,0,Math.PI,2*Math.PI)
      p.quadraticCurveTo(98,-13,8,-13);p.quadraticCurveTo(-96,-13,-106,-25);p.fill()
      for(let i=0;i<58;i++){
        const x=r(-88,88),y=r(-87,-29)
        if(x*x/9400+(y+23)**2/4070<1)ellipse(x,y,r(2,4),1.49,'#ffefb7',r(-2,2))
      }
      p.restore()
    }
    function cup(x,y,angle,c){
      p.save();p.translate(x,y);p.rotate(angle)
      const tint=p.createLinearGradient(-26,0,26,0)
      for(const [i,v] of [[0,'#512316'],[.19,c],[.59,c],[.85,'#fff7c7'],[1,c]])tint.addColorStop(i,v)
      p.fillStyle=tint;p.beginPath();p.moveTo(-27,-42);p.lineTo(27,-42)
      p.lineTo(20,42);p.lineTo(-20,42);p.fill()
      ellipse(0,41,20,4,c)
      for(let i=0;i<33;i++)ellipse(r(-18,18),r(-35,37),1.87,3,'#ffeed94a')
      slab(-28,-46,56,7,'#fffdf0')
      slab(-12,-18,24,24,'#eff69b',12)
      text('LB',0,-1,12,'#407345','Georgia')
      slab(6,-69,4,23,'#fffaf2')
      p.restore()
    }
    function thigh(x,y,angle,k=1){
      p.save();p.translate(x,y);p.rotate(angle);p.scale(k,k)
      ellipse(0,5,44,24,'#582619')
      for(let i=0;i<187;i++){
        const a=r(0,6.28),d=Math.sqrt(r())
        const u=Math.sin(a)*37*d,v=Math.cos(a)*19*d
        const c=['#693018','#95381b','#bb531e','#d77722','#ed9233','#ffbc42','#ffedac']
        ellipse(u,v,r(1,7),r(1,6),c[Math.max(0,Math.min(6,Math.round(2.4-v*.137+r(-.8,2.1))))],a)
      }
      p.restore()
    }
    if(large){
      for(let i=0;i<11;i++){
        const x=i*54
        ellipse(x,247,79,23,'#16201947')
        p.save();p.translate(x,36);p.rotate(.47)
        slab(-19,-101,26,152,'#b4cf8828');p.restore()
      }
      text('现做汉堡',105,55,41,'#fcfff4')
      text('HOT & CRISPY',101,85,18,'#faed98','Arial')
      cup(408,105,.14,'#d6702b');cup(471,101,.174,'#663215')
      for(let i=0;i<38;i++){
        p.save();p.translate(r(294,358),r(38,81));p.rotate(r(-.63,.57))
        slab(0,0,9,89,i%2?'#e98927':'#ffc342');slab(0,0,3,86,'#ffe180');p.restore()
      }
      slab(280,103,93,68,'#d9362a',12)
      burger(223,122,.954);burger(457,182,.76)
      for(const x of [103,335]){
        ellipse(x,215,85,29,'#c2e3e0')
        ellipse(x,211,80,25,'#fff6e2')
        thigh(x-25,203,.41);thigh(x+24,186,-.53,1.14);thigh(x+13,214,-.21,.83)
      }
      thigh(84,136,-.38,1.084);thigh(22,164,.938,.819)
      for(let i=0;i<87;i++)ellipse(r(179,292),r(188,239),4,3,['#dddf84','#7eac32','#a9c846'][i%3])
      for(let i=0;i<8;i++)ellipse(r(183,275),r(203,225),10,7,'#d73421',r(-1,1))
      p.save();p.translate(522,64);p.rotate(.267)
      ellipse(0,0,25,22,'#fff18e');text('热卖',0,6,17,'#b3361c');p.restore()
    }else{
      text('招 牌 双 层',W/2,54,34,'#ffefb5')
      text('CHEESE BURGER',W/2,86,21,'#fbdee8','Arial')
      burger(W/2,203,1.12)
      slab(0,300,W,55,'#eb74c4')
      text('TRICKBURGER',W/2,330,24,'#281032','Arial')
    }
  })
  b.cub(g,u,y,v-.044,w+.081,h+.082,.078,0x2c2528,M.metal)
  b.face(g,u,y,v,w,h,0xffffff,M.litSign,1,1,uv)
}

// Individual green light boxes under the order display. Mix small
// pictures, name bands and numbers instead of repeating the main poster.
export function comboMenu(b,f){
  const uv=b.atlas.draw('combo-menu',279,405,(p,W,H)=>{
    const r=rng(43898)
    const card=(x,y,w,h,c)=>{p.fillStyle=c;p.fillRect(x,y,w,h)}
    function oval(x,y,w,h,c,angle=0){
      p.fillStyle=c;p.beginPath();p.ellipse(x,y,w,h,angle,0,Math.PI*2);p.fill()
    }
    card(0,0,W,H,'#38742e')
    const labels=['现做汉堡','薯条','鸡米花','鸡翅','热饮','冷饮','双层堡','小食拼盘']
    for(let k=0;k<8;k++){
      const x=6+k%2*136,y=5+Math.floor(k/2)*100
      p.save();p.translate(x,y)
      card(0,0,130,95,'#5c9837')
      card(0,71,130,24,k%3===1?'#125b35':'#254c2a')
      oval(59,55,44,11,'#26341a84')
      if(k===0||k===6){
        oval(62,53,35,9,'#ffc04d');oval(62,44,38,10,'#6a301c')
        for(let i=0;i<19;i++)oval(r(25,97),r(32,41),6,3,i%3?'#ed482d':'#b0cf32')
        oval(62,24,36,14,'#ffb34b')
        for(let i=0;i<19;i++)oval(r(38,86),r(15,25),1.6,1,'white')
      }else if(k===2||k===3||k===7){
        oval(56,50,43,12,'white')
        for(let i=0;i<19;i++)oval(r(27,89),r(25,49),k===2?7:13,r(5,9),['#984718','#d57920','#ffc451'][i%3],r(-1,1))
      }else{
        if(k===1)for(let i=0;i<19;i++)card(r(38,82),r(6,22),5,35,'#ffd944')
        card(36,28,52,34,k===4?'#ba7420':k===1?'#ee4f24':'#ebc342')
        if(k!==1){card(34,21,56,9,'white');card(45,4,4,17,'#cc5023')}
        oval(62,43,9,10,'#fffabc')
      }
      p.textAlign='center';p.font='bold 17px Microsoft YaHei'
      p.fillStyle='white';p.fillText(labels[k],62,90)
      p.fillStyle='#f7f6be';p.font='bold 12px Arial';p.fillText('0'+(k+1),113,18)
      p.restore()
    }
  })
  b.face(f,-.437,2.154,.247,1.127,1.737,0xffffff,M.litSign,1,1,uv)
  for(let i=0;i<5;i++)b.cub(f,-.437,1.282+.436*i,.249,1.165,.023,.028,0x326625,M.metal)
  b.cub(f,-.437,2.157,.249,.026,1.737,.028,0x326625,M.metal)
}

export function notice(b,f,x,y,v,w,h,title,color=0x1380bf,copy='校园服务'){
  b.cub(f,x,y,v,w,h,.042,0xf2f0e9,M.panel)
  b.face(f,x,y+h*.361,v+.023,w-.013,h*.228,color,M.panel)
  b.label(f,x,y+h*.357,v+.027,w*.897,h*.168,title,0xffffff,{size:22})
  b.label(f,x,y+.083*h,v+.026,w*.86,h*.14,copy,color,{size:21})
  for(let i=0;i<5;i++)b.face(f,x-w*(i===4?.13:0),y-h*(.077+.081*i),v+.025,w*(i===4?.529:.79),h*.018,i===2?color:0x77808a,M.paint)
}

// Second illustrated panel on the dark return of the burger shop.
export function flameBox(b,f){
  const uv=b.atlas.draw('lan-flame',501,227,(p,w,h)=>{
    const r=rng(168799)
    const bg=p.createLinearGradient(0,0,0,h)
    bg.addColorStop(0,'#0b0c1d');bg.addColorStop(1,'#491938')
    p.fillStyle=bg;p.fillRect(0,0,w,h)
    for(let k=0;k<83;k++){
      const x=r(-.13,.65)*w,y=r(.23,.95)*h
      const fire=p.createLinearGradient(x,y,x,h)
      fire.addColorStop(0,'#f3492716')
      fire.addColorStop(.611,'#ed6421ab')
      fire.addColorStop(1,'#ffc928')
      p.fillStyle=fire;p.beginPath()
      p.moveTo(x-21,h)
      p.bezierCurveTo(x-46,y+74,x+41,y+39,x-19,y)
      p.bezierCurveTo(x+57,y+36,x-13,y+77,x+31,h)
      p.fill()
    }
    p.fillStyle='#fff2d7';p.font='900 33px Arial'
    p.fillText('TRICK BURGER',17,43)
    p.fillStyle='#ffc55d';p.font='bold 26px Microsoft YaHei'
    p.fillText('现炸 · 香酥',335,42)
    p.fillStyle='#d34427';p.beginPath();p.ellipse(289,192,210,33,0,0,Math.PI*2);p.fill()
    for(let [x,y,a] of [[120,153,-.93],[166,177,.51],[243,139,.64],[326,175,-.36],[414,133,-.87]]){
      p.save();p.translate(x,y);p.rotate(a)
      for(let i=0;i<394;i++){
        const u=r(-79,79),v=r(-36,36),t=1-u*u/5566-v*v/1184
        if(t<0)continue
        const color=['#8f441b','#b5591b','#cf741e','#f19123','#ffb342','#ffe08b']
        p.fillStyle=color[Math.floor(Math.min(5,1.7-v/21+r(-.75,1.75)+t))]
        p.beginPath();p.ellipse(u,v,r(1,9),r(2,7),r(-2,2),0,Math.PI*2);p.fill()
      }
      p.restore()
    }
    p.strokeStyle='#ffce61';p.lineWidth=3;p.strokeRect(3,3,w-6,h-6)
  })
  b.cub(f,.94,2.487,.168,2.922,1.524,.089,0x352a29,M.metal)
  b.face(f,.94,2.487,.22,2.861,1.471,0xffffff,M.litSign,1,1,uv)
  // Shallow rounded valance, two lines of small exposed warm bulbs.
  for(let j=0;j<34;j++){
    const u=(j-16.5)*.151,drift=.115*(1-(u/2.664)**2)
    b.cub(f,u,3.871,.337+drift*.51,.157,.258,.47+drift,0xc63770,M.metal)
    b.cub(f,u,3.955,.573+drift,.157,.018,.032,0xff6af4,M.lightBox)
    if(j%2===0)continue
    for(const y of [3.765,3.906]){
      b.post(...f(u,.555+drift),y-.042,y+.044,.064,0x9b694b,8,.061,M.metal)
      const [x,z]=f(u,.63+drift)
      b.ball(x,y,z,.052,.052,.05,0xffcd7b,8,5,M.lightBox)
    }
  }
}

export function clearNotice(b,f){
  const uv=b.atlas.draw('mei-clear-aisle',226,154,(c,w,h)=>{
    c.fillStyle='#ffdf32';c.fillRect(0,0,w,h)
    c.strokeStyle='#fff8ec';c.strokeRect(2,2,w-4,h-4)
    c.fillStyle='#ae3424';c.font='bold 35px Microsoft YaHei';c.textAlign='center'
    for(const [j,row] of ['公共区域','严禁占用'].entries())
      for(const [i,ch] of [...row].entries())c.fillText(ch,35+52*i,39+j*41)
    for(let i=0;i<3;i++){
      const x=42+71*i
      c.fillStyle='#58442c';c.strokeStyle='#58442c';c.lineWidth=2
      for(let q of [-7,7]){
        if(!i){c.beginPath();c.arc(x+q,109,4,0,Math.PI*2);c.stroke()}
        else c.strokeRect(x+q-5,102,10,11)
      }
      if(i===0)c.fillRect(x-8,101,16,5)
      if(i===1)c.fillRect(x-5,93,10,9)
      if(i===2)c.fillRect(x-7,95,14,5)
      c.strokeStyle='#aa3c2c';c.lineWidth=3
      c.beginPath();c.arc(x,105,17,0,Math.PI*2);c.stroke()
      c.beginPath();c.moveTo(x-12,93);c.lineTo(x+12,117);c.stroke()
      c.fillStyle='#b53429';c.fillRect(x-32,126,64,19)
      c.fillStyle='#fff';c.font='bold 12px Microsoft YaHei'
      c.fillText(['禁止停车','禁止堆放','保持通畅'][i],x,141)
    }
  })
  b.cub(f,0,1.844,.216,.421,.297,.018,0xc4c0b7,M.metal)
  b.face(f,0,1.844,.226,.409,.283,0xffffff,M.sign,1,1,uv)
}


// Yellow fruit-shop fascia, including the pale blue scallops and the
// little stars. Trace the very stylised first two glyphs at 42.4 s as
// shapes rather than guessing a business name for the map.
export function fruitLightBox(b,f){
  const uv=b.atlas.draw('mei-fruit',794,128,(c,w,h)=>{
    c.fillStyle='#b0dbf7';c.fillRect(0,0,w,h)
    const circle=(x,y,r,color)=>{
      c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()
    }
    for(let j=0;j<8;j++)circle(222+j*54,8,103-(j%3)*4,'#fff56b')
    const star=(x,y,r)=>{
      c.save();c.translate(x,y);c.rotate(-.267)
      c.beginPath()
      for(let j=0;j<10;j++){
        const t=(j/5-.5)*Math.PI
        c.lineTo(r*(j%2?.517:1)*Math.cos(t),r*(j%2?.517:1)*Math.sin(t))
      }
      c.fillStyle='#ffe849';c.fill()
      for(let i of [-1,1])circle(i*r*.174,-r*.092,r*.063,'#3a4434')
      c.restore()
    }
    star(54,40,28);star(191,93,12);star(694,79,32);star(741,38,14)
    for(let side of [-1,1]){
      const x=398+side*262
      for(let j=-1;j<=1;j++)circle(x+j*12,68+13*Math.abs(j),18,'#f9fcf3')
      for(let k of [-1,1])circle(x+k*6,68,2.5,'#394530')
    }
    const ink='#293c30'
    c.save();c.translate(249,9);c.scale(.795,.795)
    c.strokeStyle=ink;c.lineWidth=9.8;c.lineJoin='round';c.lineCap='round'
    const draw=d=>c.stroke(new Path2D(d))
    draw('M9 23L11 52L26 49L25 22ZM37 21L84 18M34 39Q62 34 91 34M61 7Q59 41 62 85M54 41Q46 58 29 71M69 44Q81 61 91 66')
    draw('M125 19L145 14M117 33L153 31M135 17L135 43M132 32L117 44M139 32L147 39M165 19L164 33M182 10L182 38Q181 45 173 42M117 57Q154 55 191 51M153 47L154 86M148 59Q139 71 115 78M162 57Q175 70 192 72')
    c.fillStyle=ink;c.font='900 87px KaiTi,serif'
    c.fillText('小',211,79);c.fillText('店',308,79)
    c.restore()
    c.fillStyle='#353b32';c.font='bold 15px Microsoft YaHei';c.textAlign='center'
    c.fillText('校 园 水 果    ·    新 鲜 每 一 天',402,107)
  })
  b.cub(f,0,3.736,.237,6.442,1.047,.082,0xf7eb95,M.panel)
  b.face(f,0,3.736,.282,6.396,1.026,0xfaf9e1,M.litSign,1,1,uv)
  b.cub(f,0,3.19,.132,6.497,.037,.338,0xabb4b4,M.metal)
  for(let j=-3;j<=3;j++)b.post(...f(j*.924,.163),3.147,3.183,.063,0xfffdda,8,.065,M.lightBox)
  const q=f.sub(1.637,.214,-.49)
  b.post(...q(),2.993,3.157,.029,0x6f7778,10,.029,M.metal)
  b.cub(q,0,2.981,.068,.127,.116,.242,0xd5d6d4,M.metal)
  b.cub(q,0,2.974,.192,.095,.091,.017,0x23272a,M.pane)
}

export function fireCabinet(b,f){
  const metal=0xb5b8b7
  b.cub(f,0,1.604,.009,.814,1.731,.157,metal,M.metal)
  for(let side of [-1,1]){
    const y=1.649+side*.403
    b.cub(f,0,y,.099,.733,.755,.033,0x5d5150,M.pane)
    b.cub(f,.321,y,.128,.038,.246,.051,0x343739,M.metal)
    b.cub(f,0,y+.152,.127,.481,.126,.021,0xe3e7df,M.panel)
    b.label(f,0,y+.151,.142,.361,.086,side>0?'消火栓':'灭火器',0x9d2720,{size:19,space:.18})
    const q=f.sub(0,.131)
    b.cub(q,0,y-.198,0,.39,.097,.014,0xf5eee1,M.paint)
    b.label(f,0,y-.198,.143,.329,.059,'请勿遮挡',0x323234,{size:16})
  }
  for(let x of [-.37,.37])b.cub(f,x,1.634,.126,.039,1.683,.04,0xd6d5cd,M.metal)
  for(let y of [.824,1.649,2.472])b.cub(f,0,y,.123,.784,.038,.032,0xd6d5cd,M.metal)
}

