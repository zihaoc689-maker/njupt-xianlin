import {M} from './mesh.js'
import {rng} from './math.js'
import {chain} from './route-profile.js'

// Only a few seconds show the far side of the city road. Match the massing,
// setback, shop colours and balcony rhythm without guessing business names.
const cream=0xe4d4ba,tan=0xcab494,glass=0x50575b,bronze=0x88694b
function shops(b,f){
  const paint=[0x338779,0x903930,0x16877c,0xb58045,0x554745,0xb64e31]
  for(let i=0;i<6;i++){
    const x=(i-2.5)*3.364
    b.cub(f,x,1.567,.106,3.141,3.218,.232,glass,M.metal)
    b.face(f,x,1.429,.249,2.922,2.882,0x526266,M.glass,3,1)
    b.cub(f,x,3.498,.241,3.244,.939,.468,paint[i],M.panel)
    b.cub(f,x,2.936,.485,3.236,.089,1.086,cream,M.metal)
    b.cub(f,x,2.846,.823,2.351,.06,.074,0xffdfa5,M.light)
    for(let s of [-1,1])b.cub(f,x+.521*s,1.443,.289,.049,2.857,.053,bronze,M.metal)
    for(let k=0;k<5;k++){
      const u=x+(k-2)*.377
      b.cub(f,u,3.556,.488,.277,.297,.041,0xe8e3c8,M.metal)
      b.cub(f,u,3.499,.521,.136,.124,.031,paint[i])
    }
    if(i===1||i===4){
      b.cub(f,x,8.32,.087,3.18,7.966,.232,0xa79883,M.rock)
      b.face(f,x,8.357,.217,2.795,7.314,glass,M.curtain,2,2)
      for(let s of [-1,1])b.cub(f,x+s*1.609,8.68,.43,.363,8.97,.924,cream,M.limestone)
      b.cub(f,x,8.549,.274,3.22,.578,.404,tan,M.limestone)
    }else{
      for(let j=0;j<2;j++){
        b.cub(f,x,6.442+j*3.641,.084,1.576,2.633,.204,0xa89a89,M.rock)
        b.face(f,x,6.528+j*3.641,.211,1.378,2.332,glass,M.window,1,1)
        b.cub(f,x,5.126+j*3.641,.255,1.752,.206,.557,cream,M.granite)
      }
    }
  }
  for(let [h,w] of [[4.072,.229],[12.873,.439],[13.33,.224]])b.cub(f,0,h,.077,20.415,w,1.009,cream,M.limestone)
}
function residence(b,f){
  b.cub(f,0,18.612,-6.815,20.223,10.867,13.63,0xd5b38a,M.clad)
  for(let side of [-1,1]){
    const h=f.sub(10.111*side,-6.806,side*Math.PI/2)
    b.face(h,0,18.676,.068,11.422,9.291,0x676150,M.window,4,3)
    b.cub(h,3*side,20.157,.115,4.822,6.414,.287,0xc89867,M.wall)
  }
  for(let i=-2;i<=2;i++){
    const x=i*3.751
    b.face(f,x,18.49,.041,3.296,9.694,0x5f6265,M.window,2,3)
    for(let j=0;j<3;j++){
      const y=13.751+j*3.325
      b.cub(f,x,y,.537,3.646,.233,1.492,cream,M.granite)
      b.cub(f,x,y+.584,1.113,3.519,.726,.186,0x746457,M.metal)
      b.cub(f,x,y+.995,1.134,3.53,.078,.237,0x423f37,M.metal)
    }
    b.cub(f,x+1.839,18.657,.481,.34,10.741,1.578,cream,M.clad)
  }
  for(let [y,w] of [[23.666,21.063],[24.16,21.578]])b.cub(f,0,y,-6.442,w,.293,16.111,cream,M.clad)
  b.cub(f,0,24.429,-6.419,21.519,.301,15.972,0x775241,M.roof)
  b.cub(f,-4.26,25.196,-6.836,5.681,1.552,6.63,tan,M.clad)
}
export function eastFrontage(b,ctx,reserve){
  const {site}=ctx,road=site.outside[2],axis=chain(road.path),r=rng(5561)
  const start=axis.project(...site.approaches.find(q=>q.from===site.eastGate.main).path[1])
  const city=axis(start)
  for(let i=-2;i<=1;i++){
    const f=city.sub(-7.551+i*20.36,-30.882+(i===-1?1.082:0))
    const face=f.sub(0,7.37)
    reserve(...f(),21)
    site.blocksBeyond.push({f,w:20.31,d:14.74})
    b.cub(f,0,6.515,0,20.31,13.392,14.74,i%2?tan:0xd9c09e,M.limestone)
    b.cub(f,0,13.212,0,20.43,.424,14.967,cream,M.clad)
    for(let s of [-1,1])b.face(f.sub(10.16*s,0,s*Math.PI/2),0,6.399,.038,13.321,10.029,0x675947,M.window,4,3)
    shops(b,face)
    if(i!==0)residence(b,face.sub(0,-1.455))
    b.cub(face,0,-.149,6.099,20.346,.172,13.163,0xb4a894,M.paving)
  }
  for(let i=-8;i<=8;i++){
    const g=axis(start+i*7.133,-13.571)
    if(i===-2||i===-1||i===0)continue
    ctx.forest.push({x:g.x,z:g.z,y:-.084,s:r(.84,1.138),a:r(0,6.283),sy:r(.779,1.151),species:'camphor'})
  }
  for(let i=-1;i<=1;i++){
    const g=axis(start+i*36.456+7.356,-11.687)
    b.post(...g(),-.137,9.848,.146,0xb9babc,9,.068,M.metal)
    b.cub(g,0,9.356,1.344,.088,.09,2.844,0xb2b4ae,M.metal)
    b.cub(g,0,9.436,2.82,.342,.148,1.043,0x848885,M.metal)
    b.cub(g,0,9.344,2.821,.309,.066,.911,0xffefc7,M.light)
  }
}
