import {groveAxis as F} from './grove-plan.js'
import {M} from './mesh.js'
import {TAU,rng,lerp,middle,dist} from './math.js'
import {sweep} from './spline.js'
import {place} from './details.js'
import {card} from './leaves.js'
import {groveTree} from './grove-planting.js'
import {groveHedge} from './grove-court.js'

const span=3.678,n=10,L=span*n,D=3.68
const cross=-336.572,centre=F.sub(cross,4.494)

// The walk through the vines leads back to the rear service entrance,
// leaving both tree rows and the two halves of the car lay-by separate.
export function trellisPath(site){
  const path=(p,q,w)=>{
    const g=middle(p,q),l=dist(p,q)
    const pad=site.plaza(...g(),l,w,g.a,'slab')
    pad.draw=b=>b.floor(g.x,-.047,g.z,l,w,0xbfb8a5,g.a,M.roadSlab)
    pad.motors=true
  }
  path(centre(-L/2-.746,0),centre(L/2+1.859,0),3.052)
  path(F(cross,14.689),F(cross,-8.26),2.174)
  path(F(cross,-7.6),F(-348.955,-25.663),2.189)
  site.reserve(...F(-335.247,-5.486),51.365,35.074,F.a)
}

function trunk(b,id){
  const r=rng(1204+64*id)
  for(let j=0;j<3;j++){
    const a=r(0,TAU),s=j===0?.043:.023
    const p=[]
    for(let i=0;i<=18;i++){
      const t=i/18,d=.183+Math.cos(t*12.89)*.043,k=a+12.294*t
      p.push([d*Math.sin(k),-.132+3.423*t,.073+d*Math.cos(k)])
    }
    sweep(b,p,p.map((_,i)=>s*(1.181-i*.0332)),j===0?0x56402e:0x644936,M.vine,6)
  }
}

function vine(b,id,part){
  const r=rng(1836+id*574),tips=rng(9551+id*77)
  const tone=[0x675545,0x59473c,0x785f48,0x654733]
  const wood=part===0,twigs=part===1,leaves=part===2
  for(let i=0;i<39;i++){
    const s=i%2?1:-1,t=(i+.5)/39
    const x=(t-.5)*span+r(-.16,.216),Z=s*r(1.938,2.637)
    const a=r(-.971,1.229),sag=r(.155,1.462),color=tone[(i+id)%4]
    const knot=u=>[x+a*(1-u)+.158*Math.sin(11*u+i),
      3.515+Math.sin(Math.PI*u)*.274+.239*Math.sin(5.27*u+i*2.211)-sag*u**7,Z*u]
    const path=Array.from({length:10},(_,k)=>knot(k/9))
    if(wood)sweep(b,path,path.map((_,k)=>.034-.00277*k),color,M.vine,4)
    for(let k=3;k<10;k++){
      const p=path[k],v=k/9
      const len=tips(.193,.536),a=tips(0,TAU)
      const mid=[p[0]+len*Math.cos(a)*.532,p[1]+tips(-.184,.247),p[2]+len*Math.sin(a)*.589]
      const q=[mid[0]+len*Math.cos(a+.523),mid[1]+tips(-.27,.181),mid[2]+len*Math.sin(a+.523)]
      const end=[p[0]+.247*Math.cos(a-1.621),p[1]-.179,p[2]+.216*Math.sin(a-1.621)]
      if(twigs){
        b.rod(p,mid,.012,color,4,.008,M.vine,false)
        b.rod(mid,q,.009,color,3,.004,M.vine,false)
        b.rod(mid,end,.012,color,3,.003,M.vine,false)
        if(k>6){
          const v=[q[0]-.377*Math.cos(a-1.7),q[1]-.269,q[2]+.326*Math.cos(a)]
          b.rod(q,v,.01,color,3,.006,M.vine,false)
          b.rod(v,[v[0]+.193,v[1]-.25,v[2]-.049],.007,color,3,.002,M.vine,false)
        }
      }
      if(leaves&&k%2===1){
        card(b,12,...mid,.916,.698,a,-.693+v*.868,[0x45602c,0x759037,0x537133][(k+i)%3],
          [mid[0],mid[1]+.431,mid[2]*.73],a*.26,.056)
      }
    }
  }
}

// Winter cherries branch low over the clipped hedge. Use the very same
// forks to support open summer crowns when the season changes.
function cherry(b,id,part){
  const r=rng(14667+id*653),sprig=rng(5567+id*38),tone=0x584639
  const off=(p,a,len,h)=>[p[0]+Math.cos(a)*len,p[1]+h,p[2]+Math.sin(a)*len]
  const fork=[r(-.156,.146),1.594,r(-.119,.092)],shoulder=fork.map(c=>.697*c)
  if(!part){
    b.rod([0,-.177,0],shoulder,.123,0xe8e2d1,9,.086,M.limewash)
    b.rod(shoulder,fork,.089,tone,8,.075,M.bark)
  }
  for(let j=0;j<7;j++){
    const a=2.399*j+r(-.326,.226),h=r(.896,1.672),d=r(.572,1.454)
    const elbow=off(fork,a,d*.461,h*.689),tip=off(elbow,a+.271,d*.536,h*.319)
    if(!part)sweep(b,[fork,elbow,tip],[.045,.032,.019],tone,M.bark,6)
    for(let k=0;k<6;k++){
      const t=r(.077,.961),a1=a+r(-1.274,1.334)
      const start=tip.map((p,j)=>lerp(elbow[j],p,t))
      const p=off(start,a1,r(.17,.559),r(.414,.953))
      const q=off(p,a1+.355,r(.098,.521),r(.307,.747))
      if(!part){
        b.rod(start,p,.022,tone,5,.014,M.bark,false)
        b.rod(p,q,.014,tone,4,.006,M.bark,false)
      }else if(part===1){
        for(let i=0;i<5;i++){
          const v=sprig(.05,.981),A=a1+sprig(-1.763,1.474),root=p.map((x,j)=>lerp(x,q[j],v))
          const mid=off(root,A,sprig(.131,.53),sprig(.158,.472)),end=off(mid,A-.49,.152,sprig(.114,.321))
          b.rod(root,mid,.008,tone,4,.005,M.bark,false)
          b.rod(mid,end,.005,tone,3,.0017,M.bark,false)
          b.rod(mid,off(mid,A+1.458,.157,.191),.004,tone,3,.0012,M.bark,false)
        }
      }else{
        card(b,1,...q,1.265,1.099,a1,-.471,k%2?0x648330:0x75992f,[0,3.54,0],a*.64,.114)
        card(b,4,...p,.978,1.127,a1+1.75,.087,0x507532,[0,3.48,0],a1,.061)
      }
    }
  }
}
export function cherryTree(ctx,g,size,id,y=ctx.site.floor(...g())){
  const n=id%3
  for(const [mode,key,range] of [[0,'grove:cherry',144],[1,'grove:twig',68],[2,'spring-leaf-cherry',145]]){
    place(ctx,key+n,g,y,b=>cherry(b,n,mode),range,size,size,size,mode!==1)
  }
  return ctx.site.pole(...g(),.127*size,'tree',y+4.98*size)
}
export function trellis(ctx){
  const {site,b}=ctx,g=centre,S=site.grove,r=rng(18018)
  S.pergola={frame:g,columns:[],path:cross}
  const foot=-.116,cap=0x9c927d
  for(let s of [-1,1]){
    b.cub(g,0,2.998,s*D*.5,L+.913,.259,.251,cap,M.concrete)
    for(let i=0;i<=n;i++){
      const u=(i-n/2)*span,v=s*D*.5
      if(i===n/2)continue
      b.cub(g,u,1.476,v,.257,3.249,.278,0xb2a796,M.concrete)
      b.cub(g,u,.139,v,.423,.526,.422,0x938875,M.granite)
      b.cub(g,u,2.818,v,.437,.162,.437,cap,M.curb)
      const f=g.sub(u,v,s<0?Math.PI:0)
      place(ctx,'grove:trunk'+i%2,f,foot,b=>trunk(b,i%2),109)
      S.pergola.columns.push(site.block(...f(),.498,.527,f.a,'column',3.241))
    }
    for(let i=-4;i<=4;i++)if(i!==0&&(s>0||i> -4)){
      const x=i*4.443+r(-.186,.196),f=g.sub(x,5.971*s,r(0,TAU))
      cherryTree(ctx,f,r(.778,.967),i+5)
    }
    for(const u of [-1,1]){
      const width=u===-1&&s===-1?15.484:16.717
      groveHedge(ctx,g.sub((width/2+1.483)*u,s*3.623),width,.989,.746,'laurel')
    }
  }
  // A longer clear span over the perpendicular path at the middle bay.
  for(let i=-30;i<=30;i++)b.cub(g,i*span/6,3.178,0,.131,.156,D+.925,0x8f826b,M.wood)
  for(let i=0;i<n;i++){
    const f=g.sub(span*(i-(n-1)/2),0,i%2?Math.PI:0),id=i%3
    for(let [part,key,range] of [[0,'grove:vine',119],[1,'grove:tendrils',49],[2,'spring-leaf-trellis',129]]){
      place(ctx,key+id,f,foot,b=>vine(b,id,part),range,1,1,1,part!==1)
    }
  }
  site.block(...g(),L+.229,D+.625,g.a,'canopy',3.619,2.852)
  for(let i of [-1,1]){
    groveTree(ctx,g.sub(i*12.217,-8.267),3.172,4.55,1)
    groveTree(ctx,g.sub(i*7.036,-11.442),3.413,5.49,2)
  }
  groveTree(ctx,F.sub(-311.419,6.317),4.576,4.917,2)
  groveTree(ctx,F.sub(-320.697,-4.291),3.641,4.451,0)
}
