import {stopSigns} from './transport.js'
import {roadFurniture} from './wayfinding.js'
import {hardware} from './ironwork.js'
import {pergola} from './pergola.js'
import {installDirectories} from './directory.js'
import {frame,dist,along,offset,rng} from './math.js'
import {parking,parked} from './cycle-parking.js'
import {bench,light,litterBin,bollard} from './street-models.js'

export function streetProps(ctx){
  const {b,site}=ctx
  ctx.lots.forEach(f=>pergola(ctx,f))
  ctx.benches.push([-78.5,-602.6,Math.PI/2],[-79,-579.2,Math.PI/2],[-105,-637.5,0],[-113,-637.5,0],[-156,-619,.018],[-146,-548.6,.22],[-15,-470,-Math.PI/2],[-15,-209,-Math.PI/2])
  for(const [x,z,a] of ctx.benches){
    if(!site.valid(x,z,.4)||site.roadAt(x,z,-1.3)?.type==='street')continue
    const f=frame(x,z,a)
    if(![-.86,.86].every(v=>site.valid(...f(v,0),.25)))continue
    bench(ctx,f,site.floor(x,z))
  }
  installDirectories(ctx)
  for(const road of site.streets){
    const {path,width,walk,type}=road
    if((walk<1.6&&type!=='trail')||type==='round'||type==='bridge'||width<7&&type!=='trail')continue
    const axis=type==='axis',trail=type==='trail'
    for(let s of (trail?[1]:[-1,1])){
      if(axis&&s<0)continue // paired flag standards light the teaching side
      const d=width*.5+(axis?1.06:trail?.39:walk*.73)
      along(offset(path,d*s),axis?29.4:trail?32:36.1,(x,z,a,i)=>{
        if(road.survey?.(x,z))return
        if(site.roadAt(x,z,1,road)||!site.valid(x,z,.84)||site.covered(x,z,1.812,axis?8.12:5.865))return
        if(x>-21&&x<22&&z>-89&&z<90||x>-38&&x<31&&z<-530&&z>-647)return
        if(Math.abs(x)<35&&z<-661&&z>-691||Math.abs(x+24)<19&&Math.abs(z+860)<19)return
        if(trail){
          if(!site.squares.some(p=>p.memorial&&Math.abs((x-p.x)*p.c-(z-p.z)*p.s)<p.w&&
            Math.abs((x-p.x)*p.s+(z-p.z)*p.c)<p.d))bollard(ctx,x,z,site.floor(x,z),5.65)
        }else{
          const f=frame(x,z,a+(s>0?Math.PI:0))
          light(ctx,f,axis)
          // Keep the paved strip continuous past bins, including when a
          // lamp stands just before a turn or a second pavement cuts across.
          if(i%3===2){
            const bin=f.sub(2.33,axis?-.13:.342-walk*.27)
            if(site.valid(...bin(),.87)&&!site.roadAt(...bin(),.84,road)&&
              !site.crossings.some(c=>dist(bin(),c.f())<width*.5+1.7))litterBin(ctx,bin)
          }
        }
      },s<0?8.34:axis?8.34:25.1)
    }
  }
  roadFurniture(ctx)
  stopSigns(ctx)
  hardware(ctx)
  const r=rng(2521)
  ctx.cycles=[]
  for(const [f,count,shade=false] of ctx.bikes){
    // Keep an aisle open at the end of a rack and in front of every door.
    const bikes=[]
    for(let j=0;j<count;j++){
      const u=(j-(count-1)*.5)*.701,p=f(u,0)
      if([0,-.74,.74].some(v=>!site.valid(...f(u,v),.34)))continue
      const street=site.roadAt(...p)
      if(street&&(street.type==='axis'||street.type==='street'||street.width>=4))continue
      if(site.pads.some(q=>dist(q.target,p)<2.8))continue
      if(r()<.17)continue
      bikes.push(u)
      const [x,z]=f(u,r(-.057,.057))
      const pose=[x,site.floor(x,z),z,f.a+r(-.052,.052)+(r()>.3?0:Math.PI),r(.95,1.04),Math.floor(r(0,6))]
      ctx.cycles.push(pose)
      parked(ctx,...pose)
    }
    parking(ctx,f,count,bikes,shade)
    for(let i=0;i<bikes.length;i++){
      let j=i
      while(j+1<bikes.length&&bikes[j+1]-bikes[j]<1.47)j++
      const u=(bikes[i]+bikes[j])*.5,w=bikes[j]-bikes[i]+.54
      site.block(...f(u,0),w,1.73,f.a,'prop',1.02)
      i=j
    }
  }
}

