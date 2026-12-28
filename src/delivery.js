import {M} from './mesh.js'
import {wheel} from './vehicles.js'
import {loft} from './coachwork.js'
import {place} from './details.js'
import {frame} from './math.js'

// White city delivery lorry seen at the Teaching 4 speed cushion. Park it
// in the lay-by to leave the southbound lane open to riders and walkers.
function lorry(b,g,scarlet=false){
  const ivory=scarlet?0xb61e24:0xe3e1da,steel=0xb0b3b4,coal=0x2e3135,rubber=0x1a1d21,red=0xa82223
  const box=(x,y,z,w,h,d,tone,k=M.metal)=>b.cub(g,x,y,z,w,h,d,tone,k)
  const rod=(a,q,r,c)=>b.rod(a,q,r,c,6,r,M.metal,false)
  const rear=frame(0,-2.897,Math.PI)
  box(0,.765,0,1.283,.338,5.305,coal)
  box(0,1.062,-.749,2.058,.173,4.278,steel)
  box(0,2.201,-.749,1.981,2.133,4.168,ivory,M.panel)
  box(0,3.295,-.751,2.048,.064,4.303,steel)
  box(0,.412,-2.792,1.977,.137,.121,coal)
  for(let s of [-1,1]){
    // Tall insulated panels with pressed edges, latches and rear hinges.
    for(let v of [-2.862,1.369])box(s*.998,2.178,v,.079,2.157,.092,steel)
    for(let y of [1.183,3.217])box(s*.997,y,-.741,.044,.047,4.248,0xc8c7c0)
    for(let j=0;j<22;j++){
      const z=-2.739+j*.191
      box(1.002*s,2.192,z,.012,1.992,.013,scarlet?0x8b1519:0xc0c0be)
      if(j%2===0)box(s*1.038,1.063,z,.007,.096,.382,j%4?red:ivory,M.paint)
    }
    box(.494*s,2.203,-2.857,.962,2.091,.066,ivory,M.panel)
    rod([s*.223,1.169,-2.913],[s*.223,3.189,-2.913],.021,steel)
    for(let y of [1.386,2.214,2.918])box(.848*s,y,-2.916,.24,.087,.044,steel)
    box(.397*s,1.774,-2.944,.368,.043,.052,coal)
    box(.402*s,1.779,-2.931,.076,.124,.036,steel)
    box(.718*s,.934,-2.893,.412,.162,.071,red)
    box(.836*s,.944,-2.941,.113,.119,.016,0xe18a26)
    for(let y of [.529,.789])box(.937*s,y,.211,.068,.095,2.158,steel)
    box(.748*s,.724,.397,.303,.478,1.083,0x717678)
    for(let z of [-1.812,2.128])wheel(b,s,z,.751,.384,.241,true)
    box(.857*s,.498,-2.257,.341,.668,.067,coal)
    box(.827*s,.701,2.686,.286,.457,.358,ivory)
    box(.827*s,.711,1.597,.286,.436,.251,ivory)
    for(let j=0;j<4;j++)box(.906*s,.306+j*.111,1.564,.247,.034,.258,steel)
  }
  box(0,.844,-2.896,.478,.171,.043,0x284273)
  b.label(rear,0,.846,.023,.43,.131,scarlet?'NJ·E7520':'NJ·U1086',scarlet?0xeeeae5:ivory,{size:25})
  box(0,1.499,2.078,1.942,1.267,1.287,ivory,M.clearcoat)
  box(0,2.372,1.915,1.932,.679,.917,ivory,M.clearcoat)
  box(0,2.783,1.978,1.952,.163,1.229,ivory,M.clearcoat)
  const arch=(z,y,w)=>Array.from({length:11},(_,i)=>{
    const t=i/5-1
    return [t*w,y,z-.108*t**6]
  })
  loft(b,[arch(2.704,2.804,.951),arch(2.556,2.976,.939),arch(2.112,3.188,.916),
    arch(1.623,3.254,.903),arch(1.412,3.265,.914)],ivory,M.clearcoat)
  for(let s of [-1,1]){
    b.quad([s*.927,2.815,1.446],[s*.943,2.836,2.584],[s*.926,3.038,2.316],
      [s*.923,3.239,1.462],ivory,M.clearcoat)
    box(.958*s,2.211,2.023,.051,.792,.979,rubber)
    box(.987*s,2.217,2.064,.022,.717,.797,0x3d4b56,M.windshield)
    box(.984*s,1.682,1.636,.037,.055,.187,coal)
    for(let v of [1.505,2.593])box(.978*s,1.382,v,.012,.916,.016,0x696b68)
    box(1.187*s,2.269,2.783,.181,.349,.12,coal)
    box(1.202*s,2.264,2.718,.163,.313,.024,0x646d78,M.windshield)
    rod([1.18*s,2.087,2.779],[.948*s,1.876,2.338],.018,coal)
    rod([1.18*s,2.438,2.779],[.914*s,2.494,2.547],.018,coal)
  }
  loft(b,[arch(2.898,.697,.98),arch(2.932,.951,.992),arch(2.915,1.771,.98),
    arch(2.741,2.682,.961),arch(2.666,2.826,.956)],ivory,M.clearcoat)
  loft(b,[arch(2.971,1.768,.915),arch(2.749,2.663,.909)],rubber,0)
  loft(b,[arch(2.977,1.825,.876),arch(2.883,2.239,.873),arch(2.769,2.593,.853)],0x354655,M.windshield)
  for(let s of [-1,1]){
    const x=s*.474
    rod([x+.244,1.799,2.981],[x-.137,1.906,2.981],.014,coal)
    rod([x-.348,1.912,2.983],[x+.252,1.884,2.973],.016,coal)
    box(.807*s,1.118,2.874,.257,.466,.193,steel)
    box(.811*s,1.165,2.976,.211,.318,.018,0xf0e9d4)
    box(.823*s,.979,2.986,.192,.042,.017,0xf1a735)
    box(.867*s,.618,2.684,.248,.212,.366,ivory)
  }
  box(0,1.064,2.929,1.324,.427,.059,coal)
  for(let i=0;i<4;i++)box(0,.896+.085*i,2.964,1.319,.028,.034,0x5a626a)
  box(0,.617,2.929,1.901,.287,.122,ivory)
  box(0,.59,2.996,1.319,.081,.022,coal)
  box(0,.766,3.023,.457,.151,.05,0x284273)
  b.label(g,0,.766,3.053,.418,.109,scarlet?'NJ·E7520':'NJ·U1086',scarlet?0xeeeae5:ivory,{size:25})
  b.ball(0,1.507,2.922,.099,.086,.029,steel,14,5,M.metal)
}

export function deliveryTruck(ctx,g,y=.004,scarlet=false){
  place(ctx,scarlet?'vehicle:lorry-red':'vehicle:lorry',g,y,(b,f)=>lorry(b,f,scarlet),176)
  return ctx.site.block(...g(),2.081,6.071,g.a,'prop',3.331)
}
