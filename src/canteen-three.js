import {M} from './mesh.js'
import {point,curtain,pinboard,stoneSteps,shades} from './route-facade.js'
import {diningThree} from './blocks.js'
import {place} from './details.js'
import {acUnit} from './facade.js'

const tile=0xe2e1db,gray=0xa8acae,ali=0xc5c9ca,ink=0x333a40
const cream=0xefefec,blue=0x235385

// The two external flights share the same pitched steel casing, narrow
// treads, glazed cheeks and black handrail. Both end at a closed exterior
// door. They don't add an entrance to the restaurant's ground floor.
function flight(ctx,g){
  const {site,b}=ctx
  const from=-9.228,to=-.685,y0=-.043,y1=4.534,L=to-from,w=2.96
  const stairs=g.sub((from+to)*.5,2.142,-Math.PI/2)
  const deck=g.sub(to+1.674,1.863)
  stoneSteps(ctx,stairs,w,L,y1-y0,27,y0,0x626a71)
  b.cub(g,to+1.674,y1-.235,1.858,3.374,.471,3.832,gray,M.metal)
  b.cub(g,to+1.674,y1-.066,1.858,3.384,.133,3.852,0x707477,M.soffit)
  b.cub(g,to+1.674,y1+.003,1.858,3.392,.082,3.795,0xa6abab,M.metal)
  site.platform(...deck(),3.39,3.792,g.a,y1+.044)
  for(let s of [-1,1]){
    const depth=2.142+s*(w/2+.04),p=(t,h,d=0)=>point(g,from+L*t,y0+(y1-y0)*t+h,depth+d*s)
    b.quad(p(0,-.031),p(1,-y1-.117),p(1,-.522),p(0,-.52),0xc3c7c5,M.panel,[0,0,L,0,L,4,0,4])
    b.quad(p(0,-.52,.058),p(1,-.52,.058),p(1,.287,.058),p(0,.287,.058),0xa7adaf,M.metal)
    b.quad(p(0,.239),p(1,.239),p(1,1.065),p(0,1.065),0x7896a9,M.curtain)
    b.rod(p(0,.236),p(1,.236),.036,ali,7,.036,M.metal)
    b.rod(p(0,1.061),p(1,1.061),.06,0x282b2c,8,.06,M.matte)
    for(const [t,e] of [[0,-.783],[1,.857]]){
      const q=p(t,1.061),d=point(g,(t?to:from)+e,(t?y1:y0)+1.061,depth)
      b.rod(q,d,.059,ink,8,.059,M.matte)
      b.rod(d,[d[0],d[1]-.872,d[2]],.044,gray,9,.044,M.metal)
    }
    const f=g.sub((from+to)*.5,depth)
    site.block(...f(),L+.239,.174,f.a,'rail',y1+1.081)
    for(let j=0;j<=11;j++)b.rod(p(j/11,.167,.026),p(j/11,1.018,.026),.018,0xe4e2de,6,.018,M.metal)
  }
  const cage=(f,w)=>{
    site.block(...f(),w,.141,f.a,'rail',y1+1.031)
    for(let y of [.24,.73,1.061])b.cub(f,0,y1+y,0,w,.048,.062,ali,M.metal)
    for(let k=0;k<6;k++)b.post(...f(w*(k/5-.5),0),y1-.04,y1+1.07,.026,ali,6)
  }
  cage(g.sub(to+1.677,3.695),3.337)
  cage(g.sub(to+3.283,1.897,Math.PI/2),3.667)
  b.cub(g,to+1.664,(y1-.49)/2,1.915,3.325,y1-.411,3.426,0x999ea3,M.panel)
  site.block(...g(to+1.681,.206),3.411,.258,g.a,'wall',y1+3.522)
  curtain(b,g,1.106,y1+.037,.272,2.762,3.394,3,[2.51],0x495d6d,ali,.078)
  b.cub(g,1.106,y1+1.36,.353,2.76,.083,.055,0x72afbd,M.metal)
  for(const x of [1.003,1.216])b.cub(g,x,y1+1.417,.435,.037,.752,.136,ali,M.metal)
  ctx.site.southRide.flights.push({stairs,deck,from,to,L,g})
}

function tower({b},g){
  const w=7.871,h=18.566
  b.cub(g,0,h*.5,-3.118,w,h,6.916,tile,M.mosaic)
  b.cub(g,0,h+.11,-3.134,w+.3,.217,7.083,cream,M.concrete)
  curtain(b,g,-2.763,.729,.367,1.773,h-1.112,2,[2.656,5.574,8.5,11.736,14.43],0x7894a2)
  for(let s of [-1,1]){
    let end=g.sub(s*w*.5,-2.893,Math.PI*.5*s)
    for(let i=0;i<6;i++)b.cub(end,0,15.013+i*.535,.033,6.357,.263,.119,0x657581,M.slate)
  }
  const mast=g.sub(-.303,-3.45)
  b.post(...mast(),h+.18,h+5.19,.126,0x899299,10,.075,M.metal)
  for(let k=0;k<3;k++){
    const bracket=mast.sub(0,0,k*Math.PI*2/3)
    const col=k===1?0xc1c6c8:0xd2d4d2
    for(let y of [1.243,2.437])b.cub(bracket,0,h+y,.392,.107,.08,1.183,0x737d81,M.metal)
    b.cub(bracket,0,h+1.944,.887,.299,1.721,.119,col,M.panel)
    for(let j=0;j<3;j++)b.cub(bracket,(j-1)*.064,h+.664,.805,.031,1.011,.034,ink,M.metal)
    b.post(...bracket(0,1.463),h+.186,h+3.32,.026,0x808482,6,.014,M.metal)
  }
  b.post(...mast(),h+3.309,h+6.079,.177,0xc1c7c8,10,.154,M.metal)
  b.post(...mast(),h+6.07,h+6.622,.019,0x434446,6)
}

function highGallery(b,g){
  const w=47.386
  for(let j=0;j<8;j++){
    const x=(j-3.5)*w/8
    curtain(b,g,x,9.373,.044,5.713,3.813,4,[1.435,2.934],0x657989,0x999e9f,.059)
    for(let h of [9.699,10.055,10.404])b.cub(g,x,h,1.114,w/8,.049,.044,0x586169,M.metal)
    b.cub(g,x,9.894,1.117,.053,1.228,.048,ali,M.metal)
    b.cub(g,x,9.277,.511,w/8,.325,1.466,frost,M.mosaic)
  }
  for(let j=0;j<9;j++)b.cub(g,w*(j/8-.5),11.357,.629,.497,4.608,1.33,tile,M.mosaic)
  b.cub(g,0,13.279,.466,w+.562,.538,1.631,tile,M.mosaic)
  b.cub(g,0,13.615,.514,w+.716,.159,1.712,0xa0998b,M.granite)
}
const frost=0xdbdcd7
export function canteenWings(ctx){
  const {b,site}=ctx,f=diningThree,g=f.sub(42.85,0,Math.PI/2),h=f.sub(0,-24.02,Math.PI)
  site.southRide.flights=[]
  highGallery(b,g)
  tower(ctx,g.sub(-6.514,.053))
  b.cub(g,0,4.611,.193,47.996,9.246,.386,frost,M.mosaic)
  b.cub(g,17.324,4.493,.409,12.151,9.147,.629,0x43abce,M.panel)
  for(let j=0;j<=14;j++){
    const x=11.266+j*.866
    b.cub(g,x,4.533,.751,.033,9.041,.065,j%3?0x56bbd8:0x337ea9,M.metal)
  }
  for(let x of [-19.865,-12.75,3.063,9.04]){
    curtain(b,g,x,.264,.442,5.18,3.498,4,[2.725],0x415566,ink,.073)
    b.cub(g,x,4.133,.728,5.443,.851,.681,x<0?0x304b50:blue,M.panel)
    shades(b,g,x,5.113,.501,5.12,12,.274,.42,0x9ba3a3)
  }
  b.cub(g,3.935,4.127,.812,14.898,1.021,.581,0x2954a1,M.panel)
  b.cub(g,3.871,4.654,.717,15.021,.074,.846,ali,M.metal)
  for(let i=0;i<4;i++){
    let q=g.sub(-23.333+i*4.257,0)
    b.cub(q,0,2.399,.996,.622,4.926,1.463,0xc9cac6,M.concrete)
    site.block(...q(0,1.043),.623,1.412,g.a,'column',4.653)
  }
  for(let i=0;i<4;i++)place(ctx,'ac',g.sub(-21.78+i*2.51,1.012),1.247,acUnit,151,1.429,1.439,1.347)
  for(let i=0;i<3;i++)pinboard(b,g,-2.213+i*2.003,1.268,4.866,1.943,.929,4)
  for(let x of [-3.202,-1.201,.792,2.78])b.cub(g,x,.842,4.855,.061,1.776,.051,ali,M.metal)
  site.block(...g(-.212,4.856),6.013,.113,g.a,'prop',1.787)
  site.plaza(...g(-4.88,3.613),37.773,7.295,g.a,'stone')
  // Inset both doors in the wall. The projecting knee of each flight
  // stays on the canteen side of the cycle strip.
  flight(ctx,g.sub(3.076,.692))
  const east=h.sub(18.69,.556)
  flight(ctx,east)
  site.plaza(...east(-2.694,2.422),17.917,5.921,east.a,'stone')
  site.southRide.canteenWing=g
}
