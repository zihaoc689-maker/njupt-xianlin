import {frame,rng,TAU,dist,middle,clamp} from './math.js'
import {M} from './mesh.js'
import {connector} from './arcades.js'
import {muralStep} from './stair-mural.js'
import {bays,roofline,fittings} from './facade.js'
export const blue=0x45677a,glass=0x39627e,cream=0xe4dfce,trim=0xf7f4e9,grey=0x81878c,iron=0x53636a
export const ink=0x245372,red=0xb56343,gold=0xfec851,kai='STXingkai, STKaiti, KaiTi, serif'
export const side=(f,w,d,n)=> {
  switch((n+4)%4){
    case 0:return f.sub(0,d*.5)
    case 1:return f.sub(w*.5,0,Math.PI/2)
    case 2:return f.sub(0,-d*.5,Math.PI)
    case 3:return f.sub(-w*.5,0,-Math.PI/2)
  }
}
export function solid({b,site},f,w,d,h,c=cream,m=M.clad,y=0,kind='building'){
  b.cub(f,0,y+h/2-.06,0,w,h+.12,d,c,m)
  site.block(f.x,f.z,w,d,f.a,kind,y+h,y>.25?y:-1)
}
export function column({b,site},f,x,z,lo,hi,r=.47,c=cream,square=false){
  const [u,v]=f(x,z)
  if(square)b.cub(f,x,(hi+lo)/2,z,r*2,hi-lo,r*2,c,M.clad)
  else b.post(u,v,lo,hi,r,c,14,r,M.clad)
  b.cub(f,x,lo+.26,z,r*2.38,.52,r*2.38,0xa5a49f,M.rock)
  b.cub(f,x,hi-.17,z,r*2.32,.34,r*2.32,trim,M.clad)
  site.block(u,v,r*2,r*2,f.a,'column',hi,lo-.05)
}
export function entry(ctx,f,w=6,label='',height=3.7,base=0,c=blue){
  const {b,site}=ctx
  fittings(ctx,f,w,base,height)
  b.cub(f,0,base+height/2,.085,w+.7,height+.16,.46,iron)
  b.face(f,0,base+height*.5,.341,w,height,c,M.glass,Math.max(2,Math.round(w/1.1)),2)
  b.cub(f,0,base+height+.07,1.26,w+1,.23,2.98,0x74868a,M.soffit)
  b.cub(f,0,base+height+.19,2.66,w+1.2,.35,.32,trim)
  for(const s of [-1,1]){
    b.cub(f,s*(w/2+.25),base+height*.5,.18,.29,height,.62,cream,M.clad)
    b.cub(f,s*w*.41,base+height+.28,1.49,.05,.14,2.43,iron)
  }
  b.cub(f,0,base+1.03,.352,w,.09,.048,0xdee4df)
  b.cub(f,0,base+.12,.71,w+.98,.24,1.58,0xbdbcaf,M.rock)
  if(base<.2)site.platform(...f(0,.71),w+.98,1.58,f.a,base+.24)
  if(label){
    const len=Math.max(w*.57,Math.min(w+.67,label.length*.92))
    b.cub(f,0,base+height+.46,2.86,len,1.06,.32,ink)
    b.label(f,0,base+height+.49,3.03,Math.min(len-.3,label.length*.81),.81,label,0xffffff,{size:56,space:.1})
  }
}
// Layered perimeter groups keep whole courtyards traversable and permit
// combining the same facade vocabulary into different building footprints.
export function hall(ctx,f,w,d,floors,type='teach',opt={}){
  const {b,site}=ctx
  const dorm=type==='dorm'||type==='house'||type==='newDorm'
  const lab=type==='lab'||type==='material', meal=type==='meal', admin=type==='admin'
  const y=opt.y??0, floor=opt.floor??(dorm?3.34:lab?4.28:meal?4.55:4.16)
  const h=floor*floors,top=y+h
  const color=opt.color??(dorm?0xe0d6bd:lab?0xe6d1ad:meal?0xebdfc6:admin?0xe8e1d4:0xe4e2d6)
  const accent=opt.accent??(lab?red:dorm?0x958878:0xb2b5af)
  const window=opt.glass??(lab?0x365a77:dorm?0x517482:blue)
  if(opt.auditorium){
    // The theatre opens onto the rear elevation of the activity centre.
    // Only the wings and the last strip of the building remain solid.
    const {u,span,length}=opt.auditorium
    for(const s of [-1,1]){
      const size=(w-span)*.5-s*u,x=s*(w-size)*.5
      solid(ctx,f.sub(x,0),size,d,h,color,M.clad,y)
      b.cub(f,x,.46,0,size+.06,.93,d+.22,0x999990,M.rock)
    }
    solid(ctx,f.sub(u,length*.5),span,d-length,h,color,M.clad,y)
    solid(ctx,f.sub(u,(length-d)*.5),span,length,h-12.584,color,M.clad,12.584,'ceiling')
  }else if(opt.foyer){
    // One or more recessed bays. The stairwell or room owns the finish,
    // threshold and door colliders inside each opening.
    const bays=Array.isArray(opt.foyer)?opt.foyer:[opt.foyer]
    let from=-w/2
    for(const {span,length,head,offset=0,north=false} of bays){
      const sign=north?-1:1,to=offset-span/2
      if(to<from-.001||offset+span/2>w/2+.001)throw Error('Overlapping foyer')
      if(to>from)solid(ctx,f.sub((from+to)*.5,0),to-from,d,h,color,M.clad)
      solid(ctx,f.sub(offset,-sign*length*.5),span,d-length,h,color,M.clad)
      solid(ctx,f.sub(offset,sign*(d-length)*.5),span,length,h-head,color,M.clad,head,'ceiling')
      from=offset+span/2
    }
    if(from<w/2)solid(ctx,f.sub((w/2+from)*.5,0),w/2-from,d,h,color,M.clad)
  }else{
    solid(ctx,f,w,d,h,color,opt.material??M.clad,y)
    b.cub(f,0,y+.46,0,w+.22,.93,d+.22,0x999990,M.rock)
  }
  b.cub(f,0,top-.15,0,w+.64,.44,d+.64,0xd6d2c6)
  b.cub(f,0,top+.21,0,w+(dorm?.9:2.02),.41,d+(dorm?.9:2.02),trim,M.clad)
  b.cub(f,0,top+.44,0,w-.42,.1,d-.42,0x9a9da0,M.roof)
  if(w>12&&d>6&&!opt.flat){
    b.cub(f,-w*.22,top+1.31,-d*.19,Math.min(7.6,w*.26),2.23,Math.min(5,d*.44),color,M.clad)
    b.cub(f,-w*.22,top+2.45,-d*.19,Math.min(8.2,w*.26+.6),.17,Math.min(5.6,d*.44+.6),0xacb2b2)
    b.near(121,()=>{
      for(const s of [-1,1]){
        const panel=f.sub(-w*.22,-d*.19+s*Math.min(2.51,d*.221),s>0?0:Math.PI)
        b.face(panel,0,top+1.52,.025,Math.min(5.1,w*.18),.99,0x526266,M.soffit,4,10)
      }
    })
  }
  roofline(ctx,f,w,d,top,dorm,!!opt.flat,type)
  for(let j=0;j<4;j++){
    const length=j%2?d:w,face=side(f,w,d,j)
    if(opt.skip?.includes(j)||length<4.5)continue
    const end=j%2===1&&dorm
    const margin=end?length*.26:Math.min(1.5,length*.1)
    const size=length-2*margin
    const count=Math.max(1,Math.floor(size/(opt.bay??(dorm?3.43:lab?3.1:4.24))))
    const spacing=size/count
    const balcony=dorm&&!end&&(j===0||type==='house')
    const divider=end?.44:dorm?.36:lab?.85:.56
    bays(ctx,face,{count,spacing,y,floor,floors,divider,balconies:balcony,meal,dorm,lab,end,side:j,door:opt.door===j,
      rail:opt.rail,core:j===0?opt.core:null})
    if(lab){
      b.cub(face,0,y+floor,0.002,length-.12,2*floor,.09,0x9a948b,M.clad)
    }
    for(let k=0;k<floors;k++){
      const base=y+k*floor
      const wh=floor*(dorm?.61:meal?.72:.56)
      const wy=base+floor*.531
      const u=Math.round(face.x*1.71+face.z*1.13)%123, v=k+Math.floor(y/floor), e=u+(meal?count*2:count)
      b.face(face,0,wy,.072,size,wh,window,meal?M.glass:M.window,1,1,[u,v,e,v,e,v+1,u,v+1])
      b.cub(face,0,wy-wh/2-.06,.088,size+.21,.16,.36,balcony?accent:trim)
      if(!dorm||k%2===0)b.cub(face,0,base+floor-.12,.082,length,.19,.26,k===floors-1?trim:accent)
      if(balcony&&k>0){
        b.cub(face,0,base+.164,.48,size+.42,.206,1.19,0xc4c4b9,M.clad)
        b.cub(face,0,base+.467,.968,size+.35,.447,.135,opt.rail==='steel'?0xb6beba:k%2?color:0xded9cd,opt.material??M.clad)
        b.cub(face,0,base+1.24,.968,size+.38,.052,.071,iron)
        b.cub(face,0,base+.216,1.078,size+.42,.082,.049,0xb7bbb6,M.panel)
      }else{
        b.cub(face,0,wy+wh/2+.064,.131,size+.27,.126,.336,lab?0xcebd9f:0xe2ded3,M.panel)
      }
    }
    for(let i=0;i<=count;i++){
      let u=(i-count*.5)*spacing
      b.cub(face,u,y+h*.5,.123,divider,h-.38,.248,i===0||i===count?accent:color,M.clad)
      if(balcony){
        b.cub(face,u,y+h*.5,.48,.16,h-.32,1.05,i%4?color:accent,opt.material??M.clad)
        if(opt.rail==='louvre'&&i%3===0)b.cub(face,u,y+h*.5,1.056,.404,h-.16,.234,0xd1cdc6,M.slate)
      }
    }
    if(!dorm&&!lab&&length>18){
      for(const sign of [-1,1])b.cub(face,sign*(length*.5-.68),y+h*.5,.23,.84,h,.46,trim,M.clad)
    }
    if(opt.door===j)entry(ctx,face.sub(opt.doorU||0,0),Math.min(length*.49,meal?11:6.7),opt.title||'',dorm?2.83:3.5,y)
  }
  return {f,w,d,h}
}

export function skybridge(ctx,p,q,w=4.6,y=6.7,h=3.4,c=trim,covered=false){
  connector(ctx,middle(p,q),dist(p,q)+.28,w,y,h,c,covered)
}
export function stairs(ctx,f,w,d,h,n,base=0,style='stone'){
  const {b,site}=ctx
  const platform=site.platform(f.x,f.z,w,d,f.a,base+h,base,n)
  if(style==='rainbow')platform.overpass=site.patio
  for(let i=0;i<n;i++){
    const height=h*(i+1)/n,z=d/2-d*(i+.5)/n
    if(style==='rainbow')b.cub(f,0,base+height-.145,z,w,.29,d/n+.004,0xb7b4af,M.clad)
    else b.cub(f,0,base+height/2-.04,z,w,height+.08,d/n+.004,i%2?0xd7d4c9:0xd3cec4,M.clad)
    if(style==='rainbow')muralStep(b,f,w,h,n,d,base,i,z)
  }
  for(const sign of [-1,1]){
    const u=sign*(w/2-.12),start=f(u,d/2),end=f(u,-d/2)
    // The glazed library balustrade has its own raked rail and posts.
    if(style!=='rainbow'){
      b.rod([start[0],base+.89,start[1]],[end[0],base+h+.89,end[1]],.054,iron)
      for(let i=0;i<=6;i++){
        const [x,z]=f(u,d*.5-d*i/6)
        b.post(x,z,base+h*i/6,base+h*i/6+.9,.04,iron,6)
      }
    }
    const [x,z]=f(u,0)
    if(style==='rainbow'){
      const top=site.patio.length-2.04
      site.block(...f(u,(-d+top)*.5),.12,top,f.a,'rail',base+h+.9,2.78)
      site.block(...f(u,top*.5),.12,d-top,f.a,'rail',base+h+.9)
    }else site.block(x,z,.12,d,f.a,'rail',base+h+.9)
  }
}
export {rock} from './stone.js'

