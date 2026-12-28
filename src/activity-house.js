import {M} from './mesh.js'
import {activities as f,stageEntry} from './blocks.js'
import {solid,hall} from './architecture.js'
import {glazing,theatreFront} from './public-facade.js'
import {curtain,shades,stoneSteps} from './route-facade.js'
import {fence,tower,tile,band,frame,glass,dark,vent,trimRoof} from './activity-parts.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {topiary} from './topiary.js'
import {clubFront} from './club-front.js'
import {clubSouth} from './club-south.js'
import {activityDrive} from './activity-drive.js'

const quarter=Math.PI/2
// The side glass reflects the line of trees and the open car-park ramp.
// Lift the wall of the theatre clear of the small west entrance stair.
function westCurtain(ctx){
  const {site,b}=ctx,g=f.sub(-4.14,-17.287,-quarter)
  const rear=f.sub(-3.961,-31.684,-quarter)
  b.cub(rear,0,9.244,.016,7.244,18.714,.166,tile,M.smallTile)
  for(let y of [.994,5.899,10.538,14.941]){
    for(let s of [-1,1]){
      const p=rear.sub(s*1.652,.159)
      curtain(b,p,0,y,0,2.156,2.995,3,[.821,2.134],glass,frame,.057)
      b.cub(p,0,y-.087,.085,2.315,.127,.324,band,M.granite)
      if(y<1.01)shades(b,p,0,y+.149,.156,2.164,14,.142,.083,0x808689)
    }
    b.cub(rear,0,y+3.354,.149,7.272,.129,.237,band,M.granite)
  }
  b.post(...rear(-3.147,.202),-.148,18.407,.081,0xa2a7a7,9,.081,M.metal)
  glazing(ctx,g.sub(-1.651,.173),17.64,1.426,14.971,12,7,0,0x496277,frame)
  curtain(b,g,-1.65,1.45,.384,17.667,14.881,12,[3.343,5.172,8.616,10.547,13.798],0x4a6474,frame)
  glazing(ctx,g.sub(-9.123,.421),2.539,1.459,3.271,2,2,1,glass,frame)
  b.cub(g,-1.286,.597,1.861,18.409,1.661,3.748,tile,M.smallTile)
  site.platform(...g(-1.286,1.86),18.434,3.771,g.a,1.428)
  stoneSteps(ctx,g.sub(-8.033,5.226),2.776,2.978,1.475,9,-.047,0xaaaaa6)
  site.plaza(...g(-8.033,7.431),3.123,3.623,g.a,'slab')
  fence(ctx,g.sub(.788,3.69),14.694,1.422,1.079,true)
  fence(ctx,g.sub(-10.38,3.69),1.787,1.422,1.079,true)
  for(let i=-2;i<=2;i++){
    const u=-1.54+i*3.983
    b.post(...g(u,2.108),1.411,16.675,.331,0xc6cace,18,.334,M.metal)
    site.pole(...g(u,2.108),.347,'column',16.712)
    for(let j=0;j<8;j++)b.post(...g(u,2.108),1.541+j*1.892,1.579+j*1.892,.347,0x8f9599,16,.346,M.metal)
  }
  b.cub(g,-1.244,16.397,2.62,19.713,.282,5.618,0xcdd0cf,M.soffit)
  b.cub(g,-1.244,17.735,5.234,19.819,2.769,.58,tile,M.smallTile)
  site.block(...g(-1.244,2.621),19.819,5.624,g.a,'canopy',19.137,16.248)
  const corner=g.sub(7.292,2.593,quarter)
  curtain(b,corner,0,.116,.057,4.684,16.214,3,[1.326,4.676,6.588,10.134,12.119,15.213],glass,frame)
  site.block(...corner(),4.766,.203,corner.a,'wall',16.467)
  // Projection of the service block. The two condensers and overlapping
  // louvres on the stair return are visible while riding south.
  const end=f.sub(-6.261,.384,-quarter)
  solid(ctx,end.sub(0,-1.141),17.186,2.332,17.111,tile,M.smallTile)
  trimRoof(b,end.sub(0,-1.141),17.19,2.398,17.11)
  for(let y of [10.923,11.732,13.387,16.089])b.cub(end,0,y,.074,17.216,.086,.058,band,M.panel)
  for(let j=0;j<2;j++){
    const u=-4.292+j*5.418
    place(ctx,'ac',end.sub(u,.529),.344,acUnit,108,1.052,1,1)
    site.block(...end(u,.432),1.326,.769,end.a,'prop',1.178)
  }
  tower(ctx,end.sub(6.568,.011),17.542)
  curtain(b,end,-2.811,11.283,.096,8.813,4.047,5,[2.828],glass,frame,.069)
  fence(ctx,end.sub(-2.814,.536),8.714,11.282)
  b.cub(end,-2.81,11.104,.31,9.251,.464,.739,tile,M.smallTile)
  b.cub(end,2.913,2.462,.195,3.84,5.086,.336,band,M.metal)
  b.face(end,2.916,2.426,.371,3.528,4.993,0xdbdcda,M.soffit,2,57)
  site.plaza(...end(2.831,2.774),5.303,6.416,end.a,'slab')
  const sill=end.sub(6.964,1.178)
  solid(ctx,sill,3.383,2.386,3.003,tile,M.smallTile)
  vent(ctx,sill.sub(0,1.252),2.979,1.213,1.942)
  b.cub(sill,0,2.996,0,3.57,.211,2.583,band,M.granite)
}

function courtyard(ctx){
  const {site,b}=ctx,west=f.sub(-4.002,16.568,-quarter)
  site.activity.gardenDoor=west
  site.plaza(...f(28.997,16.614),65.895,15.402,f.a,'slab')
  site.plaza(...f(-7.989,16.602),7.604,15.247,f.a,'slab')
  // Two open galleries between towers. Where the upper bridge crosses
  // the lower curtain the light can still pass between the rails.
  for(const y of [5.556,10.581,15.606]){
    b.cub(west,0,y-.334,-.144,15.652,.667,3.705,tile,M.smallTile)
    b.cub(west,0,y-.871,-.167,15.438,.413,3.517,dark,M.soffit)
    b.cub(west,0,y-.662,1.716,15.716,.076,.137,band,M.metal)
    site.block(...west(0,-.14),15.647,3.712,west.a,'canopy',y,y-1.067)
    for(let side of [-1,1])fence(ctx,west.sub(0,-.137+1.811*side),15.658,y,1.171)
    for(let k=-4;k<=4;k++)b.cub(west,0,y-.989,k*.389,15.621,.279,.041,0x515861,M.metal)
  }
  for(let z of [8.992,24.183]){
    const inside=f.sub(25.652,z,z<15?0:Math.PI)
    for(let j=0;j<3;j++){
      const y=1.056+j*4.954
      curtain(b,inside,0,y,.062,52.266,3.17,31,[2.183],0x496470,frame)
      b.cub(inside,0,y+3.625,.35,54.347,.862,.87,tile,M.smallTile)
      for(let i=-8;i<=8;i++)b.cub(inside,i*3.152,y+1.586,.175,.139,3.227,.287,band,M.metal)
    }
    if(z>15)glazing(ctx,inside.sub(4.175,.231),7.837,.005,3.842,6,3,2,glass,frame)
  }
  // Accessible landing at the glazed tea-room entrance. The court behind
  // the glass is open to the sky and separated from the theatre itself.
  b.cub(west,0,.172,1.881,15.357,.716,3.866,0xb8b7b1,M.granite)
  site.platform(...west(0,1.886),15.342,3.884,west.a,.53)
  stoneSteps(ctx,west.sub(.031,4.546),8.849,1.461,.577,4,-.047,0xb9b7b1)
  const line=west.sub(0,.211)
  for(let j=-4;j<=4;j++)b.cub(line,1.881*j,2.421,.024,.087,3.94,.108,frame,M.metal)
  for(let y of [.623,2.943,4.329])b.cub(line,0,y,.064,15.188,.093,.128,frame,M.metal)
  ctx.clear.cub(line,0,2.464,0,15.211,3.831,.071,0x6693a1,M.clear)
  site.block(...line(),15.224,.142,line.a,'wall',4.442)
  b.cub(line,0,3.241,1.142,7.601,.143,2.174,0x7a8b8e,M.metal)
  ctx.clear.cub(line,0,3.37,1.142,7.615,.152,2.187,0x9ea3a4,M.canopyGlass)
  for(let s of [-1,1]){
    b.cub(line,s*3.627,1.937,1.928,.111,2.885,.138,0xb5bbbe,M.metal)
    site.pole(...line(s*3.627,1.928),.085,'column',3.381)
    const p=west.sub(s*6.001,4.387)
    b.cub(p,0,.309,0,2.931,.878,1.619,0xb29781,M.granite)
    b.cub(p,0,.761,0,3.003,.072,1.693,0xbba491,M.granite)
    topiary(ctx,p,.778,2.683,1.318,.487,'laurel')
    site.block(...p(),3.031,1.687,p.a,'hedge',1.294)
  }
  for(let i=0;i<3;i++){
    const p=west.sub(-3.318+i*2.435,1.341)
    b.post(...p(),.531,1.283,.059,frame,8,.038,M.metal)
    b.post(...p(),1.265,1.335,.421,0xb19b75,16,.439,M.wood)
    for(let s of [-1,1]){
      const t=p.sub(s*.637,.242)
      const c=i===1?0xe4af37:0xb94234
      b.cub(t,0,.952,0,.421,.081,.397,c,M.paint)
      b.cub(t,0,1.142,.201,.438,.399,.061,c,M.paint)
      for(let dh of [-1,1])for(let v of [-1,1])b.post(...t(.169*dh,.151*v),.551,.951,.017,dark,6)
    }
    site.block(...p(),1.685,.722,p.a,'prop',1.393)
  }
  site.lights.push({x:line.x,z:line.z,r:8.114,y:3.024})
}

export function activityHouse(ctx){
  const {site}=ctx,g=stageEntry.sub(7.186,-13.2)
  // Same auditorium, opening, foyer and seats in one rigid assembly.
  // The external address now lies between the garage and Dingshan East.
  hall(ctx,f.sub(24.409,-9.526),57.098,37,3,'admin',{floor:5.64,color:tile,
    skip:[0,1,2,3],flat:true,auditorium:{u:5.872,span:28,length:32.65}})
  theatreFront(ctx,g)
  westCurtain(ctx)
  courtyard(ctx)
  clubFront(ctx)
  clubSouth(ctx)
  activityDrive(ctx)
}
