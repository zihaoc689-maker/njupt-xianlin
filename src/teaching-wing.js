import {M} from './mesh.js'
import {annex,annexWidth,annexDepth,halls,southRoom} from './teaching-plan.js'
import {solid} from './architecture.js'
import {acUnit,roofline} from './facade.js'
import {place} from './details.js'
import {curtain,alloy,point,whiteTile} from './route-facade.js'

const chalk=0xe6e6df,shadow=0x939799,silver=0xc4c9ce,glass=0x9eafbf
const windowSeal=0x414951,wall=M.smallTile
const pitch=4.126,height=21.09

function sill(b,f,x,y,v,w,col=whiteTile){
  b.cub(f,x,y-.079,v+.023,w+.172,.143,.329,col,wall)
  b.near(77,()=>b.cub(f,x,y-.096,v+.189,w+.172,.021,.018,shadow,M.metal))
}

export function rails(b,f,y,w,n){
  for(let j=0;j<=n;j++){
    const u=w*(j/n-.5)
    b.rod(point(f,u,y,0),point(f,u,y+1.069,0),.026,alloy,7,.026,M.metal)
    b.rod(point(f,u,y,0),point(f,u,y+.092,0),.059,silver,9,.044,M.metal)
  }
  for(let i=0;i<5;i++){
    const r=i<4?.017:.039,h=y+.198+i*.218
    b.rod(point(f,-w*.5,h,0),point(f,w*.5,h,0),r,silver,i<4?6:9,r,M.metal)
  }
}

function ribbon(b,f){
  // Narrow outward-opening transoms in the steel frames.
  b.face(f,0,1.294,0,3.523,2.551,windowSeal)
  curtain(b,f,0,.051,.026,3.465,2.458,4,[.476,1.83],glass,silver)
  for(let x of [-1.296,1.296]){
    b.cub(f,x,1.139,.119,.867,.046,.063,0x9aa6b2,M.metal)
    b.cub(f,x,.578,.141,.119,.037,.026,0x616870,M.metal)
  }
  sill(b,f,0,.031,0,3.483)
}

export function stairLights(b,g){
  for(let x of [-1,0,1])for(let y of [-1,0,1]){
    b.cub(g,x*.938,y*.811,0,.664,.684,.038,0xa2a3a2,M.concrete)
    b.face(g,x*.938,y*.811,.024,.612,.633,0x44494e)
    b.face(g,x*.938,y*.811,.025,.541,.579,0x686d6c,M.screen)
    b.cub(g,x*.938,y*.811-.332,.081,.69,.042,.152,0xe9e8df,M.concrete)
  }
}

function outerRooms(ctx,face,side,withAC,pass,study,stairGlass){
  const {b}=ctx
  // The first five bays project by half a metre, above a recessed arcade
  // of glazing. The return adjoining the stairwell has no rear windows.
  // The stair bay is at the west end of the two wings facing the
  // passage. Align the decorative windows with the opening in longWing.
  const end=pass?-side:side
  const f=face.sub(-end*2.868,0)
  b.cub(f,0,7.998,.309,47.47,7.834,.723,0xd4d4d0,wall)
  b.cub(f,0,11.916,.413,47.722,.149,.791,0x9ba0a5,M.metal)
  b.cub(f,0,4.114,.434,47.57,.24,.833,whiteTile,wall)
  const g=face.sub(end*23.865,.058)
  b.cub(g,0,pass?13.131:10.563,.076,5.519,pass?16.304:21.44,.293,chalk,wall)
  for(let j=0;j<4;j++){
    place(ctx,'teaching-nine',g.sub(0,.228),j*pitch+6.239,stairLights,263)
  }
  for(let s of [-1,1]){
    b.cub(g,s*2.724,10.374,.313,.269,21.003,.371,whiteTile,wall)
    b.cub(g,s*2.509,10.19,.225,.07,20.291,.113,0x999fa3,M.metal)
  }
  if(study){
    // Remove the solid sill and two blind bays behind the glazed screens
    // of the side lobby. The same cut is visible from the exterior.
    const u=f.local(-62.8,f.z)[0]
    for(const s of [-1,1]){
      const width=23.7-annexWidth/2-u*s
      b.cub(f,u+s*(annexWidth+width)/2,.411,.112,width,.927,.266,0x969796,M.granite)
    }
  }else b.cub(f,0,.411,.112,47.4,.927,.266,0x969796,M.granite)
  for(let i=0;i<10;i++){
    const x=(i-4.5)*4.704
    for(let j=0;j<5;j++){
      const v=j===1||j===2?.685:.041,y=j*pitch+1.083
      if(!j&&(study&&(i===4||i===5)||stairGlass&&i===0))continue
      place(ctx,'th-ribbon',f.sub(x,v),y,ribbon,261)
      if(j>2&&withAC&&j===4){
        place(ctx,'ac',f.sub(x-1.327,v+.282),y+.718,acUnit,124)
        place(ctx,'ac',f.sub(x-1.327,v+.282),y+1.402,acUnit,124)
        if(i%2===0){
          b.cub(f,x-1.328,y-.067,v+.26,1.322,.128,.719,0x9d9f98,M.panel)
          b.cub(f,x-1.328,y+.333,v+.384,1.071,.114,.248,0x777b75,M.metal)
        }
      }
    }
    if(i%2===0){
      const u=x-2.341
      b.cub(f,u,10.396,.161,.567,21.034,.512,whiteTile,wall)
      b.cub(f,u,2.162,.39,.553,4.319,.684,whiteTile,wall)
    }
  }
  b.cub(f,0,19.657,.211,47.744,.15,.702,0x999896,M.metal)
  b.cub(f,0,20.201,.168,47.447,.975,.421,whiteTile,wall)
  b.cub(f,0,20.793,.38,47.841,.113,1.334,shadow,M.metal)
  for(const j of [-1,1]){
    const u=22.252*j
    b.post(...f(u,.94),.455,20.768,.073,0x9d9c96,8,.073,M.metal)
    b.near(83,()=>{for(let k=0;k<11;k++)b.post(...f(u,.94),.425+k*1.91,.496+k*1.91,.104,0x6f7373,8,.099,M.metal)})
  }
}

function roof(ctx,f,w,d,h){
  const {b}=ctx
  b.cub(f,0,h+.044,0,w+2.817,.283,d+2.738,0xddddd7,M.concrete)
  b.cub(f,0,h+.208,0,w+2.87,.049,d+2.791,0x8e9193,M.metal)
  b.cub(f,0,h+.276,0,w-.122,.106,d-.111,0x969897,M.roof)
  roofline(ctx,f,w,d,h-.141,false,true,'teach')
}

function longWing(ctx,core,side,no){
  const withAC=no===3&&side<0,pass=no===3&&side>0||no===2&&side<0
  const study=side===(no===3?-1:1),stairGlass=no===4&&side>0
  const {b}=ctx
  const f=core.sub(0,side*20.18),h=height+(side<0?0:-.434)
  const cap=4.48
  // A stair bay in each opposing wing opens to the cross-campus arcade.
  // The opposite wing has a lit classroom facing the courtyard.
  // Both end walls of the main lobby have a recessed stair near the
  // avenue. Preserve the outer rooms and clear only the bottom landing.
  solid(ctx,f,53.38,13.72,h-cap,chalk,wall,cap,'ceiling')
  const fill=(a,z)=>solid(ctx,f.sub((a+z)*.5,0),z-a,13.72,cap,chalk,wall)
  if(study){
    const group=annex(halls[no]),half=annexWidth/2
    const west=group.x-half-core.x,east=group.x+half-core.x
    const limit=west-annexDepth
    if(no===3||no===4){
      // The flight immediately to the right of the north terrace door
      // occupies the gap between the tower and the classrooms.
      const run=stairGlass?6.511:4.45
      if(stairGlass){
        // Sight line from the two folding chairs to the actual outside.
        const slot=-82.844-core.x
        for(const [a,z] of [[-26.69,slot-1.127],[slot+1.127,limit]])
          solid(ctx,f.sub((a+z)/2,run/2),z-a,13.72-run,cap,chalk,wall)
      }else solid(ctx,f.sub((limit-26.69)/2,side*run/2),limit+26.69,13.72-run,cap,chalk,wall)
    }else fill(-26.69,limit)
    fill(east+annexDepth,22.81)
  }else if(pass&&no===3){
    const x=southRoom.g.x-core.x
    fill(-20.41,x-5.7)
    fill(x+5.7,22.81)
    solid(ctx,f.sub(x,3.89),11.4,5.94,cap,chalk,wall)
  }else if(no===4){
    fill(-21.78,22.81)
    solid(ctx,f.sub(-24.235,-2.479),4.91,8.762,cap,chalk,wall)
  }else fill(pass?-20.41:-26.69,22.81)
  solid(ctx,f.sub(24.75,side*2.555),3.88,8.61,cap,chalk,wall)
  roof(ctx,f,53.38,13.72,h)
  outerRooms(ctx,f.sub(0,side*6.86,side>0?0:Math.PI),side,withAC,pass,study,stairGlass)
  for(let j=1;j<5;j++){
    const g=f.sub(-7.618,-side*6.86,side>0?Math.PI:0)
    b.face(g,0,2.317+j*pitch,.041,36.475,2.316,0x809499,M.window,10)
    b.cub(g,0,1.083+j*pitch,.136,36.713,.19,.363,chalk,wall)
    const q=f.sub(-26.69,0,-Math.PI/2)
    for(let k of [-1,0,1])place(ctx,'th-ribbon',q.sub(k*4.206,.027),j*pitch+1.124,ribbon,227)
  }
  for(let i=0;i<=10;i++)b.cub(f,(i-5)*3.641-7.61,(h+4.19)*.5,-side*6.893,.431,h-4.21,.273,whiteTile,wall)
}

function arcadeWindow(b,f,x,y,v,w,h,rails,n=2){
  b.face(f,x,y+h/2,v,w+.143,h+.151,0x717575)
  curtain(b,f,x,y,v+.032,w,h,n,rails,glass,windowSeal,.057)
  sill(b,f,x,y,v,w,0xcacac8)
}

// The end facing the avenue has a band of windows at the second level,
// then pairs of double-height vertical bays separated by a pale spandrel.
function above(ctx,f,band=false){
  const {b}=ctx
  const g=f.sub(0,-7.99)
  solid(ctx,g,19.228,15.98,13.245,chalk,wall,8.6,'ceiling')
  b.cub(f,0,6.445,-.119,19.221,4.112,.238,chalk,wall)
  // The second-floor balcony above the dark display overlooks the palms.
  for(const s of [-1,1])b.cub(f,s*8.047,6.445,-15.861,3.127,4.112,.238,chalk,wall)
  b.cub(f,0,8.197,-15.863,13.075,.571,.344,chalk,wall)
  rails(b,f.sub(0,-15.827),4.605,13.148,10)
  roof(ctx,g,19.228,15.98,21.844)
  b.cub(f,0,4.826,.111,19.434,.91,.342,0xc8caca,wall)
  b.cub(f,0,4.325,.099,19.548,.113,.341,whiteTile,M.metal)
  if(band){
    for(let j=0;j<4;j++){
      const y=5.673+j*4.113
      for(let i=-1;i<=1;i++){
        const x=i*5.885
        arcadeWindow(b,f,x,y,.037,5.145,2.698,[.622,1.821],4)
        b.cub(f,x,y-.188,.194,5.311,.229,.389,0xe7e7df,wall)
        b.near(114,()=>{
          for(let s of [-1,1])b.cub(f,x+s*1.927,y+.436,.113,.021,.792,.104,alloy,M.metal)
          if(j===3)for(let v of [0,.326,.652])b.cub(f,x,y+2.281+v*.28,v+.172,5.541,.081,.314,0x777e82,M.metal)
        })
      }
    }
    for(const x of [-8.83,-2.942,2.942,8.83])b.cub(f,x,13.093,.144,.451,16.019,.447,whiteTile,wall)
    b.cub(f,0,21.149,.184,18.292,.732,.456,0xd0d2d2,wall)
  }else{
    for(let i=-3;i<=3;i++){
      const u=i*2.572
      arcadeWindow(b,f,u,5.957,.019,1.662,2.073,[1.284])
      arcadeWindow(b,f,u,10.013,.022,1.677,7.321,[1.612,3.177,3.802,5.467])
      b.cub(f,u,13.499,.144,1.756,.599,.129,silver,M.metal)
      if(i===-3||i===3||i===1||i===-1){
        b.cub(f,u,11.831,.148,.05,3.442,.162,silver,M.metal)
      }
      if(i%2===0){
        b.cub(f,u-1.286,11.788,.131,.369,13.255,.387,whiteTile,wall)
        b.cub(f,u-1.494,11.774,.289,.036,13.236,.05,0xb3b6bb,M.metal)
      }
      b.cub(f,u,8.104,.153,1.818,.091,.316,0xdadbd8,wall)
    }
    b.cub(f,0,18.253,.125,18.124,.904,.304,0xcdcfcf,wall)
    curtain(b,f,0,19.161,.05,17.941,2.167,14,[1.284],0x9da8b4,0x888e94)
    b.cub(f,0,19.1,.232,18.057,.131,.553,0xc4c4bd,M.metal)
    b.cub(f,0,21.435,.201,18.104,.152,.438,0x92999d,M.metal)
  }
  const back=g.sub(0,-7.99,Math.PI)
  for(let i=0;i<4;i++){
    if(i)b.face(back,0,6.91+i*pitch,.04,18.599,2.653,glass,M.window,5)
    b.cub(back,0,5.526+i*pitch,.149,18.737,.139,.431,whiteTile,wall)
  }
  for(let i=-2;i<=2;i++)b.cub(back,3.719*i,13.189,.147,.401,16.923,.326,whiteTile,wall)
}

function corner(ctx,f,s,no){
  const {b}=ctx
  const bay=f.sub(11.454*s,0),h=height-.269
  solid(ctx,bay.sub(0,-8.491),3.699,15.205,h-4.48,0xdfdfdd,wall,4.48,'ceiling')
  const g=bay.sub(0,-.888)
  for(let j=0;j<5;j++){
    const y=j*pitch+.559
    curtain(b,g,0,y+.094,.043,2.412,3.187,3,[.941,2.301],0x9aadb9,alloy)
    if(j>0){
      b.cub(g,0,y-.032,.292,2.817,.154,.709,0xd1d3d2,wall)
      rails(b,g.sub(0,.611),y+.045,2.812,2)
    }
  }
  const q=f.sub(20.18*s,-1.388)
  b.cub(q,0,10.327,.067,13.71,20.674,.162,chalk,wall)
  b.cub(q,0,10.453,.185,13.708,20.826,.196,0xe6e6df,wall)
  const tower=q.sub(-4.229*s,.72)
  solid(ctx,tower.sub(0,-.261),4.731,.531,21.042,0xdadbd8,wall)
  b.cub(tower,0,10.014,.011,4.803,20.127,.11,whiteTile,wall)
  for(let j=0;j<5;j++){
    const y=.662+j*pitch
    arcadeWindow(b,tower,-.686*s,y,.089,1.508,3.313,[2.263])
    if(j){
      b.cub(tower,-.75*s,y-.049,.541,2.338,.198,1.25,0xc6c6bd,M.concrete)
      b.cub(tower,-.75*s,y+.524,1.096,2.333,1.182,.138,whiteTile,wall)
      b.cub(tower,-.75*s,y+1.129,1.102,2.394,.061,.156,0x92989d,M.metal)
      for(let y0 of [.251,.588,.927])b.near(93,()=>b.cub(tower,.347*s,y+y0,.609,.068,.051,.974,alloy,M.metal))
    }
    if(j>0)place(ctx,'teaching-nine',q.sub(4.134*s,.299),6.239+(j-1)*pitch,stairLights,263)
  }
  const glassReturn=q.sub(.159*s,.297)
  curtain(b,glassReturn,0,.369,.011,1.243,20.019,2,[4.054,8.19,12.339,16.42],0x526775,0x6d7175)
  for(let i=0;i<5;i++){
    b.cub(glassReturn,0,i*pitch+.521,.146,1.335,.163,.189,0x535962,M.metal)
  }
  b.cub(tower,0,20.073,.076,4.943,1.784,.133,whiteTile,wall)
  if(s<0)b.label(tower,0,20.016,.16,2.417,.847,'教 '+no,0x244978,{size:80})
  b.cub(q,0,21.138,.573,14.242,.16,1.8,0x868d94,M.metal)
  b.cub(q,0,21.209,.572,14.292,.068,1.856,whiteTile,wall)
  b.cub(g,0,20.854,.437,4.771,.264,2.344,whiteTile,wall)
  b.cub(g,0,20.992,.471,4.79,.053,2.36,shadow,M.metal)
}


export function notice(b,f,x,y,v,id){
  const uv=b.atlas.draw('teaching-notice-'+id,68,96,(c,w,h)=>{
    c.fillStyle='#f7f6ee';c.fillRect(0,0,w,h)
    const tint=['#439d80','#398abc','#bd984d','#92b250'][id]
    c.fillStyle=tint;c.fillRect(3,4,w-6,11)
    c.fillStyle='#fff';c.font='bold 8px Microsoft YaHei';c.textAlign='center'
    c.fillText(['AED','教学公告','温馨提示','文明校园'][id],w/2,13)
    if(!id){
      c.fillStyle='#79c4a4';c.fillRect(3,17,w-6,h-21)
      c.fillStyle='#ce5250'
      c.beginPath();c.moveTo(34,77);c.bezierCurveTo(-18,32,29,19,34,36);c.bezierCurveTo(46,17,83,39,34,77);c.fill()
      c.fillStyle='#fff';c.beginPath();c.moveTo(35,36);c.lineTo(28,51);c.lineTo(34,51)
      c.lineTo(32,66);c.lineTo(42,47);c.lineTo(36,47);c.fill()
    }else{
      c.fillStyle='#83898a'
      for(let i=0;i<18;i++)c.fillRect(i%5?6:12,20+i*3.42,i%5===4?31:i%5?56:47,1.219)
      c.fillStyle=tint;c.fillRect(4,85,59,5)
    }
  })
  if(!id)b.cub(f,x,y,v+.087,.392,.493,.17,whiteTile,M.metal)
  b.face(f,x,y,v+(id?.006:.176),id?.398:.341,id?.563:.461,0xffffff,M.sign,1,1,uv)
}

export function teachingBlock(ctx,core,no){
  const f=core.sub(28.08,0,Math.PI/2)
  for(const s of [-1,1]){
    longWing(ctx,core,s,no)
    corner(ctx,f,s,no)
  }
  above(ctx,f,no===2)
  if(no===4)ctx.site.teachingArcade={f,Y:.528}
  return f
}

