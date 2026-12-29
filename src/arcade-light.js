import {schoolLighting} from './teaching-light.js'
import * as T from 'three'

// Metres along the pane, then the inward and outward reaches of its light.
// The compact atlas covers the short walk from canteen 2 to canteen 1.
// The two halves share a sampler. Linear RGB and overhead pools occupy
// the left. On the right store the energy-weighted direction to the
// luminaires and the fraction of indirect fill behind the window.
export function shopLight(site,g,width,inside,outside,rgb,bulb=0){
  ;(site.shopLights??=[]).push({g,width,inside,outside,rgb,bulb})
}
export function arcadeLights(site){
  const bounds=new T.Vector4(112,-590,112,420),scale=4
  const w=bounds.z*scale,h=bounds.w*scale
  const field=new Uint8ClampedArray(w*h*16)
  const axes=new Float32Array(5*w*h)
  for(const {g,width,inside,outside,rgb,bulb} of site.shopLights||[]){
    const half=.5*width,reach=half+Math.max(inside,outside)
    const x=(g.x-bounds.x)*scale-.5,z=(g.z-bounds.y)*scale-.5
    const right=Math.min(w-1,Math.ceil(x+scale*reach)),end=Math.min(h-1,Math.ceil(z+scale*reach))
    const co=Math.cos(g.a),si=Math.sin(g.a),c=co/scale,s=si/scale
    const power=.235*rgb[0]+.663*rgb[1]+.102*rgb[2]+bulb
    const up=bulb>.06?2.357:1.321
    for(let j=Math.max(0,Math.floor(z-scale*reach));j<=end;j++){
      for(let i=Math.max(0,Math.floor(x-scale*reach));i<=right;i++){
        const local=c*(i-x)-s*(j-z)
        const u=Math.max(0,Math.abs(local)-half)
        const v=s*(i-x)+c*(j-z)
        const r=v>0?outside:inside
        const t=1-(u*u+v*v)/(r*r)
        if(t<=0)continue
        const f=t*t*(.61+.39*t)
        const k=4*(j*w*2+i)
        // A scale of 80 leaves headroom for multiple overlapping washes.
        for(let l=0;l<3;l++)field[k+l]+=rgb[l]*f*80
        field[k+3]+=f*bulb*255
        // Point to the nearest part of each extended panel instead
        // of converging on its centre as on a point lamp.
        const side=.81*Math.max(-half,Math.min(half,local))-local
        const num=5*(j*w+i),weight=f*power
        const inv=weight/Math.sqrt(side*side+up*up+v*v)
        axes[num]+=inv*(co*side-si*v)
        axes[num+1]+=inv*up
        axes[num+2]-=inv*(si*side+co*v)
        axes[num+3]+=weight*Math.max(0,Math.min(1,-v*.957))
        axes[num+4]+=weight
      }
    }
  }
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
    const a=5*(j*w+i),k=4*(2*w*j+w+i)
    const f=1/(axes[a+4]+.003)
    for(let t=0;t<3;t++)field[k+t]=128+127*f*axes[a+t]
    field[k+3]=255*f*axes[a+3]
  }
  schoolLighting(site,field,2*w,h)
  const tex=new T.DataTexture(new Uint8Array(field.buffer),2*w,2*h)
  tex.magFilter=tex.minFilter=T.LinearFilter
  tex.needsUpdate=true
  return {bounds,tex,fieldWidth:w,fieldHeight:h}
}

// Moving cast shadows on the pavements. Sample the same luminous rectangles
// as the illumination map, with their real widths and asymmetric falloff.
// Blending the strongest directions prevents a flip halfway between shops.
export function shadowLamps(site){
  return (site.shopLights||[]).map(({g,width,inside,outside,rgb,bulb})=>({
    x:g.x,z:g.z,c:Math.cos(g.a),s:Math.sin(g.a),half:width*.5,
    back:1/(inside*inside),front:1/(outside*outside),
    power:.235*rgb[0]+.663*rgb[1]+.102*rgb[2]+bulb,
    lift:bulb>.06?4.38:3.521,reach:width*.5+Math.max(inside,outside)
  }))
}

// Reduce the local panel lights to one height-dependent direction. The
// same emitters drive fixed objects and moving people, with no extra
// point-light shadow passes or per-object draw calls.
function project(lamps,x,z,height,result){
  let dx=0,dz=0,total=0,energy=0
  for(const l of lamps){
    const u=x-l.x,v=z-l.z
    if(Math.abs(u)>l.reach||Math.abs(v)>l.reach)continue
    const local=u*l.c-v*l.s,along=Math.max(-l.half,Math.min(local,l.half))
    const across=u*l.s+v*l.c
    const t=1-((local-along)**2+across*across)*(across>0?l.front:l.back)
    if(t<=0)continue
    const e=l.power*t*t*(.61+.39*t),weight=e*e
    const fraction=height/(l.lift-height)
    const center=.81*along
    dx+=fraction*weight*(u-center*l.c)
    dz+=fraction*weight*(v+center*l.s)
    total+=weight;energy+=e
  }
  const scale=Math.min(1/(total+.00062),5.32/(.0001+Math.hypot(dx,dz)))
  result.set(dx*scale,dz*scale)
  return energy
}

// A single R8 bake restricted to this street. Distances are evaluated in
// each item's own horizontal axes, so wheel contacts and the narrow sides
// of rectangular columns stay aligned even where the street curves.
export function arcadeShade(site,bounds,lamps){
  const w=1024,h=3840,unit=bounds.z/w
  const pixels=new Uint8Array(w*h),ray=new T.Vector2()
  function print(x,z,c,s,width,depth,strength,blur,round=false){
    const at=(x-bounds.x)/unit-.5,bt=(z-bounds.y)/unit-.5
    const du=(Math.abs(c)*width+Math.abs(s)*depth+blur)/unit
    const dv=(Math.abs(s)*width+Math.abs(c)*depth+blur)/unit
    const right=Math.min(w-1,Math.floor(at+du)),end=Math.min(h-1,Math.floor(bt+dv))
    for(let j=Math.max(0,Math.ceil(bt-dv));j<=end;j++){
      const v=(j-bt)*unit
      for(let i=Math.max(0,Math.ceil(at-du));i<=right;i++){
        const u=(i-at)*unit
        const a=Math.max(0,Math.abs(c*u-s*v)-(round?0:width))
        const b=Math.max(0,Math.abs(s*u+c*v)-(round?0:depth))
        const d=round?Math.max(0,Math.sqrt(a*a+b*b)-width):Math.sqrt(a*a+b*b)
        if(d>=blur)continue
        const k=j*w+i,t=d/blur
        pixels[k]=Math.max(pixels[k],Math.round(strength*(1-t*t*(3-2*t))*255))
      }
    }
  }
  const {arcades,cycles,arcadeProps}=site.southRide
  const bikes=new Set(arcades.flatMap(l=>l.parked))
  for(const p of cycles)if(p.id!=='cargo')bikes.add(p.body)
  const [,table,toy,easel]=arcadeProps
  for(const o of site.objects){
    const {x,z,c=1,s=0,kind,base,radius}=o
    if(base>.41||x<113||x>223||z< -589||z> -171||o.parkedAxle)continue
    if(!['prop','tree','column','wall','hedge','light','building'].includes(kind))continue
    const a=radius||o.w,b=radius||o.d,round=!!radius
    if(Math.max(a,b)>16)continue
    const cycle=bikes.has(o)&&a<.472
    const long=kind==='wall'||kind==='building'||kind==='hedge'
    const pier=kind==='column'||kind==='tree'||kind==='light'
    const legs=o===table||o===easel
    const cover=Math.min(1.947,Math.max(.112,o.height-.245))
    const power=long?0:project(lamps,x,z,cover,ray)
    if(power>.033){
      const n=Math.ceil(5*Math.hypot(ray.x,ray.y))
      for(let j=1;j<=n;j++){
        const t=j/n,fade=1-.65*t*t
        print(x+t*ray.x,z+t*ray.y,c,s,a*(cycle?.65:.94),b*.94,
          (cycle?.409:.612)*Math.min(1,power*3.31)*fade,.164+.389*t,round)
      }
    }
    if(legs){
      for(let u of [-1,1])for(let v of [-1,1]){
        const l=u*a*(o===table?.82:.966),r=b*v*(o===table?.797:.949)
        print(x+l*c+r*s,z-l*s+r*c,1,0,.031,.031,.761,.158,true)
      }
    }else if(cycle||o===toy){
      for(let j of [-1,1])print(x+j*b*.666*s,z+j*b*.666*c,c,s,.032,.129,.873,.189)
    }else print(x,z,c,s,a,b,long?.42:.843,long?.291:.277,round)
    print(x,z,c,s,.79*a,.88*b,legs?.224:cycle?.44:pier?.49:.353,.683,round)
  }
  const tex=new T.DataTexture(pixels,w,h,T.RedFormat)
  tex.magFilter=T.LinearFilter
  tex.minFilter=T.LinearMipmapLinearFilter
  tex.generateMipmaps=true
  tex.needsUpdate=true
  return tex
}

export function shadowWalkers(lamps,nearby,beams,steps,time){
  let n=0
  const ray=new T.Vector2()
  for(const a of nearby){
    if(n>=beams.length||a.distance2>17*17)break
    if(a.cycle||a.sit||a.staff)continue
    const x=a.sceneX,z=a.sceneZ
    const energy=project(lamps,x,z,1.663*a.size,ray)
    if(energy<.024)continue
    const factor=Math.min(.846,(energy-.024)*2.49)*Math.min(1,(289-a.distance2)/168)
    const c=Math.cos(a.rotation),s=Math.sin(a.rotation)
    const stride=a.speed?.26*Math.cos((a.stepTime??time)*a.speed/1.49*Math.PI*2+a.phase):0
    beams[n].set(x,z,ray.x,ray.y)
    steps[n].set((.103*c+stride*s)*a.size,(stride*c-.103*s)*a.size,a.size,factor)
    n++
  }
  if(n<steps.length)steps[n].w=0
  return n
}

// Soft light around a lamp face is separate from the diffuse lighting
// map. Its brightness fades at grazing angles and from behind the panel.
export function shopGlow(site,f,x,y,z,span,color,strength){
  const [u,v]=f(x,z)
  ;(site.signHalos??=[]).push({u,y,v,span,color,strength,nx:Math.sin(f.a),nz:Math.cos(f.a)})
}
