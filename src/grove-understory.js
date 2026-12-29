import {M} from './mesh.js'
import {groveAxis as F,groveLine as at,vergeAt} from './grove-plan.js'
import {rng,lerp,TAU} from './math.js'
import {place} from './details.js'
import {card} from './leaves.js'
import {shadeTree} from './route-grove.js'
import {topiary} from './topiary.js'
import {groveTree} from './grove-planting.js'
import {windblown} from './roadside.js'

// Coppiced stools on the far side of the drain. Sharing a skeleton gives
// the spring shoots and the fine winter twigs the same point of attachment.
function thicket(b,id,part){
  const r=rng(id*342+46688),leaf=rng(id*834+1723)
  const step=(v,a,d,h)=>[v[0]+d*Math.cos(a),v[1]+h,v[2]+d*Math.sin(a)]
  const line=(a,c,w,W,tone)=>b.rod(a,c,w,tone,4,W,M.bark,false)
  for(let k=0;k<13;k++){
    const root=[r(-.387,.463),-.138,r(-.357,.34)],a=k*2.399+r(-.228,.326)
    const tint=[0x685542,0x76604c,0x594939,0x675947][k%4]
    const h=r(1.321,3.318),d=r(.817,1.781)
    const centre=step(root,a+.136,d*.477,h*.426),end=step(centre,a-.117,d*.526,h*.578)
    if(!part){
      line(root,centre,.039,.023,tint)
      line(centre,end,.024,.006,tint)
    }
    for(let j=0;j<6;j++){
      const t=r(.034,.984),phi=a+r(-1.99,1.911)
      const start=centre.map((v,i)=>lerp(v,end[i],t))
      const q=step(start,phi,r(.159,.729),r(.226,.847))
      const tip=step(q,phi+.221,r(.116,.312),r(.161,.519))
      const side=step(q,phi-1.763,r(.154,.417),r(.19,.337))
      if(!part){
        line(start,q,.014,.008,tint)
        line(q,tip,.008,.002,tint)
        line(q,side,.007,.003,tint)
      }else{
        const color=[0x576032,0x738c43,0x566d38,0x7c9744][j%4]
        card(b,12,...q,.931,1.241,phi,leaf(-.833,.201),color,[root[0],q[1]+.663,root[2]],a)
      }
    }
  }
}

// Irregular drifts of last season's plane leaves and sparse grass. Keep
// these in small, short-range instances rather than drawing a whole field.
function debris(b,id){
  const r=rng(12631+id*2681)
  for(let i=0;i<119;i++){
    const a=r(0,TAU),len=r(.036,.12),dx=Math.cos(a)*len,dz=Math.sin(a)*len
    const t=r(0,TAU),R=Math.sqrt(r()),x=R*Math.sin(t),z=R*Math.cos(t)*.658
    const y=r(.001,.008),c=[0xa87349,0xb69862,0x7e603c,0xb07d44,0x716238,0x775039][i%6]
    const p=(f,s,h)=>[x+dx*f-dz*s,y+h,z+dz*f+dx*s]
    for(let s of [-1,1]){
      b.tri(p(-.72,0,0),p(.174,.359*s,.004),p(0,0,.021),c,M.simple,s===1?1.13:.846)
      b.tri(p(0,0,.021),p(.174,.359*s,.004),p(.89,.021,.003),c,M.simple,s===1?.97:.829)
    }
    if(i%3===0){
      b.tri(p(0,0,0),p(.171,.083,0),p(.54,-.037,r(.055,.113)),id%2?0x928549:0xb0a261)
    }
  }
}
// The first bend has a broad drift of curled plane leaves under the trunk
// next to the hydrant. Scatter a few across the edge of the path as well.
function drifts(ctx){
  const {site}=ctx,r=rng(569834)
  for(let i=0;i<704;i++){
    const side=i%4?-1:1,d=r(9.6,23.82),width=.69+2.321*Math.sin((d-8.45)*.195)
    const v=(i%19?1.224:1.063)+width*r(0,.97),g=at(d,-side*v).sub(0,0,r(0,TAU))
    const y=site.floor(...g())
    if(y<-.119||y>-.03||site.blocked(...g(),.024)||v>1.14&&site.roadAt(...g(),.035))continue
    windblown(ctx,g,y+r(.002,.016),i,r(.44,1.174))
  }
}
export function undergrowth(ctx){
  const {site}=ctx,r=rng(20262893)
  drifts(ctx)
  for(let i=0;i<24;i++){
    const x=-63.513-i*2.065+r(-.471,.412),z=vergeAt(x)+r(4.934,5.465)+(i<6?2.29:0)
    const f=F.sub(x,z,r(0,TAU)),y=site.floor(...f()),id=i%3
    if(!site.valid(...f(),.253)||site.roadAt(...f(),.807))continue
    const k=r(.733,1.453)
    place(ctx,'grove:scrub'+id,f,y,b=>thicket(b,id,0),57,k,k,k,false)
    place(ctx,'spring-leaf-scrub'+id,f,y,b=>thicket(b,id,1),74,k,k,k,false)
  }
  // Carry broken clumps over the lip, not a continuous hedge.
  for(let i=0;i<21;i++){
    const u=-66.35-i*2.438+r(-.317,.391)
    const g=F.sub(u,vergeAt(u)+(i<4?6.42:4.169)+r(-.183,.437),.212*Math.sin(i*4.63))
    if(site.valid(...g(),.428)&&!site.roadAt(...g(),.547))
      topiary(ctx,g,site.floor(...g())-.172,r(1.782,3.614),r(1.162,1.896),r(1.035,2.18),i%4===1?'laurel':'dormant',true)
  }
  for(let i=0;i<225;i++){
    const s=i%2?1:-1,d=i<99?r(9.735,24.33):r(25.483,148.835)
    const f=at(d,s*r(1.956,i<99?3.741:4.224)).sub(0,0,r(-.187,.28)),k=r(.768,1.273),id=i%3
    if(site.roadAt(...f(),.697)||site.floor(...f())<-.117||site.floor(...f())>-.109)continue
    place(ctx,'grove:fall'+id,f,-.114,b=>debris(b,id),22,k,1,k,false)
  }
  // Low foreground bushes frame the turn into the paved square. Open
  // gaps between them retain a long view of the outdoor stair.
  for(let [i,[u,v,w,h]] of [[-185.126,15.16,2.185,1.224],[-190.923,13.683,1.671,.674],[-193.873,14.756,1.247,1.143],[-191.631,11.28,2.194,.747],
    [-193.852,12.019,1.719,1.547],[-183.568,27.372,2.47,1.83],
    [-197.83,26.522,2.134,1.19],[-202.396,26.188,2.459,1.21]].entries()){
    const g=F.sub(u,v,i*.898)
    if(!site.valid(...g(),w*.5)||site.roadAt(...g(),w*.6))continue
    topiary(ctx,g,site.floor(...g()),w,w*.847,h,i%3===1?'plum':'laurel',true)
    site.grove.hedges.push(site.pole(...g(),w*.334,'hedge',h))
  }
  groveTree(ctx,F.sub(-194.536,15.182,1.14),1.746,1.54,1)
  groveTree(ctx,F.sub(-186.772,16.684,.558),2.675,3.156,0)
  for(let [i,[x,z,h]] of [[-298.48,36.131,1.266],[-303.73,38.522,1.313],[-305.8,33.853,1.085],
    [-275.026,32.731,1.202],[-282.514,32.36,1.237],
    [-290.033,32.072,1.336],[-282.976,6.342,1.14],[-293.779,23.426,1.229],
    [-299.452,30.059,1.189],[-301.974,7.103,1.117],[-313.508,27.678,1.19],
    [-345.843,-7.863,1.097],[-321.344,-15.861,1.134],[-402.373,28.271,1.207],
    [-425.318,7.996,1.388],[-441.127,25.578,1.168]].entries()){
    const f=F.sub(x,z,i*.761)
    if(site.valid(...f(),1.216)&&!site.roadAt(...f(),.854))shadeTree(ctx,f,h,'camphor')
  }
  for(const [x,z] of [[-265.174,9.36],[-303.212,26.639],[-355.624,30.21],[-288.716,7.626]]){
    const f=F.sub(x,z,r(0,TAU))
    if(site.valid(...f(),1.673)&&!site.roadAt(...f(),1.917))groveTree(ctx,f,3.713,4.816,2)
  }
}
