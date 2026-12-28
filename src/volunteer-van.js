import {wheel} from './vehicles.js'
import {M} from './mesh.js'
import {kai} from './architecture.js'
import {decal} from './identity.js'
import {place} from './details.js'
import {alloy,point} from './route-facade.js'

const pink=0xe89698,cherry=0xb53249,cream=0xeeebe4,ink=0x282932

function emblem(b,f,x,y,v){
  const layer=(z,r,color)=>b.rod(point(f,x,y,v+z),point(f,x,y,v+z+.012),r,color,27,r,M.paint)
  layer(.001,.166,cream);layer(.014,.16,0x3d506f);layer(.027,.126,0xb53630)
  decal(b,f,x,y,v+.044,.191)
}

function coachwork(b,f){
  b.cub(f,0,.291,0,1.216,.238,4.176,ink,M.matte)
  b.cub(f,0,.737,-.406,1.647,.827,3.537,pink,M.paint)
  b.cub(f,0,1.636,-.459,1.598,.935,3.373,ink,M.metal)
  b.cub(f,0,2.231,-.412,1.756,.211,3.677,cherry,M.paint)
  b.cub(f,0,2.363,-.422,1.676,.063,3.568,cream,M.paint)
  for(const s of [-1,1]){
    for(const z of [1.474,-1.721]){
      wheel(b,s,z,.646,.289,.204)
      b.cub(f,.753*s,.655,z,.34,.113,.778,ink,M.metal)
      for(let q of [-1,1])b.cub(f,s*.787,.468,z+.383*q,.26,.424,.068,ink,M.metal)
    }
    const g=f.sub(.806*s,-.422,s*Math.PI/2)
    for(let z of [-1.612,-.554,.553,1.609])b.cub(g,z,1.628,.031,.057,.952,.074,ink,M.metal)
    for(let j=-1;j<=1;j++){
      b.face(g,j*1.065,1.635,.012,1.012,.889,0x658497,M.windshield,2,1)
      b.cub(g,j*1.065,1.441,.043,1.012,.043,.06,ink,M.metal)
    }
    b.cub(g,0,1.135,.03,3.511,.053,.042,ink,M.metal)
    b.cub(g,0,2.133,.059,3.619,.042,.044,alloy,M.metal)
    b.label(g,0,.884,.036,1.664,.197,'南邮消防志愿服务车',cream,{size:34,space:.06})
    b.label(g,0,.623,.036,1.637,.143,'NJUPT Fire Volunteer Service',cream,{size:19,space:0})
    for(let i=-1;i<=1;i++){
      const t=i*.051
      b.quad(point(g,s*.683+t,.349,.029),point(g,s*.739+t,.349,.029),
        point(g,s*1.689+t,1.108,.029),point(g,s*1.633+t,1.108,.029),
        i<0?0x3968b0:i>0?0xd53843:0x87af7f,M.paint)
    }
    emblem(b,g,1.105*s,.715,.042)
  }
  b.face(f,0,1.658,1.241,1.489,.817,0x506379,M.windshield)
  b.cub(f,0,1.631,1.239,.041,.887,.04,ink,M.metal)
  b.label(f,.374,2.236,1.443,.829,.159,'南京邮电大学',cream,{size:33,font:kai})
  b.cub(f,0,.679,1.734,1.16,.568,.829,pink,M.paint)
  for(let j=0;j<26;j++){
    const p=t=>Math.PI+t*Math.PI/26
    const a=(k,z)=>[.583*Math.cos(p(k)),.959+.383*-Math.sin(p(k)),z]
    b.quad(a(j,1.177),a(j,2.149),a(j+1,2.149),a(j+1,1.177),pink,M.paint)
    b.tri([0,.959,2.151],a(j,2.151),a(j+1,2.151),cream,M.paint)
  }
  b.cub(f,0,.831,2.15,1.169,.843,.031,cream,M.paint)
  b.cub(f,0,.818,2.168,1.122,.746,.009,ink,M.panel)
  for(let i=0;i<22;i++)b.cub(f,0,.463+i*.034,2.182,1.123,.016,.039,alloy,M.metal)
  b.cub(f,0,.842,2.207,.032,.811,.022,cream,M.metal)
  emblem(b,f,0,1.199,2.192)
  b.cub(f,0,.318,2.18,1.782,.184,.144,cream,M.metal)
  b.cub(f,0,.337,2.269,.792,.175,.036,0xa9242e,M.panel)
  b.label(f,0,.344,2.296,.736,.139,'消防志愿服务',0xf7e9de,{size:19})
  for(let s of [-1,1]){
    b.rod([s*.719,.881,1.871],[s*.719,.881,2.065],.108,alloy,14,.109,M.metal)
    b.rod([s*.719,.881,2.061],[s*.719,.881,2.079],.09,0xfff1ce,14,.087,M.light)
    b.rod([s*.694,.586,1.877],[s*.694,.607,1.955],.058,0xffbe3e,10,.063,M.paint)
    b.rod([s*.73,1.297,1.163],[s*1.074,1.428,1.476],.023,ink,8)
    b.box(s*1.047,1.627,1.467,.138,.302,.098,ink,-s*.39,M.metal)
    b.face(f.sub(s*.793,1.14,s*1.57),0,1.608,.032,.184,.799,0x4f6173,M.windshield)
    b.cub(f,s*.73,.692,-2.183,.113,.238,.084,0xbb2337,M.light)
  }
  b.face(f.sub(0,-2.161,Math.PI),0,1.644,0,1.484,.787,0x617785,M.windshield)
}

// The short vehicle at the western end of the archive lane is the campus
// fire volunteer service van. Keep both pedestrian links to the lawn open.
export function volunteerVan(ctx,g,y){
  place(ctx,'fire-volunteer-van',g,y,coachwork,163)
  return ctx.site.block(...g(),1.851,4.518,g.a,'prop',2.416)
}
