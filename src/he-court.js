import {athletics as f} from './blocks.js'
import {M} from './mesh.js'
import {point,curtain} from './route-facade.js'
import {place} from './details.js'
import {chain} from './route-profile.js'
import {stripe,line} from './road-marks.js'
import {electricBike} from './electric-bike.js'
import {serviceTrike,sharedCycle,cone} from './shared-cycles.js'
import {parkedCar} from './vehicles.js'
import {rng,TAU} from './math.js'
import {dishLamp} from './tao-service.js'
import {firePlug} from './ju-verge.js'
import {bareTree,shadeTree} from './route-grove.js'
import {leaves} from './roadside.js'

const ivory=0xe2e2de,wall=0xd5d6d5,steel=0x626d75,metal=0xb6bfc2
const yellow=0xe2c15b,white=0xe9e6d7
const west=Math.PI/2

function locker(b,g){
  const saffron=0xe1ac34
  b.cub(g,0,1.089,0,1.024,2.143,.744,0xafa68d,M.panel)
  b.cub(g,0,2.211,0,1.078,.152,.798,saffron,M.paint)
  b.cub(g,0,.062,0,1.029,.134,.781,steel,M.metal)
  for(let i=0;i<2;i++)for(let j=0;j<6;j++){
    const w=i===0?-.257:.256,y=.296+.33*j
    b.cub(g,w,y,.404,.497,.312,.093,j===0?0xd79829:saffron,M.paint)
    b.cub(g,w-.177,y,.46,.046,.068,.017,0x565245,M.metal)
    b.face(g,w+.124,y+.031,.456,.157,.037,0xf1edd6,M.panel)
  }
  b.cub(g,0,2.276,.39,.94,.024,.094,metal,M.metal)
}

function courtHall(ctx,z,glass){
  const {site,b}=ctx,g=f.sub(274.127,z,west)
  const w=11.685
  b.cub(g,0,4.034,.041,w+.167,1.198,4.118,ivory,M.mosaic)
  b.cub(g,0,4.677,.046,w+.347,.11,4.325,metal,M.granite)
  b.cub(g,0,3.444,.088,w-.183,.154,3.995,0xbfc1bc,M.soffit)
  site.block(...g(0,.047),w+.187,4.124,g.a,'canopy',4.746,3.245)
  for(let s of [-1,1]){
    b.cub(g,s*5.307,1.733,.031,1.131,3.746,4.167,ivory,M.mosaic)
    b.cub(g,s*5.305,.151,.026,1.184,.474,4.211,0xababaa,M.granite)
    site.block(...g(s*5.308,.024),1.134,4.175,g.a,'column',3.631)
    b.cub(g,s*5.265,2.377,2.149,.678,1.211,.087,0xbfc4c0,M.panel)
    b.face(g,s*5.265,2.383,2.201,.579,1.151,0x506674,M.glass,1,2)
    b.cub(g,s*5.272,2.184,2.256,.538,.031,.052,barShade,M.metal)
  }
  for(let i=-3;i<=3;i++)b.cub(g,i*1.304,3.318,0,.774,.073,.189,0xfff2cf,M.light)
  b.cub(g,0,3.13,.421,9.641,.421,.478,0xb4b4ae,M.panel)
  b.cub(g,0,2.961,.659,9.681,.081,.102,steel,M.metal)
  for(let s of [-1,1]){
    const q=g.sub(s*4.114,.63)
    b.cub(q,0,1.414,0,1.032,3.171,.213,ash,M.metal)
    curtain(b,q,0,.187,.113,.991,2.716,1,[.994,2.471],0x607384,metal,.048)
    site.block(...q(),1.043,.221,g.a,'prop',2.921)
    if(glass){
      const door=g.sub(s*3.331,.042,s*.765)
      b.cub(door,0,1.458,.094,1.146,3.094,.14,ash,M.metal)
      curtain(b,door,0,.064,.177,1.01,2.842,1,[.603,2.147],0x485e70,steel,.052)
      site.block(...door(0,.15),1.131,.213,door.a,'prop',2.974)
    }
  }
  site.lights.push({x:g.x,z:g.z,r:5.711,y:3.269})
  site.plaza(...g(0,5.34),10.44,19.9,g.a,'slab')
  site.plaza(...g(0,-26.224),6.258,51.66,g.a,'slab')
  if(!glass){
    const cabinets=g.sub(4.764,2.658)
    for(let k=0;k<9;k++){
      const p=cabinets.sub(.742+k*1.041,0)
      place(ctx,'he:locker',p,-.046,locker,154)
    }
    site.plaza(...cabinets(4.911,1.893),10.037,5.244,g.a,'slab')
    site.block(...cabinets(4.899,0),9.419,.897,g.a,'prop',2.21)
    cone(ctx,g.sub(-3.623,7.318),-.047)
    cone(ctx,g.sub(3.537,6.543),-.047)
  }
}
const barShade=0x525d66,ash=0x909da4

function redWalk(ctx){
  const {b,site}=ctx
  for(let [z0,z1] of [[112.881,159.42],[170.437,219.8]]){
    const mid=(z0+z1)*.5,len=z1-z0
    const g=f.sub(283.238,mid,-west)
    site.plaza(...g(),len,2.268,g.a,'resin').draw=surface=>{
      surface.floor(g.x,-.026,g.z,len,2.268,0xb65354,g.a,M.resinWalk)
    }
    for(let s of [-1,1])b.cub(g,0,-.048,s*1.123,len,.191,.091,0xa29e96,M.curb)
    for(let i=0;i<Math.ceil(len/1.2);i++)b.cub(g,i*1.2-len*.5,.046,1.124,.008,.002,.088,0x666762)
    for(let z of [137.044,195.586]){
      if(z<=z0||z>=z1)continue
      for(let s of [-1,1]){
        const q=f.sub(278.736,z+4.863*s)
        site.plaza(...q(),7.071,1.96,q.a,'resin').draw=surface=>{
          surface.floor(q.x,-.019,q.z,7.071,1.96,0xb65153,q.a,M.resinWalk)
        }
        b.cub(q,0,-.058,1.103*s,7.069,.192,.221,0xc3c2b9,M.curb)
      }
    }
  }
}

// Reserve a pad first and add each parked bike only if its two wheels
// and front basket lie outside the through path. Seed each cluster by
// location to preserve the irregular gaps when another rack is moved.
export function cycleStrip(ctx,g,len,seed,messy=false,dark=false){
  const {site,b}=ctx,r=rng(seed),group=site.northeastRide.racks
  site.plaza(...g(),len,2.31,g.a,'slab')
  if(dark)b.floor(g.x,-.042,g.z,len,2.29,0x56595e,g.a,M.asphalt,[0,0,1,0,1,len,0,len])
  const y=dark?-.041:-.045
  for(let s of [-1,1]){
    stripe(b,g(-len/2,1.032*s),g(len/2,1.032*s),.075,white,y+.007)
    stripe(b,g(s*len/2,-1.06),g(s*len/2,1.056),.068,white,y+.007)
  }
  const n=Math.floor(len/(messy?.976:.851))
  for(let j=0;j<n;j++){
    const x=(j+.5-n/2)*len/n
    if(!messy)stripe(b,g(x-.409,.63),g(x-.409,.978),.047,white,y+.007)
    if(r()<(messy?.114:.057))continue
    const a=messy?r(-.452,.44):r(-.115,.112)
    const q=g.sub(x+r(-.028,.031),r(-.073,.073),a+(r()>.71?Math.PI:0)),size=r(.93,1.026)
    if([-.769,0,.765].some(v=>{
      const p=q(0,v)
      return !site.valid(...p,.32)||site.roadAt(...p,.214)||Math.abs(site.floor(...p)-y)>.026
    }))continue
    if(r()<(messy?.189:.058))group.push(electricBike(ctx,q,y,j%4,size))
    else{
      sharedCycle(ctx,q,y,size,Math.floor(r(.779,11.9)))
      group.push(site.block(...q(),.552*size,1.677*size,q.a,'prop',y+1.16*size))
    }
  }
}
function firePaint(b,g,width,length){
  const u=width*.5,z=length*.5
  for(let s of [-1,1]){
    stripe(b,g(-u,z*s),g(u,z*s),.127,yellow,.028)
    stripe(b,g(u*s,-z),g(u*s,z),.128,yellow,.028)
  }
  for(let [i,title] of ['消防车道','禁止占用'].entries()){
    const q=g.sub(0,i*1.41-.714)
    b.floor(q.x,.025,q.z,width*.861,.786,yellow,q.a,M.sign,b.atlas.text(title,{size:38,space:.249}))
  }
}

function serviceBays(ctx){
  const {site,b}=ctx,R=site.northeastRide,at=chain(R.gateRoad.path),front=chain(R.westGui.path)
  const row=(x,z,w,id,wild)=>cycleStrip(ctx,f.sub(x,z,x<294?west:-west),w,id,wild)
  for(let s of [-1,1]){
    line(b,at,79.181,151.102,2.591*s,.113,yellow)
    line(b,at,79.181,151.102,3.941*s,.083,white)
    // The south kerb breaks at the Third Canteen steps and terrace.
    const runs=s>0?[[83.256,10.75],[96.337,12.814],[130.961,15.927],[144.077,8.315]]:
      [[99.112,13.22],[114.111,13.874],[130.961,15.927],[144.077,8.315]]
    for(let [d,l] of runs){
      cycleStrip(ctx,at(d,7.647*s),l,26071+Math.floor(d)*s,false,true)
    }
    if(s>0){
      const p=(u,v)=>at(u,v)()
      // Yellow keep-clear box along the mouth of the pedestrian court.
      for(let d of [103.656,122.556])stripe(b,p(d,2.591),p(d,3.938),.103,yellow,.022)
      for(let j=0;j<14;j++){
        const t=103.656+j*1.35
        for(let a of [1,-1])stripe(b,p(t,3.266-.65*a),p(t+1.35,3.266+.65*a),.082,yellow,.024)
      }
    }
    for(let t of [86.713,136.649])stripe(b,at(t,2.591*s)(),at(t,3.914*s)(),.117,yellow)
    for(let x=126.991;x<131.419;x+=1.391)stripe(b,at(x,2.591*s)(),at(x+1.107,3.93*s)(),.112,yellow)
  }
  for(let t of [94.766,145.967])firePaint(b,at(t).sub(0,0,west),3.068,4.466)
  for(let [z,w,seed] of [[210.66,13.45,425],[192.109,13.69,1747],[176.873,14.406,698],[153.414,16.78,491]]){
    row(301.419,z,w,seed,true)
  }
  for(let [z,w,seed] of [[211.135,15.69,159],[184.14,15.761,2672],[171.138,6.351,554],[154.121,11.24,943]]){
    row(286.981,z,w,seed,true)
  }
  // Continue the dense east-side row opposite the canteen, with a clear
  // opening where the paved path crosses Taoli Road.
  for(let [z,w] of [[247.74,13.671],[265.62,15.524],[282.87,11.811],[307.46,12.684],[322.785,13.498],[337.042,10.536]]){
    const d=front.project(...f(296.44,z))
    cycleStrip(ctx,front(d,7.293),w,Math.round(z*1000),true)
  }
  for(let z of [116.465,143.19]){
    const t=front.project(...f(294.53,z))
    firePaint(b,front(t).sub(0,0,west),3.086,4.667)
  }
  const station=z=>front.project(...f(294.53,z))
  for(let [a,c] of [[217.418,170.37],[159.27,109.763]]){
    for(let s of [-1,1])line(b,front,station(a),station(c),s*3.549,.094,0xd6b85e)
  }
  const slab=(u,v,w,d)=>site.plaza(...f(u,v),w,d,f.a,'slab')
  slab(297.311,165.968,24.977,111.482)
  slab(294.511,103.413,14.131,61.05)
  slab(295.129,217.77,24.914,15.276)
  slab(309.141,219.914,18.117,17.415)
  for(let [u,v,s] of [[286.819,114.72,1],[286.799,120.472,-1],[286.788,127.184,1],[301.318,119.876,1],[301.21,127.575,-1],[301.495,133.464,1]]){
    const p=f.sub(u,v,(s===1?0:Math.PI)+.039*Math.cos(u*v))
    R.parked.push(parkedCar(ctx,p,-.047,Math.abs(Math.round(v/2.3))%7))
    for(let dx of [-1.194,1.194])stripe(b,p(dx,-2.52),p(dx,2.52),.087,yellow,-.038)
  }
  R.racks.push(serviceTrike(ctx,f.sub(301.163,141.431,.136),-.047,true,true))
  R.racks.push(serviceTrike(ctx,f.sub(301.247,201.201,-.062),-.047,false))
  for(let i=0;i<3;i++){
    const q=f.sub(310.337+2.378*i,216.264)
    b.post(...q(),-.057,.109,.239,ash,14,.183,M.granite)
    b.ball(...point(q,0,.362,0),.319,.319,.319,0xbab9b3,17,11,M.granite)
    R.stops.push(site.pole(...q(),.31,'prop',.682))
  }
}

export function heCourt(ctx){
  const {site}=ctx
  site.reserve(...f(298.113,165.022),53.231,120.681,f.a).meadow=true
  site.reserve(...f(226.887,95.059),163.354,46.048,f.a).meadow=true
  site.reserve(...f(249.446,229.336),78.597,22.944,f.a).meadow=true
  courtHall(ctx,195.586,false)
  courtHall(ctx,137.044,true)
  redWalk(ctx)
  serviceBays(ctx)
  for(const z of [115.825,141.86,163.961,177.423,188.937,202.079,216.934]){
    dishLamp(ctx,f.sub(307.121,z))
    dishLamp(ctx,f.sub(284.823,z+4.048))
  }
  firePlug(ctx,f.sub(284.931,173.434))
  firePlug(ctx,f.sub(301.243,137.992))
}

export function heTrees(ctx){
  const {site}=ctx,r=rng(155432)
  for(let [x,z,h] of [[279.815,125.654,1.23],[278.19,145.176,1.149],[277.657,152.741,1.33],
    [280.426,170.162,1.428],[278.526,178.831,1.387],[278.778,188.85,1.391],[278.21,206.89,1.38],[279.996,214.853,1.29]]){
    shadeTree(ctx,f.sub(x,z,r(0,TAU)),h,'cedar')
  }
  for(let [x,z] of [[317.915,216.97],[327.876,220.984],[337.57,219.05],[272.58,240.394],[263.72,240.975],
    [259.478,241.194],[216.817,241.539],[207.824,242.681],[285.114,240.314],[299.86,241.474]]){
    shadeTree(ctx,f.sub(x,z),r(.96,1.221),x>300?'ginkgo':'camphor',x>300)
  }
  for(let i=0;i<9;i++){
    const q=f.sub(279.952+r(-1.002,1.316),112.978+i*12.407,r(0,TAU))
    if(site.valid(...q(),.776)&&!site.roadAt(...q(),1)&&!site.covered(...q(),1.064))bareTree(ctx,q,r(.741,1.134),true)
  }
  for(let i=0;i<412;i++){
    const q=f.sub(r(274.239,282.1),r(116.073,217.771),r(0,TAU))
    if(site.floor(...q())>-.083)continue
    const id=i%4
    place(ctx,'windfall-'+id,q,-.108,b=>leaves(b,id),24,1,1,1,false)
  }
}
