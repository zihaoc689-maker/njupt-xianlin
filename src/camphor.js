import {M} from './mesh.js'
import {sweep} from './spline.js'
import {card} from './leaves.js'
import {TAU,lerp,rng} from './math.js'

const limb=0x887766,dark=0x746255
const colours=[0x386831,0x679047,0x5e8034,0x406937,0x84a242,0x5d8238,0x4a792d]
const step=([x,y,z],a,d,h)=>[x+Math.cos(a)*d,y+h,z+Math.sin(a)*d]
const mix=(p,q,u)=>p.map((v,i)=>lerp(v,q[i],u))

// A leader has its own lean and grows into the gap between older forks.
// Interpolate centre AND taper, avoiding a hard facet on the outside
// of an elbow. All secondary shoots start on one of these same joints.
function crook(b,line,width,lo,n,shade=limb,grain=M.bark){
  const path=[line[0]],radii=[width[0]]
  for(let j=1;j<line.length;j++){
    if(!lo){
      const p=line[j-1],q=line[j],a=line[j-2]||p,c=line[j+1]||q
      path.push(p.map((x,i)=>(x+q[i])*.5625-(a[i]+c[i])*.0625))
      radii.push(.47*width[j-1]+.53*width[j])
    }
    path.push(line[j])
    radii.push(width[j])
  }
  sweep(b,path,radii,shade,grain,n,lo?null:(j,a)=>1+.041*Math.cos(5*a+.24*j)+.019*Math.sin(8*a-.42*j))
}

// Circular pruning scar with an uneven lip of bark and recessed end grain.
function knot(b,p,a,r,w){
  const at=(t,s=.47)=>step(p,a,r*t,w*s)
  const cone=[at(.65,0),at(1,.236),at(1.114,.448),at(1.153,.523),at(1.126,.483)]
  sweep(b,cone,[1.43,1.28,1,.84,.666].map(v=>w*v),dark,M.bark,11,
    (i,t)=>1+.085*Math.sin(3*t)+.061*Math.cos(t*4.7+i*.09))
  b.rod(at(1.043,.31),at(1.131,.496),w*.824,0x69503a,11,w*.785,M.wood)
  b.rod(at(1.106,.424),at(1.14,.512),w*.61,0x997754,10,w*.508,M.wood)
  b.rod(at(1.121,.443),at(1.146,.524),w*.33,0x6d5138,8,w*.259,M.wood)
}

function collar(b,base,r,scale,lo){
  const s=scale
  const p0=[0,-.244,0],p1=[.015,.067,.009],p2=[.012,.311,.016]
  const lean=mix(p2,base,.52)
  const path=[p0,p1,p2,step(lean,r(0,TAU),r(.044,.13),-.014),base]
  if(lo){
    sweep(b,[p0,p2,path[3],base],[1.57,1.045,.912,.993].map(v=>s*v),limb,M.limewash,7)
    return
  }
  path.splice(1,0,[0,-.043,0])
  path.splice(5,0,step(mix(path[4],base,.57),r(0,TAU),.021,.008))
  sweep(b,path,[1.537,1.372,1.21,1.072,.93,.916,1.021].map(v=>s*v),limb,M.limewash,18,
    (j,a)=>1+(.113*Math.cos(3*a+.55)+.096*Math.cos(5*a-j*.081)+.073*Math.cos(8*a+.751))*(j<3?1.17:j===3?.61:.24))
  knot(b,path[5],r(0,TAU),.922*s,r(.042,.082))
  // Buttresses merge into the chalked foot. The narrow runner sinks below
  // both the flat grating at the kerb and the lower soil in the orchard.
  for(let i=0;i<6;i++){
    const a=i*TAU/6+r(-.279,.315),u=r(.731,1.34)
    const ps=[step(p1,a,s*.77,.262*u),step(p1,a+.071,s*1.024,.058*u),
      step(p1,a-.077,s*1.374,-.028),step(p1,a+r(-.232,.232),s*1.993,-.148),step(p1,a-.317,s*2.48,-.248)]
    sweep(b,ps,[.26,.29,.242,.16,.039].map(v=>v*s*u),limb,M.limewash,6)
  }
}

function spray(b,p,d,t,width,lo,r,k){
  const center=[p[0]*.631,p[1]-.321-.277*t,p[2]*.645]
  // Rotate a fan of folded sprays about the actual end of the branch.
  // Leave negative space underneath rather than a flat bottom to the crown.
  const n=lo?4:k?4:6
  for(let j=0;j<n;j++){
    const a=d+2.399*j+r(-.29,.26),size=width*(j<2?1:r(.527,.88))*(lo?1.418:1)
    const q=j===0?p:step(p,a,r(.157,.338)*width,r(-.15,.19)*width)
    const pitch=j===0?r(.597,1.067):j===1?r(-.97,-.38):r(-1.544,1.481)
    const idx=(Math.floor(6*r())+(k?0:1))%7
    card(b,k&&j===2?14:1,...q,size,size*r(.792,1.01),a,pitch,colours[idx],center,r(-.836,.807),lo?0:.174*size)
  }
  if(lo||!k)return
  for(let i=0;i<3;i++){
    const angle=d+r(-1.65,1.65)
    const tip=step(p,angle,r(.49,.93),r(-.644,.59)),root=mix(p,tip,.848)
    b.rod(p,tip,.0083,limb,3,.002,M.bark,false)
    if(i===1){
      card(b,14,...tip,r(.508,.684),.71,angle,r(-1.233,1.115),colours[3],p,r(-.83,.83),.092)
      continue
    }
    for(let j=0;j<5;j++){
      const a=2.399*j+angle,u=r(.064,.142),v=u*r(.171,.328)
      const main=step(root,a,u*.51,r(-.043,.084))
      const q=step(main,a,u*.57,r(-.064,.022))
      const side=step(main,a+1.57,v,-.012),other=step(main,a-1.57,v,.01)
      b.tri(root,side,q,colours[(j+k)%6],0,.86)
      b.tri(root,q,other,colours[(j+k)%6],0,.96)
    }
  }
}

export function camphor(b,lod,variant){
  const seed=57341+variant*2497,r=rng(seed),t=rng(seed+37),detail=rng(seed+113)
  const lo=lod>0,tilt=r(-.72,.71),h=r(1.769,2.352),s=r(.179,.222)
  const root=step([0,0,0],r(0,TAU),r(.111,.296),h)
  const crown=r(6.498,7.26),width=r(3.221,3.67)
  collar(b,root,detail,s,lo)
  const turn=tilt+r(-1.271,1.113)
  const stem=[root,step(root,turn,.151,.41),step(root,turn+.316,.261,.849),
    step(root,turn+.182,.487,r(1.337,1.615)),step(root,turn+.596,.652,r(1.968,2.34)),
    step(root,turn+1.182,.666,crown-h-1.113),step(root,turn+.719,.84,crown-h+.681)]
  if(lo)crook(b,[root,stem[2],stem[4],stem.at(-1)],[s,.152,.101,.032],1,5)
  else{
    crook(b,stem,[1.006,.892,.745,.663,.54,.346,.098].map(v=>s*v),false,11)
    knot(b,stem[1],turn-.848,.922*s,.082)
    knot(b,stem[3],turn-1.471,.677*s,.053)
  }
  const leaders=[]
  for(let k=0;k<5;k++){
    const a=tilt+k*2.4+r(-.284,.277),side=k%2===0?1:-1
    const p=stem[k],run=width*r(.433,.72),top=crown-h+r(-1.273,.426)-p[1]+h
    const v=step(p,a,run*.198,top*r(.068,.177))
    const m=step(p,a+side*.16,run*r(.374,.52),top*r(.174,.338))
    const y=step(p,a-side*.032,run*r(.553,.69),top*r(.428,.583))
    const z=step(p,a+side*.086,run*r(.712,.913),top*r(.617,.81))
    const end=step(p,a-side*r(.015,.163),run,top)
    const w=s*(.67-.047*k)
    const branch=[p,v,m,y,z,end]
    leaders.push({line:branch,a})
    if(lo)crook(b,[p,m,end],[w,w*.762,.035],1,4)
    else{
      crook(b,branch,[1.14,.964,.769,.543,.337,.128].map(v=>w*v),false,k<3?8:6)
      if(k===0||k===3)knot(b,m,a+1.11,.837*w,.041)
    }
  }
  const leaves=[]
  for(let j=0;j<20;j++){
    const u=j/20,a=tilt+j*2.399+r(-.243,.343),mid=u>.68
    // Lower limbs reach further out on the sheltered side. Taller limbs
    // bend away from the dominant leader so the silhouette is asymmetric.
    const radius=width*(1-.62*u*u)*r(.733,1.114)
    const rise=4.017+u*(crown-2.052)+r(-.496,.462)
    const f=step(root,a,radius,rise-h)
    const arm=leaders.reduce((b,c)=>Math.cos(b.a-a)>Math.cos(c.a-a)?b:c)
    const base=mid?stem[j===19?6:5]:arm.line[2+Math.min(2,Math.floor(u*4.568))]
    const knot1=step(mix(base,f,.49),a+1.57,r(-.33,.408),-r(.078,.413))
    const w=r(.029,.059)
    if(lo){
      if(j<12)b.rod(base,f,w,limb,3,.018,M.bark,false)
    }else{
      crook(b,[base,knot1,f],[w,w*.68,.012],false,5)
      for(let sign of [-1,1]){
        const dir=a+sign*t(.772,1.944)
        const out=step(f,dir,t(.551,1.245),t(-.611,.557))
        const q=step(mix(knot1,out,.511),dir+.77,t(-.185,.201),-.169)
        sweep(b,[knot1,q,out],[.026,.016,.006],dark,M.bark,4)
        const sub=step(q,dir+sign*1.318,t(.467,.817),t(-.401,.34))
        b.rod(q,sub,.014,dark,3,.004,M.bark,false)
        card(b,14,...sub,.913,.861,dir,sign*.714,colours[j%5],knot1,.131,.167)
        leaves.push([out,dir,u,t(1.397,1.992),1])
      }
    }
    leaves.push([f,a,u,(1-u*.108)*r(2.397,2.811),0])
  }
  for(const row of leaves)spray(b,...row.slice(0,4),lo,detail,row[4])
  return b.bake()
}
