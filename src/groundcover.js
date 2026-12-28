import * as T from 'three'
import {Batch,Instances,M} from './mesh.js'
import {rng,TAU,along,offset,contains,frame,clamp,smooth} from './math.js'
import {inLake,inRect,boundary} from './site.js'
import {card} from './leaves.js'
import {dx} from './dingxin.js'

function meadow(site,x,z,pad) {
  if(!contains(boundary,x,z)||inLake(x,z)||site.roadAt(x,z,pad))return false
  if(site.reserved.at(x,z).some(o=>!o.meadow&&inRect(x,z,o,pad)))return false
  if(site.surfaces.at(x,z).some(o=>inRect(x,z,o,pad)))return false
  return !site.blocked(x,z,pad,site.elevation(x,z))
}

// A notched petal with two cupped lobes. The wind acts in world space and
// each tree has a fixed random phase. Walking away or moving the camera
// cannot restart a fall, and the end of each arc meets the local slope.
export function fallingBlossom(scene,material,ctx){
  const {site}=ctx
  const b=new Batch(ctx.b.atlas,true),limit=432
  const base=[0,.0024,-.015],ridge=[0,0,.001],notch=[0,.0034,.0111]
  for(const s of [-1,1]){
    const a=[.0115*s,.0044,.002],tip=[.006*s,.0048,.014]
    b.tri(base,ridge,a,0xffc0ce)
    b.tri(a,ridge,tip,0xffd6df)
    b.tri(tip,ridge,notch,0xffede8)
  }
  const fall=new T.InstancedMesh(b.bake(),material,limit)
  fall.name='Flowering cherry · loose petals'
  fall.frustumCulled=fall.matrixAutoUpdate=false
  fall.instanceMatrix.setUsage(T.DynamicDrawUsage)
  fall.castShadow=false;fall.receiveShadow=true
  scene.add(fall)
  const lilac=new T.InstancedMesh(fall.geometry,material,108)
  lilac.name='Wisteria · detached petals'
  lilac.matrixAutoUpdate=lilac.frustumCulled=lilac.castShadow=false
  lilac.receiveShadow=true
  lilac.instanceMatrix.setUsage(T.DynamicDrawUsage)
  for(let i=0;i<108;i++)lilac.setColorAt(i,new T.Color(.63+.177*(i%3),.96,1.416))
  scene.add(lilac)
  const trees=site.treeMap.filter(t=>t.species==='cherry')
  const mat=new T.Matrix4(),scale=new T.Vector3(),angles=new T.Euler()
  const update=(x,z,t,air,detail)=>{
    fall.count=0;fall.visible=false
    lilac.count=0;lilac.visible=false
    if(air||!detail)return
    if(Math.abs(x-23.6)<26&&Math.abs(z+dx.trellis+.5*dx.bays*dx.pitch)<49){
      for(let i=0;i<(detail===2?108:72);i++){
        const phase=2.39996*i
        const a=(i*.739+t*(.187+.047*Math.sin(phase)))%1
        const spin=phase+7.9*a+.39*t
        const px=23.27+1.899*Math.sin(phase*2.56)-1.106*a+.251*Math.sin(spin*1.555)
        const pz=-dx.trellis-dx.pitch*dx.bays*(i*.618034%1)-a*.924+.267*Math.cos(spin*1.721)
        const range=smooth((24-Math.hypot(px-x,pz-z))/9)
        const s=range*smooth(7*a)*smooth((1-a)*11)*(1.24+.236*Math.cos(phase))
        if(s<.04)continue
        const low=site.floor(px,pz)
        const y=low+(3.26+.23*Math.sin(phase*1.37)-low)*(1-a)+.086*Math.sin(a*11.3)
        angles.set(spin,spin*2.425,.647*Math.cos(spin*2.28))
        mat.makeRotationFromEuler(angles).scale(scale.setScalar(s)).setPosition(px,y,pz)
        lilac.setMatrixAt(lilac.count++,mat)
      }
      lilac.visible=lilac.count>0
      if(lilac.visible)lilac.instanceMatrix.needsUpdate=true
    }
    const n=detail===2?9:6
    for(const tree of trees){
      const d=(tree.x-x)**2+(tree.z-z)**2
      if(d>29**2)continue
      const range=smooth((29-Math.sqrt(d))/11)
      for(let k=0;k<n&&fall.count<limit;k++){
        const phi=k*2.39996+tree.a
        const clock=t*(.139+.026*Math.sin(phi*5.262))+tree.a*.317+k*.618034
        const age=clock-Math.floor(clock)
        const spin=phi+5.761*age+.332*t
        const reach=(1.584+.785*Math.sin(phi*4.456))*tree.s
        const u=tree.x+Math.sin(phi)*reach+1.74*age+.283*Math.cos(spin*2.73)
        const v=tree.z+Math.cos(phi)*reach-.753*age+.417*Math.sin(spin*1.22)
        const top=tree.y+tree.sy*(3.92+.66*Math.sin(phi*1.624))
        const floor=site.floor(u,v)
        if(floor>top-.122||inLake(u,v))continue
        const y=top+(floor-top)*age+.059*Math.sin(9.42*age)
        const s=(1.059+.379*Math.cos(phi))*range*smooth(age*9.1)*smooth((1-age)*13.12)
        if(s<.073)continue
        angles.set(.597+1.07*Math.sin(2.45*spin),spin*2.84,.702*Math.cos(spin*3.345))
        mat.makeRotationFromEuler(angles).scale(scale.setScalar(s)).setPosition(u,y,v)
        fall.setMatrixAt(fall.count++,mat)
      }
    }
    if(!fall.count)return
    fall.visible=true
    fall.instanceMatrix.clearUpdateRanges()
    fall.instanceMatrix.addUpdateRange(0,fall.count*16)
    fall.instanceMatrix.needsUpdate=true
  }
  return update
}

// Small grass patches are deterministic in world coordinates. Cache a moving
// grid of nearby tiles so neither the whole campus nor a new random lawn has
// to be submitted each frame. The tangent plane follows the hillside slope.
export function lawn(scene,material,ctx){
  const b=new Batch(ctx.b.atlas,true),r=rng(248)
  const palette=[0x819d46,0x618e37,0x8fab45,0x6c9748,0xa1b956,0x91ae49]
  for(let i=0;i<39;i++){
    const s=Math.sqrt(r()),a=2.399*i
    const x=.21*s*Math.sin(a),z=.21*s*Math.cos(a),y=r(.034,.113)*(1.09-s*.41)
    const dir=r(0,TAU),c=Math.cos(dir),v=Math.sin(dir),w=r(.004,.0125)
    const lean=r(.008,.046),col=palette[i%6]
    const p0=[x-v*w,-.014,z+c*w],p1=[x+v*w,-.014,z-c*w]
    const p2=[x+c*lean+.014,y,z+v*lean]
    b.tri(p0,p1,p2,col,M.blade,1,[0,0,1,0,.5,1])
  }
  const size=5,n=67,extent=5
  const grass=new T.InstancedMesh(b.bake(),material,(extent*2+1)**2*n)
  grass.matrixAutoUpdate=false;grass.frustumCulled=false
  grass.instanceMatrix.setUsage(T.DynamicDrawUsage)
  grass.receiveShadow=true
  scene.add(grass)
  // Keep recently visited tiles in two bounded generations. Promoting a
  // hit keeps a stationary player's surroundings through a cache rotation.
  let recent=new Map(),prior=new Map(),limit=128
  const empty=new Float32Array(0)
  const mat=new T.Matrix4()
  const turf=ctx.site.southGate.lawn
  const make=(i,j)=>{
    const rand=rng(Math.imul(i,1737517)^Math.imul(j,1783781))
    const buf=new Float32Array(n*16)
    let count=0
    for(let a=0;a<n;a++){
      const x=(i+rand())*size,z=(j+rand())*size
      if(inRect(x,z,turf,-.316)){
        if(turf.slabs.some(q=>inRect(x,z,q,.243))||ctx.site.blocked(x,z,.294))continue
        const theta=rand(0,TAU),u=Math.cos(theta),v=Math.sin(theta),k=rand(.674,1.291)
        mat.set(u*k,0,v*k,x,0,rand(.228,.547),0,turf.top-.008,-v*k,0,u*k,z,0,0,0,1)
        mat.toArray(buf,count++*16)
        continue
      }
      if(!meadow(ctx.site,x,z,.32))continue
      const h=ctx.site.elevation(x,z)
      const dx=(ctx.site.elevation(x+.21,z)-ctx.site.elevation(x-.21,z))/.42
      const dz=(ctx.site.elevation(x,z+.21)-ctx.site.elevation(x,z-.21))/.42
      const theta=rand(0,TAU),c=Math.cos(theta),s=Math.sin(theta),scale=rand(.64,1.38)
      const height=rand(.41,1.1)*(1.13+.24*Math.sin(x*1.6+z)+.13*Math.sin(z*2.3))
      mat.set(scale*c,0,scale*s,x,
        scale*(dx*c-dz*s),height,scale*(dx*s+dz*c),h-.117,
        -scale*s,0,scale*c,z,
        0,0,0,1)
      mat.toArray(buf,count++*16)
    }
    return count?buf.subarray(0,count*16):empty
  }
  function tileAt(i,j){
    const key=i*10007+j
    const cached=recent.get(key)
    if(cached)return cached
    const tile=prior.get(key)??make(i,j)
    if(recent.size>=limit){prior=recent;recent=new Map()}
    recent.set(key,tile)
    return tile
  }
  function update(x,z,aerial,detail,visible){
    grass.visible=!aerial&&detail>0
    if(!grass.visible)return
    const ix=Math.floor(x/size),iz=Math.floor(z/size)
    let total=0
    for(let i=ix-extent;i<=ix+extent;i++)for(let j=iz-extent;j<=iz+extent;j++){
      if((i-ix)**2+(j-iz)**2>(extent+.31)**2)continue
      if(!visible((i+.5)*size,(j+.5)*size,4.35))continue
      const tile=tileAt(i,j)
      grass.instanceMatrix.array.set(tile,total)
      total+=tile.length
    }
    grass.count=total/16
    grass.instanceMatrix.clearUpdateRanges()
    if(total)grass.instanceMatrix.addUpdateRange(0,total)
    grass.instanceMatrix.needsUpdate=true
  }
  // On desktops with spare startup budget, cover full turns around the
  // spawn and stamp destinations. Neither the view nor the GPU buffer moves.
  function* preload(eye){
    limit=896
    const spots=[[eye.x,eye.z],...ctx.points.filter(p=>p.stamp).map(p=>p.target)]
    for(const [x,z] of spots){
      const ix=Math.floor(x/size),iz=Math.floor(z/size)
      for(let i=-extent;i<=extent;i++){
        for(let j=-extent;j<=extent;j++)if(i*i+j*j<=(extent+.31)**2)tileAt(ix+i,iz+j)
        yield
      }
    }
  }
  return {update,preload}
}

export function understory(scene,material,ctx,parts,depth){
  const {site}=ctx,rand=rng(3328)
  const fresh=()=>new Batch(ctx.b.atlas,true)
  const shrubs=fresh(),roses=fresh(),herb=fresh(),petals=fresh()
  for(let i=0;i<13;i++){
    const theta=i*2.399,r=Math.sqrt(rand())*.41,h=.37+rand(-.05,.14)-.26*r
    const centre=[r*Math.cos(theta),h,r*Math.sin(theta)]
    for(const bush of [shrubs,roses]){
      let tint=(bush===roses?[0x8e4241,0x793c43,0x804b36,0xac4346]:[0x598631,0x577332,0x799b44,0x497f47])[i%4]
      card(bush,4,...centre,rand(.65,.86),rand(.57,.82),theta,rand(.27,1.3),tint,[0,-.1,0],rand(-1,1),.12)
    }
    if(i%2)card(roses,6,centre[0],centre[1]+.24,centre[2],.58,.47,theta,rand(-1.1,1.13),0xf94873)
  }
  for(let k=0;k<17;k++){
    const a=k*2.39,f=frame(0,0,a),len=rand(.18,.46),h=rand(.12,.29)
    const tint=[0x5b8c4c,0x719839,0x8eab43,0x4d7644][k%4]
    let old=null
    for(let j=0;j<=4;j++){
      const t=j/4,w=.004+.036*Math.sin(t*Math.PI)
      const edge=(dir,crease)=>{
        const [x,z]=f(dir*w,t*len)
        return [x,(1.9*t-t*t*1.38)*h*1.79+crease*w-.012,z]
      }
      const row=[edge(-1,0),edge(0,.41),edge(1,0)]
      if(old)for(let i=0;i<2;i++)herb.quad(old[i],old[i+1],row[i+1],row[i],tint,0,undefined,i?.93:1.12)
      old=row
    }
  }
  for(let i=0;i<39;i++){
    const x=rand(-.57,.56),z=rand(-.61,.62),w=rand(.01,.028)
    petals.floor(x,rand(.002,.008),z,w*1.5,w,[0xfdd1d4,0xfbe2d9,0xf9f0ed][i%3],rand(0,TAU),M.matte)
  }
  const bush=new Instances(shrubs.bake(),material,144,71,true)
  const rose=new Instances(roses.bake(),material,106,71,true)
  const hosta=new Instances(herb.bake(),material,34,31,false)
  const petal=new Instances(petals.bake(),material,28,39,false)
  const plant=(inst,x,z,s,h=s)=>{
    if(!meadow(site,x,z,inst===hosta?.38:.69*Math.max(1,s)))return
    const dx=site.elevation(x+.38,z)-site.elevation(x-.38,z)
    const dz=site.elevation(x,z+.38)-site.elevation(x,z-.38)
    const steep=Math.hypot(dx,dz)
    if(steep>.37)return
    inst.add(x,site.elevation(x,z)-.123-steep*.14,z,rand(0,TAU),s,h,s*rand(.81,1.19))
  }
  // Mixtures of low red-leaf and evergreen groundcover in short planting beds.
  // Keep gaps at entries, and leave room for a player to step off the paving.
  for(const r of site.streets){
    if(r.width<7||r.type==='bridge'||r.type==='round')continue
    for(const side of [-1,1]){
      const d=r.width*.5+r.walk
      along(offset(r.path,(d+1.27)*side),9.27,(x,z,a,j)=>{
        const f=frame(x,z,a)
        if(rand()<.32||site.roadAt(x,z,2,r))return
        if(Math.abs(x)<32&&z>-91||Math.abs(z+589)<79&&x<49&&x>-160)return
        const type=rand()<.21?rose:bush
        const len=rand(1.41,4.11),size=rand(.64,1.26)
        for(let k=-len*.5;k<len*.5;k+=.59){
          const off=side*(.27+.32*Math.sin(a+j+k))
          plant(type,...f(k,off),rand(.74,1.04)*size,rand(.55,1.09)*size)
          if(rand()<.65)plant(hosta,...f(k,off-side*rand(.52,.88)),rand(.61,1.01))
        }
      },3.33)
    }
  }
  for(const t of site.treeMap){
    if(t.species==='cherry'){
      for(let j=0;j<9;j++){
        const angle=j*2.399,rad=rand(.94,3.69)
        const x=t.x+Math.cos(angle)*rad,z=t.z+Math.sin(angle)*rad,y=site.floor(x,z)
        if(site.elevation(x,z)<.002&&!inLake(x,z)&&y<.04)petal.add(x,y+.003,z,angle,rand(.65,1.23))
      }
    }
    if(rand()>.26)continue
    const a=rand(0,TAU)
    for(let k=-1;k<=1;k++){
      const d=rand(.93,1.52)
      plant(hosta,t.x+Math.sin(a+k*.55)*d,t.z+Math.cos(a+k*.55)*d,rand(.62,1.21))
    }
  }
  const daisy=fresh()
  for(let i=0;i<6;i++){
    const x=rand(-.496,.432),z=rand(-.312,.427),y=rand(.054,.114)
    daisy.tri([x,-.01,z],[x+.009,y,z],[x-.007,y,z],0x80a048)
    daisy.tri([x,-.01,z],[x,y,z-.008],[x,y,z+.006],0x66853d)
    for(let k=0;k<8;k++){
      const a=k*TAU/8,r=.032
      const p=t=>[x+Math.sin(a+t)*r,y+.009,z+Math.cos(a+t)*r]
      daisy.tri([x,y,z],p(-.286),p(.286),0xfaf9e6)
    }
    daisy.floor(x,y+.004,z,.018,.018,0xdba137,0,M.matte)
  }
  const scattered=new Instances(daisy.bake(),material,39,32,false)
  for(let j=0;j<3580;j++){
    const x=rand(-161,-33),z=rand(-644,-521)
    if(Math.sin(x*.43+z*.178)+Math.cos(z*.33)<-.71||!meadow(site,x,z,.52))continue
    scattered.add(x,site.elevation(x,z)-.12,z,rand(0,TAU),rand(.66,1.23))
  }
  // Short low hedges between access lanes and the building aprons. Gaps
  // preserve walks across the turf. Each clump is checked individually.
  for(const r of site.streets){
    if(r.type!=='street'||r.width>5.25)continue
    for(const side of [-1,1]){
      const line=offset(r.path,side*(r.width*.5+1.114))
      along(line,11.337,(x,z,a,j)=>{
        if(rand()<.316||site.elevation(x,z)>.01)return
        const f=frame(x,z,a),n=j%3===0?5:4
        for(let i=-n;i<=n;i++){
          const type=i>=n-1&&j%4===1?rose:bush
          const off=rand(-.064,.071)
          plant(type,...f(i*.744,off),rand(.883,1.053),rand(.785,.977))
          if(i===-n||i===n)plant(hosta,...f(i*.906,side*.158),rand(.746,1.247))
        }
      },4.81)
    }
  }
  for(const inst of [bush,rose,hosta,petal,scattered]){
    const start=parts.length
    inst.flush(scene,parts)
    for(let i=start;i<parts.length;i++){
      if(inst.cast)parts[i].mesh.customDepthMaterial=depth
      if(inst===petal||inst===scattered)parts[i].flowering=true
    }
  }
}
