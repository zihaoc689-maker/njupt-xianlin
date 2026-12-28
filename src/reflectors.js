import * as T from 'three'
import {TAU,clamp} from './math.js'

// A metre grid stores parameters for ray intersections, not reflected colours.
// Empty = 0. Tree cells share one reconstructed crown centre and radius.
// Building cells encode the nearest outward face, depth, sill and roof.
const sizeX=1280,sizeZ=2048,zeroX=720,zeroZ=1750
const crown={
  gardenPine:[4.12,2.74],plum:[6.04,4.08],platanus:[7.22,4.66],poplar:[9.97,3.23],
  plane:[6.59,4.41],camphor:[6.04,4.08],ginkgo:[7.31,3.16],
  cherry:[4.23,3.11],willow:[5.25,4.42],cedar:[7.18,2.95],wish:[5.79,6.23]
}
const byte=v=>clamp(Math.round(v),0,255)
export function cityReflectors(site){
  const data=new Uint8Array(sizeX*sizeZ*4),weights=new Float32Array(sizeX*sizeZ)
  function raster(x,z,w,d,paint){
    const x0=Math.max(0,Math.floor(x-w)+zeroX),x1=Math.min(sizeX,Math.ceil(x+w)+zeroX)
    const z0=Math.max(0,Math.floor(z-d)+zeroZ),z1=Math.min(sizeZ,Math.ceil(z+d)+zeroZ)
    for(let v=z0;v<z1;v++)for(let u=x0;u<x1;u++)
      paint(u-zeroX+.5-x,v-zeroZ+.5-z,u+sizeX*v)
  }
  for(const {x,z,y,s,sy,species} of site.treeMap){
    const [h,span]=crown[species],rad=Math.min(10.36,span*s)
    const top=byte((y+h*sy)*3.7)
    const cls=species==='cherry'?2:species==='cedar'||species==='ginkgo'||species==='poplar'?1:0
    const code=cls*63+clamp(Math.round(rad*6),1,63),radius=rad*1.31+.93
    raster(x,z,radius,radius,(dx,dz,k)=>{
      const weight=1-(dx*dx+dz*dz)/(radius*radius)
      if(weight<weights[k])return
      weights[k]=weight
      data[k*4]=byte(128-9*dx)
      data[k*4+1]=byte(128-9*dz)
      data[k*4+2]=top
      data[k*4+3]=code
    })
  }
  for(const box of site.footprints){
    const {x,z,c=1,s=0,w=box.radius,d=box.radius}=box
    const height=byte(box.height*3.7),base=byte(box.base*3.7)
    raster(x,z,w*Math.abs(c)+d*Math.abs(s)+.75,d*Math.abs(c)+w*Math.abs(s)+.75,(dx,dz,k)=>{
      const u=dx*c-dz*s,v=dx*s+dz*c
      const a=w-Math.abs(u),b=d-Math.abs(v)
      if(a<-.42||b<-.42)return
      if(data[k*4+3]>=192&&data[k*4]>height)return
      const angle=(box.angle||0)+(a<b?(u<0?Math.PI:0):(v<0?Math.PI*.5:-Math.PI*.5))
      data[k*4]=height
      data[k*4+1]=Math.round(((angle%TAU+TAU)%TAU)/TAU*256)%256
      data[k*4+2]=base
      data[k*4+3]=clamp(194+Math.round(Math.min(a,b)*4),192,255)
    })
  }
  const map=new T.DataTexture(data,sizeX,sizeZ)
  map.needsUpdate=true
  return map
}
