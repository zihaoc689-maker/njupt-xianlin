import {M} from './mesh.js'
import {point,curtain,pinboard,shades} from './route-facade.js'
import {diningThree as T,thirdEntry,thirdEast,thirdNorth,thirdSouth} from './blocks.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {solid} from './architecture.js'
import {foodRoom,foyer} from './refectory.js'
import {eastArcade,endPortal,market,terrace} from './third-portals.js'
import {thirdGrounds} from './third-grounds.js'

const tile=0xe4e3dd,gray=0xa8acae,ali=0xc5c9ca,ink=0x333a40
const cream=0xefefec,blue=0x235385

// All four stair runs use local +u uphill. On the end elevations the
// red second-floor door faces the foot of the escalator. At the two
// lateral stairs the landing turns 90 degrees towards the building.
function flight(ctx,g,side=0){
  const {site,b}=ctx
  const from=side?-9.228:-7.921,to=-.685,y0=-.043,y1=4.534,L=to-from,w=2.96
  const stairs=g.sub((from+to)*.5,2.142,-Math.PI/2)
  const deck=g.sub(to+1.674,1.863)
  // A folded-steel stringer carries the steps clear of the ground.
  // Narrow strips on the risers follow the same run as the collision.
  const n=27,step=L/n,rise=(y1-y0)/n
  site.platform(...stairs(),w,L,stairs.a,y1,y0,n)
  for(let i=0;i<n;i++){
    const x=from+(i+.5)*step,y=y0+(i+1)*rise
    b.cub(g,x,y-.136,2.142,step+.001,.272,w,side?0x6d7880:0x2a303b,M.matte)
    b.cub(g,x-.489*step,y-.027,2.142,.041,.055,w,side?0xc1c3bf:0x818c97,M.metal)
    b.near(52,()=>{
      for(let s of [-1,1])b.cub(g,x,y+.003,2.142+s*1.413,step,.007,.024,side?ali:0xdab45e,M.paint)
      for(let j=0;j<3;j++)b.cub(g,x+(j-1)*.053,y+.003,2.142,.009,.006,2.76,0x40464d,M.matte)
    })
  }
  const bed=(t,s)=>point(g,from+L*t,y0+(y1-y0)*t-.521,2.142+s*1.571)
  b.quad(bed(0,-1),bed(1,-1),bed(1,1),bed(0,1),0x737c87,M.soffit)
  for(let j of [0,1]){
    const u=from+L*j,v=j?y1:y0
    b.cub(g,u,v-.261,2.142,.081,.528,3.172,0x899398,M.metal)
  }
  b.cub(g,to+1.674,y1-.235,1.858,3.374,.471,3.832,gray,M.metal)
  b.cub(g,to+1.674,y1-.066,1.858,3.384,.133,3.852,0x707477,M.soffit)
  b.cub(g,to+1.674,y1+.003,1.858,3.392,.082,3.795,0xa6abab,M.metal)
  site.platform(...deck(),3.39,3.792,g.a,y1+.044)
  for(let s of [-1,1]){
    const depth=2.142+s*(w/2+.04),p=(t,h,d=0)=>point(g,from+L*t,y0+(y1-y0)*t+h,depth+d*s)
    for(let j=0;j<7;j++){
      const t=j/7
      b.quad(p(t,-.533,.063),p(t+.002,-.533,.063),p(t+.002,.267,.063),p(t,.267,.063),0x69757e,M.metal)
    }
    b.rod(p(0,-.478,.064),p(1,-.478,.064),.027,0xd4dddb,6,.027,M.metal)
    // A grille beneath the sloping return separates the service cavity.
    for(let j=1;j<=20;j++){
      const t=.136+j*.043
      const r=p(t,-.436,-.146)
      b.rod([r[0],-.083,r[2]],r,j%5?.017:.042,0x485157,5,j%5?.017:.042,M.metal)
    }
    const start=p(.147,-.554,-.146),end=p(1,-.538,-.146)
    b.rod([start[0],.059,start[2]],[end[0],.059,end[2]],.049,ink,6,.049,M.metal)
    b.quad(p(0,-.52,.058),p(1,-.52,.058),p(1,.287,.058),p(0,.287,.058),0xa7adaf,M.metal)
    ctx.clear.quad(p(0,.239),p(1,.239),p(1,1.065),p(0,1.065),0x90acb9,M.canopyGlass)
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
  if(side>=0)cage(g.sub(to+1.677,3.695),3.337)
  if(side<=0)cage(g.sub(to+1.677,.322),3.337)
  if(side)cage(g.sub(to+3.283,1.897,Math.PI/2),3.667)
  b.cub(g,to+1.664,(y1-.49)/2,1.915,3.325,y1-.411,3.426,0x697981,M.louvre)
  for(let x of [to+.151,to+3.168])for(let z of [.284,3.456])
    b.cub(g,x,2.008,z,.383,4.168,.392,tile,M.mosaic)
  const door=side?g.sub(1.009,side>0?0:4.284,side>0?0:Math.PI):g.sub(2.731,2.142,-Math.PI/2)
  site.block(...door(0,.193),3.071,.22,door.a,'wall',y1+3.522)
  curtain(b,door,0,y1+.038,.277,2.996,3.39,3,[2.556],0x526473,ali,.071)
  if(side){
    b.cub(door,0,y1+1.36,.357,2.878,.083,.055,0x72afbd,M.metal)
    for(const x of [-.108,.108])b.cub(door,x,y1+1.417,.434,.037,.752,.136,ali,M.metal)
  }else{
    b.cub(door,0,y1+2.644,.69,2.58,.093,1.224,ali,M.metal)
    for(let k=-3;k<=3;k++){
      b.cub(door,k*.312,5.867,.399,.315,2.553,.057,0x762535,M.paddedDoor)
      b.cub(door,k*.312+.13,5.871,.437,.018,2.503,.018,0x412330,M.matte)
    }
    for(let s of [-1,1]){
      const v=2.142+1.32*s
      b.rod(point(g,from-.556,.727,v),point(g,to+.314,y1+.77,v),.045,ali,8,.045,M.metal)
      b.cub(g,from-.108,.154,v,.594,.421,.251,ink,M.metal)
      b.cub(g,from-.272,.381,v,.137,.038,.131,0x68c58c,M.lightBox)
    }
  }
  site.southRide.flights.push({stairs,deck,from,to,L,g})
}

function tower({b},g){
  const w=7.871,h=18.566
  b.cub(g,0,(h+8.95)*.5,-3.118,w,h-8.95,6.916,tile,M.mosaic)
  b.cub(g,0,h+.11,-3.134,w+.3,.217,7.083,cream,M.concrete)
  for(let i=0;i<6;i++)b.cub(g,0,15.013+i*.535,.369,w+.082,.263,.094,0x717f87,M.slate)
  curtain(b,g,-2.96,9.435,.373,1.364,4.437,2,[2.32],0x7894a2)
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

// A continuous laminated handrail runs in front of the opening lights.
function balustrade(b,g,x,y,v,w,rods=3){
  const n=Math.ceil(w/1.53)
  b.cub(g,x,y+1.057,v,w,.062,.087,ali,M.metal)
  b.near(99,()=>{
    for(let i=0;i<=n;i++)b.cub(g,x+w*(i/n-.5),y+.528,v,.036,1.064,.041,ali,M.metal)
    for(let j=1;j<=rods;j++)b.cub(g,x,y+j/(rods+1),v,w,.025,.022,gray,M.metal)
  })
}
function gallery(b,g,width,n,setback,projection,solidSill=false){
  const span=width/n,depth=setback+projection,v=projection-depth/2
  b.cub(g,0,9.339,v,width+.04,.652,depth,tile,M.mosaic)
  b.cub(g,0,9.644,v,width+.11,.089,depth+.09,0xbcbcb6,M.limestone)
  b.cub(g,0,13.61,v,width+.092,1.011,depth+.035,tile,M.mosaic)
  b.cub(g,0,13.079,v,width-.22,.072,depth-.103,0xb8bfc2,M.soffit)
  b.cub(g,0,14.139,v,width+.14,.069,depth+.12,cream,M.limestone)
  if(solidSill)b.cub(g,0,10.016,projection-.19,width,.865,.4,tile,M.mosaic)
  for(let j=0;j<=n;j++){
    const x=-width/2+j*span
    b.cub(g,x,11.344,projection-.438,.797,3.691,.913,tile,M.mosaic)
    if(j===n)break
    const u=x+span/2
    b.cub(g,u,11.361,.155-setback,span-.026,3.49,.357,0x657279,M.slate)
    curtain(b,g,u,9.84,.368-setback,span-.389,2.934,6,[.74,2.333],j%3===0?0x596b78:0x677780,gray,.059)
    balustrade(b,g,u,9.681,projection-.227,span-.598)
    b.near(106,()=>{
      b.cub(g,u,13.029,v,.312,.053,.312,0x6e716d,M.metal)
      b.cub(g,u,12.997,v,.233,.015,.233,0xffefd3,M.lightBox)
      for(let i=1;i<=3;i++)b.cub(g,x+i*span*.25,13.023,v,.015,.02,depth-.216,0x8c9192,M.metal)
    })
  }
}

function upperLevel({b}){
  // Deep, open rectangular loggias. The windows are on the recessed
  // inner wall, leaving a continuous shadow line below the tiled fascia.
  b.cub(T,6.4,11.611,-4.6,52.8,4.91,82.1,tile,M.mosaic)
  b.cub(T,5.372,14.026,-4.6,58.832,.239,86.982,0xa6a9a3,M.roof)
  gallery(b,thirdEast,75.6,9,1.9,2.232,true)
  for(const [end,s] of [[thirdSouth,1],[thirdNorth,-1]]){
    gallery(b,end.sub(8.38*s,0),33.6,4,2.35,.924)
    gallery(b,end.sub(-23.58*s,0),18.91,3,2.35,.686,true)
    b.cub(end,-12.87*s,11.527,-.854,3.142,4.982,3.169,tile,M.mosaic)
    b.cub(end,-9.412*s,11.623,-1.284,4.45,4.876,2.823,tile,M.mosaic)
    for(let j=0;j<4;j++){
      const x=(j-.5)*8.4*s
      curtain(b,end,x,4.745,.186,7.798,4.065,6,[1.043,2.652],0x829aab,ali,.089)
      balustrade(b,end,x,4.753,.413,7.657,4)
      // Alternating sliding leaves have inner sash rails and deep jambs.
      b.near(125,()=>{
        for(let k=-2;k<=2;k+=2){
          const u=x+(k+.5)*1.2997
          for(let a of [-1,1]){
            b.cub(end,u+a*.576,6.593,.283,.044,1.453,.046,ali,M.metal)
            b.cub(end,u,6.593+a*.71,.285,1.172,.046,.043,ali,M.metal)
          }
        }
      })
    }
    for(let j=0;j<=4;j++)b.cub(end,s*(j-1)*8.4,6.811,.277,.664,4.656,.574,tile,M.mosaic)
    tower({b},end.sub(-12.514*s,-.542))
    for(let k=0;k<3;k++){
      const q=end.sub(-s*(17.105+k*6.45),0)
      for(let j=0;j<2;j++){
        const x=(j-.5)*2.767
        curtain(b,q,x,5.274,.07,2.32,2.744,3,[1.999],0x758e9f)
        b.cub(q,x,5.191,.156,2.613,.164,.389,0xb4b8b8,M.limestone)
      }
      b.cub(q,3.163,6.823,.314,.451,4.255,.693,tile,M.mosaic)
    }
  }
  // Return the tiled facade around the two ends of the east balcony.
  for(let s of [-1,1]){
    const run=s<0?4:7.2
    const u=s*(37.8+run/2)
    b.cub(thirdEast,u,11.604,.088,run,4.932,2.815,tile,M.mosaic)
    b.cub(thirdEast,u,11.667,-1.824,run,4.88,1.243,cream,M.mosaic)
    for(let j=0;j<2;j++)
      curtain(b,thirdEast,u+(j-.5)*1.641,10.388,1.517,1.33,2.127,2,[1.63])
  }
  // Screened plant room on the rear half of the roof.
  b.cub(T,-5,15.126,-4.6,15.76,2.324,31.14,0xcacbc8,M.smallTile)
  b.cub(T,-5,16.342,-4.6,15.991,.145,31.427,cream,M.concrete)
  for(let s of [-1,1]){
    let p=T.sub(-5+s*7.88,-4.6,s*Math.PI*.5)
    for(let j=-2;j<=2;j++)b.cub(p,j*5.716,15.269,.063,5.07,1.521,.148,0x82919a,M.louvre)
  }
}

function serviceArcade(ctx){
  const {b,site}=ctx,g=T.sub(-24,-4.6,-Math.PI/2)
  // The ground floor is a recessed loading dock. The second-storey
  // spandrel bridges across the concrete columns at the edge of the dock.
  gallery(b,g,86.25,11,4,1.494,true)
  const dock=g.sub(6.2,0)
  b.cub(dock,0,6.348,2.699,39.323,3.152,5.472,tile,M.mosaic)
  b.cub(dock,0,4.807,2.706,39.572,.326,5.688,0xc2c3bc,M.soffit)
  b.cub(dock,0,7.955,4.438,39.51,.207,2.122,cream,M.limestone)
  // Slotted tile parapet over the service bay. The narrow gap is recessed
  // behind the lip, with two sheltered railing bays at the southern end.
  b.cub(dock,0,8.599,5.166,39.348,.835,.552,tile,M.mosaic)
  b.cub(dock,0,9.021,5.183,39.447,.092,.594,cream,M.limestone)
  b.cub(dock,0,4.729,5.498,39.592,.158,.129,tile,M.mosaic)
  b.cub(dock,0,4.812,5.562,39.581,.046,.036,gray,M.metal)
  const canopy=dock.sub(12.862,5.209)
  b.cub(canopy,0,10.338,-1.648,11.577,.124,4.316,0x989e9e,M.standingSeam)
  for(let j=-3;j<=3;j++){
    b.cub(canopy,j*1.843,9.686,0,.072,1.26,.071,gray,M.metal)
    b.cub(canopy,j*1.843,10.251,-1.623,.063,.102,4.262,gray,M.metal)
  }
  for(let y of [9.272,9.684,10.201])b.cub(canopy,0,y,.031,11.145,.047,.05,ali,M.metal)
  site.block(...dock(0,2.65),39.321,5.64,dock.a,'canopy',8.108,4.62)
  for(let j=-3;j<=3;j++){
    const x=j*6.431
    solid(ctx,dock.sub(x,5.08),.712,.744,4.734,tile,M.mosaic,0,'column')
    b.cub(dock,x,.154,5.08,.772,.521,.797,0x939597,M.granite)
    if(j===3)break
    const f=dock.sub(x+3.2155,0)
    b.cub(f,0,8.489,2.369,6.431,1.143,4.681,0x424947,M.louvre)
    b.cub(f,-3.187,8.121,5.162,.441,.164,.544,tile,M.mosaic)
    b.cub(f,0,9.047,3.322,6.431,.32,4.045,tile,M.mosaic)
    b.cub(f,0,4.596,2.548,5.04,.095,.124,0xfff5d9,M.lightBox)
    if(j===-1||j===1){
      curtain(b,f,0,.023,.119,4.82,3.749,5,[.524,2.929],0x485660,gray)
      b.cub(f,0,3.486,.25,2.613,.424,.167,blue,M.panel)
      b.label(f,0,3.487,.338,1.525,.267,'后勤通道',0xf9f9ee,{size:29})
      for(let x of [-.787,.787])b.cub(f,x,1.417,.288,.055,.613,.126,ali,M.metal)
    }else{
      curtain(b,f,0,.639,.077,5.62,3.183,6,[2.339],0x505962)
      b.cub(f,0,.553,.201,5.876,.124,.501,0xadaead,M.limestone)
      b.near(97,()=>{
        for(let k=-16;k<=16;k++)b.cub(f,k*.174,2.219,.26,.027,3.187,.042,gray,M.metal)
        for(let y of [.886,2.427,3.617])b.cub(f,0,y,.252,5.654,.044,.046,ali,M.metal)
      })
    }
    b.near(80,()=>{
      for(let k=0;k<29;k++)b.cub(f,(k-14)*.221,4.611,2.647,.063,.087,4.721,0x898f90,M.metal)
    })
  }
  for(let s of [-1,1]){
    const start=s<0?-43.4:25.87,limit=s<0?-13.46:43.4,n=s<0?5:3
    const pitch=(limit-start)/n
    for(let i=0;i<n;i++){
      const f=g.sub(start+pitch*(i+.5),0)
      b.cub(f,0,4.683,.217,pitch-.013,.436,.578,tile,M.mosaic)
      b.cub(f,-pitch*.5+.279,4.672,.35,.558,9.047,.782,tile,M.mosaic)
      curtain(b,f,0,5.373,.083,pitch-.798,2.853,5,[2.104],0x8195a0)
      b.cub(f,0,5.255,.255,pitch-.724,.152,.614,ali,M.limestone)
      shades(b,f,0,7.948,.548,pitch-.692,4,.199,.405,0x999fa0)
      b.face(f,0,2.037,.113,pitch-.722,3.885,0x889797,s<0?M.louvre:M.frostLite,5,2)
      for(let k=-2;k<=2;k++)
        b.cub(f,k*(pitch-.75)/5,2.027,.18,.073,3.911,.117,ink,M.metal)
      for(let y of [.723,3.012,3.993])b.cub(f,0,y,.18,pitch-.699,.061,.106,ink,M.metal)
      if(i===1||s>0)for(let k=0;k<3;k++)
        place(ctx,'ac',f.sub((k-1)*1.332,.643),4.584,acUnit,112,1.278,1.263,1.333)
      if(s>0&&i===0)pinboard(b,f,0,2.137,.318,4.358,1.682,7,2)
    }
  }
}

export function thirdCanteen(ctx,leaf){
  const {site}=ctx
  site.southRide.flights=[]
  // Split the solid at the existing dining room. The public door and
  // walkable sill must coincide with the left of the two east entrances.
  const {length,span,head}=foyer,g=thirdEntry,depth=58.7,height=9.24
  for(const [lo,hi] of [[-33.4,-span/2],[span/2,53.4]]){
    solid(ctx,g.sub((lo+hi)/2,-depth/2),hi-lo,depth,height,tile,M.mosaic)
  }
  solid(ctx,g.sub(0,-(length+depth)/2),span,depth-length,height,tile,M.mosaic)
  solid(ctx,g.sub(0,-length/2),span,length,height-head,tile,M.mosaic,head,'ceiling')
  foodRoom(ctx,g.sub(0,-length/2),true)
  leaf(ctx,g,5.096,3.134)
  upperLevel(ctx)
  serviceArcade(ctx)
  eastArcade(ctx)
  for(let s of [-1,1]){
    const f=s>0?thirdSouth:thirdNorth
    endPortal(ctx,f,s)
    flight(ctx,f.sub(-s*7.421-2.142,2.731,Math.PI/2))
    flight(ctx,thirdEast.sub(-s*24.18,s>0?0:4.284,s>0?0:Math.PI),s)
  }
  market(ctx,thirdSouth)
  terrace(ctx,thirdNorth)
  thirdGrounds(ctx)
}
