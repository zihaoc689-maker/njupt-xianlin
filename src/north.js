import {X,Z,pt,pts,frame,TAU,arc,DEG,along,dist,curve,middle,rng,lerp} from './math.js'
import {M} from './mesh.js'
import {kai,red,cream,blue,trim,gold,grey,ink,iron,entry,solid,column,hall,stairs,rock} from './architecture.js'
import {bed,pavilion} from './south.js'
import {tilt as rot,training,labCourt} from './blocks.js'
import {serviceGarden} from './service-garden.js'
import {officeWings} from './office-wings.js'
import {clinic} from './clinic.js'
import {activityHouse} from './activity-house.js'
import {bollard} from './street-models.js'
import {tripod} from './cauldron.js'
import {campusGate} from './entrance.js'
import {memorial} from './memorial.js'
import {automationWing,crossCentre} from './automation-wing.js'
import {laboratory,auditorium,materialsWing} from './sciences.js'
import {flexLaboratory} from './flex-lab.js'
import {opticalBuildings} from './optical-front.js'
import {artsPaving} from './grove-court.js'
import {computingWings} from './grove-plan.js'
import {computingBridge,computingReturn,computingRear,trainingRear} from './grove-labs.js'
import {labParking} from './grove-street.js'
import {trellisPath} from './grove-trellis.js'
import {groveArts} from './grove-arts.js'
import {labForecourt} from './forecourt.js'

export function sciences(ctx){
  const {b,site}=ctx
  function lab(f,width,depth,title,s=1,door=0,levels=5,rear=null,tower){
    const g=f.sub(0,depth/2),h=4.28*levels
    hall(ctx,f,width,depth,levels,'lab',{flat:false,bay:3.54,skip:tower?[0,2,s>0?1:3]:rear?[0,2]:[0],color:0xe9ddc0,accent:0xc5bda8})
    laboratory(ctx,f,width,depth,levels,title,s,door,tower)
    rear?.(ctx,f,width,depth,levels,s)
    const sign=f.sub(-s*width*.5,0,-s*Math.PI/2)
    b.cub(sign,0,h*.46,.16,3.12,h*.82,.38,cream,M.clad)
    b.label(sign,0,h*.48,.379,2.2,Math.min(title.length*2.3,15.48),title,ink,{vert:true,size:54,bold:500})
    site.plaza(...g(0,3.91),width+2.45,8.66,f.a)
    // Link each door to the actual inner street. A lawn gap used to
    // admit randomly planted tree stays exactly in front of the bike pin.
    if(door===0&&title!=='计算机学科楼'){
      const limits=[site.scienceFront.court,site.scienceFront.cross]
      let reach=8
      while(reach<24&&!limits.includes(site.roadAt(...g(0,reach))))reach+=.125
      if(reach<24){
        const start=8.098,end=reach+.832
        const walk=site.plaza(...g(0,(start+end)/2),4.013,end-start,g.a,'slab')
        walk.motors=true
      }
    }
    ctx.bikes.push([g.sub(width*.198,4.02),14])
    return f
  }
  // Computer science block fans around the brick-clad Zhongxing Hall.
  for(const [f,w,d,s] of computingWings)lab(f,w,d,'计算机学科楼',s,0,5,computingRear,computingReturn)
  const hinge=labCourt
  auditorium(ctx,hinge)
  computingBridge(ctx)
  labForecourt(ctx,hinge)
  lab(frame(...pt(718,1701),rot),76.8,22.42,'电子学科楼',1,0,5,trainingRear)
  lab(frame(...pt(753,1772),rot),70.8,20.32,'自动化学科楼',1,0,5,automationWing)
  opticalBuildings(ctx)
  lab(training,50.89,20.43,'工程训练楼',-1,0,4,trainingRear)
  const earth=lab(frame(...pt(870,1713),rot),47.44,19.9,'地生学科楼',-1,0,4)
  crossCentre(ctx,earth)
  groveArts(ctx)
  artsPaving(site)
  trellisPath(site)
  labParking(ctx)
  // Four-storey materials building with louvred red frame and rooftop ducts.
  const mat=frame(...pt(855,1371),rot)
  for(let s of [-1,1]){
    const wall=mat.sub(0,s*23.1,s>0?0:Math.PI)
    hall(ctx,wall,66,17.03,4,'material',{floor:4.91,skip:[0,1,3],color:0xc9cbcb,flat:true})
    hall(ctx,mat.sub(s*25.77,0,Math.PI/2),30.21,14.58,4,'material',{floor:4.91,color:0xb4c0c2,flat:true,skip:[s>0?0:2]})
    materialsWing(ctx,wall,mat.sub(s*33.15,0,s*Math.PI/2),s<0)
  }
  site.plaza(...pt(855,1371),77.22,78.52,rot)
  flexLaboratory(ctx,mat.sub(0,-31.615,Math.PI))
  site.lights.push({x:mat.x,z:mat.z,r:18})
  ctx.flowers.push([frame(...pt(694,1317),rot),47,78,'violet'])
  ctx.flowers.push([site.westSide.summer,58.213,32.37,'sun'])
  ctx.signposts.push([...pt(656,1673),-1.12,'学科楼群','computer','auto'])
}

export function activity(ctx){
  const {b,site}=ctx
  activityHouse(ctx)
  clinic(ctx)
  officeWings(ctx)
  serviceGarden(ctx)
  ctx.signposts.push([...site.services.frame(54.943,14.437),rot+Math.PI*.5,'学生事务服务中心','theatre','square'])
  for(let [u,v,a,name] of [[643,833,rot+Math.PI,'北门'],[700,2089,-Math.PI/2,'西门']]){
    campusGate(ctx,frame(...pt(u,v),a),name)
  }
  memorial(ctx)
  for(const f of ctx.lots)site.plaza(...f(),4,29,f.a,'gravel')
  site.plaza(...pt(1191,1918),35.22,35.22,0,'stone')
  site.grade()
  ridge(ctx)
}

function ridge(ctx){
  const {site,b}=ctx
  const peak=frame(...pt(1142,1656))
  const y=site.elevation(peak.x,peak.z)
  pavilion(ctx,peak,5.4,y,'鼎山')
  site.reserve(peak.x,peak.z,42,38)
  for(let k=0;k<16;k++){
    const a=k*TAU/16
    const p=peak(Math.sin(a)*10,Math.cos(a)*10)
    const h=site.elevation(...p)
    if(k%4===1)ctx.benches.push([p[0],p[1],a,h])
    if(k%2===1)continue
    if(!site.roadAt(...p,.42))bollard(ctx,...p,h,4.11)
  }
  const plaza=frame(...pt(1191,1918))
  tripod(ctx,plaza)
  for(let s of [-1,1])for(let j=0;j<4;j++){
    const phi=.49+j*.73
    const g=plaza.sub(s*Math.sin(phi)*15,Math.cos(phi)*15,s*phi)
    bed(ctx,g,5,1.91,'rose',.24,.48)
    ctx.benches.push([...g(0,-1.77),g.a+Math.PI])
  }
  ctx.signposts.push([...plaza(-5.44,-8.66),0,'青春广场','peak','laurel'])
  for(const st of site.streets)if(st.type==='trail') {
    along(st.path,9.2,(x,z,a,i)=>{
      const f=frame(x,z,a),[u,v]=f(0,2.12),h=site.elevation(u,v)
      if(site.blocked(u,v,.38)||h<.1||Math.hypot(u-peak.x,v-peak.z)<8.8)return
      if(!site.roadAt(u,v,.172))bollard(ctx,u,v,h,5)
    })
  }
}

