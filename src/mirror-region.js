import {Frustum,Matrix4} from 'three'

// Clip in homogeneous coordinates before dividing by w. A lake surrounding
// the camera can have almost all its vertices behind the near plane, even
// when just a small corner of the water is actually visible.
function slice(input,out,count,a,b,offset){
  let n=0,j=count-3
  let x=input[j],y=input[j+1],w=input[j+2],d=a*x+b*y+w-offset
  for(let i=0;i<count;i+=3){
    const u=input[i],v=input[i+1],s=input[i+2],e=a*u+b*v+s-offset
    if((e>=0)!==(d>=0)){
      const t=d/(d-e)
      out[n++]=x+t*(u-x)
      out[n++]=y+t*(v-y)
      out[n++]=w+t*(s-w)
    }
    if(e>=0){out[n++]=u;out[n++]=v;out[n++]=s}
    x=u;y=v;w=s;d=e
  }
  return n
}

export function mirrorRegion(mirror,padX,padY){
  const {position}=mirror.geometry.attributes,indices=mirror.geometry.index.array
  const target=mirror.getRenderTarget()
  const vertices=new Float64Array(3*position.count),flags=new Uint8Array(position.count)
  // A convex triangle gains at most one vertex per clipping plane.
  const a=new Float64Array(24),b=new Float64Array(24)
  const clip=new Matrix4(),crop=new Matrix4(),frustum=new Frustum()
  mirror.updateMatrixWorld()
  return camera=>{
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse).multiply(mirror.matrixWorld)
    const m=clip.elements,near=camera.near
    let left=1,right=-1,top=-1,bottom=1
    for(let i=0;i<position.count;i++){
      const u=position.getX(i),v=position.getY(i)
      // Reflector reverses the horizontal axis of a horizontal mirror.
      const x=vertices[i*3]=-(m[0]*u+m[4]*v+m[12])
      const y=vertices[i*3+1]=m[1]*u+m[5]*v+m[13]
      const w=vertices[i*3+2]=m[3]*u+m[7]*v+m[15]
      flags[i]=(x< -w?1:0)|(x>w?2:0)|(y< -w?4:0)|(y>w?8:0)|(w<near?16:0)
    }
    for(let i=0;i<indices.length;i+=3){
      const p=flags[indices[i]],q=flags[indices[i+1]],r=flags[indices[i+2]]
      if(p&q&r)continue
      for(let j=0;j<3;j++){
        const k=indices[i+j]*3
        a[j*3]=vertices[k];a[j*3+1]=vertices[k+1];a[j*3+2]=vertices[k+2]
      }
      let n=9,poly=a
      if(p|q|r){
        n=slice(a,b,n,0,0,near)
        if(n)n=slice(b,a,n,1,0,0)
        if(n)n=slice(a,b,n,-1,0,0)
        if(n)n=slice(b,a,n,0,1,0)
        if(n)n=slice(a,b,n,0,-1,0)
        poly=b
      }
      for(let j=0;j<n;j+=3){
        const x=poly[j]/poly[j+2],y=poly[j+1]/poly[j+2]
        left=Math.min(left,x);right=Math.max(right,x)
        bottom=Math.min(bottom,y);top=Math.max(top,y)
      }
    }
    if(left>right||bottom>top)return null
    const w=target.width,h=target.height
    const x=Math.max(0,Math.floor((.5+left*.5-padX)*w))
    const y=Math.max(0,Math.floor((.5+bottom*.5-padY)*h))
    const end=Math.min(w,Math.ceil((.5+right*.5+padX)*w))
    const upper=Math.min(h,Math.ceil((.5+top*.5+padY)*h))
    target.scissorTest=true
    target.scissor.set(x,y,end-x,upper-y)
    // The scissor rejects fragments only. Crop the reflected view as well
    // so geometry outside it can skip submission, including behind the eye.
    clip.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse)
    crop.makeScale(-w/(end-x),h/(upper-y),1)
    crop.setPosition((w-x-end)/(end-x),(h-y-upper)/(upper-y),0)
    crop.multiply(clip)
    const e=crop.elements
    for(let i=0;i<4;i++){
      e[12+i]+=2*mirror.position.y*e[4+i]
      e[4+i]*=-1
    }
    return frustum.setFromProjectionMatrix(crop)
  }
}
