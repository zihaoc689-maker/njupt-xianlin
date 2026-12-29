import {diningOne} from './blocks.js'
import {dist,clamp,lerp,smooth,DEG} from './math.js'

const porch=diningOne.sub(0,21.8)

// A walk down both arcades, from the south end of the second dining
// hall. A positive offset is the outer (street) side of the aisle.
// The route goes around the tricycle and between the ends of the hedges.
export function marketWalk(site,offset=0,inner=false){
  const [{g:l},{g:e}]=site.southRide.arcades
  const h=porch,v=offset,r=(d,t)=>site.southRide.east(d,t)()
  const bend=site.southRide.east(166)
  // Most of the passers-by take the parallel, wider path on the
  // building side of the privet rather than the one-person strip.
  const approach=inner?[
    e(119.74,7.157+v),e(123.093,7.014+v),e(151.213,1.856+v),e(158.789,.49+v)
  ]:[
    // Walk down the service lane past the notices, then turn left
    // into the narrow aisle. The old diagonal shortcut stays open.
    bend(-2.229+v,19.861),bend(-.757+v,15.88),bend(.536+v,11.968),
    bend(.119+v*.73,10.009-v*.68),bend(-1.451,9.597-v),
    bend(-3.729,10.156-v),bend(-5.616,10.339-v),r(158.341,10.704-v),
    r(144.077,10.579-v),r(130.031,10.659-v),r(116.631,10.714-v)
  ]
  // Cross in front of the second canteen, pass the parked car to
  // its right, turn behind its boot, then cut across the stepping stones.
  // Local through traffic uses the direct line to the zebra instead.
  const corner=inner?[
    l(-42.843,1.434+v),l(-36.075,1.837+v),l(-32.671,3.181+v),l(-17.35,3.165+v),
    l(-15.817,1.103+v),l(-11.914,.747+v),l(-8.875,2.581+v)
  ]:[
    l(-31.012,8.973+v),l(-29.526,4.105+v),l(-26.265,3.843+v),
    l(-20.558,4.321+v),l(-17.074,6.228+v),l(-16.162,4.879+v),l(-16.31,2.908+v),
    l(-14.824,1.275+v),l(-13.26,-.635+v),l(-11.65,-.558+v),
    l(-10.114,.419+v),l(-9.64,2.59+v)
  ]
  return [
    ...corner,l(-5.727,2.841+v),
    l(12.315,2.843+v),l(25.117,2.876+v),l(35.094,2.833+v),l(45.375,2.716+v),
    l(57.694,2.809+v),l(68.337,2.743+v),l(81.563,2.901+v),l(95.113,2.851+v),
    l(98.154,2.459+v),l(116.814,-4.897+v),e(-6.524,1.909+v),e(-1.078,1.934+v),
    e(8.351,2.286+v),e(15.887,(inner?2.45:2.947)+v),e(36.561,2.455+v),e(48.143,2.354+v),
    e(63.058,2.445+v),e(78.774,2.472+v),e(96.761,2.461+v),e(112.432,1.675+v),
    ...approach,
    // The phone stays outside the pool of light, looking over the
    // painted shield at the entrance. Other walkers head up the stairs.
    ...inner?[h(-5.921,10.478+v),h(-2.805,10.156+v),h(-.481,8.471+v),h(0,5.168+v)]:
      [h(-4.289,13.331+v),h(.114,13.71+v),h(.991,14.347+v),h(.099,17.23+v)]
  ]
}
// Preserve the pace changes at the crossing, arcades and last turn in
// the 74.4 s night clip. The last outdoor stretches in the clip
// are noticeably faster than the pause at the stationery kiosk.
function pace(k,remaining){
  if(k<=4)return 4.903
  if(k<=9)return 2.477
  if(k<=11)return 2.21
  // Pause at the checked landing. The clip speeds up on the return
  // wall, reaching the optician at the end of the following bay.
  if(k===12)return 1.663
  if(k===13)return 4.86
  if(k<=16)return 5.024
  if(k<=18)return 5.135
  // The walking shot slows as the two coats pass the mobile shop.
  // Catch the faster stretch between the propped doors and the bin.
  if(k<=20)return remaining>241.693?3.139:7.126
  // A glance behind the last pillar, then a quicker walk across
  // the open link to catch the pair at the turn by the green trike.
  if(k===21)return 2.234
  if(k<=23)return remaining>206.566?5.591:4.346
  if(k<=25)return 5.036
  if(k<=28)return 5.21
  if(k===29)return 4.247
  if(k===30)return 3.349
  // The camera lingers by the copy-shop window, then catches up
  // between the washing machines and the end of the fruit display.
  if(k===31)return remaining>107.061?3.121:remaining>99.087?5.543:7.484
  if(k===32)return 7.493
  // Slow at the service drain while a student crosses the mouth of the
  // street. The recording then accelerates past the parked bicycles.
  if(k===33)return 6.3
  if(k<=35)return 4.941
  if(k<=37)return 4.46
  if(k<=40)return 8.75
  if(k<=43)return 10.525
  if(k===44)return 2.548
  // Move past the two stationary handlebars before framing the sign.
  if(k===45)return remaining>5.866?5.649:1.024
  if(k===46)return .809
  return 1.709
}
// World headings and eye tilt, indexed by metres left. This keeps the
// glances at the menu, lockers and projected seal in place after a pause,
// including when the player rejoins the path at a different speed.
const sightlines=[
  [359.402,-145,-5],[356.402,-126,-6],[355.102,-119,-3],
  [351.202,-146,-1],[347.202,-140,-2],[344.336,-114,-3],[342.402,-119,-5],[341.002,-134,-7],
  [339.142,-139,-12],[337.752,-134,-16],[335.602,-161,-21],
  [333.433,-167,-18],[332.851,-157,-13.4],[330.53,-42,5.9],[328.996,-43.5,5.2],
  [327.572,-127,3],[325.402,-156,4],[322.402,-165,3],[318.669,-167,2],[315.702,-186,-3],[311.402,-178,-1],[306.402,-177,0],
  [300.402,-163,1],[296.402,-157,-2],[293.402,-169,2],[289.402,-171,1],
  [286.726,-145,-7],[284.392,-146,-6],[282.094,-161,-3],
  [280.202,-139,-3],[277.902,-149,-3],[276.412,-170,-6],[274.202,-176,-2],[271.832,-151,0],[268.802,-157,-2],[264.402,-164,-1],[257.402,-172,0],
  [255.112,-161,-2],[253.71,-134,-2],[252.274,-113,0],[250.538,-119,1],
  [248.136,-159,0],[245.074,-181,-4],[243.667,-204,-12],[241.812,-144,1],
  [239.964,-137,3],[236.775,-159,1],[233.491,-173,-3],[230.622,-149,1],
  [228.402,-152,-2],[225.752,-177,-5],[224.941,-170,-4],[222.955,-89,-3],[222.16,-81,-4],
  [221.433,-122,-4],[220.337,-153,-4],
  [217.636,-165,-9],[215.492,-180,-7],[212.043,-171,-4],[210.902,-181,-4],[207.811,-210,-3],[206.076,-230,-2],
  [205.268,-223,-1],[203.519,-130,-3],[201.038,-136,-3],[199.19,-145,-3],[197.702,-165,-4],[191.402,-173,-5],[185.402,-173,-2],
  [180.402,-170,0],[177.402,-183,-2],[174.602,-219,-32],[173.272,-233,-43],
  [171.651,-217,-14],[170.737,-165,-3],[169.664,-132,9],[168.649,-134,8],
  [166.282,-153,-2],[164.279,-161,-1],[162.402,-168,0],[160.311,-161,3],
  [158.402,-147,3],[153.402,-165,0],[149.402,-165,-1],[146.812,-167,-2],
  [145.088,-147,0],[143.421,-91,3],[142.328,-80,5],[140.991,-74,5],[139.034,-151,1],[137.668,-166,0],[130.402,-159,1],
  [126.402,-133,3],[125.002,-137,1],[123.227,-210,-23],[122.241,-218,-26],
  [121.391,-179,-8],[119.451,-166,-1],[117.232,-152,2],[116.002,-123,2],[113.852,-148,1],[111.002,-139,2],
  [109.922,-133,2],[108.879,-140,0],[108.269,-119,-1],[107.709,-88,-1],
  [107.117,-83,-5],[106.571,-82,-7],[105.417,-131,-2],[103.628,-169,0],
  [102.271,-166,0],[100.022,-140,3],[97.033,-130,1],
  [95.271,-133,-1],[93.319,-156,-1],[92.402,-158,-2],[89.402,-187,-3],[85.402,-151,-1],[80.402,-129,-1],[77.017,-119,1],[75.214,-143,0],
  [74.441,-133,-4],[73.419,-128,-3],[71.283,-249,-10],[69.708,-259,-14],[67.362,-257,-13],
  [65.143,-252,-13],[63.682,-253,-10],[62.567,-249,-6],[60.579,-237,-4],[58.396,-221,-8],
  [56.416,-192,-9],[54.168,-163,-4],[50.542,-159,-4],[46.873,-166,-6],[42.6,-178,-8],
  [39.115,-165,-5],[37.543,-168,-3],[35.327,-191,-10],[32.583,-191,-7],
  [29.318,-164,-5],[25.743,-175,-7],[23.323,-169,-4],[20,-168,-4],
  [17.225,-179,-7],[14.094,-176,-8],[12.73,-192,-13],[11.737,-179,-11],
  [11.082,-212,3],[10.694,-205,2],[10.161,-162,-13],[9.698,-99,-23],[9.004,-90,-17],
  // Clear the front wheels and move around the light disc. The screen
  // centre tracks the actual lettering while we pass from left to right.
  [8.573,-84,-5],[8.097,-86,2],[7.493,-84,4],[6.862,-83,4],
  [6.196,-79,5.137],[5.543,-78.1,4.776],[5.274,-77.79,5.263],
  [5.085,-76.83,9.475],[4.839,-76.19,9.132],[4.708,-75.26,4.341],
  [4.255,-74,4.7],[1.53,-246,-1]
]
function glance(remaining,input,position){
  let i=1
  while(i<sightlines.length-1&&sightlines[i][0]>remaining)i++
  const [a,y,p]=sightlines[i-1],[b,z,q]=sightlines[i]
  // At the last corner the walker cuts diagonally past the bike racks.
  // The route distance drops by half a metre on changing waypoints. Use
  // a continuous projection across the porch for both the pan and zoom.
  // Weight the slower approach so both legs cross it at a similar speed.
  let turn=0
  if(i===sightlines.length-1){
    const [u,v]=porch.local(...position)
    turn=(1.6*u+v-13.933)/1.473
  }
  const t=smooth(i===sightlines.length-1?turn:(a-remaining)/(a-b))
  input.gaze=DEG*lerp(y,z,t)
  input.tiltTo=DEG*lerp(p,q,t)
  // A gentle version of the two phone zooms and the brief pause to
  // look into Mei. Navigation supplies this only while following the
  // walking guide, never while using Alt or steering the view by hand.
  const inset=(start,hold,release,end)=>smooth((start-remaining)/(start-hold))*smooth((remaining-end)/(release-end))
  // Centre the second canteen before narrowing the field of view.
  input.closeUp=49*inset(330.911,329.99,329.305,328.125)+
    8*inset(256.221,252.03,229.371,225.62)+11*inset(145.022,143.318,140.928,139.173)+
    10*inset(11.593,10.989,10.637,10.034)+35*inset(5.39,4.995,4.274,4.113)+
    14*inset(5.24,5.018,4.862,4.716)+18*smooth((turn-.448)/.544)
}
export function marketTrip(site,canteen){
  const route=marketWalk(site)
  const first=sightlines[0],last=sightlines.at(-1)
  return {...canteen,pace,glance,initialYaw:first[1]*DEG,initialPitch:first[2]*DEG,endLook:[last[1]*DEG,last[2]*DEG],label:'南一食堂 · 梅兰夜行',target:route.at(-1),route,yaw:diningOne.a,pitch:.081}
}
// Rejoin either recorded trip close to the route. A distant detour
// returns to ordinary routing.
export function resumeTrip(site,goal,p,visible,prior=-1){
  if(!goal.route)return null
  let distance=4,index=-1
  const r=goal.route
  for(let j=1;j<r.length;j++){
    const a=r[j-1],d=r[j],x=d[0]-a[0],z=d[1]-a[1]
    const t=clamp(((p[0]-a[0])*x+(p[1]-a[1])*z)/(x*x+z*z))
    const gap=dist([a[0]+x*t,a[1]+z*t],p)
    const score=gap+(prior>0&&Math.abs(prior-j)>7?.83:0)
    if(score>distance||!visible(site,p,d,.337,!!goal.cycling))continue
    distance=score
    index=j
  }
  if(index<0)return null
  while(index<r.length-1&&dist(r[index],p)<.23)index++
  return [p,...r.slice(index)]
}
