import {M} from './mesh.js'
import {clamp,smooth,lerp,rng,TAU} from './math.js'
import {point} from './route-facade.js'
import {juFoot} from './track-plan.js'
import {topiary} from './topiary.js'
import {bareTree} from './route-grove.js'
import {windblown,vergeTuft} from './roadside.js'
import {E} from './east-plan.js'
import {track as f,axis,west,east,foot,sole,going,landing,treads,pathY,stairY,edgeZ,brick,terrace,northWall} from './track-plan.js'

const pt=(x,y,z)=>point(f,x,y,z)

// A triangular patch against the diagonal kerb. Shear the grid in z so
// that each first vertex meets the street edge exactly. Use the actual
// triangle planes for feet, support posts and the roots of trees.
function bank(ctx,lo,hi,length,level){
  const {site,b}=ctx
  const n=Math.ceil((hi-lo)/1.064),m=Math.ceil(length/.94)
  const dx=(hi-lo)/n,dz=length/m
  const grid=Array.from({length:n+1},(_,i)=>{
    const x=lo+i*dx
    return Array.from({length:m+1},(_,j)=>{
      const z=edgeZ(x)+dz*j
      return pt(x,level(x,z,j*dz),z)
    })
  })
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=grid[i][j],b1=grid[i][j+1],c=grid[i+1][j],d=grid[i+1][j+1]
    const dry=j<3
    for(const tri of [[a,b1,c],[b1,d,c]]){
      if(tri.every(p=>p[1]<=-.12))continue
      b.tri(...tri,dry?0x80684f:0x968451,dry?M.gravel:M.winterSward)
    }
  }
  const height=(x,z)=>{
    const [u,v]=f.local(x,z),a=(u-lo)/dx,c=(v-edgeZ(u))/dz
    if(a<0||c<0||a>n||c>m)return -Infinity
    const i=Math.min(n-1,Math.floor(a)),j=Math.min(m-1,Math.floor(c)),t=a-i,s=c-j
    const A=grid[i][j][1],B=grid[i+1][j][1],C=grid[i][j+1][1],D=grid[i+1][j+1][1]
    return t+s<=1?A*(1-t-s)+B*t+C*s:D*(s+t-1)+B*(1-s)+C*(1-t)
  }
  const a=edgeZ(hi),z=edgeZ(lo)+length
  site.platform(...f((lo+hi)/2,(a+z)/2),hi-lo,z-a,0,terrace,0,0,height)
  return height
}
function path(ctx){
  const {b,site}=ctx
  // Pass the actual inclined walking surface to renderRoads. Terrain
  // clearance, minimap and physics then all use the same centreline.
  const strips=[]
  const zs=[landing,-111.4,-84.7,-68,-42.2,0,42.2,65,juFoot]
  for(let i=1;i<zs.length;i++){
    const a=zs[i-1],d=zs[i]
    site.platform(...f(axis,(a+d)/2),east-west,d-a,0,pathY(a),pathY(d))
    const border=a>=-68&&a<65
    const l=border?47.755:west
    if(border)site.platform(...f((west+l)/2,(a+d)/2),west-l,d-a,0,brick)
    for(const [x,u,c,m] of [
      [l,l+.204,0xa29987,M.curb],[l+.204,l+.423,0xd1a87c,M.sportBrick],
      [l+.423,east-.34,0xa07e67,M.sportBrick],[east-.34,east-.23,0xc99e72,M.sportBrick],
      [east-.23,east,0xaca99f,M.curb]
    ])strips.push([x,u,a,d,c,m])
    // A small dark fascia along the open side, continuing around both
    // ends of the wide apron. No vertical sheets through the step noses.
    for(const x of [l,east])b.quad(pt(x,-.139,a),pt(x,-.139,d),pt(x,pathY(d),d),pt(x,pathY(a),a),0x746958,M.curb)
    if(border)for(const z of [a,d]){
      if(z!==-68&&z!==65)continue
      b.quad(pt(l,-.12,z),pt(west,-.12,z),pt(west,brick,z),pt(l,brick,z),0x8c8476,M.curb)
    }
  }
  // The brick apron extends from the splayed kerb cut to the first tread.
  const l=edgeZ(west,8.23),r=edgeZ(east,8.23)
  site.southCourtWalk.draw=mesh=>{
    const P=(x,z)=>pt(x,pathY(z),z)
    for(const [x,u,a,d,c,m] of strips)
      mesh.quad(P(x,d),P(u,d),P(u,a),P(x,a),c,m,[0,0,u-x,0,u-x,d-a,0,d-a])
    mesh.quad(pt(west,sole,foot),pt(east,sole,foot),pt(east,.005,r),pt(west,.005,l),0x9b806d,M.herringbone,
      [0,0,east-west,0,east-west,r-foot,0,l-foot])
  }
  site.platform(...f(axis,(r+foot)/2),east-west,foot-r,0,sole,0,0,(x,z)=>{
    const [u,v]=f.local(x,z),end=edgeZ(u,8.23)
    return v<end?-Infinity:lerp(.005,sole,(v-end)/(foot-end))
  })
}
function stairs(ctx){
  const {b,site}=ctx,random=rng(3071),w=east-west
  const s=site.platform(...f(axis,(foot+landing)/2),w,landing-foot,Math.PI,pathY(landing),sole,treads)
  site.southCourtWalk.stairs=s
  for(let j=0;j<treads;j++){
    const a=foot+j*going,z=a+going/2,h=stairY(a+going)
    b.cub(f,axis,(h-.174)/2,z,w,h+.086,going-.001,0x817766,M.concrete)
    const joints=j%3===0?[0,.194,.531,.792,1]:j%3===1?[0,.284,.645,1]:[0,.337,.812,1]
    for(let k=1;k<joints.length;k++){
      const x=west+w*(joints[k]+joints[k-1])/2,d=w*(joints[k]-joints[k-1])
      const color=[0xafa99d,0xbdb5a9,0xb1aa9f,0xaaa59c,0xb7afa5][Math.floor(random(0,5))]
      b.cub(f,x,h-.023,z-.016,d-.007,.046,going+.026,color,M.granite)
      b.cub(f,x,h-.029,a-.029,d-.01,.026,.019,0xbfb8aa,M.oldSteps)
    }
    b.near(44,()=>{
      for(let i=0;i<7;i++){
        const x=axis+random(-2.21,2.21)
        b.cub(f,x,h-.016,a-.039,random(.02,.19),random(.009,.029),.011,0x817a6e,M.rock)
      }
    })
  }
  // Splayed, irregular stone cheeks. The small wedge on the high side is
  // a repair, not a second walkable flight.
  for(let side of [-1,1]){
    const x=axis+side*w/2
    const span=side>0?.417:.293,n=side>0?5:2,shear=side>0?.64:-.545
    const high=(u,z)=>Math.min(terrace+.031,stairY(z)+.016+u*(side>0?.445:.153))
    const toWorld=(u,z,drop=0)=>pt(x+side*u,high(u,z)-drop,z-shear*u)
    // The packed stone bedding continues below the joints. Avoid a
    // hollow lip at the foot and let a player step onto the sloping side.
    const lo=foot-.13-Math.max(0,shear*n*span),hi=landing-Math.min(0,shear*n*span)
    site.platform(...f(x+side*n*span/2,(lo+hi)/2),n*span,hi-lo,0,terrace,0,0,(a,d)=>{
      const u=side*(a-f.x-x),z=d-f.z+u*shear
      return z<foot-.13||z>landing?-Infinity:high(u,z)
    })
    for(let j=0;j<treads;j++){
      const a=foot+going*j
      for(let i=0;i<n;i++){
        const v=(i%2?-.13:0)+a
        const p=(u,z,h)=>toWorld(u*span,z,h)
        b.quad(p(i,v,.039),p(i,v+going,.039),p(i+1,v+going,.039),p(i+1,v,.039),0x6a6558,M.concrete)
        if(!j){
          const bottom=p=>[p[0],-.114,p[2]]
          const q=p(i,v,.04),t=p(i+1,v,.04)
          b.quad(bottom(q),q,t,bottom(t),0x817463,M.bank)
        }
        const chipped=side>0&&(i+j*3)%9===3
        const A=p(i+.013,v+.006),B=p(i+.013,v+going),C=p(i+.986,v+going),D=p(i+.986,v+.006)
        const stone=[0x867d70,0xa19884,0xb9ae98,0xa1968a,0x958b79][Math.floor(random(0,5))]
        if(!chipped)b.quad(A,B,C,D,stone,M.cutStone)
        else{
          b.tri(A,B,D,stone,M.cutStone)
          b.tri(B,C,p(i+.956,v+.049),0x847d71,M.granite)
        }
        const base=q=>[q[0],q[1]-.136,q[2]]
        for(let [a,d] of [[A,D],[C,D],[A,B],[B,C]])b.quad(a,d,base(d),base(a),0x756853,M.rock)
      }
    }
  }
  const y=pathY(landing),g=f.sub(east-.546,landing-.437)
  b.quad(point(g,-.426,y+.012,.45),point(g,.426,y+.012,.45),point(g,.418,y-.337,-.367),point(g,-.397,y-.337,-.367),0xb99c78,M.concrete)
  // Retaining corner below the practice wall.
  const r=northWall-.649
  b.cub(f,east+.119,(y+.957)/2,r+.589,.336,y+1.198,1.195,0xada799,M.concrete)
  b.cub(f,east+1.524,(y+.957)/2,r,3.122,y+1.198,.26,0xa9a394,M.concrete)
  site.block(...f(east+.119,r+.589),.336,1.195,0,'wall',y+1.12)
  site.block(...f(east+1.524,r),3.122,.26,0,'wall',y+1.12)
}

function banks(ctx){
  const {site}=ctx,r=rng(62481)
  site.reserve(...E(-119.4,16),64,15,E.a)
  site.reserve(...f(27,-98.5),42,21,0)
  const grass=bank(ctx,-5,west,50,(x,z,v)=>{
    const fromEdge=Math.hypot(x,Math.max(0,-z-42.2))-47.84
    const cap=smooth(Math.min((x+5)/12.55,(50-v)/7.45,(47.71-x+Math.max(0,-z-72))*.7,fromEdge/6.45))
    const bed=terrace-.007+.027*Math.sin(x*.314)*Math.cos(z*.43)
    const level=lerp(bed,pathY(z)-.094,smooth((x-38.47)/10))
    const top=lerp(level,-.159,smooth((z+97)/16))
    const slope=lerp(-.081,top,clamp(v/5.38))
    return lerp(-.15,slope,cap)
  })
  const face=bank(ctx,east,81.2,16.24,(x,z,v)=>{
    const [u]=E.local(...f(x,z))
    const fade=smooth(Math.min((-60.39-u)/5.4,(81.2-x)/2.51,(16.24-v)/4.12))
    const top=Math.min(terrace-.046,-.106+fade*clamp(v/5.524)*(1.954+.11*Math.sin(x*.734)))
    const e=x-east
    // Cut back the bank alongside the steps so the stone apron is
    // continuous down to the first riser, even at the oblique street.
    const cut=stairY(z+.64*e)-.123+.435*e
    return lerp(Math.min(cut,top),top,smooth((e-1.87)/1.26))
  })
  for(let j=0;j<13;j++){
    const g=E.sub(-94.8-j*4.17,11.1+r(-.885,.75),r(0,TAU))
    if(f.local(...g())[0]>west-.3)continue
    bareTree(ctx,g,r(.946,1.235),false,false,{plane:true,y:grass(...g())-.067})
  }
  for(let i=0;i<4;i++){
    const g=E.sub(i?-86.61+i*5.49:-84.19,11.55+r(-.36,.35),r(0,TAU))
    if(f.local(...g())[0]<east+.56)continue
    bareTree(ctx,g,r(.981,1.21),false,i%2===0,{y:face(...g())-.047})
  }
  // Two winter-green crowns frame the stair head. The street trees
  // below them are taller planes with pale, flaking bark.
  for(const [x,z,w,d,height,q] of [
    [east+1.988,-126.894,3.569,3.289,4.407,face],
    [west-2.375,-122.879,3.735,3.674,5.272,grass],
    [west-1.34,-121.417,1.861,2.289,2.804,grass],
    [west-5.266,-120.197,3.56,3.61,4.055,grass]
  ]){
    const g=f.sub(x,z,.623),h=q(...g())
    topiary(ctx,g,h-.295,w,d,height,'laurel',true)
    site.pole(...g(),.203,'tree',h+height)
  }
  // Fallen leaves gather at the stone joints rather than covering the
  // centres of the treads or the access from the footway.
  const litter=rng(342)
  for(let j=0;j<234;j++){
    const x=west-litter(.81,3.904),z=litter(-126.313,-121.131)
    const g=f.sub(x,z,litter(0,TAU)),h=grass(...g())
    if(h>.04)windblown(ctx,g,h+.029,j,litter(.788,1.485))
  }
  for(let i=0;i<255;i++){
    const g=E.sub(r(-146.64,-61.22),r(8.81,13.63),r(0,TAU))
    const [x,z]=f.local(...g())
    if(x>west-.23&&x<east+.35||x>east&&z>northWall-.17)continue
    const h=(x>east?face:grass)(...g())
    if(h>-.05)windblown(ctx,g,h+.029,i,r(.896,1.554))
  }
  for(let i=0;i<630;i++){
    const s=i%2?1:-1
    const x=s>0?east+r(.14,6.35):west-r(.06,5.71)
    const z=r(edgeZ(x)+.35,s>0?northWall-.251:-114.82)
    if(s>0&&x-east<2.146&&z>foot-.64*(x-east)-.17)continue
    if(s<0&&west-x<.73&&z<landing+.512)continue
    const g=f.sub(x,z,r(0,TAU)),h=(s>0?face:grass)(...g())
    if(h<-.063)continue
    if(i%4===0)vergeTuft(ctx,g,h,r(.67,1.39))
    else windblown(ctx,g,h+.017,i,r(.49,1.166))
  }
  for(let i=0;i<153;i++){
    const j=Math.floor(r(0,treads)),x=(i%2?east:west)+(i%2?-1:1)*r(.029,.263)
    windblown(ctx,f.sub(x,foot+going*(j+r(.23,.76)),r(0,TAU)),stairY(foot+going*(j+1))+.009,i,r(.723,1.215))
  }
}
export function courtApproach(ctx){
  path(ctx)
  stairs(ctx)
  banks(ctx)
}
