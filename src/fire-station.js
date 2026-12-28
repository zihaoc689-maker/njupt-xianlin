import {M} from './mesh.js'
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
    b.rod(point(g,-.716,2.754,.122),point(g,-.716,2.754,.144),.184,chalk,16,.184,M.paint)
    b.rod(point(g,-.716,2.754,.144),point(g,-.716,2.754,.158),.133,red,16,.133,M.paint)
    b.label(g,-.716,2.752,.163,.177,.177,'灭',chalk,{size:26})
    b.label(g,.176,2.822,.132,1.315,.252,'微型消防站',chalk,{size:44,bold:800})
    b.label(g,.18,2.62,.133,1.149,.122,'FIRE SERVICES',chalk,{size:21,bold:600})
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
  const p=f.sub(-.872,d/2)
  b.cub(p,0,.481,.021,.822,.741,.053,0xc4bfae,M.panel)
  shades(b,p,0,.211,.046,.784,11,.061,.074,chalk)
  for(let x of [-.181,.181])b.cub(p,x,1.46,.021,.036,1.054,.059,chalk,M.metal)
  for(let y of [.867,1.919])b.cub(p,0,y,.021,.842,.071,.078,chalk,M.metal)
  b.cub(f,0,1.169,d/2+.04,.812,.068,.026,0x69afcc,M.panel)
  b.cub(f,-.321,1.164,d/2+.094,.039,.373,.061,steel,M.metal)
  b.cub(p,.396,2.082,.231,1.968,.057,.667,steel,M.metal)
  b.near(63,()=>equipment(b,f))
  for(let j=0;j<4;j++)b.cub(f,-.243,-.088,1.187+.509*j,1.46,.101,.483,0xbdbab0,M.granite)
}
