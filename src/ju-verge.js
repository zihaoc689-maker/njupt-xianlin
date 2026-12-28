import {M} from './mesh.js'
import {TAU} from './math.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {sweep} from './spline.js'
import {border} from './topiary.js'

function hydrant(b,f){
  const red=0xb3262a,iron=0x5c6266
  b.post(0,0,-.153,.114,.169,iron,12,.148,M.metal)
  b.post(0,0,.102,.763,.115,red,14,.092,M.paint)
  for(let h of [.147,.294,.665,.749])b.post(0,0,h,h+.038,.144,red,16,.144,M.paint)
  b.ball(0,.778,0,.132,.085,.132,red,14,7,M.paint)
  b.post(0,0,.823,.89,.043,iron,6)
  b.post(0,0,.377,.427,.117,0xedeade,16,.117,M.paint)
  for(let k of [-1,0,1]){
    const g=f.sub(0,0,k*Math.PI/2)
    const v=d=>point(g,0,.541,d)
    b.rod(v(.066),v(.227),.078,red,12,.089,M.paint)
    b.rod(v(.197),v(.246),.104,0xc4bcb1,14,.104,M.metal)
    b.rod(v(.231),v(.276),.053,red,6)
  }
  for(let i=0;i<7;i++)b.post(.113*Math.sin(i*TAU/7),.113*Math.cos(i*TAU/7),.182,.211,.012,iron,6)
}
export function firePlug(ctx,f){
  if(!ctx.site.valid(...f(),.342)||ctx.site.roadAt(...f(),.294))return
  const y=ctx.site.floor(...f())
  place(ctx,'red-hydrant',f,y,hydrant,96)
  ctx.site.southRide.furniture.push(ctx.site.pole(...f(),.232,'prop',y+.891))
}
function postSign({b,site},f){
  const white=0xf9f6ed,metal=0xb1ae9e,green=0x1b9473
  b.post(...f(),-.19,2.141,.059,metal,10,.059,M.metal)
  b.cub(f,0,1.923,0,1.558,.889,.068,metal,M.metal)
  b.cub(f,0,1.923,.04,1.53,.86,.05,white,M.paint)
  b.cub(f,0,1.923,.07,1.489,.813,.026,green,M.paint)
  b.label(f,-.029,2.148,.09,.595,.135,'中国邮政',white,{size:32})
  b.label(f,-.039,2.009,.09,.591,.091,'CHINA POST',white,{size:22})
  b.label(f,-.154,1.722,.09,.944,.137,'大学生邮局·南邮站',white,{size:24})
  b.cub(f,-.164,1.894,.089,1.025,.015,.01,white,M.paint)
  for(let i=-1;i<=1;i++)b.cub(f,-.493-.039*i,2.083+.061*i,.094,.261,.038,.012,white,M.paint)
  b.cub(f,.405,1.911,.094,.066,.392,.01,white,M.paint)
  b.cub(f,.469,2.101,.095,.197,.075,.011,white,M.paint)
  b.tri(point(f,.521,2.214,.104),point(f,.521,1.985,.104),point(f,.683,2.101,.104),white,M.paint)
  site.southRide.furniture.push(site.pole(...f(),.09,'light',2.38))
}

// The small tortoiseshell sitting in the sun on the utility cover.
function courtyardCat(b,f){
  const dark=0x24201e,coat=0x302a28,flank=0x3e3430,light=0x786152
  const ell=(a,x,y,z,u,v,w,c)=>{
    const p=a(x,z)
    b.ball(p[0],y,p[1],u,v,w,c,14,9,M.matte)
  }
  const q=(x,y,z)=>point(f,x,y,z)
  ell(f,0,.155,-.031,.113,.156,.16,coat)
  ell(f,0,.236,.048,.088,.149,.104,dark)
  ell(f,0,.31,.062,.076,.085,.083,coat)
  for(let s of [-1,1]){
    ell(f,s*.077,.119,-.06,.061,.103,.109,flank)
    ell(f,s*.085,.037,-.008,.04,.03,.077,dark)
    b.rod(q(s*.059,.215,.086),q(s*.047,.038,.134),.033,coat,9,.024,M.matte)
    ell(f,s*.047,.025,.149,.031,.025,.046,s>0?flank:coat)
  }
  const head=f.sub(0,.076,.707)
  const p=(u,y,v)=>point(head,u,y,v)
  ell(head,0,.378,.004,.097,.089,.089,coat)
  for(let s of [-1,1]){
    const tip=p(s*.081,.507,-.005),a=p(s*.019,.432,.034),c=p(s*.095,.401,.01),d=p(s*.062,.424,-.053)
    b.tri(tip,a,c,dark);b.tri(tip,c,d,coat);b.tri(tip,d,a,dark)
    b.tri(p(s*.077,.489,.004),p(s*.035,.433,.034),p(s*.086,.418,.024),0x79564c)
    ell(head,s*.038,.386,.082,.016,.011,.008,0xc1b76c)
    ell(head,s*.037,.386,.089,.004,.01,.003,0x241d20)
    ell(head,s*.032,.391,.09,.003,.003,.003,0xe4dbce)
    ell(head,s*.019,.354,.08,.028,.021,.022,flank)
    for(let i=0;i<3;i++){
      b.rod(p(.026*s,.354,.097),p(.118*s,.336+i*.017,.092),.0011,0xb5a59a,3,.0003,M.matte,false)
    }
    for(let j=0;j<3;j++)b.rod(p(s*(.012+.018*j),.446,.051),p(s*(.009+.023*j),.422,.077),.005,j===1?light:dark,5)
  }
  ell(head,0,.363,.102,.011,.008,.006,0x171416)
  sweep(b,[[0,.131,-.176],[.093,.058,-.201],[.174,.032,-.162],[.199,.027,-.071],
    [.187,.031,.015],[.14,.036,.069],[.098,.038,.081]], [.041,.037,.034,.031,.03,.029,.018],coat,M.matte,9)
  ell(f,.095,.039,.08,.022,.022,.031,flank)
}

export function juDetails(ctx){
  const {b,site}=ctx,R=site.southRide,{juCourt,juSouth,east}=R
  const p=juCourt(14.69,-10.968)
  b.cub(p,0,-.086,0,1.147,.084,.932,0xb4b5ac,M.concrete)
  site.platform(...p(),1.147,.932,p.a,-.044)
  const cat=p.sub(0,0,-.895)
  place(ctx,'ju-cat',cat,-.044,courtyardCat,50,1.13,1.13,1.13)
  R.cat=cat
  site.pole(...p(),.209,'prop',.511)
  postSign(ctx,juSouth(10.193,-10.841).sub(0,0,-.831))
  firePlug(ctx,east(644.653,12.309))
  firePlug(ctx,east(579.647,12.582))
  for(const [a,d,v] of [[10.731,17.7,-3.794],[7.711,13.931,4.351]]){
    border(ctx,juCourt(a,v)(),juCourt(d,v)(),-.098,.832,.757,'redtip')
  }
  border(ctx,juCourt(11.197,-3.85)(),east(637.47,10.207)(),-.104,.837,.716,'redtip')
}

