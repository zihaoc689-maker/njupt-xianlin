// Only actual opaque, permanent box faces can block a view. Collision
// volumes also enclose arcades, open doors and steps, so aren't suitable.
export function wallCulling(boxes){
  const faces=[],active=[]
  function side(x,y,z,nx,nz,r,w,h){
    if(w<=.1)return
    faces.push({x:x+nx*r,y,z:z+nz*r,nx,nz,w:w-.05,h:h-.05})
  }
  for(const {x,y,z,w,h,d,a} of boxes){
    const c=Math.cos(a),s=Math.sin(a)
    for(const sign of [-1,1]){
      side(x,y,z,s*sign,c*sign,d/2,w/2,h/2)
      side(x,y,z,c*sign,-s*sign,w/2,d/2,h/2)
    }
  }
  function prepare(eye,dir){
    active.length=0
    for(const f of faces){
      const x=eye.x-f.x,z=eye.z-f.z
      if(x*x+z*z>150**2)continue
      const s=x*f.nx+z*f.nz
      if(s<=1||x*dir.x+z*dir.z>f.w+f.h)continue
      const u=x*f.nz-z*f.nx,v=eye.y-f.y
      f.s=s
      f.rank=(s*s+Math.max(0,Math.abs(u)-f.w)**2+Math.max(0,Math.abs(v)-f.h)**2)/(f.w*f.h)
      f.left=(f.w+u)/s;f.right=(f.w-u)/s
      f.bottom=(f.h+v)/s;f.top=(f.h-v)/s
      f.l=Math.sqrt(1+f.left*f.left);f.r=Math.sqrt(1+f.right*f.right)
      f.b=Math.sqrt(1+f.bottom*f.bottom);f.t=Math.sqrt(1+f.top*f.top)
      active.push(f)
    }
    active.sort((a,b)=>a.rank-b.rank)
    if(active.length>10)active.length=10
  }
  // Test the whole instance sphere against the face and the four planes
  // through its edges and the eye. Leave room for the cached view to move
  // 0.61 m. At the sphere this projects to 0.61 * (depth - s + r)/(s - 0.61).
  function hidden(x,y,z,r){
    for(const f of active){
      const d=-x*f.nx-z*f.nz
      if(d<=f.s+r)continue
      const u=x*f.nz-z*f.nx
      const pad=r+.61*(d-f.s+r)/(f.s-.61)
      if(d*f.left+u>pad*f.l&&d*f.right-u>pad*f.r&&
        d*f.bottom+y>pad*f.b&&d*f.top-y>pad*f.t)return true
    }
    return false
  }
  return {prepare,hidden}
}
