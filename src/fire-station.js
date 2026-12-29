import {M} from './mesh.js'
import {decal} from './identity.js'
import {TAU} from './math.js'
import {side} from './architecture.js'
import {point,shades} from './route-facade.js'

const chalk=0xf2ecdc,red=0xb8213d,steel=0x8d9597,dark=0x333740,hi=0xf1e58a

// Equipment visible through the cabinet at the south field corner.
function equipment(b,f){
  b.cub(f,0,1.906,-.391,2.012,.047,.043,steel,M.metal)
  for(let s of [-1,1]){
    b.cub(f,s*.988,1.061,-.391,.039,1.768,.042,steel,M.metal)
    b.cub(f,0,.527,.278*s,1.964,.039,.039,steel,M.metal)
  }
  b.cub(f,0,.589,-.219,1.99,.062,.607,0x9c9d9a,M.metal)
  for(let j=0;j<3;j++){
    const g=f.sub(.786-j*.429,-.351,j*.137-.124)
    b.rod(point(g,0,1.9,0),point(g,0,1.689,0),.021,steel,6)
    b.cub(g,0,1.341,0,.341,.827,.209,dark,M.canvas)
    b.cub(g,0,1.757,0,.169,.099,.189,0x454655,M.canvas)
    b.cub(g,0,1.366,.112,.017,.799,.009,0x737983,M.metal)
    for(const s of [-1,1]){
      const at=t=>point(g,s*(.127+.109*t),1.693-.667*t,.037*t)
      b.rod(at(0),at(1),.081,dark,9,.063,M.canvas)
      b.rod(at(.23),at(.313),.084,hi,9,.083,M.canvas)
      b.rod(at(.8),at(.862),.079,hi,9,.078,M.canvas)
      b.cub(g,s*.087,.805,.049,.142,.432,.15,dark,M.canvas)
    }
    for(let y of [1.075,1.556])b.cub(g,0,y,0,.354,.047,.216,hi,M.canvas)
    for(let row=0;row<2;row++){
      const h=row?.645:.173,p=g.sub(0,.424)
      b.ball(p.x,h+.065,p.z,.152,.151,.169,row?0xecbd3c:0xe1dbc5,14,8,M.paint)
      b.post(...p(),h,h+.027,.183,hi,14,.164,M.paint)
      b.post(...p(),h-.013,h+.001,.178,dark,14)
    }
  }
  for(let j=0;j<2;j++){
    const t=f.sub(-.859+j*.268,-.071)
    b.post(...t(),.625,1.164,.111,0xc92b2d,14,.107,M.paint)
    b.post(...t(),1.16,1.221,.107,0xd12a30,14,.042,M.paint)
    b.post(...t(),1.212,1.269,.035,steel,9)
    b.cub(t,0,1.284,0,.174,.028,.039,0x373738,M.metal)
    b.cub(t,0,.967,.11,.121,.161,.014,chalk,M.panel)
  }
  b.rod(point(f,1.098,.097,.369),point(f,1.091,1.892,-.015),.023,0xb4a475,8)
  b.cub(f,.972,.158,.372,.318,.161,.049,red,M.panel)
}
function badge(b,g){
  // Crossed fire tools, dark shield and laurel sprays on the red case.
  const uv=b.atlas.draw('track:fire-badge',128,128,c=>{
    c.translate(64,64)
    c.beginPath();c.moveTo(0,-56)
    for(const [x,y] of [[34,-44],[39,-28],[33,15],[0,43],[-33,15],[-39,-28],[-34,-44]])c.lineTo(x,y)
    c.closePath();c.fillStyle='#27435b';c.fill()
    c.strokeStyle='#f9e3ba';c.lineWidth=4;c.stroke()
    c.fillStyle='#bd2330';c.beginPath();c.arc(0,-7,29,0,TAU);c.fill()
    c.fillStyle='#fff2d4'
    for(let s of [-1,1]){
      c.save();c.rotate(s*.79);c.fillRect(-2.6,-28,5.2,47)
      c.beginPath();c.moveTo(-10,-28);c.lineTo(11,-31);c.lineTo(12,-20);c.lineTo(-9,-24);c.fill()
      c.restore()
      for(let i=0;i<13;i++){
        const a=-.73+i*.176
        c.beginPath();c.ellipse(s*51*Math.cos(a),53*Math.sin(a),5,10,a*s+.41*s,0,TAU);c.fill()
      }
    }
    c.font='bold 12px Microsoft YaHei';c.textAlign='center';c.fillText('消防',0,-39)
    c.fillStyle='#f2deb8';c.fillRect(-17,41,34,9)
  })
  b.face(g,-.734,2.757,.159,.403,.406,0xffffff,M.sign,1,1,uv)
}

function fascia(b,g,k,w){
  const r=.398,c=w/2-.274,t=-.274
  const bands=[[2.459,2.505,chalk],[2.505,3.004,red],[3.004,3.046,chalk]]
  for(const [lo,hi,col] of bands){
    b.cub(g,0,(lo+hi)/2,-.072,c*2,hi-lo,.392,col,M.paint)
    for(let j=0;j<9;j++){
      const at=(i,y)=>point(g,c+r*Math.sin(i*Math.PI/18),y,t+r*Math.cos(i*Math.PI/18))
      b.quad(at(j,lo),at(j+1,lo),at(j+1,hi),at(j,hi),col,M.paint)
      if(hi>3.02){
        b.tri(point(g,c,3.046,t),at(j,3.046),at(j+1,3.046),chalk,M.metal)
        b.tri(point(g,c,2.459,t),at(j+1,2.459),at(j,2.459),chalk,M.soffit)
      }
    }
  }
  if(k%2){
    b.label(g,0,2.754,.132,.747,.321,'南 邮',chalk,{size:52,bold:700})
  }else{
    badge(b,g)
    b.label(g,.228,2.846,.156,1.416,.253,'微型消防站',0x712637,{size:44,bold:800})
    b.label(g,.214,2.859,.17,1.416,.253,'微型消防站',chalk,{size:44,bold:800})
    b.label(g,.208,2.641,.161,1.268,.147,'FIRE SERVICES',chalk,{size:24,bold:700})
  }
}
export function fireStation(ctx){
  const {site,b,clear}=ctx
  const f=site.southRide.east(718.223,11.429).sub(0,0,Math.PI),w=2.614,d=1.762
  site.southRide.fire=f
  site.block(...f(),w+.102,d+.122,f.a,'prop',3.053)
  const pad=site.plaza(...f(0,.532),w+.639,d+1.598,f.a,'gravel')
  pad.draw=b=>b.floor(pad.x,-.054,pad.z,pad.w*2,pad.d*2,0xb3a58f,pad.angle,M.gravel)
  b.cub(f,0,.019,0,w+.124,.199,d+.166,0xb2b09e,M.concrete)
  b.cub(f,0,2.441,0,w+.077,.133,d+.069,chalk,M.soffit)
  b.cub(f,0,2.804,0,w-.537,.483,d-.525,0xbabab6,M.metal)
  for(let k=0;k<4;k++){
    const g=side(f,w,d,k),span=k%2?d:w
    fascia(b,g,k,span)
    clear.face(g,0,1.237,0,span,2.323,0x709896,M.clear)
    const n=k%2?2:3
    for(let i=0;i<n;i++)b.cub(g,span*(i/n-.5),1.226,0,.078,2.365,.089,chalk,M.metal)
    for(let y of [.141,2.037,2.373])b.cub(g,0,y,0,span+.055,.078,.083,chalk,M.metal)
  }
  const p=f.sub(-.516,d/2)
  for(let side of [-1,1]){
    const s=f.sub(0,0,side<0?Math.PI:0).sub(-.516,d/2)
    b.cub(s,0,.556,.067,1.389,.832,.048,0x898779,M.panel)
    shades(b,s,0,.183,.102,1.357,12,.066,.081,chalk)
    for(let x of [-.679,0,.679])b.cub(s,x,1.593,.078,.056,1.234,.074,chalk,M.metal)
    for(let y of [.921,2.194])b.cub(s,0,y,.078,1.426,.076,.076,chalk,M.metal)
    b.cub(s,.691,.581,.107,.063,.77,.066,chalk,M.metal)
  }
  const door=f.sub(.716,d/2)
  b.cub(door,0,1.169,.079,.944,.104,.022,0x2388b3,M.paint)
  decal(b,door,-.366,1.169,.093,.095)
  b.label(door,.079,1.169,.096,.616,.077,'南京邮电大学',0xe6f2f5,{size:21,space:.267})
  for(let y of [.928,1.311])b.cub(door,-.375,y,.106,.038,.044,.178,steel,M.metal)
  b.cub(door,-.375,1.121,.186,.039,.414,.04,steel,M.metal)
  for(let x of [-.463,.466])b.cub(door,x,1.201,.053,.051,2.17,.062,chalk,M.metal)
  b.cub(p,.569,2.358,.242,2.438,.061,.624,0x93908b,M.metal)
  for(let x of [-.605,1.736])b.rod(point(p,x,2.246,.058),point(p,x,2.349,.53),.018,steel,6)
  b.cub(p,.556,2.314,.51,2.438,.103,.043,chalk,M.metal)
  b.near(63,()=>{
    equipment(b,f)
    for(let i=0;i<3;i++){
      const g=f.sub(-.896+i*.529,-.583,i*.081)
      b.cub(g,0,.414,0,.428,.452,.313,0xb6572f,M.canvas)
      b.cub(g,0,.596,0,.431,.054,.317,0x6e4235,M.canvas)
      for(let s of [-1,1])b.cub(g,.13*s,.42,-.163,.039,.442,.019,hi,M.canvas)
    }
  })
  for(let j=0;j<4;j++)b.cub(f,-.243,-.088,1.187+.509*j,1.46,.101,.483,0xbdbab0,M.granite)
}
