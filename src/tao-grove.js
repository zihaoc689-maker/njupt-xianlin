import {taoyuan as court} from './blocks.js'
import {TAU,rng,dist} from './math.js'
import {M} from './mesh.js'
import {dishLamp} from './tao-service.js'
import {shadeTree,bareTree} from './route-grove.js'
import {routeLamp} from './route-light.js'
import {border,topiary} from './topiary.js'

export function taoGrove(ctx){
  const {site,b}=ctx,{east,trees,main}=site.southRide,rand=rng(145158)
  // The walk passes first through a low orchard, then by the regularly
  // spaced bare stand behind the food kiosk. Keep the meadow in between.
  for(const [x,z,w,d] of [[-57,-122,59,113],[-150,9,110,65],[-73,1,24,97],[13,-64,116,27],[63,-4,21,92]]){
    site.reserve(...court(x,z),w,d,court.a).meadow=true
  }
  const free=(f,pad=.682)=>site.valid(...f(),pad)&&!site.roadAt(...f(),pad)&&!site.covered(...f(),pad)
  const vacant=(f,gap)=>!trees.some(([x,z])=>dist([x,z],f())<gap)
  const deciduous=(x,z,h,low=false)=>{
    const f=court.sub(x,z,rand(0,TAU))
    if(!free(f,low?.879:.661)||!vacant(f,1.82))return
    bareTree(ctx,f,h,low)
  }
  const crown=(x,z,h,kind='camphor')=>{
    const f=court.sub(x,z)
    if(!free(f,.792)||!vacant(f,3.32))return
    if(site.southRide.flights.some(({g})=>{
      const [u,v]=g.local(...f())
      return u> -12.1&&u<4.6&&v> -1.1&&v<5.54
    }))return
    shadeTree(ctx,f,h,kind)
  }
  const shrub=(x,z,h,density='laurel')=>{
    const f=court.sub(x,z,rand(0,TAU))
    if(!free(f,h*.614)||!vacant(f,1.103))return
    topiary(ctx,f,site.floor(...f()),1.339*h,1.179*h,h,density,true)
    site.southRide.plantings.push(site.pole(...f(),.462*h,'hedge',h))
  }
  const hedge=(x,d,z,w=.876,h=.825)=>{
    const a=court(x,z),q=court(d,z)
    if(site.roadAt(...a,w*.51)||site.roadAt(...q,w*.51))return
    return border(ctx,a,q,-.11,w,h,'laurel')
  }
  for(let i=0;i<7;i++)for(let j=0;j<12;j++){
    const x=-45.675-5.826*i+rand(-.183,.263),z=-70.325-j*5.151+rand(-.221,.195)
    if(j>6&&rand()<.127)continue
    deciduous(x,z,rand(.849,1.178))
  }
  for(let i=0;i<8;i++)for(let j=0;j<3;j++){
    const u=-105.437-i*8.51+rand(-1.623,.974),v=6.543+8.738*j+rand(-.847,1.014)
    deciduous(u,v,rand(1.308,1.648),true)
  }
  // A continuous pale row behind the permeable parking bays. In winter
  // the branch forks are exposed above the clipped hedge. Retain slight
  // irregularities in spacing and height along the service path.
  for(let i=0;i<12;i++)crown(-109.99-i*6.715,-16.32+rand(-.137,.113),rand(1.134,1.397),'plane')
  for(let i=0;i<9;i++)deciduous(-65.281,7.195+i*4.154,rand(.782,1.124),true)
  for(let i=0;i<4;i++)shrub(-68.432-i*4.423,10.661,rand(1.519,2.053))
  for(const [x,d] of [[-103.361,-109.212],[-116.142,-126.238],[-131.952,-148.329],[-165.443,-172.733],[-188.512,-196.434]])
    hedge(x,d,-30.014,1.354,.979)
  for(let side of [-1,1]){
    for(let d=904+(side===1?1.02:0);d<1195;d+=7.714){
      // Keep the extra brown brick walk in front of the clinic clear.
      // Trees at its edge sit beside the original granite sidewalk.
      const verge=side<0&&d>1022&&d<1186
      const width=verge&&d>1085?8.46+rand(-.048,.047):(verge?8.087:8.934)+rand(-.119,.162)
      const f=east(d,side*width)
      if(verge?(!site.valid(...f(),.613)||site.roadAt(...f(),.834,main)):!free(f,.833))continue
      if(!vacant(f,3.25)||d>983&&d<1006&&side>0)continue
      if(d>948&&d<988&&side<0)continue
      shadeTree(ctx,f,rand(1.054,1.303),'camphor',verge&&d>1085)
    }
    for(let d of [906.151,929.075,955.713,981.52,1008.48,1034.782,1071.052,1098.955,1126.4,1153.388,1177.179]){
      if(side<0&&d<981||side>0&&d>1110)continue
      const f=east(d+side*1.259,side*8.017)
      if(site.roadAt(...f(),.662,main)||!site.valid(...f(),.523)||!vacant(f,1.194))continue
      routeLamp(ctx,f,side,site.floor(...f()),true)
    }
  }
  for(let d of [957,975,990])dishLamp(ctx,east(d,-8.632))
  for(let z=-70;z>-164;z-=17.981)dishLamp(ctx,court.sub(-33.896,z))
  for(let x of [-74.268,-50.443,-27.813])dishLamp(ctx,court.sub(x,-68.228))
  for(let k=0;k<12;k++){
    const z=-75.936-7.269*k,h=rand(.854,1.072)
    // Open apron in front of the four central service bays.
    if(k<4||k>7)crown(-15.316,z,h)
  }
  for(let x of [-8.946,-3.141,.306,6.824,32.723,37.879,44.523,51.876,57.728,81.413,87.611,95.58,101.98]){
    crown(x,-71.496+rand(-.473,.102),rand(.853,1.071))
    if(x>28&&x<55)deciduous(x+1.967,-71.474,rand(.495,.708),true)
  }
  for(let v of [-51.096,-44.541,-37.292,-30.081,-22.939,-16.08,-8.854,9.586,17.935,24.796,31.917]){
    crown(81.375,v,rand(1.014,1.274))
    if(v>-38)crown(56.252,v,rand(.892,1.187))
  }
  for(let x of [81.655,89.373,97.168,103.125,110.265,117.618,125.067,132.61]){
    crown(x,-54.041,rand(.93,1.231))
    if(x>94)crown(x+1.942,-70.802,rand(.951,1.151))
  }
  for(let i=0;i<8;i++)deciduous(83.267+rand(-.716,.47),-50.243+i*5.142,rand(.859,1.083),true)
  for(let x of [-61.294,-68.621,-76.047])crown(x,-45.116,rand(.921,1.147))
  for(let x of [-32.612,-36.663,-40.616,-44.517,-48.541])deciduous(x,-55.315,rand(.603,.793),true)
  for(let [x,z,r] of [[33.211,-72.531,.636],[41.891,-74.151,.627],[45.279,-74.762,1.229],[58.516,-33.362,1.417],
    [-61.565,-8.666,1.028],[-64.531,-13.888,1.556],[-67.719,-39.111,1.449],[-79.042,-39.414,1.343],
    [-63.457,6.754,.858],[-74.336,17.926,1.171],[-69.41,19.14,1.746],[-77.383,21.873,1.752]]){
    shrub(x,z,r)
  }
  hedge(44.587,53.872,-75.112,.893,.541)
  hedge(32.893,36.576,-72.272,.723,.503)
  hedge(-12.083,-6.697,-70.939,.689,.567)
  hedge(-64.292,-72.481,-38.03,1.067,.663)
  // Scattered ochre leaves and bare patches under the deciduous stand.
  b.near(47,()=>{
    const tones=[0x9b8049,0x987746,0xb38742,0x745537,0xb59c63]
    for(let i=0;i<837;i++){
      const g=court.sub(rand(-81,-44),rand(-124,-69),rand(0,TAU))
      if(site.roadAt(...g(),.196))continue
      const y=site.floor(...g())
      if(y>-.09)continue
      b.floor(g.x,y+.007,g.z,rand(.038,.119),rand(.028,.071),tones[i%5],g.a,M.wood)
    }
  })
}
