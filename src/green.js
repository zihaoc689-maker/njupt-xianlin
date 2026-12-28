import * as T from 'three'
import {Batch,Instances,M,shadowPrefix} from './mesh.js'
import {X,Z,rng,frame,TAU,arc,along,clamp,contains,offset,pt,dist,Grid,DEG} from './math.js'
import {landscape} from './garden.js'
import {borderHedges} from './forecourt.js'
import {courtPark} from './ballgames.js'
import {growFields,bedding} from './flowers.js'
import {canopyAtlas,card} from './leaves.js'
import {treeGeometry,species as treeTypes} from './arbor.js'
import {boundary,inLake,inRect,lakes,walkBoundary} from './site.js'
import {lawn,understory,fallingBlossom} from './groundcover.js'
import {deciduous,dormant} from './dormant.js'
import {winterPlane} from './winter-plane.js'
import {place} from './details.js'
import {rounds} from './roads.js'
import {curbFall,treeStays} from './roadside.js'
import {tilt,labCourt} from './blocks.js'

function treeGrille(b){
  const c=0x61605a
  b.floor(0,.006,0,1.603,1.603,0x62533f,0,M.gravel)
  for(let k=0;k<4;k++){
    const g=frame(0,0,k*Math.PI/2)
    b.cub(g,0,.024,.782,1.598,.039,.055,0x9d9587,M.rock)
    b.cub(g,0,.018,.699,1.439,.029,.117,c,M.metal)
    for(let j=-6;j<=6;j++){
      const u=j*.103,v=Math.max(.328,Math.abs(u))+.014
      b.cub(g,u,.021,(.714+v)*.5,.059,.024,.714-v,c,M.metal)
    }
    b.cub(g,0,.023,.335,.713,.029,.048,c,M.metal)
    b.cub(g,0,.021,.501,.984,.022,.039,c,M.metal)
    b.post(...g(.611,.689),.029,.046,.032,0xa59e80,7)
  }
}

export function plant(ctx){
  const {site,b}=ctx,known=new Grid(),forest=[]
  let r=rng(13377)
  for(let [f,w,d] of ctx.flowers)site.gardens.push(site.reserve(f.x,f.z,w,d,f.a))
  const record=(x,z,size,species,manual=false,canOverlap=false,inBed=false)=>{
    if(site.covered(x,z,.65,site.elevation(x,z)+11*size))return
    if(site.reserved.at(x,z).some(o=>o.motors&&Math.abs((x-o.x)*o.c-(z-o.z)*o.s)<o.w+.52&&Math.abs((x-o.x)*o.s+(z-o.z)*o.c)<o.d+.52))return
    if(!manual&&site.outerRoadAt(x,z,.89))return
    if(!manual&&(site.blocked(x,z,.58)||site.roadAt(x,z,.67)||inLake(x,z)))return
    if(!canOverlap&&known.at(x,z).some(t=>(t.x-x)**2+(t.z-z)**2<((size+t.s)*1.95)**2))return
    const tree={x,z,y:inBed?site.floor(x,z):site.elevation(x,z),s:size,a:r(0,TAU),sy:size*r(.89,1.12),species}
    if(species==='wish'){
      tree.a=0
      tree.sy=1.282
    }
    if(species==='platanus'){
      tree.y=site.floor(x,z)
      tree.sy=.977+tree.sy*.066
    }
    if(species==='willow')tree.trim=!!site.roadAt(x,z,7.42)||site.squares.some(q=>
      Math.abs((x-q.x)*q.c-(z-q.z)*q.s)<q.w+5.7&&Math.abs((x-q.x)*q.s+(z-q.z)*q.c)<q.d+5.7)
    forest.push(tree);known.add(x,z,6,6,tree)
    if(contains(walkBoundary,x,z)){
      site.pole(x,z,Math.max(.16,(species==='wish'?.511:.26)*size),'tree',tree.y+6)
      site.treeMap.push(tree)
      const finish=site.floor(x,z)
      const strip=site.roadAt(x,z)
      const plaza=site.reserved.at(x,z).find(p=>p.type&&inRect(x,z,p,-.38))
      if(!inBed&&species!=='platanus'&&tree.y<.09&&(plaza||strip?.type==='axis')&&finish<.157){
        place(ctx,'tree-grate',frame(x,z,plaza?.angle||0),finish+.007,treeGrille,65)
      }
    }
  }
  for(const t of ctx.trees)record(...t,true)
  const sequence=r
  r=rng(482)
  for(const t of site.canteenGrove.trunks)record(...t,true,true)
  for(const t of site.lanOrchard)record(...t,true)
  r=rng(7238128)
  for(const t of site.southRide.trees)record(...t,true)
  // The small trees outside Mei sit in soil cut out of a paved apron.
  // Use a separate seed so the tree shapes elsewhere stay unchanged.
  r=rng(4241450)
  for(const t of site.southRide.orchard)record(...t,true,false,true)
  for(const t of site.southRide.bayTrees)record(...t,true,false,true)
  // These small adjacent wells are set out individually. Some crowns
  // overlap above the pavement while the trunks stay in separate pits.
  r=rng(137671)
  for(const t of site.lanBeds)record(...t,true,true,true)
  r=rng(844217)
  for(const t of site.southGate.trees)record(...t,true)
  r=sequence
  for(let [u,v] of rounds){
    // Both survey islands have their own planting plans.
    if(u===1468||u===1519||u===835||u===871)continue
    const x=X(u),z=Z(v)
    for(let j=0;j<6;j++)record(x+Math.cos(j*TAU/6)*4,z+Math.sin(j*TAU/6)*4,r(.5,.91),j%3?'cherry':'camphor',true,true)
    record(x,z,1.12,'camphor',true)
  }
  const roadSpecies=['camphor','plane','plane','camphor','plane','camphor','cherry']
  // Split the original planting sequence into independent belts. A new
  // junction on the west bend must not reshuffle other streets or woods.
  for(const st of site.streets){
    if(st.name==='西门')r=rng(2062482507)
    if(st.type==='round'||st.type==='bridge'||st.type==='axis'||st.promenade||st.width<6.6)continue
    for(let s of [-1,1]){
      const species=roadSpecies[Math.floor(r(0,7))]
      const path=offset(st.path,s*(st.width*.5+st.walk+1.44))
      along(path,9.17,(x,z)=>{
        if(st.survey?.(x,z)||st===site.southRide.main&&site.squares.some(p=>p.memorial&&inRect(x,z,p,.85)))return
        if(site.blocked(x,z,1.8)||site.roadAt(x,z,.73,st)||inLake(x,z))return
        if(x>-24&&x<55&&z>-660&&z<-518||Math.abs(z+577)<9&&x>110&&x<173)return
        const [u,v]=labCourt.local(x,z)
        const bend=st.name==='鼎山西路'&&Math.abs(u)<141&&v>28
        record(x,z,r(.77,1.04),bend?'camphor':species,true)
      },3.7)
    }
  }
  // Tree belts, flowering slopes and the open sight line from the wishing tree.
  r=rng(2966305646)
  const zones=[
    [1192,2463,1412,2740,240,'camphor'],[1236,2191,1376,2470,122,'cherry'],
    [911,1426,1413,1897,1480,'cedar'],[940,1454,1369,1881,530,'camphor'],
    [748,1872,1158,1983,124,'cherry'],[742,2200,818,2942,265,'cedar'],
    [699,3196,1048,3279,72,'camphor'],[1480,2734,1800,3010,202,'plane'],
    [1381,413,1533,781,126,'camphor'],[511,1209,803,1410,125,'cherry'],
    [1081,383,1424,600,122,'plane'],[320,829,746,1134,107,'camphor'],
    [1243,2660,1475,2819,116,'camphor'],[686,1758,951,1972,47,'ginkgo']
  ]
  const keepOpen=(u,v)=>(
    u>802&&u<827&&v>2288&&v<2701||u>770&&u<946&&v>1911&&v<2077||
    u>=804&&u<=1215&&v>1980&&v<2186 || u>958&&u<1224&&v>2848 || u>1344&&u<1493&&v>1365&&v<1566 ||
    u>370&&u<570&&v>1440&&v<1590||u>1096&&u<1254&&v>1851&&v<1971)
  for(let [x1,z1,x2,z2,n,species] of zones)for(let i=0;i<n;i++){
    const u=r(x1,x2),v=r(z1,z2),x=X(u),z=Z(v)
    if(keepOpen(u,v)||!contains(boundary,x,z)||!site.clear(x,z,1.2))continue
    if(x1===911&&site.elevation(x,z)<1.2)continue
    record(x,z,r(.68,1.42),r()>.82?'plane':species,false,species==='cedar')
  }
  r=rng(1287543320)
  for(let i=0;i<9550;i++){
    const u=r(181,1845),v=r(375,3310)
    const [x,z]=pt(u,v)
    if(keepOpen(u,v)||!contains(boundary,x,z)||inLake(x,z)||!site.clear(x,z,2.7))continue
    const species=['plane','camphor','camphor','cherry','cedar','plane'][Math.floor(r(0,6))]
    record(x,z,r(.68,1.28),species)
  }
  r=rng(468721208)
  for(let delta of [-14,-27,5,10]){
    // Split planting at the south stadium so widening a fenced court
    // cannot move the rest of the woods around the campus boundary.
    let afterCourts=delta===5?3355482069:delta===10?633652313:0
    for(let [i,start] of boundary.entries()){
      const end=boundary[(i+1)%boundary.length]
      const path=offset([start,end],delta)
      along(path,9,(u,v)=>{
        if(afterCourts&&start[0]===X(1813)&&v>Z(1800)){
          r=rng(afterCourts)
          afterCourts=0
        }
        const x=u+r(-2,2),z=v+r(-2,2)
        if(!site.clear(x,z,2)||inLake(x,z))return
        record(x,z,r(.94,1.64),r()>.4?'camphor':'plane')
      },r(0,9))
    }
  }
  r=rng(2512207384)
  for(const [x,z,size,sp] of ctx.waterGrove)if(site.clear(x,z,1.05))record(x,z,size,sp)
  for(const [x,z,size,sp] of ctx.saplings||[])if(site.clear(x,z,.9))record(x,z,size,sp)
  // Low avenue trees repeat the building axes inside the academic courts.
  // Add them last so their denser spacing cannot change the older parkland.
  let garden=rng(51920)
  const mat=frame(...pt(855,1371),tilt)
  const courtTree=(x,z,s,sp)=>{
    if(!contains(boundary,x,z)||inLake(x,z)||!site.clear(x,z,1.26)||
       site.elevation(x,z)>.11||site.blocked(x,z,3.14*s,5))return
    record(x,z,s,sp)
  }
  // The exposed west return has a deep, staggered buffer of foliage.
  for(const x of [-55.6,-47.4,41.32])for(let j=-4;j<=4;j++){
    const d=x>0?8.12:8.71
    const z=j*d+(x< -50?4.29:0)
    const sp=j%4===1?'ginkgo':j%3===1?'plane':'camphor'
    courtTree(...mat(x+garden(-.42,.404),z+garden(-.457,.571)),garden(.71,x>0?.884:1.23),sp)
  }
  for(const side of [-1,1])for(let j=-3;j<=3;j++){
    if(Math.abs(j)<1)continue
    courtTree(...mat(j*9.76,side<0?-43.25:39.43),garden(.67,.97),j%2?'camphor':'ginkgo')
  }
  for(const st of site.streets){
    if(st.type!=='street'||st.width>5.25)continue
    if(st.gym)garden=rng(3561343092)
    for(const side of [-1,1]){
      const sp=garden()<.44?'camphor':garden()>.53?'ginkgo':'plane'
      along(offset(st.path,(st.width*.5+2.329)*side),11.13,(x,z)=>{
        if(garden()<.24||z> -725||Math.abs(x+207)<57&&Math.abs(z+1038)<51)return
        courtTree(x,z,garden(.67,.937),sp)
      },garden(3.3,7.92))
    }
    if(st===site.labAccess)garden=rng(1214577489)
  }
  courtPark(ctx,courtTree)
  // Preserve the seeded campus layout. Thin the outlying belt only after
  // it has been planted, including the aprons leading through the gates.
  for(const t of forest)if(t.species==='platanus'&&(t.z> -166||t.x<0&&t.z< -208)){
    t.pollarded=true
    winterPlane(ctx,t)
  }
  ctx.forest=forest.filter(t=>!t.pollarded&&(!site.outerRoadAt(t.x,t.z,.77)||contains(boundary,t.x,t.z)))
  borderHedges(ctx)
  treeStays(ctx)
  curbFall(ctx)
  ctx.blooms=growFields(ctx)
}


function leafDepth(tex){
  const mat=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide})
  mat.onBeforeCompile=s=>{
    s.uniforms.leaves={value:tex}
    s.vertexShader='attribute float styleId;varying float vK;varying vec2 vL;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vK=styleId;vL=uv;')
    s.fragmentShader='uniform sampler2D leaves;varying float vK;varying vec2 vL;\n'+s.fragmentShader.replace('#include <alphatest_fragment>','if((vK==18. || vK==27. || vK==54.) && texture2D(leaves,vL).a<.425) discard;')
  }
  return mat
}
export function vegetation(scene,material,ctx,parts,weather) {
  const {forest,b}=ctx, tex=canopyAtlas(), depth=leafDepth(tex)
  const t=new T.Matrix4(),v=new T.Vector3()
  const pools={}, types=treeTypes,seasonal=[]
  for(const sp of types){
    const group=pools[sp]=[]
    const amount=forest.filter(o=>o.species===sp).length
    const forms=sp==='camphor'?4:2
    for(let level=0;level<=2*forms;level++){
      const lod=Math.floor(level/forms)
      const tree=new T.InstancedMesh(treeGeometry(sp,lod,b.atlas,level%forms),material,amount)
      tree.instanceMatrix.setUsage(T.DynamicDrawUsage)
      tree.matrixAutoUpdate=false;tree.receiveShadow=lod!==2;tree.castShadow=lod!==2;tree.customDepthMaterial=depth
      tree.frustumCulled=false;tree.count=0
      // Solid buildings first, then close leaves before the distant canopy.
      tree.renderOrder=4+lod
      tree.userData.hidden=[]
      tree.userData.front=[]
      const geo=tree.geometry
      if(lod!==2)shadowPrefix(geo,sp==='camphor'?.008:undefined)
      geo.name=sp+'-'+level
      if(deciduous(sp))seasonal.push(winter=>{
        // Keep identical placement, scale and collision volumes in both
        // seasons. Allocate winter buffers only on the first winter view.
        let bare=tree.userData.dormant
        if(winter&&!bare){
          bare=tree.userData.dormant=dormant(sp,lod,b.atlas,level%forms)
          bare.name=sp+'-winter-'+level
          if(lod!==2)shadowPrefix(bare,.0046)
        }
        tree.geometry=winter?bare:geo
      })
      tree.onBeforeShadow=()=>{
        tree.count=tree.userData.casters
        tree.geometry.setDrawRange(0,tree.geometry.userData.shadowPrefix??Infinity)
      }
      tree.onAfterShadow=()=>{tree.count=tree.userData.view;tree.geometry.setDrawRange(0,Infinity)}
      scene.add(tree);group.push(tree)
    }
  }
  // Static transforms are computed once. Keep the visible instances at
  // the front of each buffer and append off-screen casters only for the sun.
  const matrices=new Float32Array(forest.length*16),distances=new Float32Array(forest.length)
  const byNear=(i,j)=>distances[i]-distances[j],lastSun=new T.Vector3()
  for(const [i,f] of forest.entries()){
    f.variant=f.species==='camphor'?Math.abs(Math.floor(f.x*36.72+f.z*83.847))%4:(f.trim??f.a>Math.PI)?1:0
    t.makeRotationY(f.a).scale(v.set(f.s,f.sy,f.s)).setPosition(f.x,f.y,f.z)
    t.toArray(matrices,i*16)
  }
  const draw=(o,i)=>{
    const dst=o.instanceMatrix.array,pos=16*o.count++,start=16*i
    for(let k=0;k<16;k++)dst[pos+k]=matrices[start+k]
  }
  let season=false,lx=Infinity,lz=Infinity,lastView=false,lastDetail=1,lastAspect=0,lastFov=0,lastHorizon=0
  const grass=lawn(scene,material,ctx),facing=new T.Vector3(),lastFacing=new T.Vector3(),lastEye=new T.Vector3()
  const prepare=(x,z,aerial=false,detail=1,camera=null,horizon=550)=>{
    const aspect=camera?.aspect??0,fov=camera?.fov??0
    if(season!==weather.winter){
      season=weather.winter
      for(const change of seasonal)change(season)
      lx=Infinity
    }
    const dir=weather.u.uSun.value
    if(camera)camera.getWorldDirection(facing)
    if((x-lx)**2+(z-lz)**2<1.48&&lastSun.dot(dir)>.99987&&lastView===aerial&&lastDetail===detail&&
      lastAspect===aspect&&lastFov===fov&&Math.abs(lastHorizon-horizon)<5&&
      (!camera||aerial||facing.dot(lastFacing)>.9992&&camera.position.distanceToSquared(lastEye)<1.48))return
    lx=x;lz=z;lastView=aerial;lastDetail=detail;lastAspect=aspect;lastFov=fov;lastHorizon=horizon
    if(camera)lastEye.copy(camera.position)
    lastFacing.copy(facing);lastSun.copy(dir)
    // A horizontal cone contains the frustum AND its reflection in the lake.
    // Widen it for pitch, camera orbit, crown extent and the next few frames.
    const h=Math.hypot(facing.x,facing.z)||1
    const tx=facing.x/h,tz=facing.z/h
    const ytan=Math.tan(.5*fov*DEG)
    const half=Math.atan2(ytan*aspect,h-ytan*Math.abs(facing.y))+.107
    const full=!camera||aerial||half>1.54
    const sn=Math.sin(half),cs=Math.cos(half)
    const visible=(u,v,r)=>{
      if(full)return true
      const dx=u-camera.position.x,dz=v-camera.position.z
      return Math.abs(dx*tz-dz*tx)*cs<(dx*tx+dz*tz)*sn+r+3.7
    }
    grass(x,z,aerial,detail,visible)
    for(const species of types)for(const o of pools[species]){
      o.count=0;o.userData.hidden.length=o.userData.front.length=0
    }
    // A tree behind the viewer can still cast into the view. Bound the
    // shadow by sweeping its crown down the light ray to the water level.
    // Reject a sweep only when neither end can reach the view cone.
    const side=weather.lightRight,up=weather.lightUp,target=weather.sun.target.position
    const spans=weather.sun.shadow.camera.right+4
    const caster=(f,bounds)=>{
      if(full)return true
      const radius=bounds.radius*Math.max(f.s,f.sy)+3.1
      const cx=f.x+Math.cos(f.a)*bounds.center.x*f.s+Math.sin(f.a)*bounds.center.z*f.s
      const cz=f.z-Math.sin(f.a)*bounds.center.x*f.s+Math.cos(f.a)*bounds.center.z*f.s
      const cy=f.y+bounds.center.y*f.sy
      const dx=cx-target.x,dz=cz-target.z
      if(Math.abs(side.x*dx+side.z*dz)>spans+radius||
         Math.abs(up.x*dx+up.y*(cy-target.y)+up.z*dz)>spans+radius)return false
      const t=(cy+radius+3)/Math.max(.104,dir.y)
      // Signed distances to the two vertical side planes are linear
      // along this sweep. Include the entire crown and camera movement.
      const ax=cx-camera.position.x,az=cz-camera.position.z
      const off=ax*tz-az*tx,forward=ax*tx+az*tz
      const endOff=off-t*(dir.x*tz-dir.z*tx)
      const endForward=forward-t*(dir.x*tx+dir.z*tz)
      const margin=radius+t*.026+4
      return Math.min(off*cs-forward*sn,endOff*cs-endForward*sn)<margin&&
        Math.min(-off*cs-forward*sn,-endOff*cs-endForward*sn)<margin
    }
    const near=(detail===0?23:detail===2?56:39)**2,mid=(detail===0?84:140)**2
    for(let i=0;i<forest.length;i++){
      const f=forest[i],d2=(x-f.x)**2+(z-f.z)**2
      if(!aerial&&d2>horizon*horizon)continue
      const group=pools[f.species],last=group.length-1
      const level=aerial?last:d2<near?f.variant:d2<mid?(last>>1)+f.variant:last
      const o=group[level]
      if(visible(f.x,f.z,f.s*(f.species==='wish'?11:7.6))){
        distances[i]=d2
        o.userData.front.push(i)
      }else if(o.castShadow&&detail>0&&caster(f,o.geometry.boundingSphere))o.userData.hidden.push(i)
    }
    for(const species of types)for(const o of pools[species]){
      const data=o.userData
      if(!aerial)data.front.sort(byNear)
      for(const i of data.front)draw(o,i)
      data.view=o.count
      for(const i of data.hidden)draw(o,i)
      data.casters=o.count
      o.visible=o.count>0
      if(o.visible){
        o.instanceMatrix.clearUpdateRanges()
        o.instanceMatrix.addUpdateRange(0,o.count*16)
        o.instanceMatrix.needsUpdate=true
      }
      o.count=data.view
    }
  }
  const r=rng(3818)
  const blooms={pink:0xf393c9,rose:0xe33652,sun:0xffc323,lime:0x99bb38,green:0x569133,violet:0xbd8bff}
  for(const [key,color] of Object.entries(blooms)){
    const bush=new Batch(b.atlas,true)
    let bloom=key!=='lime'&&key!=='green'
    for(let i=0;i<8;i++){
      let a=i*2.399
      const x=Math.sin(a)*.21,z=Math.cos(a)*.21
      card(bush,4,x,.43,z,1,.97,a,(i%3-1)*.71,i%2?0x75a633:0x3d7f2d)
      if(bloom)card(bush,6,x,.79,z,.93,.63,a,(i%3-1)*.86,color)
      else card(bush,4,x,.79,z,1.11,.65,a,.89,color)
    }
    const tips=new Batch(b.atlas,true)
    bedding(tips,bloom,key.length,color,new T.Color(color).lerp(new T.Color(0xffffff),.178).getHex())
    const woven=new Instances(tips.bake(),material,13,12,false)
    const bushes=new Instances(bush.bake(),material,153,120)
    for(const {f,w,d,h,rise,flower,mask} of ctx.beds){
      if(flower!==key)continue
      const rows=Math.max(1,Math.round((d-.23)/.69)),cols=Math.max(1,Math.round((w-.23)/.69))
      const sx=(w-.16)/cols,sz=(d-.16)/rows
      for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
        const u=(i+.5-cols/2)*sx,v=(j+.5-rows/2)*sz
        if(mask&&!contains(mask,u,v))continue
        const local=f(u,v)
        const angle=r(0,TAU),height=rise*r(.85,1.13)
        bushes.add(local[0],h,local[1],angle,sx*1.42,height,sz*1.42)
        woven.add(local[0],h,local[1],angle,sx*1.211,height,sz*1.211)
      }
    }
    const prev=parts.length
    bushes.flush(scene,parts)
    woven.flush(scene,parts)
    for(let i=prev;i<parts.length;i++){
      parts[i].mesh.customDepthMaterial=depth
      if(bloom&&parts[i].mesh.geometry===woven.geometry)parts[i].flowering=true
    }
  }
  understory(scene,material,ctx,parts,depth)
  landscape(ctx,scene,material,parts,depth,card)
  return {tex,prepare,depth,blossom:fallingBlossom(scene,material,ctx)}
}

