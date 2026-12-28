import {paintDome} from './ball-art.js'
import {stairReserve,stairTerrace} from './hill-steps.js'
import {dx} from './dingxin.js'
import {frame,rng,TAU,lerp,segmentDistance} from './math.js'
import {M} from './mesh.js'
import {sweep} from './spline.js'
import {place} from './details.js'
import {litterBin,bench} from './street-models.js'
import {timeWalk} from './wisteria.js'

// Trim each planting run back at the zebra crossings, doors and hill paths.
// These are stations in the game model, not a survey of individual trees.
const east=[[80],[93,166,9],[179],[194],[205.8,275.622,10],[299.461],
  [311.5,365.7,7],[378,387,2],[399,433,5],[445,453,2],[464,481,3],[492,501,2]]
const west=[[80],[96],[107,122,2],[142,180,5],[196,205,2],[233,276,6],
  [290,309,3],[329,365,5],[381,451,8],[465],[477,501,3]]
const bright=0xc7ccc9,steel=0x435254,blue=0x497486,amber=0xffdea0

// Tubular stays, hinged shoes and a rubber-lined tension collar. Anchors
// and stems share the same origin even where the pavement slopes.
function support(b){
  for(const [height,rad,tint] of [[0,.21,0x304c48],[.025,.217,0x277260],[.111,.215,0x244c45]]){
    b.post(0,0,2.441+height,2.441+height+(height===.025?.087:.026),rad,tint,20,rad,M.metal)
  }
  for(let j=0;j<3;j++){
    const a=TAU*j/3,f=frame(0,0,a)
    const p=(t,u=0)=>{
      const [x,z]=f(u,lerp(1.26,.214,t))
      return [x,.015+t*2.497,z]
    }
    b.cub(f,0,.017,1.259,.145,.034,.211,steel,M.metal)
    b.rod(p(0),p(1),.025,0x118b6e,9,.023,M.metal)
    b.rod(p(.009),p(.065),.033,0x375a50,9,.032,M.metal)
    b.rod(p(.956),p(1.025),.031,0x256859,9,.034,M.metal)
    b.rod(p(1,-.066),p(1,.066),.024,bright,7,.024,M.metal)
    for(const s of [-1,1]){
      b.cub(f,s*.046,2.514,.244,.019,.105,.112,0x186855,M.metal)
      b.post(...f(s*.045,1.305),.031,.055,.016,0x978a6f,6)
    }
  }
}

// A peacock-blue perforated column, two upswept luminous lobes and a
// separate cantilever with a flat underside. Local +X points over the path.
function wing(b){
  b.post(0,0,-.09,.118,.231,0x848581,14,.218,M.rock)
  b.post(0,0,.1,.219,.178,steel,16,.154,M.metal)
  b.post(0,0,.21,3.39,.137,blue,20,.112,M.lantern)
  for(const y of [.235,.398,2.995,3.285,3.405])b.post(0,0,y,y+.038,y<.7?.144:.124,bright,20,y<.7?.144:.124,M.metal)
  for(let i=0;i<6;i++){
    const a=i*TAU/6
    b.post(.179*Math.sin(a),.179*Math.cos(a),.108,.151,.015,steel,6)
  }
  b.post(0,0,3.39,3.628,.053,bright,12,.047,M.metal)
  const arm=[[0,3.508,0],[.184,3.714,0],[.394,3.891,0],[.643,4.028,0],[.911,4.129,0],[1.211,4.195,0],[1.411,4.213,0]]
  sweep(b,arm,[.059,.054,.051,.05,.049,.051,.041],bright,M.metal,9)
  // Thin opal diffusers, with a rim visible from beneath the light.
  for(const s of [-1,1]){
    const lens=[[0,3.581,0],[s*.059,3.65,0],[s*.163,3.712,0],[s*.246,3.768,0],[s*.296,3.826,0]]
    sweep(b,lens,[.047,.078,.083,.071,.006],amber,M.wing,12)
  }
  b.ball(1.421,4.212,0,.361,.074,.136,bright,14,5,M.metal)
  b.ball(1.437,4.169,0,.298,.045,.115,0xffebc5,12,4,M.wing)
  b.cub(frame(0,0),0,1.621,.128,.063,.134,.018,steel,M.metal)
}
function cameras(b){
  const shell=0xe6e6dc
  b.post(0,0,-.1,.151,.304,0x8a8a83,10,.254,M.rock)
  b.post(0,0,.135,5.096,.107,shell,14,.073,M.metal)
  b.post(0,0,.177,.703,.142,steel,12,.12,M.metal)
  b.rod([-.968,4.612,0],[1.619,4.612,0],.053,shell)
  b.rod([0,4.097,0],[.852,4.607,0],.026,shell)
  b.post(0,0,4.437,4.772,.129,steel,14,.129,M.metal)
  for(let s of [-1,1]){
    const x=s<0?-.8:1.371,f=frame(x,0,.244*s)
    b.post(x,0,4.599,4.81,.037,steel,8)
    b.cub(f,0,4.824,0,.194,.159,.384,shell,M.metal)
    b.cub(f,0,4.91,.023*s,.22,.033,.443,shell,M.metal)
    b.cub(f,0,4.813,.195*s,.159,.127,.026,0x293436)
    b.ball(x+.05,4.805,.209*s,.051,.048,.039,0x18394d,8,4,M.glass)
  }
  b.box(.133,1.57,0,.186,.571,.423,0xb7babb,0,M.metal)
}

// Short backed seat on the boulevard, and individual timber perches under
// the vines. Board spacing and supports are modelled on both sides.
export function slatted(b,f,back){
  const iron=0x31383c
  for(let s of [-1,1]){
    const x=s*(back?.772:.684)
    if(back){
      b.cub(f,x,.224,0,.126,.456,.554,iron,M.metal)
      b.cub(f,x,.022,0,.148,.044,.56,0x262d31,M.metal)
      b.cub(f,x,.451,0,.128,.019,.557,steel,M.metal)
      b.cub(f,x,.595,-.215,.056,.319,.054,steel,M.metal)
    }else{
      b.cub(f,x,.029,-.04,.134,.058,.399,iron,M.metal)
      const leg=[[x,.049,-.154],[x,.127,-.081],[x,.239,-.045],[x,.292,-.064],[x,.383,-.147]]
      sweep(b,leg,[.059,.051,.05,.052,.047],iron,M.metal,8)
      b.cub(f,x,.383,0,.105,.065,.489,iron,M.metal)
      b.rod([x,.151,-.071],[x,.379,.147],.028,iron,7,.031,M.metal)
      for(let k of [-1,1])b.post(x,-.033+k*.141,.052,.078,.016,bright,6)
    }
  }
  for(let i=0;i<5;i++){
    const z=(i-2)*.102
    b.cub(f,0,.436,z,back?1.473:1.895,.052,.085,[0x986540,0xbe8b4b,0xb07236,0xcb9859,0xa97648][i],M.wood)
    for(let s of [-1,1])b.post((back?.66:.68)*s,z,.461,.465,.009,0x99805b,7)
  }
  if(back){
    b.cub(f,0,.674,-.22,1.721,.213,.044,0x77797a,M.metal)
    b.cub(f,0,.785,-.22,1.732,.022,.055,0xaaa9a4,M.metal)
    for(let j=-10;j<=10;j++)b.cub(f,j*.071,.666,-.195,.026,.113,.004,steel,M.metal)
  }
}
function seat(ctx,x,z,y,back){
  const f=frame(x,z,(back?1:-1)*Math.PI/2)
  place(ctx,back?'dingxin-seat':'raceme-seat',f,y,(b,g)=>slatted(b,g,back),137)
  ctx.site.block(x,z,back?1.727:1.927,.562,f.a,'prop',y+(back?.801:.467))
  ctx.seats.push({x,z,y:y-.01,a:f.a,promenade:true})
}

function treeBeds(ctx){
  const {site,b}=ctx,r=rng(1746),rows=[],planes=[]
  for(const side of [1,-1]){
    const right=side>0,x=right?14.52:-14.43
    for(const [first,last=first,n=1] of right?east:west){
      // The south end of the lakeside row abuts the compact scooter bay.
      const cut=right&&first===93?.876:0
      const center=-(last+first+cut)*.5
      const d=last-first+4.452-cut,w=right?3.513:2.95
      const u=right?14.63:-14.49,h=.151
      const row={x:u,z:center,w,d,y:h,gaps:[]}
      rows.push(row)
      b.box(u,.071,center,w,.14,d,0x938e80,0,M.rock)
      b.floor(u,h,center,w-.163,d-.163,0x719239,0,M.grass)
      site.platform(u,center,w,d,0,h)
      for(let s of [-1,1]){
        b.box(u+s*(w-.102)*.5,.123,center,.102,.084,d,0xd9d0ba,0,M.curb)
        b.box(u,.123,center+s*(d-.108)*.5,w-.21,.084,.108,0xccc4b2,0,M.curb)
      }
      for(let i=0;i<n;i++){
        const z=-lerp(first,last,i/Math.max(1,n-1))
        planes.push({x,z,side})
        const f=frame(x,z,right?.0:Math.PI)
        place(ctx,'plane-support',f,h,support,114)
        for(let j=0;j<3;j++){
          const foot=f.sub(0,0,j*TAU/3)
          site.pole(...foot(0,1.216),.067,'prop',.422)
          site.pole(...foot(0,.932),.069,'prop',1.191)
        }
        ctx.trees.push([x,z,r(.948,1.065),'platanus'])
        if(!right||i===0)continue
        const m=z+(last-first)/(2*(n-1))
        const col=15.98,wood=!(m< -307&&m> -375)&&i%2===1
        const fit=(dz,length)=>{
          const centre=m+dz
          b.box(col,h+.017,centre,.772,.054,length,0xbab3a1,0,M.rock)
          row.gaps.push([centre,length*.5])
          return frame(col,centre)
        }
        if(wood){
          fit(1.27,1.989)
          seat(ctx,col,m+1.27,h+.044,true)
        }
        const l=fit(wood?-1.13:0,.79)
        place(ctx,'wing-lamp',l,h+.044,wing,183,.794,1,.794)
        site.pole(l.x,l.z,.158,'light',4.5)
        site.lights.push({x:l.x,z:l.z,y:h+.044+3.72,r:9.4,
          wing:{x:l.x+1.437*.794,y:h+.044+4.124}})
      }
    }
  }
  const mast=frame(13.371,-237.76)
  place(ctx,'dingxin-cameras',mast,.15,cameras,96)
  site.pole(...mast(),.191,'light',5.25)
  ctx.avenue={planes,rows,rim:[],shrubs:[]}
}

const terraceZ=-307.193
function hillside(ctx){
  const {b,site}=ctx,r=rng(35901)
  const north=dx.trellis+dx.pitch*dx.bays
  const shade=z=>-z>dx.trellis-1.5&&-z<north+1.5
  const crossing=(x,z,pad)=>site.roads.at(x,z).some(s=>!s.road.promenade&&segmentDistance(x,z,s)<s.radius+pad)
  // Stop the stone edging at real trail mouths, including the skewed paths.
  for(const road of site.promenade){
    const {right,level,edge}=road.promenade
    const x=z=>(edge?edge(z):right)+.073
    for(let z=road.path[0][1]-.5;z>road.path[1][1]+.49;z-=.983){
      if(stairReserve(x(z)+.114,z)||crossing(x(z),z,.742)||Math.abs(z-terraceZ)<1.321||shade(z)||z< -dx.flare&&edge)continue
      if(!site.blocked(x(z)+.218,z,.589))ctx.avenue.rim.push([x(z)+.103,z])
      b.beam([x(z+.49),z+.49],[x(z-.49),z-.49],level-.055,.147,.175,0xcac8b9,M.curb)
    }
  }
  for(let i=0;i<dx.bays;i++){
    const z=-dx.trellis-dx.pitch*(i+.5)
    seat(ctx,dx.right+.417,z,.012,false)
  }
  for(const z of [-189,-269,-312.4,-407.6,-477.1]){
    const x=dx.right+.658
    if(crossing(x,z,1.15))continue
    b.box(x,-.052,z,1.32,.13,1.777,0xb6aea1,0,M.rock)
    site.platform(x,z,1.32,1.777,0,.013)
    litterBin(ctx,frame(x,z,-Math.PI/2))
  }
  for(const [x0,station,n,s] of [[28.36,162.5,45,7.64],[34.15,166.6,44,7.76]]){
    for(let i=0;i<n;i++){
      const z=-station-i*s+r(-.37,.37),x=x0+r(-.22,.21)
      if(stairReserve(x,z)||shade(z)&&x<30||crossing(x,z,1.29)||site.blocked(x,z,1.08)||site.covered(x,z,1.88))continue
      ctx.trees.push([x,z,r(.874,1.084),'poplar'])
    }
  }
  // Break the regularity at the side paths with loose groups of shrubs.
  for(let i=0;i<176;i++){
    const z=-r(159,506),x=r(27.08,36.95)
    if(!shade(z)&&Math.min(...[172,202,304,395,437,472,511].map(t=>Math.abs(z+t)))>11&&r()>.14)continue
    if(stairReserve(x,z)||crossing(x,z,1.24)||site.covered(x,z,1.1)||site.blocked(x,z,.94))continue
    ctx.avenue.shrubs.push([x,site.elevation(x,z)-.11,z,r(.58,1.42)])
  }
}

// A little stone seat terrace under the poplars. The south return is
// stepped into the bank and the north end stops before the uphill trail.
function hillsideSeat(ctx){
  const {b,site}=ctx,r=rng(59816)
  const z=terraceZ,entry=25.792,run=.359,rise=.178,n=6,width=1.734,cap=n*rise
  const front=entry+n*run,back=29.81,lo=z-width*.5-.178,hi=-303.778
  const middle=(lo+hi)*.5,length=hi-lo
  b.box((dx.right+entry)*.5,-.061,z,entry-dx.right,.128,width,0xcfc3ac,0,M.rock)
  site.platform((dx.right+entry)*.5,z,entry-dx.right,width,0,.003)
  site.platform((entry+front)*.5,z,width,n*run,-Math.PI*.5,cap,0,n)
  site.platform((front+back)*.5,middle,back-front,length,0,cap)
  const wall=[0x757469,0x64655b,0x646563,0x766e5e,0x8b8672,0x858581]
  const stone=()=>wall[Math.floor(r(0,wall.length))]
  // Staggered masonry, projecting coping and narrow exposed mortar joints.
  const w=(back-front),u=(front+back)*.5
  b.box(u,.552,middle,w-.038,.866,length-.049,0x464b47,0,M.rock)
  for(let j=-2;j<4;j++){
    const y=.441+.15*j
    for(let a=lo;a<hi-.003;){
      const end=hi-a<.81?hi:a+r(.361,.619)
      b.box(front+.121,y,(a+end)*.5,.239+r(-.016,.021),.141,end-a-.011,stone(),0,M.rock)
      a=end
    }
    for(let s of [-1,1])for(let i=0;i<3;i++)
      b.box(front+(i+.5)*w/3,y,middle+s*(length-.28)*.5,w/3-.009,.141,.281,stone(),0,M.rock)
  }
  b.box(u,cap-.074,middle,w,.071,length,0x73766e,0,M.rock)
  for(let i=0;i<7;i++){
    b.box(u-.009,cap-.051,middle+length*(i-3)/7,w+.068,.102,length/7-.005,i%3===1?0xbebcaf:0xb5b09f,0,M.granite)
  }
  for(let i=0;i<n;i++){
    const x=entry+i*run,y=(i+1)*rise
    b.box(x+run*.5,y-.192,z,run,.308,width+.032,0x848075,0,M.rock)
    b.box(x+run*.5-.009,y-.039,z,run+.018,.078,width,i%3===1?0xcdc7b5:0xbcb7a9,0,M.granite)
    for(let k of [.037,.062,.087])
      b.box(x+k,y+.001,z,.008,.003,width-.048,0x757469,0,M.rock)
    for(let s of [-1,1]){
      const side=z+s*(width+.176)*.5
      b.box(x+run*.5,y-.118,side,run-.008,.419,.174,stone(),0,M.rock)
      b.box(x+run*.5,y+.098,side,run-.005,.062,.184,0xaaa791,0,M.granite)
    }
  }
  bench(ctx,frame(29.443,-305.032,-Math.PI/2),cap)
  ctx.avenue.lookout=ctx.seats.at(-1)
}

function markers(ctx){
  // Keep the central gap aligned with the cyclists on the avenue.
  const {b,site}=ctx
  const colours=[0xf1a414,0xe9e5dc,0xe1b421,0xca4b37,0x6f57a9,0x337eb7,0x71c3cd,0xc8322e,0x378562,0x2e7660]
  site.axisStops=[]
  for(let end of [0,1]){
    const z=end?-510.032:-15.542
    const south=[0xa02529,0x7dc09e,0xaea6d4,0x27303b,0x659cd9,0x61c2be,0xdbdad6,0xf9eedc,
      0xa3cfdd,0x52aada,0xbdd0d5,0xeed857,0xecdf64,0xdedcc5,0x81cfc2,0xa53030]
    for(let j=end?0:-3;j<(end?10:13);j++){
      // Smaller stones on the south row leave a continuous ride-through
      // slot at both portals and at least 1.45 m between every other pair.
      const scale=end?1:.855
      const u=j-4.5
      const x=end?u*2.04:Math.abs(u)<5?u*1.948:Math.sign(u)*[10.721,13.219,15.262][Math.abs(u)-5.5]
      const c=end?colours[j]:south[j+3]
      const stop=site.pole(x,z,.276*scale,'bollard',.321+.275*scale)
      site.axisStops.push(stop)
      b.post(x,z,-.017,.029,.225*scale,0x666760,18,.223*scale,M.slate)
      b.post(x,z,.029,.089,.211*scale,0xada798,18,.176*scale,M.granite)
      b.ball(x,.321,z,.28*scale,.278*scale,.28*scale,c,24,14,M.paint)
      paintDome(b,frame(x,z,(end?Math.PI:.074)-j*.191),.321,(j+4)%4,.978*scale)
      b.near(39,()=>{
        const turn=(j*.697+end)*1.637
        for(let k of [-1,1]){
          const u=x+.253*scale*k*Math.sin(turn),v=z+.253*scale*k*Math.cos(turn)
          b.rod([u,.379,v],[u+.015*k*Math.sin(turn),.381,v+.015*k*Math.cos(turn)],.047,0x686963,12,.037,M.metal)
        }
        // Worn feet, chipped paint close to the ground.
        const r=rng(j*25+end+14)
        for(let i=0;i<24;i++){
          const a=r(0,TAU),t=r(-.893,-.149)
          const p=(u,y)=>[x+Math.sin(u)*.281*scale*Math.cos(y),.321+.279*scale*Math.sin(y),z+Math.cos(u)*.281*scale*Math.cos(y)]
          b.tri(p(a,t),p(a+r(.037,.156),t+.009),p(a+.05,t+r(.024,.089)),i%3?0x928880:0xb9b8a9,M.rock)
        }
      })
    }
  }
}
export function avenue(ctx){
  markers(ctx)
  treeBeds(ctx)
  timeWalk(ctx)
  stairTerrace(ctx)
  hillside(ctx)
  hillsideSeat(ctx)
}

// Mondo grass forms low mats, with arching individual blades at eye-level
// viewing distance. Clipped hedges mark the section opposite the pergola.
function shrubTwigs(b){
  const r=rng(30513)
  for(let i=0;i<21;i++){
    const a=i*2.399,dx=Math.cos(a),dz=Math.sin(a)
    const w=r(.23,.679),height=.955-.974*w*w+r(-.146,.173)
    const point=(t,k=0,l=0,j=0)=>[dx*(w*t+j)-dz*k,height*t*(1.18-.18*t)+l,dz*(w*t+j)+dx*k]
    const path=[point(.08),point(.47),point(.85),point(1.035)]
    sweep(b,path,[.009,.008,.004,.0019],0x564929,M.shoot,3)
    for(let k=0;k<6;k++){
      const t=.43+k*.104
      for(let side of [-1,1]){
        const s=side*r(.059,.109),p=point(t)
        const c=(k<2?0x4e752b:k<4?0x789634:0x8baa38)
        const m=point(t,.49*s,.031,.026),tip=point(t,s,r(.016,.066),.061)
        for(let q of [-1,1]){
          const u=point(t,.49*s-.014*q*side,.028,.027+.024*q)
          b.tri(p,m,u,c,M.leaflet,.79+q*.127)
          b.tri(u,m,tip,c,M.leaflet,1+q*.118)
        }
      }
    }
  }
}
export function avenueGarden(ctx,mesh,use,finish,card){
  const r=rng(81326)
  const leaf=[0x678524,0x659331,0x829e21,0x6a8f33,0x9aa635,0x508031]
  const brush=mesh(),blades=mesh(),tuft=mesh()
  for(let j=0;j<9;j++){
    const a=2.399*j
    card(brush,4,Math.sin(a)*.278,.411+r(-.156,.112),Math.cos(a)*.282,1.16,1.074,a,r(-1.1,1.54),
      leaf[j%6],[0,.07,0],r(-1,1),.131)
    if(j<4)card(tuft,5,Math.sin(a)*.081,.094,Math.cos(a)*.093,.478,.284,a,.12*(j-1),leaf[j%6])
  }
  for(let j=0;j<56;j++){
    const a=j*2.399,u=r(.073,.18),h=r(.118,.302),g=j%6
    const c=Math.cos(a),s=Math.sin(a)
    const p=(u,v,h)=>[s*u+c*v,h,c*u-s*v]
    const root=p(u*.12,0,-.064),tip=p(u,0,h*.536)
    const q=p(u*.546,-.006,h*.816),w=p(u*.541,.007,h*.827)
    blades.tri(root,q,w,leaf[g],M.blade,.817)
    blades.tri(q,tip,w,leaf[g],M.blade,1.126)
  }
  const twigs=mesh(),mix=rng(9997)
  shrubTwigs(twigs)
  // Small sprays break up the silhouettes, especially above the old wood.
  for(let i=0;i<20;i++){
    const a=i*2.399,v=mix(.139,.554),s=mix(.431,.639)
    card(brush,4,Math.sin(a)*v,.692-v*.33+mix(-.167,.186),Math.cos(a)*v,s,s*1.21,a,
      mix(-1.13,1.117),leaf[i%6],[0,.011,0],mix(-.7,.65),.112)
  }
  const outer=use(brush,109,46,true),inner=use(twigs,15,13)
  const addShrub=(...params)=>{outer.add(...params);inner.add(...params)}
  const green=use(tuft,57,26),close=use(blades,10,7)
  for(const {x,z,w,d,y,gaps} of ctx.avenue.rows){
    const rows=7,cols=Math.ceil((d-.28)/.398)
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
      const u=x+(j+.5-rows*.5)*(w-.244)/rows+r(-.08,.08)
      const v=z+(i+.5-cols*.5)*(d-.23)/cols+r(-.054,.054)
      if(u>15.273&&gaps.some(([m,d])=>Math.abs(m-v)<d+.175))continue
      const a=r(0,TAU),h=r(.621,1.13)
      green.add(u,y,v,a,r(.88,1.32),h,r(.815,1.248))
      if(j===0||j===6||(j+i)%2)close.add(u,y,v,a,r(.98,1.62),h,r(.925,1.42))
    }
    if(x<0||z> -302||z< -407)continue
    for(let j=0;j<d-.42;j+=.711){
      const v=z+d*.5-.39-j
      if(!gaps.some(([m,d])=>Math.abs(m-v)<d+.327))addShrub(15.736,y,v,r(0,TAU),.721,r(.56,.679),.667)
    }
  }
  for(const [x,y,z,s] of ctx.avenue.shrubs)addShrub(x,y,z,r(0,TAU),s,r(.761,1.46)*s,s)
  // Irregular tufts along the stop-start grass kerb. These have no
  // collision and are omitted at sloping trail mouths and bin pads.
  for(const [x,z] of ctx.avenue.rim){
    const h=.73+.18*Math.cos(z*1.47)
    for(let i=0;i<3;i++){
      if(r()<.174)continue
      const u=x+r(.014,.227),v=z+r(-.465,.465)
      const y=ctx.site.elevation(u,v)-.119,a=r(0,TAU)
      green.add(u,y,v,a,.892,h*r(.84,1.224),.741)
      if(i!==2)close.add(u,y,v,a,.897,h*r(1.01,1.436),.897)
    }
  }
  finish(outer);finish(inner);finish(green);finish(close)
}
