import {M} from './mesh.js'
import {point as localPoint} from './route-facade.js'
import {TAU,frame,rng,lerp,dist,middle} from './math.js'
import {place} from './details.js'
import {card} from './leaves.js'
import {sweep} from './spline.js'
import {border,topiary} from './topiary.js'
import {canteenVerge} from './canteen-verge.js'
import {routeLamp} from './route-light.js'

const blades=[0x314924,0x415926,0x608039,0x6b8938,0x84a742]
// Jointed bamboo. The lowest metre of the culms is left open, the upper
// branches bend outwards and the long narrow blades hang in little fans.
function bamboo(b,seed,detail){
  const r=rng(7455+seed*81),shape=rng(776*seed+871)
  for(let k=0;k<5;k++){
    const x=r(-.671,.655),z=r(-.6,.63),h=r(6.42,9.033)
    const ax=r(-1.62,1.62),az=r(-1.381,1.116),D=r(.032,.054)
    const at=t=>[x+ax*t**1.48,h*t,z+az*t**1.395]
    const radius=t=>D*(1-.775*t*t)
    if(!detail){
      const n=9,points=Array.from({length:n+1},(_,i)=>at(i/n))
      sweep(b,points,points.map((_,j)=>radius(j/n)),k%2?0x72814c:0x576235,M.wood,6)
    }else for(let j=1;j<17;j++){
      const t=j/17
      b.rod(at(t),at(t+.0022),radius(t)*1.123,0x999566,7,radius(t)*1.156,M.matte,false)
      b.rod(at(t-.0008),at(t),radius(t)*1.118,0x464b29,7,radius(t)*1.122,M.matte,false)
    }
    for(let j=0;j<13;j++){
      const t=.376+j*.05,a=j*2.391+k*1.31+r(-.52,.52)
      const p=at(t),d=r(.471,1.27)*(1-.296*t)
      const q=[p[0]+Math.sin(a)*d,p[1]+r(.346,.786),p[2]+Math.cos(a)*d]
      const col=blades[Math.floor(r(0,3))+(j>5?1:0)]
      if(!detail){
        b.rod(p,q,.014,0x51552c,4,.005,0,false)
        card(b,8,q[0],q[1],q[2],1.536,1.487,a+.53,.066,col,p,a*.69)
        card(b,1,q[0],q[1]-.226,q[2],1.668,1.627,a-.81,.38,col,p,a*.411)
      }else if(j<7)for(let v=0;v<9;v++){
        const t=shape(.43,1),k=a+shape(-1.34,1.34)
        const x=lerp(p[0],q[0],t),z=lerp(p[2],q[2],t),y=lerp(p[1],q[1],t)
        const l=shape(.147,.353),bend=shape(-.12,.26)
        const point=(s,w,h)=>[x+Math.sin(k)*s+Math.cos(k)*w,y+h,z+Math.cos(k)*s-Math.sin(k)*w]
        const knee=point(l*.381,0,bend*.41+.034),tip=point(l,0,bend-.103)
        const tone=blades[Math.floor(shape(1,5))]
        for(const side of [-1,1]){
          const edge=point(l*.44,side*shape(.011,.024),bend*.421+.028)
          b.tri([x,y,z],knee,edge,tone,M.shoot)
          b.tri(knee,edge,tip,tone,M.shoot,side>0?1:.82)
        }
      }
    }
  }
}

function banks(ctx){
  const {b,site}=ctx,{bridge,south}=site.southRide,r=rng(4342)
  const grove=(d,v)=>{
    const f=bridge(d,v).sub(0,0,r(0,TAU)),s=r(.855,1.13),h=r(.77,1.11)
    if(!site.valid(...f(),1.41)||site.roadAt(...f(),.812))return
    const key=Math.floor(r(0,3))
    place(ctx,'culms-'+key,f,-.12,b=>bamboo(b,key,false),162,s,h,s)
    place(ctx,'bamboo-leaves-'+key,f,-.12,b=>bamboo(b,key,true),23,s,h,s,false)
    site.pole(...f(),.69*s,'thicket',8*h)
    site.reserve(...f(),2.32,2.32,f.a).meadow=true
  }
  for(let j=0;j<4;j++)for(let d=37.916;d<80-j*6.77;d+=1.859)
    grove(d+r(-.43,.43),11.72+j*1.72+r(-.37,.37))
  for(let t of [39,41,43])for(let v=18.89;v<26.9;v+=2.35)grove(t,v)
  for(const [a,q] of [[37.7,49.2],[49.2,61.9],[61.9,74.6]])
    border(ctx,bridge(a,10.175)(),bridge(q,10.175)(),-.101,1.31,1.256,'laurel')
  border(ctx,south(7.65,-6.98)(),south(25.28,-7.11)(),-.096,1.046,1.153,'laurel')
  // The willows begin past the end of the drum's white south facade.
  for(const [d,v,s,kind] of [[77.79,-11.314,1.107,'willow'],[84.38,-10.518,.937,'camphor'],
    [183,-13.9,.97,'willow']]){
    const g=bridge(d,v)
    if(site.valid(...g(),.735)&&!site.roadAt(...g()))site.southRide.trees.push([g.x,g.z,s,kind])
  }
  // Painted stone spheres on the edge of the round-building forecourt.
  const coats=[0xe3dc6c,0x92c7d4,0xf5f3ed,0xc7d5e1,0x60acda,0xdee6d6,0x38434c,0xbde0d2,0x81b4e3]
  for(let j=0;j<coats.length;j++){
    const g=bridge(20.21+j*2.214,-9.896),y=site.floor(...g())
    if(!site.valid(...g(),.42)||site.roadAt(...g(),.203))continue
    const [x,z]=g()
    b.post(x,z,y-.089,y+.076,.287,0x939b93,16,.241,M.granite)
    b.ball(x,y+.318,z,.277,.272,.277,coats[j],24,14,M.paint)
    b.near(42,()=>{
      for(let k=0;k<5;k++){
        const a=k*TAU/5+.38*j
        const point=(a,t)=>[x+Math.sin(a)*.279*Math.cos(t),y+.318+.274*Math.sin(t),z+Math.cos(a)*.279*Math.cos(t)]
        for(let w=0;w<7;w++){
          const l=a+w*.152,p=l+.154
          const t=l=>.13+.23*Math.sin(3*l+j)
          b.quad(point(l,t(l)),point(p,t(p)),point(p,t(p)+.204),point(l,t(l)+.204),
            j===2||j===3?0x3885ac:0xe8f0e8,M.paint)
        }
      }
    })
    site.pole(x,z,.281,'prop',.601)
  }
}

// Dormant trees behind the clipped hedges, and the espalier-like trees in
// front of the canteen. Keep the twig forks connected across detail ranges.
function treeStem(r,id,small,lean){
  const h=small?1.963:9.51,top=[r(-.41,.32),h,r(-.31,.42)]
  if(lean)top[0]+=[-.371,.437,.933,-1.185][id]
  const point=t=>[top[0]*t+.061*Math.sin(t*8),h*t,top[2]*t+.087*Math.sin(t*6)]
  return {h,point}
}

const springTones=[0x577d26,0x739439,0x617e27,0x87a93d,0x759b31,0x628a36]
const gardenTones=[0x548243,0x79a448,0x406e32,0x497c31,0x8caf46,0x548738]

// Reuse the same branch stations for the close twigs and growing tips.
// A separate random stream for leaves keeps the wood identical in both seasons.
function avenueTree(b,id,part,small,lean=false,sleeve=false,plane=false){
  const timber=part==='wood',spray=part==='leaves',leaf=rng(13227+684*id)
  const r=rng(id*366+224),twig=rng(id*95+561)
  const {h,point}=treeStem(r,id,small,lean)
  const wood=small?0x574638:lean?[0x5e554a,0x756b5f,0x68625a,0x594e42][id]:0x8c8370
  const collar=small?.113:.149,stem=(small?1.039:1.23)/h
  const limb=(p,q,R,rt,segments,paint=wood,m=M.bark)=>{
    if(timber)b.rod(p,q,R,paint,segments,rt,m,false)
  }
  const knots=Array.from({length:7},(_,j)=>point(lerp(stem,1,j/6)))
  const between=(p,q,u)=>p.map((v,i)=>lerp(v,q[i],u))
  const leader=u=>{
    const t=6*(u-stem)/(1-stem),j=Math.max(0,Math.min(5,Math.floor(t)))
    return between(knots[j],knots[j+1],t-j)
  }
  if(timber){
    const base=[[0,-.247,0],[0,.079,0],between([0,0,0],knots[0],.451),knots[0]]
    sweep(b,base,[1.461,1.255,1.099,1].map(x=>x*collar),sleeve?0x467491:0xede6d9,sleeve?M.canvas:M.limewash,10)
    if(sleeve)for(const t of [.27,.89,.967]){
      const a=between(base[1],knots[0],t-.014),c=between(base[1],knots[0],t+.014)
      b.rod(a,c,collar*(1.31-.24*t),0x36505d,10,collar*(1.31-.24*t),M.metal)
    }
    sweep(b,knots,knots.map((v,j)=>collar*(1-j*.146)),plane?0xe9deca:wood,plane?M.planeBark:M.bark,plane?11:7)
  }
  const polar=(p,a,l,y)=>[p[0]+Math.cos(a)*l,p[1]+y,p[2]+Math.sin(a)*l]
  for(let j=0;j<(small?8:16);j++){
    const a=2.398*j+r(-.32,.32),d=small?r(.971,1.913):r(.571,1.612)
    const start=leader(small?r(.538,.973):r(.46,.983))
    const y=small?r(.851,1.87):r(1.862,3.416)
    const joint=polar(start,a-.26,d*.288,y*.444)
    const tip=polar(joint,a,d*.724,y*.559)
    if(timber)sweep(b,[start,joint,tip],small?[.069,.043,.011]:[.053,.04,.012],plane?0xcac0ae:wood,plane?M.planeBark:M.bark,5)
    for(let k=0;k<5;k++){
      // Interpolate all three coordinates at ONE station on the parent.
      const p=k===4?tip:between(joint,tip,r(.008,.887))
      const theta=a+r(-1.642,1.642)
      const q=polar(p,theta,r(.234,.874),r(.242,1.081))
      limb(p,q,.018,.006,4)
      if(timber)continue
      if(spray){
        // One folded fan at the end of the limb, thinner side shoots
        // between the forks. Leave the lower trunk and bicycle lane open.
        const terminal=k===4,palette=small?gardenTones:springTones
        const w=leaf(.82,1.17)*(terminal?1.974:1.454)*(small?.754:1)
        const tint=palette[(j+id+2*k)%palette.length]
        const centre=between(p,q,.918)
        const orient=theta+leaf(-.791,.756)
        const above=Math.max(centre[1]+.177,small?2.85:5.12)
        const base=[joint[0]*.55,above-.536,joint[2]*.55]
        card(b,k===2?14:1,centre[0],above,centre[2],w,w*leaf(.884,1.287),
          orient,leaf(-.718,.231),tint,base,leaf(-.726,.728),terminal?w*.152:0)
        if(terminal||k===1){
          const dir=orient+1.381,side=polar(centre,dir,w*.136,0)
          card(b,1,side[0],above-.128,side[2],w*1.168,w*.909,dir,leaf(.568,1.379),
            palette[(j+2*k+2)%palette.length],base,leaf(-.9,.98))
        }
        continue
      }
      for(let v=0;v<4;v++){
        const root=between(p,q,twig(.38,1))
        const end=polar(root,theta+twig(-1.56,1.64),twig(.111,.439),twig(.134,.518))
        b.rod(root,end,.0069,wood,3,.002,M.bark,false)
      }
    }
  }
}
export function bareTree(ctx,f,height,small=false,lean=false,planting=null){
  const r=Math.abs(Math.floor((f.x+f.z)*131))%4,y=planting?.y??ctx.site.floor(...f())
  const sleeve=!!planting?.sleeve,plane=!!planting?.plane
  const id=(plane?'bare-plane-':sleeve?'arena-wrapped-':small?'orchard-':lean?'bare-poplar-lean-':'bare-poplar-')+r
  place(ctx,id,f,y,b=>avenueTree(b,r,'wood',small,lean,sleeve,plane),small?122:173,height,height,height)
  place(ctx,id+'-twig',f,y,b=>avenueTree(b,r,'twigs',small,lean),small?46:63,height,height,height,false)
  place(ctx,'spring-leaf-'+id,f,y,b=>avenueTree(b,r,'leaves',small,lean),small?122:173,height,height,height)
  if(!planting?.enclosed)ctx.site.pole(...f(),(small?.121:.171)*height,'tree',y+(small?5:12)*height)
  if(sleeve){
    const {h,point}=treeStem(rng(r*366+224),r,small,lean)
    const [u,v,w]=point(1.039/h)
    return localPoint(f,u*height,y+v*height,w*height)
  }
}

function treePit(b,f){
  b.floor(0,.004,0,1.132,.837,0x736247,0,M.gravel)
  for(const s of [-1,1]){
    b.cub(f,s*.547,.012,0,.055,.031,.848,0x9b9689,M.rock)
    b.cub(f,0,.012,s*.41,1.053,.031,.058,0x9b9689,M.rock)
  }
}

export function shadeTree(ctx,g,height,species='camphor',paved=false){
  const {site}=ctx
  if(!site.valid(...g(),.613)||site.covered(...g(),1.21))return
  if(paved)place(ctx,'camphor-pit',g,site.floor(...g()),treePit,79,1,1,1,false)
  site.southRide.trees.push([g.x,g.z,height,species])
}

function rotary(ctx){
  const {site}=ctx,{ring,bridge,east}=site.southRide,r=rng(5842)
  // Broad sight lines across the traffic island. Its plum fringe is just
  // beneath the eye line, opening onto a sunlit, gently crowned lawn.
  for(let j=0;j<42;j++){
    const f=ring(j*360/42,9.472)
    topiary(ctx,f,.26,1.503,1.317,.631,'plum')
  }
  for(let j=0;j<21;j++)topiary(ctx,ring(j*360/21,6.82),.26,2.203,.889,.315,'golden')
  for(const [end,start] of [[130,-9],[-56,-86],[-137,-170]]){
    const n=Math.ceil((end-start)/9)
    for(let i=0;i<n;i++){
      const w=(end-start)/n,p=ring(start+w*i,25.218),q=ring(start+w*(i+1),25.218)
      if([p,q].some(f=>site.roadAt(...f(),.775)))continue
      border(ctx,p(),q(),-.113,1.461,1.249,'privet')
    }
  }
  for(let a of [125,105,84,62,41,19,-3,-58,-79,-138]){
    const f=ring(a,23.121)
    if(!site.roadAt(...f(),1.01,site.southRide.island))shadeTree(ctx,f,r(1.216,1.492),'camphor',true)
  }
  for(let a of [114,73,29,-70,-147]){
    const f=ring(a,22.973)
    if(site.valid(...f(),.423))routeLamp(ctx,f,1)
  }
  // A rank of slender leafless trunks is visible through the first row.
  for(let j=0;j<6;j++)for(let i=-4;i<14;i++){
    const f=frame(247+i*3.411+r(-.481,.481),-106+j*5.48+r(-.687,.687),r(0,TAU))
    if(!site.clear(...f(),1.172))continue
    bareTree(ctx,f,r(.811,1.178))
    site.reserve(...f(),4.52,5.6)
  }
  for(const [d,v,h] of [[183,14.98,1.519],[198.41,13.22,1.694],[208,12.11,1.431],[214,16.36,1.312],
    [216.52,-12.6,1.331],[186.59,-19.23,1.36]]){
    const f=bridge(d,v)
    if(!site.roadAt(...f(),1.43))shadeTree(ctx,f,h)
  }
  for(const [t,v,h,w,kind] of [[192,10.87,1.413,2.4,'plum'],[197,10.93,1.332,2.27,'golden'],
    [202,10.91,1.517,2.257,'privet'],[207,10.754,1.14,2.68,'golden'],[212,10.712,1.29,2.27,'privet'],
    [216,10.63,1.016,1.947,'privet'],[191,-10.16,1.397,2.231,'plum']]){
    const f=bridge(t,v)
    if(!site.valid(...f(),w*.396)||site.roadAt(...f(),w*.396))continue
    topiary(ctx,f,-.102,w,w,h,kind,true)
    site.pole(...f(),w*.427,'hedge',h)
  }
  const hedge=(a,d)=>border(ctx,bridge(a,12.336)(),bridge(d,12.336)(),-.096,1.54,1.26,'laurel')
  hedge(187,201);hedge(201,211)
  for(const [a,d] of [[28,42],[42,55.38]]){
    border(ctx,east(a,9.17)(),east(d,9.17)(),-.107,1.481,.964,'privet')
  }
}

function canopy(ctx){
  const {site}=ctx,{east,main}=site.southRide,r=rng(4251)
  for(let d of [33.82,40.5,48.6,55.61,68.93,75.8,84.14,92.36,100.39,125.84,134.23,142.61,150.97,159.25,174.92,183.36,191.75,199.9,208.1,216.8,225.36]){
    const f=east(d,5.753)
    if(!site.roadAt(...f(),.92,main)&&site.floor(...f())>.046)shadeTree(ctx,f,r(1.217,1.404),'camphor',true)
  }
  for(let d=27;d<=234;d+=8.4){
    const g=east(d,-8.816)
    if(!site.roadAt(...g(),1.511,main)){
      const h=r(1.119,1.369)
      shadeTree(ctx,g,d>90&&d<105?.807*h:h,d<87?'willow':'camphor')
    }
  }
  for(let d=30;d<233;d+=4.41){
    const g=east(d,-13.185+r(-.9,.97))
    if(!site.clear(...g(),1.37))continue
    if(d<72||d>148&&r()<.59)bareTree(ctx,g.sub(0,0,r(0,TAU)),r(.729,1.137))
    else shadeTree(ctx,g,r(.681,1.23))
  }
  for(let [a,d] of [[28,42],[42,58],[72.4,86],[86,104],[104,107.476],[111.007,113.507],[122.9,137],[149,163],[174,191],[191,210],[210,221]]){
    const p=east(a,-10.198),q=east(d,-10.198)
    if([p,q].some(f=>site.roadAt(...f(),.719)||!site.valid(...f(),.77)))continue
    border(ctx,p(),q(),-.104,1.31,d>80&&d<138?1.264:.793,'laurel')
  }
  for(let d of [31.042,52.142,79.917,105.463,173.11,195.635,220.11]){
    const g=east(d,5.702)
    if(!site.roadAt(...g(),.36,main)&&site.valid(...g(),.317)){
      const head=routeLamp(ctx,g,1)
      if(d===105.463)head.strength=.243
    }
  }
}

export function routeGrove(ctx){
  banks(ctx)
  rotary(ctx)
  canopy(ctx)
  canteenVerge(ctx,bareTree)
  diningGarden(ctx)
  eastVerge(ctx)
  stadiumTrees(ctx)
  juAisles(ctx)
  fieldPlanting(ctx)
}

function diningGarden(ctx){
  const {site}=ctx,{east}=site.southRide,r=rng(15124)
  // These beds double as tree pits separating the two walking surfaces.
  // Leave the gap at the main stairs and at both ends of Meilan West Street.
  for(let [a,d,v,w,h] of [[74.3,98.742,10.735,1.179,.839],[77.682,98.912,14.77,.948,.93],
    [123.73,147.243,11.733,.612,1.044],[151.904,158.043,11.733,.642,.937]]){
    const p=east(a,v),q=east(d,v)
    if(site.roadAt(...p(),w*.526)||site.roadAt(...q(),w*.526))continue
    border(ctx,p(),q(),-.063,w,h,'privet')
  }
  for(const [d,v] of [[74.43,13.479],[79.15,13.121],[84.24,12.91],[89.468,12.267],[94.697,12.445],[98.68,12.741],
    [123.992,12.144],[129.176,12.352],[134.38,12.479],[139.573,12.577],[144.238,12.478],[149.16,12.88],[154.481,12.644]]){
    const g=east(d,v)
    if(site.valid(...g(),.34)&&!site.roadAt(...g(),.41))bareTree(ctx,g.sub(0,0,r(0,TAU)),r(.957,1.207),true)
  }
}

function eastVerge(ctx){
  const {site}=ctx,R=site.southRide,{main,east}=R,r=rng(152785)
  const inBay=d=>R.rightRecesses.some(([a,e])=>d>a-4.6&&d<e+4.6)
  const gap=(d,margin)=>[232,302,371.4,425,452,499.6,565,709,843].some(t=>Math.abs(d-t)<margin)
  const blocked=(p,m)=>!!site.roadAt(...p(),m,main)||!site.valid(...p(),m)
  const fixed=(d,v,side=1)=>{
    const f=east(d,v)
    if(blocked(f,.618)||site.covered(...f(),1.841)||gap(d,3.418))return
    routeLamp(ctx,f,side,site.floor(...f()),d>299)
  }
  for(let d of [244.11,272.47,307.211,332.219,353.168,377.497,402.637,418.522,461.114,
    486.199,514.831,539.963,566.445,591.463,616.197,639.552,664.772,690.412,721.948,742.976,766.48,790.749,814.919,837.51]){
    fixed(d,inBay(d)?8.162:5.713)
  }
  for(const d of [293.417,409.222,477.635,521.627,558.627,754.116,806.653])fixed(d,-8.094,-1)
  // The south sections are shaded on both sides. Beyond the entrance to
  // the field the right-hand row changes into tall, closely spaced poplars.
  const avenueTree=(d,v,min,max,paved)=>{
    const g=east(d,v)
    if(blocked(g,.953)||gap(d,4.25)||paved&&site.floor(...g())<.058)return
    if(R.furniture.some(o=>dist(g(),[o.x,o.z])<1.759))return
    const size=r(min,max)
    shadeTree(ctx,g,size,'camphor',paved)
  }
  for(let d=237.8;d<699;d+=8.19){
    if(d>487&&d<506||d>620&&d<635)continue
    const bay=inBay(d),v=bay?8.365:5.734
    avenueTree(d,v,d<450?1.243:1.326,v>8?1.513:1.397,!bay)
  }
  // Frame the two forecourts without blocking a view down the door axes.
  avenueTree(490.625,9.143,1.407,1.463,false)
  avenueTree(505.965,8.477,1.411,1.528,false)
  for(let d=241;d<850;d+=d<572?8.52:10.741){
    if(d>488&&d<517||d>755&&Math.abs(d-823)<16.3)continue
    avenueTree(d,-8.831,d<579?1.152:1.001,d<579?1.414:1.254,false)
  }
  avenueTree(506.127,-9.221,1.071,1.144,false)
  for(let [a,d] of [[231,247],[247,271],[284,308],[322,339],[339,353],[395,418]]){
    const p=east(a,-10.813),q=east(d,-10.813)
    if([p,q].some(f=>site.roadAt(...f(),.76)||!site.valid(...f(),.85)))continue
    border(ctx,p(),q(),-.107,1.291,d>339?1.08:.913,'laurel')
  }
  for(let d=239;d<=417;d+=5.17){
    const g=east(d,-14.387+r(-.682,1.33))
    if(!site.clear(...g(),1.403))continue
    if(r()<.73)bareTree(ctx,g.sub(0,0,r(0,TAU)),r(.791,1.093))
    else shadeTree(ctx,g,r(.763,1.05))
  }
  // The low, white-painted trees run between the shopping colonnade
  // and the parked bicycles. Several openings connect to the hillside.
  for(let d=175;d<=420;d+=5.795){
    if([233,297,371.4].some(a=>Math.abs(d-a)<6.131))continue
    const link=R.meilanLinks.find(a=>d>a.l-.685&&d<a.r+.685)
    const u=!link?d:d<.5*(link.l+link.r)?link.l-.831:link.r+.831
    const g=east(u,12.296+r(-.3,.3))
    if(!site.roadAt(...g(),.521)&&site.valid(...g(),.58))bareTree(ctx,g.sub(0,0,r(0,TAU)),r(1.121,1.432),true)
  }
  for(let [a,d] of [[576.44,594],[594,610.218],[610.218,621.98],[633.64,651],[651,670],[670,690.601]]){
    const p=east(a,10.237),q=east(d,10.237)
    if([p,q].some(f=>site.roadAt(...f(),.676)||!site.valid(...f(),.682)))continue
    border(ctx,p(),q(),-.107,1.249,.946,'laurel')
  }
}

function stadiumTrees(ctx){
  const {site}=ctx,{east}=site.southRide,r=rng(2258)
  // Hold back the random forest so the view to the distant ridge stays
  // open. The reserve does not flatten the hillside or block walking.
  for(const [a,d,left,right] of [[568,706,-56,-8],[706,806,-44,-8],[708,839,7.91,26.83],
    [576,695,7.95,22.84],[173,423,8,17.6]]){
    const cuts=east.cuts(a,d)
    for(let i=1;i<cuts.length;i++){
      const u=(left+right)*.5,p=east(cuts[i-1],u)(),q=east(cuts[i],u)(),g=middle(p,q)
      site.reserve(...g(),dist(p,q)+1.87,right-left,g.a)
    }
  }
  const vacant=(p,r)=>site.valid(...p(),r)&&!site.roadAt(...p(),r)&&!site.covered(...p(),1.483,13)
  for(let d=571;d<793;d+=6.782){
    const g=east(d,-37.738+r(-5.46,5.26))
    if(vacant(g,1.143))bareTree(ctx,g.sub(0,0,r(0,TAU)),r(.641,.973))
    if(r()<.68){
      const g=east(d+r(-3,4),-20.418+r(-5.447,5.432))
      if(vacant(g,.972))bareTree(ctx,g.sub(0,0,r(0,TAU)),r(.749,1.454),true)
    }
  }
  for(let d=581;d<684;d+=5.21){
    const f=east(d,13.31+r(-.744,1.06))
    if((d<619||d>642)&&vacant(f,1.621))bareTree(ctx,f.sub(0,0,r(0,TAU)),r(.919,1.243))
  }
  for(let i=0;i<2;i++)for(let d=716+i*1.734;d<838;d+=4.885){
    if(d>783&&d<790)continue
    // A gap in the inner row leads out beside the fire cabinet.
    const shift=i===1&&d>722&&d<723?1.973:0
    const g=east(d+shift,10.835+i*4.847+r(-.316,.309))
    if(i===0&&d<721)continue
    if(!vacant(g,.796))continue
    bareTree(ctx,g.sub(0,0,r(0,TAU)),r(1.111,1.457))
  }
  for(let d=715.446;d<840;d+=5.094){
    if(d>780&&d<795)continue
    if(d<720)continue
    const g=east(d,9.148)
    if(!vacant(g,.757))continue
    const [w,h]=[r(1.527,1.994),r(1.158,1.374)]
    topiary(ctx,g,site.floor(...g()),w,1.554,h,'laurel',true)
    site.southRide.plantings.push(site.pole(...g(),.708,'hedge',h))
  }
}


// Close views down the side lanes reveal two distinct tree lines. Match
// the park-facing deciduous row and shaded canteen edge independently.
function juAisles(ctx){
  const {site}=ctx,{juSouth,juCourt,fieldRoad,east}=site.southRide,r=rng(77543)
  const free=(g,k)=>site.valid(...g(),k)&&!site.roadAt(...g(),k)&&!site.covered(...g(),k,14)
  for(const [a,d,v,h] of [[9.22,18.714,5.92,.92],[38.349,45.159,5.89,.917],[12,26.51,-5.94,.613],
    [31.43,48.841,-5.934,.553],[51.532,59.882,-5.947,.647]]){
    const p=juSouth(a,v),q=juSouth(d,v)
    if([p,q].every(f=>free(f,.552)))border(ctx,p(),q(),-.082,1.091,h,'privet')
  }
  for(let j=0;j<13;j++){
    const f=juSouth(9.736+j*4.724,-7.47+r(-.336,.376))
    if(free(f,.639))bareTree(ctx,f.sub(0,0,r(0,TAU)),r(.974,1.36))
  }
  for(let j=0;j<9;j++){
    const f=juSouth(9.673+j*6.482,8.096+r(-.37,.811))
    if((f.x<juSouth(24).x||f.x>juSouth(40).x)&&free(f,1.484))shadeTree(ctx,f,r(1.032,1.453))
  }
  for(const [a,d,v] of [[12.563,24.926,8.241],[26.874,45.73,8.16],[48.682,58.73,8.671],
    [29.721,37.598,-8.36]]){
    const p=fieldRoad(a,v),q=fieldRoad(d,v)
    if([p,q].every(f=>free(f,.781)))border(ctx,p(),q(),-.106,1.36,.867,'laurel')
  }
  for(const [a,v,d,h] of [[13.828,6.863,1.93,1],[16.177,6.894,1.831,1.13],[18.415,6.933,2.16,1.123],
    [14.481,-6.484,1.808,.817],[17.157,-6.317,1.496,.762],[20.287,-6.443,1.618,.816],
    [23.753,-6.598,2.437,1.457],[26.768,-6.931,2.841,1.665]]){
    const g=fieldRoad(a,v)
    if(!free(g,d*.358))continue
    topiary(ctx,g,site.floor(...g()),d,d*.778,h,'privet',true)
    site.southRide.plantings.push(site.pole(...g(),d*.35,'hedge',h))
  }
  for(let i=0;i<5;i++){
    const g=fieldRoad(14.761+4.827*i,10.68+r(-.591,.618))
    if(free(g,.991))bareTree(ctx,g,r(.861,1.143),i===1)
  }
  for(let a of [596,602,607,613,639,656,664,671,680]){
    const g=east(a,21.862)
    if(a>632&&a<645)continue
    if(free(g,1.339))shadeTree(ctx,g,r(1.109,1.345))
  }
  for(let a of [24.4,30.87,37.7]){
    const g=juCourt(a,5.839)
    if(free(g,1.251))shadeTree(ctx,g,r(.831,1.096))
  }
}


function fieldPlanting(ctx){
  const {site}=ctx,R=site.southRide,{fieldRoad}=R,f=R.juField
  const open=(g,r)=>site.valid(...g(),r)&&!site.roadAt(...g(),r)
  site.reserve(...fieldRoad(81.2,2.596)(),102.22,31.445,fieldRoad(0).a)
  // A pair of small round crowns frame the lower entrance. Preserve the
  // sightline through the open storeys from the centre and penalty boxes.
  for(let side of [-1,1]){
    const q=f.sub(side*13.417,6.386)
    if(open(q,1.712))shadeTree(ctx,q,.711)
    for(let u of [7.967,11.073,18.354,20.208,22.712,28.713,31.218,37.26,39.527,43.217]){
      const k=f.sub(u*side,4.147)
      if(!open(k,.923))continue
      const size=1.104+.288*Math.cos(u*2)
      topiary(ctx,k,-.113,1.414*size,1.28*size,size,'laurel',true)
      R.plantings.push(site.pole(...k(),.558*size,'hedge',size))
    }
    if(open(f.sub(19*side,8.781),1.007))border(ctx,f(5.181*side,8.781),f(32.611*side,8.781),-.103,1.044,.703,'redtip')
  }
  for(let x of [39.021,65.183,93.765,120.142,144.891]){
    const g=fieldRoad(x,5.847)
    if(open(g,.396))routeLamp(ctx,g,1,site.floor(...g()),true)
  }
  for(let x of [135.917,143.325,152.102]){
    const g=fieldRoad(x,-7.154)
    if(open(g,.996))bareTree(ctx,g,1.127)
  }
}
