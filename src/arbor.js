import {Batch,M} from './mesh.js'
import {sweep} from './spline.js'
import {card} from './leaves.js'
import {camphor} from './camphor.js'
import {gardenPine} from './grove.js'
import {TAU,rng,lerp,clamp} from './math.js'

const palettes={
  plane:[0x68913c,0x93ad4a,0x588741,0x94ae58,0x729c3c],
  camphor:[0x316a3d,0x589246,0x538235,0x30754b,0x739b40],
  cherry:[0xffd8dd,0xffe5df,0xf8c0ca,0xffe5df,0xf7b6c5],
  ginkgo:[0xb4c33d,0xd1b339,0xeabf36,0x91bc44,0xf3dc54],
  willow:[0x97b944,0x99ac41,0x88a735,0x6e9635,0x6e9f39],
  cedar:[0x3a6e52,0x497957,0x3d6a55,0x285846,0x38664a],
  wish:[0x8db64b,0x9eba54,0xcdcf66,0x7f9f3a,0xaac558],
  platanus:[0x6c9c26,0x88ad31,0x53902c,0x5e8c19,0x88b640],
  poplar:[0xa2b731,0x8fb43e,0x88ac27,0x719e24,0x6c962d],
  gardenPine:[0x51752e,0x698a41,0x5a873d,0x699049,0x86a52e],
  plum:[0x6c3142,0x963d42,0x703544,0x7e4252,0x864956],
}
export const species=Object.keys(palettes)
const pick=(p,q,t)=>p.map((x,i)=>lerp(x,q[i],t))
const move=(p,x,y,z)=>[p[0]+x,p[1]+y,p[2]+z]
const polar=(a,r,y)=>[Math.cos(a)*r,y,Math.sin(a)*r]
const shift=(p,a,r,h)=>move(p,...polar(a,r,h))

function willowSpray(b,p,dir,details,leaf,cut){
  const reach=details(.48,1.44)
  const end=shift(p,dir,reach,details(-.52,.08))
  const elbow=shift(p,dir+.17,reach*.58,.12)
  sweep(b,[p,elbow,end],[.027,.015,.007],0x746040,M.bark,5)
  const phase=details(0,TAU)
  const length=Math.max(.281,Math.min(end[1]-(cut?2.816:.29),details(2.45,4.776)))
  const curve=t=>{
    const side=.095*Math.sin(t*6.53+phase)-.043*Math.cos(t*2.1)
    const v=shift(end,dir,.33*(1-Math.exp(-t*5))+.136*Math.sin(3.14*t),-length*t)
    return shift(v,dir+1.57,side*t,0)
  }
  const n=Math.max(17,Math.floor(length/.107))
  const points=Array.from({length:n+1},(_,i)=>curve(i/n))
  sweep(b,points,points.map((_,i)=>.0064-.0041*i/n),0x695e35,M.willow,3)
  for(let i=0;i<n;i++){
    const t=i/n,root=points[i],a=i*2.399+phase+.07*Math.sin(t*21)
    const ath=details(.084,.169)*(1.-.331*t)
    const length=details(.132,.229)*(1.-.272*t),span=details(.013,.024)*(1.-.3*t)
    const m=shift(root,a,ath*.672,-length*.386)
    const tip=shift(root,a-.11,ath,-length)
    const g=shift(m,a,.012,.006)
    const color=leaf[i%5]
    for(let s of [-1,1]){
      const u=shift(m,a+1.57*s,span,-.002)
      b.tri(root,u,g,color,M.willow,s===1?1:.783)
      b.tri(g,u,tip,color,M.willow,s===1?.85:.748)
    }
  }
}

export function treeGeometry(kind,lod,atlas,variant=0){
  const b=new Batch(atlas,true)
  if(kind==='camphor'&&lod!==2)return camphor(b,lod,variant)
  if(kind==='gardenPine')return gardenPine(b,lod,variant)
  if(kind==='wish'&&lod!==2)return wishingTree(b,lod)
  const i=species.indexOf(kind),seed=949+i*168+variant*571
  const r=rng(seed),details=rng(seed+1911)
  const wish=kind==='wish',willow=kind==='willow',flower=kind==='cherry',pine=kind==='cedar',fan=kind==='ginkgo',plane=kind==='plane'
  const avenue=kind==='platanus',tower=kind==='poplar'
  const bark=avenue?0xcac6ab:tower?0x6a5a49:pine?0x82705f:plane?0xa4947e:flower?0x796153:0x8b7965
  const leaf=palettes[kind],stem=avenue?.189:tower?.198:wish?.424:flower?.158:willow?.274:pine?.218:plane?.238:.203
  const spread=avenue?3.835:tower?2.354:wish?5.744:flower?2.77:willow?3.92:pine?2.46:fan?2.48:plane?3.73:3.48
  const crown=avenue?7.219:tower?9.978:wish?5.81:flower?4.41:willow?5.53:pine?7.26:fan?7.54:plane?6.69:6.14
  const depth=avenue?3.777:tower?5.781:wish?3.741:flower?2.03:willow?2.66:pine?5.66:fan?4.44:3.38
  const fork=avenue?3.592:tower?4.14:flower?1.45:willow?1.92:pine?1.95:fan?2.56:plane?2.56:2.1
  const cell=flower?2:plane||avenue?12:pine?8:fan?13:1
  const offset=r(-.19,.2),ax=r(-.17,.28)*(avenue?.09:1),az=r(-.23,.2)*(avenue?.1:1)
  const grain=avenue?M.planeBark:M.bark
  const style=pine?M.bark:tower?M.poplar:M.limewash
  if(lod===2){
    const cap=flower?17:plane||avenue?16:15
    b.rod([0,-.31,0],[ax,crown-.7,az],stem*.97,bark,3,.054,M.bark,false)
    const centre=[0,crown-.25,0]
    for(let k=0;k<6;k++){
      const a=2.399*k,u=spread*.28
      card(b,pine?8:cap,Math.sin(a)*u,crown+r(-.65,.58),Math.cos(a)*u,spread*2.71,(depth+1.07)*2.39,
        a,k%2?.28:-.38,leaf[k%5],centre,r(-.19,.19))
    }
    card(b,cap,0,crown+1,0,spread*2.3,spread*2.33,1.2,1.52,leaf[1],centre)
    return b.bake()
  }

  // A continuous fluted root collar flows into the lean of the trunk. The
  // chalk coat uses the same UVs and grain, and ends before the first fork.
  const foot=[0,-.38,0],top=[ax,fork,az],reach=[ax*2,crown+depth*.65,az*2]
  if(avenue){
    const heights=[-.16,.096,.262,.472,1.137,1.439,2.671,3.07,fork]
    const path=heights.map(h=>[ax*(h/fork)**2,h,az*(h/fork)**2])
    const radii=[1.407,1.21,1.071,1,.958,.954,.924,.901,1.146].map(v=>v*stem)
    sweep(b,path.slice(0,5),radii.slice(0,5),bark,M.limewash,lod?8:18)
    sweep(b,path.slice(4),radii.slice(4),bark,grain,lod?8:18,
      (j,a)=>1+(j===0?0:.025)*Math.cos(a*6+j))
  }else if(lod===0){
    const collar=[foot,[0,-.087,0],[.01,.072,.003],[.018,.238,.01],[.029,.56,.011],
      [ax*.32+.03,.91,az*.26],[ax*.65,fork*.78,az*.69],top]
    sweep(b,collar,[1.51,1.42,1.25,1.12,1.04,1,.91,.91].map(n=>stem*n),bark,style,19,
      (j,a)=>1+(.095*Math.sin(a*3+offset)+.128*Math.cos(a*6-.41)+.068*Math.sin(9*a))*(j<3?1.13:j<5?.57:.25))
    for(let k=0;k<7;k++){
      const a=k*TAU/7+details(-.19,.17)
      const u=details(1.94,3.27)*stem
      sweep(b,[polar(a,u,-.195),polar(a+.11,u*.64,-.114),polar(a,stem*.94,.028),polar(a-.14,stem*.61,.27)],
        [stem*.088,stem*.28,stem*.36,stem*.31],bark,tower?M.poplar:M.bark,6)
    }
  }else sweep(b,[foot,[.01,.7,.01],top],[stem*1.27,stem,stem*.89],bark,style,7)
  const bend=(A,B,phase,amp,count)=>{
    const line=[A]
    for(let j=1;j<count;j++){
      const t=j/count
      const a=phase+1.6*t+Math.sin(phase*3.7+t*5)*.81
      const d=amp*Math.sin(t*Math.PI)
      line.push(shift(pick(A,B,t),a,d,-d*.56))
    }
    line.push(B)
    return line
  }
  const branch=(A,B,phase,amp,r0,r1,n,segments)=>{
    const ps=bend(A,B,phase,amp,segments)
    sweep(b,ps,ps.map((_,j)=>lerp(r0,r1,(j/segments)**.8)),bark,grain,n)
    return ps
  }

  const central=branch(top,reach,r(0,TAU),pine?.1:.38,stem*.89,.026,lod?5:10,lod?2:7)
  const leaders=[]
  const leadersCount=avenue?6:tower?5:4
  if(!pine)for(let k=0;k<leadersCount;k++){
    const a=k*TAU/leadersCount+r(-.38,.41)
    const start=central[tower?Math.floor(k*(central.length-1)*.093):0]
    const elbow=shift(start,a,spread*r(.19,.33),r(.5,1.2))
    const tip=shift(elbow,a+r(-.38,.38),spread*r(.18,.42),Math.max(.72,crown-elbow[1]+r(-.89,.5)))
    const line=branch(start,elbow,a-1,.16,stem*r(.49,.67),stem*.39,lod?4:8,lod?1:3)
    line.push(...branch(elbow,tip,a,.28,stem*.41,.024,lod?4:7,lod?1:4).slice(1))
    leaders.push({a,line})
  }
  // Branches start at actual skeleton joints, avoiding detached cyclic fans.
  const total=avenue?24:tower?23:pine?30:willow?17:18
  const clusters=[]
  for(let j=0;j<total;j++){
    const t=(j+.5)/total,a=j*2.399+r(-.31,.31)
    const length=spread*(pine?1-.82*t:1-.63*t*t)*r(.76,1.05)
    const height=crown+depth*(pine?(t-.5)*1.8:(t-.51)*1.46)+r(-.42,.41)-(avenue?.58:tower?.71:0)
    const end=polar(a,length,height)
    let home
    if(t>.64||pine)home=central[Math.round((central.length-1)*(pine?t:t*.85))]
    else{
      const parent=leaders.reduce((b,c)=>Math.cos(b.a-a)>Math.cos(c.a-a)?b:c)
      const ratio=clamp((height-fork)/(parent.line.at(-1)[1]-fork)*.68,.27,.8)
      home=parent.line[Math.round((parent.line.length-1)*ratio)]
    }
    let knee=shift(pick(home,end,.57),a+1.62,r(-.3,.32),pine?r(-.18,.07):-r(.22,.5))
    const rad=stem*r(.142,.31)
    if(!lod){
      branch(home,knee,a,.154,rad,rad*.65,5,3)
      branch(knee,end,a+.72,.18,rad*.71,.012,5,3)
      for(const sign of [-1,1]){
        const dest=shift(end,a+sign*1.6,details(.51,1.08),details(-.55,.77))
        const twig=pick(knee,dest,.71)
        branch(knee,dest,a,.23,.026,.007,3,2)
        b.rod(twig,shift(dest,a,details(.24,.62),.41),.013,bark,3,.003,M.bark,false)
        clusters.push([dest,a+sign*1.27,t,.74])
      }
    }else if(j<14)b.rod(home,end,.064,bark,3,.018,grain,false)
    clusters.push([end,a,t,1])
  }
  if(avenue||tower)for(const {a,line} of leaders){
    const end=pick(line[1],line.at(-1),.271)
    clusters.push([shift(end,a,.439,.07),a,.19,.84])
  }
  for(let j=0;j<clusters.length;j++){
    const [p,a,t,major]=clusters[j],main=major===1
    const width=(avenue?2.721:tower?2.293:pine?2.66:flower?1.95:fan?2.48:2.46)*major*(1.04-t*(pine?.51:.18))
    const count=lod?4:main?7:4
    for(let k=0;k<count;k++){
      const dir=a+k*2.399+details(-.39,.39)
      const centre=shift(p,dir,k<2?0:details(.18,.46)*width,details(-.22,.21)*width)
      let w=(k<2?width:width*details(.4,.86))*(lod?1.57:1)
      const uv=!main&&k===2&&!flower&&!pine&&details()>.56?14:cell
      const pitch=pine?details(.48,1.47):k<2?(k===0?.63:-.53):details(-1.42,1.42)
      card(b,uv,...centre,w,w*(pine?.68:details(.77,1.12)),dir,pitch,leaf[(j+k)%5],
        [p[0]*.63,p[1]*.79+crown*.21-.15,p[2]*.63],details(-1.16,1.16),!lod?w*.19:0)
    }
    // Small fans at twig ends break up the outer silhouette at walking range.
    if(!lod&&!pine&&!main){
      for(let k=0;k<4;k++){
        const q=shift(p,a+details(-1.2,1.2),details(.63,1.12),details(-.47,.64))
        const root=pick(p,q,.9)
        b.rod(p,q,.007,bark,3,.002,M.bark,false)
        for(let n=0;n<6;n++){
          const angle=2.399*n+a
          const span=details(.026,.057),len=details(.071,.161)
          const pivot=shift(root,angle,len*.58,details(-.074,.137))
          const side=shift(pivot,angle-1.57,span,-.021),other=shift(pivot,angle+1.57,span,.016)
          const end=shift(pivot,angle,len*.57,details(-.051,.081))
          const col=leaf[(n+k+j)%5]
          b.tri(root,side,end,col);b.tri(root,end,other,col,0,.86)
        }
      }
    }
    if(willow&&main&&t<.84){
      for(let k=0;k<(lod?4:6);k++){
        const dir=a+details(-1.16,1.16)
        const dist=details(.27,1.09),len=Math.max(.48,Math.min(p[1]-(variant?2.683:.165),details(2.69,4.94)))
        const q=shift(p,dir,dist,-len*.45)
        card(b,3,...q,details(1.08,1.94),len,dir+details(-1.3,1.3),-.109,leaf[k%5],
          [0,q[1],0],details(-.131,.133),lod?0:.24)
      }
      if(!lod)for(let k=0;k<5;k++)willowSpray(b,p,a+details(-1.53,1.53),details,leaf,variant)
    }
  }
  return b.bake()
}

// The solitary tree on the lawn forks just above the turf, with long
// scaffold limbs, a much finer outer spray and sky between the stems.
function wishingTree(b,lod){
  const r=rng(57298),tips=rng(4981),bark=0x665549,leaf=palettes.wish
  const collar=[[0,-.24,0],[.012,-.021,.023],[.032,.179,.01],[.037,.38,.074],[.012,.61,.057]]
  const ribs=(i,a)=>1+(.13*Math.sin(5*a+i*.21)+.06*Math.sin(9*a))*(1-i*.151)
  sweep(b,collar,[.652,.51,.456,.428,.409],bark,M.limewash,lod?8:21,ribs)
  for(let j=0;j<11;j++){
    const a=j*2.399
    if(!lod)sweep(b,[polar(a,.308,.227),polar(a+.146,.452,-.002),polar(a+.091,.577,-.084),polar(a-.018,.91,-.223)],
      [.136,.119,.081,.024],bark,M.bark,7)
  }
  const branches=[
    [.56,.222,5.668,4.09],[1.63,.195,4.12,5.893],[2.65,.238,4.939,5.227],
    [3.64,.168,4.469,4.112],[4.254,.187,4.817,4.69],[5.387,.164,4.043,6.321],
    [5.96,.174,3.927,4.395],[2.194,.179,2.482,7.831],[.375,.152,1.821,8.231]
  ]
  const endCluster=(p,angle,depth)=>{
    const size=tips(1.01,1.91)*(lod?1.48:1)
    for(let t=0;t<(lod?2:4);t++){
      const a=angle+t*2.399,w=size*tips(.582,1.16)
      const v=shift(p,a,t===0?0:tips(.041,.462),tips(-.261,.433))
      card(b,t%3?14:1,...v,w,w*tips(.61,1.036),a,tips(-1.15,1.33),leaf[(depth+t)%5],
        [p[0]*.761,p[1]*.807+.435,p[2]*.739],tips(-.723,.894),lod?0:.148)
    }
    if(lod)return
    for(let j=0;j<4;j++){
      const a=angle+2.399*j
      const stem=shift(p,a,tips(.198,.62),tips(-.279,.687)),tip=shift(stem,a-.19,.327,tips(-.423,.152))
      sweep(b,[p,stem,tip],[.016,.01,.003],bark,M.bark,4)
      for(let j=0;j<9;j++){
        const q=pick(stem,tip,j*.121),dir=a+j*2.399
        const mid=shift(q,dir,.08,tips(-.104,.033)),fin=shift(mid,dir,.056,-.084)
        const left=shift(mid,dir-1.57,tips(.024,.058),.007)
        const right=shift(mid,dir+1.57,tips(.024,.056),-.007)
        b.quad(q,left,fin,right,leaf[(j+depth)%5],M.willow)
      }
    }
  }
  for(const [i,[a,w,reach,height]] of branches.entries()){
    const h=r(.84,.948),start=polar(a,.192,.196),neck=polar(a,.449,h)
    const path=[neck]
    for(let j=1;j<=7;j++){
      const t=j/7,bend=Math.sin(t*Math.PI)
      const radius=.449+(reach-.449)*(t-.112*bend)+r(-.147,.126)
      const angle=a+.194*Math.sin(i*3+t*3)+r(-.06,.07)
      path.push(polar(angle,radius,h+(height-h)*(t+.046*bend)+r(-.164,.201)))
    }
    sweep(b,[start,polar(a-.07,.256,.462),neck],[w*1.276,w*1.189,w],bark,M.limewash,lod?6:10)
    sweep(b,path,path.map((_,j)=>lerp(w,.017,(j/7)**1.076)),bark,M.bark,lod?5:11)
    for(let j=2;j<=7;j++){
      const s=j%2?-1:1,t=j/7,dir=a+s*r(.52,1.54)
      const arm=shift(path[j],dir,r(.48,1.446),r(.356,1.118))
      const tip=shift(arm,dir+.156,r(.377,.998),r(.315,1.172))
      const width=w*(.55-.46*t)
      sweep(b,[path[j],arm,tip],[width,width*.54,.008],bark,M.bark,lod?4:6)
      endCluster(tip,dir,i+j)
      for(let k=-1;k<=1;k+=2){
        const dir2=dir+k*r(.54,1.65),knuckle=pick(arm,tip,r(.139,.728))
        const p=shift(knuckle,dir2,r(.318,.942),r(.185,1.117))
        if(!lod)b.rod(knuckle,p,.021,bark,4,.004,M.bark,false)
        if(!lod||k===1)endCluster(p,dir2,i+j+k)
      }
    }
    endCluster(path.at(-1),a,i)
  }
  return b.bake()
}
