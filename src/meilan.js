import {M} from './mesh.js'
import {point,alloy,whiteTile,curtain,shades,stoneSteps,landing} from './route-facade.js'
import {place} from './details.js'
import {clearNotice} from './shop-graphics.js'
import {shopLight} from './arcade-light.js'
import {acUnit} from './facade.js'

export const porchY=.318
const tile=0xe7e7e1,band=0xd1d3ce,blue=0x3e75a6


// A small enamel cup over the shop at the north jamb of the Mei passage.
export function coffeeSign(b,f,lift){
  const x=-3.32,y=lift+3.594,v=.497
  const p=(u,h,z=0)=>point(f,x+u,y+h,v+z)
  // The dark brass case stands proud of the brown fascia. A frosted
  // face and a separate green rim keep the disc visible from the side.
  b.rod(p(0,0,-.272),p(0,0),.474,0x443928,48,.474,M.metal)
  b.rod(p(0,0,0),p(0,0,.019),.454,0x91be5c,48,.454,M.lightBox)
  b.rod(p(0,0,.019),p(0,0,.024),.442,0xfffbe4,48,.442,M.lightBox)
  b.rod(p(0,0,.024),p(0,0,.028),.421,0x258244,48,.421,M.lightBox)
  const white=0xfffede
  b.rod(p(0,-.151,.038),p(0,.098,.038),.113,white,16,.174,M.lightBox)
  b.cub(f,x,y-.209,v+.055,.494,.032,.042,white,M.lightBox)
  const pen=(a,d)=>b.rod(p(...a,.081),p(...d,.081),.016,white,6,.016,M.lightBox)
  b.near(46,()=>{
    for(let i=0;i<24;i++){
      const th=i*Math.PI/12,c=Math.cos(th),s=Math.sin(th)
      const r=i%2?.355:.333
      pen([r*s,r*c],[.41*s,.41*c])
    }
  })
  pen([.122,.065],[.242,.075]);pen([.242,.075],[.225,-.042]);pen([.225,-.042],[.119,-.079])
  for(let i of [-.087,.029]){
    pen([i,.162],[i-.034,.231]);pen([i-.034,.231],[i+.018,.296])
  }
}

// Keep each dormitory passage open at ground level. The roof is a shallow
// barrel vault with tinted sheets spanning separate transverse steel ribs.
function passage(ctx,f,name,depth){
  const {site,b,clear}=ctx
  const north=4.297,gold=0xe7ae5b
  for(let s of [-1,1]){
    const x=s*4.566
    // Preserve the deep lintel above the shop row, but keep both piers
    // outside the pedestrian line through the arcade at ground level.
    b.cub(f,x,7.645,depth-1.373,.591,6.606,3.326,gold,M.panel)
    b.cub(f,x,2.303,depth-.439,.591,4.135,1.458,gold,M.panel)
    b.cub(f,x,5.649,depth+.241,.654,10.831,.259,0xf2c073,M.panel)
    b.cub(f,x-.362*s,5.479,depth-.294,.099,10.279,1.471,0xc8914e,M.metal)
    b.cub(f,x+.324*s,5.376,depth-.284,.078,10.206,1.002,0xffdaa1,M.metal)
    b.cub(f,x,.496,depth-.429,.734,.567,1.526,0x959797,M.granite)
    b.cub(f,x,11.068,depth-1.34,.681,.102,3.51,alloy,M.metal)
    site.block(...f(x,depth-.429),.712,1.526,f.a,'column',11.103)
    site.block(...f(x,depth-1.373),.712,3.437,f.a,'roof',11.103,4.34)
    for(let a of [1.041,-2.183]){
      const k=f(4.129*s,a)
      if(a>0)cladColumn(b,f.sub(4.129*s,a),4.336,.296)
      b.post(...k,.28,10.114,.137,whiteTile,12,.137,M.metal)
      site.pole(...k,a>0?.304:.157,'column',10.166)
    }
    b.cub(f,4.201*s,9.414,1.144,.226,.37,8.824,0x9aa9a6,M.metal)
    for(let i=1;i<=5;i++)b.cub(f,x,1.982*i,depth+.371,.648,.023,.018,0xac834e)
  }
  const roof=(j,k)=>point(f,north*j,10.823-1.296*j*j,k)
  for(let i=-8;i<8;i++){
    const l=i/8,r=(i+1)/8
    clear.quad(roof(l,-3.26),roof(l,5.58),roof(r,5.58),roof(r,-3.26),0x239b94,M.canopyGlass)
    for(let k of [-3.24,-1.044,1.154,3.349,5.526]){
      b.rod(roof(l,k),roof(r,k),.059,0x70999b,8,.059,M.metal)
    }
    if(i%2===0)b.rod(roof(l,-3.26),roof(l,5.58),.048,0x98b0ae,6,.048,M.metal)
  }
  // At Mei the intermediate floor has an open light well over the
  // lockers. Its short outer lintel leaves the balcony in view.
  const well=name==='梅苑',span=well?1.139:3.29
  b.cub(f,0,4.512,.47-span*.5,8.713,.355,span,tile,M.mosaic)
  if(well)for(let s of [-1,1])b.cub(f,s*4.079,4.486,-1.731,.579,.322,2.192,tile,M.mosaic)
  b.cub(f,0,5.092,.155,8.663,.971,.634,0xd7dcd9,M.panel)
  b.cub(f,0,5.214,.53,5.66,.67,.16,0x285374,M.panel)
  b.cub(f,0,7.871,-1.184,8.691,.604,3.352,tile,M.mosaic)
  curtain(b,f,0,5.544,well?-.28:-2.188,8.663,2.242,5,[1.617],0x607884)
  b.label(f,0,5.199,.632,1.831,.469,name,whiteTile,{size:64,space:.45})
  for(let i=-3;i<=3;i++)b.cub(f,i*1.168,4.33,.071,.842,.035,.112,0xffebc7,M.light)
  site.block(...f(0,.47-span*.5),8.731,span,f.a,'roof',8.212,4.277)
  if(well)site.block(...f(0,-1.714),8.731,2.197,f.a,'roof',8.212,7.56)
  site.block(...f(0,1.16),8.901,8.878,f.a,'roof',10.893,9.311)
  stoneSteps(ctx,f.sub(0,depth+.66),8.338,1.32,porchY+.054,3,-.054)
  // A ramp on the dormitory side keeps the axis traversable in both directions.
  landing(ctx,f.sub(0,-4.086,Math.PI),7.874,2.537,-.059,porchY,0xc2bfb9)
}

function balconyRails(b,f){
  b.box(0,.48,0,1,.791,.109,0xd5dbdb,0,M.glassBrick)
  for(let h of [.068,.889,1.054])b.box(0,h,.041,1,.057,.09,0x959f9c,0,M.metal)
  for(let i=-2;i<=2;i++)b.box(i*.247,.546,.015,.008,1.034,.131,alloy,0,M.metal)
}
function lantern(b){
  b.post(0,0,-.142,.028,.218,0x939b9c,16,.203,M.metal)
  b.post(0,0,-.17,-.136,.178,0xf6f2dc,16,.178,M.lightBox)
}

function wing(ctx,g,a,d,mei,v){
  const {b,site}=ctx,length=d-a,n=Math.round(length/(mei?5.91:5.54))
  const step=length/n,front=g.sub((a+d)/2,v)
  // Attic, vent slots and white coping. Keep the upper storey well back
  // from the arcade so the shaded soffit is visible through the columns.
  const depth=v+2.58
  b.cub(front,0,6.412,-v-.246,length,3.468,4.721,0xd6d9d7,M.mosaic)
  b.cub(front,0,4.733,-depth*.5,length,.233,depth+.242,tile,M.concrete)
  b.cub(front,0,8.211,-depth*.5,length+.092,.38,depth+.865,tile,M.mosaic)
  b.cub(front,0,8.713,-depth*.5,length,.667,depth+.563,tile,M.concrete)
  b.cub(front,0,9.089,.251,length+.182,.112,.303,alloy,M.metal)
  b.cub(front,0,8.414,.287,length,.082,.043,0xc1c5c1,M.panel)
  b.cub(front,0,8.004,.239,length,.084,.395,0x898c89,M.metal)
  b.cub(front,0,9.065,-depth*.61,length-.435,.157,depth*.745,0x9da5a2,M.roof)
  site.block(...front(0,-depth*.5),length,depth+.38,g.a,'roof',9.231,4.542)
  for(let i=0;i<n;i++){
    const u=step*(i+.5-n*.5)
    if(mei){
      curtain(b,front,u,5.624,-v+2.143,step-.451,1.65,3,[1.182],0x5e727c,0xb5bcbf)
      shades(b,front,u,6.436,.165,step-.277,5,.349,.429,0xc3c2b8)
    }else{
      curtain(b,front,u,5.256,-v+2.149,step-.427,2.336,4,[1.791],0x748b9a)
      place(ctx,'lan:gallery',front.sub(u,-.382),4.841,balconyRails,166,step-.215,1,1)
      b.cub(front,u,4.79,.152,step,.229,.174,0x376696,M.metal)
      b.cub(front,u,4.937,.167,step,.063,.203,whiteTile,M.metal)
    }
    const along=u+.5*(a+d)
    const strip=!mei&&along>31&&along<41
    const dim=mei?along>29&&along<58||along>62&&along<70||along>87:along<14||along>46&&along<62
    if(strip){
      b.cub(front,u,4.523,-1.637,step,.164,3.951,0x626a6e,M.soffit)
      b.near(93,()=>{
        for(let j=0;j<25;j++)b.cub(front,u,4.402,-3.512+.158*j,step-.021,.113,.084,0xc9c9c2,M.metal)
        for(let j of [-1,1])b.cub(front,u,4.334,-1.647+j*.981,step-.331,.019,.124,0xecf5ff,M.lightBox)
      })
    }else if(mei&&along>60&&along<79){
      b.cub(front,u,4.506,-1.136,step,.187,6.367,0xc2c0b5,M.soffit)
      b.cub(front,u-step*.5,4.349,-1.136,.249,.411,6.342,whiteTile,M.panel)
      if(dim){
        b.cub(front,u,4.397,-1.611,1.26,.073,.19,alloy,M.metal)
        b.cub(front,u,4.351,-1.611,1.187,.069,.076,0xb6b8b1,M.ice)
      }else for(let v of [-1.171,-3.044,-4.692]){
        b.post(...front(u,v),4.356,4.434,.136,alloy,12)
        b.post(...front(u,v),4.341,4.362,.107,0xfff2ca,12,.107,M.lightBox)
      }
    }else if(!dim)place(ctx,'mei:ceiling-light',front.sub(u,-1.824),4.613,lantern,77)
    const spot=dim?.016:strip?.293:.118
    shopLight(site,front.sub(u,-1.824),strip?4:.29,3.832,3.832,[.012,.013,.015],spot)
    if(i%2===0){
      const f=front.sub(u,-v-.737)
      b.cub(f,0,9.546,0,step*.792,.963,2.196,0xd2d5d2,M.mosaic)
      b.cub(f,0,10.084,0,step*.841,.163,2.443,whiteTile,M.concrete)
      for(let j of [-1,1]){
        b.cub(f,j*.89,9.643,1.117,1.356,.634,.11,0x64717a,M.perforated)
        b.near(132,()=>shades(b,f,j*.89,9.421,1.204,1.376,5,.11,.138,alloy))
      }
    }else place(ctx,'ac',front.sub(u,2.477-v),5.011,acUnit,134,1.09,1.068,1)
  }
  for(let i=0;i<=n;i++){
    const u=(i-n*.5)*step,post=front.sub(u,0)
    const t=u+.5*(a+d)
    const silver=mei?t>5&&t<11||t>38&&t<53:t>32&&t<52||t>62&&t<68||t>89&&t<95
    if(silver){
      cladColumn(b,post,4.665,.341)
      b.cub(post,0,6.33,0,.417,3.521,.424,whiteTile,M.mosaic)
    }else b.cub(post,0,4.167,0,.433,7.847,.424,whiteTile,M.arcadeTile)
    if(mei&&Math.abs(t-28.6)<.5)clearNotice(b,post.sub(0,0,-Math.PI*.5))
    if(!silver){
      // Split granite skirting, a slim zinc cap and a dark movement
      // joint between the column and the polished pavement.
      b.cub(post,0,.503,0,.489,.374,.493,0xadaca6,M.granite)
      b.cub(post,0,.343,0,.497,.043,.502,0x656361,M.rock)
      b.cub(post,0,.695,0,.497,.022,.501,0xc5c4bd,M.granite)
      b.near(43,()=>{
        for(let j=0;j<4;j++){
          const face=post.sub(0,0,j*Math.PI*.5)
          b.cub(face,0,.523,.247,.004,.318,.004,0x777671,M.matte)
          b.cub(face,0,.71,.218,.439,.008,.018,0x929183,M.metal)
        }
      })
    }
    b.cub(post,0,4.379,.239,mei?.158:.211,7.35,.111,mei?band:blue,M.metal)
    if(!mei)b.cub(post,-.151,4.377,.24,.031,7.355,.112,0x769dc2,M.paint)
    b.cub(post,0,7.868,-.252,.51,.35,1.073,whiteTile,M.concrete)
    b.cub(post,0,7.985,-depth/2,.314,.303,depth,tile,M.panel)
    if(silver)site.pole(...post(),.341,'column',8.071)
    else site.block(...post(),.491,.474,post.a,'column',8.071)
  }
  // Upper ribbon lights on both short returns and at the back.
  const rear=front.sub(0,-2.652-v,Math.PI)
  curtain(b,rear,0,5.49,0,length-.773,1.692,n*3,[1.093])
  for(let s of [-1,1]){
    const end=front.sub(length*.5*s,-v-.237,s*Math.PI/2)
    curtain(b,end,0,5.519,.058,4.03,1.694,4,[.766,1.346])
    b.cub(end,0,8.375,.072,5.006,.202,.215,whiteTile,M.concrete)
    b.cub(end,0,5.341,.101,4.427,.172,.269,band,M.concrete)
  }
}


export function cladColumn(b,f,y=4.6,r=.322){
  b.post(...f(),porchY,y,r,0xb6babb,26,r,M.metal)
  for(const h of [.389,1.261,2.54,3.726,y-.061]){
    b.post(...f(),h-.017,h+.016,r+.006,0x575758,26,r+.006,M.metal)
    b.post(...f(),h+.011,h+.027,r+.008,0xd3d3cd,26,r+.008,M.metal)
  }
  b.post(...f(),porchY,.467,r+.034,0x8e9093,26,r+.034,M.metal)
}

function endAccess(ctx,g,x,s,r){
  // Three shallow nosed treads on the walking line and a continuous
  // side ramp beside them, both beginning on the same podium edge.
  const split=s<0&&r<5?1.461:1.753,level=-.054
  const a=g.sub(x,0,Math.PI/2*s)
  stoneSteps(ctx,a.sub(-s*(r+split)*.5,.641),r-split,1.282,porchY-level,3,level)
  const checks=s<0&&r>5
  landing(ctx,a.sub(s*(2.815-split)*.5,1.3),2.815+split,2.602,level,porchY,
    checks?0xfffcef:0xd4d2c8,checks?M.greenChecks:M.granite)
}

export function gallery(ctx,g,right,gate,mei){
  const {b,site}=ctx
  const left=-5.74,centre=(right+left)*.5
  const depth=mei?4.363:4.927,r=depth+.313
  site.plaza(...g(centre,3.471),right-left+4.731,12.976,g.a,'stone')
  const podium=g.sub(centre,(r-2.819)/2)
  b.cub(podium,0,(porchY-.112)/2,0,right-left,porchY+.112,r+2.819,0xbdbbb2,M.granite)
  site.platform(...podium(),right-left,r+2.819,g.a,porchY)
  b.floor(podium.x,porchY+.0025,podium.z,right-left,r+2.819,0xbdb9ac,g.a,M.arcadeStone)
  site.plaza(...g(gate,-5.064),7.936,5.981,g.a,'forecourt')
  // A shallow continuous tread between flights avoids an abrupt drop
  // off the front and back edges of the podium. The end ramps stay clear.
  const edge=(p,q,z)=>{
    if(q-p<.04)return
    const h=(porchY-.054)*.5,u=(p+q)/2
    b.cub(g,u,(h-.121)*.5,z,q-p,h+.121,.471,0xb4b3ac,M.granite)
    site.platform(...g(u,z),q-p,.471,g.a,h,h,1)
  }
  edge(left-.394,gate-3.92,-3.054)
  edge(gate+3.92,right+.394,-3.054)
  // The side flights land BETWEEN the pillars, in gaps in the hedge
  // and bicycle rows. Regular spacing puts the first one behind the
  // tiled wind screen, and two more against a pier.
  const flights=mei?[[19.453,3.086],[31.333,4.226],[58.937,4.067],[81.168,4.211]]:
    [[12.448,2.118],[28.938,1.757],[57.685,2.413],[81.93,1.964]]
  // Intentionally stop the slab, canopy and handrails short of the portal.
  for(const [a,d] of [[left+.28,gate-5.107],[gate+5.107,right-.28]]){
    wing(ctx,g,a,d,mei,depth)
    b.cub(g,(d+a)/2,porchY-.087,r+.003,d-a+.454,.168,.085,0x979a96,M.granite)
    let last=a-.28
    for(const [x,w] of flights){
      if(x<a||x>d)continue
      edge(last,x-w*.5,r+.235)
      last=x+w*.5
      stoneSteps(ctx,g.sub(x,r+.564),w,1.127,porchY+.054,3,-.054)
    }
    edge(last,d+.28,r+.235)
  }
  // Allow a full turn between the ramp and the first facade, including
  // where the service screen returns across the north edge of Mei.
  for(let s of [-1,1]){
    const extension=s<0?1.394:mei?1.236:0
    const x=s>0?right:left
    if(extension){
      const f=g.sub(x+s*extension*.5,(r-2.815)*.5)
      b.cub(f,0,(porchY-.121)*.5,0,extension,porchY+.121,r+2.815,0xb4b5b4,M.granite)
      // The pale checked tiles continue up the inclined landing. End the
      // pattern in line with the right-hand post of the burger awning.
      if(!mei&&s<0){
        for(const [a,d,material,tint] of [[-2.815,1.31,M.greenChecks,0xfffcef],[1.31,r,M.arcadeStone,0xbdb9ac]]){
          const q=g.sub(x-extension*.5,(a+d)*.5)
          b.floor(q.x,porchY+.0025,q.z,extension,d-a,tint,q.a,material)
        }
      }else b.floor(f.x,porchY+.0025,f.z,extension,r+2.815,0xbdb9ac,f.a,M.arcadeStone)
      site.platform(...f(),extension,r+2.815,g.a,porchY)
    }
    endAccess(ctx,g,x+extension*s,s,r)
  }
  passage(ctx,g.sub(gate,0),mei?'梅苑':'兰苑',r)
  // The two aprons straddle the shopping path. The finish sits under
  // that path but above the grass, and stops at the main pavement.
  const start=r+1.299,end=mei?25.67:22.26
  const apron=g.sub(gate,(end+start)*.5)
  const width=mei?8.614:7.833,len=end-start
  const patch=site.plaza(...apron(),width,len,g.a,'parking')
  patch.draw=b=>{
    b.floor(apron.x,-.048,apron.z,width,len,0xbdafa0,g.a,M.paving)
    for(let s of [-1,1]){
      const [x,z]=apron(s*(width*.5-.129),0)
      b.floor(x,-.044,z,.218,len,0x9e9589,g.a,M.granite)
    }
  }
  site.southRide.arcades??=[]
  const lane={name:mei?'梅苑':'兰苑',g,gate,r,left,right,end,flights,shops:[],parked:[]}
  site.southRide.arcades.push(lane)
  return lane
}

