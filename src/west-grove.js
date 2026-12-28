import {rng,dist,middle,TAU} from './math.js'
import {place} from './details.js'
import {M} from './mesh.js'
import {shadeTree,bareTree} from './route-grove.js'
import {border,topiary} from './topiary.js'
import {point} from './route-facade.js'
import {waste} from './route-signs.js'
import {shelterDetail,treeGuys,siteCorner} from './west-shelter.js'
import {restingCycle} from './shared-cycles.js'

function slope(ctx){
  const {b,site}=ctx,{west}=site.westRide
  const r=rng(365522)
  const spans=west.cuts(192,447.6)
  const ends=d=>[9.241+.344*Math.sin(d*.357),19.458+1.842*Math.sin(d*.085)]
  const p=(d,v)=>[...west(d,-v)(),v-9.111,d]
  const sample=(d,v,dy)=>{
    const [x,z]=west(d,-v)()
    return [x,site.elevation(x,z)-.115+dy,z]
  }
  // Clip onto the very same triangles as the planted hill. Its entire toe
  // lies beyond the pavement including the widened parking pockets.
  for(let k=1;k<spans.length;k++){
    const a=spans[k-1],n=Math.ceil((spans[k]-a)/3.2),l=(spans[k]-a)/n
    for(let j=0;j<n;j++){
      const u=a+l*j,v=u+l
      const [ia,oa]=ends(u),[ib,ob]=ends(v)
      site.land.drape([p(u,oa),p(u,ia),p(v,ib),p(v,ob)],-.082,
        (a,q,c,uv)=>b.tri(a,q,c,0x5a9cbb,M.slopeMesh,1,uv))
    }
  }
  // Tension a few of the retaining cords over the net. Stone weights
  // along the foot of the bank leave the drainage channel visible.
  for(let d=193;d<446;d+=6.992){
    const [a,c]=ends(d)
    let p=sample(d,a,.057)
    b.near(92,()=>{
      for(let j=1;j<=12;j++){
        const v=a+(c-a)*j/12
        const q=sample(d,v,.066)
        b.rod(p,q,.014,0x445153,5,.013,M.metal,false)
        if(j===6||j===11)b.ball(...q,.063,.052,.057,0x85898a,7,4,M.metal)
        p=q
      }
    })
    for(let j=0;j<5;j++){
      const u=d+j*1.231+r(-.14,.21),m=sample(u,ends(u)[0],.038)
      b.ball(...m,r(.129,.38),r(.078,.21),r(.227,.458),r()>.49?0x72685c:0x928470,7,4,M.bank)
    }
  }
  for(let d=197;d<450;d+=7.46){
    const g=west(d,-22.132+r(-1.113,1.248))
    if(site.clear(...g(),1.13))shadeTree(ctx,g,r(.91,1.314),r()<.47?'cedar':'camphor')
  }
}

function hoarding(b,f){
  b.cub(f,0,1.396,0,3.206,2.792,.126,0xe1e1d8,M.panel)
  b.cub(f,0,2.77,0,3.281,.118,.159,0x465c6b,M.metal)
  b.cub(f,-1.602,1.421,0,.137,2.891,.217,0x516275,M.metal)
  b.cub(f,0,.368,.062,3.271,.491,.177,0x3d4c60,M.metal)
  b.cub(f,0,.066,.027,3.273,.246,.312,0x979997,M.bank)
  for(let i=0;i<8;i++){
    const x=i*.4-1.397
    b.quad(point(f,x-.196,.167,.155),point(f,x-.01,.167,.155),
      point(f,x+.16,.554,.155),point(f,x-.031,.554,.155),0xe4b052,M.paint)
  }
  for(let j=0;j<2;j++)b.cub(f,0,1.316+j*.671,.074,3.163,.028,.027,0xc8cccc,M.metal)
}
function works(ctx){
  const {b,site}=ctx,{west}=site.westRide
  siteCorner(ctx,hoarding)
  for(const [a,z] of [[604.804,695.532],[709.353,735.283],[753.178,785.185]]){
    const divs=Math.ceil((z-a)/3.2)
    for(let i=0;i<divs;i++){
      const p=west(a+(z-a)*i/divs,-10.258),q=west(a+(z-a)*(i+1)/divs,-10.258)
      const g=middle(p(),q()),w=dist(p(),q())
      if(site.roadAt(...g(),1.972)||!site.valid(...g(),.513))continue
      place(ctx,'west:hoard',g,-.089,hoarding,159,w/3.2,1,1)
      site.block(...g(),w,.263,g.a,'wall',2.776)
    }
  }
  const gate=west(702.019,-10.421)
  if(site.valid(...gate(),2.14)&&!site.roadAt(...gate(),5.274)){
    b.cub(gate,0,1.397,0,12.933,3.024,.145,0x3e6dad,M.panel)
    site.block(...gate(),12.933,.191,gate.a,'wall',3.07)
    for(let i=-17;i<=17;i++)b.cub(gate,i*.368,1.446,.078,.039,2.858,.047,0x366198,M.metal)
    b.cub(gate,0,2.911,0,13.081,.091,.211,0x365685,M.metal)
    for(let s of [-1,1]){
      b.cub(gate,s*5.944,1.494,.174,.903,.617,.04,0xf5f0d8,M.panel)
      b.label(gate,s*5.944,1.495,.201,.769,.293,'施工',0xb44432,{size:25})
    }
  }
}
function planterRun(ctx,at,t0,t1,v,width,height,kind){
  const {site}=ctx
  const n=Math.ceil((t1-t0)/4.71),spans=[]
  for(let i=0;i<n;i++){
    const a=t0+(t1-t0)*i/n,c=t0+(t1-t0)*(i+1)/n
    const p=at(a,v),q=at(c,v)
    if([p,at((a+c)/2,v),q].some(f=>site.roadAt(...f(),width*.55)||!site.valid(...f(),width*.69)))continue
    spans.push([p(),q()])
  }
  for(const [p,q] of spans)border(ctx,p,q,-.104,width,height,kind)
}

export function westGrove(ctx){
  const {site}=ctx,W=site.westRide,{west,wend,feng,north,ring}=W,r=rng(5719253)
  slope(ctx)
  shelterDetail(ctx)
  works(ctx)
  for(const [a,c,v] of [[43.172,98.311,-10.37],[123.132,189.23,-10.37],[136,171,10.896]])planterRun(ctx,wend,a,c,v,1.254,.969,'laurel')
  for(const [a,c,v] of [[25.171,77.81,9.557],[31,114,-9.707],[125.3,164,-9.638],[477,503,-9.787],
    [86,112,12.137],[827.5,856,9.832],[1123.614,1132.193,9.948]])planterRun(ctx,west,a,c,v,1.268,1.036,'privet')
  for(let j=0;j<42;j++){
    const g=ring(360*j/42,9.39)
    topiary(ctx,g,.291,1.522,1.276,.639,'redtip')
    if(j%3===0)topiary(ctx,ring(360*j/42,7.921),.302,1.825,1.828,r(.922,1.23),'laurel',true)
  }
  const pit=(g,h,sp)=>{
    const [x,z]=g()
    const paved=site.floor(x,z)>-.114
    if(!site.valid(x,z,.821)||site.covered(x,z,.738))return
    shadeTree(ctx,g,h,sp,paved)
    W.trees.push(g)
  }
  for(let [at,len] of [[west,1198.664],[wend,199.07],[feng,276.44],[north,231.67]]){
    for(let side of [-1,1]){
      for(let d=side>0?28.121:33.7;d<len;d+=r(7.329,8.931)){
        const q=at.road,inner=q.width*.5,edge=inner+q.walk
        const lip=at(d,side*inner)
        const recess=q.recess(...lip(),side*(at===wend?-1:1))
        const front=at===west&&d<462&&side>0&&W.entrances.some(o=>Math.abs(o.f.z-lip.z)<3.93)
        if(at===west&&side>0&&d>799&&d<809)continue
        if(front||at===west&&side>0&&d>527&&d<541)continue
        if(at===west&&side<0&&d>940&&d<984)continue
        if(at===west&&side<0&&d>815&&d<1095&&Math.floor(d/9)%4!==1)continue
        if(at===west&&side>0&&d>1174)continue
        if(at===north&&side<0&&d>76&&d<111)continue
        if(at===west&&side>0&&d>488&&d<713&&Math.floor(d/9)%2===1&&(d<545||d>680))continue
        let off=recess<.1?inner+.493:edge+.181
        if(at===west&&side>0&&d>456&&d<653)off=d>543?inner+.723:edge+.449
        if(at===west&&side<0&&d>536&&d<630)off=inner+.713
        if(at===feng&&side===1&&d>154)continue
        if(at===feng&&side===1&&d<150)off=edge+1.346
        const g=at(at===north&&side<0&&d>154&&d<158?d+2.364:d,side*off)
        if(site.roadAt(...g(),1.33,q)||q.crossings?.some(f=>Math.abs(f.local(...g())[1])<3.13))continue
        if(site.floor(...g())<.032&&off<edge)continue
        pit(g,at===wend?r(1.229,1.482):at===west&&side>0&&d>500&&d<730?r(.83,.981):r(1.12,1.397),'camphor')
      }
    }
  }
  for(let side of [-1,1])for(let d=30;d<171;d+=r(8.3,12.3)){
    const f=wend(d,side*r(14.7,18.28))
    if(site.clear(...f(),.838))pit(f,r(.776,1.121),side>0?'camphor':'plane')
  }
  for(const g of W.trees){
    if(g.z> -536||g.z< -622||g.x> -212)continue
    const d=west.project(...g())
    if([546,571,596,615].some(t=>Math.abs(t-d)<4.85))treeGuys(ctx,g)
  }
  W.bins=[]
  const recycle=(at,d,v)=>{
    const g=[0,-1.72,1.75,-2.641].map(j=>at(d+j,v).sub(0,0,Math.PI)).find(p=>
      !site.roadAt(...p(),.911,at.road)&&site.valid(...p(),.745)&&
      !W.trees.some(q=>dist(q(),p())<1.186))
    if(!g)return
    const y=site.floor(...g())
    place(ctx,'road-recycling',g,y,waste,94)
    W.bins.push(site.block(...g(),1.209,.487,g.a,'prop',y+1.204))
  }
  for(let d of [57,81,114.997,142.321,186,202,270,321,368,403.52,423,459,507,556,681,754,910,1048,1168])recycle(west,d,8.55)
  recycle(west,243.976,7.908)
  recycle(west,40.116,7.499)
  recycle(west,599.33,-5.72)
  recycle(wend,131.974,8.183)
  recycle(north,35.047,8.127)
  // In the opening between the two ranks of orange bicycles. Keep the
  // footway and crossing free even with the bike lying on its side.
  W.fallen=restingCycle(ctx,west(239.583,9.54),-.046)
  // Parallel winter trunks opposite the sports hall on Dingshan North.
  for(let j=0;j<8;j++)for(let d=21.841;d<111;d+=5.327){
    const g=north(d+r(-.55,.58),12.704+4.373*j+r(-.489,.53))
    if(site.clear(...g(),1.416))bareTree(ctx,g.sub(0,0,r(0,TAU)),r(.81,1.217))
  }
  planterRun(ctx,north,29.817,70.123,9.148,1.388,.707,'redtip')
  for(let d=33;d<170;d+=r(3.171,5.64)){
    const g=west(d,-14.052+r(-.479,.596))
    if(site.clear(...g(),1.101))pit(g,r(.675,1.222),'cedar')
  }
  for(let j=0;j<53;j++){
    const g=west(r(500,721),r(21.614,46.77))
    if(!site.clear(...g(),2.046)||g.z> -625)continue
    bareTree(ctx,g.sub(0,0,r(0,TAU)),r(.716,1.158),true)
  }
}
