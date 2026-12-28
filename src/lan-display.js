// Details measured from the sequence of window bays in the southbound
// night walk. All displays stay in the depth of the exterior shop shells.
import {M} from './mesh.js'
import {shopLight} from './arcade-light.js'
import {porchY} from './meilan.js'
import {landing,whiteTile} from './route-facade.js'
import {lit} from './shop-graphics.js'

const blue=0x274078,iron=0x22282f,pewter=0x899194
const brassy=0xb59467,pale=0xe5e5df

// Opaque die-cut letters on clear glass, with the pale outline on
// each character visible from the oblique angle along the colonnade.
function vinyl(b,g,u,z,text,red=false){
  const ink=red?'#b82d31':'#253476'
  const uv=b.atlas.draw('vinyl:'+text,62,60*text.length,(p,w,h)=>{
    p.lineWidth=5;p.lineJoin='round';p.fillStyle=ink;p.strokeStyle='#fffef5'
    p.textAlign='center';p.textBaseline='middle';p.font='bold 49px Microsoft YaHei'
    for(let i=0;i<text.length;i++){
      const y=31+60*i
      p.strokeText(text[i],31,y)
      p.fillText(text[i],31,y)
    }
  })
  b.face(g,u,1.661,z,red?.511:.4,2.146,0xffffff,M.litSign,1,1,uv)
}

export function optician(ctx,g){
  const {b,site}=ctx
  for(const s of [-1,1]){
    vinyl(b,g,s*1.469,.163,'丹阳眼镜',true)
    for(const y of [1.322,2.241])b.cub(g,s*.143,y,.196,.057,.042,.166,iron,M.metal)
    b.cub(g,s*.143,1.78,.273,.049,.972,.053,iron,M.metal)
    // The first pane has an eye test chart, the last a dispensing notice.
    const f=g.sub(4.397*s,.092)
    b.cub(f,0,1.863,0,.68,1.193,.041,0xfdf7ea,M.panel)
    b.cub(f,0,2.364,.023,.658,.151,.014,0xdcc150,M.paint)
    b.label(f,0,2.367,.033,.564,.108,s<0?'视力检查':'验光配镜',0x654229,{size:18})
    for(let i=0;i<6;i++){
      const l=.128-.014*i,num=Math.min(6,Math.floor(.512/l))
      for(let j=0;j<num;j++){
        const h=2.158-i*.139,x=(j-(num-1)*.5)*.564/num
        if(s<0){
          const d=j%2?1:-1
          b.face(f,x-.33*d*l,h,.026,.14*l,l,iron,M.paint)
          for(let k=-1;k<=1;k++)b.face(f,x,h+.424*k*l,.027,.761*l,.143*l,iron,M.paint)
        }else b.face(f,x,h,.026,l*.805,.016,i%2?pewter:0xb66241,M.paint)
      }
    }
  }
  shopLight(site,g.sub(-1.85,.907),6.49,2.913,3.712,[.377,.308,.213],.12)
}

// Cream paper over a green advertising board next to the little
// grey-blue glazed counter. Draw the artwork once in the sign atlas.
function windowAd(b,g){
  const uv=b.atlas.draw('lan:e-bike',237,152,(p,w,h)=>{
    p.fillStyle='#f3eed7';p.fillRect(0,0,w,h)
    p.fillStyle='#427563';p.fillRect(0,0,w,48)
    p.font='bold 19px Microsoft YaHei';p.fillStyle='white'
    p.fillText('文明骑行',17,33);p.fillText('有序停放',136,33)
    p.fillStyle='#547f66';p.fillRect(7,133,223,9)
    for(const [x,c] of [[21,'#529670'],[96,'#b5835e'],[174,'#449096']]){
      for(const i of [0,1]){
        p.fillStyle='#344541';p.beginPath();p.arc(x+i*39,110,10,0,Math.PI*2);p.fill()
        p.fillStyle='#efe4ce';p.beginPath();p.arc(x+i*39,110,6,0,Math.PI*2);p.fill()
      }
      p.strokeStyle=c;p.lineJoin='round';p.lineWidth=6
      p.beginPath();p.moveTo(x,98);p.lineTo(x+12,90);p.lineTo(x+18,105)
      p.lineTo(x+32,105);p.lineTo(x+39,79);p.lineTo(x+30,75);p.stroke()
      p.fillStyle='#454842';p.fillRect(x-2,83,21,6)
      p.fillStyle=c;p.fillRect(x-5,91,20,11)
    }
  })
  b.cub(g,0,1.783,0,1.604,1.275,.11,iron,M.metal)
  b.face(g,0,1.811,.059,1.539,1.147,0xffffff,M.sign,1,1,uv)
  for(const s of [-1,1])b.cub(g,0,1.8+.624*s,.079,1.694,.06,.161,pewter,M.metal)
}

export function serviceCounter(ctx,g){
  const {b,site}=ctx
  windowAd(b,g.sub(-1.772,.21))
  b.cub(g,.792,.751,-.64,3.189,.737,1.029,whiteTile,M.mosaic)
  b.cub(g,.792,1.139,-.611,3.311,.073,1.089,0x9aaabd,M.granite)
  for(const u of [-.734,.378,1.474,2.52])b.cub(g,u,1.735,.076,.062,2.761,.056,0x688299,M.metal)
  for(const y of [1.114,1.692,2.783])b.cub(g,.878,y,.1,3.356,.071,.063,0x6a8396,M.metal)
  for(let k=0;k<4;k++){
    const u=-.388+k*.817
    b.cub(g,u,1.349,-.421,.437,.354,.304,k%2?0xeff0ec:0xb19163,M.canvas)
    b.face(g,u-.051,1.363,-.267,.238,.116,whiteTile,M.panel)
    b.cub(g,u,3.15,-1.049,.682,.046,.116,0xf8f7e9,M.lightBox)
  }
  const wall=g.sub(.629,-1.265)
  b.cub(wall,0,1.974,0,3.687,1.936,.071,0xfffced,M.panel)
  b.label(wall,0,2.542,.038,2.318,.319,'校园寄递服务',0x396489,{size:34,space:.236})
  for(const i of [-1,0,1]){
    b.label(wall,.914*i,2.011,.039,.789,.184,['寄件','查询','取件'][i+1],0x687f9e,{size:23})
    for(let j=0;j<3;j++)b.face(wall,i*.914,1.768-.087*j,.039,j===2?.449:.714,.018,0xa5aaa6,M.paint)
  }
  const f=g.sub(3.12,.781)
  b.cub(f,0,2.407,0,.64,4.167,1.362,0xe1dbc8,M.panel)
  site.block(...f(),.64,1.362,f.a,'column',4.562)
  for(let i=-4;i<=4;i++)b.cub(f,i*.065,2.407,.707,.034,3.938,.087,0xc6a279,M.wood)
  for(let y of [.41,4.351])b.cub(f,0,y,.053,.676,.147,1.437,0x494949,M.metal)
  shopLight(site,g.sub(1.279,1.564),5.719,3.86,4.55,[.688,.695,.649],.279)
  shopLight(site,g.sub(4.926,1.573),2.692,2.417,3.631,[.492,.454,.397])
}

// The three freestanding signs are beyond the sliding doors when
// viewed from the north, between the two cylindrical cladding panels.
function mobileArtwork(b,g,i){
  const uv=b.atlas.draw('mobile:floor'+i,124,179,(p,w,h)=>{
    const rect=(ink,x,y,w,h)=>{p.fillStyle=ink;p.fillRect(x,y,w,h)}
    const text=(ink,font,t,x,y)=>{
      p.fillStyle=ink;p.font='bold '+font+'px Microsoft YaHei';p.fillText(t,x,y)
    }
    const navy='#164481',pine='#345438',milk='#fffef5'
    rect('#e8e6d9',0,0,w,h)
    const columns=(x,y,n,l,colour)=>{
      for(let j=0;j<n;j++)rect(colour,x,y+j*5,j===n-1?l*.684:l,1)
    }
    if(i===1){
      for(let j=0;j<4;j++){
        const x=2+61*(j%2),y=2+88*(j>>1)
        const fg=j===1||j===2?milk:navy
        rect(fg===navy?milk:navy,x,y,59,86)
        text(fg,10,['中国移动','校园服务','业务办理','使用须知'][j],x+8,y+14)
        columns(x+6,y+22,j===0?6:12,46,fg)
        if(!j)for(let k=0;k<4;k++)rect(k%2?navy:'#bf434c',x+6+k*12,y+65,9,9)
      }
      return
    }
    const ramp=p.createLinearGradient(0,0,w,h)
    ramp.addColorStop(0,i?'#fef6a3':'#b2d58e');ramp.addColorStop(1,'#fbfff5')
    rect(ramp,0,0,w,h)
    for(let k=0;k<6;k++){
      p.fillStyle=k%2?'#2e8150':'#7faa3f'
      p.beginPath();p.ellipse(k*23,8+2*(k%2),14,5,(k%2?1:-1)*.44,0,Math.PI*2);p.fill()
    }
    text(pine,17,i?'校园宽带':'畅享校园',22,41)
    if(!i){
      text('#448242',24,'5G',15,78)
      rect(pine,69,52,31,45);rect(milk,71,55,27,36)
      rect('#78b26e',75,61,20,16)
      text(pine,12,'服务指南',11,118)
      columns(11,126,9,101,pine)
    }else{
      for(let j=0;j<2;j++){
        const y=52+j*61
        rect(milk,5,y,114,57);rect(pine,9,y+5,31,12)
        text(milk,9,j?'办理':'咨询',15,y+15)
        columns(11,y+26,5,95,navy)
      }
    }
  })
  b.face(g,0,1.502,.063,.704,1.023,0xffffff,M.sign,1,1,uv)
  for(let s of [-1,1]){
    b.cub(g,s*.137,.684,0,.025,.646,.025,0x5b5143,M.metal)
    b.cub(g,s*.362,1.502,.016,.018,1.069,.082,pewter,M.metal)
    b.cub(g,0,1.502+s*.524,.016,.722,.021,.082,pewter,M.metal)
  }
  b.cub(g,0,1.503,.016,.723,1.047,.081,0x9a967d,M.panel)
  b.cub(g,0,.443,0,.636,.053,.379,brassy,M.metal)
}

export function mobileHall(ctx,g){
  const {b,site}=ctx
  // The dark riser is continuous under the three boards. A small
  // bevel connects the paired doors with the public arcade.
  b.cub(g,0,.364,.607,10.503,.098,.863,0xc5c4bd,M.granite)
  b.cub(g,0,.368,1.032,10.524,.098,.035,0x343439,M.granite)
  site.platform(...g(0,.607),10.524,.889,g.a,.413)
  landing(ctx,g.sub(0,1.281),1.985,.481,porchY+.009,.417,0x898686)
  for(let i=0;i<3;i++){
    const q=g.sub(1.382+i*.839,.607,-.068+i*.034)
    mobileArtwork(b,q,i)
    site.block(...q(),.745,.397,q.a,'prop',2.059)
  }
  for(const j of [-1,1]){
    const x=3.153*j
    b.cub(g,x,2.979,.104,3.67,.052,.115,iron,M.metal)
    for(let i of [-1,1]){
      const p=g(x+.798*i,-.484)
      b.post(...p,3.238,3.28,.425,0xf6f5e8,22,.438,M.lightBox)
      b.post(...p,3.235,3.244,.361,0xe2dfd2,22,.36,M.panel)
    }
  }
  shopLight(site,g.sub(.51,.907),7.276,2.618,3.031,[.244,.164,.092],.069)
}

// Tilt the near leaf outward from the jamb. Keep both the vinyl name
// and its reversed side attached to the glass as the player passes.
export function retailDoor(ctx,f,market){
  const {b,clear,site}=ctx,caption=market?'校之友超市':'校之友水果'
  const hinge=f.sub(-.876,.122,market?-.466:-.55),g=hinge.sub(.423,0)
  clear.face(g,0,1.587,0,.844,2.246,0x97aabd,M.arcadePane)
  for(const s of [-1,1]){
    b.cub(g,.419*s,1.596,0,.042,2.287,.066,market?pewter:blue,M.metal)
    b.cub(g,0,1.601+1.112*s,0,.814,.059,.074,pewter,M.metal)
    b.cub(g,.306,1.516,.103*s,.037,.742,.036,iron,M.metal)
    for(let y of [1.178,1.858])b.cub(g,.306,y,.063*s,.033,.034,.094,pewter,M.metal)
    b.cub(g,.018,1.444,.022*s,.766,.108,.011,blue,M.paint)
    const side=s>0?g:g.sub(0,0,Math.PI)
    vinyl(b,side,-.109*s,.034,caption)
    b.label(side,.147*s,1.437,.036,.333,.075,'欢迎光临',whiteTile,{size:16})
    b.cub(g,-.421,1.561+s*.834,0,.064,.189,.094,iron,M.metal)
  }
  site.block(...g(),.874,.091,g.a,'prop',2.746)
  vinyl(b,f,1.222,.164,caption)
  // Ridge of the silver threshold and the grey wedge outside it.
  b.cub(f,0,.414,.344,1.916,.014,.156,pewter,M.metal)
  landing(ctx,f.sub(0,.584),1.401,.337,porchY+.008,.418,0x93908b)
  const mat=f.sub(0,-.354)
  b.cub(mat,0,.427,0,1.804,.018,.712,0xb33124,M.canvas)
  for(let j=-3;j<=3;j++)b.cub(mat,.235*j,.438,0,.016,.006,.579,0x8a271f,M.canvas)
  b.cub(f,0,3.134,.371,2.183,.058,.748,pale,M.soffit)
  for(const s of [-1,1])b.cub(f,s*.982,3.092,.378,.048,.073,.757,pewter,M.metal)
}

export function backDoors(ctx,lane){
  const {b,site}=ctx
  const f=lane.g.sub(81.251,1.33)
  b.cub(f,0,1.861,0,3.564,2.836,.172,pewter,M.panel)
  for(const s of [-1,1]){
    b.cub(f,.878*s,1.792,.097,1.742,2.702,.073,0xdadbd6,M.panel)
    b.cub(f,.875*s,3.091,.139,1.732,.059,.017,0xf6f5f2,M.metal)
    b.cub(f,1.743*s,1.817,.144,.027,2.619,.033,0xb6b6af,M.metal)
    for(const y of [.596,1.684,2.895])b.cub(f,1.728*s,y,.172,.054,.179,.037,pewter,M.metal)
    b.cub(f,.13*s,1.39,.152,.119,.163,.049,brassy,M.metal)
  }
  b.cub(f,0,1.395,.191,.378,.044,.052,0xc1a77d,M.metal)
  for(const s of [-1,1])b.cub(f,.048*s,1.369,.216,.014,.093,.027,pewter,M.metal)
  b.cub(f,0,1.316,.217,.122,.072,.053,0xb89449,M.metal)
  b.face(f,0,1.321,.246,.014,.025,iron,M.paint)
  b.face(f,-1.137,2.743,.139,.683,.244,0xf5f4f0,M.panel)
  b.label(f,-1.137,2.743,.142,.584,.166,'请勿停放',0xa53424,{size:19})
  b.cub(f,0,.391,.033,3.57,.117,.248,pewter,M.granite)
  site.block(...f(),3.572,.317,f.a,'wall',3.282)

  // Blue lower panels on the three refrigerated doors. The bottle
  // silhouettes, rims and condensation sit in front of the dark glazing.
  const panel=lane.g.sub(84.325,1.325)
  b.cub(panel,0,1.818,0,2.592,2.759,.224,0x243a63,M.metal)
  for(let i=-1;i<=1;i++){
    const q=panel.sub(i*.845,.122)
    b.face(q,0,2.083,0,.788,1.906,0x506575,M.pane)
    b.cub(q,0,.942,.009,.797,.957,.027,0x2454a0,M.paint)
    for(let y of [1.413,2.983])b.cub(q,0,y,.013,.792,.03,.049,0x6382ae,M.metal)
    for(const j of [-1,1]){
      const x=j*.404
      b.cub(q,x,1.807,.019,.036,2.622,.041,0x182f55,M.metal)
      b.cub(q,x,1.693,.072,.051,.357,.096,0x34455d,M.metal)
    }
    const uv=b.atlas.draw('lan:chilled',96,118,(p,w,h)=>{
      p.fillStyle='#1a478f';p.fillRect(0,0,w,h)
      for(let k=0;k<58;k++){
        p.fillStyle=k%3?'#2d69c1':'#6b93ca';p.fillRect((31*k)%96,(15*k+8)%h,1.4,1.4)
      }
      p.fillStyle='#deeaff';p.fillRect(39,10,18,7)
      p.fillStyle='#262338'
      p.beginPath();p.moveTo(41,17);p.bezierCurveTo(41,37,31,29,31,49)
      p.lineTo(34,102);p.lineTo(62,102);p.lineTo(65,49);p.bezierCurveTo(65,29,55,37,55,17);p.fill()
      p.fillStyle='#4382cb';p.fillRect(31,49,34,29)
      p.fillStyle='#fff';p.textAlign='center';p.font='bold 13px Microsoft YaHei';p.fillText('冰饮',48,68)
      p.fillStyle='#e9af66';p.fillRect(36,96,24,3)
      p.fillStyle='#bedef4';p.fillRect(36,43,2,45)
    })
    b.face(q,0,.945,.028,.759,.89,0xffffff,M.sign,1,1,uv)
  }
  b.cub(panel,0,.384,.032,2.614,.115,.267,0xd7d7d3,M.granite)
  site.block(...panel(),2.608,.348,panel.a,'prop',3.207)
  shopLight(site,panel.sub(-2.434,.289),5.545,1.963,4.292,[.216,.137,.108])
}
