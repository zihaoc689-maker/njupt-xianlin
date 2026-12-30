import {M} from './mesh.js'
import {gymDepth,courtDoors} from './teaching-plan.js'
import {stoneSteps,alloy} from './route-facade.js'
import {place} from './details.js'
import {slab,west,skirting,partition,luminaire,glassBank,canopy,finish,pool,vents,pillar} from './teaching-kit.js'
import {gymPortal} from './teaching-forecourt.js'
import {caution,fireCase} from './teaching-objects.js'

const iron=0x51575b,wood=0xddad56

export function schoolRow(b,g,paint=wood,face=0xeabe6a,top=0xf1c276,count=5){
  const pale=paint!==wood,trim=(5-count)*.662,leg=1.454-trim/2
  for(const u of [-leg,0,leg]){
    b.cub(g,u,.336,0,.067,.663,.107,iron,M.metal)
    b.cub(g,u,.304,.502,.043,.596,.061,iron,M.metal)
    b.cub(g,u,.041,.194,.081,.063,.825,iron,M.metal)
    b.cub(g,u,.675,-.008,.151,.066,.282,silver,M.metal)
    for(const z of [-.173,.56])b.cub(g,u,.013,z,.087,.023,.094,0x343330,M.metal)
  }
  b.cub(g,0,.731,0,3.432-trim,.058,.386,top,M.wood)
  b.cub(g,0,.521,-.141,3.355-trim,.357,.047,paint,M.wood)
  b.cub(g,0,.695,-.166,3.368-trim,.028,.046,0xc2a168,M.wood)
  b.cub(g,0,.652,.049,3.329-trim,.032,.242,silver,M.metal)
  b.cub(g,0,.679,.152,3.335-trim,.027,.038,iron,M.metal)
  b.cub(g,0,.409,.369,3.292-trim,.047,.069,silver,M.metal)
  for(let j=0;j<count;j++){
    const q=(j-(count-1)/2)*.662
    b.cub(g,q,.452,.399,.583,.058,.341,pale?0xe9d6aa:0xe3b261,M.wood)
    b.cub(g,q,.722,.576,.586,.317,.046,face,M.wood)
    b.cub(g,q,.527,.537,.041,.258,.044,alloy,M.metal)
    b.cub(g,q,.682,.599,.172,.033,.012,pale?0xb69256:0x936336,M.wood)
    b.cub(g,q,.888,.58,.537,.033,.05,face,M.wood)
    for(const s of [-1,1])b.cub(g,q+s*.243,.435,.373,.031,.094,.126,iron,M.metal)
  }
}
const silver=0xa5a9a9
function stationary(b,f){
  for(const s of [-1,1]){
    b.cub(f,.497*s,.057,0,.074,.074,.584,iron,M.metal)
    for(const a of [-1,1])b.cub(f,s*.493,.047,a*.273,.082,.091,.072,0x252726)
    b.rod([.34,.389,s*.131],[-.178,.641,s*.071],.028,iron,7)
    b.rod([-.146,.344,s*.103],[-.146+s*.166,.344+s*.086,s*.103],.021,alloy,6)
    b.cub(f,-.146+s*.166,.344+s*.086,s*.157,.095,.037,.143,0x181b1c)
  }
  b.cub(f,0,.116,0,1.001,.076,.071,iron,M.metal)
  for(const [x,y,x1,y1] of [[-.127,.114,-.296,.967],[-.232,.647,.287,.742],[.461,.119,.26,1.062]]){
    b.rod([x,y,0],[x1,y1,0],.044,0x353941,8,.039,M.metal)
  }
  b.rod([.327,.391,-.044],[.327,.391,.044],.266,0x292d32,17)
  b.rod([.327,.391,-.051],[.327,.391,.051],.207,0xa8abb2,16,.207,M.metal)
  b.rod([-.127,.343,-.073],[-.127,.343,.073],.147,iron,15)
  b.rod([.256,1.049,-.249],[.256,1.049,.249],.026,0x24272a,7)
  for(const s of [-1,1]){
    b.rod([.256,1.049,s*.239],[.338,1.143,s*.259],.027,0x202529,7)
    b.rod([.338,1.143,s*.259],[.442,1.173,s*.206],.026,0x202529,7)
    b.rod([.296,1.073,s*.106],[.414,1.124,s*.087],.022,0x24272a,7)
  }
  b.rod([.414,1.124,-.094],[.414,1.124,.094],.022,0x23252a,7)
  b.cub(f,.239,1.093,0,.105,.086,.116,0x33383d)
  b.ball(-.257,.974,0,.146,.056,.108,0x272a2d,8,4)
}
function rower(b,g){
  b.cub(g,0,.221,0,2.141,.107,.107,silver,M.metal)
  b.cub(g,-.41,.344,0,.277,.138,.333,iron)
  for(let s of [-1,1]){
    b.cub(g,.955*s,.077,0,.113,.142,.556,iron)
    b.cub(g,.103,.314,.19*s,.185,.314,.056,0x313740)
    b.rod([.431,.209,s*.061],[.826,.532,s*.069],.052,iron)
  }
  b.rod([.819,.528,-.102],[.819,.528,.102],.302,0x373b3e,19)
  b.rod([.819,.528,-.109],[.819,.528,.109],.237,alloy,15)
  b.rod([.521,.486,0],[.391,.994,0],.029,iron,7)
  b.cub(g,.382,.96,0,.059,.178,.229,iron)
  b.cub(g,.346,.974,0,.019,.099,.176,0x718288,M.screen)
  for(const s of [-1,1]){
    b.rod([.219,.581,s*.122],[.219,.581,s*.339],.037,0x292929,7)
    b.rod([.146,.291,s*.171],[.012,.449,s*.212],.023,0x171819,6)
  }
  b.rod([.219,.581,-.32],[.219,.581,.32],.023,0x24272a,7)
}

// The glass side of the exercise space faces away from the internal court.
// In 3 it is dark and on the return leg. In 4 it is lit on the way out.
function pullFrame(b,g){
  for(let s of [-1,1]){
    b.cub(g,.424*s,.055,0,.069,.086,.899,iron,M.metal)
    b.cub(g,.424*s,1.085,-.178,.063,2.061,.068,iron,M.metal)
    b.rod([.423*s,.127,.384],[.423*s,.581,-.18],.024,iron,7)
    b.rod([.423*s,1.293,-.183],[.423*s,1.281,.453],.027,iron,7)
    b.cub(g,.421*s,1.329,.113,.127,.064,.328,0x2b2a2b,M.canvas)
    b.rod([.421*s,1.284,.429],[.421*s,1.529,.429],.024,0x252628,7)
    b.rod([.423*s,2.09,-.177],[.517*s,2.169,.12],.036,iron,7)
    b.rod([.395*s,2.165,.128],[.681*s,2.114,.198],.031,0x943f37,7)
  }
  b.cub(g,0,1.279,-.134,.806,.069,.091,iron,M.metal)
  b.cub(g,0,1.413,-.078,.362,.484,.119,0x34383e,M.canvas)
  b.cub(g,0,.235,-.203,.879,.081,.073,iron,M.metal)
  b.rod([-.443,2.161,.127],[.443,2.161,.127],.023,iron,7)
}

export function exercise(ctx,h,g,w){
  const {b,site}=ctx,y=h.level,lit=h.id===4
  finish(ctx,h,g,w,gymDepth,lit?'教四 · 健身厅':'教三 · 健身厅',lit?'gym4':'gym3',lit?.802:.102,true,
    lit?0xd5c5a5:0xbdbbb6,lit?M.gymStone:M.schoolCourt)
  canopy(ctx,g,w,gymDepth,3.881,4.505)
  const windows=g.sub(0,9.076)
  if(lit){
    // 22.9 s looks south across the floor, 69.5 s looks back through
    // the same glazing. Keep the court visible behind all three pairs.
    for(const x of courtDoors.doors)
      glassBank(ctx,windows.sub(x,0),5.92,y,3.876,0xb5c0c1,courtDoors.half*2,false)
    for(const s of [-1,1])pillar(ctx,windows.sub(2.96*s,-.176),y,3.908,.757,.637)
    caution(ctx,windows.sub(-3.638,-.647,Math.PI-.181),y)
  }else glassBank(ctx,windows,w,y,3.876,0xa8b0b4,0,false)
  for(let s of [-1,1]){
    const p=g.sub(s*(w/2-.091),5.442,-s*west)
    partition(ctx,p,7.488,.182,y)
    skirting(b,p.sub(0,.095),7.467,y,false)
    pillar(ctx,g.sub(5.634*s,2.332),y,4.163,.68)
    if(!lit)pillar(ctx,g.sub(5.634*s,8.566),y,4.163,.68)
    if(s<0)fireCase(ctx,p.sub(lit?-3.077:3.106,.103),y)
  }
  if(!lit){
    // Narrow beams just over the east-west aisle and dark recessed
    // ceiling panels in the unlit halves of the hall.
    for(const z of [-6.493,-2.352,2.352,6.493]){
      b.cub(g,0,3.685,z,w,.399,.374,0xe8e9e3,M.hallCeiling)
      for(const u of [-5.92,0,5.92]){
        const p=g.sub(u,z>0?z-1.801:z+1.801)
        b.cub(p,0,3.878,0,5.722,.027,2.883,0x858482,M.panel)
        vents(b,p,3.847)
      }
    }
    for(const z of [0,2.308,-2.308]){
      b.cub(g,0,y+.005,z,17.662,.013,.156,0x939799,M.hallFloor)
    }
    pool(ctx,g.sub(0,7.596),17.981,3.513,.128)
    pool(ctx,g.sub(0,-7.242),17.981,4.116,.141)
    for(const k of [-1,1])pool(ctx,g.sub(k*7.714,0),2.573,3.253,k>0?.102:.317)
  }
  const front=g.sub(0,-9.076,Math.PI)
  glassBank(ctx,front,w,y,3.876,0xb5c0c1,lit?0:2.73,!lit)
  if(lit)for(const u of [-6,-3.6,-1.2,1.2,3.6,6])for(const s of [-1,1]){
    b.cub(front,u+s*.121,y+1.135,-.089,.038,.768,.042,alloy,M.metal)
    for(const k of [.84,1.441])b.cub(front,u+s*.121,y+k,-.049,.043,.039,.121,alloy,M.metal)
  }
  if(!lit){
    const run=2.627,steps=3.426,inner=gymDepth/2-9.076,outer=steps-run/2
    const p=front.sub(0,(inner+outer)/2)
    slab(ctx,p,w,outer-inner,y,0xa6a7a3,M.schoolCourt)
    stoneSteps(ctx,front.sub(0,steps),16.437,run,y+.057,7,-.057,0xa7a59b)
    gymPortal(ctx,front,y)
    canopy(ctx,p,w,2.46,3.887,4.548)
    for(const s of [-1,1]){
      luminaire(ctx,p.sub(3.144*s,0),3.877,.374)
    }
    pool(ctx,p,w,2.379,.414)
  }
  for(let s of [-1,1]){
    const q=g.sub(s*(w/2-.091),-5.442,-s*west)
    partition(ctx,q,7.488,.182,y)
    skirting(b,q.sub(0,.095),7.467,y,false)
    pillar(ctx,g.sub(s*w*.313,-2.332),y,4.163,.68)
    pillar(ctx,g.sub(s*w*.313,-8.566),y,4.163,.68)
    if(lit){
      for(const v of [-2.332,2.332])
        b.cub(g,5.634*s,y+.005,v,.999,.011,1.015,0x424544,M.hallFloor)
    }else{
      for(const n of [1.995,5.972]){
        b.cub(g,n*s,y+.003,-6.387,1.035,.008,1.028,0x4b504c,M.hallFloor)
        b.cub(g,n*s,y+.003,-1.968,1.035,.008,1.028,0x4b504c,M.hallFloor)
      }
    }
  }
  // Seen from the opposite ends of the two walks, both pairs of bikes
  // are against the wall just beyond the exit corridor, facing the floor.
  const bike=g.sub(-w/2+(lit?.849:1.119),lit?-4.229:6.852)
  for(const s of [-1,1]){
    const p=bike.sub(0,s*.547)
    place(ctx,'school:spin',p,y,stationary,43)
    site.block(...p(),1.305,.576,p.a,'prop',y+1.12)
  }
  const row=g.sub((lit?1:-1)*(w/2-.864),lit?-5.176:4.319,lit?west:-west)
  place(ctx,'school:rower',row,y,rower,47)
  site.block(...row(),2.211,.661,row.a,'prop',y+1.063)
  const rack=lit?g.sub(-8.465,3.956,-west):g.sub(-7.998,-5.154,-west)
  for(const s of [-1,1]){
    b.cub(rack,.879*s,y+1.037,0,.031,2.079,.031,alloy,M.metal)
    b.cub(rack,.879*s,y+.069,0,.062,.047,.693,iron,M.metal)
    b.cub(rack,.879*s,y+2.063,0,.066,.081,.051,iron,M.metal)
    for(const t of [-1,1])b.cub(rack,.879*s,y+.028,.292*t,.053,.051,.086,0x25262b,M.metal)
    b.cub(rack,.879*s,y+.914,0,.048,.082,.049,iron,M.metal)
  }
  b.cub(rack,0,y+2.068,0,1.78,.032,.039,iron,M.metal)
  site.block(...rack(),1.814,.693,rack.a,'prop',y+2.124)
  if(lit){
    const pull=g.sub(8.045,-8.151,-west)
    place(ctx,'school:power-rack',pull,y,pullFrame,43)
    site.block(...pull(),1.127,.946,pull.a,'prop',y+2.16)
  }
  caution(ctx,g.sub(4.209,-8.514,-.148),y)
  if(lit){
    for(let i=-2;i<=2;i++)for(const z of [-6.254,-.022,6.254]){
      const f=g.sub(i*w*.182,z)
      luminaire(ctx,f,3.875,.721,z!==-.022)
    }
    for(const s of [-1,1]){
      b.cub(g,0,3.789,2.332*s,17.77,.207,.397,0xeeeee7,M.hallCeiling)
      for(const i of [-1,0,1])vents(b,g.sub(i*5.634,4.363*s),3.871)
    }
  }
}
