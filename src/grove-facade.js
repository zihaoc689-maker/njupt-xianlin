import {M} from './mesh.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {point} from './route-facade.js'
import {solid} from './architecture.js'

export const ivory=0xe3d4b8,brick=0xba816b,ash=0x96928a,brown=0x746553,grout=0xc4b89f,cap=0xb3aca0
const metal=0x675f54,seal=0x373a3c

// Returns and window reveals project in front of a continuous backing
// wall. One physical opening gets a single, immutable room and reflection.
export function opening(b,g,x,base,w,h,split=2,z=.058,seed=0,glass=0x7691a6){
  const y=base+h/2,id=(Math.round(Math.abs(x*7.315+base*13.179))+seed)%19
  const uv=[id,0,id+1,0,id+1,1,id,1]
  b.face(g,x,y,z,w+.093,h+.098,seal)
  b.face(g,x,y,z+.017,w,h,glass,M.pane,1,1,uv)
  for(const side of [-1,1]){
    b.cub(g,x+side*(w*.5+.068),y,z+.072,.119,h+.169,.191,brown,M.smallTile)
    b.cub(g,x,y+side*(h*.5+.057),z+.073,w+.202,.105,.199,side<0?grout:brown,M.smallTile)
  }
  b.near(112,()=>{
    for(let i=0;i<=split;i++){
      b.cub(g,x+w*(i/split-.5),y,z+.061,i===0||i===split?.061:.048,h,.078,metal,M.metal)
    }
    b.cub(g,x,base+h*.756,z+.075,w,.059,.076,metal,M.metal)
    b.cub(g,x,base-.015,z+.126,w+.239,.047,.263,cap,M.curb)
    b.cub(g,x,base-.056,z+.244,w+.182,.026,.035,brown,M.metal)
  })
}
export function drain(b,g,x,h,z=.359,c=0xd7d3c8){
  b.post(...g(x,z),-.051,h,.065,c,9,.065,M.panel)
  b.near(96,()=>{
    for(let y=.562;y<h;y+=2.329){
      b.post(...g(x,z),y,y+.056,.078,0x9f988b,9,.078,M.metal)
      b.cub(g,x,y+.019,z-.08,.103,.047,.162,metal,M.metal)
    }
    b.rod(point(g,x,.319,z),point(g,x,.162,z+.141),.068,c,8,.068,M.panel)
  })
}

export function cooler(ctx,g,x,y,z=.452,port=1){
  const {b}=ctx
  place(ctx,'outside-ac',g.sub(x,z),y,acUnit,142)
  b.near(61,()=>{
    const p=(u,h,d)=>point(g,x+port*u,y+h,z+d)
    const wire=[p(.394,-.173,0),p(.523,-.212,-.079),p(.657,-.139,-.11),
      p(.669,.296,-.117),p(.673,.966,-.121),p(.74,1.134,-.16),p(.756,1.141,-.335)]
    for(let i=1;i<wire.length;i++)b.rod(wire[i-1],wire[i],.023,0xc7b8a3,5,.023,M.canvas,false)
  })
}

export function shell(ctx,g,w,d,H,color=ivory){
  const {b}=ctx
  solid(ctx,g,w,d,H,color,M.smallTile)
  b.cub(g,0,.193,0,w+.174,.563,d+.174,0x827e71,M.slate)
  b.cub(g,0,H+.013,0,w+.448,.521,d+.448,0xa8a090,M.smallTile)
  b.cub(g,0,H+.311,0,w+.569,.123,d+.569,0x756f69,M.metal)
  b.floor(g.x,H+.381,g.z,w-.513,d-.518,0x8f918e,g.a,M.roof)
  for(const s of [-1,1]){
    b.cub(g,s*(w*.5-.082),H+.51,0,.259,.393,d,0xa49a89,M.concrete)
    b.cub(g,0,H+.51,s*(d*.5-.08),w-.243,.395,.259,0xa49a89,M.concrete)
  }
  b.cub(g,w*.24,H+1.122,-d*.216,4.18,1.592,3.701,color,M.smallTile)
  b.cub(g,w*.24,H+1.954,-d*.216,4.496,.163,3.932,cap,M.curb)
  for(let i=0;i<3;i++){
    const [x,z]=g(-w*.304+i*1.543,d*.117)
    b.post(x,z,H+.361,H+1.287,.208,0xacac9f,11,.208,M.metal)
    b.post(x,z,H+1.26,H+1.384,.312,0x737770,11,.297,M.metal)
  }
}

// Five levels at the field and computing buildings, with the two darker
// storeys giving way to the lighter upper bays at the projecting course.
export function teachingWall(ctx,g,w,count,levels=5,F=4.192,opts={}){
  const {b}=ctx,step=(w-.81)/count
  const {sills=2,air=0,dense=false,cream=ivory,ground=ash,blank=()=>false}=opts
  for(let j=0;j<levels;j++){
    const base=F*j,lower=j<sills,c=lower?ground:cream
    const h=lower?F*.613:F*.552,winW=Math.min(step*(dense?.412:lower?.534:.668),dense?1.365:3.213)
    b.cub(g,0,base+F*.5,.009,w,F-.012,.074,c,M.smallTile)
    b.cub(g,0,base+.439,.097,w,.884,.212,c,M.smallTile)
    b.cub(g,0,base+F-.308,.109,w,.623,.215,c,M.smallTile)
    if(j===sills||j===levels-1){
      b.cub(g,0,base-.158,.083,w+.039,.375,.417,lower?0x908778:grout,M.smallTile)
      b.cub(g,0,base+.029,.215,w+.069,.063,.208,cap,M.curb)
    }
    for(let i=0;i<count;i++){
      const u=(i+.5-count*.5)*step
      if(blank(j,i))continue
      const z=lower?.098:.119,corner=.5*(step-winW)
      for(let k of [-1,1])b.cub(g,u+k*(step-corner)*.5,base+F*.5,z,corner-.006,F-.02,.219,c,M.smallTile)
      if(!lower&&i%3===2)b.cub(g,u+step*.487,base+F*.5,.169,.207,F-.017,.297,grout,M.smallTile)
      opening(b,g,u,base+(lower?.922:1.053),winW,h,winW>2.474?3:winW<1.4?1:2,.063,i+2*j)
      if(air&&j>0&&i%air===1)cooler(ctx,g,u,base+.72,.472)
    }
  }
  for(let s of [-1,1]){
    b.cub(g,s*(w*.5-.214),levels*F*.5,.094,.476,levels*F,.274,grout,M.smallTile)
    if(s===1||w>30)drain(b,g,s*(w*.5-.513),levels*F)
  }
}
