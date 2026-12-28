import {M} from './mesh.js'
import {alloy,point} from './route-facade.js'
import {glazing} from './public-facade.js'
import {castLetter} from './lettering.js'

const white=0xe9e8e4,trim=0xe3e3df,metal=0x6f787e,iron=0x3e4d56,glass=0x4c6578
const top=21.46,base=12.83,cap=9.961

// Local +u runs to the right when looking at the building from the pitch.
// On this side the lower wall of the training hall leans towards entrance
// 1. The glazed slash above the stairs leans the opposite way.
export function trackElevation(ctx,g){
  const {b,site}=ctx,p=(x,y,z)=>point(g,x,y,z)
  const fill=(l,r,a,c,A,C,z=1.88,col=white,back=-.095)=>{
    const front=[p(l,a,z),p(r,a,z),p(C,c,z),p(A,c,z)]
    const rear=[p(l,a,back),p(r,a,back),p(C,c,back),p(A,c,back)]
    b.quad(...front,col,M.frostStone)
    for(let k=0;k<4;k++){
      const j=(k+1)%4
      b.quad(front[k],rear[k],rear[j],front[j],k===0?trim:col,M.frostStone)
    }
  }
  const strip=(l,r,y,Y,d=1.88,col=white)=>fill(l,r,y,Y,l,r,d,col)
  const sash=(l,r,y,Y,L,R,z,rows,n,colour=glass)=>{
    const panel=(u,v,w=0)=>p((l+(L-l)*v)*(1-u)+(r+(R-r)*v)*u,y+(Y-y)*v,z+w)
    b.quad(panel(0,0),panel(1,0),panel(1,1),panel(0,1),colour,M.curtain,[0,0,n,0,n,rows,0,rows])
    for(let i=0;i<=n;i++){
      const t=i/n
      b.rod(panel(t,0,.046),panel(t,1,.046),.051,metal,6,.051,M.metal)
      if(i%3===0)b.rod(panel(t,0,.098),panel(t,1,.098),.025,alloy,6,.025,M.metal)
    }
    for(let j=0;j<=rows;j++){
      const t=j/rows
      b.rod(panel(0,t,.032),panel(1,t,.032),.043,iron,5,.043,M.metal)
    }
  }
  // Real returns from a splayed recess to a smaller tilted pane.
  // Outer jambs between recesses stay broad, as in the upper bank of seven.
  function wells(l,r,a,c,n,tilt,z){
    const w=(r-l)/n,lower=n===4,edge=lower?1.139:1.122
    const sill=a+(lower?.469:.584),head=sill+(lower?2.194:2.986)
    const X=(x,y)=>x+tilt*(y-a)
    for(let i=0;i<n;i++){
      const x=l+(i+.5)*w,t=x-w/2,v=x+w/2,k=lower?.679:.735
      const zone=(l,r,y,Y,z)=>[p(X(l,y),y,z),p(X(r,y),y,z),p(X(r,Y),Y,z),p(X(l,Y),Y,z)]
      const rim=zone(t+edge,v-edge,a,c,z)
      const light=zone(x-k,x+k,sill,head,z-.773)
      fill(t,t+edge,a,c,X(t,c),X(t+edge,c),z)
      fill(v-edge,v,a,c,X(v-edge,c),X(v,c),z)
      for(let j=0;j<4;j++){
        const h=(j+1)%4
        b.quad(rim[j],rim[h],light[h],light[j],j===2?trim:white,M.frostStone)
        b.rod(light[j],light[h],.048,iron,6,.048,M.metal)
      }
      b.quad(...light,0x273340,M.screen,[0,0,1,0,1,2,0,2])
      const y=sill+(head-sill)*.59
      b.rod(p(X(x-k,y),y,z-.744),p(X(x+k,y),y,z-.744),.049,metal,6,.049,M.metal)
      b.near(124,()=>{
        for(let j of [0,2])b.rod(light[j],light[j+1],.023,alloy,6,.023,M.metal)
      })
    }
  }

  // The foreground slab and glazing behind it have independent outlines.
  // At ground level the landing cheek ends 4.5 m before the raised return.
  const left=y=>-56.281+.235*y,right=y=>-25.438+.252*y
  fill(left(-.13),right(-.13),-.13,2.79,left(2.79),right(2.79),1.874,white,-2.251)
  wells(left(2.79),right(2.79),2.79,7.004,4,.252,1.874)
  fill(left(2.79)-.001,left(2.79)+.028,2.79,7.004,left(7.004),left(7.004)+.087,1.875)
  fill(left(7.004),right(7.004),7.004,9.555,left(9.555),right(9.555),1.874,white,-2.251)
  fill(right(9.555)-.014,right(9.555)+.561,9.555,base,right(base)-.014,right(base)+.561,.568,trim,-2.251)
  fill(right(-.15)-.008,right(-.15)+.561,-.15,9.555,right(9.555)-.008,right(9.555)+.561,1.883,trim,-2.253)
  sash(-56.06,-25.71,.018,base,-56.06,right(base),.338,10,20,0x688198)
  fill(-56.209,-56.027,-.109,base,-56.209,-56.027,.63,white)
  // Close the back of the projecting cheek, visible from the stair.
  b.quad(p(-28.075,-.063,-2.24),p(right(0),0,-2.24),p(right(base),base,-2.24),p(-28.075,base,-2.24),trim,M.panel)
  // Leave a clear grass verge from the track bend to the service lane.
  site.reserve(...g(23.775,29.57),54.232,31.631,g.a)
  site.block(...g(-42,.95),28,1.912,g.a,'wall',9.14)
  site.block(...g(-26.119,.316),3.746,3.253,g.a,'wall',15.432)
  site.block(...g(-24.732,.318),2.043,3.26,g.a,'canopy',14.662,4.485)

  // Project a continuous glazed L round the upper hall. The short panes
  // in the elbow follow the same rake as the jambs at the two ends.
  const line=y=>-2.209-.261*(y-4.54),post=y=>line(y)-3.786
  const knee=6.416
  const width=3.149
  const u=y=>line(y)+width
  strip(-2.074,56,-.164,.746,.78)
  glazing(ctx,g.sub(27.199,.193),57.582,.642,3.548,42,3,0,0x5c7081,metal)
  const door=g.sub(7.91,.772)
  glazing(ctx,door,6.38,-.044,3.283,6,2,3,glass,iron)
  b.cub(door,0,3.258,.491,6.9,.194,1.41,alloy,M.metal)
  b.cub(door,0,3.102,.784,5.686,.052,.076,0xffe5b1,M.light)
  for(let x of [-3.31,3.31])b.cub(door,x,1.536,0,.237,3.17,.721,white,M.frostStone)
  strip(-2.074,56,3.348,4.14,1.91)
  sash(-2.074,56,4.141,4.71,-2.074,56,.764,1,42,0x293b4a)
  fill(line(4.71),56,4.71,knee,line(knee),56,2.05)
  sash(line(knee),56,knee,cap,line(cap),56,.784,3,43,0x526d81)
  sash(line(cap),u(cap),cap,top-.403,line(top-.403),u(top-.403),.784,9,3,0x445f76)
  fill(u(cap),56,cap,11.083,u(11.083),56.221)
  // Both end fascias flare out slightly as they rise to the roof.
  const end=y=>56+.194*(y-cap)
  wells(2.499,53.419,11.083,17.66,7,.249,1.88)
  fill(u(11.083),2.499,11.083,17.66,u(17.66),2.499+.249*(17.66-11.083))
  fill(53.419,end(11.083),11.083,17.66,53.419+.249*(17.66-11.083),end(17.66))
  fill(u(17.66),end(17.66),17.66,top,u(top),end(top))
  for(let y of [4.585,6.248])b.cub(g,27.119,y,2.105,57.212,.153,.617,0xbfc1be,M.panel)
  b.cub(g,27.829,9.967,.905,56.29,.141,2.16,alloy,M.metal)
  castLetter(b,g,52.13,19.322,1.982,8.473,1.983,.195,'体育馆',0x2f5579,0x293846,{size:81,bold:850,space:.13})
  site.block(...g(28,.54),56,1.098,g.a,'wall',3.31)

  // Fold the narrow upper transom down beside the large one. Terminate
  // the projecting stone fin above head height at the stair landing.
  const edge=y=>-56.16-.236*(y-base),t=15.911,T=16.652
  const slot=y=>line(y)-2.224
  fill(edge(base),slot(base),base,t,edge(t),slot(t))
  sash(edge(t),slot(t)+.774,t,T,edge(T),slot(T)+.774,.838,1,37,0x445b72)
  fill(edge(T),line(T),T,top,edge(top),line(top))
  fill(post(4.55),slot(4.55),4.55,base,post(base),slot(base),1.88,white,-2.462)
  sash(slot(4.55),slot(4.55)+.774,4.55,t,slot(t),slot(t)+.774,.838,9,1,0x435a6a)
  fill(slot(4.55)+.774,line(4.55),4.55,T,slot(T)+.774,line(T))
  fill(post(4.55),line(4.55),4.55,base,post(base),line(base),.273,trim,-2.464)
  fill(-2.064,-.692,-.146,4.555,-2.215,-.692,1.929,white,-1.11)
  fill(-2.079,-.684,3.196,4.551,post(4.551),-.684,1.773,white,-1.116)
  site.block(...g(-.546,.898),3.162,1.937,g.a,'wall',12.839)
  site.block(...g(-3.937,.571),3.991,2.476,g.a,'canopy',15.784,4.138)
  // The beam over the open landing reads through the central void.
  b.cub(g,-16.847,12.858,.648,15.891,.153,2.405,trim,M.soffit)
  for(let j=0;j<4;j++)b.cub(g,-23.31+4.212*j,12.76,.914,1.46,.057,.148,0xffebcd,M.light)
}
