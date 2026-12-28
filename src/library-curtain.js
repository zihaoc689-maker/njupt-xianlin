// Winter wind screens hung under the west canopy. Six quilted leaves
// and clear cut-outs in the fabric. They fold against the outside jambs
// as a visitor reaches the landing. The original opening stays clear.
import * as T from 'three'
import {Batch,M} from './mesh.js'
import {libraryEntry as f} from './blocks.js'
import {smooth} from './math.js'

const pomegranate=0xd02f48,placket=0x921f32,rail=0x2e404c
export function librarySill({b}){
  // Continuous transom behind the tie rods, notice frames on both
  // sidelights, and the rail and pelmet above the movable sections.
  b.face(f,0,8.739,.292,16.178,1.862,0x6a91a5,M.curtain,9,1)
  b.cub(f,0,7.829,.352,16.264,.087,.161,rail,M.metal)
  b.cub(f,0,9.616,.346,16.324,.115,.163,rail,M.metal)
  for(let j=-4;j<=4;j++){
    const u=1.548*j
    b.cub(f,u,8.749,.361,.066,1.772,.142,rail,M.metal)
    b.cub(f,u-.031,8.752,.442,.013,1.767,.023,0x758898,M.metal)
  }
  b.cub(f,0,7.669,.493,7.192,.091,.187,0x5c686a,M.metal)
  b.cub(f,0,7.537,.523,6.177,.231,.076,placket,M.canvas)
  b.cub(f,0,7.553,.573,6.141,.177,.042,pomegranate,M.canvas)
  b.cub(f,0,7.807,.556,6.47,.153,.529,rail,M.metal)
  for(let s of [-1,1]){
    b.cub(f,s*3.11,6.209,.248,.142,3.279,.461,rail,M.metal)
    b.cub(f,s*3.093,6.213,.49,.128,3.28,.019,0x747f87,M.metal)
    b.face(f,s*3.871,6.235,.246,1.409,3.091,0x6591ab,M.curtain)
    for(let i=0;i<4;i++){
      const u=s*(3.535+i%2*.695),y=6.913+Math.floor(i/2)*.421
      b.cub(f,u,y,.318,.631,.385,.042,0x756854,M.metal)
      b.cub(f,u,y,.344,.583,.332,.019,0xc1aa66,M.panel)
      b.near(74,()=>{
        for(let k=-2;k<2;k++)b.cub(f,u,y+k*.054,.356,.452-(k%2)*.085,.015,.005,0x786543,M.matte)
      })
    }
  }
}

function screen(b){
  // The perspex opening is left clear. Double piping traces the outline
  // on both faces. The auxiliary strips cast thin shadows at the folds.
  const block=(u,y,z,w,h,d,tint=pomegranate,m=M.canvas)=>b.box(u,y,z,w,h,d,tint,0,m)
  block(0,.332,0,1.007,.652,.049)
  block(0,2.335,0,1.007,1.005,.049)
  for(let s of [-1,1]){
    block(.357*s,1.245,0,.293,1.188,.05)
    block(.48*s,1.421,0,.047,2.824,.075,placket)
    block(.435*s,1.421,0,.011,2.821,.057,0xf14964)
    block(.242*s,1.251,0,.072,1.284,.082,placket)
    block(.211*s,1.244,0,.017,1.206,.086,0x643438)
    for(let x of [-.335,0,.335]){
      block(x,2.836,.018,.067,.158,.084,placket)
      block(x,2.791,s*.064,.024,.023,.009,0xc0b598,M.metal)
    }
    // Stitch lines on the hem and deeper folds at the top of each leaf.
    for(let i=0;i<7;i++){
      const x=(i-3)*.118
      block(x,2.408,.029*s,.023,.792,.017,i%2?0xbc233c:0xde344e)
    }
    block(0,2.208,.031*s,.925,.021,.023,0xaf253a)
  }
  for(let h of [.073,.644,1.852,2.742])block(0,h,0,h>.5&&h<2?.548:1.009,.067,.078,placket)
  for(let y of [.676,1.821])block(0,y,0,.438,.018,.079,0x5b3541)
}

export function screenFold(u,v,y){
  return smooth((4.984-Math.max(Math.abs(v-.531),Math.abs(u)-1.023,Math.abs(y-4.58)*1.811))/2.743)
}

// Three folding leaves on either side. Keep the exact same instance
// transforms for colour and shadow passes, including at a doorway.
export function foldingScreens(scene,material,atlas,build,frame,name,base,v,size,travel,fold){
  const b=new Batch(atlas,true)
  build(b)
  const mesh=new T.InstancedMesh(b.bake(),material,6)
  mesh.name=mesh.geometry.name=name
  mesh.castShadow=mesh.receiveShadow=true
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage)
  mesh.boundingSphere=new T.Sphere(new T.Vector3(frame.x,base+1.4,frame.z),5.188)
  scene.add(mesh)
  const matrix=new T.Matrix4()
  let old=-1
  return (x,y,z,hidden)=>{
    mesh.visible=!hidden&&(x-frame.x)**2+(z-frame.z)**2<350*350
    if(!mesh.visible)return
    const [u,w]=frame.local(x,z),t=fold(u,w,y)
    if(t===old)return
    old=t
    const angle=.013+1.414*t,du=Math.cos(angle)*size,dv=Math.sin(angle)*size
    for(let s of [-1,1])for(let i=0;i<3;i++){
      const edge=3*size+travel*t
      const [a,c]=frame(s*(edge-du*(i+.5)),v+dv*.5)
      matrix.makeRotationY(frame.a+s*angle*(i===1?-1:1)).setPosition(a,base,c)
      mesh.setMatrixAt((s>0?3:0)+i,matrix)
    }
    mesh.instanceMatrix.needsUpdate=true
  }
}

export function winterScreens(scene,material,atlas){
  return foldingScreens(scene,material,atlas,screen,f,'library-winter-screens',4.609,.541,1.008,.568,screenFold)
}
