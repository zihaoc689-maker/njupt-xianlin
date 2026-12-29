import {M} from './mesh.js'
import {middle,dist,along,rng} from './math.js'
import {place} from './details.js'
import {southCourts as sf,courtPlan as plan,courtBlock,athletics} from './blocks.js'
import {track as field,east,terrace,gate1,gate2,pathY,northWall} from './track-plan.js'
import {volleyball,chainLink,courtDoor,singleCourtLamp} from './track-courts.js'
import {bench,bollard} from './street-models.js'

const dark=0x1f6455,teal=0x387a69,steel=0x97a9a8,bolt=0xd3d3c4
const {left,first,pitch,bay,rows,tennisStart,tennisBay,tennisPitch}=plan
const right=left+tennisBay*5,gap=tennisStart+2*tennisPitch

function joint(b){
  b.post(0,0,-.125,.146,.124,0x68706e,8,.114,M.granite)
  b.post(0,0,.14,3.913,.068,dark,10,.068,M.metal)
  b.post(0,0,3.896,3.951,.088,teal,10,.055,M.metal)
  for(const y of [.229,1.731,3.174,3.844]){
    b.post(0,0,y-.053,y+.054,.076,teal,9,.076,M.metal)
    b.box(0,y,.071,.203,.083,.044,dark,0,M.metal)
    for(const s of [-1,1])b.rod([s*.072,y,.081],[s*.072,y,.106],.014,bolt,6,.014,M.metal)
  }
}

// The perimeter follows the bays, including the set-backs on the east. The
// same openings split the physical rail and the netting. Only the casting
// of broad rails and posts is needed, so leave the fine mesh in a flat face.
function panel(ctx,a,z,y=0,wall=false,lit=false){
  const {site,b}=ctx,len=dist(a,z)
  if(len<.04)return
  const t=middle(a,z),n=Math.ceil(len/3.68),w=len/n
  for(let i=0;i<=n;i++){
    const x=i*w-len*.5,g=t.sub(x,0)
    place(ctx,'court-clamp',g,y,joint,186)
    if(lit&&i%2===1)singleCourtLamp(ctx,g.sub(0,0,Math.PI),y)
    if(i===n)continue
    const mid=x+w*.5
    b.cub(t,mid,y+.064,0,w,.167,.105,dark,M.panel)
    if(y>0)b.cub(t,mid,(y-.11)/2,0,w,y+.298,.202,0xa2998a,M.concrete)
    if(wall){
      b.cub(t,mid,y+1.284,0,w-.024,2.648,.262,0xc3beb2,M.concrete)
      b.cub(t,mid,y+2.612,0,w,.115,.317,0xafa99c,M.slate)
      b.cub(t,mid,y+.176,0,w,.403,.303,0x958f83,M.granite)
      b.cub(t,x,y+1.314,0,.208,2.67,.362,0xb8b6ac,M.concrete)
      chainLink(b,t,mid,y+3.26,0,w,1.235)
    }else{
      chainLink(b,t,mid,y+1.984,0,w-.043,3.762)
      b.cub(t,mid,y+2.269,0,w,.051,.055,teal,M.metal)
    }
    b.cub(t,mid,y+3.857,0,w,.071,.067,dark,M.metal)
    if(i%5===1&&!wall){
      const p=t(x,.018),q=t(x+w,.018)
      b.rod([p[0],y+.138,p[1]],[q[0],y+2.261,q[1]],.017,teal,6,.017,M.metal,false)
    }
  }
  site.block(t.x,t.z,len+.115,wall?.361:.158,t.a,'rail',y+3.94)
}

function enclosure(ctx,start,stop,z,y){
  const [,v]=sf.local(...field(east,z))
  panel(ctx,sf(left,start),sf(left,v-1.821),y,false,true)
  panel(ctx,sf(left,v+1.821),sf(left,stop),y,false,true)
  panel(ctx,sf(right,start),sf(right,stop),y)
  courtDoor(ctx,sf.sub(left,v,-Math.PI/2),y,!y)
}

function apron(ctx,l,r,t,b,tint,y=0,m=M.track){
  const p=sf.sub((l+r)/2,(t+b)/2),w=r-l,d=b-t
  ctx.site.reserve(...p(),w,d,p.a)
  ctx.site.platform(...p(),w,d,p.a,y+.004)
  ctx.b.floor(p.x,y+.004,p.z,w,d,tint,p.a,m)
}

export function southBallGames(ctx,court){
  const {site,b}=ctx
  site.ballGates=[]
  const mid=tennisStart+tennisPitch
  apron(ctx,left,right,tennisStart,mid,0x698687,terrace)
  apron(ctx,left,right,mid,gap,0x708f83)
  for(let j=0;j<5;j++){
    const x=left+(j+.5)*tennisBay
    court(ctx,sf.sub(x,tennisStart+.5*tennisPitch),'tennis',30,terrace,true)
    volleyball(ctx,sf.sub(x,mid+.5*tennisPitch+.923))
  }
  panel(ctx,sf(left,tennisStart),sf(right,tennisStart),terrace,true)
  panel(ctx,sf(right,mid),sf(left,mid),terrace)
  panel(ctx,sf(right,gap),sf(left,gap))
  enclosure(ctx,tennisStart,mid,gate1,terrace)
  enclosure(ctx,mid,gap,gate2,0)
  // Low return beside the sloping walk, masked by the bottom green rail.
  const seam=northWall+tennisPitch
  for(let i=0;i<10;i++){
    const z=seam+i,h=pathY(z)-.015
    if(h>0)b.cub(field,east+.016,h*.5,z+.5,.152,h,1.001,0x9a9282,M.concrete)
  }
  site.plaza(...sf((left+right)*.5,(gap+first)*.5),right-left,first-gap-.004,0,'stone')
  // The basketball apron meets the brick walk without a perimeter mesh.
  // Only the far boundary and its staggered returns are enclosed.
  panel(ctx,sf(left,first),sf(left+rows[0]*bay,first))
  for(const [j,count] of rows.entries()){
    const z=first+j*pitch,x=left+count*bay
    apron(ctx,left,x,z,z+pitch,0x315599,0,M.sportTile)
    for(let i=0;i<count;i++)court(ctx,sf.sub(left+bay*(i+.5),z+pitch/2),'basketball',pitch-.022,0,true)
    panel(ctx,sf(x,z),sf(x,z+pitch))
    // The last hoop faces an open apron and the Ju 21 steps. The green
    // return ends one bay short, leaving the car and slope in view.
    const next=left+(rows[j+1]||1)*bay
    if(x>next)panel(ctx,sf(x,z+pitch),sf(next,z+pitch))
  }
}

// Two independently tilted box heads on a narrow green mast, set in the
// strip between courts. Their lenses point across the net, not at the sky.
function courtLamp(b){
  const c=0x236755,back=0x52646c
  b.post(0,0,-.1,.211,.157,back,10,.13,M.granite)
  b.post(0,0,.19,7.811,.107,c,12,.064,M.metal)
  b.post(0,0,7.742,7.981,.091,dark,10,.085,M.metal)
  b.box(0,7.922,0,1.441,.081,.076,c,0,M.metal)
  for(const s of [-1,1]){
    const x=.547*s
    b.rod([0,7.246,0],[x,7.916,0],.038,c,6,.038,M.metal)
    const pos=(u,v,t)=>[x+u,7.681+v*.79-t*.613,v*.613+t*.79]
    for(const i of [-1,1]){
      b.rod(pos(i*.239,0,0),[x+i*.208,7.937,0],.022,steel,5)
      b.rod(pos(i*.217,0,0),pos(i*.266,0,0),.042,bolt,7)
    }
    const plane=(w,h,t)=>[pos(-w,-h,t),pos(w,-h,t),pos(w,h,t),pos(-w,h,t)]
    const hi=plane(.231,.267,.117),lo=plane(.184,.217,-.192)
    for(let k=0;k<4;k++){
      const n=(k+1)%4
      b.quad(lo[k],lo[n],hi[n],hi[k],0xc3c4b7,M.metal)
      b.rod(hi[k],hi[n],.026,back,6,.026,M.metal)
    }
    b.quad(...lo,back,M.panel)
    b.quad(...hi,0xc77538,M.metal)
    b.quad(...plane(.184,.217,.127),0xffdeae,M.light)
    for(let k=-2;k<=2;k++)b.rod(pos(-.177,k*.069,-.205),pos(.177,k*.069,-.205),.017,back,5)
  }
}
function light(ctx,f,y=0){
  const {site}=ctx
  place(ctx,'court-twin',f,y,courtLamp,195)
  site.pole(f.x,f.z,.187,'light',y+8.041)
  const [x,z]=f(0,4.43)
  const lenses=[-1,1].map(s=>{const p=f(.547*s,.183);return [p[0],y+7.557,p[1]]})
  site.lights.push({x,z,r:14.7,lenses})
}
export function matchLights(ctx){
  for(let j=1;j<=5;j++)for(let k=0;k<2;k++)for(const side of [-1,1]){
    const x=left+tennisBay*j+ (j===5?-.556:0)
    const z=tennisStart+tennisPitch*(k+.5)+9.789*side
    light(ctx,sf.sub(x,z,side<0?0:Math.PI),k?0:terrace)
  }
  for(let j=-3.5;j<=3.5;j++)for(let s of [-1,1]){
    light(ctx,courtBlock.sub(j*16.1,-34.54+s*9.781,s<0?0:Math.PI))
  }
}

function hedge(ctx,g,w,d,flower,rise){
  const {site,b}=ctx
  for(let u=-w*.5;u<=w*.5+.01;u+=.5){
    if(!site.clear(...g(u,0),d*.5+.39))return
  }
  const h=site.elevation(...g())
  b.cub(g,0,h-.061,0,w+.119,.199,d,0x696349,M.gravel)
  for(let s of [-1,1])b.cub(g,0,h+.016,d*s*.5,w+.128,.128,.061,0xaaa693,M.rock)
  ctx.beds.push({f:g,w,d,h:h+.036,rise,flower})
  site.block(g.x,g.z,w,d+.067,g.a,'hedge',h+rise)
}

export function courtPark(ctx,tree){
  const {site}=ctx,r=rng(60384),f=athletics
  // Trees above the practice wall and a second layer behind the coloured
  // acrylic courts. Preserve access along the eastern campus boundary.
  for(let j=0;j<11;j++){
    const x=-30.91+6.589*j
    tree(...sf(x,-37.623+r(-.56,.36)),r(1.076,1.365),j%3?'poplar':'camphor')
    if(j>1)tree(...sf(x-3.68,-43.9+r(-1.16,1.69)),r(1.06,1.51),j%3?'plane':'camphor')
  }
  for(let i=0;i<13;i++)tree(...sf(right+3.75,tennisStart+4.89*i),r(.826,.982),'camphor')
  // The main field is flanked by rows of established deciduous trees.
  // Always test the actual curve of the service drive and the walkways.
  for(let s of [-1,1])for(let row=0;row<2;row++){
    const x=(s<0?74.3:70.731)+row*6.74
    for(let j=-9;j<=9;j++){
      const u=s*(x+r(-.72,.532)),v=j*7.738+r(-.48,.386)+3.85*row
      tree(...f(u,v),r(.969,1.38),row===0&&j%4===0?'camphor':row===1?'poplar':'plane')
    }
  }
  for(let j=-5;j<=5;j++)for(let k=0;k<2;k++){
    tree(...f(j*8.014+k*3.69,-98.7-6.47*k+r(-1.36,1.32)),r(1.04,1.542),k?'camphor':'plane')
  }
  // Short lights on alternate verges leave both ends of each crossing
  // open. Shift a light within its own bay when a tree occupies its spot.
  for(const [i,walk] of site.northSportsWalks.entries()){
    along(walk.path,12.831,(x,z,a,j)=>{
      const side=j%2?1:-1,edge=walk.width/2+.654
      for(const step of [0,1.28,-1.28,2.42]){
        const u=x+Math.cos(a)*step+Math.sin(a)*edge*side
        const v=z-Math.sin(a)*step+Math.cos(a)*edge*side
        if(!site.clear(u,v,.533)||site.blocked(u,v,1.544))continue
        bollard(ctx,u,v,site.floor(u,v),6.4)
        break
      }
    },i?5.93:7.889)
    if(i===3)continue
    const [,v]=f.local(...walk.path.at(-1))
    for(const s of [-1,1])for(let j=0;j<7;j++){
      const u=76.27+7.57*j+(s>0?3.769:0)
      tree(...f(u,v+s*(4.987+r(-.679,.682))),r(.784,1.043),i===1?'camphor':j%4?'plane':'ginkgo')
    }
    for(let j=0;j<9;j++){
      const sign=j%2?1:-1
      const g=f.sub(72.2+j*6.341,v+sign*(walk.width*.5+1.155))
      hedge(ctx,g,3.5,.986,j%3===1?'lime':'green',.428)
    }
  }
  for(let j=0;j<9;j++)hedge(ctx,sf.sub(-29+8*j,-34.67),5.5,1.136,j%3?'green':'lime',.591)
}

function bin(b,f){
  const body=0x196fa1,lip=0x3286ba
  b.box(0,.457,0,.548,.831,.48,body,0,M.panel)
  b.box(0,.913,.018,.592,.104,.568,lip,0,M.panel)
  b.box(0,.975,.024,.467,.054,.388,0x286c93,0,M.panel)
  b.box(0,.964,.275,.309,.041,.086,body)
  for(const s of [-1,1]){
    b.rod([s*.232,.118,-.211],[s*.301,.118,-.211],.108,0x353d42,12)
    b.cub(f,.217*s,.471,.244,.022,.69,.025,lip)
    b.rod([s*.211,.828,-.222],[s*.211,.957,-.272],.028,body,7)
  }
  b.rod([-.29,.953,-.271],[.29,.953,-.271],.032,lip,9)
}

export function courtBenches(ctx){
  const {site}=ctx
  site.courtSeats=[]
  for(let i=0;i<5;i++){
    const x=left+(i+.5)*tennisBay
    const g=sf.sub(x,gap+.648)
    bench(ctx,g,site.floor(...g()))
    site.courtSeats.push(ctx.seats.at(-1))
    if(i%2===1)continue
    const p=sf.sub(x+2.649,gap+.578)
    place(ctx,'court-bin',p,site.floor(...p()),bin,98)
    site.block(p.x,p.z,.605,.59,p.a,'prop',1.035)
  }
  for(let x of [2.747,right-.836]){
    const g=sf.sub(x,tennisStart+.781)
    place(ctx,'court-bin',g,terrace+.004,bin,98)
    site.block(g.x,g.z,.605,.59,g.a,'prop',terrace+1.035)
  }
}
