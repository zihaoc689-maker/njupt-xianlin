import {Batch,M} from './mesh.js'
import {sweep} from './spline.js'
import {TAU,rng,lerp} from './math.js'

// Heights measured from the same root collar as the leafy model. The
// avenue planes stand upright inside their existing green supports.
//           fork    top   spread   trunk   rise   scaffolds   tint
const forms={
  platanus:[3.61,  9.063,  2.71,   .188,   .08,     5,       0xb2a98e],
  plane:   [2.701, 9.652,  3.72,   .229,   .292,    7,       0xd5cab6],
  poplar:  [4.1,  14.745,  2.239,  .198,   .66,    11,       0x706052],
  ginkgo:  [2.64, 10.99,   2.581,  .19,    .62,     9,       0x796856],
  cherry:  [1.397, 5.883,  2.79,   .141,   .194,    6,       0x6d574a],
  plum:    [1.72,  6.131,  2.813,  .17,    .197,    6,       0x654940]
}
const polar=([x,y,z],a,u,h)=>[x+Math.cos(a)*u,y+h,z+Math.sin(a)*u]
const along=(p,q,t)=>p.map((v,i)=>lerp(v,q[i],t))
export const deciduous=id=>id in forms

// The three detail levels grow from the same joints. Trunks, branch
// collars and seed stalks are geometry, including when seen from above.
export function dormant(kind,lod,atlas,id=0){
  const b=new Batch(atlas,true),seed=71151+id*713+Object.keys(forms).indexOf(kind)*1086
  const [fork,high,radius,stem,shift,count,colour]=forms[kind]
  const r=rng(seed),twigs=rng(seed+145),tips=rng(seed+829),thin=0x57493f
  const upright=kind==='platanus',broad=kind==='plane',tall=kind==='poplar'
  const orchard=kind==='cherry'||kind==='plum'
  const grain=upright||broad?M.planeBark:M.bark,washed=tall?M.poplar:M.limewash
  const wide=lod===2
  const phase=r(0,TAU),h=high*r(.93,1.065),d=upright?.029:r(.151,.413)
  const crown=polar([0,0,0],phase,d,h)
  const bend=y=>polar([0,y,0],phase+y*.463,d*(y/h)**.77+.017*Math.sin(1.6*y),0)
  const root=bend(fork),head=bend(fork+1.023)
  const leader=wide?[root,crown]:[root,head,bend(lerp(fork,h,.45)),bend(lerp(fork,h,.78)),crown]
  const joint=y=>{
    const i=leader.findIndex(p=>p[1]>=y)
    if(i<=0)return root
    const p=leader[i-1],q=leader[i]
    return along(p,q,(y-p[1])/(q[1]-p[1]))
  }
  if(wide){
    b.rod([0,-.19,0],root,stem*1.234,colour,3,stem,washed,false)
    b.rod(root,crown,stem,colour,3,.014,grain,false)
  }else{
    const zs=lod?[-.17,.521,1.237,fork]:[-.24,-.048,.012,.287,.61,1.237,fork]
    const foot=zs.map(y=>bend(Math.max(0,y)).map((x,i)=>i===1?y:x))
    const wood=(lod?[1.45,1.041,.931,.961]:[1.57,1.381,1.244,1.118,1.037,.937,.972]).map(v=>v*stem)
    const pale=upright||broad
    sweep(b,pale?foot.slice(0,-1):foot,wood,colour,washed,lod?7:15,
      (j,a)=>1+(.089*Math.cos(4*a+j*.2)+.062*Math.sin(7*a-j*.17))*(j>2?.39:1))
    if(pale)sweep(b,[foot.at(-2),bend((fork+1.237)*.5),root],[stem*.971,stem*.907,stem*.974],colour,grain,lod?7:15)
    sweep(b,leader,[.97,.814,.581,.227,.031].map(w=>w*stem),colour,grain,lod?5:10)
  }
  const branch=(p,q,w,t,n=3)=>b.rod(p,q,w,thin,n,t,M.bark,false)
  function shoot(p,a,L,y,tag){
    const m=polar(p,a+tips(-.21,.18),L*.54,y*.483),end=polar(p,a,L,y)
    const w=orchard?.014:.019
    sweep(b,[p,m,end],[w,.46*w,.002],thin,M.bark,3)
    for(let i=0;i<3;i++){
      const start=i===0?m:along(m,end,tips(.113,.926))
      const angle=a+tips(.522,1.467)*(i%2?-1:1)
      const tip=polar(start,angle,tips(.082,.291),tips(.112,.447)*(orchard?.67:1))
      branch(start,tip,.0052,.0014)
    }
    if((broad||upright)&&tag%7===2){
      const nut=polar(m,a,.022,-tips(.091,.165))
      branch(m,nut,.0034,.002)
      b.ball(...nut,.027,.031,.028,0x765035,5,3,M.bark)
    }
    // A few curled copper leaves remain on sheltered branches. Their
    // petioles, axes and curled edges agree in both directions of travel.
    if((broad||orchard)&&tag%5===3){
      const x=polar(m,a,.056,-.083),q=polar(x,a,.068,-.072)
      for(let s of [-1,1]){
        const edge=polar(x,a+1.57*s,.056,.029)
        b.tri(m,x,edge,0xa76932,0,.91)
        b.tri(edge,x,q,0x88602c)
      }
    }
  }
  for(let j=0;j<count;j++){
    const u=(j+r(-.14,.187))/count,a=phase+2.399*j+r(-.313,.303)
    const p=joint(fork+(h-fork)*shift*u)
    const spread=radius*r(.669,1.041)*(1-(tall?.31:.115)*u)
    const rise=(h-p[1])*r(.55,.989)*(tall?.631:1)
    const base=stem*(.658-.224*u)*(tall?.574:1)
    const m=polar(p,a+r(-.15,.11),spread*.37,rise*(upright?.323:.232))
    const arm=polar(p,a-.121,spread*.71,rise*.496)
    const cut=polar(p,a+.039,spread*.89,rise*.722)
    const q=polar(p,a,spread,rise)
    if(wide){
      b.rod(p,q,base*1.057,colour,3,.01,grain,false)
      continue
    }
    const spine=[p,m,arm,cut,q],width=[1.027,.718,.427,.213,.072].map(v=>v*base)
    if(lod)sweep(b,[p,arm,q],[width[0],width[2],.016],colour,grain,4)
    else{
      sweep(b,spine,width,colour,grain,6)
      if(upright||broad&&j%2===0){
        const end=polar(m,a-1.271,.137,.094)
        b.rod(m,end,base*.793,colour,8,.038,grain)
        b.rod(end,polar(end,a-1.263,.012,.011),.035,0x865539,8,.034,M.wood)
      }
    }
    for(let k=0;k<5;k++){
      const node=spine[1+(k%3)],s=k%2?1:-1
      const theta=a+s*twigs(.791,1.677),L=radius*twigs(.153,.427),y=twigs(.097,.406)*(h-fork)*(tall?.61:1)
      const D=polar(node,theta+s*.201,L*.468,y*.543)
      const tip=polar(node,theta,L,y)
      if(lod)branch(node,tip,.044,.009)
      else{
        sweep(b,[node,D,tip],[base*.347,.031,.009],0x68574a,M.bark,4)
        for(let i=0;i<6;i++){
          const start=i===5?tip:i===0?along(node,D,.56):along(D,tip,tips(.038,.937))
          shoot(start,theta+(i%2?-1:1)*tips(.23,1.652),tips(.133,.644),tips(.117,.837)*(orchard?.623:1),i+k*3+j*5)
        }
      }
    }
  }
  return b.bake()
}
