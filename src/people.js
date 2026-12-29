import * as T from 'three'
import {ankle,mountPose,crankAngle} from './forecourt-pose.js'
import {Part} from './student.js'
import {TAU,wrap,clamp,damp} from './math.js'
import {schedule,position,walkClock,passGroup} from './walkers.js'
import {closerModels,skinTones} from './classmates.js'
import {riderParts} from './cycle-parking.js'

const colors=[
  [0xf5ead2,0x273448,0x3f7393],[0x7799b6,0x27364b,0xe2c986],
  [0xc55649,0x4a4248,0x272e3a],[0x2b605d,0xb5987e,0xe4d4b7],
  [0x306592,0x343542,0x975737],[0xf1c178,0x39537a,0x884537],
  [0xfffcf0,0x527298,0x4c413d],[0x9e827b,0x302a39,0xdbc7a9],
  [0xe6a198,0x344d6f,0xf2e4c5],[0x354058,0x272738,0x968869],
  [0xc9bea8,0x383c47,0x4e6c69],[0xa7c7ab,0x705349,0xdb9367],
  [0xd9dfe4,0x415977,0x3e6248],[0x625276,0x9c9587,0x4d3a37],
  [0x282833,0x1f2026,0x313443],[0xf1e4ce,0xafc2d1,0xc6baa6],
  [0x3e424a,0x2e323a,0x242634],[0xda8135,0xc7b18c,0x2e3936],
  [0xe7e4dc,0xc7c4bd,0x2f3244],[0x212430,0x85858b,0x1f2332],
  [0x242832,0xe5dfd2,0x282e47]
]
const skin=0xf0bc92,dark=0x302531,white=0xfffdf6
const head=new T.Matrix4(),hair=new T.Matrix4()
const v=new T.Vector3(),m=new T.Matrix4(),rotation=new T.Matrix4(),root=new T.Matrix4(),trunk=new T.Matrix4()
const parent=new T.Matrix4(),pivot=new T.Matrix4(),sub=new T.Matrix4(),temp=new T.Matrix4()
const set=(base,from,x,y,z,a,side=0)=>base.copy(from).multiply(rotation.makeRotationX(a).setPosition(x,y,z)).multiply(m.makeRotationZ(side))
const tone=new T.Color()
function library(scene){
  const material=new T.MeshLambertMaterial({vertexColors:true})
  const pieces={}
  const register=(id,geometry,cap,mat=material)=>{
    const mesh=new T.InstancedMesh(geometry,mat,cap)
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
    // A newly arriving classmate should not trigger a new colour buffer
    // or shader variant. Untinted details keep this neutral multiplier.
    mesh.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap*3).fill(1),3)
    mesh.instanceColor.setUsage(T.DynamicDrawUsage)
    mesh.frustumCulled=false;mesh.matrixAutoUpdate=false;mesh.count=0
    mesh.castShadow=mesh.receiveShadow=true
    scene.add(mesh)
    pieces[id]=mesh
  }
  const part=(id,build,cap=94)=>{
    const builder=new Part(new T.Group(),9)
    build(builder)
    register(id,builder.build().geometry,cap)
  }
  const bicycle=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  riderParts((id,geometry,cap)=>{
    if(id==='wheel')geometry.translate(0,-.326,0)
    register(id,geometry,cap,bicycle)
  })
  closerModels(part)
  part('neck',p=>p.loft([[.455,.06,.058],[.616,.057,.057]],white,10))
  part('shirt',p=>{
    p.loft([[-.055,.202,.14],[.046,.197,.136],[.18,.154,.111],[.343,.184,.136],[.417,.207,.116],[.472,.169,.097],[.495,.076,.068]],white,13,.81)
    p.loft([[.468,.091,.079],[.49,.078,.071],[.52,.063,.066]],0xe2e4eb,12)
  })
  part('face',p=>{
    p.loft([[.465,.068,.06],[.6,.054,.056]],skin,9)
    p.loft([[.527,.044,.057,-.041],[.551,.086,.091,-.023],[.603,.114,.111,-.01],[.655,.121,.113],[.714,.104,.105],[.765,.052,.052]],skin,16)
    p.loft([[.548,.084,.067,.049],[.588,.124,.088,.034],[.664,.131,.124,.014],[.71,.125,.13],[.749,.105,.105],[.777,.058,.063],[.783,.011,.011]],dark,15)
    p.loft([[.631,.006,.009,-.12,-.061],[.685,.071,.038,-.093,-.025],[.744,.067,.053,-.051,.007]],dark,8)
    for(let i of [-1,1]){
      p.ball(i*.116,.601,0,.018,.029,.018,skin)
      p.loft([[.606,.007,.004,-.123,.046*i],[.616,.013,.008,-.121,.046*i],[.634,.012,.006,-.12,.046*i]],dark,8)
      p.loft([[.57,.008,.015,-.058,.108*i],[.657,.031,.062,-.043,.096*i],[.729,.022,.064,-.003,.073*i]],dark,8)
    }
    p.box(0,.569,-.116,.033,.005,.004,0xa36c65,0)
  })
  part('tail',p=>{
    p.loft([[.312,.023,.015,.233],[.38,.054,.061,.218],[.56,.048,.062,.17],[.638,.034,.037,.137],[.66,.056,.043,.124]],dark,10)
    p.loft([[.615,.047,.048,.151],[.64,.046,.041,.149]],0xcd9264,10)
  })
  part('pack',p=>{
    p.loft([[.052,.119,.052,.172],[.077,.154,.097,.164],[.338,.15,.076,.155],[.4,.123,.062,.144],[.427,.064,.038,.115]],white,12,.67)
    p.box(0,.158,.251,.252,.147,.059,0xdddacf,0)
    p.box(0,.219,.279,.248,.013,.015,0x454655,0)
    p.box(0,.329,.243,.082,.037,.011,0xe4e1cd,0)
  })
  part('straps',p=>{
    for(let s of [-1,1])p.loft([[.19,.014,.01,-.096,s*.131],[.38,.023,.014,-.128,s*.095],[.468,.026,.041,-.062,s*.111],[.48,.026,.078,.001,s*.111]],0x45444a,8)
  })
  part('leg',p=>p.loft([[-.449,.061,.071],[-.396,.076,.084],[-.34,.072,.083],[-.172,.087,.106],[-.087,.091,.116],[-.034,.09,.116],[.034,.082,.091]],white,13,.92),188)
  part('shin',p=>{
    p.loft([[-.373,.056,.057],[-.344,.063,.065],[-.302,.057,.06],[-.282,.066,.068],[-.129,.076,.083,.013],[-.042,.071,.079],[0,.076,.084],[.053,.056,.065]],white,12)
    p.loft([[-.374,.062,.062],[-.343,.065,.068]],0xdbd9d4,12)
  },188)
  part('foot',p=>{
    p.loft([[-.089,.057,.126,-.046],[-.052,.061,.131,-.047],[-.016,.057,.124,-.043],[.034,.056,.067]],white,11,.72)
    p.loft([[-.044,.052,.052],[.081,.051,.055]],0xe7e6df,9)
  },188)
  part('sleeve',p=>p.loft([[-.277,.059,.062],[-.104,.08,.081],[0,.074,.075],[.045,.056,.057],[.071,.013,.016]],white,11),188)
  part('arm',p=>p.loft([[-.346,.022,.023],[-.309,.039,.044],[-.243,.037,.042],[-.137,.044,.049],[-.053,.055,.056],[.044,.047,.048]],skin,9),188)
  part('phone',p=>{
    p.box(-.021,-.361,-.027,.093,.171,.012,0x2e3540,0,-.107,-.084)
    p.box(-.021,-.358,-.033,.083,.154,.008,0x7eb1bd,0,-.107,-.084)
    p.box(.006,-.41,-.017,.023,.043,.008,0x222731,0,-.107,-.084)
    for(let k=0;k<3;k++)p.box(-.021,-.408+.031*k,-.039+.003*k,.058,.014,.005,k%2?0x3978a2:0xe4f3f1,0,-.107,-.084)
  })
  const c=document.createElement('canvas')
  c.width=c.height=64
  const a=c.getContext('2d'),g=a.createRadialGradient(32,32,0,32,32,32)
  g.addColorStop(0,'#1a102276');g.addColorStop(1,'#12081a00')
  a.fillStyle=g;a.fillRect(0,0,64,64)
  const plane=pieces.shadow=new T.InstancedMesh(new T.PlaneGeometry(1.09,.85).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:new T.CanvasTexture(c),transparent:true,opacity:.78,depthWrite:false}),94)
  plane.frustumCulled=false;plane.count=0;scene.add(plane)
  function add(name,mat,color){
    const mesh=pieces[name],i=mesh.count++
    mesh.setMatrixAt(i,mat)
    if(color!==undefined){
      mesh.setColorAt(i,tone.set(color))
      mesh.userData.tinted=true
    }
  }
  const objs=Object.values(pieces)
  function upload(attribute,n){
    attribute.clearUpdateRanges()
    attribute.addUpdateRange(0,n*attribute.itemSize)
    attribute.needsUpdate=true
  }
  return {add,casters:objs.filter(ob=>ob!==plane),
    clear(){for(const ob of objs)ob.count=0},
    commit(){for(const ob of objs){
      ob.visible=!!ob.count
      if(!ob.count)continue
      upload(ob.instanceMatrix,ob.count)
      if(ob.userData.tinted)upload(ob.instanceColor,ob.count)
    }}
  }
}

function wheels(add,actor,phase){
  root.multiply(rotation.makeRotationZ(actor.bank))
  add('cycle'+actor.frame,root)
  for(const z of [-.528,.522]){
    set(temp,root,0,.326,z,-actor.travel/(actor.size*.326))
    add('wheel',temp)
  }
  set(temp,root,0,.325,.022,-phase)
  add('cranks',temp)
  for(const s of [-1,1]){
    set(temp,root,.134*s,.325+s*.155*Math.cos(phase),.022-s*.155*Math.sin(phase),0)
    add('pedals',temp)
  }
}

function pose(add,actor,x,y,z,yaw,t,moving){
  const {outfit,pony,size,runner,sit,book,style,staff,close}=actor,speed=actor.speed
  const a=t*speed/(runner?2.53:1.49)*TAU+actor.phase
  const c=Math.cos(a),weight=moving?1:0,wave=Math.sin(a)*weight
  const idle=t*1.53+actor.phase,idleHand=actor.chat?Math.sin(idle):0
  const coat=actor.coat
  const jacket=!runner&&!staff&&(actor.jacket||coat),study=sit&&actor.seat.inside&&!actor.seat.theatre
  const cycling=actor.cycle,phase=cycling?crankAngle(actor):0,stop=cycling&&mountPose(actor)
  const gait=runner?.644:.438,body=stop?stop.y:cycling?.976:sit?.53:(runner?.815:.883)+weight*(1-c*c)*(runner?.071:.026)
  root.makeRotationY(yaw).scale(v.set(size,size,size)).setPosition(x,y+(cycling?.003:.014),z)
  if(!sit)add('shadow',root)
  if(cycling)wheels(add,actor,phase)
  set(parent,root,stop?stop.x:0,body,stop?stop.z:cycling?.193:0,0)
  const tilt=(stop?stop.tilt:cycling?-.393:runner?-.228:study?-.111:sit?.015:book?-.09:-.033)+.007*Math.sin(idle)
  set(trunk,parent,0,0,0,tilt,cycling?.023*Math.sin(phase)*(1-(stop?.foot??0)):.01*Math.cos(idle))
  if(!cycling)trunk.multiply(m.makeRotationY(-.12*wave))
  if(close){
    add(coat?'winter-coat':jacket?'windbreaker':'tee',trunk,outfit[0])
    if(coat&&actor.parka)add('long-hem',trunk,outfit[0])
    if(coat&&actor.earbuds)add('hem-stitch',trunk)
    if(coat&&actor.bottle)add('white-collar',trunk)
    add(coat?'coat-trim':staff?'apron':runner?'race':jacket?'zipper':'badge',trunk)
    add('neck',trunk,skinTones[style])
    const look=cycling?-.864*tilt:book?-.284:study?-.181:.036
    set(head,trunk,0,.626,-.006,look+.023*Math.sin(idle)+.045*idleHand)
    head.multiply(m.makeRotationY((moving?.052:.147)*Math.sin(t*.996+actor.phase)))
    add('portrait'+style,head)
    if(staff)add('lunch-cap',head)
    if(actor.cap)add('sports-cap',head)
    if(actor.beanie&&coat)add('wool-cap',head)
    if(actor.earbuds)add('earbuds',head)
    if(coat&&actor.hood)add('hood-up',head,outfit[0])
    if(pony&&!staff&&!actor.cap){
      set(hair,head,0,.066,.152,-.11+.188*wave,.16*wave+.062*Math.sin(idle))
      add(style===3?'bun':'ponytail',hair)
    }
  }else{
    add('shirt',trunk,outfit[0])
    add('face',trunk)
    if(pony&&style!==3)add('tail',trunk)
  }
  if(actor.pack){
    add(close?'satchel':'pack',trunk,outfit[2])
    add(close?'harness':'straps',trunk)
  }
  for(let s of [-1,1]){
    const swing=s*weight*c
    let knee=sit?-1.329:-(.154+(runner?1.13:.53)*Math.max(0,-s*wave))
    let upper=sit?1.367:gait*swing-knee*.49,roll=0
    if(cycling){
      // Rotate the plane of the two-bone solve when the shoe leaves
      // the pedal, keeping the sole level against the street.
      const [fx,fy,fz]=stop?ankle(stop,phase,s):
        [.134*s,.431+s*.155*Math.cos(phase),.08-s*.155*Math.sin(phase)]
      const lateral=fx-(stop?stop.x:0)-.133*s
      roll=Math.atan2(lateral,body-fy)
      const drop=Math.hypot(body-fy,lateral)
      const ahead=(stop?stop.z:.193)-fz
      knee=-Math.acos(clamp((drop*drop+ahead*ahead-.42**2-.39**2)/(2*.42*.39),-1,1))
      upper=Math.atan2(ahead,drop)-Math.atan2(.39*Math.sin(knee),.42+.39*Math.cos(knee))
    }
    if(cycling){
      set(pivot,parent,.133*s,0,0,0,roll)
      pivot.multiply(rotation.makeRotationX(upper))
    }else set(pivot,parent,.09*s,0,0,upper,.029*s)
    add('leg',pivot,outfit[1])
    set(sub,pivot,0,-.42,0,knee)
    add('shin',sub,outfit[1])
    set(temp,sub,0,-.39,0,-upper-knee-(cycling?0:Math.max(0,-s*wave)*.36))
    if(cycling)temp.multiply(rotation.makeRotationZ(-roll))
    add(close?'trainers':'foot',temp)
    let bend=runner?1.307:.401,arm=-bend*.48-(runner?.69:.42)*swing
    let inwards=.083
    if(cycling){
      const h=body+.409*Math.cos(tilt)-1.052,w=.035*s-(stop?stop.x:0)
      const drop=Math.hypot(h,w)
      roll=Math.atan2(w,h)
      const reach=(stop?stop.z:.193)+.409*Math.sin(tilt)+.284
      bend=Math.acos(clamp((drop*drop+reach*reach-.265**2-.326**2)/(2*.265*.326),-1,1))
      arm=Math.atan2(reach,drop)-Math.atan2(.326*Math.sin(bend),.265+.326*Math.cos(bend))-tilt
      inwards=0
    }else if(sit){
      if(study){
        // Align elbows with the table top regardless of the student's size.
        const elbow=Math.acos(clamp((.939-(.867-.051)/size)/.265,-1,1))
        arm=elbow-tilt
        bend=1.578-elbow+.042*Math.cos(idle+s)
        inwards=.468+.063*Math.sin(idle+s)
      }else{arm=.352;bend=.698;inwards=.416}
    }else if(s<0&&(actor.takeout||actor.bottle)){
      arm=-.147+.206*c;bend=.248;inwards=.013
    }else if(s>0&&book){
      arm=.347+.035*Math.sin(idle);bend=1.934;inwards=.457
    }else if(s<0&&actor.chat){
      const motion=Math.max(0,idleHand)
      arm+=.59*motion;bend+=1.08*motion
    }
    if(cycling){
      // Hands stay on the two grips as the student's weight moves
      // from the saddle to the side of the bicycle.
      set(pivot,trunk,.203*s,.409,0,-tilt,roll)
      pivot.multiply(rotation.makeRotationX(arm+tilt))
    }else set(pivot,trunk,.203*s,.409,0,arm,.112*s)
    add(close&&coat?'padded-sleeve':'sleeve',pivot,outfit[0])
    set(sub,pivot,0,-.265,0,bend,-s*inwards)
    add(close?'hands':'arm',sub,close?skinTones[style]:undefined)
    if(jacket&&(close||coat))add(close&&coat?'padded-arm':'jacket-arm',sub,outfit[0])
    if(close&&!jacket&&s===-1)add('watch',sub)
    if(s>0&&book)add('phone',sub)
    if(s<0&&close&&actor.bottle){
      set(temp,sub,-.014,-.336,-.018,-arm-bend-tilt+.135*wave,.063)
      add('bottle',temp)
    }
    if(s<0&&close&&actor.takeout){
      // The handles follow the hand; gravity keeps the bag nearly
      // upright while the arm swings forward and back.
      set(temp,sub,0,-.326,0,-arm-bend-tilt+.106*wave,.051)
      add('meal-bag',temp)
    }
  }
}

export function students(scene,ctx,visible){
  const {site}=ctx,actors=schedule(ctx)
  const {add,clear,commit,casters}=library(scene)
  const [beamX,beamZ]=site.badgeProjector
  const nearby=[],group=[],coords=[0,0,0],area=new Float32Array(actors.length*4)
  let supperStart=0,until=0
  for(const [index,a] of actors.entries()){
    // Paths use absolute time. Skip solving the route, stops and bicycle
    // lean when even its nearest point is outside the simulation radius.
    // Reserve another 3 m for lane offsets and people walking abreast.
    let x0=Infinity,z0=Infinity,x1=-Infinity,z1=-Infinity
    for(const [x,z] of a.path??[[a.x,a.z]]){
      x0=Math.min(x0,x);z0=Math.min(z0,z)
      x1=Math.max(x1,x);z1=Math.max(z1,z)
    }
    area.set([x0-124,z0-124,x1+124,z1+124],4*index)
    a.outfit=colors[a.colors]
    a.style=a.earbuds?1:1+(a.pony?2:0)+(index%2)
    a.cap=a.runner&&index%3===1
    a.jacket=index%3!==0&&a.colors!==8
    a.chat=!a.path&&!a.sit&&!a.book&&!a.staff
  }
  const update=(player,t,dt,enabled,mode,winter=false,following=true)=>{
    if(!following)until=Math.min(until,t-supperStart)
    const p=player.pos
    clear()
    nearby.length=group.length=0
    for(let i=0;i<actors.length;i++){
      const a=actors[i],active=enabled&&(mode!==2||i%3===2||a.sit||a.staff||a.supper||a.teaching)
      a.coat=winter&&!a.staff&&!a.sit&&!a.runner&&(!a.cycle||a.paired||a.crossing||a.crossingMate||a.cornerRider)&&(a.supper||i%4!==0)
      if(a.seat)a.seat.occupied=false
      if(!active||a.seat&&player.bench===a.seat)continue
      const j=4*i
      if(p.x<area[j]||p.x>area[j+2]||p.z<area[j+1]||p.z>area[j+3]){a.rotation=null;continue}
      a.stepTime=a.supper?walkClock(a,t-supperStart,until):t
      let [x,z,ang]=position(a,a.stepTime,coords)
      const d=(x-p.x)**2+(z-p.z)**2
      if(d>121*121||a.sit&&a.seat.inside&&d>51*51){a.rotation=null;continue}
      if(a.path&&d<(a.cycle?57:13)){
        const dx=p.x-x,dz=p.z-z
        const lateral=dx*Math.cos(ang)-dz*Math.sin(ang)
        const approach=-dx*Math.sin(ang)-dz*Math.cos(ang)
        if(approach>-(a.cycle?1.55:a.supper?2.389:.6)&&Math.abs(lateral)<(a.cycle?1.09:a.friend?.61:.87)){
          const s=a.friend&&Math.abs(lateral)<.636?a.friend:Math.abs(a.side)>.3?Math.sign(a.side):lateral>0?-1:1
          a.side=damp(a.side,s*((a.cycle?1.27:1.05)-Math.abs(lateral)*.53),a.cycle?3.38:7.4,dt)
        }else a.side=damp(a.side,0,3.45,dt)
        const u=x+a.side*Math.cos(ang),v=z-a.side*Math.sin(ang)
        if(site.valid(u,v,.28)&&(!a.cycle||site.canRide(u,v,ang)&&Math.abs(site.floor(u,v))<.024)){x=u;z=v}
        else if((a.supper||a.teaching)&&!a.cycle){
          // In a tight aisle use the available shoulder, rather than
          // stepping fully sideways and suddenly snapping back in line.
          for(let j=4;j>0;j--){
            const k=a.side*j*.2,h=x+k*Math.cos(ang),l=z-k*Math.sin(ang)
            if(site.valid(h,l,.236)){x=h;z=l;break}
          }
        }
      }else a.side=0
      if(!a.sit&&(x-p.x)**2+(z-p.z)**2<.17)continue
      a.rotation=a.rotation===null||a.cycle?ang:a.rotation+wrap(ang-a.rotation)*(1-Math.exp(-dt*8))
      a.sceneX=x;a.sceneZ=z;a.distance2=(x-p.x)**2+(z-p.z)**2
      nearby.push(a)
      if(a.cues&&a.distance2<38**2)group.push(a)
    }
    if(group.length)for(const a of nearby)if(a.distance2<37**2)passGroup(site,group,a,p,dt)
    // Capacity is per mesh. Never let the scheduling order hide a classmate
    // who is sitting right by the player or occupies a nearby chair.
    nearby.sort((a,b)=>a.distance2-b.distance2)
    nearby.length=Math.min(94,nearby.length)
    for(let i=0;i<nearby.length;i++){
      const a=nearby[i],x=a.sceneX,z=a.sceneZ
      if(a.seat)a.seat.occupied=true
      a.close=i<34&&a.distance2<(a.close?29*29:26*26)
      // Simulation, seat occupancy, avoidance and lamp shadows still
      // include everyone nearby. Keep the crest projector's casters too.
      const y=a.seat?a.seat.y:site.floor(x,z)
      if(visible(x,y+1,z)||mode===2&&(x-beamX)**2+(z-beamZ)**2<8**2)
        pose(add,a,x,y,z,a.rotation,a.stepTime,a.speed>0)
    }
    commit()
  }
  return {actors,casters,update,nearby,startWalk(t){
    supperStart=t;until=Infinity
    for(const a of actors)if(a.supper){a.side=a.avoid=0;a.rotation=null}
  }}
}
