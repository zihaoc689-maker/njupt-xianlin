import {frame,clamp,lerp,smooth,curve} from './math.js'
import {M} from './mesh.js'
import {bench,litterBin} from './street-models.js'
import {bareTree,shadeTree} from './route-grove.js'
import {topiary} from './topiary.js'

const z0=-288.846,base=-.013,top=1.346
const toe=25.566,front=28.711,back=34.318,half=8.986
const upperX=45.826,turn=x=>z0-.172*Math.max(0,x-back)-.009*Math.max(0,x-back)**2
export function chestnutStairs(site){
  // Change the heightfield before it is meshed. The clearance fades out
  // along three sides of the landing and blends into the rising path.
  site.reserve(30.45,z0,11.693,21.336)
  site.reserve(40.425,-290.254,14.351,8.105)
  site.chestnut=site.road(curve([[upperX-.338,turn(upperX)],[48.346,-293.007],[52.774,-297.863],
    [58.791,-301.364],[64.17,-302.553]],false,2),2.782,'trail','栗子山登山步道')
  site.terrainCuts=[...(site.terrainCuts||[]),[24,50,z0-14,z0+14,(x,z,h)=>{
    const lip=x<toe?.01:x<front?(x-toe)*.387:top-.034
    const outside=Math.hypot(Math.max(x-back,0),Math.max(0,Math.abs(z-z0)-half))
    const rise=top-.061+clamp(x-back,0,4.534)*.358+Math.max(0,x-41.376)*.311
    const flank=Math.abs(z-turn(x))-2.171
    const bank=lerp(lip,h,smooth((outside-.724)/3.722))
    const upper=lerp(rise,h,smooth(Math.max(flank/2.591,(x-upperX+.75)/2.27)))
    return Math.max(0,Math.min(h,bank,upper))
  }]]
}

export function stairReserve(x,z){
  return x>25.22&&x<35.635&&Math.abs(z-z0)<10.479||
    x>33.28&&x<46.832&&Math.abs(z-turn(x))<2.929
}

function riser(b,x,d,z1,z2,w,h,prev,j,broad){
  const p=(a,t,y)=>[x+d*t,y,lerp(z1,z2,t)+a*w*.5]
  const v=w/1.26
  const color=broad?j%2?0xb1afa6:0xc0c0ba:j%2?0xa7a393:0xb2afa2
  b.quad(p(-1,0,h),p(1,0,h),p(1,1,h),p(-1,1,h),color,M.granite,[0,0,w,0,w,d,0,d])
  b.quad(p(-1,0,prev),p(1,0,prev),p(1,0,h),p(-1,0,h),0x8f8e84,M.granite)
  for(const s of [-1,1]){
    b.quad(p(s,0,h),p(s,1,h),p(s,1,-.171),p(s,0,-.171),0xa5a49e,M.concrete)
  }
  b.box(x+.011,h-.023,z1,.055,.046,w+.009,0xd0cfc9,0,M.concrete)
  b.near(75,()=>{
    const n=Math.round(v)
    for(let k=1;k<n;k++){
      const v=k/n*2-1
      const a=p(v,0,h+.002),c=p(v,1,h+.002)
      b.beam([a[0],a[2]],[c[0],c[2]],h+.001,.012,.004,0x696962,M.matte)
      b.box(x-.018,(prev+h)*.5,a[2],.004,h-prev,.014,0x6a6a64,0,M.slate)
    }
    for(let k=0;k<3;k++)b.box(x+.062+.021*k,h+.002,z1,.006,.003,w-.049,0x777774,0,M.granite)
  })
}

function turnFlight(ctx,start,end,lo,hi,n){
  const {site,b}=ctx,w=3.074,d=end-start,dz=turn(start)-turn(end)
  const z=(turn(start)+turn(end))*.5,run=d/n,top=(hi-lo)/n
  const f=(x,t)=>{
    const u=clamp((x-start)/d)
    if(Math.abs(t-turn(x))>w*.5+.081)return -1
    return n===1?lerp(lo,hi,u):lo+top*Math.ceil(u*n)
  }
  site.platform((start+end)/2,z,w+dz+.35,d,-Math.PI/2,hi,lo,n>1?n:0,f)
  for(let i=0;i<n;i++){
    const x=start+i*run,a=turn(x),v=turn(x+run),y=lo+top*(i+1)
    riser(b,x,run,a,v,w,y,y-top,i,false)
    for(const s of [-1,1]){
      const p=[x,a+s*(w+.212)*.5],q=[x+run,v+s*(w+.212)*.5]
      b.beam(p,q,y-.181,.226,.479,0x949285,M.granite)
      b.beam(p,q,y+.067,.226,.062,0xb5b4ab,M.rock)
    }
  }
}

function screen(ctx,f){
  const {b,site}=ctx,w=.819
  b.cub(f,0,top+.031,0,w+.089,.062,.424,0x858885,M.metal)
  b.cub(f,0,top+1.064,0,w,2.043,.26,0xe4e7e6,M.panel)
  b.face(f,0,top+1.398,.132,.687,1.192,0x18232e,M.screen)
  b.cub(f,0,top+1.998,.093,w+.026,.057,.331,0x9fa6ac,M.metal)
  b.label(f,0,top+.527,.133,.344,.131,'NJUPT',0x396496,{size:27})
  b.label(f,0,top+.392,.133,.512,.082,'南京邮电大学',0x4b6d97,{size:24})
  for(let j=0;j<4;j++)b.cub(f,0,top+.17+.021*j,.133,.461,.008,.005,0x9a9fa5)
  site.block(...f(),w,.292,f.a,'prop',top+2.067)
}

function flank(ctx,s){
  const {b,site}=ctx,z=z0+s*(half+.188)
  const p=(x,y,v)=>[x,y,z+v*.181]
  for(let [a,e,h,k] of [[25.342,toe,.407,.444],[toe,front,.444,top+.461],[front,back,top+.461,top+.461]]){
    for(let v of [-1,1]){
      b.quad(p(a,-.113,v),p(e,-.113,v),p(e,k,v),p(a,h,v),0x9a9b96,M.granite)
      b.quad(p(a,h-.075,v),p(e,k-.075,v),p(e,k,v),p(a,h,v),0xb7b9b2,M.granite)
    }
    b.quad(p(a,h,-1),p(e,k,-1),p(e,k,1),p(a,h,1),0xc9c9c1,M.granite)
    b.quad(p(a,-.115,1),p(a,h,1),p(a,h,-1),p(a,-.115,-1),0xb0b0a7,M.concrete)
    b.quad(p(e,-.115,1),p(e,k,1),p(e,k,-1),p(e,-.115,-1),0x989891,M.concrete)
    site.block((a+e)/2,z,e-a,.37,0,'rail',k)
  }
}

export function stairTerrace(ctx){
  const {b,site}=ctx,n=8,d=(front-toe)/n,h=(top-base)/n,w=half*2
  const s=(front+back)*.5
  site.platform(25.405,z0,.323,w,0,.002)
  b.box(25.405,.002-.093,z0,.323,.186,w,0xb5b2a5,0,M.paving)
  site.platform((toe+front)*.5,z0,w,front-toe,-Math.PI/2,top,base,n)
  site.platform(s,z0,back-front,w,0,top)
  for(let j=0;j<n;j++)riser(b,toe+d*j,d,z0,z0,w,base+h*(j+1),base+h*j,j,true)
  b.box(s,.557,z0,back-front,1.492,w,0x8c8b82,0,M.concrete)
  b.floor(s,top,z0,back-front,w,0xb5b2a8,0,M.paving)
  b.box(s,top-.03,z0,back-front,.052,w,0x999993,0,M.granite)
  const seats=[]
  for(let side of [-1,1]){
    flank(ctx,side)
    for(let dx of [-1.481,.993]){
      bench(ctx,frame(s+dx,z0+side*8.262,side>0?Math.PI:0),top)
      seats.push(ctx.seats.at(-1))
    }
  }
  screen(ctx,frame(33.675,z0+7.237,-Math.PI/2))
  litterBin(ctx,frame(25.975,z0+10.784,-Math.PI/2))
  turnFlight(ctx,back,38.873,top,3.033,11)
  turnFlight(ctx,38.873,41.365,3.033,3.033,1)
  turnFlight(ctx,41.365,upperX,3.033,4.513,10)
  site.hillLanding={top,z:z0,toe,front,back,seats,route:[[24.264,z0],[32.4,z0],[36.18,turn(36.18)],
    [39.48,turn(39.48)],[43.67,turn(43.67)],[upperX+.28,turn(upperX)],[49.13,-293.89]]}
}

export function terraceTrees(ctx){
  const {site}=ctx
  for(const s of [-1,1]){
    for(const [x,u,h] of [[35.49,5.557,.836],[40.721,6.939,.875],[44.235,4.501,.916],[31.651,11.523,.892]]){
      const f=frame(x,turn(x)+s*u)
      if(!site.valid(...f(),1.218)||site.roadAt(...f(),1.45))continue
      bareTree(ctx,f,h,true)
    }
    for(const [x,u,h] of [[43.83,9.991,.962],[46.84,6.057,1.131],[40.659,11.718,1.06]]){
      const f=frame(x,turn(x)+s*u)
      if(!site.roadAt(...f(),1.633))shadeTree(ctx,f,h)
    }
    for(let i=0;i<6;i++){
      const x=42+i*1.264,g=frame(x,turn(x)+s*(2.931+i%2*.494))
      if(site.roadAt(...g(),.917))continue
      topiary(ctx,g,site.elevation(...g())-.211,1.732,1.66,i%3*.331+.934,'privet',true)
      site.pole(...g(),.741,'hedge',site.elevation(...g())+1.29)
    }
  }
}

