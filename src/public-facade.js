import {M} from './mesh.js'
import {place} from './details.js'
import {castLetter} from './lettering.js'
import {kai,iron,cream,solid} from './architecture.js'
import {theatreBed,theatreBanners} from './theatre-banners.js'
import {stageEntry} from './blocks.js'
import {audience} from './stage.js'
import {stoneSteps} from './route-facade.js'

const blue=0x386883,black=0x2b4756,anodized=0x447690,offwhite=0xe4e6e0,silver=0xa9b6b8
const point=(f,x,y,z)=>{let [u,v]=f(x,z);return [u,y,v]}
// A continuous glazed wall with structural mullions, spandrels, vents and
// independently fitted entrance leaves. Origin at the finished wall plane.
function pull(b){
  for(let s of [-1,1]){
    b.post(s*.112,.108,.96,1.759,.024,0xe1e4dd,8,.024,M.metal)
    for(let y of [1.054,1.661])b.rod([s*.112,y,0],[s*.112,y,.104],.021,iron,7,.022,M.metal)
  }
}
export function glazing(ctx,f,w,y,h,N=12,rows=4,doors=0,col=blue,bar=black){
  const {b}=ctx,n=N/2,step=w/N
  b.cub(f,0,y+h/2,-.131,w+.086,h+.085,.286,black,M.panel)
  b.face(f,0,y+h/2,.024,w,h,col,M.glass,N,rows)
  for(let j=-n;j<=n;j++){
    const u=step*j
    b.cub(f,u,y+h*.5,.069,j%4===0?.109:.061,h,.116,bar,M.metal)
    if(j%4===0)b.cub(f,u,y+h*.5,.146,.043,h,.038,silver,M.metal)
    if(j<n&&Math.abs(j+.5)<doors){
      b.cub(f,u+step*.5,y+.182,.108,step-.066,.257,.065,silver,M.metal)
      b.cub(f,u+step*.5,y+1.036,.112,step-.055,.064,.047,0xcfe0d5,M.panel)
      if((n+j)%2===1)place(ctx,'door-pull',f.sub(u,.131),y,pull,58)
    }
  }
  for(let k=0;k<=rows;k++)b.cub(f,0,y+k*h/rows,.066,w+.107,k===0?.136:.062,.157,bar,M.metal)
  if(doors){
    b.cub(f,0,y+Math.min(h-.067,2.786),.131,step*doors*2+.172,.126,.104,silver,M.metal)
    b.cub(f,0,y+Math.min(h-.27,2.445),.107,step*doors*2-.137,.036,.084,offwhite,M.metal)
    b.cub(f,0,y+.074,.164,doors*step*2,.105,.249,0xb3b6ad,M.metal)
  }
}
export function visor(ctx,f,y,w,d,ribs,metal=anodized){
  const {b,site}=ctx
  for(let i=0;i<=ribs;i++){
    const x=w*(i/ribs-.5)
    b.cub(f,x,y,d*.5,.079,.144,d,metal,M.metal)
    b.cub(f,x,y+.083,d*.5,.124,.045,d,metal,M.metal)
    if(i<ribs){
      ctx.clear.cub(f,x+w/(2*ribs),y+.088,d*.5,w/ribs-.069,.051,d-.056,0x7daac5,M.clear)
      if(i%2===0)b.cub(f,x+w/(2*ribs),y-.037,d*.231,.807,.083,.119,0xffdf9c,M.light)
    }
    if(i%3===1){
      b.rod(point(f,x,y+.119,d-.276),point(f,x,y+d*.662,.066),.052,metal,8,.052,M.metal)
      b.cub(f,x,y+d*.662,.18,.217,.357,.431,iron,M.metal)
      b.cub(f,x,y+.114,d-.255,.131,.231,.216,silver,M.metal)
    }
  }
  for(let i=1;i<=3;i++)b.cub(f,0,y,d*i*.25,w,.082,.041,silver,M.metal)
  b.cub(f,0,y+.031,d,w+.184,.188,.146,metal,M.metal)
  b.cub(f,0,y+.055,d+.086,w+.174,.036,.036,silver,M.metal)
  site.block(...f(0,d*.5),w,d,f.a,'canopy',y+.164,y-.104)
}
export function theatreFront(ctx,g){
  const {b,site}=ctx,f=g.sub(0,13.2)
  // White tiled drum, two open terraces, scarlet columns and projecting
  // blue-grey glazed canopy of the renovated performance space.
  for(let s of [-1,1]){
    const w=(54.1-17.11)*.5+s*7.186
    solid(ctx,g.sub(s*(54.1-w)*.5,8.97),w,8.46,18.911,offwhite)
  }
  solid(ctx,stageEntry.sub(0,-4.23),17.11,8.46,6.327,offwhite,M.slate,12.584,'ceiling')
  audience(ctx,stageEntry)
  b.cub(g,0,17.674,0,66.54,2.17,24.512,0xbfc4c1,M.slate)
  b.cub(g,0,18.869,0,67.18,.322,24.821,offwhite,M.panel)
  b.cub(g,0,19.156,-3.371,43.422,.381,15.616,0xb26c62,M.panel)
  b.cub(g,0,19.168,0,62.81,.264,21.56,0xacb3b7,M.panel)
  b.cub(f,0,17.719,1.716,54.82,2.54,3.837,offwhite,M.slate)
  b.cub(f,0,19.067,1.721,54.918,.221,3.904,silver,M.metal)
  b.cub(f,0,16.431,1.896,54.426,.114,3.186,0x858e92,M.metal)
  b.cub(f,-21.244,8.341,1.629,10.762,16.732,3.551,offwhite,M.smallTile)
  b.cub(f,24.78,8.276,1.577,4.566,16.763,3.521,offwhite,M.smallTile)
  b.cub(f,-25.884,8.457,3.47,1.134,16.081,.148,black,M.metal)
  glazing(ctx,f.sub(-25.884,3.558),1.054,.161,16.271,2,10)
  for(let y of [5.842,6.401,10.983,11.478,16.21]){
    b.cub(f,-20.429,y,3.412,8.998,.129,.069,0xb0b9be,M.panel)
    b.cub(f,24.78,y,3.331,4.627,.143,.083,0xb0b9be,M.panel)
  }
  castLetter(b,f,-20.357,10.302,3.634,2.059,11.52,.201,'安恒青春剧场',0xe6b84f,0x96713b,{font:kai,size:76,vert:true,bold:600,space:.186},M.gilded)
  site.block(...f(-21.244,1.744),10.78,3.501,f.a,'wall',16.71)
  site.block(...f(24.78,1.665),4.568,3.382,f.a,'wall',16.45)
  glazing(ctx,stageEntry.sub(0,.168),17.111,4.829,11.509,12,7,0,0x2a536c,anodized)
  for(let s of [-1,1]){
    glazing(ctx,stageEntry.sub(s*5.706,.168),5.699,1.527,3.287,4,2,2,0x2a536c,anodized)
    site.block(...stageEntry(5.706*s,.052),5.704,.314,f.a,'wall',5.061)
  }
  site.block(...stageEntry(0,.06),5.714,.278,f.a,'canopy',12.712,4.821)
  b.cub(f,2.914,8.184,1.099,3.189,16.677,2.472,cream,M.slate)
  b.cub(f,13.472,5.921,1.173,18.211,.901,2.891,offwhite,M.slate)
  b.cub(f,13.527,11.566,1.227,18.307,1.041,3.185,offwhite,M.slate)
  glazing(ctx,f.sub(13.456,1.741),17.875,6.401,4.512,12,3,0,0x46758c,anodized)
  glazing(ctx,f.sub(13.476,.162),17.98,11.872,4.482,12,3,0,0x3c697d,silver)
  for(const u of [5.311,12.87,20.432]){
    b.post(...f(u,1.928),12.053,16.404,.492,0xbb3439,18,.492,M.panel)
    for(const y of [12.406,16.212])b.post(...f(u,1.928),y,y+.115,.516,silver,18,.516,M.metal)
  }
  for(let k=0;k<5;k++)b.cub(f,13.434,12.312+k*.221,2.597,18.411,.041,.041,silver,M.metal)
  for(let j=-7;j<=7;j++)b.cub(f,13.43+j*1.262,12.649,2.597,.052,1.225,.062,iron,M.metal)
  b.cub(f,13.46,2.793,.825,18.212,5.891,1.731,offwhite,M.smallTile)
  glazing(ctx,f.sub(20.85,1.912),4.126,.364,4.947,4,3,0,0x526578,silver)
  site.block(...f(11.926,.926),21.16,1.861,f.a,'wall',16.56)
  visor(ctx,f.sub(-7.032,.296),5.37,16.891,4.083,11)
  b.cub(f,-6.178,.725,2.301,19.527,1.601,4.556,0xbcb8ad,M.rock)
  site.platform(...f(-6.178,2.301),19.527,4.556,f.a,1.526)
  for(let i=-6;i<=6;i++)for(let k=0;k<3;k++)b.cub(f,-6.178+i*1.449,1.53,.831+k*1.313,.287,.014,.279,iron,M.panel)
  stoneSteps(ctx,f.sub(-6.178,6.329),19.527,3.536,1.573,10,-.047,0xa8a5a1)
  for(let i=0;i<10;i++)b.cub(f,-6.178,.1573*(i+1)-.063,8.079-i*.3536,19.29,.025,.074,0x8d9495,M.metal)
  theatreBanners(ctx,f)
  theatreBed(ctx,f.sub(-20.973,4.776),1)
  theatreBed(ctx,f.sub(10.355,5.917),-1)
  site.lights.push({x:f.x,z:f.z,y:5.15,r:12})
}

