import {Batch,Instances,M} from './mesh.js'
import {sunflower as sunflowerModel,violetSpires} from './flowers.js'
import {X,Z,pt,rng,TAU,DEG,offset,along,clamp,dist,contains,frame} from './math.js'
import {clippedHedges} from './gatecourt.js'
import {waterY} from './basins.js'
import {boundary,inLake,lakes,inRect} from './site.js'
import {avenueGarden} from './avenue.js'
import {flowersOnRibs} from './wisteria.js'

// Plants are drawn into atlas cells at startup. Distinct silhouettes let
// individual blossoms, leaves and trailing vines show against the sky.
export function landscapeTextures(c){
  const rand=rng(3497)
  const dot=(x,y,w,h,col,a=0)=>{
    c.beginPath();c.ellipse(x,y,w,h,a,0,TAU);c.fillStyle=col;c.fill()
  }
  const stalk=(x,y,x1,y1,col,w=3)=>{
    c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x*.74+x1*.26,y*.32+y1*.68,x1,y1)
    c.lineWidth=w;c.strokeStyle=col;c.stroke()
  }
  const leaf=(x,y,angle,w,h,color)=>{
    c.save();c.translate(x,y);c.rotate(angle)
    c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-w*.73,-h*.34,-w*.76,-h*.62,0,-h)
    c.bezierCurveTo(w*.56,-h*.62,w*.7,-h*.28,0,0);c.fillStyle=color;c.fill()
    c.restore()
  }
  function paint(i,fn){
    c.save();c.translate(i*512,1536);c.beginPath();c.rect(4,4,504,504);c.clip();fn();c.restore()
  }
  paint(0,()=>{
    // Sunflower petals and the twin spirals of the seeds.
    for(let ring of [0,1])for(let j=0;j<31;j++){
      const a=j*TAU/31+ring*.12,r=rand(100,115)
      const color=ring?['#ffda22','#ffc423','#ffbc04'][j%3]:['#d68e03','#fbaf04'][j%2]
      leaf(256+Math.sin(a)*r,256-Math.cos(a)*r,a+rand(-.19,.19),rand(43,70),rand(92,134)-ring*18,color)
    }
    dot(256,256,128,128,'#bf7713');dot(256,256,110,110,'#764312')
    for(let i=0;i<460;i++){
      const angle=i*2.399963,r=5.46*Math.sqrt(i)
      let c=r<87?(i%3?'#62371b':'#4d2b15'):(i%3?'#e4910c':'#bb6606')
      dot(256+r*Math.sin(angle),256+r*Math.cos(angle),3,4.6,c,-angle)
    }
  })
  paint(1,()=>{
    // Drooping racemes, each tapering toward a pale tip.
    for(let j=0;j<8;j++){
      const y=rand(-25,84),x=rand(39,465),q=rand(-79,79),len=rand(187,475-y)
      stalk(x,y,x+q,y+len,'#96a475',1.8)
      for(let k=0;k<74;k++){
        const t=rand(.04,1),s=k%2?1:-1,dx=(1-t*.83)*rand(3,28)*s
        let u=x+q*t*t+dx,v=y+t*len
        const pal=['#baa9e8','#9474d5','#9d86da','#d9cfff','#b3a8f2','#9280cc']
        const tone=pal[Math.floor(rand(0,pal.length))]
        const l=rand(9,18)*(1.12-t*.54)
        dot(u,v,l*.63,l,tone,s*-.42)
        dot(u+2,v-4,l*.72,l*.58,t>.7?'#ece6ff':'#c5c0fa',s*-.32)
      }
      for(let i=0;i<6;i++)leaf(x,y+rand(0,51),rand(-2.5,2.5),rand(13,23),rand(25,64),['#6c922c','#9aba4f','#679536'][i%3])
    }
  })
  paint(2,()=>{
    for(let j=0;j<22;j++){
      const x=rand(57,455),y=rand(45,273)+Math.abs(x-256)*.17
      const bend=(256-x)*.446+rand(-56,56)
      stalk(x+bend,518,x,y,'#538439',3.5)
      for(let k=0;k<9;k++){
        const t=rand(.15,.978),s=k%2?1:-1
        leaf(x+bend*t,y+(512-y)*t,rand(.6,1.77)*s,rand(12,29),rand(32,74),['#528035','#79ad37','#6fa046','#466f2a'][k%4])
      }
      for(let k=0;k<10;k++){
        let u=x+rand(-24,24),v=y+rand(-14,67),l=rand(6.1,13.3)
        const tone=['#ae71d5','#d58ae8','#e3a1f8','#bc78cf','#fbcaef','#8b50ba'][k%6]
        for(let t=0;t<4;t++)leaf(u,v,t*1.57+k*.24,l,l*1.25,tone)
        dot(u,v,l*.24,l*.24,'#e8df88')
      }
    }
  })
}

export function landscape(ctx,scene,material,parts,depth,card){
  const {b,site}=ctx,r=rng(87554)
  const mesh=()=>new Batch(b.atlas,true)
  const use=(plant,max=111,cell=65,cast=false)=>new Instances(plant.bake(),material,max,cell,cast)
  const finish=(inst,bloom=false)=>{
    const count=parts.length
    inst.flush(scene,parts)
    for(let j=count;j<parts.length;j++){
      parts[j].mesh.customDepthMaterial=depth
      if(bloom)parts[j].flowering=true
    }
  }
  const leafColor=[0x609132,0x568738,0x9ab645,0x7e9c3b,0x91b450]
  const grass=mesh(),tiny=mesh()
  for(const bush of [grass,tiny])for(let i=0;i<41;i++){
    const a=i*2.399,rad=Math.pow(r(),.59)*.23
    const x=Math.sin(a)*rad,z=Math.cos(a)*rad
    const h=r(.08,.26)*(.96-rad*2.6),w=r(.006,.019),s=Math.sin(a),c=Math.cos(a)
    const tip=[x+s*w*2,h,z+c*w*2]
    bush.tri([x-c*w,-.073,z+s*w],[x+c*w,-.073,z-s*w],tip,leafColor[i%5],M.blade)
    if(bush===tiny&&i%4===0){
      for(let k=0;k<5;k++){
        const t=TAU*k/5
        const a=[tip[0]+Math.sin(t)*.022,h+.012,tip[2]+Math.cos(t)*.022]
        const b=[a[0]+Math.cos(t)*.018,h+.016,a[2]-Math.sin(t)*.018]
        bush.tri(tip,a,b,i%3?0xffecd0:0xffd649)
      }
    }
  }
  const edges=use(grass,32,36)
  const little=use(tiny,32,36)
  const tuft=(x,z,s)=>{
    if(!contains(boundary,x,z)||inLake(x,z)||site.roadAt(x,z,.51)||site.blocked(x,z,.18,site.elevation(x,z)))return
    if(site.reserved.at(x,z).some(o=>(o.type||o.motors||o.w>16)&&inRect(x,z,o,.16)))return
    const p=r()<.118?little:edges
    p.add(x,site.elevation(x,z)-.13,z,r(0,TAU),s,r(.64,1.31)*s,s)
  }
  for(const tree of site.treeMap){
    const k=tree.y>.4?6:3
    for(let j=0;j<k;j++){
      const a=r(0,TAU),v=r(.62,2.64)
      tuft(tree.x+Math.sin(a)*v,tree.z+Math.cos(a)*v,r(.51,1.28))
    }
  }
  for(const st of site.streets){
    if(st.type==='axis'||st.type==='round'||st.type!=='trail'&&st.width<5)continue
    for(let s of [-1,1]){
      along(offset(st.path,s*(st.width*.5+st.walk+.47)),2.38,(x,z,a)=>{
        if(st.type!=='trail'&&r()>.42)return
        const f=frame(x,z,a)
        for(let j=0;j<3;j++)tuft(...f(r(-.97,.97),r(.05,1.65)*s),r(.61,1.13))
      })
    }
  }
  finish(edges);finish(little)
  // Two distinct, walk-through fields in the western plots.
  const violet=mesh()
  for(let i=0;i<4;i++){
    let a=i*2.399
    card(violet,11,Math.sin(a)*.16,.247,Math.cos(a)*.16,.853,.622,a,i%2?-.24:.36,0xfffaff,[0,.077,0],.17*Math.sin(a),.104)
  }
  const purple=use(violet,122,36)
  const summer=mesh(),petals=mesh(),blossoms=mesh()
  sunflowerModel(summer,false);sunflowerModel(petals,true);violetSpires(blossoms)
  const suns=use(summer,144,43,true),outerPetals=use(petals,12,9),sprays=use(blossoms,9,8)
  for(const {x,y,z,a,s,sy,sunflower} of ctx.blooms){
    for(const group of sunflower?[suns,outerPetals]:[purple,sprays])group.add(x,y,z,a,s,sy,s)
  }
  for(const model of [purple,suns,outerPetals,sprays])finish(model,true)
  // Wisteria trained over the beams, with flowers hanging below the leaves.
  const clusters=mesh(),vine=mesh(),flowers=mesh()
  for(let i=0;i<7;i++){
    const a=i*2.4
    card(clusters,4,Math.sin(a)*.387,.079+i*.043,Math.cos(a)*.397,1.518,1.27,a,.354+(i%3)*.527,leafColor[i%5],[0,-.17,0],.127*i,.139)
    card(vine,4,Math.sin(a)*.138,.097*i,Math.cos(a)*.194,.841,.963,a,.251+.221*(i%4),leafColor[i%5],[0,0,0],.142*i,.073)
    if(i<3)card(flowers,10,Math.sin(a)*.2,-.343,Math.cos(a)*.19,.718,.976,a,.052,0xe5deff,[0,-.4,0],.076*i-.03,.071)
  }
  const foliage=use(clusters,136,84,true),racemes=use(flowers,131,84,true),stems=use(vine,92,84,true)
  for(const f of ctx.lots){
    const h=site.floor(...f())
    for(let i=0;i<175;i++){
      const u=r(-1.799,2.08),v=r(-14.1,14.1),y=h+3.605-.062*(u-1.364)**2
      const p=f(u,v)
      foliage.add(p[0],y+r(-.129,.154),p[1],r(0,TAU),r(.763,1.24),r(.74,1.31),r(.8,1.11))
      if(i%3!==0)racemes.add(p[0],y+r(-.081,.229),p[1],r(0,TAU),r(.836,1.21),r(.521,1.314),r(.831,1.11))
    }
    for(let i=0;i<125;i++){
      const p=f(r(-2.432,-1.914),r(-13.886,13.886))
      stems.add(p[0],h+r(.038,2.89),p[1],r(0,TAU),r(.618,1.125),r(.537,1.41),r(.637,1.31))
    }
  }
  for(const model of [foliage,racemes,stems])finish(model,true)
  clippedHedges(ctx,mesh,use,finish,card)
  avenueGarden(ctx,mesh,use,finish,card)
  flowersOnRibs(ctx,mesh,use,finish,card)
  waterside(ctx,mesh,use,finish,card,r)
}

function waterside(ctx,mesh,use,finish,card,r){
  const {site}=ctx
  const clump=mesh()
  for(let j=0;j<6;j++){
    const a=j*2.39
    card(clump,5,Math.sin(a)*.27,.34,Math.cos(a)*.27,1.07,1.12,a,.13*(j%3-1),j%2?0x99a94c:0x708f3c)
  }
  for(let j=0;j<6;j++){
    const x=r(-.39,.39),z=r(-.38,.38),h=r(.79,1.23)
    clump.post(x,z,-.02,h,.012,0x84963f,4)
    clump.post(x,z,h-.13,h+.091,.027,0x855637,5,.018)
  }
  const reeds=use(clump,94,53,true)
  const lotus=mesh()
  const leaf=(x,z,rad,color)=>{
    const angle=r(0,TAU),y=r(.012,.044)
    for(let i=0;i<17;i++){
      const v=j=>[x+Math.cos(angle+j*TAU/18)*rad,y+rad*.047*Math.sin(j*2),z+Math.sin(angle+j*TAU/18)*rad]
      lotus.tri([x,y-.015,z],v(i+1),v(i),color)
    }
  }
  leaf(-.14,.17,.28,0x5b864a);leaf(.29,-.1,.247,0x789f50);leaf(-.28,-.31,.179,0x9aad67)
  const pads=use(lotus,133,57,false)
  const bloom=mesh()
  for(let j=0;j<18;j++){
    const a=j*TAU/9,b=.054+(j<9?.01:-.014)
    const v=t=>[Math.sin(t)*b,.07,Math.cos(t)*b]
    const l=j<9?.121:.077
    const tip=[Math.sin(a)*l,j<9?.119:.157,Math.cos(a)*l],c=j<9?0xf3b6bd:0xffe0e6
    bloom.tri([0,.049,0],v(a+.68),tip,c);bloom.tri([0,.049,0],tip,v(a-.68),c)
  }
  bloom.post(0,0,.011,.117,.016,0xfad485,7,.031)
  const flowers=use(bloom,88,43)
  const stone=mesh()
  stone.ball(0,.026,0,.67,.347,.375,0x928a75,8,4,M.rock,(x,y,z,i,j)=>[x*(1+.12*Math.cos(i*3)),y+.11*Math.sin(i+j),z+.1*Math.cos(j*4)])
  const rocks=use(stone,175,66,true)
  for(let lake of lakes){
    let show=false
    along([...lake,lake[0]],1.85,(x,z,a,j)=>{
      if(j%8===0)show=r()<.51
      if(!show||x<42||x<94&&z< -36&&z> -81||x>145&&z< -83&&z> -123)return
      const f=frame(x,z,a),sign=inLake(...f(0,.52))?1:-1
      const water=f(r(-.86,.91),r(.46,1.56)*sign)
      if(!inLake(...water)||site.roadAt(...water,1.2)||site.roadAt(...water,3.66)?.type==='bridge')return
      if(r()>.51)reeds.add(water[0],waterY-.045,water[1],a,r(.64,1.52),r(.67,1.29))
      if(r()>.37){
        const rock=f(r(-.78,.78),r(.11,.53)*sign)
        rocks.add(rock[0],waterY-.038,rock[1],a,r(.79,1.68),r(.79,1.65),r(.72,1.29))
      }
      if(r()<.46)for(let k=0;k<7;k++){
        const p=f(r(-1.7,1.7),r(1.94,5.47)*sign)
        if(!inLake(...p))continue
        const s=r(.54,1.36)
        pads.add(p[0],waterY+.007,p[1],r(0,TAU),s)
        if(k%3===0)flowers.add(p[0],waterY+.007,p[1],a,s)
      }
    })
  }
  finish(reeds);finish(pads,true);finish(rocks);finish(flowers,true)
}

