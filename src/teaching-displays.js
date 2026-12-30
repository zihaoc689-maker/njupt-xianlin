import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {blueDoor} from './teaching-kit.js'
import {fireCase} from './teaching-objects.js'

const iron=0x51575b

// Entering the southern gallery from the west hall, the brass panels
// precede a red-lit doorway. They are shallow metal plates, not frames.
export function awards(ctx,q,y){
  const {b}=ctx
  b.cub(q,8.224,y+1.645,.044,.517,.408,.089,0x303432,M.metal)
  b.face(q,8.224,y+1.679,.092,.492,.302,0x17191c,M.panel)
  b.cub(q,8.224,y+1.491,.094,.512,.099,.026,alloy,M.metal)
  // 50.2–51.2 s. The lower row stops one place earlier, with a long
  // blank wall separating both rows from the red doorway.
  for(let j=0;j<2;j++)for(let k=j?0:1;k<9;k++){
    const x=k*.894,t=y+1.439+j*.612,dark=j===1&&k===3
    const gold=[0xab924f,0xc2ac75,0xb09959,0x928356][(k*3+j)%4]
    b.cub(q,x,t,.018,.787,.496,.044,0x514634,M.metal)
    b.cub(q,x,t,.046,.777,.481,.031,dark?0x454854:gold,M.metal)
    b.near(34,()=>{
      const award=!j&&k===8
      const uv=b.atlas.draw('school:brass'+(award?'a':(j+2*k)%4),award?204:129,award?127:79,(c,w,h)=>{
        c.scale(w/142,h/87)
        const shade=c.createLinearGradient(0,0,143,33)
        for(const [u,r] of [[0,'#998348'],[.27,'#cbbb7a'],[.418,'#f5d980'],[.792,'#c3a761'],[1,'#b29859']])
          shade.addColorStop(u,r)
        c.fillStyle=shade;c.fillRect(0,0,143,87)
        c.strokeStyle='#655936';c.strokeRect(2,2,138,83)
        c.fillStyle='#4b351d';c.textAlign='center'
        // Keep the lines and seals where the video has them. Only
        // transcribe readable words; the remaining small engraving is
        // represented by shallow strokes, not repeated substitute names.
        function engraving(left,y,n,size){
          c.save()
          c.fillStyle='#49361f'
          for(let i=0;i<n;i++){
            const x=left+i*size
            for(let j=0;j<4;j++){
              const seed=(i*31+j*47+n*73+y)%13
              c.globalAlpha=.38+seed/34
              c.fillRect(x+seed%2,y-size*(.8-j*.21),size*(.38+seed*.031),.85)
              c.fillRect(x+size*(seed%4+.42)*.179,y-size*.79,.71,size*(.43+seed*.027))
            }
          }
          c.restore()
        }
        if(award){
          c.font='bold 11px Microsoft YaHei'
          c.fillText('电子竞赛',37,25)
          engraving(60,25,2,11)
          c.fillText('指导团队',105,25)
          c.fillStyle='#731f18';c.font='bold 16px SimHei, Microsoft YaHei'
          c.fillText('“工人先锋号”',71,52)
          engraving(77,74,7,7)
          for(let x of [6,136])for(let y of [6,81]){
            c.strokeStyle='#937033';c.lineWidth=.8
            c.beginPath();c.arc(x,y,2.43,0,2*Math.PI);c.stroke()
          }
        }else{
          const paired=k%2===1
          engraving(paired?15:22,31,paired?14:12,8)
          engraving(paired?35:26,51,paired?8:10,9)
          if(paired){
            c.strokeStyle='#64533a'
            c.strokeRect(44,60,9,8)
            c.fillStyle='#962e21'
            c.beginPath();c.arc(72,64,4,0,2*Math.PI);c.fill()
          }
          engraving(91,74,7,5)
        }
      })
      b.face(q,x,t,.064,.762,.471,dark?0x535569:0xb7b3a2,M.sign,1,1,uv)
      b.cub(q,x,t+.237,.066,.766,.009,.01,dark?0x938b80:0xe8ce89,M.metal)
    })
  }
}
// 47.0–47.8 s, 2ef2ebef. Look south between the two rows of glass.
// Three full rows and a shorter row at sill height are visible against
// the garden. Only the blocks of lettering and seals are legible as shapes.
export function fourthHonours(b,glass,y){
  const metal=[0xc2a975,0xa48c5a,0x998355,0xb99c61,0xb5a471]
  for(let j=0;j<4;j++)for(let i=0;i<(j===3?4:7);i++){
    const q=glass.sub(-1.184+i*1.004,.143)
    const v=y+2.813-j*.711,t=(j*7+i*3)%5
    b.cub(q,0,v,-.007,.899,.566,.047,0x776441,M.metal)
    b.cub(q,0,v,.021,.883,.551,.024,metal[t],M.metal)
    b.near(29,()=>{
      const uv=b.atlas.draw('fourth:plaque'+t,152,95,(c,w,h)=>{
        c.strokeStyle='#574022';c.lineWidth=1;c.strokeRect(2,2,w-4,h-4)
        c.strokeStyle='#ebdfb59a';c.strokeRect(4,4,w-8,h-8)
        c.textAlign='center';c.fillStyle='#3a2c18';c.font='bold 10px Microsoft YaHei'
        if(t===0||t===3)c.fillText('南京邮电大学',w/2,32)
        else c.fillRect(39,23,74,1.6)
        for(let k=0;k<10;k++){
          c.fillRect(24+k*10,42+(k%2),8,1.6)
          c.fillRect(25+k*10,46,6,1.2)
          c.fillRect(28+k*10,42,1.3,7)
        }
        c.fillRect(89,68,44,1.3);c.fillRect(99,73,24,1.1)
        if(t%2===0){
          c.strokeStyle='#873124'
          c.beginPath();c.arc(114,70,7,0,Math.PI*2);c.stroke()
        }
      })
      b.face(q,0,v,.037,.862,.524,0xd0b584,M.sign,1,1,uv)
      for(const s of [-1,1])for(const k of [-1,1])
        b.cub(q,s*.412,v+k*.244,.048,.021,.021,.023,alloy,M.metal)
    })
  }
}

function tower(b,g,type){
  const c=type?0xbeb18f:0xe1dfd3
  b.cub(g,0,.94,0,.501,1.871,.376,c,M.metal)
  b.cub(g,0,.061,.012,.514,.113,.384,0x646662,M.metal)
  b.cub(g,0,1.663,.194,.451,.276,.026,0x343538,M.panel)
  for(let i=0;i<6;i++)b.cub(g,0,1.548+i*.046,.219,.453,.017,.031,c,M.metal)
  b.cub(g,0,1.416,.206,.266,.087,.024,0x34332e,M.panel)
  b.cub(g,.016,1.189,.206,.092,.033,.012,0x867750,M.panel)
  b.cub(g,0,.469,.195,.457,.677,.032,c,M.perforated)
  for(let t of [.268,.472,.674])b.cub(g,0,t,.213,.448,.019,.017,c,M.metal)
  b.cub(g,0,1.536,.215,.017,.307,.027,0x797970,M.metal)
  for(let sign of [-1,1])b.cub(g,sign*.249,1.568,0,.018,.457,.233,c,M.perforated)
}
function poster(b,g,y,i){
  b.cub(g,0,y+1.614,.043,1.166,1.548,.077,0x929689,M.metal)
  const uv=b.atlas.draw('school:fair'+i%3,159,214,(c,w,h)=>{
    c.fillStyle='#e7e9e7';c.fillRect(0,0,w,h)
    const sky=c.createLinearGradient(0,1,0,39)
    sky.addColorStop(0,'#bfd9f4');sky.addColorStop(1,'#69938b')
    c.fillStyle=sky;c.fillRect(0,0,w,41)
    c.fillStyle='#ede9dd'
    for(let j=0;j<8;j++){
      const top=10+Math.sin(j*1.838)*7
      c.fillRect(j*20,top,16,26)
      c.fillStyle='#728998'
      for(let k=0;k<4;k++)c.fillRect(j*20+1,top+2+k*6,14,4)
      c.fillStyle='#ede9dd'
    }
    c.fillStyle='#27468a';c.beginPath();c.moveTo(0,36);c.lineTo(w,22);c.lineTo(w,35);c.lineTo(0,38);c.fill()
    c.fillRect(0,h-9,w,7)
    c.fillStyle='#2b354a';c.font='bold 9px Microsoft YaHei';c.textAlign='center'
    c.fillText('学科竞赛与创新能力培养',79,53)
    for(let j=0;j<14;j++){
      c.fillStyle=j%4?'#88919d':'#606878'
      c.fillRect(10,63+j*6,j%4===3?71+13*(i%3):138,1.66)
      c.fillRect(12,65+j*6,j%4===3?45:134,.42)
    }
    for(let k=0;k<2;k++){
      const x=9+71*k
      c.fillStyle='#3f4e61';c.fillRect(x,149,69,49)
      c.fillStyle=k?'#99a2a0':'#7d7d7d';c.fillRect(x+2,151,65,22)
      for(let z=0;z<3;z++){
        c.fillStyle='#647896';c.fillRect(x+3+22*z,153,19,14)
        c.fillStyle='#d8e2e6';c.fillRect(x+4+22*z,154,15,11)
        c.fillStyle='#947558';c.fillRect(x+2,172+9*z,66,4)
        c.fillStyle='#2c3443';c.fillRect(x+7+21*z,169,7,21)
      }
    }
  })
  b.face(g,0,y+1.611,.086,1.135,1.504,0xffffff,M.sign,1,1,uv)
  for(let s of [-1,1])for(let k of [-1,1])b.cub(g,.546*s,y+1.611+.72*k,.091,.013,.013,.015,alloy,M.metal)
}

// The camera is close enough to distinguish the time, the sketched table
// and a tilted magnetic eraser. Leave the unreadable handwriting as ink.
function planning(b){
  return b.atlas.draw('school:planning',428,273,(c,w,h)=>{
    c.fillStyle='#e8e6d9';c.fillRect(0,0,w,h)
    const write=(x,y,s,text,tilt=0)=>{
      c.save();c.translate(x,y);c.rotate(tilt)
      c.fillStyle='#3e4041';c.font=s+'px KaiTi, STKaiti, cursive'
      c.fillText(text,0,0);c.restore()
    }
    const line=(x,y,u,v,bend=0)=>{
      c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(.5*(x+u)+bend,.5*(y+v)-bend,u,v);c.stroke()
    }
    const ink=(x,y,n,r)=>{
      for(let j=0;j<n;j++){
        const a=x+j*r,b=y+1.5*Math.cos(a*.625)
        for(let k=0;k<5;k++){
          const t=1.153*(j+1)+b*.147+k*12.959
          line(a+(r*.37)*Math.cos(2*t),b+.34*r*Math.sin(t),a+.36*r*Math.sin(3*t),b+.39*r*Math.cos(t*4.53),3.2*Math.cos(t))
        }
      }
    }
    c.strokeStyle='#4f524fcc';c.lineCap='round';c.lineWidth=1.16
    ink(22,22,4,19)
    write(15,58,17,'时间   11.7   18:30',-.067);line(69,60,189,51,1)
    write(163,115,15,'①',-.128)
    ink(30,85,6,15);ink(123,79,4,15);ink(125,97,3,14)
    ink(29,139,4,16);ink(22,177,4,17);ink(25,208,3,16);ink(98,245,4,19)
    line(27,9,242,13,9);line(242,13,239,91,12)
    line(238,91,428,84,5)
    for(let j=0;j<4;j++){
      line(165,142+23*j,261,144+23*j,5.791*Math.sin(j))
      if(j)write(174,135+j*23,13,String(j),.11*j)
    }
    for(let i=0;i<2;i++)line(159+i*49,127,166+i*53,235,4*(!i?1:-1))
    ink(172,134,2,13);write(222,134,14,'Time',-.03)
    line(82,159,126,161);line(85,158,80,212);line(127,161,125,228)
    ink(280,24,7,16);ink(299,49,6,17);ink(283,71,5,13)
    for(let i=0;i<9;i++)ink(283+i%3*11,101+19*i,7-i%3,17)
    c.fillStyle='#cbd6e153'
    for(let i=0;i<3;i++)c.fillRect(19+i*11,87,9,46)
    c.fillStyle='#7779735c';c.fillRect(0,h-3,w,3)
  })
}

function easel(ctx,q,y){
  const {b,site}=ctx
  // Keep the front feet clear of the walking line, and both folded
  // tops between the rear legs instead of crossing the right brace.
  const board=q.sub(-12.987,.3,.016)
  // In profile the whiteboard leans back toward the display cases.
  // Keep the writing, eraser and frame in the same inclined plane.
  const at=(x,h,z=0)=>point(board,x,y+h,z+(1.38-h)*.167)
  function sheet(w,h,z,color,m,uv){
    const l=1.38-h/2,t=l+h
    b.quad(at(-w/2,l,z),at(w/2,l,z),at(w/2,t,z),at(-w/2,t,z),color,m,uv)
  }
  sheet(1.711,1.103,0,0x3a3936,M.metal)
  sheet(1.668,1.064,.009,0xcdcdc3,M.panel)
  b.near(28,()=>{
    sheet(1.665,1.061,.014,0xc4c4b8,M.sign,planning(b))
    const pad=(z,c)=>b.quad(at(-.103,1.634,z),at(-.05,1.592,z),
      at(.049,1.711,z),at(-.003,1.754,z),c,M.canvas)
    pad(.023,0x242428);pad(.052,0x363633)
    b.rod(at(-.077,1.613,.034),at(.024,1.73,.034),.032,0x333336,7)
    b.cub(board,.536,y+1.913,-.083,.038,.082,.056,0x8e918c,M.metal)
  })
  for(const s of [-1,1]){
    const u=s*.842
    b.rod(at(u,.016,-.006),at(u,1.929,-.006),.018,0x343436,6)
    b.rod(at(u,1.371,-.042),point(board,u,y+.016,-.251),.019,0x333538,6)
    b.rod(at(u,.617,-.011),point(board,u,y+.617,-.162),.012,iron,6)
    b.rod(at(u,1.367,-.067),at(u,1.367,.008),.026,iron,7)
  }
  for(const h of [.102,.534])b.rod(at(-.84,h),at(.84,h),.016,iron,6)
  b.cub(board,0,y+.817,.13,1.708,.038,.142,0x423f3d,M.metal)
  // Two folded tops are propped against the wall behind the stand.
  for(let j=0;j<2;j++){
    const p=q.sub(-12.821+j*.032,.117+j*.048)
    const step=(x,v)=>point(p,x,y+v,.148-.146*v)
    b.quad(step(-.55,0),step(.55,0),step(.55,1.412),step(-.55,1.412),0xbaac86,M.wood)
    b.rod(step(.553,.011),step(.553,1.403),.019,0x7d7058,6)
  }
  // One stool stands on the floor, the other rests upside down on it.
  for(const s of [-1,1]){
    const p=q.sub(-11.551,.296,s*.043),seat=y+.456+s*.027
    const wood=s===1?0xd8caa3:0xcbbb94
    b.cub(p,0,seat,0,.39,.051,.371,wood,M.wood)
    b.cub(p,0,seat+s*.052,0,.326,.046,.33,0xb9a780,M.wood)
    for(const i of [-1,1]){
      for(const j of [-1,1])b.cub(p,.151*i,seat+.216*s,.142*j,.044,.416,.044,wood,M.wood)
      b.cub(p,.15*i,seat+.217*s,0,.031,.044,.294,wood,M.wood)
      b.cub(p,0,seat+.165*s,.142*i,.31,.042,.031,wood,M.wood)
    }
  }
  const desk=q.sub(-14.689,.308)
  b.cub(desk,0,y+.784,.01,1.375,.063,.592,0xe3deca,M.wood)
  for(let s of [-1,1]){
    b.cub(desk,.61*s,y+.388,.016,.046,.773,.53,0xe9e6d8,M.panel)
    b.cub(desk,.286*s,y+.189,.014,.465,.331,.413,0x813427,M.panel)
    const stool=desk.sub(.307*s,0,s*.116)
    b.cub(stool,0,y+.836,0,.522,.037,.417,0xe1d9b1,M.wood)
    for(let f of [-1,1]){
      b.cub(stool,.228*f,y+1.05,0,.038,.386,.356,0xcdc3a1,M.wood)
      b.cub(stool,0,y+1.139,f*.118,.422,.053,.052,0xd0c3a1,M.wood)
    }
  }
  site.block(...desk(),1.387,.601,desk.a,'prop',y+1.251)
  site.block(...board(),1.735,.551,board.a,'prop',y+1.947)
  site.block(...q(-11.551,.294),.498,.411,q.a,'prop',y+1.00)
}
function condenser(b,g){
  const c=0xd0cabe
  b.cub(g,0,.658,0,.857,1.241,.398,c,M.metal)
  for(let s of [-1,1]){
    b.cub(g,s*.328,.038,0,.092,.076,.451,0x655f56,M.metal)
    b.cub(g,s*.424,.693,0,.021,1.122,.309,0xb8b3a9,M.perforated)
  }
  for(let j=0;j<2;j++){
    const t=.351+j*.603
    b.cub(g,-.121,t,.206,.547,.551,.041,0xa5a09a,M.metal)
    b.face(g,-.121,t,.229,.512,.512,0x88837a,M.fan)
    b.face(g,-.121,t,.231,.492,.491,0xb6b2a8,M.perforated)
  }
  b.face(g,.279,1.132,.204,.219,.056,0x5d6785)
  b.face(g,.249,.127,.204,.153,.071,0xbb8170)
  b.rod([.359,.109,-.101],[.504,.123,-.169],.032,0xd8d4c9,6)
}

export function cases(ctx,q,y){
  const {b,site}=ctx
  const cabinet=q.sub(-3.476,.227)
  for(let j=0;j<8;j++){
    const p=cabinet.sub(j*1.036,0)
    b.cub(p,0,y+1.048,0,1.022,2.084,.418,0xe2e1d3,M.metal)
    for(let s of [-1,1]){
      b.face(p,s*.241,y+1.137,.215,.412,1.689,(j+s)%2?0x3b4343:0x72827e,M.studyGlass)
      b.cub(p,s*.079,y+.994,.246,.021,.223,.066,alloy,M.metal)
      for(let k=0;k<4;k++){
        b.cub(p,s*.243,y+.633+k*.351,.227,.428,.027,.036,0x919b8a,M.metal)
        if((k+j+(s+1))%4)continue
        b.near(32,()=>{
          b.cub(p,s*.21,y+.711+k*.351,.219,.22,.122,.014,0x8a9585,M.canvas)
          b.face(p,s*.21,y+.712+k*.351,.228,.117,.048,0xc2beae,M.panel)
        })
      }
    }
    if(j===1||j===7){
      b.cub(p,.101,y+2.177,.014,.586,.171,.307,0x454644,M.canvas)
      for(const x of [-.059,.247])b.cub(p,x,y+2.269,.088,.051,.021,.187,0x323334,M.canvas)
    }
  }
  site.block(...cabinet(3.626,.01),8.288,.475,q.a,'prop',y+2.11)
  // A recessed fire cabinet separates the glass-fronted storage from
  // two tall indoor AC units, then two lower condenser housings.
  fireCase(ctx,q.sub(-4.464,0),y)
  for(let j=0;j<2;j++){
    const towerAt=q.sub(-5.269-j*.552,.246)
    place(ctx,'school:floor-ac'+j,towerAt,y,(b,g)=>tower(b,g,j),52)
    site.block(...towerAt(),.524,.473,towerAt.a,'prop',y+1.882)
    const ac=q.sub(-6.915-j*1.441,.264)
    place(ctx,'school:condenser',ac,y,condenser,53,1,1,1,false)
    site.block(...ac(),.909,.489,ac.a,'prop',y+1.324)
  }
  for(const [i,x] of [-6.866,-8.263,-12.847,-14.794,-16.493,-18.618].entries())
    poster(b,q.sub(x,0),y,i)
  blueDoor(ctx,q.sub(-9.885,0),y,true,'',true)
  easel(ctx,q,y)
}
