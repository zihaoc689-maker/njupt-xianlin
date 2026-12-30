import {boyaPier} from './teaching-plan.js'
import {glassBank} from './teaching-kit.js'
import {stoneSteps} from './route-facade.js'
import {rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {curtain,alloy,whiteTile,pinboard} from './route-facade.js'
import {rails,stairLights,notice} from './teaching-wing.js'
import {castLetter} from './lettering.js'
import {cycleRow} from './quad-cycles.js'
import {bareTree} from './route-grove.js'
import {topiary} from './topiary.js'
import {electricBike} from './electric-bike.js'

const white=0xe7e5dc,iron=0x727e86,blue=0x345f9f,slate=0x3b5367

// Inset paired sashes, a transom under the lintel and a projecting guard
// at the sill. Two fabric variants break up long runs of identical glass.
function casement(b,f,id){
  const w=3.067
  b.cub(f,0,1.362,.022,w+.142,2.795,.129,0x343d44,M.panel)
  curtain(b,f,0,.087,.094,w,2.577,3,[2.018],0x87929b,alloy,.056)
  b.cub(f,0,2.782,.211,w+.21,.116,.43,white,M.smallTile)
  b.cub(f,0,2.714,.26,w+.16,.048,.377,0xabaca8,M.soffit)
  b.cub(f,0,.035,.21,w+.25,.133,.49,white,M.smallTile)
  for(let s of [-1,1]){
    b.cub(f,s*1.604,1.38,.217,.122,2.688,.454,whiteTile,M.smallTile)
    b.cub(f,s*1.571,1.31,.153,.034,2.511,.145,0x979d9d,M.metal)
  }
  if(id!==0)for(let s of [-1,1]){
    const k=id===1?.361:s>0?.913:.549
    b.cub(f,s*(1.47-k*.5),1.116,.191,k,1.919,.044,id===1?0xb4b5b4:0x979fc6,M.canvas)
    for(let j=1;j<5;j++)b.cub(f,s*(1.465-k*j/5),1.1,.226,.031,1.891,.032,id===1?0x999fa6:0x878fae,M.canvas)
  }
  rails(b,f.sub(0,.381),.064,w+.016,3)
}

function entrance(ctx,f,no){
  const {b,site}=ctx
  const pitch=3.988
  b.cub(f,0,no===5?10.32:12.07,.006,25.24,no===5?20.817:17.317,.311,white,M.smallTile)
  b.cub(f,0,.142,.105,25.312,.377,.368,0xb5b4ac,M.granite)
  for(let i=-3;i<=3;i++){
    const x=i*pitch,w=i===0?1.084:i===3||i===-3?1.152:.747
    b.cub(f,x,12.34,.391,w,16.87,.51,white,M.smallTile)
    for(let k=0;k<4;k++)b.cub(f,x,5.785+4.161*k,.666,w-.133,2.981,.082,0xe0e0d8,M.smallTile)
    if(Math.abs(i)>=2)b.cub(f,x,2.01,.397,w,4.31,.51,whiteTile,M.smallTile)
  }
  for(let l=1;l<5;l++){
    const y=l*4.16
    b.cub(f,0,y-.01,.334,24.928,1.417,.577,white,M.smallTile)
    b.cub(f,0,y+.724,.405,24.917,.064,.452,0xd6d5cf,M.panel)
    for(let j=0;j<6;j++){
      const x=(j-2.5)*pitch,id=(j*17+l*7+no*3)%5
      place(ctx,'west:case-'+(id%3),f.sub(x,.068),y+.691,(b,g)=>casement(b,g,id%3),179)
      if(j%4===1&&l===4)b.cub(f,x,y+3.39,.59,3.413,.105,.53,whiteTile,M.smallTile)
    }
  }
  for(let j=-1;j<=1;j++){
    const g=f.sub(j*boyaPier.z,.227),w=7.092
    if(no!==5){
      if(no===3&&j===1){
        // The pier beside the window seats goes right through to the
        // outside. Terminate both banks and their printed bands here.
        const jamb=.236,side=(w-boyaPier.span)/2-jamb
        for(const s of [-1,1]){
          const q=g.sub(s*(w-jamb)/2,0)
          b.cub(q,0,1.971,0,jamb+.008,3.101,.266,white,M.smallTile)
          site.block(...q(),jamb,.266,g.a,'column',3.48)
          glassBank(ctx,g.sub(s*(boyaPier.span+side)/2,0),side,.528,3.48,0xcedeeb,0)
        }
      }else glassBank(ctx,g,w,.528,3.48,0xcedeeb,j?0:2.71,!j,Math.PI/2-.087,no===4&&j?0xc4d3d8:0xcedeeb)
      for(const s of [-1,1])b.cub(g,s*3.722,1.976,0,.367,3.06,.31,white,M.smallTile)
      continue
    }
    curtain(b,g,0,.07,.023,w,3.441,6,[2.402,3.046],j?0x64717a:0x374755,alloy,.07)
    b.cub(g,0,1.218,.139,w,.103,.04,no===5?0x4e5798:0xb0bdaf,M.paint)
    if(j===0){
      for(const s of [-1,1]){
        b.cub(g,s*.149,1.326,.224,.044,.87,.083,alloy,M.metal)
        for(const y of [.972,1.684])b.cub(g,s*.149,y,.192,.055,.043,.205,alloy,M.metal)
      }
    }else{
      rails(b,g.sub(0,.436),.144,w,6)
      if(no===5||no===3)pinboard(b,g,1.239*j,1.864,.159,1.045,.714,3)
    }
  }
  for(const s of [-1,1]){
    const x=s*7.976
    b.cub(f,x,3.297,.726,.324,.172,.248,iron,M.metal)
    b.cub(f,x,3.189,.774,.282,.085,.202,0xddddcc,M.ice)
    if(no===5){
      b.cub(f,x,1.681,.68,.536,2.465,.043,0xfcfaf7,M.panel)
      b.label(f,x,1.692,.715,.351,2.248,s>0?'化学与生命科学学院':'南京邮电大学',slate,{size:27,vert:true,pad:.074})
    }else notice(b,f,x,1.595,.707,no===3?3:s>0?1:2)
    site.block(...f(x,.457),.762,.533,f.a,'column',20.794)
  }
  const pad=f.sub(0,.856)
  b.cub(pad,0,-.021,0,23.999,.17,1.753,0xb9bab4,M.granite)
  site.platform(...pad(),24,1.754,pad.a,.064)
  if(no!==5){
    // The lobby tile ends at this frame. Match the granite to the same
    // plane and abut the top tread without drawing over the lobby floor.
    const sill=.314
    b.cub(f,0,.23,sill/2,25.06,.596,sill,0xaaa9a0,M.granite)
    site.platform(...f(0,sill/2),25.06,sill,f.a,.528)
    stoneSteps(ctx,f.sub(0,sill+.507),7.164,1.014,.464,3,.064)
  }
  if(no===5){
    castLetter(b,f,0,7.942,.811,.904,7.286,.086,'化生学科楼',blue,0x526379,{vert:true,size:52,space:.271})
  }else if(no===3){
    castLetter(b,f,0,4.251,.766,7.032,.578,.083,'工程实验教学部',blue,0x424961,{size:44,space:.536})
    b.label(f,0,3.763,.747,7.188,.289,'Department of Engineering Experiments and Innovations',blue,{size:21,space:.009})
  }else{
    castLetter(b,f,0,4.081,.75,1.721,.839,.1,'教 '+no,blue,0x575c64,{size:57})
  }
  ;(site.westRide.entrances??=[]).push({no,f})
}

function corner(ctx,f,k){
  const {b,site}=ctx
  const frame0=f.sub(-26.954,0)
  b.cub(frame0,0,10.257,.267,8.583,20.893,.683,white,M.smallTile)
  for(let j=0;j<4;j++){
    place(ctx,'teaching-nine',frame0.sub(1.846,.619),3.269+j*4.378,stairLights,263)
  }
  if(k===2){
    castLetter(b,frame0,-1.899,11.672,.774,1.881,13.96,.144,'理学学科楼',0xbcc6d2,iron,{vert:true,size:59,space:.396})
    place(ctx,'ac',frame0.sub(-.271,.666),.733,acUnit,108)
  }
  b.cub(f,4.314,10.309,.032,53.852,20.853,.152,white,M.smallTile)
  const n=12,d=53.382/n
  for(let j=0;j<n;j++){
    const x=(j-5.5)*d+4.379
    b.cub(f,x-d*.501,10.239,.244,.694,20.719,.546,white,M.smallTile)
    for(let l=0;l<4;l++){
      const y=.81+4.156*l,id=(j+l+k)%3
      place(ctx,'west:case-'+id,f.sub(x,.117),y,(b,g)=>casement(b,g,id),179,1.127,1,1)
      if(l>1)b.cub(f,x,y+2.9,.576,3.721,.099,.988,whiteTile,M.soffit)
    }
    if(j%2===0){
      const p=f(x-d/2,.527)
      b.post(...p,16.191,20.604,.243,white,15,.239,M.smallTile)
    }
    curtain(b,f,x,16.929,.156,d-.309,2.817,4,[2.16],0x8392a2,alloy,.059)
    rails(b,f.sub(x,.467),16.686,d-.22,3)
  }
  for(let l=0;l<5;l++)b.cub(f,4.341,l*4.161+.256,.261,53.819,1.082,.579,white,M.smallTile)
  b.cub(f,0,20.729,.448,62.721,.398,1.844,0xe8e7df,M.smallTile)
  b.cub(f,0,20.965,.432,62.862,.101,1.926,alloy,M.metal)
  site.block(...f(0,.317),62.479,.649,f.a,'wall',20.792)
}

export function teachingWest(ctx,center,no){
  const {site,b}=ctx,f=center.sub(-31.2,0,-Math.PI/2)
  entrance(ctx,f,no)
  corner(ctx,center.sub(0,25.735),no)
  for(const s of [-1,1]){
    const g=f.sub(19.137*s,0)
    b.cub(g,0,10.319,.011,13.319,20.813,.269,white,M.smallTile)
    for(let j=-1;j<=1;j++){
      const x=j*4.021
      b.cub(g,x+1.943,10.462,.33,.684,20.619,.57,white,M.smallTile)
      for(let l=0;l<5;l++){
        const y=l*4.16
        if(j===1&&s>0){
          b.cub(g,x,y+.176,.393,3.643,.903,.881,white,M.smallTile)
          curtain(b,g,x,y+.592,.218,3.28,2.821,3,[2.153],0x8b95a6,alloy)
          if(l<4)rails(b,g.sub(x,.635),y+.682,3.26,3)
        }else{
          const id=(no+j+l)%3
          place(ctx,'west:case-'+id,g.sub(x,.082),y+.741,(b,h)=>casement(b,h,id),179)
        }
      }
    }
    for(let l=0;l<=5;l++)b.cub(g,0,4.152*l,.313,13.102,1.207,.582,white,M.smallTile)
    b.cub(g,6.339,10.377,.451,.545,20.916,.946,white,M.smallTile)
    b.cub(g,-5.987,10.377,.354,.497,20.585,.786,white,M.smallTile)
  }
  b.cub(f,0,20.924,.56,51.86,.24,1.877,white,M.smallTile)
  b.cub(f,0,21.094,.571,52.017,.103,2.099,iron,M.metal)
  if(no===5)site.block(...f(0,.302),51.506,.688,f.a,'wall',20.782)
  else for(const s of [-1,1])site.block(...f(s*14.909,.302),21.7,.688,f.a,'wall',20.782)
  const g=f.sub(0,8.431),pad=site.plaza(...g(),55.221,16.882,f.a,'stone')
  pad.draw=b=>b.floor(g.x,-.046,g.z,55.221,16.882,0xa5927d,f.a,M.herringbone)
  const r=rng(4839+no*541)
  const w=site.westRide.west
  for(let s of [-1,1]){
    const mid=w.project(...f(s*17.981,0)),v=w(mid).local(...f(s*17.981,0))[1]-9.777
    // A band of shared bicycles at either end. The main path, at x=863
    // on the map, continues between the bikes and the sheltered entrance.
    const stop=f.sub(s*17.981,v)
    for(let z of [-1.124,1.124])b.cub(stop,0,-.039,z,14.387,.012,.056,0xe9dfc9,M.stripe)
    for(let x of [-7.153,7.153])b.cub(stop,x,-.038,0,.056,.012,2.301,0xe9dfc9,M.stripe)
    ;(site.westRide.racks??=[]).push({stop,no,s})
    const lawn=f.sub(s*19.259,2.655)
    b.cub(lawn,0,.07,0,11.62,.254,2.861,0xb0ada2,M.rock)
    b.floor(lawn.x,.198,lawn.z,11.347,2.533,0x9c9b65,lawn.a,M.grass)
    site.platform(...lawn(),11.62,2.861,f.a,.2)
    for(let j=-2;j<=2;j++){
      const q=lawn.sub(j*2.039,r(-.173,.138))
      if(!j){
        bareTree(ctx,q,r(.751,1.032),true)
      }else{
        const d=r(1.337,1.921)
        topiary(ctx,q,.162,d,d*.961,r(.752,1.291),j===1?'laurel':'privet',true)
        site.pole(...q(),d*.28,'hedge',1.048)
      }
    }
  }
}

export function westRacks(ctx){
  const {site}=ctx,W=site.westRide
  for(const {stop,no,s} of W.racks){
    const r=site.southRide.cycles
    const a=r.length
    cycleRow(ctx,stop,20,.696,no*17+s, false,no===5?.048:no===3?.14:.503)
    W.cycles.push(...r.slice(a))
    const g=stop.sub(-s*7.671,0,s*.091)
    if([-1,0,1].every(v=>site.valid(...g(0,v),.35)&&!site.roadAt(...g(0,v),.16)))electricBike(ctx,g,site.floor(...g()),(no+(s>0?1:0))%4)
  }
}
