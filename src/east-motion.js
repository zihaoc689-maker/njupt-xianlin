import * as T from 'three'
import {Batch,M} from './mesh.js'
import {frame,smooth} from './math.js'
import {E,checkpoint,readerPitch} from './east-plan.js'

function boom(b){
  b.box(1.899,0,0,3.967,.087,.066,0xf2ede4,0,M.metal)
  for(let s of [-1,1])for(let j=0;j<10;j++){
    b.box(.218+.387*j,0,s*.036,.143,.068,.008,0xbb2b29,0,M.paint)
  }
  b.box(3.903,0,0,.08,.102,.079,0x403f3e)
}
function leaf(b,left){
  const silver=0xbcc3bf
  for(const h of [.31,.838]){
    b.rod([0,h,0],[.56,h,0],.021,silver,7,.021,M.metal)
    b.box(.04,h,0,.088,.072,.056,0x676b67,0,M.metal)
  }
  b.rod([.56,.31,0],[.61,.36,0],.021,silver,7)
  b.rod([.56,.838,0],[.61,.788,0],.021,silver,7)
  b.rod([.61,.36,0],[.61,.788,0],.021,silver,7)
  b.box(.328,.577,0,.287,.459,.036,0x23355f,0,M.panel)
  for(let a of [0,Math.PI]){
    // The two leaves turn in opposite directions, so opposite faces
    // carry the campus entry mark. The cylinders move with the gates.
    const g=frame(.328,0,a),entry=left===(a===0)
    b.rod([g.x,.687,0],[g.x,.687,a===0?.026:-.026],.107,0xf3f3e7,20)
    b.label(g,0,.686,.03,.167,.081,entry?'入口':'出口',0x282c48,{size:22})
    b.label(g,0,.511,.025,.239,.059,'人脸识别',0xffffff,{size:17})
    b.label(g,0,.427,.025,.239,.059,'一杆一位',0xffffff,{size:17})
  }
}

// Baked soft contacts keep the truck wheels, canvas and loose parcels
// grounded with sun shadows disabled. One static draw for the whole yard.
function contacts(scene,gate){
  const list=gate.shade.slice()
  for(const r of [gate.sedan,gate.truck,gate.redTruck,gate.island]){
    const g=frame(r.x,r.z,r.angle),y=r===gate.sedan||r===gate.truck?-.047:.002
    list.push([g,y,r.w*3.34,r.d*2.984])
    for(const s of [-1,1])list.push([g.sub(0,s*r.d*.616),y,r.w*2.868,r.d*1.458])
  }
  const px=new Uint8Array(64*64*4)
  for(let i=0;i<4096;i++){
    const t=((i%64-31.5)**2+((i>>6)-31.5)**2)/989
    px.set([255,255,255,Math.round(92*smooth(1.16-1.16*t))],4*i)
  }
  const map=new T.DataTexture(px,64,64)
  map.needsUpdate=true
  map.magFilter=map.minFilter=T.LinearFilter
  const mat=new T.MeshBasicMaterial({map,color:0x191615,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1})
  const mesh=new T.InstancedMesh(new T.PlaneGeometry().rotateX(-Math.PI/2),mat,list.length)
  mesh.name='east:contact'
  const m=new T.Matrix4(),size=new T.Vector3()
  list.forEach(([g,y,w,d],i)=>{
    m.makeRotationY(g.a).scale(size.set(w,1,d)).setPosition(g.x,y+.003,g.z)
    mesh.setMatrixAt(i,m)
  })
  scene.add(mesh)
  return mesh
}

// Use shared instance buffers for the moving parts. Opening is a smooth
// function of position so it also works at cycling speed or after teleport.
// Use the player and nearby walkers, independently of free-look direction.
export function eastMotion(scene,material,depth,atlas,gate){
  const make=(name,draw,n)=>{
    const b=new Batch(atlas,true)
    draw(b)
    const m=new T.InstancedMesh(b.bake(),material,n)
    m.name=m.geometry.name='east:'+name
    m.castShadow=m.receiveShadow=true
    m.customDepthMaterial=depth
    m.instanceMatrix.setUsage(T.DynamicDrawUsage)
    m.boundingSphere=new T.Sphere(new T.Vector3(gate.island.x,1.5,gate.island.z),15)
    scene.add(m)
    return m
  }
  const shade=contacts(scene,gate)
  const arms=make('barrier',boom,gate.arms.length)
  const doors=[0,1].map(j=>make('swing-'+j,b=>leaf(b,j===0),gate.lanes.length))
  const m=new T.Matrix4(),r=new T.Matrix4(),last=new Float64Array(gate.arms.length+gate.lanes.length).fill(-1)
  const openings=new Float64Array(gate.lanes.length)
  function approach(u,v){
    const d=smooth((5.577-Math.abs(u-checkpoint))/4.252)
    if(!d)return
    for(let i=0;i<openings.length;i++){
      const a=d*smooth((1.125-Math.abs(gate.lanes[i]-v))/.53)
      openings[i]=Math.max(openings[i],a)
    }
  }
  return (x,z,player,nearby=[])=>{
    shade.visible=arms.visible=doors[0].visible=doors[1].visible=(x-gate.island.x)**2+(z-gate.island.z)**2<180**2
    if(!arms.visible)return
    const [u,v]=E.local(player?.pos.x??x,player?.pos.z??z)
    openings.fill(0)
    approach(u,v)
    for(const a of nearby){
      if(Math.abs(a.sceneX-gate.island.x)>16||Math.abs(a.sceneZ-gate.island.z)>16)continue
      approach(...E.local(a.sceneX,a.sceneZ))
    }
    let bars=false,flaps=false
    for(const [i,arm] of gate.arms.entries()){
      const t=smooth((8.74-Math.abs(arm.u-u))/6.16)*smooth((3.71-Math.abs(v-2.86*arm.s))/1.12)
      if(t===last[i])continue
      const [a,c]=E(arm.u,arm.v+.202*arm.s)
      m.makeRotationY(E.a-arm.s*Math.PI/2).multiply(r.makeRotationZ(t*1.464)).setPosition(a,1.056,c)
      arms.setMatrixAt(i,m)
      last[i]=t;bars=true
    }
    for(const [i,center] of gate.lanes.entries()){
      const t=openings[i]
      if(t===last[2+i])continue
      for(let j=0;j<2;j++){
        const s=2*j-1,[a,c]=E(checkpoint,center-s*(readerPitch*.5-.161))
        m.makeRotationY(E.a-s*(Math.PI/2-1.542*t)).setPosition(a,.088,c)
        doors[j].setMatrixAt(i,m)
      }
      last[2+i]=t;flaps=true
    }
    if(bars)arms.instanceMatrix.needsUpdate=true
    if(flaps)for(const door of doors)door.instanceMatrix.needsUpdate=true
  }
}
