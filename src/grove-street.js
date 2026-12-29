import {groveAxis as F,vergeFrame as lane,westU,labStreet as at} from './grove-plan.js'
import {M} from './mesh.js'
import {rng} from './math.js'
import {point,shades} from './route-facade.js'
import {groveHedge,groveCar,groveCycle} from './grove-court.js'
import {groveTree,pathLight} from './grove-planting.js'
import {cherryTree} from './grove-trellis.js'
import {shadeTree} from './route-grove.js'
import {grassBays} from './grass-bays.js'
import {curbing} from './service-garden.js'
import {arrow,stripe} from './road-marks.js'
import {utilityCover} from './east-props.js'
import {place} from './details.js'

const turn=Math.PI/2,lip=2.638,depth=2.172,edge=lip+depth
const mainRow=[[-334.911,-318.823,['electric',7,1]],[-355.945,-338.212,[0,4,0]]]
const grey=0x909699,paver=0xaba79c
function pad(site,g,w,d){
  const rect=site.plaza(...g(),w,d,g.a,'slab')
  return rect
}

export function labParking(ctx){
  const {site}=ctx,S=site.grove
  S.layby=[]
  // A dedicated strip of asphalt lies OUTSIDE the two clear through lanes.
  // Two flush openings lead to the pergola, one between the parked cars.
  for(let [a,c,cars] of mainRow){
    const g=lane((a+c)/2,-lip-depth*.5),w=c-a
    const surface=pad(site,g,w,depth)
    surface.draw=b=>b.floor(g.x,.003,g.z,w,depth,S.west.finish,g.a,M.asphalt)
    site.platform(...g(),w,depth,g.a,.004)
    S.layby.push({g,surface,w,cars})
  }
  S.grid=grassBays(ctx,S,lane(-332.851,7.441).sub(0,0,Math.PI),13,2.746,6.341,
    {0:5,1:0,2:3,3:0,5:1,6:0,7:5,8:2,9:7,11:6,12:0})
  S.lowerGrid=grassBays(ctx,S,lane(-407.891,7.491).sub(0,0,Math.PI),9,2.764,6.517,
    {1:5,2:2,3:0,5:5,6:0,7:1})
  pad(site,lane(-401.55,-5.721),40.798,3.089)
  pad(site,lane(-373.044,-6.884),20.728,4.114)
  pad(site,F.sub(-385.154,23.951),6.198,5.891)
  pad(site,F.sub(-381.572,24.413),1.346,8.343)
  pad(site,F.sub(-384.156,20.714),19.153,1.712)
  site.reserve(...F(-377.337,25.73),130.214,14.198,F.a)
}

function shoulder(ctx){
  const {b,site}=ctx,S=site.grove
  for(const {g,w,cars} of S.layby){
    const step=w/cars.length
    curbing(b,g(-w*.5,-depth*.5),g(w*.5,-depth*.5),.056,.119)
    for(let j=0;j<cars.length;j++){
      const x=w*.5-step*(j+.5)
      groveCar(ctx,g.sub(x,0,-turn+(.009-.018*(j%2))),cars[j])
      for(let s of [-1,1]){
        const u=x+s*(step*.5-.203)
        stripe(b,g(u,-.937),g(u,.952),.057,0xd6d1be,.009)
        stripe(b,g(u,.952),g(u-.666*s,.952),.057,0xd6d1be,.009)
      }
    }
  }
  const curb=(i,j,v)=>curbing(b,lane(i,v)(),lane(j,v)(),.066,.141)
  for(let [a,c] of [[-318.823,-309.916],[-365.198,-359.542],[-419.215,-389.771],[-381.826,-369.236]])curb(a,c,-lip)
  for(let [a,c] of [[-349.584,-314.437],[-369.777,-350.284],[-423.951,-395.611],[-393.316,-378.114]])curb(a,c,lip)
  // Round the two inside corners of the southern junction.
  for(let s of [-1,1]){
    const points=[],R=s>0?1.657:2.576
    for(let i=0;i<=10;i++){
      const u=i*Math.PI/20
      points.push(lane(westU+s*(2.114+R*(1-Math.sin(u))),lip+R*(1-Math.cos(u)))())
    }
    const corner=lane(westU+s*2.114,lip),g=corner.sub(s*R/2,R/2)
    const p=([x,z])=>[x,.004,z],apex=p(corner(-s*.129,-.119))
    for(let j=1;j<points.length;j++){
      b.beam(points[j-1],points[j],-.045,.147,.218,paver,M.curb)
      b.tri(apex,p(points[j-1]),p(points[j]),S.west.finish,M.asphalt)
    }
    const [u,v]=corner(s*R,R)
    site.platform(...g(),R,R,g.a,.005,0,0,(x,z)=>Math.hypot(u-x,v-z)>R?.005:0)
  }
  // Weathered short centre dashes. Stop the paint in the crossing.
  for(let d=6.134;d<at.lengthM-3.41;d+=4.729){
    const g=at(d,d<108?0:-.689)
    if(Math.abs(F.local(...g())[0]-westU)<5.832)continue
    b.floor(g.x,.012,g.z,2.019,.096,0xe0bb65,g.a,M.wornPaint)
  }
  const mark=lane(-379.712,.536).sub(0,0,Math.PI)
  arrow(b,mark,3.816,.016)
  stripe(b,mark(-.856,-.071),mark(-.856,-1.153),.217,0xe5e0cc,.017)
  b.tri(point(mark,-1.289,.017,-.871),point(mark,-.429,.017,-.871),point(mark,-.856,.017,-1.631),0xe5e0cc,M.stripe)
  arrow(b,lane(-350.547,-1.636),2.893,.015)
  for(let [u,v] of [[-316.177,1.912],[-317.622,1.961],[-381.362,2.185],[-382.587,2.198],[-383.368,-1.91]])
    utilityCover(ctx,lane(u,v),.005,1.074)
}
function streetLight(ctx,g){
  const {site}=ctx,y=site.floor(...g())
  place(ctx,'grove:elbow',g,y,pathLight,136,1.28,1.413,1.314)
  const [x,z]=g(0,.297)
  site.lights.push({x,z,y:y+4.162,r:8.446})
  site.grove.streetLights.push(site.pole(...g(),.167,'light',y+4.775))
}

function cabinet(ctx,g){
  const {b,site}=ctx
  const y=site.floor(...g()),white=0xd6d5cf
  b.cub(g,0,y+.071,0,1.056,.174,.741,0x93908b,M.granite)
  b.cub(g,0,y+.919,0,.897,1.618,.596,white,M.panel)
  b.cub(g,0,y+1.748,0,.997,.078,.699,0xaeb2b0,M.metal)
  b.cub(g,0,y+.937,.299,.846,1.546,.023,grey,M.metal)
  b.cub(g,0,y+.937,.321,.832,1.521,.023,white,M.panel)
  b.cub(g,0,y+1.348,.347,.617,.313,.035,0x503d39,M.pane)
  b.cub(g,.315,y+.87,.349,.062,.174,.071,0x393938,M.metal)
  for(let s of [-1,1])shades(b,g.sub(.449*s,0,s*turn),0,y+.262,.013,.434,6,.041,.035,0x898c8c)
  site.grove.fixtures.push(site.block(...g(),.997,.684,g.a,'prop',y+1.81))
  const a=g.sub(-2.829,-.086)
  b.cub(a,0,y+.044,0,2.613,.154,1.269,0x918e87,M.concrete)
  for(let u of [-.687,.687]){
    const c=0xce827b
    b.post(...a(u,0),y+.099,y+.634,.087,c,10,.087,M.paint)
    b.post(...a(u,0),y+.113,y+.169,.139,c,10,.139,M.paint)
    b.rod(point(a,u-.179,y+.621,0),point(a,u+.178,y+.621,0),.107,c,11,.108,M.paint)
    b.post(...a(u,0),y+.701,y+.755,.071,0xc28877,8,.067,M.metal)
    site.grove.fixtures.push(site.pole(...a(u,0),.187,'prop',y+.774))
  }
}


// The blue safety stripe continues round all four glass faces. Only the
// enclosed balustrade and the visible top of the external stair are modelled.
function stairHood(ctx){
  const {site,b,clear}=ctx,g=F.sub(-385.154,23.951,turn)
  const w=3.731,d=5.736,light=0xd9d7cb
  site.grove.hood=site.block(...g(),w,d,g.a,'prop',2.985)
  b.cub(g,0,.117,0,w+.161,.376,d+.18,0x908779,M.granite)
  b.cub(g,0,.317,0,w-.178,.022,d-.14,0x282c2f,M.matte)
  b.cub(g,0,.412,.924,w-.217,.175,3.72,0xbdbeb5,M.granite)
  for(let i=0;i<2;i++)b.cub(g,0,.378-i*.048,-1.098-i*.351,w-.211,.092,.354,0x747e80,M.curb)
  for(let s of [-1,1]){
    for(let i=0;i<4;i++){
      const z=-.047-i*.713,y=1.476-i*.361
      b.post(...g(1.226*s,z),.331,y,.035,metallic,8,.035,M.metal)
      if(i!==3)b.rod(point(g,1.226*s,y,z),point(g,1.226*s,y-.361,z-.713),.038,metallic,7,.038,M.metal)
    }
    b.post(...g(1.226*s,2.12),.497,1.476,.033,metallic,8,.033,M.metal)
    b.cub(g,1.226*s,1.476,1.033,.065,.066,2.242,metallic,M.metal)
    for(let r of [-1,1]){
      const h=g.sub(r===1?0:w/2*s,r===1?d*s*.5:0,r===1?(s>0?0:Math.PI):turn*s)
      const L=r===1?w:d,num=r===1?3:5
      for(let i=0;i<num;i++){
        const x=L*((i+.5)/num-.5)
        clear.face(h,x,1.521,0,L/num-.003,2.449,0x99a6a7,M.clear)
        b.cub(h,x,1.407,.012,L/num-.004,.115,.023,0x307bb0,M.panel)
        b.cub(h,x,1.479,.014,L/num-.005,.018,.025,0x65b7d0,M.panel)
        for(let v of [.413,2.623])b.cub(h,x+L/num*.469,v,.014,.054,.055,.062,0xb6c0be,M.metal)
      }
      for(let i=1;i<num;i++)b.cub(h,L*(i/num-.5),1.512,.002,.019,2.515,.029,grey,M.metal)
      for(let y of [.346,2.733])b.cub(h,0,y,0,L+.112,.091,.078,0x6a7273,M.metal)
      b.cub(g,s*(w/2-.061),1.466,r*(d/2-.034),.123,2.697,.116,0x7e8588,M.metal)
    }
  }
  b.cub(g,0,2.834,0,w+.116,.217,d+.116,light,M.soffit)
  b.cub(g,0,2.953,0,w+.258,.105,d+.271,0x5b5d5c,M.metal)
  b.cub(g,0,2.71,0,.089,.039,d*.68,0xffffe5,M.light)
  groveCycle(ctx,F.sub(-380.409,24.39,-1.082),12,true,1.019)
  groveCycle(ctx,F.sub(-380.227,26.428,-.981),0,true,1.025)
}
const metallic=0xb7bebb
function exhaust(ctx,g){
  const {b,site}=ctx,w=2.739,d=2.318,y=site.floor(...g())
  b.cub(g,0,y+.899,0,w,1.813,d,0x8a7b64,M.brick)
  b.cub(g,0,y+1.832,0,w+.159,.157,d+.184,0x665d4e,M.granite)
  b.cub(g,0,y+1.731,0,w+.094,.056,d+.121,0x9a8b78,M.metal)
  for(let i=0;i<4;i++){
    const L=(i%2?d:w)-.418,q=g.sub(0,0,i*turn).sub(0,(i%2?w:d)*.5)
    b.cub(q,0,y+1.219,0,L,.753,.061,0x4b4b42,M.matte)
    shades(b,q,0,y+.914,.068,L-.055,8,.089,.093,0x877e6e)
  }
  site.grove.fixtures.push(site.block(...g(),w+.102,d+.127,g.a,'prop',y+1.92))
}

function parkingSign(ctx,g,bicycle=false){
  const {b,site}=ctx,y=site.floor(...g()),white=0xeeeae1
  b.post(...g(),y-.134,y+3.043,.039,0xb9b8af,9,.039,M.metal)
  b.cub(g,0,y+2.551,0,.911,1.191,.076,white,M.panel)
  b.cub(g,0,y+2.748,.042,.864,.739,.021,0x24538d,M.panel)
  b.label(g,0,y+2.74,.06,bicycle?.753:.45,bicycle?.227:.621,bicycle?'非机动车':'P','#ffffff',{size:44,bold:700})
  b.label(g,0,y+2.157,.045,.746,.153,bicycle?'有序停放':'停车区域','#1e3353',{size:25})
  site.grove.fixtures.push(site.pole(...g(),.116,'prop',y+3.175))
}
function crossLane(ctx){
  const {b,site}=ctx
  stairHood(ctx)
  exhaust(ctx,F.sub(-390.168,22.697))
  exhaust(ctx,F.sub(-358.887,24.874))
  parkingSign(ctx,F.sub(-378.374,31.073,turn))
  parkingSign(ctx,F.sub(-383.439,9.29))
  parkingSign(ctx,F.sub(-391.517,9.162),true)
  for(let v of [22.426,24.178])utilityCover(ctx,F.sub(westU+1.416,v),.005,.987)
  const f=F.sub(westU-.782,26.911,turn)
  arrow(b,f,3.254)
  for(let u of [-366.77,-380.322,-387.438]){
    const g=F.sub(u,30.793)
    if(site.valid(...g(),.9))cherryTree(ctx,g,1.348,1)
  }
}
function clusters(ctx){
  const {site}=ctx,S=site.grove,r=rng(1987)
  S.streetLights=[]
  // Whitewashed shade trees are kept at the actual kerb. The aisle for
  // leaving a perpendicular bay is not shared with the tree grilles.
  for(let u of [-316.917,-321.126,-327.416,-334.762,-343.173,-348.569,
    -357.816,-366.443,-388.412,-396.976,-403.484,-410.478,-417.693,-425.273]){
    const v=u< -350&&u> -396?3.814:3.423,g=lane(u,v)
    shadeTree(ctx,g,r(1.08,1.413)*(u> -350?.845:1),'camphor',true)
  }
  for(let u of [-365.818,-376.417,-384.543,-391.472,-399.181,-407.428,-415.341,-422.793,-430.71]){
    const g=lane(u,-3.362)
    if(u< -377&&u> -413)cherryTree(ctx,g,r(1.031,1.429),Math.round(-u))
    else shadeTree(ctx,g,r(1.027,1.359),'camphor',true)
  }
  for(const [u,v] of [[-312.581,3.417],[-347.268,3.427],[-378.937,3.195],[-409.348,3.385]]){
    streetLight(ctx,lane(u,v).sub(0,0,Math.PI))
  }
  for(const [x,z,w,d] of [[-310.941,3.921,2.258,.905],[-351.738,5.991,1.176,5.273],[-391.724,3.657,5.127,.926],
    [-412.184,-8.339,7.526,1.032],[-396.787,-8.294,6.875,.878],[-365.173,-7.27,4.732,.937]])groveHedge(ctx,lane(x,z),w,d,.776)
  groveTree(ctx,F.sub(-352.94,28.87),4.864,5.313,1)
  shadeTree(ctx,F.sub(-379.921,28.583),1.193,'camphor')
  groveTree(ctx,F.sub(-367.323,7.993),4.953,5.682,2)
  for(const x of [-321.734,-330.892,-340.613,-348.691]){
    cherryTree(ctx,F.sub(x,29.013,.42*x),.992,Math.round(-x))
  }
  for(let i=0;i<34;i++){
    const x=-382.668-1.057*i
    if([2,5,10,15,16,21,24,29].includes(i))continue
    const g=lane(x,-5.71+r(-.294,.413)).sub(0,0,r(-.193,.264))
    groveCycle(ctx,g,93+i,i%5===1||i%4===3,r(.882,1.047))
  }
  for(let i=0;i<10;i++){
    if(i===3)continue
    const g=lane(-363.564-i*1.342,-5.463+r(-.177,.141)).sub(0,0,r(-.631,-.284))
    groveCycle(ctx,g,i+7,i%3===2,.934)
  }
}
export function groveStreet(ctx){
  shoulder(ctx)
  cabinet(ctx,F.sub(-313.466,12.278,.177))
  clusters(ctx)
  crossLane(ctx)
}
