import {M} from './mesh.js'
import {side} from './architecture.js'
import {groveAxis as F} from './grove-plan.js'
import {ivory,brick,ash,brown,grout,cap,shell,teachingWall,opening,cooler,drain} from './grove-facade.js'
import {curtain,point,shades,stoneSteps,landing} from './route-facade.js'
import {artsFloor as floor,artsStair} from './grove-stair.js'

const w=23.612,d=15.707,H=floor*3
const ext=F.sub(-210.18-w*.5,8.723-d*.5)
const wing=F.sub(-260.48,2.079)
const blue=0x313e78,pale=0xe8e3d7

// The narrow classroom bays alternate with terracotta piers, including
// the air-conditioners and pipe bends below the two upper rows.
function southAnnex(ctx){
  const {b,site}=ctx,g=side(ext,w,d,0)
  shell(ctx,ext,w,d,H,ivory)
  const step=(w-1.237)/9
  b.cub(g,0,floor*.49,.057,w,floor,.196,ash,M.smallTile)
  for(let j=0;j<9;j++){
    const x=(j-4)*step
    b.cub(g,x,H*.678,.039,step-.014,H*.644,.107,ivory,M.smallTile)
    for(let i=0;i<3;i++){
      const y=floor*i
      if(!i&&Math.abs(j-3)<=1)continue
      opening(b,g,x,y+(i?1.046:.817),i?1.071:1.234,i?2.625:2.873,1,.173,j)
      if(i)cooler(ctx,g,x,y+.936,.474,j%3?-1:1)
    }
  }
  for(let j=0;j<10;j++){
    const x=(j-4.5)*step
    b.cub(g,x,(H+floor)*.5,.173,.871,H-floor,.369,brick,M.smallTile)
    b.cub(g,x,H-.342,.379,.895,.234,.089,grout,M.curb)
    b.cub(g,x,floor+.034,.359,.902,.132,.092,brown,M.smallTile)
  }
  drain(b,g,w*.5-.303,H,.292)
  const end=side(ext,w,d,1)
  b.cub(end,0,floor*.5,.065,d,floor,.137,ash,M.smallTile)
  for(const x of [-6.212,-3.795,4.89,6.938]){
    b.cub(end,x,(H+floor)*.5,.059,.941,H-floor,.176,brick,M.smallTile)
  }
  for(let i=0;i<3;i++){
    for(let x of [-1.428,3.657])opening(b,end,x,floor*i+1.323,1.023,2.275,1,.151,i)
  }
  drain(b,end,7.261,H,.231)
  teachingWall(ctx,side(ext,w,d,2),w,8,3,floor,{sills:1,air:3,dense:true})
  const entry=g.sub(-step,0)
  b.cub(entry,0,2.079,.071,6.82,4.059,.283,0x827d73,M.smallTile)
  curtain(b,entry,0,.397,.236,4.234,3.186,4,[.273,2.456],0x80929c,0x585856)
  b.cub(entry,0,4.031,1.462,7.312,.539,3.481,0x918a7f,M.smallTile)
  b.cub(entry,0,4.27,1.498,7.456,.067,3.563,0x787671,M.metal)
  b.cub(entry,0,3.744,1.692,6.96,.055,2.898,0xb6aea1,M.soffit)
  for(let x of [-2.46,0,2.46])b.post(...entry(x,2.224),3.699,3.74,.118,0xf8dfb1,10,.118,M.light)
  landing(ctx,entry.sub(0,1.156),7.112,2.344,.367,.367)
  stoneSteps(ctx,entry.sub(0,2.821),7.112,.987,.414,3,-.047)
  site.grove.doors.push(entry.sub(0,3.911))
  const [x,z]=entry(0,2.864)
  site.lights.push({x,z,y:3.532,r:6.5})
  artsStair(ctx)
}

// Small enamel motif on the sign, built from separate raised pieces so
// it reads at the same angle as the lettering under the canopy.
function badge(b,g,h){
  const gold=0xd8ae58
  b.ball(...point(g,0,h,0),.432,.514,.052,gold,16,8,M.metal)
  b.ball(...point(g,0,h+.051,.039),.343,.374,.042,0x9d3232,16,8,M.paint)
  b.near(47,()=>{
    for(let s of [-1,1])for(let i=0;i<7;i++){
      const t=i*.286-.393
      b.ball(...point(g,s*.389*Math.cos(t),h-.427*Math.sin(t),.092),.041,.076,.019,gold,6,4,M.metal)
    }
    for(let i=0;i<5;i++){
      const p=(j,r)=>point(g,r*Math.sin(j),h+.143+r*Math.cos(j),.096)
      const a=i*2*Math.PI/5
      b.tri(p(a-.628,.049),p(a,.146),p(a+.628,.049),gold,M.metal)
    }
    b.cub(g,0,h-.104,.101,.318,.114,.028,gold,M.metal)
    b.cub(g,0,h-.381,.069,.516,.093,.063,gold,M.metal)
  })
}
const door=F.sub(-249.916,10.686)

function policeEntry(ctx){
  const {b,site}=ctx,g=door,orange=0xbe7757,alloy=0x8c9090
  const post=(x,z,low,top,r,c)=>b.post(...g(x,z),low,top,r,c,8,r,M.metal)
  b.cub(g,0,2.386,.133,9.97,4.755,.519,0x90867d,M.smallTile)
  for(let s of [-1,1]){
    const x=s*4.123
    b.cub(g,x,2.653,.821,1.841,5.298,1.918,orange,M.panel)
    for(let y of [1.13,2.114,3.091,4.073])b.cub(g,x,y,1.784,1.832,.014,.013,0x944e36)
    site.block(...g(x,.927),1.84,1.857,g.a,'wall',5.275)
  }
  b.cub(g,0,2.479,.352,6.656,4.002,.117,0x554b40,M.metal)
  curtain(b,g,0,.426,.433,6.262,3.917,8,[.237,2.838,3.601],0x6b8697,0xb3b6b4,.061)
  for(let k of [-3.5,-2.5,-1.5,1.5,2.5,3.5]){
    const u=k*.779
    b.cub(g,u,1.48,.544,.673,1.97,.059,0x2c7499,M.panel)
    b.near(71,()=>{
      b.face(g,u,1.674,.58,.596,1.092,0xdce7dd)
      for(let j=0;j<8;j++){
        b.face(g,u+(j%3===0?.039:0),2.087-j*.111,.585,j%3===0?.432:.492,.031,j===0?0x2b6b89:0x8d9da0)
      }
      b.face(g,u,.805,.584,.591,.31,0x668da4)
    })
  }
  for(let s of [-1,1]){
    post(s*.161,.694,1.184,2.382,.023,0xebe4d6)
    for(let y of [1.268,2.317])b.cub(g,s*.161,y,.611,.036,.038,.181,alloy,M.metal)
    b.cub(g,s*.392,1.565,.623,.736,.074,.009,0x3173a1,M.panel)
  }
  // The edge of the glass extends beyond the visible ties and bolts.
  ctx.clear.cub(g,0,4.522,1.863,9.531,.077,3.193,0xacc0bc,M.canopyGlass)
  for(let j=-5;j<=5;j++){
    const x=j*.917
    b.cub(g,x,4.388,1.945,.088,.193,2.983,0x624b41,M.metal)
    for(const z of [1.936,3.277])post(x,z,4.406,4.628,.039,0xc1c0ad)
    b.near(60,()=>{
      b.rod(point(g,x,4.291,3.692),point(g,x,4.292,3.118),.021,alloy,5,.021,M.metal)
      post(x,3.623,4.263,4.57,.025,alloy)
      b.cub(g,x,4.551,3.62,.102,.041,.119,0x99978d,M.metal)
    })
  }
  b.cub(g,0,4.54,3.526,9.697,.081,.126,alloy,M.metal)
  for(let x of [-4.477,-1.299,1.299,4.477])b.cub(g,x,5.041,1.716,.113,.199,3.195,0x545966,M.metal)
  b.cub(g,0,5.377,3.212,9.922,1.552,.386,blue,M.panel)
  b.label(g,.606,5.725,3.418,7.803,.443,'南京市公安局栖霞分局','#f1ebdb',{size:43,bold:600})
  b.label(g,.594,5.037,3.421,8.091,.607,'仙林大学城中心警务室','#ffffff',{size:54,bold:800})
  badge(b,g.sub(-4.051,3.425),5.374)
  b.cub(g,3.641,2.074,1.838,.357,2.818,.118,0x26457b,M.panel)
  b.label(g,3.641,2.074,1.91,.208,2.588,'仙林大学城移民事务服务站','#fcf8ed',{vert:true,size:25})
  landing(ctx,g.sub(0,1.548),10.118,3.116,.381,.381)
  stoneSteps(ctx,g.sub(0,3.593),7.36,.984,.438,3,-.057,0xc3beb4)
  // A green lidded bin and a short open crate sit at the west jamb.
  const bin=g.sub(-4.58,2.153,.087)
  b.cub(bin,0,.717,0,.316,.667,.364,0x39744e,M.paint)
  b.cub(bin,0,1.059,0,.361,.067,.405,0x468b59,M.paint)
  b.cub(bin,0,1.097,-.19,.278,.041,.042,0x244635,M.metal)
  b.cub(bin,0,.432,.191,.119,.036,.059,0x293c37,M.paint)
  b.face(bin,0,.852,.187,.133,.107,0xc3d5ae)
  const basket=g.sub(-3.916,2.123,-.027)
  b.cub(basket,0,.427,0,.741,.084,.453,0x434140,M.paint)
  for(let k=-1;k<=1;k++){
    const h=.768+k*.104
    b.post(...basket(k*.22,0),.438,h,.102,0xaba498,9,.097,M.canvas)
    b.post(...basket(k*.22,0),h,h+.035,.106,0xc8bdab,9,.109,M.canvas)
  }
  b.near(52,()=>{
    for(let k of [-1,1]){
      for(let j=-4;j<=4;j++)b.cub(basket,j*.087,.582,k*.211,.022,.284,.033,0x4b4541,M.paint)
      for(let y of [.524,.693]){
        b.cub(basket,0,y,k*.211,.749,.043,.033,0x383637,M.paint)
        b.cub(basket,k*.356,y,0,.033,.043,.417,0x383637,M.paint)
      }
    }
  })
  site.grove.fixtures.push(site.block(...g(-4.247,2.138),1.094,.475,g.a,'prop',1.118))
  site.grove.doors.push(g.sub(0,4.673))
  for(let s of [-1,1]){
    b.cub(g,s*2.146,4.283,2.761,1.727,.036,.114,0xffefd2,M.light)
    const [x,z]=g(s*2.146,3.164)
    site.lights.push({x,z,y:4.179,r:6.837})
  }
}


// The police room occupies the east end of the older three-storey wing.
// A lower link is set back behind both gables.
function policeWing(ctx){
  const {b}=ctx,W=42.678,D=17.214,k=4.698,h=k*3,g=side(wing,W,D,0)
  shell(ctx,wing,W,D,h,0xd4bf9f)
  teachingWall(ctx,g,W,12,3,k,{sills:0,blank:(j,i)=>!j&&i>=7&&i<=10,cream:0xd4bf9f})
  for(let j=0;j<=3;j++){
    b.cub(g,0,k*j+.276,.239,W+.136,.456,.292,grout,M.smallTile)
    b.cub(g,0,k*j+.021,.239,W+.163,.097,.317,brown,M.smallTile)
  }
  for(let j=0;j<3;j++){
    shades(b,g,-W/2+1.486,k*j+.978,.232,1.374,22,.13,.081,0xa7977b)
  }
  const east=side(wing,W,D,1)
  for(let i=0;i<3;i++){
    b.cub(east,0,i*k+.441,.039,D+.09,.807,.145,0xb5a68f,M.smallTile)
    b.cub(east,0,i*k+.068,.078,D+.12,.174,.136,0x887664,M.smallTile)
  }
  for(let x of [-7.739,6.314])drain(b,east,x,h,.207)
  teachingWall(ctx,side(wing,W,D,3),D,5,3,k,{sills:0,dense:true})
  teachingWall(ctx,side(wing,W,D,2),W,12,3,k,{sills:1,air:3})
  const link=F.sub(-236.47,1.266)
  shell(ctx,link,5.46,8.229,8.435,0xb9b4a2)
  const front=side(link,5.46,8.229,0)
  for(let x of [-1.451,1.451])for(let j=0;j<2;j++)opening(b,front,x,.927+4.138*j,1.37,2.628,1)
  cooler(ctx,front,1.4,.679)
  policeEntry(ctx)
}
function rearCourt(ctx){
  const {b,site}=ctx
  const f=F.sub(-248.274,-34.855),W=91.248,D=18.862
  shell(ctx,f,W,D,20.96)
  teachingWall(ctx,side(f,W,D,0),W,24)
  teachingWall(ctx,side(f,W,D,2),W,23,5,4.192,{air:6})
  for(let s of [-1,1]){
    const g=side(f,W,D,s)
    b.cub(g,0,4.213,.044,D,8.486,.098,0x918f8a,M.smallTile)
    b.cub(g,0,14.737,.018,D,12.587,.088,0xd2c7b2,M.smallTile)
    for(let y of [8.533,12.592,16.53,20.436]){
      b.cub(g,0,y,.076,D+.124,.277,.184,0xbaad9a,M.smallTile)
      b.cub(g,0,y-.401,.114,D+.05,.071,.12,0xa0907e,M.smallTile)
    }
    b.cub(g,0,20.889,.084,D+.156,.293,.279,0x686765,M.metal)
    for(let j=0;j<5;j++){
      opening(b,g,s*1.463,j*4.192+1.122,1.269,2.262,1,.149,j)
    }
    drain(b,g,8.932,20.94,.276)
    drain(b,g,-8.83,20.94,.276)
  }
  // West return. Leave the courtyard open from the lane by the fire escape.
  const ret=F.sub(-287.805,-12.052,Math.PI/2)
  shell(ctx,ret,26.805,12.375,16.768)
  for(let s of [0,2])teachingWall(ctx,side(ret,26.805,12.375,s),26.805,8,4,4.192,{air:s?4:0})
  teachingWall(ctx,side(ret,26.805,12.375,3),12.375,3,4)
  const sign=F.sub(-293.998,-13.719,-Math.PI/2)
  b.cub(sign,0,10.012,.387,2.309,9.646,.348,pale,M.clad)
  b.label(sign,0,10.022,.569,1.388,6.751,'文科楼','#454845',{vert:true,size:56})
  const pad=site.plaza(...F(-248.142,-15.636),90.03,20.463,F.a,'slab')
  pad.motors=true
  for(let u of [-269.55,-231.35]){
    const door=F.sub(u,-25.424)
    b.cub(door,0,1.968,.266,5.936,4.162,.509,ash,M.smallTile)
    curtain(b,door,0,.039,.548,4.503,3.372,4,[.233,2.817])
    ctx.clear.cub(door,0,3.669,1.561,6.118,.167,3.131,0x94a3a9,M.canopyGlass)
    for(let s of [-1,1]){
      b.cub(door,2.786*s,3.526,1.602,.141,.239,3.149,0x817971,M.metal)
      b.rod(point(door,2.786*s,3.73,2.75),point(door,2.786*s,4.751,.184),.046,0x72706c,7,.046,M.metal)
    }
  }
}
export function groveArts(ctx){
  rearCourt(ctx)
  southAnnex(ctx)
  policeWing(ctx)
}
