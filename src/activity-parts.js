import {M} from './mesh.js'
import {point,curtain} from './route-facade.js'
import {place} from './details.js'

export const tile=0xeeeeeb, band=0xc5c8c8, frame=0x727f87, glass=0x526573, dark=0x3b454c
const steel=0xbac0c2

// Five thin stainless rails run all the way through the concrete uprights.
export function fence(ctx,g,w,y,h=1.159,collision=false){
  const {b,site}=ctx,n=Math.ceil(w/1.356)
  for(let i=0;i<=n;i++){
    const u=w*(i/n-.5)
    b.cub(g,u,y+h*.5,0,.047,h,.047,steel,M.metal)
    b.cub(g,u,y+.028,0,.106,.054,.103,frame,M.metal)
  }
  for(let j=1;j<=5;j++){
    const r=j===5?.047:.024,h1=y+h*j/5
    b.rod(point(g,-w/2,h1,0),point(g,w/2,h1,0),r,steel,8,r,M.metal)
  }
  if(collision)site.block(...g(),w+.046,.086,g.a,'rail',y+h+.053,y-.096)
}

function grille(b,g){
  b.cub(g,0,0,-.036,.958,.992,.096,dark,M.panel)
  for(let s of [-1,1]){
    b.cub(g,s*.483,0,.041,.034,1.017,.108,frame,M.metal)
    b.cub(g,0,s*.479,.059,.964,.051,.094,steel,M.metal)
  }
  for(let j=0;j<9;j++)b.cub(g,0,(j-4)*.104,.061,.936,.059,.102,0x939c9f,M.metal)
}
export function vent(ctx,g,w,h,y){
  const n=Math.max(1,Math.round(w/1.368))
  for(let i=0;i<n;i++)place(ctx,'club:vent',g.sub((i+.5-n/2)*w/n,0),y,grille,123,w/n,h,1)
}
export function tower(ctx,g,height=17.3){
  const {b,site}=ctx
  b.cub(g,0,height/2,.42,3.43,height,.878,band,M.metal)
  site.block(...g(0,.436),3.461,.927,g.a,'wall',height+.225)
  for(const s of [-1,1]){
    curtain(b,g.sub(s*1.718,0,s*1.571),-.443*s,.644,.02,.896,height-.647,1,[2.266,4.771,7.014,9.224,11.501,13.912],glass,steel)
    b.cub(g,s*1.69,height*.504,.944,.127,height,.248,steel,M.metal)
  }
  const marks=[]
  for(let y=.122;y<height-3.056;y+=2.319)marks.push(y)
  curtain(b,g,0,.726,.909,3.289,height-.812,4,marks,0x728596,steel,.063)
  for(let y=4.582;y<height-.649;y+=4.612)b.cub(g,0,y,.983,3.514,.259,.251,frame,M.metal)
  b.cub(g,0,.286,.887,3.531,.899,.286,band,M.smallTile)
  b.cub(g,0,height,.476,3.526,.214,1.059,tile,M.panel)
}

export function trimRoof(b,g,w,d,y){
  b.cub(g,0,y+.044,0,w+.145,.115,d+.131,0xb5b8b6,M.roof)
  for(let s of [-1,1]){
    b.cub(g,s*(w/2-.101),y+.297,0,.347,.606,d+.141,tile,M.smallTile)
    b.cub(g,0,y+.297,s*(d/2-.117),w+.151,.606,.365,tile,M.smallTile)
    b.cub(g,s*(w/2-.101),y+.648,0,.445,.116,d+.254,0xbbbdbf,M.granite)
    b.cub(g,0,y+.648,s*(d/2-.117),w+.254,.116,.454,0xbbbdbf,M.granite)
  }
}
