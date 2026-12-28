import {M} from './mesh.js'
import {hall,column,solid,cream,skybridge,trim,iron} from './architecture.js'
import {glazing,visor} from './public-facade.js'
import {castLetter} from './lettering.js'
import {relief} from './identity.js'
import {place} from './details.js'
import {plantPot} from './interior.js'
import {bed} from './south.js'
import {bollard} from './street-models.js'

const slate=0x566069,brass=0xc39954,pale=0xe4dfd2,bronze=0x806545,stone=0xb6aa97
const dark=0x283e4d,loam=0x97806b,green=0x284a41
const ivory=0xdbded9,steel=0x8c999c
// The crosswall at the end of each office block is faced with small white
// tiles. The deep paired openings have sloped louvres and a shadow reveal.
function ventPair(b,f){
  for(let sign of [-1,1]){
    const x=sign*1.637
    b.cub(f,x,0,.021,2.917,3.267,.112,0x273745,M.panel)
    b.face(f,x,0,.088,2.61,3.211,0x33464f,M.perforated,2.61,3.21)
    for(let s of [-1,1]){
      b.cub(f,x+s*1.419,0,.341,.169,3.396,.778,ivory,M.mosaic)
      b.cub(f,x+s*.744,0,.18,.073,3.153,.224,steel,M.metal)
    }
    for(let k=-2;k<=2;k++){
      const y=k*.597
      b.cub(f,x,y,.371,2.79,.214,.684,0xd7d7ce,M.mosaic)
      b.cub(f,x,y-.109,.686,2.717,.037,.114,0x909a9c,M.metal)
      b.cub(f,x,y+.108,.498,2.719,.044,.44,0xadb4b1,M.metal)
    }
  }
  b.cub(f,0,0,.376,.436,3.355,.786,ivory,M.mosaic)
  b.cub(f,0,1.701,.386,6.436,.201,.832,ivory,M.mosaic)
  b.cub(f,0,-1.699,.422,6.442,.226,.883,ivory,M.mosaic)
  b.cub(f,0,-1.597,.791,6.408,.063,.171,steel,M.metal)
}

function crosswall(ctx,f,length,sign){
  const {b,site}=ctx
  const x=-1.655*sign
  for(const s of [-1,1]){
    const width=length*.5-3.132-x*s
    const u=x+s*(3.121+.5*width)
    b.cub(f,u,10.472,.318,width,20.611,.752,ivory,M.mosaic)
    b.cub(f,u,.374,.343,width,.803,.756,0x848986,M.slate)
  }
  for(let k=0;k<5;k++){
    const y=k*4.16+2.141
    place(ctx,'office-louvre',f.sub(x,0),y,ventPair,262)
    b.cub(f,0,y+1.936,.421,length+.091,.466,.837,ivory,M.mosaic)
    b.cub(f,0,y+1.707,.663,length+.095,.081,.482,0x939d9b,M.metal)
    b.cub(f,0,y+2.167,.766,length+.113,.099,.214,0xb5bdba,M.panel)
  }
  b.cub(f,x,.167,.419,6.428,.451,.847,stone,M.granite)
  b.cub(f,0,20.759,.401,length+.319,.328,1.068,0xc7cbc9,M.mosaic)
  b.cub(f,0,21.166,.536,length+.704,.104,1.468,slate,M.metal)
  relief(b,f,sign*4.525,10.762,.754,2.422)
  site.block(...f(0,.464),length,.872,f.a,'wall',21.229)
}

function lobby(ctx,f,w,title,outer){
  const {site,b}=ctx
  const width=outer?16.02:13.34
  const canopy=outer?4.864:3.981
  glazing(ctx,f.sub(0,.553),width,.066,4.194,12,3,4,0x3a5666,dark)
  b.cub(f,0,.052,.616,width+.983,.208,1.299,0xb4aca0,M.granite)
  site.platform(...f(0,.62),width+.953,1.368,f.a,.153)
  // The upper curtain wall is visible over the long-side entrances. Keep
  // the high link between the north and south buildings visually separate.
  if(outer){
    glazing(ctx,f.sub(0,.695),width-.211,4.393,15.91,10,10,0,0x395361,slate)
    for(let j=-3;j<=3;j++){
      b.cub(f,j*2.248,12.48,.97,.144,15.488,.493,0x89765d,M.metal)
      b.cub(f,j*2.248,12.48,1.246,.082,15.46,.057,0xe5d1a3,M.metal)
    }
    b.cub(f,0,20.741,.957,width+3.94,.729,2.229,stone,M.limestone)
    b.cub(f,0,21.153,1.039,width+4.321,.136,2.458,trim,M.metal)
  }
  for(let s of [-1,1]){
    const x=s*(width*.5+.361)
    b.cub(f,x,10.367,.788,1.119,20.819,1.779,stone,M.limestone)
    b.cub(f,x,1.304,.811,1.16,2.773,1.866,0x67645b,M.slate)
    b.cub(f,x,2.671,1.768,1.18,.057,.103,brass,M.metal)
    site.block(...f(x,.822),1.172,1.857,f.a,'column',20.987)
    column(ctx,f,s*(width*.5-1.052),canopy-.787,-.051,4.31,.359,0xcec5b3,true)
    const q=f.sub(s*(width*.5-1.052),canopy-.787)
    b.cub(q,0,.69,0,.781,1.497,.768,slate,M.granite)
    b.cub(q,0,1.457,0,.791,.063,.799,brass,M.metal)
    b.cub(q,0,2.617,.396,.222,.824,.095,bronze,M.metal)
    b.cub(q,0,2.607,.46,.136,.701,.07,0xffe4b4,M.light)
    plantPot(ctx,f.sub(s*(width*.5-2.521),1.721),-.056)
    for(let x of [w*.5-7.212,w*.5-15.332]){
      b.cub(f,x*s,10.178,.414,.813,20.446,.999,loam,M.limestone)
      for(let t of [-1,1])b.cub(f,x*s+t*.279,10.431,.924,.061,19.564,.068,0xe0d1b1,M.metal)
    }
    for(let j=1;j<=5;j++){
      const x=(w+width)*.25+.309,l=(w-width)*.5-.721
      b.cub(f,x*s,j*4.16-.078,.337,l,.321,.722,pale,M.limestone)
      b.cub(f,x*s,j*4.16-.216,.686,l,.069,.127,slate,M.metal)
      if(j===5)for(let k=1;k<=3;k++)b.cub(f,x*s,j*4.16-.439-k*.205,.7,l,.068,.443,stone,M.metal)
    }
  }
  visor(ctx,f,4.088,width+2.07,canopy,16,slate)
  b.cub(f,0,4.279,canopy-.086,width+2.359,.677,.472,slate,M.metal)
  b.cub(f,0,4.637,canopy,width+2.496,.127,.578,trim,M.metal)
  b.cub(f,0,3.991,canopy+.167,width+2.34,.043,.041,brass,M.metal)
  b.cub(f,0,4.282,canopy+.174,6.877,.922,.218,green,M.panel)
  castLetter(b,f,0,4.291,canopy+.361,4.456,.68,.065,title,0xffedc1,bronze,{size:48,space:.312})
  site.lights.push({x:f.x,z:f.z,r:7.26})
}
// Preserve the sight line through the two ground-floor arches. Keep the
// lawns open, with planting concentrated along the plinths and path ends.
function officeLawns(ctx,f){
  const {site,b}=ctx
  for(const s of [-1,1]){
    for(const [x,z,len] of [[47.84,0,13.941],[45.49,13.69,9.551],[45.49,34.342,9.74],[43.057,48,14.126]]){
      const g=f.sub(x*s,z,s*Math.PI/2)
      b.cub(g,0,-.129,0,len,.119,1.756,0x644932,M.gravel)
      b.cub(g,0,-.083,.864,len,.091,.066,0x717264,M.slate)
      ctx.beds.push({f:g,w:len,d:1.61,h:-.096,rise:.517,flower:'green'})
      for(const k of [-1,1]){
        const gl=g.sub(k*(len/2-1.129),.221)
        ctx.topiary.push([gl.x,gl.z,.438,.851,1.012])
        site.pole(gl.x,gl.z,.591,'hedge',1.271)
      }
    }
    for(const z of [19.834,28.173]){
      const q=f.sub(46.227*s,z)
      if(site.clear(q.x,q.z,.753))bollard(ctx,...q(),-.111,5.87)
    }
    // Low, staggered arcs of red-leaved shrubs outside the gables.
    for(const [x,z,angle] of [[49.427,7.553,.744],[46.841,42.548,-.711]]){
      const q=f.sub(x*s,z,angle*s)
      for(let j=-2;j<=2;j++){
        const g=q.sub(s*(.187*j*j),1.376*j,j*s*.24)
        if(!site.clear(g.x,g.z,1.149))continue
        ctx.beds.push({f:g,w:1.796,d:1.726,h:-.098,rise:.347+.047*(j+2),flower:'rose'})
        if(Math.abs(j)===2)ctx.topiary.push([g.x,g.z,.18,.665,.627])
      }
    }
    for(const [x,z,h,sp] of [[51.28,13.61,.787,'ginkgo'],[52.8,34.072,.723,'camphor'],
      [47.29,52.662,.658,'cherry'],[56.37,-3.324,.89,'camphor'],[63.71,13.568,.739,'plane'],
      [61.27,45.96,.727,'ginkgo'],[31.53,79.742,.877,'camphor'],[20.613,79.916,.733,'plane']]){
      const p=f(x*s,z)
      if(site.clear(...p,1.48))(ctx.saplings??=[]).push([...p,h,sp])
    }
    // Drainage aprons under the tiled walls, including the disconnected
    // gable of the shorter southern wing.
    for(const [x,z,len] of [[46,0,15],[44,13.41,11.627],[44,34.65,11.77],[41,48,15.8]]){
      const g=f.sub((x+.451)*s,z,s*Math.PI/2)
      b.cub(g,0,-.082,0,len,.119,.938,0xaaa796,M.granite)
      b.cub(g,0,-.031,.272,len,.038,.214,0x4b5355,M.slate)
      site.platform(g.x,g.z,len,.937,g.a,-.021)
      b.near(75,()=>{
        const n=Math.ceil(len/1.3)
        for(let j=0;j<n;j++){
          const [u,v]=g((j+.5-n*.5)*len/n,.272)
          b.floor(u,-.007,v,len/n-.01,.197,0x7f8785,g.a,M.drain,[0,0,1,0,1,1,0,1])
        }
      })
    }
  }
}
export function administration(ctx,f){
  const {site,b}=ctx
  const south=f.sub(0,48)
  const office={bay:3.8,accent:0xacb5b6,color:ivory,material:M.mosaic,skip:[1,3]}
  hall(ctx,f,92,15,5,'admin',office)
  hall(ctx,south,82,15.8,5,'admin',office)
  for(const [g,d,w,name] of [[f,7.5,92,'行政北楼'],[south,7.9,82,'行政南楼']]){
    for(let s of [-1,1]){
      lobby(ctx,g.sub(0,s*d,s<0?Math.PI:0),w,name,g===f?s<0:s>0)
      crosswall(ctx,g.sub(w*.5*s,0,s*Math.PI*.5),d*2,(g===f?-1:1)*s)
    }
  }
  // Open cross passages beneath the two short wings.
  for(let s of [-1,1]){
    const wing=f.sub(s*38.5,24,Math.PI/2)
    hall(ctx,wing,33,11,2,'admin',{y:4.28,flat:true,color:ivory,material:M.mosaic})
    for(const dir of [-1,1]){
      const arch=wing.sub(0,dir*5.531,dir===1?0:Math.PI)
      for(let k=0;k<2;k++){
        // Recessed openings above the passage, kept clear at ground level.
        place(ctx,'office-louvre',arch.sub(0,.232),6.49+k*4.16,ventPair,262)
        b.cub(arch,0,4.517+k*4.161,.577,8.177,.569,.935,ivory,M.mosaic)
        b.cub(arch,0,4.293+k*4.161,.712,8.215,.093,.958,steel,M.metal)
      }
      for(const t of [-1,1]){
        b.cub(arch,t*3.625,8.545,.538,1.023,8.433,.967,ivory,M.mosaic)
        b.cub(arch,t*4.093,2.066,.284,.539,4.296,.884,ivory,M.mosaic)
        site.block(...arch(4.093*t,.268),.561,.925,arch.a,'column',4.433)
      }
      b.cub(arch,0,12.624,.618,8.263,.473,1.149,ivory,M.mosaic)
      b.cub(arch,0,12.881,.767,8.582,.123,1.232,steel,M.metal)
      site.block(...arch(0,.626),8.263,1.175,arch.a,'canopy',12.9,4.216)
    }
    for(let j of [-1,1]){
      const wall=wing.sub(j*10.54,0)
      solid(ctx,wall,11.88,11,4.28,cream)
      for(let k of [-1,1]){
        column(ctx,wing,j*4.01,k*4.97,0,4.31,.28)
        const g=wall.sub(0,k*5.5,k<0?Math.PI:0)
        glazing(ctx,g,9.196,1.103,2.295,6,2,0,0x496471,iron)
        b.cub(g,0,.469,.082,11.895,1.117,.256,slate,M.slate)
      }
      const panel=wing.sub(j*4.58,0,-j*Math.PI/2)
      glazing(ctx,panel,7.439,.712,2.677,6,3,0,0x3c5869,dark)
      b.cub(panel,0,.331,.244,7.811,.771,.589,slate,M.granite)
      for(let k=-3;k<=3;k++)b.cub(panel,k*1.046,3.622,.418,.057,.662,.674,brass,M.metal)
    }
    b.cub(wing,0,4.139,0,9.137,.132,11.224,stone,M.soffit)
    for(let k=-2;k<=2;k++)b.cub(wing,0,4.035,k*2.176,3.658,.131,.104,0xffe5c3,M.light)
    site.plaza(wing.x,wing.z,8.74,28,wing.a)
  }
  skybridge(ctx,f(0,6),f(0,41),4.44,7)
  site.plaza(...f(0,24),68,28,0)
  for(let s of [-1,1]){
    bed(ctx,f.sub(s*18,24),9.3,11,'pink')
    for(let sign of [-1,1]){
      ctx.trees.push([...f(18*s,24+sign*3.123),.744,sign>0?'ginkgo':'camphor'])
      ctx.benches.push([...f(s*12.467,24+sign*2.466),-s*Math.PI/2])
    }
    for(let x of [9.33,25.314])b.cub(f,x*s,-.048,24,.246,.014,28.033,0x81827e,M.slate)
  }
  for(let i=0;i<4;i++)b.cub(f,0,-.047,18+i*4.811,18.415,.011,.169,0x868578,M.slate)
  site.plaza(...f(0,66),91,20,0)
  site.plaza(...f(0,-16),90,17,0)
  officeLawns(ctx,f)
}
