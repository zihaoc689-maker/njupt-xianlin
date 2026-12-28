import {TAU,rng} from './math.js'
import {M} from './mesh.js'
import {border} from './topiary.js'
import {sharedCycle,cone} from './shared-cycles.js'
import {alloy,curtain,point,shades} from './route-facade.js'
import {terraceFurniture} from './patio-furniture.js'

const slate=0x51575a,frame=0x313c47
const base=-.061

// The paved terrace below the primary staircase is open at each end.
// This volume has two valid heights. Preserve the upper walk on overhead
// maps and restrict ground-level furniture to the lower walk.
function overpass(site,f){
  const length=6.818
  const height=v=>4.192-Math.max(0,v-2.04)*4.58/12.24
  return site.patio={f,length,height,
    soffit(x,z){
      // West-facing, local positive x south and local positive z west.
      if(x>f.x+.1||x<f.x-length||Math.abs(z-f.z)>6.981)return 0
      return height(f.x-x)
    },
    low(q,w,d,h,kind='prop'){
      const body=site.block(...q(),w,d,q.a,kind,h)
      body.belowFlight=true
      return body
    }}
}

function underside(ctx,f,walk){
  const {b}=ctx
  const p=(u,v,y=0)=>point(f,u,walk.height(v)+y,v)
  const lo=2.04,hi=14.28
  // A single inclined soffit under the treads with aluminium seams,
  // deep side beams, and the actual, much lower toe blocked off.
  b.cub(f,0,4.121,1.332,13.632,.152,1.436,0x595d60,M.panel)
  b.quad(p(-6.842,lo),p(-6.842,hi),p(6.842,hi),p(6.842,lo),0x494e55,M.slate,
    [0,0,0,12.26,13.7,12.26,13.7,0])
  for(let j=0;j<10;j++){
    const z=2.04+j*1.245
    b.cub(f,0,walk.height(z)-.011,z,13.678,.032,.033,0x373d41,M.metal)
  }
  for(let j=-4;j<=4;j++){
    const x=j*1.553
    b.rod(p(x,lo,-.018),p(x,hi,-.018),.026,0x363d42,5,.026,M.metal)
  }
  for(let s of [-1,1]){
    for(let x of [6.855,6.459]){
      b.quad(p(s*x,lo,-.129),p(s*x,hi,-.129),p(s*x,hi,.534),p(s*x,lo,.534),0xc2c3bd,M.granite)
    }
    b.quad(p(6.855*s,lo,-.129),p(6.855*s,hi,-.129),p(6.459*s,hi,-.129),p(6.459*s,lo,-.129),0x868984,M.concrete)
    for(let i=0;i<12;i++){
      const z=2.04+i*1.02
      b.rod(p(6.861*s,z,-.134),p(6.861*s,z,.488),.006,0x858881,5,.006,M.concrete)
    }
    // Back-painted green columns with stone plinths and collars.
    const x=s*4.746,z=3.924,top=walk.height(z)
    b.cub(f,x,(top-.071)/2,z,.561,top+.094,.547,0x67813d,M.concrete)
    b.cub(f,x,.057,z,.59,.239,.592,0x6a685e,M.granite)
    b.cub(f,x,top-.087,z,.762,.211,.716,0x424647,M.metal)
    walk.low(f.sub(x,z),.599,.599,top,'column')
    for(let i=0;i<3;i++){
      const x=s*(1.216+i*1.836),v=i===1?5.408:2.811,y=walk.height(v)-.099
      b.cub(f,x,y,v,.772,.047,.163,0xf4eacb,M.light)
      const [u,w]=f(x,v)
      ctx.site.lights.push({x:u,z:w,y:y-.024,r:4.621})
    }
  }
  // Below this line there is not enough standing height. Sheltered
  // bicycle storage and a low parapet keep both ends of the aisle clear.
  walk.low(f.sub(0,8.123),13.693,3.021,2.74,'wall')
  b.cub(f,0,.473,8.522,12.826,1.168,.187,0xb9bab5,M.concrete)
  b.cub(f,0,1.079,8.522,12.854,.058,.231,frame,M.metal)
  for(let [u,a,k] of [[-1.751,1.112,6],[.855,-1.28,9],[3.376,1.244,1]]){
    const g=f.sub(u,7.715,a)
    sharedCycle(ctx,g,base,.971,k)
  }
  for(let s of [-1,1]){
    const v=7.086
    b.cub(f,s*6.513,1.1,v,.391,2.367,.468,slate,M.concrete)
    b.cub(f,s*6.513,2.132,v,.557,.266,.586,frame,M.metal)
    b.cub(f,s*6.513,1.34,v,.418,.123,.489,0xc99d57,M.panel)
    b.cub(f,s*6.513,1.546,v,.418,.123,.489,0xc99d57,M.panel)
  }
}

function glazing(ctx,f,walk){
  const {b}=ctx
  b.cub(f,0,1.955,.108,23.973,4.092,.56,frame,M.metal)
  walk.low(f.sub(0,.196),24.265,.752,4.12,'wall')
  // Dark reflective bays, the automatic door's twin coloured strips,
  // handles, the exterior takeaway display and a side service door.
  for(let i=-6;i<=6;i++){
    const x=i*1.816
    const door=i===0||Math.abs(i)===1,shop=i===4||i===5
    const v=door?.441:shop?.53:.406
    curtain(b,f,x,.031,v,1.831,4.119,door||i===6?1:2,[2.866,3.268],
      door?0x486371:shop?0x668282:0x667f90,0x29363e,.052)
    b.cub(f,x,.026,v+.093,1.827,.124,.194,slate,M.metal)
    if(door){
      b.cub(f,x,2.971,v+.126,1.821,.206,.239,0x35434c,M.metal)
      b.cub(f,x,1.206,v+.077,1.816,.09,.009,0xb53557,M.panel)
      b.cub(f,x,1.126,v+.077,1.816,.07,.009,0x27858a,M.panel)
      b.cub(f,x+.836,1.356,v+.094,.025,2.675,.032,0xa8bdc2,M.metal)
    }else if(shop){
      b.cub(f,x,.346,v+.064,1.76,.539,.046,0x377352,M.panel)
      for(const t of [-1,1]){
        let u=x+t*.112
        b.cub(f,u,1.472,v+.21,.024,1.136,.034,0xccd6d2,M.metal)
        for(let y of [.928,1.979])b.cub(f,u,y,v+.147,.035,.037,.139,alloy,M.metal)
      }
    }
  }
  for(let j=0;j<45;j++)b.ball(...point(f,j*.253,1.234,.669),.016,.016,.009,0xd2d5d2,5,4,M.metal)
  b.cub(f,0,3.048,.706,.275,.129,.076,0x222e31,M.metal)
  b.label(f,8.307,2.294,.747,1.67,.216,'常来泸溪河',0xf7eee2,{size:26})
  b.near(73,()=>{
    b.label(f,10.976,1.762,.569,.893,.676,'酥',0xf3f1e9,{size:54})
    b.label(f,10.976,1.082,.557,1.009,.149,'传承古法手作',0xf4efe5,{size:23})
    b.label(f,10.976,.911,.557,1.016,.143,'10道工艺匠心',0xf4efe5,{size:23})
    for(let x of [9.694,11.513])b.label(f,x,3.576,.532,.16,.856,'泸溪河桃酥',0xa6bbcd,{size:21,vert:true})
    for(let i=0;i<28;i++){
      const a=i*TAU/28,q=(t)=>point(f,10.976+Math.cos(t)*.496,1.764+.462*Math.sin(t),.567)
      b.rod(q(a),q(a+TAU/28),.021,0xeee8e3,6,.017)
    }
  })
  for(let s of [-1,1]){
    const q=f.sub(s*14.373,1.417)
    b.cub(q,0,1.203,.056,1.337,2.502,.138,0x676966,M.metal)
    b.cub(q,0,1.172,.142,1.221,2.409,.063,0x9c9b94,M.panel)
    b.cub(q,.471,1,.223,.039,.398,.102,slate,M.metal)
    b.cub(q,0,1.333,.184,.015,2.199,.031,slate,M.metal)
    b.cub(q,-.977,3.531,.089,.498,.595,.113,0x2c71c2,M.panel)
    b.label(q,-.977,3.577,.168,.401,.251,'P',0xf7f7f4,{size:24})
    const rack=f.sub(16.421*s,2.255)
    b.cub(rack,0,1.194,0,1.316,2.515,1.065,0x777b76,M.concrete)
    shades(b,rack,0,.096,.606,1.429,21,.113,.196,0xd6d5cd)
    for(let j of [-1,1])b.cub(rack,j*.703,1.184,0,.073,2.468,1.336,0xdbdbd6,M.metal)
    ctx.site.block(...rack(),1.475,1.366,rack.a,'prop',2.514)
  }
}

function alumniWall(ctx,g){
  const {site,b}=ctx
  const uv=b.atlas.draw('library-initials',487,193,c=>{
    c.save();c.translate(64,14);c.transform(1,0,-.203,1,0,0)
    c.lineWidth=21;c.lineCap='square';c.lineJoin='bevel';c.strokeStyle='#fff'
    const logo=new Path2D('M12 149 V20 H16 L75 92 H81 V20 M126 19 V117 H43 M162 19 V117 H225 V19 M264 151 V17 H326 V94 H264 M357 17 H426 M384 19 V101 M384 141 V153')
    c.stroke(logo);c.restore();c.font='900 31px Arial';c.fillStyle='white';c.fillText('SINCE 1942',79,177,186)
  })
  const width=7.287
  b.cub(g,0,8.146,-1.137,width,16.467,2.194,0xd6d2c6,M.limestone)
  b.cub(g,0,16.408,-1.103,width+.088,.104,2.403,0xbfbcb4,M.granite)
  b.cub(g,0,2.016,.012,width+.029,4.121,.206,0x334432,M.hedge)
  b.cub(g,0,4.061,.025,width+.081,.063,.259,0x26382a,M.metal)
  b.cub(g,0,.051,.128,width+.054,.229,.405,0x515449,M.granite)
  for(let i=0;i<4;i++)b.face(g,0,2.272,.144+i*.017,4.038,1.885,i===3?0xe0be54:0x816b36,
    i===3?M.gilded:M.sign,1,1,uv)
  site.block(...g(0,-.996),width,2.333,g.a,'wall',16.442)
  // Vertical panel joints and the leafless runners that cling to the
  // return in winter. Stems sit clear of the wall, above the initials.
  for(let j=0;j<9;j++){
    const r=g.sub((j-4)*width/9,-.092)
    b.cub(r,0,10.231,.032,width/9-.006,12.358,.069,j%3===0?0xe2e1dc:0xe8e6e1,M.marble)
  }
  b.near(105,()=>{
    const r=rng(20958)
    function runner(x,y,dx,dy,n,l,depth){
      const at=(u,v)=>point(g,u,v,.023+depth*.009)
      const color=depth?0x67574c:0x75645a
      for(let i=0;i<n;i++){
        const u=x+dx+r(-.117,.109),h=y+dy+r(-.088,.091)
        if(Math.abs(u)>width*.5||h>16.4||h<4.109)break
        b.rod(at(x,y),at(u,h),l,color,4,l*.936,M.wood,false)
        l*=.936
        if(depth&&r()<.39)runner(x,y,(i%2?1:-1)*r(.07,.181),r(-.203,.037),Math.round(r(3,7)),l*.756,depth-1)
        x=u;y=h
      }
    }
    for(let j=0;j<7;j++)runner(r(.557,1.689),16.314,r(-.052,.037),r(-.357,-.28),Math.round(r(23,41)),.029,2)
  })
}

function enclosure(ctx,f){
  const {site,b}=ctx
  b.cub(f,0,2.383,0,5.254,.149,2.963,0xa6a9a4,M.metal)
  b.cub(f,0,1.211,-1.383,5.264,2.376,.106,0x777b79,M.metal)
  b.cub(f,0,.049,0,5.251,.207,2.8,0x999a99,M.concrete)
  for(let j of [-1,0,1]){
    let x=j*1.738
    b.cub(f,x,1.255,1.284,1.611,2.213,.176,0x4d5257,M.panel)
    shades(b,f,x,.196,1.43,1.723,22,.098,.194,0xb6b9b6)
    for(let s of [-1,1])b.cub(f,x+.853*s,1.206,1.349,.068,2.409,.227,0xe4e3dd,M.metal)
  }
  for(let s of [-1,1]){
    b.cub(f,2.601*s,1.188,-1.383,.088,2.34,.068,0xcacac1,M.metal)
    for(let z of [-.841,.251]){
      for(let j=0;j<5;j++){
        const x=1.86*s
        b.cub(f,x,.32+j*.198,z,.962,.084,.835,0xbc9563,M.wood)
        b.cub(f,x-.396*s,.622+j*.198,z,.082,.56,.826,0x997046,M.wood)
      }
    }
  }
  site.block(...f(),5.286,2.964,f.a,'prop',2.49)
}

export function patioBeds(ctx,f,s){
  const {b,site}=ctx
  const hedge=(a,d,v,w,h)=>border(ctx,f(s*a,v),f(s*d,v),-.065,w,h,'privet')
  hedge(s<0?21.079:16.038,56.198,10.92,1.794,1.031)
  hedge(29.411,56.154,6.193,1.628,.937)
  hedge(30.138,56.278,8.533,1.194,.729)
  for(let j=0;j<2;j++){
    const a=28.811+j*13.703
    b.cub(f,s*(a+6.811),-.017,9.089,13.44,.111,5.863,0x7e8262,M.gravel)
    ctx.trees.push([...f(s*(a+4.532),7.551),.579,j?'camphor':'cherry'])
    ctx.trees.push([...f(s*(a+10.521),7.551),.488,'camphor'])
  }
  if(s===1){
    alumniWall(ctx,f.sub(24.994,1.136,-1.278))
    const g=f.sub(15.438,11.299)
    cone(ctx,g,-.051)
    // White seating blocks in front of the stone return.
    for(let i=0;i<5;i++){
      const q=f.sub(18.374+i*.863,3.417)
      b.cub(q,0,.276,0,.776,.678,.738,0xe4e2d8,M.concrete)
      b.cub(q,0,.587,-.36,.772,.384,.107,0xefede4,M.marble)
      site.block(...q(),.774,.736,q.a,'prop',.697)
    }
  }else enclosure(ctx,f.sub(-17.748,10.738,Math.PI))
}

export function libraryPatio(ctx,f){
  const walk=overpass(ctx.site,f)
  underside(ctx,f,walk)
  glazing(ctx,f,walk)
  terraceFurniture(ctx,f,walk)
}
