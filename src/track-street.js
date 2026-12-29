import {M} from './mesh.js'
import {rng,TAU} from './math.js'
import {E} from './east-plan.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {parkedCar} from './vehicles.js'
import {sharedCycle} from './shared-cycles.js'
import {speedPad,arrow,diamond,stripe,caution} from './road-marks.js'
import {topiary} from './topiary.js'
import {windblown} from './roadside.js'

const steel=0xb5b8ae,ink=0x393e43

// Printed insert in the backlit case at the foot of the stair. All text
// and illustrations are generated locally, including the small red bus.
function artwork(atlas){
  return atlas.draw('track:street-art',476,236,(c,w,h)=>{
    const gradient=c.createLinearGradient(0,0,0,h)
    gradient.addColorStop(0,'#252d71');gradient.addColorStop(1,'#508dc6')
    c.fillStyle=gradient;c.fillRect(0,0,w,h)
    const text=(s,x,y,size,col,limit)=>{
      c.fillStyle=col;c.font='900 '+size+'px Microsoft YaHei'
      c.fillText(s,x,y,limit)
    }
    const dot=(x,y,r,col)=>{
      c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
    }
    text('平安每一步',22,49,29,'#e8f5ff',196)
    text('青春万里路',65,90,29,'#e6efff',169)
    for(let i=0;i<4;i++)dot(13+i*8,104,8-i%2*4,'#e5edfa')
    for(let i=0;i<8;i++)dot(i*37,216,49+i%3*18,['#b7cfc6','#5e9fc4','#5ab1b0'][i%3])
    c.fillStyle='#e5ebf0';c.fillRect(242,38,223,189)
    c.fillStyle='#be3c57';c.fillRect(259,15,178,28)
    text('牢记“四知道”，平安伴我行',268,34,13,'#fff3ed',164)
    const list=[['交通安全','出行遵守交通规则，平安抵达。'],['财产安全','妥善保管个人物品，谨防电信诈骗。'],
      ['运动安全','运动前充分热身，量力而行。'],['消防安全','保持安全通道畅通，留意疏散标志。']]
    for(const [j,[title,line]] of list.entries()){
      const y=65+j*42
      c.fillStyle='#e4c978';c.fillRect(252,y-12,91,18)
      text('0'+(j+1)+'   '+title,259,y+2,11,'#354261',82)
      text(line,254,y+21,10,'#454d60',197)
    }
    c.fillStyle='#f0d9b4';c.beginPath();c.roundRect(78,162,160,63,13);c.fill()
    c.fillStyle='#bc3542';c.fillRect(78,197,160,26)
    for(let j=0;j<5;j++){
      c.fillStyle='#6388a6';c.fillRect(84+30*j,168,26,23)
      c.fillStyle='#93b6ce';c.fillRect(86+30*j,168,3,23)
    }
    for(let x of [108,206]){dot(x,222,12,'#252f43');dot(x,222,5.6,'#efeee5')}
    dot(88,208,5,'#f5e0b1')
    for(let i=0;i<2;i++){
      const x=34+38*i,y=157-i*19
      dot(x,y,14,'#393441');dot(x+2,y+3,10,'#edbf98')
      c.fillStyle=i?'#d84838':'#efbc55';c.fillRect(x-9,y+11,22,29)
      c.fillStyle='#213469';c.fillRect(x-5,y+40,7,24);c.fillRect(x+7,y+40,7,24)
    }
  })
}

function warningBoard(b,g){
  const uv=artwork(b.atlas),tube=0xb0b0ab
  for(let s of [-1,1]){
    const x=s*1.536
    b.cub(g,x,1.502,0,.121,3.056,.121,tube,M.metal)
    b.cub(g,x,.154,0,.191,.312,.197,ink,M.metal)
    b.cub(g,x,3.069,0,.146,.078,.141,steel,M.metal)
    b.rod([x,2.27,0],[x,2.651,.476],.028,steel,8)
    b.cub(g,x,2.657,.104,.08,.075,.972,tube,M.metal)
  }
  b.cub(g,0,1.589,0,2.958,1.676,.218,ink,M.metal)
  b.cub(g,0,2.909,.291,2.842,.461,.104,0x2f5690,M.panel)
  b.cub(g,0,2.593,.092,3.328,.041,1.025,0xc8cacc,M.metal)
  for(let u of [-1.02,0,1.02])b.cub(g,u,2.639,.144,.046,.054,.961,steel,M.metal)
  for(let s of [-1,1]){
    const a=g.sub(0,0,s<0?Math.PI:0)
    b.face(a,0,1.589,.115,2.746,1.414,0xfbfdfc,M.litSign,1,1,uv)
    for(let [i,text] of ['转账不急  多方核实','网贷不碰  理性消费'].entries()){
      b.label(a,0,3.01-i*.196,.064+s*.291,1.978,.178,text,0xf5f6ef,{size:25,space:.132})
    }
    for(let y of [.817,2.353])b.cub(a,0,y,.113,2.932,.043,.043,0x38393b,M.metal)
  }
}

function bins(b,g){
  b.cub(g,0,.561,0,1.279,1.095,.508,ink,M.metal)
  for(let i=0;i<3;i++){
    const x=(i-1)*.402
    b.cub(g,x,.479,.261,.384,.74,.043,[0x404b49,0x265673,0x87373a][i],M.paint)
    b.cub(g,x,.936,.274,.361,.157,.044,0x1a2326)
    b.cub(g,x,.699,.288,.153,.084,.013,steel)
  }
  b.cub(g,0,1.138,0,1.352,.069,.573,0x4f5152,M.metal)
}
function markings(ctx){
  const {b}=ctx
  stripe(b,E(-153.04,0),E(-80.087,0),.131,0xe9c45c)
  for(let x of [-18.66,-69.933])for(let i=0;i<20;i++){
    place(ctx,'traffic-cushion',E.sub(x,(i-9.5)*.526),0,speedPad,96,1,1,.526,false)
  }
  caution(b,E.sub(-66.168,2.742))
  caution(b,E.sub(-56.85,-2.633,Math.PI))
  arrow(b,E.sub(-74.433,2.683),4.244)
  arrow(b,E.sub(-43.51,-2.48,Math.PI),3.749)
  diamond(b,E.sub(-82.673,2.664))
  // A hooked right arrow ahead of the second speed table.
  stripe(b,E(-73.908,2.683),E(-72.705,3.927),.239)
  b.tri(point(E,-73.367,.019,4.062),point(E,-72.201,.019,4.111),point(E,-72.268,.019,3.112),0xf4efdd,M.stripe)
  stripe(b,E(-68.473,.019),E(-68.473,5.366),.279)
}
export function trackStreet(ctx){
  const {site}=ctx,r=rng(87102)
  markings(ctx)
  const board=E.sub(-83.134,8.009,Math.PI),h=site.floor(...board())
  place(ctx,'track:safety',board,h,warningBoard,122)
  site.block(...board(),3.177,.261,board.a,'prop',h+3.027)
  site.southCourtWalk.board=board
  for(let x of [-34.765,-78.092]){
    const g=E.sub(x,5.925,Math.PI),y=site.floor(...g())
    place(ctx,'track:refuse',g,y,bins,88)
    site.block(...g(),1.336,.569,g.a,'prop',y+1.183)
  }
  for(let x of [-39.04,-74.967,-94.459]){
    const g=E.sub(x,6.018,Math.PI*.528)
    sharedCycle(ctx,g,site.floor(...g()),.977,x<-80?3:1)
    site.block(...g(),.486,1.691,g.a,'prop',1.322)
  }
  const cars=[]
  for(const [i,k] of [0,5,0,2,6,1,2,0,5,0,3,6,1,0].entries()){
    const g=E.sub(-73.783-i*5.516,-4.344+r(-.067,.064),Math.PI/2+r(-.019,.026))
    cars.push(parkedCar(ctx,g,.006,k))
  }
  cars.push(parkedCar(ctx,E.sub(-100.826,4.314,-Math.PI/2+.038),.006,1))
  site.southCourtWalk.cars=cars
  for(let x of [-62.316,-68.717,-74.267,-80.678,-94.147,-96.47,-103.011,-112.532,-124.831,-132.541]){
    const p=E.sub(x,9.246),y=site.floor(...p())
    const w=r(1.677,2.283)
    topiary(ctx,p,y-.098,w,w*.921,r(1.18,1.598),'laurel',true)
    site.pole(...p(),w*.349,'hedge',y+1.36)
  }
  for(let i=0;i<113;i++){
    const g=E.sub(r(-104.3,-67.37),r(7.763,8.702),r(0,TAU))
    if(site.roadAt(...g(),.16,site.eastGate.main))continue
    windblown(ctx,g,site.floor(...g())+.009,i,r(.818,1.416))
  }
}
