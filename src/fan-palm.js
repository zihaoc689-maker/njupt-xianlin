import {rng} from './math.js'
import {M} from './mesh.js'
import {sweep} from './spline.js'

export function windmillPalm(b,id){
  // The small fan palms are distinct from the street trees. Each petiole
  // opens into a folded fan, with hanging split tips on its outside edge.
  const r=rng(4619+id*382)
  const tip=t=>[.098*t*t,3.773*t,.038*t*t]
  const levels=[-.036,.024,.177,.65,.887,.953,1]
  sweep(b,levels.map(tip),[.196,.19,.158,.141,.187,.233,.143],0x75604e,M.bark,13,(j,a)=>1+.069*Math.cos(5*a+j))
  for(let j=0;j<24;j++){
    const h=.06+j*.037
    b.rod(tip(h),tip(h+.013),.161,0x594431,9,.152,M.bark,false)
  }
  // Old leaf bases form a rough, dark skirt below the fresh fans.
  for(let j=0;j<23;j++){
    const d=j*2.4,s=Math.sin(d),c=Math.cos(d),h=.778+j*.007
    const [x,y,z]=tip(h)
    const root=[x+.137*c,y,z+.137*s]
    const a=[x+.219*c+.085*s,y+.097,z+.219*s-.085*c]
    const q=[x+.219*c-.085*s,y+.097,z+.219*s+.085*c]
    const end=[x+.287*c,y+.134,z+.287*s]
    b.tri(root,a,end,0x4f3b29,M.bark)
    b.tri(root,end,q,j%3?0x60462e:0x796140,M.bark)
  }
  const palette=[0x3c542e,0x516b39,0x5d7538,0x3d6031,0x567331]
  for(let k=0;k<30;k++){
    const t=k/29,a=k*2.399+r(-.28,.29)
    const tilt=t*2.253-1.092,stem=tip(.886+t*.106)
    const s=Math.sin(a),c=Math.cos(a)
    const hub=[stem[0]+s*.589*Math.cos(tilt),stem[1]+.593*Math.sin(tilt),stem[2]+c*.587*Math.cos(tilt)]
    const broad=r(.714,1.078),span=r(.93,1.238),color=k<3?0x796a47:palette[k%5]
    b.rod(stem,hub,.026,k<4?0x796441:0x72763c,5,.013,M.bark,false)
    function p(i,len,fold=0){
      const u=(i/7-1)*span,th=tilt+fold-.13*len
      const dist=len*broad,along=dist*Math.cos(u)*Math.cos(th),w=dist*Math.sin(u)
      return [hub[0]+s*along+c*w,hub[1]+dist*Math.cos(u)*Math.sin(th),hub[2]+c*along-s*w]
    }
    for(let i=0;i<14;i++){
      const tilt1=(i%2?1:-1)*.057
      const A=p(i,.634,tilt1),B=p(i+1,.634,-tilt1)
      b.tri(hub,A,B,color,M.shoot,i%2?.87:1)
      const l=r(.93,1.1),D=p(i+.168,l,r(-.413,-.133)),C=p(i+.856,l-.025,r(-.391,-.11))
      b.quad(A,B,C,D,color,M.shoot,undefined,i%2?.85:1)
      b.tri(D,C,[(D[0]+C[0])*.5,D[1]-r(.079,.253),(D[2]+C[2])*.5],color,M.shoot,.889)
    }
  }
}
