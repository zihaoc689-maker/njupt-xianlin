import {M} from './mesh.js'
import {point,curtain} from './route-facade.js'
import {bayPitch,galleryHeight,outlets} from './east-outlets.js'
import {rail} from './stand-track.js'
import {graniteFlight,parapet} from './outdoor-flight.js'

// Behind the uncovered seats, a curved fascia spans the service doors.
// The stairs on the outside meet the upper balcony. The two cross paths
// to the courts pass UNDER it, between the white circular columns.
const white=0xe4e5e2,stone=0xd8d8d1,silver=0xb5bbbd,steel=0x757e82
const W=47.523,D=5.181,Y=galleryHeight,leg=29.86,along=(g,x,z)=>g.sub(x,z,Math.PI/2)
const crown=x=>8.142+2.863*(1-(x/W)**2)

function arcade(ctx,g){
  // The sign rail and the eaves share one sampled profile. Each section
  // is braced to the roof, including across the two end bays.
  const {site,b}=ctx,span=bayPitch
  const at=(u,v,y=0)=>point(g,u,crown(u)+.043*v+y,v)
  const rib=(u,v,a,x,w,c,r=.036)=>b.rod(at(u,v,a),at(x,w,c),r,silver,7,r,M.metal,false)
  for(let i=0;i<56;i++){
    const a=W*(i/28-1),c=a+W/28,f=5.754
    b.quad(at(a,.041),at(a,f),at(c,f),at(c,.041),0xd0d3d3,M.standingSeam,[0,i,1,i,1,i+1,0,i+1])
    b.quad(at(a,.067,-.301),at(c,.067,-.301),at(c,f,-.301),at(a,f,-.301),0xbbbeba,M.soffit)
    for(let [v,base] of [[f,-.984],[.07,-.611]]){
      b.quad(at(a,v,base),at(c,v,base),at(c,v,.083),at(a,v,.083),white,M.panel)
      rib(a,v,.086,c,v,.086,.067)
      rib(a,v,base,c,v,base,.064)
    }
    b.quad(at(a,.191,-.038),at(c,.191,-.038),point(g,c,7.718,.191),point(g,a,7.718,.191),stone,M.smallTile,[a,0,c,0,c,3,a,3])
    if(i%2===0)rib(a,.1,-.385,a,f,-.385,.092)
    for(let j=0;j<6;j++)rib(a,1.826,.419+.354*j,c,1.826,.419+.354*j,j===5?.032:.016)
    rib(a,1.826,0,a,1.826,2.21,.03)
    if(i%2===0)rib(a,1.826,1.736,a,2.871,.015,.036)
  }
  for(let i=-7;i<=7;i++){
    const u=i*span+(i===3?1.336:0),h=crown(u),v=D-.436,q=g.sub(u,v)
    b.post(...q(),-.139,h-.299,.251,stone,16,.251,M.smallTile)
    b.post(...q(),-.139,.319,.318,0xb5b2aa,16,.312,M.granite)
    b.post(...q(),Y-.751,Y-.465,.251,white,16,.364,M.clad)
    b.post(...q(),h-.669,h-.216,.253,white,16,.414,M.clad)
    b.cub(g,u,h-.552,2.671,.241,.376,5.244,white,M.panel)
    rib(u,.431,-1.457,u,v,-.537,.067)
    site.pole(...q(),.264,'column',h)
    if(i===7)continue
    const m=(i+.5)*span
    if(!outlets.includes(m)){
      curtain(b,g,m,4.845,.281,4.721,1.875,5,[1.204],0x65737b,steel,.056)
      for(let y of [4.777,6.801])b.cub(g,m,y,.221,4.952,.127,.567,white,M.clad)
    }
    if(i%2===0){
      const r=g.sub(m,2.811)
      b.cub(r,0,3.141,0,1.276,.106,.239,steel,M.metal)
      b.cub(r,0,3.071,0,1.158,.098,.177,0xfff4dc,M.light)
      site.lights.push({x:r.x,z:r.z,y:3.012,r:5.318})
    }
  }
  for(let s of [-1,1]){
    const u=s*W
    b.cub(g,u,5.859,2.75,.212,4.86,5.468,white,M.smallTile)
    b.cub(g,u,7.903,2.775,.281,1.114,5.692,0xd5d6d3,M.clad)
    site.block(...g(u,2.74),.239,5.491,g.a,'wall',8.548,Y-.372)
  }
  site.block(...g(0,D/2+.459),W*2,D+.971,g.a,'canopy',11.416,7.136)
}

function gallery(ctx,g){
  const {b,site}=ctx,deck=g.sub(0,D/2)
  const pass=site.eastPass={
    frame:g,deck:Y,depth:D,width:W*2,crown,
    onGallery(x,z){
      const [u,v]=g.local(x,z)
      return v>.051&&v<D+2.825&&Math.abs(u)<W+.311&&(v<D||Math.abs(u)>26.801&&Math.abs(u)<37.371)
    },
    guide:{frame:g.sub(0,0,Math.PI/2),lane:-2.453,release:[-50.49,50.49],limits:[-5.15,-.367],middle:0},
    inside(x,z){
      const [u,v]=g.local(x,z)
      return Math.abs(u)<W+.29&&v< D+.317&&v>-.029
    },
    soffit(x,z){
      const [u,v]=g.local(x,z)
      return Math.abs(u)<W+.099&&v>-.13&&v<D+.068?Y-.57:0
    }
  }
  site.plaza(...g(0,3.303),100.38,6.694,g.a,'slab')
  b.cub(deck,0,Y-.275,0,W*2,.519,D+.039,stone,M.smallTile)
  b.floor(deck.x,Y,deck.z,W*2,D+.003,0xc2bfbb,g.a,M.cutStone)
  b.cub(g,0,Y-.201,D-.088,W*2,.407,.421,white,M.smallTile)
  b.cub(g,0,Y-.407,D+.014,W*2,.081,.271,0x929896,M.metal)
  site.platform(...deck(),W*2,D,g.a,Y).overpass=pass
  site.block(...deck(),W*2,D,g.a,'canopy',Y-.026,Y-.557).belowFlight=true
  const segment=(a,b0)=>{
    const p=g.sub((a+b0)/2,D-.115),length=b0-a
    rail(ctx,p,length,Y,1.128,4,0,.419)
    b.cub(p,0,Y+.242,0,length,.498,.216,stone,M.smallTile)
    b.cub(p,0,Y+.511,0,length,.058,.277,white,M.panel)
  }
  segment(-leg+2.782,leg-2.782)
  for(let s of [-1,1]){
    segment(s>0?leg:-W,s>0?W:-leg)
    const len=7.41,mid=D+1.284,width=2.121
    const f=g.sub(s*(leg+len/2),mid,s*Math.PI/2),t=g.sub(s*(leg-1.393),mid-.021)
    site.plaza(...g(s*(leg+4.774),mid),17.21,3.814,g.a,'slab')
    graniteFlight(ctx,f,width,len,-.046,Y,23,{sides:[-1,1],width:.229,guard:1.054})
    b.cub(t,0,Y/2-.064,0,2.788,Y+.128,2.585,stone,M.smallTile)
    b.floor(t.x,Y+.003,t.z,2.789,2.583,0xc2bfb9,t.a,M.cutStone)
    site.platform(...t(),2.802,2.599,g.a,Y)
    site.block(...t(),2.791,2.587,g.a,'wall',Y-.065).belowFlight=true
    parapet(ctx,t.sub(0,1.188),2.781,Y)
    parapet(ctx,along(t,-s*1.32,-.059),2.693,Y)
    const pt=[g(s*(leg+len+1.65),mid),f(),t(),g(s*(leg-1.393),2.436)]
    if(s<0)pass.route=pt
    else pass.route.push(...pt.reverse())
  }
}

export function eastGallery(ctx,g){
  gallery(ctx,g)
  arcade(ctx,g)
}
