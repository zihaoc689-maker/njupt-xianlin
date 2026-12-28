import {M} from './mesh.js'
import {castLetter} from './lettering.js'
import {kai} from './architecture.js'
import {alloy,curtain,pinboard,point,stoneSteps,whiteTile} from './route-facade.js'

const tile=0xdadcd5,ink=0x35538a,blue=0x647d9f
// Render the physical street network on the freestanding visitor map.
// The board is viewed at very short range from the bike lane.
export function visitorMap(ctx,f,key='campus'){
  const {site,b}=ctx,w=1.312,h=1.946,y=1.36
  const uv=b.atlas.draw('wayfinding:'+key,208,319,(p,w,h)=>{
    const path=(points,fill=false)=>{
      p.beginPath()
      points.forEach(([x,z],i)=>{
        const a=101+.163*(x+88),d=168+.151*(z+746)
        if(i===0)p.moveTo(a,d)
        else p.lineTo(a,d)
      })
      if(fill)p.fill()
      else p.stroke()
    }
    p.fillStyle='#f7f4ef';p.fillRect(0,0,w,h)
    p.fillStyle='#cfdfb3'
    p.beginPath();p.moveTo(25,74);p.lineTo(147,26);p.lineTo(194,101);p.lineTo(160,294);p.lineTo(84,297);p.fill()
    p.strokeStyle='#738683';p.lineWidth=2.2
    for(let r of site.streets)if(r.width>6)path(r.path)
    p.strokeStyle='#fff';p.lineWidth=1.21
    for(let r of site.streets)path(r.path)
    p.fillStyle='#dbbb87'
    for(let o of site.footprints){
      if(o.w+o.d<11||o.base>1)continue
      p.fillRect(101+.163*(o.x-o.w+88),168+.151*(o.z-o.d+746),o.w*.326,o.d*.302)
    }
    p.fillStyle='#c02b4c';p.beginPath();p.arc(101+.163*(f.x+88),168+.151*(f.z+746),4.28,0,Math.PI*2);p.fill()
    p.fillStyle='#4d5178';p.font='bold 13px Microsoft YaHei';p.textAlign='center';p.fillText('仙林校区导览图',w/2,19)
    p.fillStyle='#ab3851';p.fillText('您在这里',w/2,310)
  })
  for(let s of [-1,1]){
    b.cub(f,s*.631,.739,0,.059,1.694,.074,alloy,M.metal)
    b.cub(f,s*.631,.025,0,.092,.131,.544,0x535962,M.metal)
  }
  b.cub(f,0,y,0,w+.071,h+.292,.137,ink,M.panel)
  b.face(f,0,y-.112,.076,w,h,0xffffff,M.sign,1,1,uv)
  b.label(f,-.125,2.337,.08,.847,.124,'南京邮电大学',whiteTile,{size:22})
  site.block(...f(),w+.061,.193,f.a,'prop',2.48)
}

function serviceLamp(ctx,g){
  const {b,site}=ctx,x=g.x,z=g.z
  b.post(x,z,-.176,3.997,.072,blue,10,.051,M.metal)
  b.post(x,z,.071,.294,.119,blue,8)
  b.post(x,z,3.893,4.038,.071,ink,10,.119,M.metal)
  b.post(x,z,4.021,4.487,.081,0xffefd2,12,.325,M.light)
  b.post(x,z,4.472,4.537,.342,blue,14,.351,M.metal)
  b.post(x,z,4.532,4.569,.357,alloy,14,.338,M.metal)
  for(let a=0;a<5;a++){
    const f=g.sub(0,0,a*Math.PI*.4)
    b.rod(point(f,0,4.03,.094),point(f,0,4.471,.325),.018,blue,6)
  }
  site.lights.push({x,z,y:4.344,r:8.22})
  site.southRide.furniture.push(site.pole(x,z,.111,'light',4.576))
}

export function sideCounter(ctx){
  const {b,site}=ctx,{juSouth:at}=site.southRide
  // North face of the western dining wing, seen from the 16 dormitory
  // junction. Work in metres along this face, increasing to the west.
  const h=at(45.44,13.28).sub(0,0,Math.PI)
  site.plaza(...at(42.947,8.06)(),49.28,10.83,h.a,'stone')
  for(let i=0;i<8;i++){
    const u=5.16*(i-3.5)
    b.cub(h,u,6.761,.168,5.159,13.671,.351,tile,M.mosaic)
    b.cub(h,u,.394,.427,5.14,1.01,.561,0xaeafa9,M.concrete)
    for(let k=0;k<3;k++){
      if(!k&&i>=5&&i<=6)continue
      const y=.837+k*4.366
      curtain(b,h,u,y,.386,4.311,3.613,4,[1.056,2.894],0x81929e,blue,.059)
      b.cub(h,u,y-.092,.519,4.528,.171,.689,tile,M.mosaic)
      b.cub(h,u,y+3.716,.558,4.611,.234,.708,tile,M.mosaic)
    }
    b.cub(h,u,8.955,.34,5.153,.516,.733,0xc8ccc8,M.mosaic)
  }
  for(let j=-4;j<=4;j++){
    const x=5.16*j
    b.cub(h,x,6.911,.413,.717,14.024,1.056,0xe5e6dd,M.mosaic)
    b.cub(h,x,.176,.417,.731,.532,1.069,0xb4b8ad,M.concrete)
    site.block(...h(x,.518),.815,.929,h.a,'column',13.949)
  }
  b.cub(h,0,13.944,.412,42.516,.547,1.713,whiteTile,M.mosaic)
  b.cub(h,0,14.284,.521,42.747,.178,1.88,alloy,M.metal)
  const door=h.sub(11.343,1.002)
  for(let s of [-1,1]){
    const u=3.766*s
    curtain(b,door,u,.916,.012,2.777,3.362,3,[1.847,2.799],0x869097,blue,.054)
    b.cub(door,u,.424,-.279,2.764,1.02,.663,tile,M.mosaic)
    b.cub(door,2.289*s,2.551,-.146,.312,5.253,.581,whiteTile,M.mosaic)
    b.cub(door,2.289*s,2.433,.163,.144,.498,.039,ink,M.panel)
    b.cub(door,2.289*s,1.793,.163,.144,.656,.037,0xf3ecd3,M.panel)
  }
  for(let j=0;j<6;j++){
    const u=(j-2.5)*.694
    b.cub(door,u,1.653,.016,.689,2.829,.138,0xece9e3,M.matte)
    b.cub(door,u,2.029,.096,.289,.607,.024,0x415061,M.metal)
    b.face(door,u,2.029,.115,.216,.501,0x4b5660,M.curtain)
    b.cub(door,u,.304,.123,.675,.131,.049,0x979289,M.metal)
    b.cub(door,u+.297,1.283,.123,.033,.288,.049,alloy,M.metal)
  }
  b.cub(door,0,3.729,.05,4.259,1.337,.205,0xf9f7e8,M.panel)
  b.label(door,0,3.981,.164,3.091,.443,'南邮二食堂',ink,{size:48})
  b.label(door,0,3.441,.164,2.43,.375,'欢迎您',ink,{size:44})
  b.cub(door,0,4.672,1.471,6.857,.474,3.391,tile,M.mosaic)
  b.cub(door,0,4.942,3.066,6.966,.184,.435,whiteTile,M.granite)
  b.cub(door,0,4.568,3.085,6.811,.274,.236,0xf3efd9,M.light)
  castLetter(b,door,0,5.411,3.122,4.524,.764,.094,'第二食堂',whiteTile,0x777a7a,{font:kai,size:58})
  stoneSteps(ctx,door.sub(0,.831),5.285,1.364,.295,3)
  site.block(...door(0,-.333),10.379,1.022,door.a,'wall',4.52)
  site.block(...door(0,1.469),6.866,3.397,door.a,'canopy',5.163,4.386)
  for(let x of [-19.895,19.971]){
    b.post(...h(x,.891),-.072,13.787,.065,0x944246,10,.065,M.metal)
    b.rod(point(h,x,.435,.886),point(h,x-2.173,.435,.887),.066,0x944246,10)
  }
  const panel=at(42.631,10.414).sub(0,0,-2.281)
  pinboard(b,panel,0,1.545,0,2.849,1.184,5,2)
  for(let s of [-1,1])b.cub(panel,1.394*s,1.061,0,.081,2.33,.104,alloy,M.metal)
  site.block(...panel(),2.872,.148,panel.a,'prop',2.231)
  visitorMap(ctx,at(24.34,6.25).sub(0,0,-1.897),'two')
  for(const [x,v] of [[23.29,7.135],[45.45,7.213],[63.974,6.296]])serviceLamp(ctx,at(x,v))
}
