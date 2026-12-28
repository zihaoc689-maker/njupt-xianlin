import {M} from './mesh.js'
import {wheel} from './vehicles.js'
import {place} from './details.js'
import {rng} from './math.js'

// Working flatbed in the last lay-by before the bend. Z is measured aft
// from the midpoint of the combined tractor and trailer.
const steel=0x666261,dark=0x35373a,tyre=0x27282b,red=0xad473d,oxide=0x965a4f
const silver=0xb6b6af,cream=0xe4dbbf,amber=0xec913c
function chassis(b,f){
  const box=(x,y,z,w,h,d,c,m=M.metal)=>b.cub(f,x,y,z,w,h,d,c,m)
  const bar=(a,e,r,c=dark)=>b.rod(a,e,r,c,7,r,M.metal)
  const r=rng(73411)
  const axles=[-6.015,-3.923,-2.714,3.428,4.537,5.653]
  for(const z of axles)bar([-1,.496,z],[1,.496,z],.136,steel)
  box(0,.842,-4.324,1.079,.236,5.144,dark)
  b.post(0,-2.945,.876,1.301,.334,tyre,12,.385,M.metal)
  box(0,1.332,1.319,2.181,.141,11.907,oxide)
  box(0,1.413,1.337,2.143,.033,11.81,0x766b5c,M.wood)
  box(0,.987,7.193,2.07,.185,.169,dark)
  box(0,.419,7.204,2.152,.129,.137,oxide)
  box(0,.922,7.291,.44,.183,.029,0xd29b3e,M.panel)
  for(const s of [-1,1]){
    box(s*.476,1.167,1.355,.142,.207,11.568,steel)
    box(s*.467,.72,7.113,.089,.635,.146,oxide)
    box(s*.693,.985,7.303,.431,.137,.06,0xa63022,M.paint)
    box(s*.96,.985,7.303,.103,.137,.06,amber,M.paint)
    for(const y of [.422,1.292])box(s*.727,y,7.306,.55,.064,.021,cream,M.panel)
    for(const z of axles){
      wheel(b,s,z,.801,.482,.253,true)
      if(z!==axles[0])bar([s*.498,.483,z],[s*.826,.483,z],.477,tyre)
    }
    box(s*.876,.696,6.319,.472,1.063,.05,0x383634,M.matte)
    box(s*.926,.721,-1.017,.315,.736,1.967,0x76665c)
    for(let z of [-1.748,-.288])box(s*1.089,.648,z,.038,.611,.067,silver)
    for(let y of [.38,.644])box(s*1.014,y,1.608,.077,.083,2.981,oxide)
    for(let z of [.218,1.63,3.024])box(s*.985,.775,z,.063,.825,.081,steel)
    box(s*1.033,1.282,1.358,.136,.214,11.84,oxide)
    // Fold-down boards with individual catches, tie straps and faded tape.
    for(let j=0;j<17;j++){
      const z=-4.206+j*.687
      box(s*1.037,1.724,z,.126,.677,.683,0x967c62)
      for(let l=0;l<4;l++){
        const y=1.484+l*.156
        box(s*1.102,y,z,.025,.142,.663,r()<.37?0xa79072:0xbc9f79,M.wood)
      }
      for(let y of [1.469,1.803,2.083])box(s*1.124,y,z,.023,.046,.692,0x746860)
      box(s*1.123,1.771,z-.315,.041,.76,.056,steel)
      if(j%3===0)box(s*1.133,1.777,z-.295,.054,.86,.085,oxide)
      box(s*1.111,1.264,z,.023,.07,.319,j%2?cream:0xcd584d,M.panel)
      box(s*1.095,1.113,z,.045,.069,.143,steel)
    }
    box(s*.602,1.793,7.171,.097,.788,.088,steel)
  }
  for(let s=-1;s<=1;s+=2){
    const z=s>0?7.156:-4.512
    for(let j=0;j<4;j++)box(0,1.488+j*.17,z,2.204,.156,.107,0xa28b6e,M.wood)
    for(let k=-4;k<=4;k++)box(.252*k,1.756,z+s*.068,.047,.753,.048,steel)
    for(let l=0;l<3;l++)box(0,1.457+l*.332,z+s*.096,2.246,.053,.033,dark)
  }
  // Cab, raked glass, air deflector and stirrups.
  box(0,1.776,-6.097,2.147,1.341,2.319,red,M.paint)
  box(0,2.756,-5.684,2.151,1.306,1.466,red,M.paint)
  box(0,2.721,-6.656,2.015,1.095,.714,0x3f4d58,M.windshield)
  box(0,3.356,-6.061,2.178,.139,2.181,red,M.paint)
  box(0,3.692,-5.143,2.094,.68,.168,red,M.paint)
  b.quad([-1.046,3.424,-6.994],[1.046,3.424,-6.994],[1.046,4.043,-5.071],[-1.046,4.043,-5.071],red,M.paint)
  box(0,1.006,-7.054,2.191,1.076,.496,red,M.paint)
  box(0,1.363,-7.322,1.274,1.226,.068,dark,M.matte)
  for(let i=0;i<8;i++)box(0,.869+.142*i,-7.371,1.264,.056,.056,i===6?silver:steel)
  for(let s of [-1,1]){
    box(s*.921,.784,-7.326,.311,.217,.03,cream,M.light)
    box(s*.922,.947,-7.326,.317,.061,.031,amber,M.paint)
    box(s*.807,1.634,-7.26,.178,.386,.117,red,M.paint)
    for(let k=0;k<3;k++)box(s*.896,.551+.218*k,-6.839,.426,.06,.375,silver)
    box(s*1.075,2.783,-6.565,.058,.907,.993,0x374452,M.windshield)
    box(s*1.094,2.041,-6.223,.051,.091,.237,dark)
    box(s,3.026,-6.984,.133,1.04,.114,red,M.paint)
    b.tri([s*1.046,3.412,-6.994],[s*1.046,4.043,-5.071],[s*1.046,3.417,-5.07],red,M.paint)
    for(let h of [2.389,3.269])bar([s*.974,h,-6.991],[s*1.238,h,-7.111],.028)
    bar([s*1.238,2.381,-7.111],[s*1.238,3.271,-7.111],.025)
    box(s*1.211,2.877,-7.119,.193,.531,.104,dark,M.matte)
    box(s*1.211,2.877,-7.06,.162,.486,.023,silver)
  }
}

export function parkedFlatbed(ctx,car){
  place(ctx,'flatbed',car,.009,chassis,221)
  return ctx.site.block(...car(),2.283,14.768,car.a,'prop',4.058)
}
