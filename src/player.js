import * as T from 'three'
import {clamp,damp,smooth,TAU,wrap,frame,Grid} from './math.js'
import {createStudent} from './student.js'
import {Bicycle} from './bicycle.js'

const up=new T.Vector3(),back=new T.Vector3()
const viewEuler=new T.Euler(0,0,0,'YXZ')
export class Player {
  pos=new T.Vector3()
  vx=0;vz=0;vy=0;speed=0;meters=0;steps=0
  yaw=0;pitch=0;facing=0;first=false;boom=6;range=6;eye=0;closeUp=0
  freeLook=false;orbitYaw=0;orbitPitch=0;strafe=0;forward=1
  riding=false;rolling=0;rideNote=''
  get viewYaw(){return this.yaw+this.orbitYaw}
  get viewPitch(){return clamp(this.pitch+this.orbitPitch,-1.28,1.26)}
  air=false;style=0;bench=null;nearSeat=null
  constructor(world,camera){
    this.camera=camera
    this.site=world.site
    this.seats=world.ctx.seats
    this.seatIndex=new Grid()
    for(const s of this.seats)this.seatIndex.add(s.x,s.z,2.61,2.61,s)
    this.avatars=[createStudent(world.scene),createStudent(world.scene,true)]
    this.bike=new Bicycle(world.scene)
    this.avatars[1].root.visible=false
    this.spawn(world.site.southGate.pass,72,0,.019)
    // Tight, soft occlusion under the student. It remains visible with the
    // sun shadows switched off and follows the height of the nearest step.
    const tile=document.createElement('canvas')
    tile.width=tile.height=64
    const c=tile.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32)
    g.addColorStop(0,'rgba(28,23,36,.58)')
    g.addColorStop(.47,'rgba(28,23,36,.25)')
    g.addColorStop(1,'rgba(28,23,36,0)')
    c.fillStyle=g;c.fillRect(0,0,64,64)
    const shadow=this.shadow=new T.Mesh(new T.PlaneGeometry(.87,.67),new T.MeshBasicMaterial({map:new T.CanvasTexture(tile),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3}))
    shadow.rotation.x=-Math.PI/2
    world.scene.add(shadow)
  }
  spawn(x,z,yaw=0,pitch=-.02,feet=Infinity){
    this.dismount()
    const [px,pz]=this.site.safe(x,z,.36,null,feet)
    this.pos.set(px,this.site.floor(px,pz,feet),pz)
    this.stop()
    this.air=false;this.vy=0;this.bench=null;this.nearSeat=null
    this.yaw=this.facing=yaw;this.pitch=pitch
    this.strafe=0;this.forward=1;this.resetLook()
    this.eye=this.pos.y+1.615;this.range=this.boom
    this.steps=0
  }
  stop(){this.speed=this.vx=this.vz=this.rolling=0}
  dismount(){
    if(this.bike)this.bike.root.visible=false
    this.riding=false
    this.stop()
  }
  toggleBike(){
    if(this.riding){this.dismount();return '已下车 · 步行'}
    if(this.air)return '落地后再骑车'
    this.stand()
    if(!this.site.canRide(this.pos.x,this.pos.z,this.yaw,this.pos.y))return '请在室外空旷处骑车'
    this.riding=true
    this.bike.reset(this)
    this.rolling=Math.max(0,this.speed)
    this.forward=1
    return '开始骑行 · W 前进，Shift 加速，空格刹车'
  }
  toggleView(){this.first=!this.first;this.range=this.boom}
  zoom(by){
    if(this.first){
      if(by>0){this.first=false;this.boom=2.65}
    }else{
      const n=this.boom*Math.exp(clamp(by,-280,280)*.00147)
      if(n<2.23)this.first=true
      this.boom=clamp(n,2.3,11.75)
    }
  }
  resetLook(){
    this.closeUp=0
    this.freeLook=false;this.orbitYaw=this.orbitPitch=0
  }
  look(dx,dy){
    if(this.freeLook){
      this.orbitYaw=wrap(this.orbitYaw-dx)
      this.orbitPitch=clamp(this.orbitPitch-dy,-1.28-this.pitch,1.26-this.pitch)
    }else{
      this.yaw=wrap(this.yaw-dx)
      this.pitch=clamp(this.pitch-dy,-1.28,1.26)
      if(!this.bench)this.facing=this.yaw
    }
  }
  setStyle(n){
    this.style=n
    this.avatars[1-n].root.visible=false
  }
  stand(){
    if(!this.bench)return false
    const exit=this.exit, a=this.yaw,b=this.pitch
    this.spawn(exit[0],exit[1],a,b,this.pos.y)
    return true
  }
  seat(){
    if(this.stand())return true
    if(this.riding)this.dismount()
    const b=this.nearSeat
    if(!b||this.air)return false
    this.stop()
    this.exit=[this.pos.x,this.pos.z]
    this.bench=b
    this.resetLook()
    this.pos.set(b.x,b.y,b.z)
    this.facing=this.yaw=wrap(b.a+Math.PI)
    this.pitch=-.07
    this.eye=b.y+1.18
    return true
  }
  findSeat(){
    if(this.bench)return
    const p=this.pos,room=this.site.roomAt(p.x,p.z)
    let near=null,range=6.76
    for(const s of this.seatIndex.at(p.x,p.z)){
      if(s.occupied)continue
      const d=(s.x-p.x)**2+(s.z-p.z)**2
      if(d<range&&Math.abs(s.y-p.y)<.85&&(!s.inside||d<2.1)&&(!s.patio||d<1.836)&&(!s.sport||d<1.45&&Math.abs(s.y-p.y)<.315)&&this.site.roomAt(s.x,s.z)===room){range=d;near=s}
    }
    this.nearSeat=near
  }
  tick(time,dt,drive){
    // Body-oriented movement. The Alt camera offset never changes the
    // character's heading, even when the player is running or moving sideways.
    const {site,pos:p}=this
    if(!this.freeLook){
      if(drive.routeYaw==null)this.orbitYaw=damp(this.orbitYaw,0,18.5,dt)
      this.orbitPitch=damp(this.orbitPitch,0,18.5,dt)
      if(Math.abs(this.orbitYaw)<.0005)this.orbitYaw=0
      if(Math.abs(this.orbitPitch)<.0005)this.orbitPitch=0
    }
    this.closeUp=drive.closeUp||0
    this.look((drive.turn||0)*dt*2.11,(drive.tilt||0)*dt*1.32)
    let {x,z}=drive
    const len=Math.hypot(x,z)
    if(len>1){x/=len;z/=len}
    if(this.bench&&(len>.12||drive.jump))this.stand()
    if(this.riding&&x)this.yaw=wrap(this.yaw-x*(2.05-this.speed*.054)*dt)
    const c=Math.cos(this.yaw),s=Math.sin(this.yaw)
    const rate=this.riding?drive.guide?9.12:drive.run?12.15:8.22:drive.run?5.65:2.06
    let dx=(c*x+s*z)*rate,dz=(c*z-s*x)*rate
    const parking=this.riding&&drive.guide?.turn!=null
    let steer=0
    if(parking){
      // Interpolate the planned steering movements at walking speed.
      // Wheel probes and body collisions below are still authoritative.
      const turn=drive.guide
      const u=turn[0]-p.x,v=turn[1]-p.z,da=wrap(turn.turn-this.yaw)
      const time=Math.max(.001,dt,Math.hypot(u,v)/(u*s+v*c>0?1.43:2.51),Math.abs(da)/1.89)
      dx=u/time;dz=v/time
      steer=da*dt/time
    }else if(drive.guide){
      const target=drive.guide
      const a=target[0]-p.x,b=target[1]-p.z,d=Math.hypot(a,b)
      // Only the recorded tour has short time-compressed stretches. Use the
      // normal steering and swept collision substeps even on those frames.
      const limit=drive.playback&&!this.riding?10.6:rate
      const k=Math.min(limit,drive.slow??rate,d/Math.max(dt,.001))/Math.max(.001,d)
      dx=a*k;dz=b*k
      if(this.riding||drive.follow&&!this.freeLook){
        const previous=this.viewYaw
        const aim=drive.bearing??drive.gaze??Math.atan2(-dx,-dz)
        this.yaw+=wrap(aim-this.yaw)*(1-Math.exp(-(this.riding?14:drive.gaze==null?5:8)*dt))
        // A recorded cycling glance moves the camera independently of
        // the fork. Holding Alt still gives the rider full control.
        if(drive.routeYaw!=null&&!this.freeLook)
          this.orbitYaw=wrap(previous-this.yaw+wrap(drive.routeYaw-previous)*(1-Math.exp(-7*dt)))
        if(drive.tiltTo!=null)this.pitch=damp(this.pitch,drive.tiltTo,8,dt)
      }
    }
    const accel=this.air?6.3:len||drive.guide?15:24
    if(parking){
      this.vx=dx;this.vz=dz
      this.rolling=-s*dx-c*dz
    }else if(this.riding&&!drive.guide){
      const brake=drive.jump||drive.brake
      this.bike.tail.material.color.set(brake?0xff9881:0xfa2316)
      const goal=brake?0:z>0?-z*2.3:-z*rate
      this.rolling=damp(this.rolling,goal,brake?18:z>0?6.5:z<0?2.24:3.08,dt)
      this.vx=-s*this.rolling;this.vz=-c*this.rolling
    }else{
      this.vx=damp(this.vx,dx,accel,dt);this.vz=damp(this.vz,dz,accel,dt)
      if(this.riding)this.rolling=Math.hypot(this.vx,this.vz)
    }
    if(Math.hypot(this.vx,this.vz)<.009){this.vx=0;this.vz=0}
    const x0=p.x,z0=p.z
    let landed=false
    if(!this.bench){
      if(!this.riding&&drive.jump&&!this.air){this.vy=4.59;this.air=true}
      const n=Math.max(1,Math.ceil(Math.hypot(this.vx,this.vz)*dt/.095),Math.ceil(dt/.019))
      const h=dt/n
      for(let i=0;i<n;i++){
        const yaw=this.yaw+steer/n
        if(this.riding&&!site.canRide(p.x+this.vx*h,p.z+this.vz*h,yaw,p.y)){
          this.dismount()
          this.rideNote='已自动下车 · 前方请步行'
          break
        }
        this.yaw=yaw
        if(this.vx||this.vz)site.move(p,this.vx*h,this.vz*h)
        const g=site.floor(p.x,p.z,p.y)
        if(!this.air&&g<p.y-.43){this.air=true;this.vy=0}
        if(this.air){
          this.vy-=12.93*h
          p.y+=this.vy*h
          if(p.y<=g){p.y=g;this.vy=0;this.air=false;landed=true}
        }else p.y=g
      }
      const traveled=Math.hypot(p.x-x0,p.z-z0)
      this.meters+=traveled
      this.speed=Math.min(this.riding?12.3:6.1,traveled/Math.max(dt,.001))
      this.facing=this.yaw
      const side=traveled>.001?((p.x-x0)*c-(p.z-z0)*s)/traveled:0
      const forward=traveled>.001?((x0-p.x)*s+(z0-p.z)*c)/traveled:1
      this.strafe=damp(this.strafe,side,19,dt)
      this.forward=damp(this.forward,forward,19,dt)
      if(!this.air&&!this.riding)this.steps+=traveled/(this.speed>3.3?1.32:.81)
    }
    this.findSeat()
    this.pose(time,dt)
    return landed
  }
  pose(time,dt){
    const {pos:p,camera,site}=this
    const av=this.avatars[this.style]
    if(this.riding)this.bike.update(this,dt)
    this.eye=damp(this.eye,p.y+(this.bench?1.17:this.riding?this.first?1.568+.085*this.bike.motion:1.76:this.first?1.615:1.61),this.air?21:17,dt)
    const sway=this.first&&!this.air&&!this.riding?.009*Math.sin(this.steps*TAU)*clamp(this.speed/2):0
    up.set(p.x,this.eye+sway,p.z)
    const yaw=this.viewYaw,pitch=this.viewPitch,pc=Math.cos(pitch)
    back.set(Math.sin(yaw)*pc,-Math.sin(pitch),Math.cos(yaw)*pc)
    const max=this.first?0:site.cameraRange(up,back,this.boom)
    this.range=Math.min(max,damp(this.range,max,7.65,dt))
    const cut=this.first||this.range<.8
    camera.position.copy(up).addScaledVector(back,cut?0:this.range)
    if(cut&&this.riding){
      // Lean over the bars with the cyclist. Keep this displacement in
      // the bike frame when looking sideways, including with Alt held.
      const reach=.397
      camera.position.x-=reach*Math.sin(this.yaw)
      camera.position.z-=reach*Math.cos(this.yaw)
    }
    camera.rotation.copy(viewEuler.set(pitch,yaw,0))
    const narrow=clamp((1.27-camera.aspect)/.65)
    const ideal=this.first?67+12*narrow-this.closeUp*(1-.721*narrow):48+18*narrow+clamp((this.speed-2)/3.5)*3.5+(this.riding?4*clamp(this.speed/9):0)
    // Blend the zoom response so guided close-ups don't change speed
    // abruptly halfway through a shot. Manual views retain their easing.
    const focus=this.first?7.5+6.5*smooth(this.closeUp/44):7.5
    const f=damp(camera.fov,ideal,focus,dt)
    if(Math.abs(camera.fov-f)>.001){camera.fov=f;camera.updateProjectionMatrix()}
    av.root.visible=!cut||this.riding
    av.riderView(cut&&this.riding)
    if(this.riding){
      av.root.position.copy(this.bike.root.position)
      av.root.rotation.copy(this.bike.root.rotation)
    }else{
      av.root.position.copy(p)
      av.root.rotation.set(0,this.facing,0,'YXZ')
    }
    av.tick(dt,this.speed,time,this.air,!!this.bench,this.forward,this.strafe,this.riding?this.bike:null,this.bench?.seatDrop)
    const shadow=this.shadow
    shadow.visible=!cut&&!this.bench
    if(shadow.visible){
      const g=site.floor(p.x,p.z,p.y)
      shadow.position.set(p.x,g+.021,p.z)
      shadow.scale.set(this.riding?.72:1,this.riding?2.57:1,1)
      shadow.material.opacity=clamp(1-(p.y-g)*.79)
      shadow.rotation.z=this.facing
    }
  }
}
