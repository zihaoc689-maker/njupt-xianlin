import {M} from './mesh.js'
import {alloy,curtain,gasket,point,shades,whiteTile} from './route-facade.js'
import {shopLight} from './arcade-light.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {electricBike} from './electric-bike.js'
import {sharedCycle} from './shared-cycles.js'
import {parkedRoadBike} from './road-bike.js'
import {parkedCar} from './coachwork.js'
import {border} from './topiary.js'
import {curbing} from './service-garden.js'

const tile=0xdedfd9,blue=0x1f519a,slate=0x636b71
function shopEnd(b,g,w,glass){
  b.cub(g,0,3.642,.146,w,.846,.329,blue,M.panel)
  b.cub(g,0,4.096,.159,w+.035,.077,.381,alloy,M.metal)
  b.cub(g,0,3.202,.131,w,.054,.338,0x21457d,M.metal)
  b.cub(g,-w*.5+.597,3.648,.317,1.192,.828,.022,whiteTile,M.panel)
  b.label(g,-w*.5+.597,3.649,.332,.862,.432,'5G',blue,{font:'Arial',bold:900,size:40,space:-.026})
  b.label(g,.488,3.692,.32,2.223,.342,'校园营业厅',whiteTile,{size:31,space:.128})
  b.face(g,.496,3.421,.318,2.473,.015,0x789cd1,M.paint)
  b.cub(g,0,.215,.101,w,.473,.176,slate,M.granite)
  if(glass){
    curtain(b,g,0,.142,.064,w-.062,3.014,4,[.162,2.225,2.627],0x7698a6,alloy)
    for(let s of [-1,1]){
      b.cub(g,.179*s,1.236,.206,.038,.799,.038,alloy,M.metal)
      for(let y of [.895,1.568])b.cub(g,.179*s,y,.139,.044,.035,.122,alloy,M.metal)
    }
    for(let i of [-1,1])b.cub(g,w*.345*i,1.589,.133,.972,.179,.022,blue,M.panel)
    return
  }
  b.cub(g,0,1.819,.077,w-.08,2.701,.134,0xecece5,M.panel)
  for(let j=-2;j<=2;j++)b.cub(g,j*.967,1.826,.147,.022,2.724,.013,0xaaaeb2,M.panel)
  b.label(g,-.685,1.796,.171,1.236,.964,'5G',0x273b78,{font:'Arial',bold:900,size:67,space:-.039})
  for(let j=0;j<16;j++){
    const at=k=>point(g,-.665+1.927*Math.cos(.177*k),1.83+.638*Math.sin(.177*k),.191)
    b.rod(at(j),at(j+1),.047,0xb73f4c,6,.048,M.paint)
  }
  for(let i=0;i<3;i++)b.face(g,.477,.748+i*.12,.153,i?3.07:2.533,.052,blue,M.panel)
}

// The service elevation faces the cross aisle. Fold the lower blue
// fascia around the corner and leave the path behind it unobstructed.
function returnWall(ctx,E){
  const {site,b}=ctx,g=E.g.sub(-4.928,0,-Math.PI/2)
  const w=14.736,d=4.444,f=g.sub(-w/2,-d/2)
  b.cub(f,0,2.196,0,w,4.747,d,tile,M.mosaic)
  site.block(...f(),w,d,f.a,'wall',4.57)
  b.cub(f,0,4.619,0,w+.193,.259,d+.179,0xbebfb8,M.concrete)
  b.cub(g,-8.61,6.45,-2.222,12.247,3.468,d,tile,M.mosaic)
  b.cub(g,-8.571,8.28,-2.254,12.482,.412,4.857,tile,M.concrete)
  b.cub(g,-8.571,8.515,-2.24,12.576,.091,4.936,0xa2a7a9,M.metal)
  const reverse=f.sub(0,-d/2,Math.PI)
  for(let x of [-4.735,-1.391,1.786,4.824]){
    curtain(b,reverse,x,1.577,.032,2.122,1.562,3,[1.08])
    if(x>-4)curtain(b,reverse,x,5.397,.042,2.189,1.622,3,[1.044])
    place(ctx,'ac',reverse.sub(x,.26),.643,acUnit,87)
    b.cub(reverse,x,.332,.161,1.089,.069,.427,alloy,M.metal)
  }
  b.cub(g,-4.54,.274,.04,8.98,.506,.098,0x858580,M.granite)
  b.cub(g,-9.03,4.315,.069,11.572,.095,.161,0x7f8987,M.concrete)
  shopEnd(b,g.sub(-12.215,0),5.021,true)
  shopEnd(b,g.sub(-w,-d*.499,-Math.PI*.5),d,false)
  curtain(b,g,-12.231,5.364,.014,4.518,2.007,4,[1.46])
  curtain(b,g.sub(-w,-d/2,-Math.PI/2),0,5.369,.024,3.915,1.991,4,[1.471])
  for(let x of [-8.017,-6.609]){
    b.cub(g,x,2.229,.075,1.313,2.021,.131,slate,M.metal)
    b.face(g,x,2.244,.146,1.218,1.861,0x85918e,M.louvre)
    for(let k of [-.772,-.041,.594])b.cub(g,x,2.139+k,.163,1.28,.039,.041,alloy,M.metal)
  }
  for(let x of [-9.276,-5.468,-2.597]){
    b.post(...g(x,.156),-.013,8.446,.074,0x999b94,10,.074,M.metal)
    for(let y of [.443,1.871,3.631,5.315,7.567]){
      b.post(...g(x,.156),y,y+.071,.086,0x606768,10,.086,M.metal)
      b.cub(g,x,y+.032,.066,.143,.036,.198,0x676f73,M.metal)
    }
  }
  const returnEdge=g.sub(-3.57,.027)
  b.cub(returnEdge,0,2.783,.051,1.746,.801,.102,0xaea99f,M.metal)
  b.face(returnEdge,0,2.784,.109,1.613,.676,0x778383,M.louvre)
  // Window recessed over the bright through passage. The two side
  // windows and the rail leave a visible shadow across the pale reveal.
  const front=E.g.sub(-5.614,2.193,-Math.PI/2)
  b.cub(front,0,6.377,.019,5.041,3.318,.148,tile,M.mosaic)
  b.cub(front,0,5.944,.126,3.271,1.542,.135,gasket,M.metal)
  curtain(b,front,0,5.361,.201,3.013,1.16,3,[.783],0x4c6571,0x898d88)
  b.cub(front,0,6.753,.315,3.491,.104,.648,0xc6c6be,M.concrete)
  b.cub(front,0,5.27,.315,3.363,.098,.592,alloy,M.metal)
  for(const s of [-1,1])b.cub(front,1.593*s,6.007,.316,.082,1.475,.602,0xa5aaa4,M.concrete)
  b.cub(front,-1.961,4.713,.302,9.649,.123,.416,0x838781,M.metal)
  for(let j=0;j<12;j++){
    const u=1.782-1.386*j
    b.cub(front,u,9.136,-.953,.065,1.146,.063,slate,M.metal)
  }
  shades(b,front,-5.835,8.711,-.962,15.311,5,.194,.051,0x696d68)
  shopLight(site,g.sub(-12.189,.374),4.76,1.999,7.626,[.189,.202,.266])
  // Keep the service door free. The white paint stops on each side.
  const court=g.sub(-8.71,1.412)
  const bay=site.plaza(...court(),11.609,2.8,court.a,'slab')
  bay.draw=b=>b.floor(court.x,-.043,court.z,11.609,2.8,0x787875,court.a,M.roadSlab)
  site.platform(...court(),11.609,2.8,court.a,-.043)
  for(const u of [-3.341,-9.241]){
    b.cub(g,u,-.039,1.328,.077,.006,2.167,0xe0ddcd,M.wornPaint)
  }
  b.cub(g,-6.291,-.039,2.411,5.964,.006,.077,0xe0ddcd,M.wornPaint)
  const spots=[]
  for(const [i,x] of [-3.979,-4.882,-5.796,-6.755,-7.675,-8.607].entries()){
    const q=g.sub(x,1.271+.142*(i%2),i%3?.342:-.184)
    if(i===0||i===4)spots.push(electricBike(ctx,q,-.043,i===0?1:0,.985,i===0?1:0,1))
    else if(i===1||i===3)spots.push(parkedRoadBike(ctx,q,-.043,false))
    else{
      sharedCycle(ctx,q,-.043,.967,i===2?3:0)
      spots.push(site.block(...q(),.516,1.598,q.a,'prop',1.16))
    }
  }
  E.parked.push(...spots)
}

// Through the last opening in Lan, the bicycle leans against a steel
// column. A tiled column and a screen of narrow dark panes frame the
// view to the residential wing. Leave the cross aisle open at grade.
function lanReturn(ctx,L){
  const {site,b}=ctx,g=L.g
  const roof=g.sub(93.372,-4.498)
  b.cub(roof,0,4.497,0,6.469,.236,3.746,0xc9c9c2,M.concrete)
  b.cub(roof,0,4.372,-1.817,6.478,.431,.217,whiteTile,M.mosaic)
  b.cub(roof,3.116,4.342,0,.237,.495,3.619,whiteTile,M.mosaic)
  b.cub(roof,3.227,4.653,0,.048,.091,3.829,slate,M.metal)
  site.block(...roof(),6.469,3.746,g.a,'roof',4.621,4.081)
  const pier=g.sub(92.254,-2.433)
  b.cub(pier,0,2.379,0,.493,4.174,.433,whiteTile,M.mosaic)
  b.cub(pier,0,.413,0,.514,.188,.464,0x878d8a,M.granite)
  b.cub(pier,0,4.287,0,.553,.343,.509,whiteTile,M.panel)
  site.block(...pier(),.514,.466,pier.a,'column',4.496)
  const screen=g.sub(96.188,-4.351,-Math.PI/2)
  b.cub(screen,0,3.996,0,3.628,.576,.159,slate,M.metal)
  b.cub(screen,0,.453,0,3.588,.974,.144,0xb9b7ae,M.mosaic)
  b.cub(screen,0,1.799,0,3.571,1.777,.098,0x696e6d,M.panel)
  curtain(b,screen,0,2.666,.051,3.565,1.103,5,[.861],0x475b69,slate,.051)
  for(const s of [-1,1]){
    const f=screen.sub(0,0,s<0?Math.PI:0)
    for(let j=-3;j<=3;j++)b.cub(f,j*.574,2.111,.074,.047,4.231,.147,slate,M.metal)
    for(const y of [.226,1.031,1.093,2.618])b.cub(f,0,y,.084,3.502,.044,.126,0x303f42,M.metal)
  }
  site.block(...screen(),3.589,.212,screen.a,'wall',4.249)
  b.cub(g,94.928,4.366,-3.691,2.214,.085,.158,gasket,M.metal)
  b.cub(g,94.928,4.309,-3.69,2.147,.045,.119,0xfaf3df,M.lightBox)
  const base=g.sub(93.968,-4.627)
  const pad=site.plaza(...base(),4.385,3.329,base.a,'parking')
  pad.draw=b=>b.floor(base.x,-.041,base.z,4.385,3.329,0x858481,base.a,M.roadSlab)
  site.platform(...base(),4.385,3.329,base.a,-.041)
  const q=g.sub(95.426,-3.978,.063)
  L.parked.push(electricBike(ctx,q,-.041,1,1,2,1))
  for(let j of [-1,1]){
    b.cub(q,.429*j,-.035,0,.051,.006,2.131,0xede6ce,M.wornPaint)
    b.cub(q,0,-.034,j*1.067,.901,.006,.049,0xede6ce,M.wornPaint)
  }
  shopLight(site,g.sub(94.548,-3.168),2.333,3.742,5.393,[.155,.159,.149],.073)
}

export function linkCourt(ctx,L,E,f){
  const {b,site}=ctx
  returnWall(ctx,E)
  lanReturn(ctx,L)
  // A slim bicycle beside the last stainless column, still on the
  // upper landing. Leave space for the three treads and the ramp.
  const bicycle=L.g.sub(94.897,-1.102,1.478)
  L.parked.push(parkedRoadBike(ctx,bicycle,.32))
  const bay=f.sub(-.021,-3.41)
  const pad=site.plaza(...bay(),14.146,3.732,bay.a,'parking')
  pad.draw=b=>b.floor(bay.x,-.045,bay.z,14.146,3.732,0x7a7977,bay.a,M.asphalt)
  site.platform(...bay(),14.146,3.732,bay.a,-.045)
  const curb=bay.sub(0,-1.806)
  curbing(b,curb(-7.044,0),curb(6.989,0),.028,.115)
  for(let side of [-1,1]){
    b.cub(bay,.118,-.041,-.37+1.211*side,5.378,.006,.077,0xe0dcc8,M.wornPaint)
    b.cub(bay,.118+2.663*side,-.041,-.37,.068,.006,2.442,0xe0dcc8,M.wornPaint)
  }
  L.parked.push(parkedCar(ctx,bay.sub(.074,-.367,-1.564),-.045,5))
  for(let [i,x] of [-6.492,-5.584,-4.635,-3.606,3.746,4.654,5.521,6.456].entries()){
    const q=bay.sub(x,.142*(i%3)-.342,(i%2?.175:-.252)+Math.PI)
    if(i===2||i===4||i===5)L.parked.push(electricBike(ctx,q,-.045,i===4?4:0,.971,i===5?2:1))
    else{
      sharedCycle(ctx,q,-.045,.956,i%3===0?3:0)
      L.parked.push(site.block(...q(),.516,1.598,q.a,'prop',1.14))
    }
  }
  for(let x of [-5.047,2.976]){
    const p=f.sub(x,-5.892)
    site.southRide.trees.push([...p(),.99,'camphor'])
  }
  // A vehicle can get from the dormitory path to either space without
  // cutting across the tree beds. Keep the turnout below the path lip.
  for(const [x,v,w,d] of [[8.06,-11.084,12.219,3.597],[.45,-14.023,17.81,3.638]]){
    const run=f.sub(x,v)
    const road=site.plaza(...run(),w,d,run.a,'parking')
    road.draw=b=>b.floor(run.x,v< -12?-.052:-.054,run.z,w,d,0x817f7a,run.a,M.asphalt)
  }
  const outer=f.sub(-2.604,-11.087)
  const lot=site.plaza(...outer(),10.716,2.653,outer.a,'parking')
  lot.draw=b=>b.floor(outer.x,-.049,outer.z,10.716,2.653,0x827e77,outer.a,M.asphalt)
  for(const x of [-5.232,0,5.232])b.cub(outer,x,-.044,0,.081,.004,2.469,0xdedbd2,M.wornPaint)
  b.cub(outer,0,-.044,1.209,10.507,.004,.084,0xdedbd2,M.wornPaint)
  L.parked.push(parkedCar(ctx,outer.sub(-2.713,.083,1.561),-.049,0))
  L.parked.push(parkedCar(ctx,outer.sub(2.472,.091,-1.529),-.049,3))
  border(ctx,f(4.455,-5.791),f(7.756,-5.791),-.087,.884,.918,'privet')
}
