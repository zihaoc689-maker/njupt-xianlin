import {M} from './mesh.js'
import {rng} from './math.js'
import {place} from './details.js'
import {curtain,alloy,whiteTile,point,stoneSteps,pinboard} from './route-facade.js'
import {gateApron,serviceLodge,kStreet} from './k-approach.js'
import {entry} from './architecture.js'
import {rails} from './teaching-wing.js'
import {acUnit} from './facade.js'
import {topiary} from './topiary.js'
import {cycleRow} from './quad-cycles.js'
import {shadeTree} from './route-grove.js'

const mineral=0xcac9c4,oxide=0x974839,silver=0xa9b5ba,cap=0x5d676c,dark=0x343e44

function laundry(b,f,id){
  const r=rng(21351+id*871)
  const palette=[0xe2e2df,0xc6d3d3,0x676579,0x27334d,0x344054,0x313334,0xbcb3a8,0x5e7496]
  const count=Math.floor(r(3,5.996))
  for(let j=0;j<count;j++){
    const x=(j-(count-1)/2)*2.122/count+r(-.064,.064),z=r(-.18,.114),long=r(.692,1.357)
    const c=palette[Math.floor(r(0,palette.length))],turn=r(-1.29,1.24)
    const p=(t,h,side=0)=>{
      const u=t*.494,wrinkle=.038*Math.sin(t*13.71+h*3.541)+.044*h+side
      return [x+u*Math.cos(turn)-wrinkle*Math.sin(turn),-h*long,z+wrinkle*Math.cos(turn)+u*Math.sin(turn)]
    }
    const trousers=r()<.26
    for(const s of [-1,1]){
      b.rod([x,0,z],p(s*.396,.128),.009,0xd3d2c1,4)
      if(!trousers){
        b.quad(p(0,.078),p(.411*s,.115),p(.649*s,.284),p(.231*s,.387),c,M.canvas)
        b.quad(p(.411*s,.115),p(.649*s,.284),p(.61*s,.319,-.098),p(.348*s,.127,-.062),c,M.canvas)
      }
    }
    const cloth=(a,u,y,h)=>b.quad(p(a,y),p(u,y),p(u,h),p(a,h),c,M.canvas)
    for(let n=-3;n<3;n++){
      const a=n*.132,u=a+.132,hem=1.032+.027*Math.sin(13*a)
      cloth(a,u,.111,.343)
      const gap=trousers?.027:0
      cloth(n===0?gap:a,n===-1?-gap:u,.343,.69)
      cloth(n===0?gap:a,n===-1?-gap:u,.69,hem)
      if(n===-3||n===2){
        const t=n===-3?a:u
        b.quad(p(t,.13),p(t,hem),p(t,hem,-.076),p(t,.13,-.064),c,M.canvas)
      }
    }
  }
}

function grille(b,f,red){
  const c=red?oxide:0xb0b3b0
  for(let i=-6;i<=6;i++)b.cub(f,i*.059,.643,0,.029,1.265,.08,c,M.metal)
  for(let s of [-1,1])b.cub(f,0,.665+s*.593,.05,.789,.046,.048,c,M.metal)
}

function balcony(b,f){
  // Recessed doors and a dark reveal behind the white-painted balustrade.
  b.face(f,0,1.532,.088,3.616,3.137,0x38434c,M.panel)
  b.face(f,0,1.415,.093,3.218,2.78,0x2f414e,M.curtain,2)
  b.cub(f,0,3.063,.808,3.64,.245,1.642,0x6d706e,M.soffit)
  b.cub(f,0,2.669,1.604,3.58,.407,.064,0x4d4e4b,M.panel)
  for(const x of [-1.57,-.671,.513,1.57])b.cub(f,x,1.414,.132,.068,2.81,.107,silver,M.metal)
  b.cub(f,0,2.246,.128,3.243,.078,.109,silver,M.metal)
  b.cub(f,0,.113,.803,3.687,.21,1.766,0xcacbc9,M.concrete)
  b.cub(f,0,.011,1.613,3.689,.151,.193,dark,M.metal)
  b.cub(f,0,2.563,1.189,3.465,.035,.034,0x929d9e,M.metal)
  for(let s of [-1,1]){
    b.cub(f,s*1.701,1.538,.813,.197,3.051,1.568,0xc6c7c1,M.clad)
    b.cub(f,s*1.398,2.806,1.182,.026,.572,.032,silver,M.metal)
    b.cub(f,s*1.524,.769,1.607,.037,1.13,.041,silver,M.metal)
  }
  b.cub(f,0,1.221,1.608,3.186,.062,.074,0xe0e3e4,M.metal)
  for(let j=-9;j<=9;j++)b.cub(f,.162*j,.717,1.606,.036,.986,.033,0xe2e2dc,M.metal)
}

export const kLevel=1.171
function terrace(ctx,f,num){
  const {b,site}=ctx,front=f.sub(0,6.87),Y=kLevel
  b.cub(f,0,(Y-.165)/2,0,48.433,Y+.172,13.827,0x948d87,M.granite)
  b.cub(front,0,(Y-.16)/2,1.866,48.261,Y+.152,3.794,0xb8b4ad,M.granite)
  b.floor(...point(front,0,Y,1.869),48.263,3.784,0xc3c0b8,front.a,M.tile)
  site.platform(...front(0,1.856),48.261,3.794,front.a,Y)
  entry(ctx,front.sub(0,1.01),5.45,'',2.796,Y-.137)
  const door=front.sub(0,0)
  b.cub(door,0,Y+2.931,3.792,6.441,.797,.317,oxide,M.panel)
  b.label(door,0,Y+3.004,3.962,2.837,.509,'K'+(num-55)+' 号楼',0xf4eee1,{size:51})
  pinboard(b,front,4.421,Y+1.559,1.372,1.645,.933,4)
  site.block(...front(0,.668),5.883,1.369,f.a,'wall',Y+2.711)
  site.block(...front(0,2.654),6.514,2.784,f.a,'canopy',Y+3.288,Y+2.496)
  site.platform(...front(0,1.742),6.321,1.579,front.a,Y+.104)
  stoneSteps(ctx,front.sub(0,4.901),9.816,2.366,Y+.057,8,-.057,0xbcbdbc)
  for(let s of [-1,1]){
    const u=14.516*s
    site.block(...front(s*2.899,1.738),.531,.758,f.a,'column',Y+2.775)
    b.cub(front,s*2.896,Y+1.294,1.74,.521,2.622,.752,0xc9c5c1,M.clad)
    site.block(...front(13.765*s,.846),20.864,1.714,f.a,'wall',Y+3.16)
    const q=front.sub(u,0)
    rails(b,q.sub(0,3.569),Y,19.177,17)
    site.block(...q(0,3.569),19.18,.083,q.a,'rail',Y+1.073)
    const end=front.sub(24.033*s,2.493,s*Math.PI/2)
    rails(b,end,Y,2.241,2)
    site.block(...end(),2.247,.083,end.a,'rail',Y+1.073)
    // Alternating ash and limestone faces of the three planter tiers.
    for(let l=0;l<3;l++){
      const z=4.101+l*.718,y=Y-l*.408
      b.cub(q,0,(y-.172)*.5,z,19.151,y+.131,.729,0x7e7464,M.gravel)
      for(let n=-11;n<=11;n++)b.cub(q,n*.833,y-.211,z+.322,.834,.403,.129,n%2?0xb5b3a9:0x858687,M.granite)
      b.cub(q,0,y,z+.313,19.219,.036,.176,0xc3c2b9,M.granite)
      for(let s of [-1,1])b.cub(q,9.511*s,y-.211,z,.178,.405,.771,0x928f8c,M.granite)
      if(l===0)topiary(ctx,q.sub(0,z-.065),y-.042,18.962,.523,.271,'dormant')
      if(l===1)for(const j of [-6.35,-1.61,4.269,8.062]){
        topiary(ctx,q.sub(j,z-.043),y-.084,.891,.776,.834,'laurel',true)
      }
      if(l===2)b.near(52,()=>{
        for(let j=-10;j<=10;j+=3){
          b.face(q,j*.833,y-.158,z+.392,.059,.058,0x262727,M.metal)
          b.cub(q,j*.833,y-.197,z+.403,.085,.023,.073,0xaaaaa4,M.metal)
        }
      })
    }
    site.block(...q(0,4.853),19.224,2.227,q.a,'hedge',Y+.25)
  }
}
export function streetResidence(ctx,f,num){
  terrace(ctx,f,num)
  const {b}=ctx,front=f.sub(0,6.87),r=rng(6516+num)
  const dx=3.682,band=num===61?-1:1
  for(let i=-6;i<=6;i++){
    const g=front.sub(i*dx,0)
    for(let l=0;l<5;l++){
      if(l===0&&Math.abs(i)<=1)continue
      const y=kLevel+l*3.34
      const painted=(l===2||l===3)&&i*band<(num===60?-1.53:.45)
      place(ctx,'k:loggia',g,y,balcony,182)
      const div=i%2===0
      b.cub(g,1.689,y+1.58,1.696,.156,3.102,.114,0x5c6060,M.metal)
      if(div){
        place(ctx,painted?'k:grille-r':'k:grille',g.sub(-1.224,1.658),y+.218,(b,h)=>grille(b,h,painted),99)
        place(ctx,'ac',g.sub(-1.21,1.27),y+1.796,acUnit,117)
        b.cub(g,-1.179,y+1.433,1.165,1.029,.075,.881,0x6e797e,M.metal)
        b.cub(g,-.699,y+1.649,1.014,.093,2.903,1.276,whiteTile,M.clad)
      }
      if(r()<.954&&l>0){
        const id=Math.floor(r()*13)
        place(ctx,'k:laundry-'+id,g.sub(div?.426:.012,1.134),y+2.534,(b,h)=>laundry(b,h,id),108,
          div?.928:1.216,r(.94,1.258),1,false)
      }
      if(painted){
        b.cub(g,0,y+.663,1.695,dx,.979,.117,0xd8d9d7,M.panel)
        b.cub(g,0,y+.076,1.756,dx+.017,.308,.369,oxide,M.panel)
        b.cub(g,-band*1.692,y+1.577,1.738,.368,3.169,.334,oxide,M.panel)
        b.cub(g,0,y+3.376,1.748,dx+.024,.308,.394,oxide,M.panel)
      }
    }
    if(i<6)b.cub(g,dx*.5,8.272+kLevel,1.607,.093,16.873,.084,0x898e91,M.metal)
  }
  b.cub(front,0,16.513+kLevel,.911,48.68,.625,2.568,whiteTile,M.clad)
  for(let layer of [0,.24])b.cub(front,0,16.91+kLevel+layer,.421,49.023,.112,3.94,cap,M.metal)
  for(let s of [-1,1]){
    b.cub(front,s*24.053,8.193+kLevel,.744,.313,16.59,1.773,0x9ea3a1,M.slate)
    b.cub(front,s*4.452,1.573+kLevel,.581,2.287,3.229,1.487,mineral,M.clad)
  }
}

export function kCourt(ctx){
  const {b,site}=ctx,{k}=site.westSide
  const passage=k.sub(0,-7.2),Y=kLevel
  // The clear slots between the beams are visible from across the bend.
  // The front and rear fasciae have two separate aluminium cap rails.
  for(let v of [-7.837,7.834]){
    b.cub(passage,0,Y+16.407,v,25.078,.871,.286,mineral,M.clad)
    b.cub(passage,0,Y+16.913,v,25.81,.129,.421,cap,M.metal)
    b.cub(passage,0,Y+17.183,v,25.81,.094,.492,dark,M.metal)
  }
  for(let j=-13;j<=13;j++){
    const x=.868*j
    b.cub(passage,x,Y+16.198,0,.32,.314,15.419,mineral,M.metal)
    b.cub(passage,x,Y+16.024,0,.347,.05,15.489,0x6b7787,M.metal)
  }
  b.cub(passage,0,Y+16.324,-2.723,24.216,.711,.435,0x414c59,M.metal)
  for(let u of [-11.375,11.375])b.cub(passage,u,Y+16.167,-2.723,.536,.941,.712,oxide,M.panel)
  site.block(...passage(),24.541,15.729,k.a,'ceiling',Y+17.27,Y+15.927)
  for(let s of [-1,1]){
    const q=k.sub(s*11.832,-6.768)
    b.cub(q,0,8.236+Y*.5,-.338,.663,16.631+Y,14.116,0xd6d6ce,M.clad)
    for(let y of [2.932,6.323,9.747,13.273])b.cub(q,0,y+Y,-.493,.812,.163,14.393,0x848785,M.metal)
    site.block(...q(),.71,14.349,k.a,'wall',16.87+Y)
    for(let z of [-12.442,-9.021,-5.59,-2.19])
      b.cub(k,s*11.487,Y+7.961,z,.052,15.779,.092,0xa9a99f,M.panel)
    const pad=k.sub(s*30.146,5.637)
    const square=site.plaza(...pad(),60.186,11.447,k.a,'stone')
    square.draw=b=>b.floor(pad.x,-.049,pad.z,60.186,11.447,0xc1bab3,k.a,M.plazaStone)
    const p=k.sub(41.901*s,10.732)
    site.plaza(...p(),36.208,6.217,k.a,'red')
    const path=k.sub(s*30,-17.728)
    site.plaza(...path(),60.064,6.823,k.a,'stone')
  }
  serviceLodge(ctx,k)
  site.plaza(...k(0,-29.644),24.711,14.751,k.a,'stone')
  site.plaza(...k(0,-6.769),23.255,17.92,k.a,'stone')
  // The two tricycles wait together to the north. Keep the entry open.
  for(let x of [-46.507,45.14])cycleRow(ctx,k.sub(x,7.862),16,.731,1701+Math.floor(x),true,.283)
  for(let x of [-53.1,-27.861,28.594,54.49])shadeTree(ctx,k.sub(x,9.694),.882,'camphor',true)
  gateApron(ctx,k,Y)
  kStreet(ctx,k)
}
