import {M} from './mesh.js'
import {place} from './details.js'
import {rng} from './math.js'

const snow=0xe4e6e3,paint=0xc9d0ce,base=0x596269,blue=0x305d92,ink=0x293448
function storage(b,g){
  const tint=[0x355884,0x24578c,0x2866a4,0x3674b2,0x3377b1,0x5182b7]
  const numbers=b.atlas.draw('track:locker-ids',80,132,(c,w,h)=>{
    c.fillStyle='#303b4a';c.fillRect(0,0,w,h);c.fillStyle='#eeece0'
    c.font='700 13px Arial';c.textAlign='center'
    for(let i=0;i<24;i++)c.fillText(('0'+(i+1)).slice(-2),i%4*20+10,22*Math.floor(i/4)+16)
  })
  const tag=i=>{
    const [l,v,r,,,,,t]=numbers
    const a=l+(r-l)*(i%4)/4,d=a+(r-l)/4,z=t-(t-v)*Math.floor(i/4)/6
    return [a,z-(t-v)/6,d,z-(t-v)/6,d,z,a,z]
  }
  const rules=b.atlas.draw('track:storage-info',86,416,c=>{
    c.fillStyle='#2f679c';c.fillRect(0,0,86,416)
    c.strokeStyle='#b9def3';c.lineWidth=2;c.strokeRect(4,4,78,408)
    c.textAlign='center';c.fillStyle='#f1f1ef';c.font='bold 14px Microsoft YaHei'
    c.fillText('存包须知',43,31);c.font='11px Microsoft YaHei';c.fillText('使用说明',43,50)
    for(let j=0;j<5;j++)for(let k=0;k<7;k++)c.fillRect(11,72+j*64+k*7,64-(j+k)%3*6,2.4)
  })
  b.box(0,1.009,0,1.964,2.018,.637,paint,0,M.panel)
  b.box(0,.072,0,1.927,.14,.65,base,0,M.metal)
  for(let i=0;i<4;i++){
    const x=[-.771,-.209,.206,.767][i]
    for(let j=0;j<6;j++){
      const y=1.834-j*.31
      b.box(x,y,.317,.401,.306,.04,base,0,M.metal)
      b.box(x,y,.343,.391,.293,.024,tint[j],0,M.panel)
      b.face(g,x+(i%2?-.157:.157),y+.118,.36,.061,.042,0xffffff,M.sign,1,1,tag(i*6+j))
    }
  }
  for(const x of [-.489,.487])b.box(x,1.06,.332,.147,1.891,.045,paint,0,M.metal)
  b.face(g,.487,1.543,.358,.143,.799,snow,M.sign,1,1,rules)
  b.box(-.489,1.474,.367,.121,.172,.027,ink,0,M.metal)
  b.box(-.489,1.506,.383,.108,.06,.008,0x3fa8ca,0,M.light)
  for(let j=-1;j<=1;j++)for(let k=0;k<3;k++)b.box(-.489+j*.034,1.451-k*.026,.383,.023,.017,.009,snow)
  b.box(-.489,1.239,.365,.047,.047,.013,0xaa302e,0,M.paint)
  for(let j=0;j<4;j++)b.box(-.489,1.098-j*.017,.358,.088,.008,.01,base)
  b.box(-.771,1.423,.363,.271,.116,.024,ink,0,M.metal)
  b.box(-.771,1.421,.38,.19,.025,.01,base)
}

function cabinet(b,g){
  b.box(0,1.03,-.174,.703,2.06,.44,snow,0,M.panel)
  b.box(0,.176,0,.703,.267,.806,snow,0,M.panel)
  b.box(0,1.988,0,.703,.168,.807,snow,0,M.panel)
  b.box(0,1.103,.053,.612,1.568,.031,base,0,M.metal)
  for(let s of [-1,1]){
    b.box(.326*s,1.107,.192,.052,1.636,.421,paint,0,M.metal)
    b.box(.329*s,1.107,.409,.039,1.638,.024,snow,0,M.panel)
    b.box(.297*s,1.107,.369,.011,1.509,.024,0xc7f4ff,0,M.light)
    for(let t of [-1,1])b.box(.255*s,.059,.27*t,.086,.113,.084,base)
    b.box(.159*s,1.105,-.402,.294,1.917,.012,0xcdd1ce,0,M.panel)
  }
  for(let i=0;i<7;i++){
    const y=.322+i*.261
    b.box(0,y,.244,.613,.018,.312,paint,0,M.metal)
    b.box(0,y,.395,.601,.028,.012,i%3?paint:blue,0,M.panel)
    for(let k=-2;k<=2;k++)b.box(k*.115,y,.402,.078,.014,.008,snow)
  }
  b.box(-.25,1.102,.437,.121,.512,.057,blue,0,M.panel)
  b.box(-.25,1.296,.472,.1,.089,.017,0xa8d6ed,0,M.light)
  b.box(-.25,1.199,.475,.047,.04,.019,ink,0,M.metal)
  b.box(-.25,.961,.472,.083,.106,.014,snow)
  for(let k=0;k<6;k++)b.box(-.249,1.112-k*.013,.47,.071,.005,.017,paint)
  b.box(-.25,1.019,.491,.058,.018,.053,base)
  for(let k=0;k<10;k++)for(let s of [-1,1])b.box(s*.239,.092+k*.017,.408,.131,.006,.012,base)
  b.box(0,.176,.409,.302,.138,.02,blue,0,M.panel)
  b.box(0,.188,.424,.25,.014,.009,paint)
}

function drinks(b,g){
  const random=rng(27416)
  const colors=[0xa8cacc,0x577b3e,0xb56122,0xdedcbd,0x452c24,0x1d5139,0x7fba82]
  const bands=[0x4d91d3,0xc5ca96,0xfab443,0xf0967d,0xc43731,0x299567,0xf6f2ea]
  for(let row=0;row<6;row++)for(let i=0;i<6;i++){
    const index=(Math.floor(i/2)+row*2+4)%7
    if(random()<.052)continue
    const y=.334+.261*row,x=(i-2.5)*.093,h=random(.155,.218),z=.27+random(-.036,.022)
    const r=random(.032,.043),glass=colors[index]
    b.post(x,z,y,y+h*.726,r,glass,8,r,M.panel)
    b.post(x,z,y+h*.726,y+h*.926,r,glass,8,r*.464,M.panel)
    b.post(x,z,y+h*.918,y+h,r*.52,bands[index],8,r*.52,M.paint)
    b.post(x,z,y+.046,y+h*.612,r+.001,bands[index],8,r+.001,M.panel)
    b.cub(g,x,y+.077,z+r,.032,.024,.004,0xebe5d3,M.panel)
  }
}

export function trackRefreshments(ctx,g,y){
  const {site,b,clear}=ctx
  const locker=g.sub(-1.159,0)
  place(ctx,'track:storage',locker,y,storage,109)
  site.block(...locker(),1.964,.752,locker.a,'prop',y+2.036)
  const top=b.atlas.draw('track:cofco',462,51,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#68b7dc');sky.addColorStop(1,'#f6f6e7')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    c.textAlign='center';c.fillStyle='#25466b';c.font='bold 31px Microsoft YaHei'
    c.fillText('中粮良品荟',w*.5,34)
  })
  for(let i=0;i<3;i++){
    const t=g.sub(.326+i*.716,0)
    place(ctx,'track:cooler',t,y,cabinet,93)
    place(ctx,'track:bottles',t,y,drinks,31,1,1,1,false)
    clear.face(t,0,y+1.104,.424,.607,1.572,0x95ced9,M.clear)
    site.block(...t(),.711,.883,t.a,'prop',y+2.085)
  }
  b.face(g,1.042,y+1.986,.415,2.133,.167,snow,M.litSign,1,1,top)
  site.southCourtWalk.refreshments=g
}
