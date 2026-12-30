import {M} from './mesh.js'
import {compressors} from './teaching-forecourt.js'
import {largeStudy} from './teaching-hall.js'
import {point,alloy,stoneSteps,curtain} from './route-facade.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {serviceTrike,sharedCycle} from './shared-cycles.js'
import {topiary} from './topiary.js'
import {bareTree} from './route-grove.js'
import {cycleRow} from './quad-cycles.js'
import {rails} from './teaching-wing.js'
import {linkFrame,halls,westernPassage,westernWidth,zone} from './teaching-plan.js'
import {slab,finish,canopy,partition,skirting,luminaire,glassBank,exitPanel,west,china,pool,grate} from './teaching-kit.js'
import {fireCase,directory,bench,storage,caution} from './teaching-objects.js'

export const eastern=-83.07,western=westernPassage
const y=.528
function rail(ctx,g,w,level){
  rails(ctx.b,g,level,w,Math.ceil(w/1.482))
  ctx.site.block(...g(),w,.133,g.a,'rail',level+1.056)
}

function doors(ctx,h){
  const {b,site}=ctx,s=h.side,a=s<0?Math.PI:0
  const g=h.f.sub(eastern,s*20.18,a)
  slab(ctx,g,6.28,13.72,y,0xccc9be,M.hallFloor)
  zone(site,h,g,6.28,13.72,h.name+' · 连廊入口','lobby'+h.id)
  canopy(ctx,g,6.28,13.72,3.831,4.523)
  pool(ctx,g.sub(0,-4.948),6.19,3.88,h.id===3?.138:.227)
  pool(ctx,g.sub(0,1.916),6.19,9.867,.098)
  for(const side of [-1,1]){
    const q=g.sub(side*3.044,0,-side*west)
    if(q.x<eastern){
      // Beside the corridor door a separate green pair opens under
      // the return flight. Stop short of the first 2.01 m of this wall.
      const back=h.f.sub(q.x,s*21.187,west)
      partition(ctx,back,11.694,.197,0,4.435)
      skirting(b,back.sub(0,.104),11.669,y)
    }else{
      partition(ctx,q,13.71,.197,0,4.435)
      skirting(b,q.sub(0,.104),13.661,y)
    }
    if(side<0){
      if(h.id===2)storage(ctx,q.sub(4.566,.386),y,3)
      b.cub(q,0,2.231,.119,5.334,2.99,.115,0x93a1aa,M.glassBrick)
      b.cub(q,0,.702,.158,5.532,.118,.255,0xb4b6b6,M.granite)
      b.cub(q,-4.638,2.484,.151,2.741,1.697,.085,0x879eae,M.studyGlass)
    }else{
      if(h.id===3)storage(ctx,q.sub(-4.556,.371),y,3)
      else directory(b,q.sub(-2.106,.122),2.143,'← 教二   教三 →',2.087)
      fireCase(ctx,q.sub(4.348,.122),y)
      bench(ctx,q.sub(-.193,.511),y,false)
    }
  }
  if(h.id===2)luminaire(ctx,g.sub(0,-5.15),3.828,.378)
  const door=g.sub(0,-2.368)
  glassBank(ctx,door,5.981,y,3.823,0x2a4687,2.667,true)
  exitPanel(b,door.sub(0,-.219,Math.PI),3.274)
  if(h.id===3){
    // The west stair landing already extends to the glass doors in 3.
    const pass=h.f.sub(western,19.085)
    finish(ctx,h,pass,4.53,3.15,'教三 · 西梯厅','rear3',.197,true)
    canopy(ctx,pass,4.53,3.15,3.869,4.63)
    for(const sign of [-1,1]){
      const face=pass.sub(sign*2.174,0,-sign*west)
      partition(ctx,face,3.148,.183,0,4.581)
      skirting(b,face.sub(0,.097),3.149,y,false)
    }
    return
  }
  const outer=h.f.sub(western,-16.717,Math.PI)
  // On the other side in 2 the first three metres are the green stair doors.
  const end=outer.sub(-1.911,1.633,west)
  partition(ctx,end,4.691,.183,0,4.581)
  skirting(b,end.sub(0,.097),4.654,y,false)
  const face=outer.sub(1.911,0,-west)
  partition(ctx,face,7.956,.183,0,4.581)
  skirting(b,face.sub(0,.097),7.917,y,false)
  const pass=outer.sub(0,-.021)
  // From the end of the top tread to the edge of the north corridor.
  const inner=-12.79,step=linkFrame.z+24.036+2.153/2-h.z
  slab(ctx,h.f.sub(western,(inner+step)/2,Math.PI),3.931,inner-step,y,0xc9c6bf,M.hallFloor)
  canopy(ctx,pass,3.93,7.911,3.869,4.63)
  pool(ctx,pass,4.1,7.92,.194)
  zone(site,h,pass,3.931,7.911,'教二 · 西梯厅','rear2')
  const gate=h.f.sub(western,-19.884)
  glassBank(ctx,gate,3.842,y,3.859,0xb5c0c1,2.604,true)
  exitPanel(b,gate.sub(0,.106),3.358)
  caution(ctx,gate.sub(-1.296,1.636,-.273),y)
  b.cub(gate,0,y+.003,0,3.854,.009,.213,0x484846,M.hallFloor)
  b.cub(pass,0,3.789,.361,.292,.157,.392,0x697272,M.metal)
  b.cub(pass,0,3.706,.361,.176,.023,.318,0xc8bc9a,M.panel)
}

// The riding lane cuts through both structures at grade. The first arcade
// has a raised portico. The western one has a long level floor and short
// flights at the two entrances. There are no step colliders across the lane.
function apron(ctx,deck,w){
  // The bikes and the columns stand on one continuous paved surface.
  // Blend back to the existing yard grade without a side flight or rail.
  const {b,site}=ctx,d=4.321
  const face=deck.sub(-3.145,0,-west),p=face.sub(0,d/2)
  const at=(side,v)=>point(face,side*w/2,v?-.041:y,v*d)
  b.quad(at(-1,1),at(1,1),at(1,0),at(-1,0),0x9d9d96,M.schoolCourt,[0,0,w,0,w,d,0,d])
  const ramp=site.platform(...p(),w,d,p.a,y,-.041)
  // The last 31 cm descend below zero. The finish continues to the
  // courtyard slab even there, above the generic paving underneath.
  ramp.stack=x=>{
    const height=y-(face.x-x)*(y+.041)/d
    return height<0?height:Math.max(.0011,height)
  }
  for(const s of [-1,1]){
    const edge=p.sub(s*(w/2-.091),0,west)
    b.cub(edge,0,.211,0,d,.712,.214,china,M.smallTile)
    b.cub(edge,0,.582,0,d+.042,.063,.248,0xaaa99e,M.granite)
    site.block(...edge(),d,.237,edge.a,'edge',.62)
  }
  const seam=face.sub(0,.038)
  b.cub(seam,0,y-.002,0,w-.28,.014,.072,0x747873,M.metal)
}

function colonnade(ctx,east){
  const {b,site}=ctx,x=east?eastern:western
  const half=east?18.72:25.1,w=east?6.29:westernWidth
  const g=linkFrame.sub(x,0),depth=half*2
  canopy(ctx,g,w,depth,4.007,4.571)
  b.cub(g,0,8.071,0,w+.337,.38,depth,0xdddfdc,M.smallTile)
  b.cub(g,0,8.298,0,w+.456,.074,depth+.04,0x959fa3,M.metal)
  b.cub(g,0,8.361,0,w+.512,.051,depth,0xe5e6e6,M.panel)
  if(east){
    // The apron and the raised landing run from the top riser to
    // the first indoor tile in 2. Share both edges, including the ramp.
    const step=-3.817,run=2.17,top=step+run/2,deck=g.sub(0,(half+top)/2)
    slab(ctx,deck,w,half-top,y,0x92938f,M.schoolCourt)
    slab(ctx,g.sub(0,-17.976),w,1.488,y,0xa4a6a3,M.schoolCourt)
    stoneSteps(ctx,g.sub(0,step,Math.PI),w,run,.585,4,-.057)
    stoneSteps(ctx,g.sub(0,-16.151),w,2.163,.585,7,-.057)
    // The east edge is the flush entrance to 2-100, not a second stair.
    apron(ctx,deck,half-top)
    // 16.3–17.9 s. Both short flights are open between tiled
    // reveals. The raised lip facing the cycles ends at the first pier.
    const edge=g.sub(-w/2+.143,-3.813)
    b.cub(edge,0,.207,0,.289,.585,2.174,china,M.smallTile)
    b.cub(edge,0,.509,0,.323,.067,2.171,0xb8b7ae,M.granite)
    site.block(...edge(),.303,2.174,0,'edge',.543)
    for(const s of [-1,1]){
      const cheek=g.sub(s*(w/2-.221),-16.155)
      b.cub(cheek,0,.216,0,.447,.572,2.179,china,M.smallTile)
      b.cub(cheek,0,.524,0,.487,.066,2.193,0xb2b0a3,M.granite)
      site.block(...cheek(),.477,2.194,0,'edge',.558)
    }
    pool(ctx,g.sub(0,6.937),w,22.392,.115)
  }else{
    // At 35 s and again at 46 s, the return stairs to 3 begin right by
    // the bikes on the north side of the lane. A high covered landing
    // continues from the top step all the way to the bright corridor.
    const toe=-14.046,landing=-16.643,lowerEnd=22.959
    slab(ctx,g.sub(0,(toe+lowerEnd)/2),w,lowerEnd-toe,.011,0x787974,M.schoolCourt)
    slab(ctx,g.sub(0,(-half+landing)/2),w,half+landing,y,0x8a8a82,M.schoolCourt)
    stoneSteps(ctx,g.sub(0,(toe+landing)/2),4.514,toe-landing,y-.011,7,.011,0xa09e92)
    stoneSteps(ctx,g.sub(0,24.036,Math.PI),w,2.153,.517,5,.011)
    for(const sign of [-1,1]){
      const side=g.sub(sign*2.586,(toe+landing)/2)
      b.cub(side,0,.239,0,.667,.551,toe-landing,china,M.smallTile)
      b.cub(side,0,.526,0,.696,.076,toe-landing+.068,0xb6b5ad,M.granite)
      site.block(...side(),.671,toe-landing,g.a,'edge',.573)
      const p=g.sub(sign*2.592,-20.852,west)
      partition(ctx,p,8.353,.539,0,4.16,0xddddcf,M.smallTile)
      const f=p.sub(0,-sign*.281,sign>0?Math.PI:0)
      b.cub(f,.181,2.347,.023,3.868,2.472,.099,0x414b55,M.glass)
      for(let i=0;i<6;i++)b.cub(f,.181,1.147+i*.443,.128,4.029,.175,.198,china,M.smallTile)
      const bracket=sign<0?g.sub(-3.719,-14.156,-.337):g.sub(1.501,-13.114,.349)
      if(site.valid(...bracket(),.745)){
        sharedCycle(ctx,bracket,site.floor(...bracket()),.952,sign>0?6:1)
        site.block(...bracket(),.581,1.662,bracket.a,'prop',1.146)
      }
    }
    caution(ctx,g.sub(2.325,16.343,-.156),.011)
    pool(ctx,g,w,depth,.219)
    pool(ctx,g.sub(0,-20.701),w,7.481,.115)
  }
  const spaces=east?[-18.201,-14.557,-5.193,-2.317,4.799,11.17,17.973]:[-24.531,-18.639,-13.907,-5.368,.018,5.938,12.03,18.052,24.53]
  for(const s of [-1,1]){
    const q=g.sub(s*(w/2-.312),0,west)
    // The eastern beam is flush over the tiled wall of 2-100.
    if(east&&s>0)b.cub(q,0,4.284,0,depth,.556,.738,0xe8e8e3,M.smallTile)
    else b.cub(q,0,4.176,0,depth,.714,.738,0xe8e8e3,M.smallTile)
    b.cub(q,0,7.918,0,depth,.715,.714,0xdddeda,M.smallTile)
    b.near(103,()=>rails(b,q.sub(0,s*.146),4.512,depth,Math.round(depth/1.52)))
    for(const v of spaces){
      const p=g.sub((w/2-.367)*s,v)
      if(east&&s>0&&v>=-5.193&&v<17){
        // Carry the open upper gallery on the room wall over the doors.
        b.cub(p,0,6.0765,0,.697,3.425,.746,china,M.smallTile)
        site.block(...p(),.697,.746,p.a,'column',7.789,4.364)
        continue
      }
      const bottom=east&&(v>-2.7||v< -17)?y:-.061
      b.cub(p,0,(bottom+7.789)/2,0,.697,7.789-bottom,.746,china,M.smallTile)
      b.cub(p,0,bottom+.033,0,.708,.068,.761,0x9d9a91,M.granite)
      site.block(...p(),.733,.782,p.a,'column',7.789)
      if(s>0)b.cub(g,0,4.086,v,w,.436,.642,0xe5e6e2,M.smallTile)
    }
  }
  if(!east)for(let s of [-1,1]){
    const q=g.sub(0,s*20.21)
    if(s>0)luminaire(ctx,q,3.997,.381)
    b.cub(q,0,4.144,0,w+.541,.797,.439,china,M.smallTile)
  }
  for(const z of [-12.846,1.744,14.746]){
    const p=g.sub(0,z)
    if(east&&z>0){
      // White covers above the two pools cast by the study room.
      b.post(...p(),3.971,4.007,.214,0xb7b8ac,16,.218,M.metal)
      b.post(...p(),3.898,3.976,.113,0xe3e3d7,16,.192,M.panel)
      b.post(...p(.026,-.422),3.966,4.007,.068,0xbabcad,10,.073,M.metal)
    }else luminaire(ctx,p,4.003,east?.087:.096)
  }
}

function hedge(ctx,q,w,d){
  const {b,site}=ctx
  b.cub(q,0,.085,0,w,.294,d,0x999988,M.granite)
  b.cub(q,0,.242,0,w+.077,.066,d+.074,0xb7ae98,M.granite)
  b.cub(q,0,.275,0,w-.354,.027,d-.31,0x7a674d,M.gravel)
  topiary(ctx,q,.277,w-.543,d-.457,.946)
  site.block(...q(),w,d,q.a,'bed',1.192)
}
function globe(ctx,g){
  const {site}=ctx
  place(ctx,'school:globe',g,-.049,(b,f)=>{
    b.post(0,0,0,.418,.163,0x47484e,10,.124,M.metal)
    b.post(0,0,.391,4.455,.078,0x73777b,9,.054,M.metal)
    b.post(0,0,4.206,4.417,.12,0x69696d,10,.193,M.metal)
    b.post(0,0,4.367,4.659,.194,0xfff8e8,14,.294,M.schoolLight)
    b.post(0,0,4.658,4.713,.31,0x656d72,14,.317,M.metal)
    b.post(0,0,4.712,4.763,.312,0x6a7071,14,.174,M.metal)
  },98)
  site.pole(...g(),.134,'lamp',4.672)
  site.lights.push({x:g.x,z:g.z,r:9.318,y:4.523,strength:.865})
  pool(ctx,g,.433,.433,.786,2)
}


// Low porch on the north face of 2-100, recorded walking west at
// 9–14 s. The single flight climbs in the direction of travel. There
// is a flat landing behind the long rail, no stairs across the lane.
export const porchFoot=linkFrame.sub(-53.316,-4.255,west),porchHeight=1.233
function pavilion(ctx){
  const {b,site}=ctx
  largeStudy(ctx)
  const wall=linkFrame.sub(-61.445,-2.048,Math.PI)
  const roof=wall.sub(0,2.367),p=porchFoot,w=4.408,d=3.123,top=porchHeight
  canopy(ctx,roof,22.961,4.926,4.846,5.268)
  b.cub(roof,0,5.133,2.396,23.023,.219,.214,0xb4b5af,M.granite)
  b.cub(roof,0,4.689,2.242,22.89,.598,.421,china,M.smallTile)
  for(let i=0;i<6;i++){
    const u=(i-2.5)*3.746
    b.cub(roof,u,4.821,-.209,3.456,.067,4.277,0x265671,M.panel)
    for(let j=-3;j<=3;j++)b.cub(roof,u+.462*j,4.792,-.209,.043,.052,4.271,0x487589,M.metal)
    b.cub(roof,u-1.873,4.586,-.171,.349,.566,4.492,china,M.smallTile)
    if(i%2===0)luminaire(ctx,roof.sub(u,1.158),4.756,.277)
  }
  // The step's inner edge meets the tiled north wall. Outside, a
  // half-height return closes the hollow ends of the stone treads.
  stoneSteps(ctx,p.sub(0,-d/2),w,d,top+.041,9,-.041,0xa7a69f)
  const end=19.343,run=end-d
  const landing=p.sub(0,-(end+d)/2)
  slab(ctx,landing,w,run,top,0xa4a59d,M.schoolCourt)
  b.cub(landing,w/2,top*.5-.036,0,.133,top+.007,run,0xc9c9bb,M.smallTile)
  b.cub(landing,w/2-.082,top-.028,0,.319,.071,run+.016,0xbdbcb4,M.granite)
  pool(ctx,landing,w,run,.272)
  pool(ctx,p.sub(0,-2.418),w,4.733,.373)
  for(let i=0;i<9;i++){
    const z=(i+.5)*d/9,h=(i+1)*(top+.041)/9-.041
    b.cub(p,w/2+.011,h/2-.069,-z,.093,h+.055,d/9+.001,0xcccac2,M.smallTile)
    b.cub(p,w/2-.029,h-.025,-z,.213,.053,d/9+.012,0xb1b0ab,M.granite)
  }
  const edge=p.sub(w/2-.146,0)
  for(let i=0;i<4;i++){
    const v=(.05+i*.309)*d,h=top*(1/9+i*8/27)
    b.post(...edge(0,-v),h-.097,h+1.087,.032,alloy,9,.031,M.metal)
    b.post(...edge(0,-v),h-.158,h+.043,.067,0xbfc3c3,10,.049,M.metal)
  }
  for(let i=0;i<5;i++){
    const h=.199+i*.218,r=i===4?.042:.018
    b.rod(point(edge,0,h+.064,.036),point(edge,0,h+top,-d+.139),r,alloy,9,r,M.metal)
    b.rod(point(edge,0,h+top,-d+.139),point(edge,0,h+top,-d-.016),r,alloy,9,r,M.metal)
  }
  site.block(...edge(0,-d/2),.157,d,edge.a,'rail',top+1.09)
  rail(ctx,edge.sub(0,-(end+d)*.5,west),run,top)
  for(const [x,y] of [[-50.414,-.069],[-61.445,top],[-72.291,top]]){
    const q=linkFrame.sub(x,-6.171)
    b.cub(q,0,(4.738+y)/2,0,.746,4.738-y,.722,china,M.smallTile)
    site.block(...q(),.746,.722,q.a,'column',4.738)
  }
  // The tall cream cabinet between two bright windows, then the
  // condenser racks and pipes behind the stainless-steel balustrade.
  const box=wall.sub(-.353,.453)
  b.cub(box,0,top+1.056,0,.941,2.112,.763,0xd9d8c8,M.panel)
  b.cub(box,0,top+2.114,0,1.008,.058,.849,0x7e8487,M.metal)
  b.cub(box,.373,top+1.084,.411,.023,.334,.062,alloy,M.metal)
  b.face(box,0,top+1.79,.387,.511,.116,0x446899,M.metal)
  b.face(box,0,top+.282,.387,.796,.391,0x8a8f8d,M.perforated)
  site.block(...box(),.984,.824,box.a,'prop',top+2.118)
  const rack=wall.sub(6.787,3.309)
  compressors(ctx,rack,top,[2,2,1])
  b.cub(rack,0,top+1.751,0,3.86,.092,1.123,0x8f9393,M.metal)
  // Last 5 m have high narrow windows and a drain below a flush wall.
  const endWall=wall.sub(13.739,1.503)
  partition(ctx,endWall,5.041,3.006,-.097,5.021,china,M.smallTile)
  for(const u of [-1.577,0,1.577])curtain(b,endWall,u,1.936,1.528,1.103,2.223,2,[1.556],0x607481,alloy)
  b.cub(endWall,0,.083,1.547,5.081,.241,.21,0x8c9395,M.granite)
  grate(b,endWall.sub(0,1.866),-.034,5.134,.288)
  const pipe=wall.sub(11.056,4.079)
  b.post(...pipe(),-.042,4.971,.079,0x8a9396,9,.079,M.metal)
  rail(ctx,wall.sub(11.131,3.745,west),1.581,top)
  // The eastern gable is seen first, behind the hedge and utility trikes.
  const side=linkFrame.sub(-50.029,4.619,west)
  b.cub(side,0,4.747,.061,13.298,.503,.179,china,M.smallTile)
  b.cub(side,0,2.474,.042,13.291,4.356,.066,0xd6d6cb,M.smallTile)
  for(let i=-2;i<=2;i++)b.cub(side,i*2.197,1.184,.083,.451,1.871,.062,0x6f7778,M.perforated)
  b.post(...side(5.349,.182),.05,4.92,.071,alloy,9,.071,M.metal)
  const seam=side.sub(6.11,.125)
  b.face(seam,0,3.052,0,.733,2.727,0xd4d9cc,M.studyGlass)
  for(const y of [1.691,2.664,3.805,4.411])b.cub(seam,0,y,.034,.808,.066,.048,0x72797e,M.metal)
  for(const x of [-.389,.389])b.cub(seam,x,3.051,.034,.052,2.797,.047,0x72797e,M.metal)
  const trikes=[[-48.047,-.234,1.733,true],[-48.937,-3.398,.12,true],[-51.247,-3.581,Math.PI+.032,false]]
  for(const [x,z,a,closed] of trikes){
    const f=linkFrame.sub(x,z,a)
    serviceTrike(ctx,f,site.floor(...f()),closed,true)
  }
  b.cub(wall,0,-.041,4.547,21.314,.02,.122,0x8b8880,M.metal)
  pool(ctx,wall.sub(-5.089,4.811),11.83,3.602,.219)
}

// At the avenue entrance the hedge is broken by round shrubs. The
// translucent, ribbed cycle shelter behind them runs north to south.
function cycleShelter(ctx){
  const {site,b,clear}=ctx,g=linkFrame.sub(-30.383,4.992,west)
  const half=8.774,steel=0x687674
  const edge=(u,v)=>point(g,u,2.829-.081*v*v,v)
  for(let j=0;j<9;j++){
    const a=half*(j/4.5-1),d=half*((j+1)/4.5-1)
    for(let k=0;k<8;k++){
      const v=.586*(k-4),z=v+.586
      clear.quad(edge(a,v),edge(a,z),edge(d,z),edge(d,v),0x306958,M.canopyGlass)
      if(j===0)b.beam(g(-half,v),g(half,v),edge(0,v)[1]-.036,.052,.071,steel,M.metal)
    }
    for(let u of j?[d]:[a,d]){
      for(let k=0;k<8;k++)b.rod(edge(u,.586*(k-4)),edge(u,.586*(k-3)),.041,steel,6)
    }
  }
  for(const s of [-1,1]){
    b.cub(g,0,2.325,s*2.342,17.746,.138,.101,0x294f47,M.metal)
    b.cub(g,0,2.411,s*2.348,17.825,.046,.147,alloy,M.metal)
  }
  for(let i=0;i<=4;i++){
    const u=(i-2)*4.245
    b.cub(g,u,1.346,0,.18,2.814,.201,steel,M.metal)
    b.cub(g,u,.178,0,.266,.419,.287,0x808789,M.granite)
    b.cub(g,u,2.301,0,.149,.107,4.562,steel,M.metal)
    for(let s of [-1,1])b.rod(point(g,u,1.804,.084*s),point(g,u,2.313,1.225*s),.044,alloy,7)
    site.block(...g(u,0),.252,.271,g.a,'column',2.818)
    if(i===1||i===3){
      const p=g.sub(u,.182)
      b.cub(p,0,1.618,0,.676,.904,.062,0xd8ddd1,M.metal)
      b.label(p,0,1.784,.043,.573,.113,'非机动车',0x1a665e,{size:22})
      b.label(p,0,1.534,.043,.298,.321,'P',0xffffff,{bg:'#27666d',size:35})
      b.label(p,0,1.301,.043,.458,.086,'有序停放',0x1a665e,{size:20})
    }
  }
  for(const s of [-1,1])cycleRow(ctx,g.sub(0,s*1.117,s===1?0:Math.PI),21,.765,739+s,true,.181)
  for(let j=-2;j<=2;j++){
    const p=g.sub(3.576*j,3.323)
    b.post(...p(),-.073,.058,.922,0x868980,18,.938,M.granite)
    b.post(...p(),.059,.068,.825,0x60523b,18,.82,M.gravel)
    topiary(ctx,p,.062,1.926,1.832,1.433+(j%2)*.169,'laurel',true)
    site.pole(...p(),.872,'hedge',1.532)
  }
}
// Pier and slit lights seen beyond the last bikes as the lane reaches 3.
function slitWindows(ctx){
  const {b}=ctx,f=linkFrame.sub(-78.385,-17.231)
  partition(ctx,f,2.892,2.999,-.087,8.082,china,M.smallTile)
  b.cub(f,.165,4.181,1.512,1.706,7.818,.067,0x343d4a,M.glass)
  for(let j=0;j<15;j++)b.cub(f,.165,.484+.528*j,1.592,1.817,.264,.197,0xe8e6de,M.smallTile)
  b.cub(f,1.305,4.276,1.523,.224,8.401,.317,0xd7d7d1,M.smallTile)
  const bed=linkFrame.sub(-75.788,-16.094)
  hedge(ctx,bed,1.842,2.48)
  // The raised bed already blocks the full footprint of the trunk.
  bareTree(ctx,bed.sub(-.304,.282),.512,false,false,{y:.282,plane:true,enclosed:true})
  // The other side of the stairs is open to a bed behind the pier.
  // The slats stop at the landing, before the opening into building 3.
  const westBed=linkFrame.sub(-87.051,-16.8)
  hedge(ctx,westBed,1.704,3.641)
  topiary(ctx,westBed.sub(-.033,.185),.611,1.575,2.72,2.532,'laurel',true)
  const screen=westBed.sub(.806,-1.206,west)
  for(let i=0;i<6;i++)b.cub(screen,0,1.026+i*.484,0,1.194,.194,.142,china,M.smallTile)
  const edge=f.sub(-1.491,.049,-west)
  for(let j=0;j<7;j++)b.cub(edge,0,.889+.459*j,.042,2.033,.179,.11,china,M.smallTile)
}

function windows(ctx){
  const {b}=ctx
  const f=linkFrame.sub(-56.652,-18.72)
  // Blue curtains and warm, occupied rooms alternate by bay, never by frame.
  for(let k=0;k<5;k++)for(let i=0;i<10;i++){
    const u=(i-4.5)*4.704,y=1.096+k*4.126
    const v=k===1||k===2?.871:.233
    if((i+k*2)%3===1&&k!==0)continue
    const q=f.sub(u,v)
    for(let j=0;j<4;j++){
      const x=(j-1.5)*.859
      b.face(q,x,y+1.256,.036,.794,2.338,(i+3*k)%4?0x8591ce:0xe0d5b9,M.studyGlass)
      b.cub(q,x,y+.503,.064,.856,.064,.053,alloy,M.metal)
      b.cub(q,x,y+1.858,.061,.841,.059,.049,alloy,M.metal)
    }
    if(k>0&&i%3!==1){
      place(ctx,'ac',q.sub(1.779,.64),y+.449,acUnit,92)
      b.near(50,()=>{
        b.rod(point(q,1.434,y+.416,.812),point(q,.976,y+.186,.793),.036,0xb1aea9,6)
        b.rod(point(q,.976,y+.186,.793),point(q,.969,y+.182,0),.036,0xb1aea9,6)
      })
    }
    if(k===0&&i%3===1){
      for(let j=0;j<2;j++)place(ctx,'ac',q.sub(1.62,.612),.291+j*.827,acUnit,97)
      ctx.site.block(...q(1.62,.621),1.157,.743,0,'prop',1.932)
    }
  }
}

// The lane has one continuous parking stripe on the north edge.
// White bicycle stencils recur in the gaps between dispatch groups.
function cycleMark(b,g,y){
  b.near(49,()=>{
    const uv=b.atlas.draw('school:cycle-mark',148,92,c=>{
      c.strokeStyle='#ece6cb';c.lineWidth=6;c.lineJoin='round';c.lineCap='round'
      for(let x of [33,113]){
        c.beginPath();c.arc(x,56,24,0,Math.PI*2);c.stroke()
      }
      c.beginPath()
      for(const [x,z] of [[33,56],[56,26],[69,56],[33,56],[69,56],[100,26],[56,26],[52,15]])c.lineTo(x,z)
      c.moveTo(43,15);c.lineTo(62,15)
      c.moveTo(113,56);c.lineTo(94,10);c.lineTo(111,10)
      c.stroke()
      c.globalCompositeOperation='destination-out'
      for(let i=0;i<132;i++)c.fillRect((i*27)%148,(i*i*17)%91,1+i%4,1+i%3)
    })
    b.floor(g.x,y,g.z,1.047,.683,0xc4bbab,g.a,M.sign,uv)
  })
}

function courtPaving(ctx,g){
  const {b,site}=ctx
  site.schoolLane.flush=true
  site.schoolLane.finish=0x97948c
  // 17 s: the lane continues past a double cover, level with the road.
  const access=g.sub(-88.016,-9.39)
  b.cub(access,0,-.004,0,1.709,.025,.869,0x5d5a4e,M.metal)
  for(const i of [-1,1]){
    const panel=access.sub(i*.417,0)
    b.cub(panel,0,.006,0,.804,.017,.818,0x978d7e,M.roadSlab)
    b.near(28,()=>{
      for(const s of [-1,1]){
        b.cub(panel,s*.318,.014,.131*s,.033,.009,.091,0x373a36,M.metal)
        b.cub(panel,s*.318,.017,.131*s,.044,.006,.021,0x82847c,M.metal)
      }
    })
  }
  // Granite ribbons aligned to the row ends; the path through the
  // central gap connects the colonnades without an extra threshold.
  for(let x of [-121.25,-115.813,-103.468,-98.031,-92.594])b.cub(g,x,-.036,-.04,.644,.011,2.621,0x8e8e87,M.schoolDeck)
  for(let z of [-5.887,-3.225,-.391,2.409,5.271,8.156])
    b.cub(g,-108.484,-.036,z,4.872,.011,.639,0x8f9089,M.schoolDeck)
  for(let [x,z,w,d] of [[-108.64,-7.209,33.953,.137],[-107.39,-17.572,37.714,.167],[-126.703,1.707,.144,15.167]]){
    grate(b,g.sub(x,z),-.021,w,d,0x908e84)
  }
  for(let x of [-110.806,-106.064])for(let z of [-4.302,5.244]){
    const p=g.sub(x,z)
    b.cub(p,0,-.031,0,.59,.031,.512,0x636360,M.metal)
    grate(b,p,.004,.515,.433)
  }
  for(let x of [-40.04,-57.673,-70.539,-102.673,-121.262,-142.375,-175.825])
    cycleMark(b,g.sub(x,-12.086),-.016)
  for(let s of [-1,1]){
    for(let z of [-5.562,2.611,10.247]){
      const q=g.sub(-108.63+3.465*s,z,west*s)
      cycleMark(b,q,-.017)
    }
  }
  pool(ctx,g.sub(-107.81,2.418),39.995,30.471,.227)
  pool(ctx,g.sub(-108.179,-14.424),18.423,11.719,.264)
  // Tall flush of light in the court, from the lit rooms visible
  // behind the riders, with darker pockets below the hedge.
  for(const [x,z] of [[-94.527,5.45],[-109.136,.021],[-117.387,-5.879],[-119.527,14.067],[-96.938,-11.344]]){
    pool(ctx,g.sub(x,z),5.41,6.514,.334)
  }
  for(let x of [-40.11,-55.68,-64.933,-73.761,-156.119,-173.912])pool(ctx,g.sub(x,-11.6),8.214,6.447,.163)
  // Dense hedge between the green shelter and the small truck bay.
  const bed=g.sub(-40.275,-2.844)
  b.cub(bed,0,-.014,0,11.799,.119,6.29,0x676343,M.gravel)
  b.cub(bed,0,.029,-3.036,11.911,.171,.196,0x9b998e,M.granite)
  for(const s of [-1,1])b.cub(bed,s*5.848,.038,0,.131,.168,6.309,0x9b998e,M.granite)
  site.block(...bed(),11.835,6.277,bed.a,'bed',.902)
  topiary(ctx,bed.sub(0,-.901),.053,11.065,.901,.883)
  for(let j=-2;j<=2;j++){
    const q=bed.sub(2.201*j,.843)
    topiary(ctx,q,.034,2.902,2.457,2.063+.197*(j%2),'laurel',true)
  }
  bareTree(ctx,bed.sub(4.217,.91),.686,false,false,{y:.039,plane:true,enclosed:true})
  // A dense bed and low rounded shrubs by the dark western passage.
  const court=g.sub(-121.13,2.925)
  hedge(ctx,court,8.049,2.812)
  for(let j=-2;j<=2;j++)topiary(ctx,court.sub(1.564*j,0),.408,1.916,1.997,1.477,'laurel',true)
  for(const s of [-1,1])hedge(ctx,g.sub(-107.518+14.183*s,-19.964),8.395,2.963)
}

export function teachingPassages(ctx){
  const {b,site}=ctx,g=linkFrame
  for(let h of [halls[2],halls[3]])doors(ctx,h)
  for(const e of [true,false])colonnade(ctx,e)
  const plaza=site.plaza(...g(-106.756,-.007),46.983,46.091,0,'stone')
  plaza.draw=b=>b.floor(plaza.x,-.041,plaza.z,46.983,46.091,0xc3bfad,0,M.schoolDeck)
  // Meet the courtyard at the exact centre seam, also under the four
  // approach treads. A gap here leaves an invisible drop to the grass.
  const seam=plaza.x+plaza.w,edge=-26.662
  site.plaza(...g((seam+edge)/2,.519),edge-seam,37.915,0,'stone')
  site.plaza(...g(-131.249,.493),13.894,50.183,0,'stone')
  site.plaza(...g(-164.132,-14.466),62.833,8.819,0,'stone')
  pavilion(ctx)
  cycleShelter(ctx)
  windows(ctx)
  slitWindows(ctx)
  courtPaving(ctx,g)
  for(const [x,z,w,d] of [[-41,1.67,11.761,2.513],[-97.869,-2.29,13.966,2.384],[-115.841,7.281,13.837,2.166],
    [-103.157,17.179,18.065,2.571],[-141.516,1.95,8.926,2.199]])hedge(ctx,g.sub(x,z),w,d)
  for(const [x,z] of [[-34.702,-5.684],[-78.133,-13.429],[-125.36,-14.492],[-137.639,-4.414],[-162.714,-13.982],[-190.496,-13.523]])globe(ctx,g.sub(x,z))
  // Keep the marked riding lane free at both portals and across the parking
  // court. The white line separates the ranks of cycles from through traffic.
  for(let [a,z] of [[-199.44,-135.62],[-126.01,-87.151],[-79.368,-28.971]]){
    b.cub(g,(a+z)/2,.019,-11.449,z-a,.008,.087,0xf0efdf,M.stripe)
  }
  let seed=314
  for(const [x,z,n] of [[-42.833,-13.729,23],[-66.64,-13.738,20],[-96.248,-13.386,16],[-121.065,-13.765,9],[-101.717,-5.699,11],[-116.96,-5.699,12],
    [-98.718,2.351,16],[-114.208,3.342,6],[-115.842,10.623,16],[-149.681,-14.002,22],[-177.044,-13.756,23],[-192.165,-13.557,9]]){
    const q=g.sub(x,z,z>0?Math.PI:0),w=n*.765
    for(const s of [-1,1]){
      b.cub(q,0,-.027,1.187*s,w,.011,.092,0xefede2,M.stripe)
      b.cub(q,s*w/2,-.028,0,.084,.011,2.447,0xefede2,M.stripe)
    }
    cycleRow(ctx,q,n,.755,seed++,true,.247)
  }
  // A small rank just beyond the first line of piers. Both wheels
  // stand on the same contour of the sloping return to the court.
  for(const [i,x] of [-86.978,-87.794,-88.494,-89.429,-90.285].entries()){
    const q=g.sub(x,10.372+.098*(i%3),i%2===0?Math.PI:0)
    const lift=site.floor(...q()),size=.947
    if([-.724,0,.724].some(d=>!site.valid(...q(0,d),.326)))continue
    const id=[4,6,1,9,3][i]
    sharedCycle(ctx,q,lift,size,id)
    const body=site.block(...q(),.562,1.731,q.a,'prop',lift+1.169)
    site.southRide.cycles.push({f:q,body,id,size,y:lift,onRoad:false,court:true})
  }
  // Looking right from 2-100 at 20.7 s, the cycles stand against
  // a clipped hedge. Beyond it there are condensers under the windows.
  const bed=g.sub(-96.31,12.637)
  b.cub(bed,0,.119,0,14.334,.398,1.947,0x959185,M.granite)
  b.cub(bed,0,.335,0,14.382,.067,1.998,0xc0bba8,M.granite)
  b.cub(bed,0,.37,0,14.045,.023,1.652,0x756b59,M.gravel)
  topiary(ctx,bed.sub(-.489,.079),.373,12.854,1.332,1.067,'privet')
  topiary(ctx,bed.sub(6.347,-.063),.373,1.226,1.301,.874,'laurel',true)
  site.block(...bed(),14.382,1.998,0,'bed',1.444)
  compressors(ctx,g.sub(-92.322,17.885,Math.PI),-.041,[2,2,2])
  // Maintain the narrow planted strip along the drainage grates behind
  // the west row of bikes. Do not place the planting across either doorway.
  for(const [u,w] of [[-46.235,13.217],[-66.305,16.128],[-152.122,22.13],[-178.556,21.431]]){
    const p=g.sub(u,-16.063)
    hedge(ctx,p,w,1.103)
    grate(b,p.sub(0,.691),-.023,w,.213)
    for(let j=-1;j<=1;j++){
      const q=p.sub(w*.366*j,0)
      topiary(ctx,q,.312,1.678,1.432,j===1?1.856:1.483,'laurel',true)
    }
  }
  for(let i=0;i<8;i++){
    const q=g.sub(-193.193+i*6.795,-.417+Math.sin(i*2.341)*2.824,i*2.577)
    bareTree(ctx,q,.778,false,false,{y:-.034,plane:true})
    topiary(ctx,q.sub(.958,-1.379),-.039,2.823,2.626,1.49,'privet',true)
  }
  // The second row runs closer to the carriageway than the grove.
  // Leave the gap at the crossing and the globe light unobstructed.
  for(const [j,x] of [-143.634,-151.229,-158.316,-166.591,-177.884,-186.509,-193.477].entries()){
    const row=g.sub(x,-5.117+.473*Math.sin(j*8.824),j*2.335)
    bareTree(ctx,row,.722+.109*(j%3),false,false,{y:site.floor(...row()),plane:true})
  }
  const box=g.sub(-200.254,-9.593)
  for(let s of [-1,1]){
    b.cub(box,0,.022,s*1.973,4.358,.008,.106,0xe7bf54,M.stripe)
    b.cub(box,s*2.153,.022,0,.109,.008,3.992,0xe7bf54,M.stripe)
    b.cub(box,0,.022,0,.103,.009,5.805,0xe7bf54,M.stripe,s*.832)
  }
}
