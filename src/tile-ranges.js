// Fixed scenery is emitted in coherent runs (one set of railings, one
// facade, one strip of road). Bound runs once, while loading. The visible
// interval can then shrink from either end with no index uploads and no
// extra draws. Leave every triangle between the first and last intact,
// including the original ordering of adjacent coplanar markings.
const stride=3*96
export function tileRanges(mesh){
  const geo=mesh.geometry,index=geo.index.array,pos=geo.attributes.position.array
  if(index.length<stride*2||mesh.material.transparent)return
  const bounds=new Float32Array(4*Math.ceil(index.length/stride))
  for(let offset=0,k=0;offset<index.length;offset+=stride,k+=4){
    let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity
    const end=Math.min(index.length,offset+stride)
    for(let i=offset;i<end;i++){
      const j=3*index[i],x=pos[j],y=pos[j+1],z=pos[j+2]
      if(x<x0)x0=x
      if(x>x1)x1=x
      if(y<y0)y0=y
      if(y>y1)y1=y
      if(z<z0)z0=z
      if(z>z1)z1=z
    }
    bounds[k]=(x0+x1)/2
    bounds[k+1]=(y0+y1)/2
    bounds[k+2]=(z0+z1)/2
    bounds[k+3]=Math.sqrt((x1-x0)**2+(y1-y0)**2+(z1-z0)**2)/2
  }
  const ranges={bounds,first:0,length:index.length,lightStart:0,lightCount:index.length}
  if(mesh.castShadow){
    mesh.onBeforeShadow=()=>geo.setDrawRange(ranges.lightStart,ranges.lightCount)
    mesh.onAfterShadow=()=>geo.setDrawRange(ranges.first,ranges.length)
  }
  return ranges
}

// Once the two ends are known, testing any inner blocks is redundant.
function trim(r,test,count,shadow){
  const b=r.bounds
  let i=0,j=b.length-4
  if(!test)j=-4
  while(i<=j&&!test(b[i],b[i+1],b[i+2],b[i+3]))i+=4
  while(j>i&&!test(b[j],b[j+1],b[j+2],b[j+3]))j-=4
  const first=i>j?0:i*stride/4
  const length=i>j?0:Math.min(count,(j+4)*stride/4)-first
  if(shadow){r.lightStart=first;r.lightCount=length}
  else{r.first=first;r.length=length}
}

export function selectRange({mesh,ranges:r},visible,lit){
  const geo=mesh.geometry,count=geo.index.count
  trim(r,visible,count,false)
  trim(r,lit,count,true)
  mesh.castShadow=r.lightCount>0
  mesh.visible=mesh.castShadow||r.length>0
  geo.setDrawRange(r.first,r.length)
}
