import {M} from './mesh.js'
import {activities as f} from './blocks.js'
import {place} from './details.js'
import {solid} from './architecture.js'
import {acUnit} from './facade.js'
import {curtain,alloy,shades} from './route-facade.js'
import {tile,band,frame,glass,fence,vent,tower,trimRoof} from './activity-parts.js'
import {escapeStair} from './activity-stair.js'

const quarter=Math.PI/2,clay=0x99544a

function screenedWindow(b,g){
  b.cub(g,0,1.312,.096,3.832,2.606,.214,0x434c56,M.panel)
  curtain(b,g,0,.085,.206,3.714,2.438,4,[1.787],0x56707e,frame)
  shades(b,g,0,.253,.414,3.774,9,.245,.212,alloy)
  for(let s of [-1,1])b.cub(g,s*1.903,1.301,.472,.067,2.711,.195,0x818888,M.metal)
}

function west(ctx){
  const {site,b}=ctx,q=f.sub(-5.877,28.094,-quarter)
  solid(ctx,q.sub(0,-9.81),7.966,19.624,17.116,tile,M.smallTile)
  trimRoof(b,q.sub(0,-9.81),8.019,19.632,17.094)
  tower(ctx,q.sub(-1.837,0),17.342)
  for(let j=0;j<3;j++){
    const y=.942+j*4.489
    curtain(b,q,1.804,y,.143,3.269,3.047,3,[2.164],glass,frame)
    if(!j)vent(ctx,q.sub(1.784,.29),3.169,.731,1.458)
    if(j)fence(ctx,q.sub(1.823,.57),3.41,y-.056)
    b.cub(q,1.934,y-.117,.242,4.014,.32,.767,tile,M.smallTile)
  }
  for(let y of [6.019,7.264,12.813,14.139])b.cub(q,0,y,.058,8.126,.149,.144,band,M.smallTile)
  const side=f.sub(3.932,32.082)
  for(let j=0;j<5;j++){
    const u=(j-2)*3.813
    for(let k=0;k<4;k++)place(ctx,'club:screens',side.sub(u,0),.806+k*4.169,screenedWindow,163)
    if(j===4)continue
    place(ctx,'ac',side.sub(u+.926,.797),.328,acUnit,99)
    site.block(...side(u+.926,.767),1.323,.773,side.a,'prop',1.129)
  }
  for(let y of [5.047,9.29,13.473,16.352])b.cub(side,0,y,.494,19.793,.511,.446,0x737a7c,M.metal)
  for(let i=0;i<6;i++){
    const t=side.sub((i-2.5)*3.813,0)
    b.cub(t,0,8.443,.283,.183,17.193,.618,band,M.panel)
  }
  b.cub(side,0,4.284,.735,19.767,.638,1.719,tile,M.smallTile)
  site.block(...side(0,.313),19.633,.593,f.a,'wall',17.342)
}

function brickBay(b,g){
  b.cub(g,0,1.721,.049,4.208,3.588,.187,clay,M.smallTile)
  curtain(b,g,0,.404,.196,3.931,3.124,4,[.53,2.202],0x536772,frame)
  b.cub(g,0,.369,.259,3.984,.143,.224,0xb7bab8,M.granite)
  for(let d of [-1,1]){
    b.cub(g,d*2.041,1.812,.193,.122,3.688,.198,0x8b4338,M.smallTile)
    b.cub(g,d*1.337,1.833,.259,.037,2.654,.056,alloy,M.metal)
  }
}

function south(ctx){
  const {b,site}=ctx
  const wing=f.sub(33.114,33.441)
  solid(ctx,wing,38.77,18.551,17.383,clay,M.smallTile)
  trimRoof(b,wing,38.793,18.577,17.376)
  const g=f.sub(33.114,42.719)
  // The open rails project over the crimson ground floor. Red returns
  // and the square tiled end piers frame alternating deep bays.
  for(let i=0;i<9;i++){
    const t=g.sub((i-4)*4.228,0)
    for(let k=0;k<4;k++)place(ctx,'club:brick',t,k*4.529,brickBay,196)
    if(i%4===1||i===7){
      place(ctx,'ac',t.sub(-.94,.711),.291,acUnit,104)
      site.block(...t(-.94,.714),1.336,.77,t.a,'prop',1.171)
    }
  }
  for(let x of [-19.204,-8.51,8.493,19.063]){
    const p=g.sub(x,.576)
    b.cub(p,0,8.681,.833,.739,17.652,.924,tile,M.smallTile)
    site.block(...p(0,.833),.744,.936,g.a,'column',17.621)
    b.post(...p(-.329,1.343),.01,17.782,.067,band,8,.067,M.metal)
  }
  for(let i=1;i<=4;i++){
    const y=i*4.528-.044
    b.cub(g,0,y-.419,1.173,39.217,.837,2.724,tile,M.smallTile)
    b.cub(g,0,y-.771,1.245,39.19,.174,2.729,band,M.soffit)
    for(let k=0;k<6;k++){
      const u=(k-2.5)*6.466
      b.post(...g(u,2.127),y-4.587,y-.804,.22,0xcacbca,18,.232,M.panel)
      if(i===1)site.pole(...g(u,2.127),.237,'column',17.763)
      b.post(...g(u-1.629,1.394),y-.907,y-.871,.196,0xffe8ba,10,.191,M.light)
    }
    if(i!==4)fence(ctx,g.sub(.108,2.432),38.229,y+.014)
    else b.cub(g,0,y-.413,2.259,39.317,.959,.724,tile,M.smallTile)
  }
  site.block(...g(0,1.246),39.22,2.725,g.a,'canopy',18.45,3.571)
  const lobby=g.sub(0,.257)
  curtain(b,lobby,0,-.042,.046,6.122,3.737,6,[2.674],0x344a55,frame)
  for(let u of [-2.052,-.098,2.038]){
    for(let s of [-1,1])b.cub(lobby,u+s*.115,1.372,.203,.061,.814,.143,alloy,M.metal)
  }
  b.cub(lobby,0,.061,.731,6.644,.206,1.541,0xc6c7c3,M.granite)
  site.platform(...lobby(0,.737),6.648,1.547,lobby.a,.164)
  b.cub(lobby,0,-.011,2.693,5.439,.084,2.338,0x994043,M.canvas)
  site.platform(...lobby(0,2.699),5.442,2.328,lobby.a,.032)
  for(let s of [-1,1])b.cub(lobby,s*2.681,.039,2.695,.052,.011,2.32,0xd9aa6c,M.paint)
  b.cub(g,0,.231,.07,38.609,.56,.146,0x733733,M.smallTile)
  for(let j=0;j<4;j++){
    const y=.98+4.554*j
    curtain(b,f.sub(32.974,24.163,Math.PI),0,y,.071,37.21,2.748,24,[1.885],glass,frame)
    curtain(b,f.sub(13.725,28.351,-quarter),0,y,.135,6.993,2.621,5,[1.841],glass,frame)
  }
}

export function clubSouth(ctx){
  west(ctx)
  south(ctx)
  escapeStair(ctx)
}
