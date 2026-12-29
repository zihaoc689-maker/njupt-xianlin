// Fits the campus west wings around an open forecourt. The darker lower
// storeys are recessed behind stone fins. The voids in each stair tower are
// formed from four sides so that light and shadow follow the viewer.
import {M} from './mesh.js'
import {solid,stairs,entry,trim,iron,cream,gold,kai} from './architecture.js'
import {place} from './details.js'
import {materialsFront} from './screens.js'
import {sweep} from './spline.js'
import {castLetter} from './lettering.js'
const dark=0x3e505b,cap=0x737c81,bronze=0x765441,aluminium=0xb7c1c4
const brick=0xbf694e,glazing=0x355b71,stone=0x968e88,terracotta=0xaa6047
const point=(f,u,y,v)=>{const [x,z]=f(u,v);return [x,y,z]}
function recess(b){
  b.box(0,0,0,.911,.968,.104,0x313e48)
  b.box(0,0,.053,.518,.688,.043,0x364b5a,0,M.pane)
  for(let s of [-1,1]){
    b.box(s*.37,0,.176,.18,.976,.383,brick,0,M.brick)
    b.box(0,s*.383,.166,.569,.21,.359,brick,0,M.brick)
  }
  b.box(0,-.279,.252,.565,.043,.263,0xa18d80)
}
function laboratoryWindow(b){
  for(const x of [-.965,0,.965])b.box(x,0,.021,.062,2.356,.119,dark,0,M.metal)
  for(const y of [-1.163,.583,1.16])b.box(0,y,.029,1.982,.057,.102,dark,0,M.metal)
  b.box(0,-1.226,.249,2.27,.091,.692,0xc4bfb3,0,M.panel)
  b.box(0,1.232,.255,2.131,.137,.564,0xafa89a,0,M.panel)
  for(let i=0;i<5;i++)b.box(.48,.642+i*.11,.037,.909,.032,.083,0x97a29d,0,M.metal)
}

function defaultTower(ctx,f,width,depth,levels,s){
  const {b}=ctx,h=4.28*levels,half=width/2
  const tower=f.sub(s*(half-2.83),0),d=depth+1.72
  solid(ctx,tower,5.86,d,h+1.6,brick,M.brick)
  b.cub(tower,0,h+1.64,0,6.15,.17,d+.33,cap,M.metal)
  b.cub(tower,0,h+1.74,0,6.18,.064,d+.39,dark,M.metal)
  for(const dir of [-1,1]){
    const q=tower.sub(0,dir*d*.5,dir<0?Math.PI:0)
    b.cub(q,0,.37,.241,5.92,.74,.539,0x827a70,M.rock)
    const n=levels===5?16:12,y0=2.16
    for(const k of [-1,1])b.cub(q,k*2.153,(h+1.6)*.5,.162,1.567,h+1.6,.4,brick,M.brick)
    for(const [a,z] of [[0,y0],[y0+n*.974,h+1.6]])b.cub(q,0,(a+z)/2,.162,2.764,z-a,.4,brick,M.brick)
    for(let i=0;i<n;i++)for(let j=-1;j<=1;j++)place(ctx,'tower-opening',q.sub(j*.917,0),y0+.487+i*.974,recess,334)
    b.cub(q,0,h+1.59,.197,6.14,.172,.596,cap,M.metal)
    b.cub(q,-s*2.396,h*.497,.38,.105,h-.214,.14,0x9c8a7f,M.metal)
  }
}

export function laboratory(ctx,f,width,depth,levels,title,s,door,tower=defaultTower){
  const {b,site}=ctx,h=4.28*levels,half=width/2,g=f.sub(0,depth/2)
  tower(ctx,f,width,depth,levels,s)
  // Discontinuous projecting frames leave the five-storey end window exposed.
  const big=width>40,start=-half+10.97,end=half-5.68
  const count=Math.max(3,Math.round((end-start)/3.68)),spacing=(end-start)/count
  const mid=s*(start+end)*.5,w=end-start
  b.cub(g,mid,4.26,.063,w,8.51,.23,stone,M.slate)
  b.cub(g,mid,4.276,.285,w,.244,.773,0x7b716d,M.rock)
  b.cub(g,mid,.29,.237,w,.55,.548,0x81796f,M.rock)
  for(let i=0;i<count;i++){
    const u=s*(start+(i+.5)*spacing)
    for(let k=0;k<levels;k++){
      const low=k<2,y=2.24+k*4.28,len=low?spacing*.46:spacing*.552,wh=low?2.69:2.32
      const v=low?.192:.054
      const seed=(s>0?i:-i)+Math.round(g.z)
      b.face(g,u,y,v,len,wh,glazing,M.window,1,1,[seed,k,seed+1,k,seed+1,k+1,seed,k+1])
      place(ctx,'lab-window',g.sub(u,v),y,laboratoryWindow,115,len/2,wh/2.32,1,false)
      if(low)for(let a of [-1,1]){
        b.cub(g,u+a*len*.559,y,.277,.22,wh+.26,.479,stone,M.slate)
      }
    }
    const x=u-spacing*.5*s
    b.cub(g,x,4.25,.282,.463,8.49,.738,0x978e85,M.slate)
    b.cub(g,x,h/2+4.19,.126,.38,h-8.52,.41,0xeee2c8,M.clad)
  }
  for(const [y,a,depth,c] of [[8.56,.59,1.13,0xaaa396],[h-4.23,.31,.78,cream],[h-.07,.34,1.36,0xf2eddf],[h+.342,.13,1.49,cap]]){
    b.cub(g,mid,y,depth/2-.058,w+.37,a,depth,c,M.panel)
    b.cub(g,mid,y-.17-a*.4,.343,w,.092,.789,0x7a736c,M.panel)
  }
  const endU=-s*(half-(big?5.87:4.88)),border=g.sub(endU,0),bw=big?8.14:6.12,hh=h-5.94
  b.cub(g,-s*(half-5.55),h*.5,.182,11.12,h,.432,0xede1c5,M.clad)
  b.cub(border,0,hh*.5,.216,bw+.19,hh,.67,dark,M.panel)
  b.face(border,0,hh*.5,.568,bw,hh,0x38637b,M.glass,6,10)
  for(let k=-3;k<=3;k++)b.cub(border,k*bw/6,hh*.5,.637,.092,hh,.183,dark,M.metal)
  for(let k=1;k<10;k++)b.cub(border,0,hh*k/10,.63,bw,k%3===0?.19:.066,.169,dark,M.metal)
  for(let a of [-1,1]){
    b.cub(border,a*(bw*.5+.235),hh-3.514,.682,.613,7.76,1.44,terracotta,M.panel)
    b.cub(border,0,hh-3.514+3.584*a,.748,bw+.97,.669,1.38,terracotta,M.panel)
    b.cub(border,a*bw*.5,.534,.708,.114,1.052,.369,iron,M.metal)
  }
  // Mortar grooves wrap the brick frame. Small reveals at the intrados
  // keep the edge visible when seen almost parallel to the window.
  for(let a of [-1,1]){
    b.cub(border,a*(bw*.5-.077),hh-3.514,1.05,.042,6.492,.716,0x874636,M.panel)
    b.cub(border,0,hh-3.514+3.244*a,1.051,bw-.1,.036,.762,0x843c2a,M.panel)
    for(let j=-5;j<=5;j++){
      b.cub(border,j*bw/11,hh-3.514+3.584*a,1.444,.018,.67,.021,0x854d39,M.metal)
      b.cub(border,a*(bw*.5+.235),hh-3.514+j*.609,1.407,.613,.019,.022,0x814333,M.metal)
    }
  }
  // A plinth, sloped sills and a double entrance at the base of the stairwell.
  b.cub(border,0,.17,.73,bw+.31,.34,.39,0x787873,M.rock)
  for(const a of [-1,1])b.cub(border,a*1.26,1.564,.764,.071,2.816,.144,aluminium,M.metal)
  b.cub(border,0,2.994,.74,2.61,.108,.152,aluminium,M.metal)
  b.cub(border,0,1.254,.746,2.48,.051,.149,aluminium,M.metal)
  if(door===0)entry(ctx,g.sub(big?0:s*1.46,.411),big?6.1:4.18,title,3.65)
  site.block(...g(0,.232),width,.5,g.a,'wall',h)
  site.block(...border(0,.36),bw+.4,.737,g.a,'window',hh)
}

function handrail(b,f,u,len,y){
  for(const h of [.4,.69,1.059])b.cub(f,u,y+h,0,.056,.052,len,aluminium,M.metal)
  for(const x of [-1,0,1])b.cub(f,u,y+.553,x*len*.49,.057,1.067,.06,cap,M.metal)
}
export function auditorium(ctx,f){
  const {b,site}=ctx,g=f.sub(0,8.9),x=12.6,w=3.52
  solid(ctx,f,32.4,17.8,8.63,brick,M.brick)
  b.cub(f,0,.356,0,32.64,.72,18.12,0x937c6e,M.rock)
  b.cub(f,0,8.71,0,32.63,.17,18.04,aluminium,M.metal)
  b.cub(f,0,8.94,0,31.81,.34,17.12,0xafaeac,M.roof)
  b.cub(g,0,5.714,.164,17.11,5.53,.456,0xe5cda7,M.clad)
  b.cub(g,0,3.331,.25,15.1,6.66,.634,dark,M.slate)
  b.face(g,0,3.34,.588,14.63,6.46,0x2b4457,M.glass,12,4)
  for(let k=-6;k<=6;k++)b.cub(g,k*1.22,3.38,.632,.083,6.55,.191,0x425260,M.metal)
  for(let k of [1.104,2.816,3.391,5.277,6.5])b.cub(g,0,k,.633,14.79,.082,.151,0x869898,M.metal)
  for(let k=-2;k<=2;k++)for(let a of [-1,1]){
    const u=2.44*k+a*.124
    b.cub(g,u,1.238,.802,.057,.689,.052,aluminium,M.metal)
    for(let y of [.951,1.552])b.cub(g,u,y,.742,.047,.052,.18,aluminium,M.metal)
  }
  // Laminated glass canopy with a suspended front edge.
  for(let k=-5;k<=5;k++){
    const u=k*1.644
    b.cub(g,u,4.04,2.159,.079,.139,4.061,0x344554,M.metal)
    b.cub(g,u,4.16,2.159,.173,.09,4.084,iron,M.metal)
    if(k%2!==0)b.rod(point(g,u,6.44,.344),point(g,u,4.224,3.912),.042,cap,8)
    if(k<5)ctx.clear.cub(g,u+.822,4.16,2.268,1.626,.064,3.83,0x77a7bb,M.clear)
  }
  b.cub(g,0,4.05,4.203,16.6,.246,.17,iron,M.metal)
  b.cub(g,0,4.056,4.304,16.47,.039,.043,trim,M.metal)
  for(let i=-3;i<=3;i++)b.cub(g,i*2.131,3.973,1.031,.654,.056,.303,0xffe1a2,M.light)
  castLetter(b,g,0,7.52,.596,8.883,1.468,.163,'中兴报告厅',0x854635,bronze,{font:kai,size:80,space:.21})
  b.cub(g,0,.141,1.041,16.57,.285,2.21,0xcdc9c3,M.rock)
  site.platform(...g(0,1.041),16.57,2.21,g.a,.284)
  b.cub(g,0,.09,2.26,17.21,.159,.312,0xbfbdb6,M.rock)
  site.platform(...g(0,2.26),17.21,.312,g.a,.17)
  // Stair up to the second-floor service entrance. The top landing and
  // balustrade are collidable, with the aisle kept clear to the final door.
  const landing=g.sub(x,1)
  b.cub(landing,0,2.131,0,w,4.357,2.1,0xbd8464,M.brick)
  site.platform(landing.x,landing.z,w,2.1,g.a,4.31)
  stairs(ctx,g.sub(x,6.3),w,8.6,4.31,25)
  b.cub(g,x,5.73,.145,2.76,2.84,.41,dark,M.metal)
  b.face(g,x,5.72,.372,2.561,2.612,glazing,M.glass,2,2)
  for(let a of [-1,1]){
    const u=a*(w*.5-.12)
    handrail(b,landing,u,2.13,4.31)
    site.block(...landing(u,0),.12,2.13,g.a,'rail',5.4)
    for(let y of [.381,.633])b.rod(point(g,x+u,y,10.6),point(g,x+u,4.31+y,1.98),.024,aluminium,7)
    b.cub(g,x+a*.151,5.45,.478,.044,.609,.055,aluminium,M.metal)
  }
  for(const a of [-1,1]){
    const end=f.sub(a*15.89,0)
    b.cub(end,0,9.38,0,.228,.66,17.38,brick,M.brick)
    b.cub(end,0,9.76,0,.319,.133,17.52,cap,M.metal)
  }
  for(let k=0;k<32;k++){
    const u=-15.5+k
    b.cub(f,u,9.63,8.667,.036,1.27,.041,iron,M.metal)
  }
  for(const y of [9.436,9.908,10.199])b.cub(f,0,y,8.667,31.45,.048,.052,cap,M.metal)
  site.lights.push({x:g.x,z:g.z,r:10})
}

// Paired extraction branches feed the two roof headers. The elbows use the
// same centreline as the upright ducts to avoid faceted, intersecting ends.
function extraction(b){
  const steel=0xbac9d1,z=3.17
  for(const s of [-1,1]){
    const x=s*1.12
    b.box(x,.17,z,1.734,.34,1.988,0x8a989f,0,M.panel)
    b.box(x,.796,z,1.623,1.031,1.836,0xd1d5d4,0,M.panel)
    b.box(x,.821,z+.93,1.389,.737,.041,0x5d6e77,0,M.soffit)
    for(let i=-2;i<=2;i++)b.box(x,.851+i*.128,z+.978,1.407,.054,.136,aluminium,0,M.metal)
    const pts=[[x,1.23,z]]
    for(let i=0;i<=6;i++){
      const a=i*Math.PI/12
      pts.push([x,1.688+Math.sin(a)*.659,z-.659+Math.cos(a)*.659])
    }
    pts.push([x,2.347,-.816])
    sweep(b,pts,pts.map(()=>.33),steel,M.metal,12)
    b.post(x,z,1.271,1.366,.409,cap,12,.409,M.metal)
    for(let v of [2.39,1.06])b.rod([x,2.347,v],[x,2.347,v+.066],.361,cap,12,.361,M.metal)
  }
  b.box(0,.732,-1.306,3.25,1.356,1.95,0xb9c3c9,0,M.panel)
  b.box(0,.72,-2.314,3.134,1.182,.106,0x5b6872,0,M.soffit)
  for(let k=-2;k<=2;k++)b.box(k*.604,.72,-2.371,.065,1.198,.084,iron,0,M.metal)
  for(const s of [-1,1])b.box(s*.89,1.63,-.969,.146,1.217,1.39,cap,0,M.metal)
}
function penthouse(b){
  b.box(0,.922,0,2.94,1.84,3.16,0xadb9bb,0,M.panel)
  b.box(0,1.954,0,3.12,.232,3.33,0xdadedd,0,M.metal)
  b.post(0,0,1.91,4.03,.79,0xc1cbcd,14,.697,M.metal)
  for(let y of [2.11,3.41,4.006])b.post(0,0,y,y+.097,.84,cap,14,.84,M.metal)
  b.post(0,0,4.102,4.29,.723,dark,14,.716,M.metal)
  b.post(0,0,4.276,4.541,.931,aluminium,14,.244,M.metal)
}
const oxblood=0xae4734
export function materialsWing(ctx,f,side,north=false){
  const {b,site}=ctx,face=f.sub(0,8.515)
  materialsFront(ctx,face)
  for(const a of [-1,1]){
    const q=face.sub(a*30.048,.171)
    b.cub(q,0,10.12,.258,5.466,20.31,.915,0xc2c6c6,M.panel)
    b.face(q,0,10.41,.737,3.36,18.77,0x728692,M.glass,3,11)
    for(let h=1;h<19;h++)b.cub(q,0,h+.218,.797,3.65,.282,.164,0xb0babd,M.soffit)
    if(a>0){
      for(let x of [-1.716,1.72])b.cub(q,x,10.6,1.033,1.56,21.61,1.02,oxblood,M.panel)
      for(let y of [16.54,20.99])b.cub(q,0,y,1.012,5.02,.86,1.159,0xad4935,M.panel)
      for(let j=-4;j<=4;j++)b.cub(q,j*.487,18.923,1.118,.102,3.832,.497,0xc76852,M.metal)
    }
  }
  site.block(...face(0,.396),66,.794,f.a,'wall',20.14)
  for(let a of [-1,1]){
    const u=a*30.048
    site.block(...face(u,.468),5.467,.954,f.a,'wall',20.26)
    if(a>0)for(let s of [-1,1])site.block(...face(u+1.718*s,.948),1.56,1.641,f.a,'wall',21.41)
  }
  if(!north)entry(ctx,face.sub(0,.63),8.2,'材料学科楼',3.632)
  if(!north)fieldElevation(b,side)
  else bronzeElevation(b,side)
  site.block(...side(0,.445),61,.909,side.a,'wall',19.9)
  // The long headers branch around the courtyard on the two returns.
  // The dropped legs, flanges and rails remain visible from the hill.
  const bank=side.sub(0,-7.278)
  for(let j=-2;j<=2;j++)place(ctx,'lab-extract',bank.sub(5.543*j,0),20.132,extraction,306)
  place(ctx,'vent-stack',bank.sub(0,-5.184),20.132,penthouse,352)
  b.rod(point(bank,0,22.457,-.969),point(bank,0,22.457,-5.197),.433,aluminium,12,.433,M.metal)
  b.rod(point(bank,-23.1,22.47,-.961),point(bank,23.1,22.47,-.961),.49,aluminium,14,.49,M.metal)
  for(let s of [-1,1]){
    b.rod(point(bank,s*23.1,22.47,-.961),point(bank,s*23.1,22.47,2.34),.493,aluminium,14,.493,M.metal)
    b.post(...bank(s*23.1,-.962),20.16,22.88,.587,cap,14,.587,M.metal)
    b.rod(point(bank,15*s,22.47,-.961),point(bank,15.2*s,22.47,-.961),.572,cap,14,.572,M.metal)
  }
  b.near(285,()=>{
    for(const [g,half,d] of [[f,31.52,8.12],[bank,28.76,6.62]]){
      for(const y of [20.992,21.476])b.cub(g,0,y,d,half*2,.053,.067,cap,M.metal)
      for(let j=-12;j<=12;j++)b.cub(g,half*j/12,20.838,d,.069,1.372,.071,cap,M.metal)
      for(let j=-6;j<=6;j++){
        const x=half*j/6
        b.cub(g,x,20.27,d-1.48,.238,.274,.922,iron,M.panel)
        b.cub(g,x,20.497,d-1.48,.131,.187,.833,cap,M.metal)
      }
      for(const s of [-1,1])b.cub(g,0,20.623,d-1.48+s*.234,half*2,.14,.21,aluminium,M.metal)
    }
  })
  const a=point(f,-28.11,22.47,-.961),q=point(f,28.11,22.47,-.961)
  b.rod(a,q,.523,aluminium,16,.523,M.metal)
  for(let j=-4;j<=4;j++){
    const u=j*6.13
    place(ctx,'lab-extract',f.sub(u,0),20.132,extraction,306)
    b.rod(point(f,u+2.361,22.47,-.961),point(f,u+2.471,22.47,-.961),.562,cap,16,.562,M.metal)
  }
  for(let j=-1;j<=1;j++){
    const u=j*21.329
    place(ctx,'vent-stack',f.sub(u,-5.574),20.132,penthouse,352)
    b.rod(point(f,u,22.456,-1),point(f,u,22.456,-5.59),.433,aluminium,12,.433,M.metal)
  }
}


function bronzeElevation(b,side){
  // Return elevations carry a smaller bronze frame under a row of sun fins.
  b.cub(side,0,10.169,.147,60.79,19.191,.549,0x9da9ab,M.slate)
  b.face(side,0,10.713,.437,56.792,17.34,0x456373,M.glass,35,10)
  for(let j=-13;j<=13;j++){
    const x=j*2.107
    b.cub(side,x,14.85,.713,.317,9.59,1.03,0xc9cfd0,M.panel)
    b.cub(side,x,5.443,.622,.54,8.897,.847,Math.abs(j)<10?oxblood:aluminium,M.panel)
  }
  b.near(149,()=>{
    for(let j=-13;j<13;j++){
      const x=(j+.5)*2.107
      for(const [k,y] of [3.659,7.969,12.411,17.213].entries()){
        b.cub(side,x,y,.522,.062,4.333,.164,dark,M.metal)
        b.cub(side,x,y+1.144,.521,1.903,.071,.212,dark,M.metal)
        b.cub(side,x,y-1.591,.586,1.76,.689,.306,k<2?0x969d9f:0xb5c1c7,M.panel)
        b.cub(side,x,y-1.204,.629,1.757,.092,.493,aluminium,M.metal)
      }
    }
  })
  for(let y of [1.671,5.949,9.956,14.905,19.544])b.cub(side,0,y,.726,57.032,.476,1.068,0xaab1b2,M.panel)
  for(let y of [1.71,5.909,9.845])b.cub(side,0,y,1.051,38.571,.535,.433,oxblood,M.panel)
}

// The eastern face is visible across the entire field from the footpath.
// Its red two-storey screen stops five bays short of the south corner.
// Across the top a separate bank of close-set silver fins joins both ends.
function fieldElevation(b,g){
  const n=16,L=62.683,step=L/n,brick=0xb36356,pale=0xd4d5d1,shadow=0x928f8a
  b.cub(g,0,9.941,.133,L,19.998,.394,pale,M.panel)
  b.cub(g,0,9.25,.312,L-1.438,18.193,.073,0x505d66,M.slate)
  for(let j=0;j<n;j++){
    const x=step*(j+.5-n/2)
    for(let k=0;k<4;k++){
      const y=4.247*k,screen=k<2&&j>=5,c=screen?brick:pale
      const sill=screen?.569:.487,z=screen?.734:.592
      b.cub(g,x,y+sill,z,step-.013,.988,.417,c,M.panel)
      b.cub(g,x,y+.978,z+.003,step-.009,.147,.519,screen?0xa26054:shadow,M.metal)
      b.face(g,x,y+2.561,.378,step-.486,3.11,0x506275,M.pane,1,1,[j,k,j+1,k,j+1,k+1,j,k+1])
      b.cub(g,x,y+2.566,.495,.187,3.275,.331,screen?0x8f4c44:0x979b9e,M.panel)
      b.cub(g,x-step/2+.046,y+2.118,z-.071,.679,4.269,z+.152,c,M.panel)
      b.near(126,()=>{
        for(let i of [-1,1])b.cub(g,x+i*.892,y+2.575,.415,.068,3.019,.059,cap,M.metal)
        for(let v of [1.367,3.528])b.cub(g,x,y+v,.447,step-.383,.109,.098,cap,M.metal)
      })
    }
    b.cub(g,x,17.082,.641,step-.009,.289,.418,pale,M.panel)
    b.cub(g,x,18.367,.392,step-.009,2.383,.113,0x6c7479,M.soffit)
    for(let i=-2;i<=2;i++)b.cub(g,x+i*step/5,18.356,.595,.17,2.625,.778,pale,M.panel,.196)
  }
  b.cub(g,(L-11*step)*.5,8.739,.836,11*step+.457,.91,.514,brick,M.panel)
  for(let s of [-1,1]){
    b.cub(g,s*(L/2-.268),10.068,.589,.811,20.237,.857,pale,M.panel)
    b.cub(g,s*(L/2-.198),.324,.614,.889,.741,.902,shadow,M.slate)
  }
  b.cub(g,0,19.905,.459,L+.417,.549,1.087,pale,M.panel)
  b.cub(g,0,20.212,.447,L+.464,.096,1.212,cap,M.metal)
}
