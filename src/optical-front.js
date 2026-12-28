import {M} from './mesh.js'
import {solid,hall} from './architecture.js'
import {opticsA as a,opticsWing as wing} from './blocks.js'
import {roofline} from './facade.js'
import {alloy,curtain,point} from './route-facade.js'
import {opticsEnd} from './flex-lab.js'
import {place} from './details.js'

const sand=0xe4d9ba,ash=0xa8a191,lime=0xece3c9,steel=0x515d66,glass=0x536d81
const step=4.28,top=5*step
const left=-36.639,right=-28.423,mid=(left+right)/2

// Recessed upper windows beside the orchard. Return the piers all the
// way to the glazing, with paired vents and a guard rail at the sill.
function windowBay(b,f,kind,rail){
  const dark=kind===0,deep=kind===2
  const stone=dark?0x938e83:kind===1?sand:0xd3cbba
  const depth=deep?.894:.53,span=deep?2.472:2.084
  const bw=4.075,w=(bw-span)/2
  for(let s of [-1,1]){
    const x=(span+w)*.5*s
    b.cub(f,x,0,depth*.5,w-.021,step-.014,depth,stone,M.clad)
    b.cub(f,s*(span*.5+.023),0,depth-.035,.078,step-.013,.105,dark?ash:lime,M.panel)
  }
  b.cub(f,0,-1.739,depth*.47,span+.008,.787,depth,stone,M.clad)
  b.cub(f,0,1.678,depth*.47,span+.008,.916,depth,stone,M.clad)
  b.cub(f,0,-1.298,depth*.57,span+.08,.113,depth*1.19,0xbdb4a2,M.concrete)
  b.cub(f,0,1.174,depth*.46,span+.015,.102,depth,0x918878,M.panel)
  b.cub(f,0,-.037,.047,span,2.419,.141,0x2c3948,M.panel)
  b.face(f,0,-.037,.12,span-.086,2.302,glass,M.window)
  for(let t of [-.49,-.162,.162,.49])b.cub(f,span*t,-.046,.151,.051,2.326,.092,steel,M.metal)
  for(let y of [-1.187,.514,1.081])b.cub(f,0,y,.15,span,.054,.092,steel,M.metal)
  if(rail){
    for(let k=-5;k<=5;k++)b.cub(f,span*.091*k,-.834,depth-.013,.024,.814,.026,alloy,M.metal)
    b.cub(f,0,-.416,depth-.013,span,.041,.045,alloy,M.metal)
  }
  if(deep){
    for(let i=0;i<5;i++)b.cub(f,-1.76+.091*i,0,depth+.034,.029,step-.21,.098,0xada599,M.metal)
  }
}
function repeat(ctx,g,count,x0,x1,skip,short=false){
  const {b}=ctx,sp=(x1-x0)/count
  for(let k=0;k<5;k++){
    const y=(k+.5)*step,kind=k<2?0:short?2:1
    for(let i=0;i<count;i++){
      const x=x0+sp*(i+.5)
      if(skip(x,k,i))continue
      const rail=k>0&&(k===2||i%4===0)
      place(ctx,'optical:'+kind+':'+Number(rail),g.sub(x,0),y,(b,f)=>windowBay(b,f,kind,rail),278,sp/4.075,1,1)
    }
  }
  for(const [y,h,d,c] of [[4.281,.23,.756,ash],[8.473,.563,.862,0x898476],[8.881,.126,.92,lime],
    [12.854,.097,.679,0xc4bca6],[16.939,.522,.973,lime],[16.626,.108,1.127,0x989383],
    [17.291,.117,1.012,0xb4ac9f],[21.342,.628,1.081,0xd2c9b5],[21.742,.11,1.187,0x79776d]]){
    b.cub(g,(x0+x1)*.5,y,(d+.021)*.5,x1-x0+.059,h,d,c,M.panel)
  }
}
function verticalGlass(b,g,w,h){
  const c=0x3c4c58,metal=0x7b7f7e
  b.cub(g,0,h*.5,.127,w,h,.27,c,M.panel)
  curtain(b,g,0,.23,.274,w-.175,h-.34,5,[2.841,3.925,5.914,8.281,10.145,12.384,14.811,16.86],0x577286,metal,.073)
  for(let x of [-.5,.5])b.cub(g,x*w,h*.5,.534,.236,h,1.206,0xaba895,M.panel)
  for(let j=-2;j<=2;j++){
    const x=j*(w-.171)/5
    b.cub(g,x,h*.5,.378,.053,h-.11,.132,0xa0acb1,M.metal)
  }
}
function portal(ctx,g,cx,w){
  const {b,site}=ctx
  // The dark connecting floor spans a through route at ground level.
  b.cub(g,cx,6.272,.235,w+.071,4.001,.599,0x5f635f,M.slate)
  curtain(b,g,cx,4.625,.553,w-.782,3.23,6,[.933,2.375],0x465663,0x5d615f,.071)
  for(let k of [-1,1]){
    const x=cx+k*(w*.5-.183)
    b.cub(g,x,4.136,.418,.447,8.456,.868,0x8e8a7e,M.slate)
    b.cub(g,x,.478,.424,.523,1.03,.921,0x6f6c63,M.slate)
    site.block(...g(x,.438),.489,.913,g.a,'column',8.4)
  }
  b.cub(g,cx,4.125,.42,w,.224,1.152,0x777269,M.soffit)
  site.block(...g(cx,.38),w,1.082,g.a,'ceiling',8.572,4.01)
}
function longWing(ctx){
  const {site,b}=ctx
  for(let [x0,x1] of [[-39.15,left],[right,39.15]]){
    const u=(x0+x1)/2,w=x1-x0
    solid(ctx,a.sub(u,0),w,20.1,top,sand,M.clad)
    b.cub(a,u,.363,0,w,.85,20.123,ash,M.concrete)
    for(const v of [-1,1])site.block(...a(u,v*10.367),w,.67,a.a,'wall',8.63)
  }
  solid(ctx,a.sub(mid,0),right-left,20.1,top-4.34,sand,M.clad,4.34,'ceiling')
  site.westRide.opticPass=a.sub(mid,0)
  // Overlap the slanted drive even at the western edge of the portal.
  site.plaza(...a(mid,-3.81),right-left,56.902,a.a,'slab')
  b.cub(a,mid,4.183,0,right-left,.187,20.367,0xaba798,M.soffit)
  for(let j=-2;j<=2;j++){
    b.cub(a,mid,4.045,j*4.124,right-left,.176,.304,0x82847f,M.panel)
    for(const s of [-1,1]){
      b.cub(a,mid+s*1.973,3.943,j*4.124,1.167,.048,.136,0x748287,M.metal)
      b.cub(a,mid+s*1.973,3.911,j*4.124,1.087,.031,.078,0xfff1ce,M.light)
      b.cub(a,mid+s*(right-left-.339)/2,2.031,j*4.124,.34,4.172,.611,0xb1ad9e,M.slate)
    }
  }
  for(let s of [-1,1]){
    const wall=a.sub(mid+s*(right-left)/2,0,-s*Math.PI/2)
    b.cub(wall,0,2,.062,20.1,4.22,.138,0xc4c2b8,M.clad)
    b.cub(wall,0,.29,.149,20.1,.737,.143,0x727570,M.slate)
    site.block(...wall(0,.161),20.1,.342,wall.a,'wall',4.438)
    const g=a.sub(0,s*10.05,s>0?0:Math.PI)
    const edge=s===1?-36.639:-31.517,end=s===1?31.517:36.639
    repeat(ctx,g,17,edge,end,(x,k,i)=>k<2&&(s>0?i<2:i>=15))
    portal(ctx,g,s*mid,right-left)
    const turn=g.sub(s*35.333,0)
    verticalGlass(b,turn,7.394,20.405)
    b.cub(turn,0,20.965,.494,8.063,1.276,1.364,sand,M.clad)
    b.cub(g,-s*37.892,11,.25,2.5,20.948,.501,0xd9cdb1,M.clad)
    for(let y of [4.345,8.51,12.891,17.167,20.94])b.cub(g,-s*37.929,y,.488,2.567,.174,.156,0xaca496,M.panel)
  }
  const corner=a.sub(39.15,0,Math.PI/2)
  repeat(ctx,corner,5,-10.038,10.038,()=>false,true)
  site.block(...corner(0,.426),20.12,.879,corner.a,'wall',8.53)
  b.cub(a,0,top+.124,0,79.304,.516,21.19,lime,M.panel)
  b.cub(a,0,top+.43,0,78.48,.11,20.197,0x92948a,M.roof)
  roofline(ctx,a,78.3,20.1,top,false,true,'lab')
  site.plaza(...a(0,14.249),80.641,8.744,0,'stone')
  ctx.bikes.push([a.sub(15.473,14.323),14])
}

// Angled short wing and upright red ceramic frame at the bend. The
// inscription on its gable is seen in profile before the driver turns.
function shortWing(ctx){
  const {site,b}=ctx
  hall(ctx,wing,30.3,17.5,5,'lab',{skip:[0,1,3],flat:true,bay:3.88,color:sand,accent:ash})
  const g=wing.sub(0,8.75)
  repeat(ctx,g,8,-15.15,15.15,(x,k,i)=>k===2||k===3?i===5||i===6:false,true)
  const x=7.575,d=7.572
  b.cub(g,x,12.832,.584,d+.21,8.482,1.272,0x423c36,M.panel)
  curtain(b,g,x,9.165,1.227,6.612,7.308,5,[1.21,3.747,6.052],0x496178,steel)
  for(const s of [-1,1]){
    b.cub(g,x+s*3.626,12.832,1.51,.756,8.702,1.014,0xb3654a,M.panel)
    b.cub(g,x,12.832+s*4.001,1.514,7.932,.754,1.039,0xad634e,M.panel)
    for(let j=-5;j<=5;j++)b.cub(g,x+j*.647,12.832+s*4.001,2.034,.019,.742,.026,0x834938,M.metal)
    for(let j=-5;j<=5;j++)b.cub(g,x+s*3.626,12.832+j*.649,2.024,.752,.018,.019,0x824c40,M.metal)
  }
  for(let i=0;i<8;i++)for(let k=0;k<2;k++){
    const u=(i-3.5)*30.3/8
    b.cub(g,u-1.4,2.16+k*step,.672,.589,3.99,.259,0xb4ab9d,M.slate)
    for(let j=0;j<5;j++)b.cub(g,u-1.619+j*.104,2.16+k*step,.836,.043,3.611,.117,0x88877c,M.metal)
  }
  site.block(...g(0,.433),30.35,.909,g.a,'wall',8.43)
  site.block(...g(x,1.324),d+1,1.527,g.a,'canopy',17.344,8.443)
  opticsEnd(ctx,wing.sub(-15.15,0,-Math.PI/2),17.5,top)
  site.plaza(...g(0,3.91),32.75,8.66,g.a)
  ctx.bikes.push([g.sub(5.93,4.02),14])
  // Downpipe in the re-entrant joint of the two wings.
  b.rod(point(g,14.91,.132,.963),point(g,14.91,21.639,.963),.104,alloy,10,.104,M.metal)
}
export function opticalBuildings(ctx){
  longWing(ctx)
  shortWing(ctx)
}
