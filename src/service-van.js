import {M} from './mesh.js'
import {place} from './details.js'
import {wheel} from './vehicles.js'
import {point} from './route-facade.js'

const pearl=0xe2e1dd,shadow=0xc7c7c4,iron=0x5d6063,glass=0x647484
const rubber=0x252830,red=0xa13438,alloy=0xadb4b6

// A connected, chamfered shell from the rear doors to the short bonnet.
// The silhouette and the glazing are shared by the van parked at the foot
// of the fire stairs and the older, longer one under the poplars.
function van(b,f,old){
  const sill=old?.994:1.069
  const profile=[
    [-2.35,.792,2.009],[-2.254,.865,2.111],[-2.124,.891,2.144],
    [1.031,.891,2.144],[1.187,.891,2.091],[1.247,.89,2.023],
    [1.873,.879,1.143],[2.179,.863,1.044],[2.309,.821,.957],[2.336,.788,.697]]
  const ring=([z,w,h])=>{
    const k=Math.min(h-.185,sill),side=s=>[
      [s*w*.96,.374,z],[s*w,.436,z],[s*w,k,z],[s*(w-.052),h-.103,z],
      [s*(w-.09),h-.032,z],[s*(w-.173),h,z]]
    return [...side(1),...side(-1).reverse()]
  }
  b.cub(f,0,.346,0,1.418,.165,4.492,rubber,M.matte)
  for(let i=1;i<profile.length;i++){
    const a=ring(profile[i-1]),c=ring(profile[i])
    for(let j=1;j<a.length;j++)b.quad(a[j-1],c[j-1],c[j],a[j],j===1||j===11?shadow:pearl,M.paint)
  }
  for(const s of [-1,1]){
    const cap=ring(s<0?profile[0]:profile.at(-1))
    for(let j=0;j<5;j++)b.quad(cap[j],cap[j+1],cap[10-j],cap[11-j],pearl,M.paint)
    const g=f.sub(s*.885,0,s*Math.PI/2)
    for(const v of [-1.477,1.503]){
      wheel(b,s,v,.699,.337,.187)
      const center=-s*v
      let a=2.948
      for(let j=1;j<=17;j++){
        const d=2.948-2.752*j/17
        const p=(t,r,z)=>point(g,center+r*Math.cos(t),.339+r*Math.sin(t),z)
        b.quad(p(a,.369,.022),p(d,.369,.022),p(d,.435,.022),p(a,.435,.022),shadow,M.paint)
        b.quad(p(a,.363,.021),p(d,.363,.021),p(d,.369,.013),p(a,.369,.013),rubber)
        a=d
      }
    }
    const panel=g.sub(0,.016)
    for(let i=0;i<3;i++){
      const u=(-1.567+i*1.181)*-s
      b.cub(panel,u,1.533,-.038,1.119,.814,.079,rubber,M.metal)
      b.face(panel,u,1.533,.005,1.057,.739,old?0x707985:glass,M.windshield)
      if(old||i===2)b.cub(panel,u,1.531,.017,.026,.736,.034,iron,M.metal)
      for(const t of [-1,1])b.cub(panel,u+.498*t,1.094,.001,.044,.064,.017,iron,M.metal)
    }
    for(let z of [-.957,.235,1.39]){
      const top=z>1.2?1.139:2.008
      b.cub(g,-s*z,(top+.424)/2,.003,.012,top-.424,.006,iron,M.paint)
    }
    const p=(z,y,v)=>point(g,-z*s,y,v)
    b.tri(p(1.416,1.159,.005),p(1.422,1.695,.005),p(1.774,1.159,.001),glass,M.windshield)
    for(let y of [.518,.738,.951])b.cub(g,.062*s,y,.012,y<.6?2.073:4.189,y===.738?.046:.026,.039,y===.738&&!old?iron:shadow,M.paint)
    for(let u of [-.329,.372]){
      b.cub(g,-s*u,.876,.031,.162,.034,.027,rubber,M.metal)
      b.post(...g(-s*u,.018),.837,.882,.028,iron,7,.029,M.metal)
    }
    b.rod([s*.833,1.218,1.524],[s*1.036,1.288,1.495],.028,rubber,8)
    b.box(s*1.049,1.355,1.49,.123,.247,.174,iron,-.22*s,M.metal)
    b.cub(f,s*.744,.851,-2.318,.135,.522,.078,rubber)
    for(let [y,c] of [[.692,red],[.844,0xd1ccc2],[.998,0x862c35]])b.cub(f,s*.744,y,-2.362,.104,.128,.049,c,M.paint)
    b.cub(f,s*.616,.829,2.312,.339,.164,.062,0xf4f1dd,M.paint)
    b.cub(f,s*.796,.697,2.289,.069,.081,.094,0xe28132,M.paint)
    b.cub(f,0,.419,s*2.32,1.706,.213,.166,old?shadow:iron,M.paint)
    b.cub(f,0,.636,s*2.359,.436,.123,.027,old?shadow:0x335387,M.paint)
  }
  const rear=f.sub(0,-2.352,Math.PI)
  b.cub(rear,0,1.537,.014,1.448,.877,.055,rubber,M.metal)
  b.face(rear,0,1.537,.046,1.378,.801,glass,M.windshield)
  for(let i=0;i<8;i++)b.cub(rear,0,1.226+i*.091,.052,1.316,.007,.007,iron,M.metal)
  for(const s of [-1,1])b.cub(rear,s*.661,.822,.001,.009,.538,.012,iron,M.metal)
  b.cub(rear,0,1.017,.019,.665,.072,.076,rubber,M.matte)
  b.rod(point(rear,-.327,1.096,.071),point(rear,.296,1.205,.072),.016,rubber,6)
  b.cub(f,0,.809,2.347,.846,.269,.039,rubber,M.panel)
  for(let i=0;i<4;i++)b.cub(f,0,.713+i*.057,2.38,.865,.018,.037,alloy,M.metal)
  b.quad([-.803,1.162,1.882],[.803,1.162,1.882],[.724,2.034,1.261],[-.724,2.034,1.261],rubber)
  b.quad([-.764,1.19,1.881],[.764,1.19,1.881],[.692,1.991,1.298],[-.692,1.991,1.298],glass,M.windshield)
  for(let j=0;j<2;j++)b.rod([-.628+.683*j,1.219,1.882],[-.032+.683*j,1.264,1.83],.016,iron,7)
}

export function serviceVan(ctx,g,y,old=false){
  const z=old?1.046:1
  place(ctx,'utility:van'+Number(old),g,y,(b,f)=>van(b,f,old),170,1,old?1.028:1,z)
  return ctx.site.block(...g(),1.882,4.826*z,g.a,'prop',y+2.181)
}
