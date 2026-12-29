import {M} from './mesh.js'
import {rng,smooth,clamp,TAU} from './math.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {bareTree} from './route-grove.js'
import {windblown,vergeTuft} from './roadside.js'
import {track as f} from './track-plan.js'

// The trail swings around the south end of the cabinet. Keep the two
// ends of the rise clear of both the rubber and the Ding Shan sidewalk.
function trackside(x){
  return 77.781+smooth((-x-32.841)/24.1)*4.7+smooth((-x-56.973)/8.032)*7.952
}
function berm(ctx){
  const {site,b}=ctx
  const x0=-67,z0=66.4,dx=.623,dz=.514,n=68,m=48
  const vertices=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>{
    const x=x0+dx*i,z=z0+dz*j,d=z-trackside(x)
    const rail=site.roadAt(...f(x,z),1.022)
    const rim=Math.hypot(x,z-42.2)-46.18
    const cap=smooth(Math.min(i/4,j/6,(m-j)/4,(n-i)/5,rim))
    const crest=smooth((-x-53.96)/6.41)*smooth((x+63.983)/3.275)
    const rise=.035+.015*Math.cos(.944*z+.787*x)+crest*(.697+.054*Math.sin(1.054*z+.693*x))
    const h=(rail||x<-63.428&&z>85.71)?-.14:-.147+cap*(.065+rise*(.709+.291*smooth(Math.abs(d)/1.864)))
    return {p:point(f,x,h,z),uv:[d,x]}
  }))
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const a=vertices[i][j],c=vertices[i+1][j],d=vertices[i][j+1],e=vertices[i+1][j+1]
    for(const t of [[a,d,c],[d,e,c]]){
      if(t.every(v=>v.p[1]<-.123))continue
      b.tri(...t.map(v=>v.p),0x978259,M.trackVerge,1,t.flatMap(v=>v.uv))
    }
  }
  const level=(x,z)=>{
    const u=clamp((x-f.x-x0)/dx,0,n),v=clamp((z-f.z-z0)/dz,0,m)
    const i=Math.min(n-1,Math.floor(u)),j=Math.min(m-1,Math.floor(v)),s=u-i,t=v-j
    const a=vertices[i][j].p[1],d=vertices[i][j+1].p[1],c=vertices[i+1][j].p[1],e=vertices[i+1][j+1].p[1]
    return s+t<=1?a*(1-s-t)+d*t+c*s:d*(1-s)+c*(1-t)+e*(s+t-1)
  }
  site.platform(...f(x0+n*dx/2,z0+m*dz/2),n*dx,m*dz,0,.74,0,0,level)
  // The shallow margins lie between ground zero and the base grass
  // mesh. Include those few centimetres in the player's walking height.
  const bed=site.platform(...f(-49.144,82.36),28.224,14.21,0,.74)
  bed.stack=(x,z)=>Math.max(-.116,level(x,z))
  site.southCourtWalk.berm=level
  return level
}

function hurdle(b,g){
  const frame=0xa1a9ab,rail=0xc79669
  for(let s of [-1,1]){
    const x=s*.638
    b.cub(g,x,.023,0,.048,.045,.867,frame,M.metal)
    b.cub(g,x,.519,-.329,.042,.998,.045,frame,M.metal)
    b.cub(g,x,.842,-.329,.055,.096,.053,0x929993,M.metal)
    b.rod([x,.041,.223],[x,.227,-.329],.017,frame,6)
    for(let k of [-1,1])b.cub(g,x,.028,.414*k,.054,.052,.06,0x60636a,M.matte)
    b.cub(g,x,.976,-.328,.093,.113,.061,0x667581,M.metal)
  }
  b.cub(g,0,.056,-.33,1.278,.046,.045,frame,M.metal)
  b.cub(g,0,1.024,-.329,1.396,.074,.036,rail,M.wood)
  for(let i=-2;i<=2;i++)b.cub(g,.276*i,1.021,-.329,.131,.068,.039,0xa26b44,M.paint)
}

function obstacles(ctx){
  const {site}=ctx
  site.southCourtWalk.hurdles=[]
  const r=rng(48547)
  for(let [x,z,a,n] of [[-48.157,87.094,-.044,5],[-46.131,85.594,.111,4],[-51.194,73.343,1.416,6],[-42.46,75.144,.028,4]]){
    const q=f.sub(x,z,a)
    for(let i=0;i<n;i++){
      const g=q.sub(1.492*(i-(n-1)*.5),r(-.108,.108),r(-.043,.046))
      place(ctx,'track:hurdle',g,Math.max(-.116,site.southCourtWalk.berm(...g())),hurdle,122)
      site.southCourtWalk.hurdles.push(site.block(...g(0,-.171),1.369,.529,g.a,'rail',1.063))
    }
  }
}

export function trackExit(ctx){
  const {site}=ctx,level=berm(ctx),r=rng(69983)
  site.reserve(...f(-51.279,79.447),26.107,21.566,0)
  obstacles(ctx)
  for(let [x,z] of [[-54.089,70.873],[-53.961,76.941],[-55.697,85.219],[-58.467,87.729],
    [-61.957,83.961],[-62.274,79.218],[-57.16,71.442],[-59.422,76.815],
    [-53.344,73.639],[-53.241,79.361],[-54.137,87.682],[-56.135,78.497],[-59.92,72.411]]){
    const g=f.sub(x,z,r(0,TAU))
    if(site.valid(...g(),1.137))bareTree(ctx,g,r(1.109,1.376),false,false,{y:level(...g())-.064})
  }
}

// Place fine roots after both rows of old street trees have been made.
// Every fork follows the raised bank instead of penetrating the path.
export function trackLitter(ctx){
  const {site,b}=ctx,level=site.southCourtWalk.berm,r=rng(35927)
  const h=(x,z)=>Math.max(-.116,level(...f(x,z)))
  b.near(43,()=>{
    for(const tree of site.objects){
      if(tree.kind!=='tree')continue
      const [x,z]=f.local(tree.x,tree.z)
      if(x<-65.1||x>-52.717||z<68||z>90)continue
      for(let j=0;j<6;j++){
        const a=j*TAU/6+r(-.26,.26),len=r(.861,2.022)
        const p=(u,w=0)=>{
          const k=u*len,bend=Math.sin(5*u)*.069+w
          const X=x+Math.cos(a)*k-Math.sin(a)*bend,Z=z+Math.sin(a)*k+Math.cos(a)*bend
          return point(f,X,h(X,Z)+.021*(1-u),Z)
        }
        for(let k=0;k<5;k++)b.rod(p(k/5),p((k+1)/5),.064-.011*k,0x796249,6,.055-.011*k,M.bark,false)
        b.rod(p(.44),p(.716,.211),.028,0x78664f,5,.007,M.bark,false)
      }
    }
  })
  for(let i=0;i<1646;i++){
    const x=r(-64.63,-36.2),z=r(68.1,90.31)
    if(Math.hypot(x,z-42.2)<47.723||x<-63.33&&z>85.77)continue
    if(Math.abs(z-trackside(x))<.8&&r()<.84)continue
    const g=f.sub(x,z,r(0,TAU))
    windblown(ctx,g,h(x,z)+.012,i,r(.954,1.714))
    if(i%4===0&&Math.abs(z-trackside(x))>1.461)vergeTuft(ctx,g,h(x,z),r(.611,1.376))
  }
}
