import {M} from './mesh.js'
import {rng} from './math.js'
import {place} from './details.js'
import {topiary} from './topiary.js'
import {windblown} from './roadside.js'
import {shopLight} from './arcade-light.js'

// One metre of the inside face of the sheared hedge, visible in the
// spill from the shop windows. Older branches split below the line of
// the new growth. The tops of the short dead stems are saw-cut.
function privet(b,id){
  const r=rng(5689+id*14309)
  const limb=(a,q,w,t)=>b.rod(a,q,w,0x746045,5,t,M.bark,false)
  for(let j=0;j<8;j++){
    const x=(j%4-1.5)*.25+r(-.045,.044),z=j>3?r(.16,.309):r(-.363,-.239)
    const base=[x,-.041,z],fork=[x+r(-.088,.067),r(.112,.245),z+r(-.061,.067)]
    const gauge=r(.013,.029)
    limb(base,fork,gauge,.84*gauge)
    for(let s of [-1,1]){
      const knee=[fork[0]+s*r(.041,.151),r(.294,.412),z+r(-.105,.108)]
      limb(fork,knee,.013,.009)
      const pruned=r()<.197
      const end=[knee[0]+s*r(.014,.114),knee[1]+(pruned?.058:r(.282,.532)),
        (j>3?1:-1)*r(.293,.466)]
      limb(knee,end,.009,pruned?.007:.003)
      if(pruned)b.post(end[0],end[2],end[1]-.007,end[1]+.004,.008,0xb19370,5)
      else for(let k of [-1,1]){
        const t=r(.17,.624)
        const a=end.map((m,i)=>knee[i]+(m-knee[i])*t)
        const p=[a[0]+k*r(.067,.133),a[1]+r(.085,.215),z>0?.451:-.451]
        limb(a,p,.004,.002)
        for(const side of [-1,1]){
          const q=[p[0]+side*.014,p[1]+.036,p[2]-.025],tip=[p[0]+.022,p[1]+.073,p[2]-.029]
          b.tri(p,q,tip,side<0?0x779242:0x94ae5e,M.shoot)
        }
      }
    }
  }
}

export function lanVerge(ctx,lane){
  const {site,b}=ctx,{g}=lane,r=rng(84192)
  const spans=[[14.91,25.903],[29.919,34.817],[52.148,56.187],[60.184,65.326],[72.384,80.072],[83.317,89.619]]
  for(const [start,end] of spans){
    const len=end-start,f=g.sub(.5*(start+end),6.014),n=Math.round(len/.998)
    site.southRide.plantings.push(site.block(...f(),len,1.033,f.a,'hedge',1.206))
    b.cub(f,0,-.08,0,len,.147,1.037,0x554333,M.gravel)
    for(let s of [-1,1]){
      b.cub(f,s*(len/2-.039),-.027,0,.078,.122,1.091,0x99998d,M.curb)
      b.cub(f,0,-.032,s*.523,len,.106,.064,0x8e8c84,M.curb)
    }
    for(let i=0;i<n;i++){
      const q=f.sub(len*((i+.5)/n-.5),0)
      const step=len/n
      place(ctx,'lan:privet-'+i%4,q,-.022,b=>privet(b,i%4),25,step,1,1,false)
      const y=r(.133,.411)
      topiary(ctx,q,y,step,1.016,1.306-y,'privet')
      // Gaps left in the hard-pruned, shaded face have twigs, not a
      // floating band of leaves along the entire length of the planter.
      if(i%4!==2)topiary(ctx,q.sub(.021,.127),-.012,step,.486,.728,'laurel')
    }
    for(let i=0;i<2.793*len;i++)windblown(ctx,f.sub(r(-.46,.46)*len,r(-.391,.401),r(0,6.28)),
      -.002,i,r(.637,1.118))
    shopLight(site,f.sub(0,-.32),len*.957,2.758,1.851,[.104,.106,.073])
  }
  // The long gap is a cross path at the gate. Both paved links to
  // the cycle racks remain clear, including the two narrower spurs.
  const row=site.lanOrchard=[]
  for(const [u,v] of [[1.146,15.633],[7.477,16.664],[13.762,15.144],[19.112,16.47],
    [24.881,14.521],[31.425,15.52],[36.366,16.767],[52.183,15.577],[57.211,14.852],
    [68.576,16.422],[73.359,14.584],[78.399,15.661],[85.81,14.399],[93.518,15.463]]){
    const [x,z]=g(u,v)
    if(site.roadAt(x,z,.795)||site.blocked(x,z,.85)||site.floor(x,z)>-.074)continue
    row.push([x,z,r(.912,1.218),row.length%4===1?'cherry':'plum'])
    for(let j=0;j<15;j++){
      const p=g.sub(u+r(-1.597,1.588),v+r(-1.165,1.258),r(0,6.28))
      if(site.roadAt(...p(),.184)||site.floor(...p())>-.103)continue
      windblown(ctx,p,site.floor(...p())+.009,j,r(.566,1.173))
    }
  }
}

