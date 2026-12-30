import {rng,TAU} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {sweep} from './spline.js'
import {wallClock} from './indoor-fittings.js'

const trim=0xe7e5db,iron=0x485258,brass=0xd2aa66,navy=0x174164
const paper='#f3f6e8',yellow='#ffe3a2',mint='#b4f4ed'
function drawBoard(c,side){
  const grad=c.createLinearGradient(0,0,0,432),r=rng(side===1?452:785)
  grad.addColorStop(0,'#214645')
  grad.addColorStop(.296,'#38615a')
  grad.addColorStop(.86,'#274c49')
  grad.addColorStop(1,'#193637')
  c.fillStyle=grad;c.fillRect(0,0,768,432)
  // Overlapping strokes from an eraser at a slightly different angle each time.
  for(let i=0;i<75;i++){
    c.save()
    c.translate(r(-40,768),r(1,432));c.rotate(r(-.53,.4))
    c.fillStyle=i%2?'#d5ebe808':'#0d343808'
    c.fillRect(0,0,r(75,276),r(3,46));c.restore()
  }
  const text=(label,x,y,font,col=paper)=>{
    c.font=font;c.fillStyle=col;c.fillText(label,x,y)
  }
  const line=(path,col=paper,w=3)=>{
    c.strokeStyle=col;c.lineWidth=w;c.lineJoin=c.lineCap='round';c.beginPath()
    for(const [x,y] of path)c.lineTo(x+r(-.6,.6),y+r(-.6,.6))
    c.stroke()
  }
  const kai='bold 39px STKaiti, KaiTi, serif',sub='32px STKaiti, KaiTi, serif'
  if(side<0){
    text('一、正弦载波',61,79,kai,yellow)
    line([[69,99],[218,96],[315,99]],yellow,2)
    text('s(t) = A cos (2π f t + φ)',96,194,'italic 61px Georgia, serif')
    text('A    振幅',87,289,sub,mint)
    text('f    频率',294,289,sub,mint)
    text('φ    初相位',478,289,sub,mint)
    text('角频率',85,374,sub)
    text('ω = 2π f',208,373,'italic 39px Georgia')
    text('周期',452,374,sub)
    text('T = 1 / f',543,374,'italic 39px Georgia')
  }else{
    text('二、时域波形',52,67,kai,yellow)
    text('φ = 0',558,69,'italic 38px Georgia, serif',mint)
    line([[62,233],[712,233]])
    line([[698,225],[712,233],[698,241]])
    line([[110,359],[110,96]])
    line([[101,112],[110,96],[119,112]])
    text('t',719,246,'italic 35px Georgia')
    text('A',66,151,'italic 32px Georgia')
    text('− A',30,336,'italic 32px Georgia')
    text('O',69,265,'italic 32px Georgia')
    for(let y of [141,325])for(let j=0;j<27;j++)line([[101+j*21,y],[111+j*21,y]],'#b8d5ce',1.43)
    line(Array.from({length:165},(_,j)=>[110+3.49*j,233-92*Math.cos(j*TAU/68)]),yellow,4.3)
    for(const x of [110,347.32]){
      for(let j=0;j<11;j++)line([[x,138+23*j],[x,149+23*j]],mint,1.6)
      const dx=x===110?14:-14
      line([[x+dx,369],[x,377],[x+dx,385]],mint,2.25)
    }
    line([[111,377],[199,377]],mint,2.1);line([[255,377],[346,377]],mint,2.1)
    text('T',215,388,'italic bold 32px Georgia',mint)
  }
  for(let i=0;i<16000;i++){
    c.fillStyle=i%2?'#1d40394b':'#e5efe313'
    c.fillRect(r(0,768),r(0,432),r(.5,1.9),r(.3,1.4))
  }
}
function lectureSlide(c,w,h){
  const ramp=c.createLinearGradient(0,33,w,h)
  ramp.addColorStop(0,'#f2f6f8');ramp.addColorStop(1,'#cfe2ec')
  c.fillStyle=ramp;c.fillRect(0,0,w,h)
  c.fillStyle='#174365';c.fillRect(0,0,w,56)
  c.fillStyle='#f0bb5c';c.fillRect(0,56,w,5)
  c.fillStyle='#fdfbf3';c.font='bold 22px Georgia,serif'
  c.fillText('NJUPT',32,36)
  c.font='20px Microsoft YaHei';c.fillText('南京邮电大学',136,35)
  c.textAlign='right';c.fillText('通信与信息工程学院',w-31,35)
  c.textAlign='center';c.fillStyle='#153e62'
  c.font='bold 87px Microsoft YaHei';c.fillText('通 信 原 理',w/2,215)
  c.fillStyle='#265372';c.font='bold 26px Georgia';c.fillText('PRINCIPLES OF COMMUNICATION',w/2,265)
  c.fillStyle='#4987a5';c.fillRect(298,296,204,3)
  c.font='bold 25px Microsoft YaHei';c.fillText('正弦信号的时域表示',w*.5,345)
  for(let i=0;i<21;i++){
    c.beginPath()
    c.strokeStyle=i%3?'#2f83a3b9':'#d5a953';c.lineWidth=1.83
    for(let x=0;x<=w;x+=3)c.lineTo(x,h-12-.93*i+39*Math.sin(x*.01006+.065*i+.39))
    c.stroke()
  }
}

// Five shallow terraces retain a flat landing at the door and a short
// accessible central ramp at the rear. Seat poses use the same level as the feet.
const pitch=1.17
export const tierZ=j=>-1.981+j*pitch
export function terraces(ctx,f,landing){
  const {b,site}=ctx
  const height=j=>.048+.092*j
  for(let j=0;j<5;j++){
    const z=tierZ(j),top=height(j)
    b.cub(f,0,top*.5,z,16.744,top,pitch,0xd5c4ac,M.wood)
    // The side trims also carry the two aisles beside the seats.
    site.platform(...f(0,z),17.351,pitch,f.a,top)
    b.cub(f,0,top-.011,z-pitch/2+.0215,16.748,.027,.043,0x867861,M.metal)
    for(let s of [-1,1]){
      b.cub(f,s*1.163,top+.003,z,.039,.006,pitch-.037,0xd1ad75,M.metal)
      b.cub(f,s*1.04,top-.043,z-pitch/2-.007,.121,.027,.021,0xffdc7b,M.light)
    }
  }
  const lo=landing,hi=height(4),start=tierZ(4.5),end=4.614
  b.cub(f,0,lo/2,end+.262,17.239,lo,.524,0xc4b099,M.wood)
  site.platform(...f(0,end+.262),17.239,.524,f.a,lo)
  const pp=(x,y,z)=>{const [u,v]=f(x,z);return [u,y,v]}
  const span=17.239,r=span/2
  b.quad(pp(-r,lo,end),pp(r,lo,end),pp(r,hi,start),pp(-r,hi,start),0xc4b099,M.wood,[0,0,span,0,span,end-start,0,end-start])
  site.platform(...f(0,(start+end)*.5),span,end-start,f.a,hi,lo)
  for(let s of [-1,1]){
    const x=r*s
    b.tri(pp(x,hi,start),pp(x,lo,end),pp(x,lo,start),0xb79973,M.wood)
    for(let j=0;j<5;j++)b.cub(f,s*8.523,height(j)*.5,tierZ(j),.305,height(j),pitch,0xa38567,M.wood)
  }
  return height
}
export function lectureWall(ctx,f){
  const {b}=ctx
  b.cub(f,0,1.94,-7.55,13.14,2.36,.14,iron,M.panel)
  b.cub(f,0,.763,-7.45,13.17,.069,.284,0xabb1b2,M.metal)
  b.cub(f,0,.798,-7.304,13.12,.035,.022,0xa1a8a7,M.metal)
  for(let s of [-1,1]){
    const uv=b.atlas.draw('chalk:'+s,768,432,c=>drawBoard(c,s))
    b.face(f,s*4.519,1.943,-7.465,3.948,2.241,0xffffff,M.sign,1,1,uv)
    for(let dx of [2.516,6.519])b.cub(f,s*dx,1.94,-7.442,.057,2.328,.078,0x9aabae,M.metal)
    for(let y of [.825,3.087])b.cub(f,s*4.521,y,-7.451,4.083,.026,.044,0x9cafb2,M.metal)
    const g=f.sub(s*6.049,-7.461)
    place(ctx,'lecture-speakers',g,3.735,b=>{
      b.box(0,0,0,.478,.61,.384,0x364148,0,M.panel)
      for(const [y,r] of [[-.074,.169],[.164,.065]]){
        b.rod([0,y,.188],[0,y,.22],r,0x1e2934,22,r*.92,M.metal)
        b.rod([0,y,.221],[0,y,.225],r*.843,0x2f3b43,22,r*.323,M.matte)
        b.ball(0,y,.227,.27*r,.27*r,.104*r,0x1e2a31,12,5,M.panel)
      }
      b.box(0,-.269,.215,.103,.021,.06,0xbca275,0,M.metal)
    },57)
    for(let j=0;j<8;j++)b.cub(f,s*(6.937+.162*j),2.351,-7.603,.11,3.836,.172,0xba8950,M.wood)
  }
  b.cub(f,0,2.12,-7.39,4.994,2.826,.1,0x393f42,M.panel)
  b.cub(f,0,2.12,-7.313,4.804,2.703,.076,0xf6f7f7,M.light)
  const uv=b.atlas.draw('communication',800,450,lectureSlide)
  b.face(f,0,2.12,-7.27,4.781,2.681,0xffffff,M.sign,1,1,uv)
  b.cub(f,0,.746,-7.277,5.018,.045,.071,iron,M.metal)
  for(let j=0;j<6;j++){
    const x=3.778+j*.126
    const [a,c]=f(x,-7.36),[q,d]=f(x+.091,-7.367+.016*Math.sin(j))
    b.rod([a,.81,c],[q,.81,d],.012,[0xf2dd7e,0xf0bfc2,0xcceaf3,trim][j%4],9,.012)
  }
  b.cub(f,-3.73,.83,-7.397,.291,.069,.14,0x5f706a,M.canvas)
  b.cub(f,-3.73,.887,-7.397,.297,.043,.146,0xc69d63,M.wood)
  wallClock(ctx,f.sub(4.681,-7.673),3.743)
  for(let s of [-1,1]){
    const g=f.sub(3.906*s,-6.484)
    b.cub(g,0,3.905,0,3.385,.094,.258,0x9caaa8,M.metal)
    b.cub(g,0,3.856,-.034,3.29,.038,.171,0xfff2cd,M.light)
    for(let dx of [-1.169,1.169])b.cub(g,dx,4.183,0,.018,.564,.021,iron)
  }
}

export function consoleDesk(ctx,f,y){
  place(ctx,'teaching-console',f,y,(b,q)=>{
    b.box(0,.338,0,1.968,.661,.856,0xdedbd1,0,M.panel)
    b.box(0,.068,0,2.023,.129,.92,0x404d54,0,M.metal)
    b.box(0,.537,.437,1.907,.429,.095,navy,0,M.panel)
    b.box(0,.298,.478,1.926,.042,.022,brass,0,M.metal)
    b.label(q,0,.536,.494,1.237,.231,'南京邮电大学',trim,{size:44,font:'STXingkai, KaiTi, serif'})
    for(let i=0;i<3;i++){
      b.box(-.324,.204+i*.192,-.442,1.16,.18,.032,0xcbc9c2)
      b.box(-.324,.249+i*.192,-.464,.244,.022,.046,iron,0,M.metal)
    }
    b.box(.614,.404,-.439,.611,.513,.045,0x707f85)
    for(let k=0;k<7;k++)b.box(.589,.261+.025*k,-.465,.474,.013,.032,0x243743)
    b.box(.62,.576,-.464,.41,.05,.02,0x303b46)
    b.box(.289,.82,.368,.776,.103,.139,0xbf8654,0,M.wood)
    b.box(-.774,.821,.368,.429,.102,.136,0xbf8654,0,M.wood)
    b.box(-.288,.82,.156,.289,.027,.203,0x5d656b,0,M.metal)
    b.box(-.288,.945,.127,.046,.248,.056,iron,0,M.metal)
    b.box(-.288,1.117,.133,.636,.389,.054,0x223443,0,M.panel)
    const monitor=q.sub(-.288,.102,Math.PI)
    b.face(monitor,0,1.12,.004,.597,.338,0xffffff,M.sign,1,1,b.atlas.draw('communication',800,450,lectureSlide))
    b.box(-.288,.831,-.213,.547,.018,.197,0x364048)
    for(let i=-6;i<=6;i++)for(let j=0;j<5;j++)
      b.box(-.288+i*.039,.846,-.147-j*.034,.034,.018,.028,0x6a767b)
    b.ball(.124,.853,-.202,.042,.038,.067,0x313e44,10,5)
    b.box(-.776,.835,.043,.221,.043,.284,iron,0,M.panel)
    b.box(-.776,.858,.046,.189,.008,.132,0x73b9bc,0,M.light)
    b.box(-.776,.866,-.028,.136,.011,.011,0x263b4a)
    b.post(.894,.351,.814,.853,.072,0x3e464a,12,.057,M.metal)
    sweep(b,[[.894,.853,.351],[.894,1.16,.351],[.889,1.206,.311],[.871,1.304,.128]],[.015,.012,.013,.011],iron,M.metal)
    b.rod([.871,1.304,.128],[.858,1.352,.036],.022,0x31353b,9,.026,M.matte)
    b.ball(.858,1.352,.032,.032,.033,.035,0x333638,9,5,M.canvas)
  },72)
}
