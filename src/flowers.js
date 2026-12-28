import {M} from './mesh.js'
import {TAU,rng} from './math.js'
import {inRect} from './site.js'

export function growFields({flowers,site}){
  const r=rng(684813),roots=[]
  for(const [f,w,d,species] of flowers){
    const sunflower=species==='sun',spacing=sunflower?.688:.803
    for(let u=-w/2;u<w/2;u+=spacing)for(let v=-d/2;v<d/2;v+=spacing){
      if(Math.abs(u)<.88||Math.abs(v)<.75||r()>.935)continue
      const [x,z]=f(u+r(-.158,.158),v+r(-.19,.19))
      if(!site.valid(x,z,.53)||site.roadAt(x,z,.67)||site.reserved.at(x,z).some(o=>o.type&&inRect(x,z,o,.48)))continue
      const y=site.elevation(x,z)-.12,s=r(.87,1.24)
      const a=sunflower?r(-.636,1.091):r(0,TAU),sy=sunflower?r(.85,1.276):r(.75,1.22)
      roots.push({x,y,z,a,s,sy,sunflower})
    }
  }
  return roots
}

// The flower faces the sun. Project the seed spirals and outer petals over
// a shallow bowl so each head has a front, a rim, a green calyx and a stalk.
const lean=.31
const axis=[0,Math.sin(lean),Math.cos(lean)]
function head(a,r,d=0){
  const y=Math.sin(a)*r
  return [Math.cos(a)*r,1.268+y*axis[2]+d*axis[1],.061-y*axis[1]+d*axis[2]]
}
const uv=(a,r)=>[(.5+Math.cos(a)*r/.389)/3,(2.5+Math.sin(a)*r/.389)/6]
export function sunflower(b,detail){
  const rnd=rng(329)
  if(!detail){
    b.rod([0,0,0],[0,1.203,.004],.014,0x70902c,6,.012,M.shoot,false)
    b.rod([0,1.196,0],[0,1.251,.032],.013,0x81a133,6,.019,M.shoot,false)
    for(let i=0;i<8;i++){
      const a=2.399*i-.92,y=.259+i*.117
      const len=.363-.021*i,w=.117-.0075*i
      const point=(t,x=0)=>{
        const r=t*len
        return [Math.sin(a)*r+Math.cos(a)*x,y+.173*Math.sin(2.72*t)-x*x*3+.051*t,Math.cos(a)*r-Math.sin(a)*x]
      }
      const color=[0x5f8c36,0x7eaa47,0x86a742,0x719937][i%4]
      const l=point(.311),m=point(.64),end=point(1.115)
      b.rod(point(0),l,.008,0x819836,4,.006,M.shoot,false)
      for(let s of [-1,1]){
        const a=point(.443,s*w*.89),q=point(.743,s*w*.72)
        b.tri(l,m,a,color,M.shoot,.967)
        b.tri(a,m,q,color,M.shoot,s<0?.912:1)
        b.tri(q,m,end,color,M.shoot,s<0?.813:.936)
      }
    }
    const centre=head(0,0,.024),root=head(0,0,-.057)
    for(let k=0;k<14;k++){
      const a=k*TAU/14,t=a+TAU/14
      const p=head(a,.095,.011),q=head(t,.095,.011)
      b.tri(centre,p,q,0xffffff,M.floret,1,[...uv(0,0),...uv(a,.095),...uv(t,.095)])
      b.quad(p,head(a,.191,-.026),head(t,.191,-.026),q,0xffffff,M.floret,
        [...uv(a,.095),...uv(a,.191),...uv(t,.191),...uv(t,.095)])
      b.tri(root,head(t,.101,.007),head(a,.101,.007),k%2?0x6b9235:0x7c9f36,M.shoot)
    }
    return
  }
  // Separate curved petal tips and sepals are only visible among the plants.
  for(let i=0;i<24;i++){
    const a=i*TAU/24+rnd(-.025,.022)
    const color=[0xffbe0c,0xffce16,0xfaa00a,0xffd121][i%4]
    const tip=head(a+rnd(-.064,.055),rnd(.145,.184),rnd(-.03,.038))
    const crown=head(a,.134,.031),base=head(a,.091,.012)
    const l=head(a-.143,.127,.009),r=head(a+.143,.127,.012)
    b.tri(l,crown,tip,color,M.shoot,.914)
    b.tri(r,tip,crown,color,M.shoot)
    b.quad(l,base,r,crown,color,M.shoot)
    if(i%2)continue
    const p=head(a,.136,-.027),q=head(a,.054,-.049)
    for(let s of [-1,1])b.tri(q,p,head(a+.276*s,.075,-.026),s<0?0x4e7424:0x7a9b34,M.shoot)
  }
}

export function violetSpires(b){
  const rand=rng(12423)
  for(let j=0;j<6;j++){
    const a=j*2.399,x=.23*Math.sin(a),z=.23*Math.cos(a)
    const drop=rand(.366,.711),dx=rand(-.134,.13),dz=rand(-.11,.126)
    const stem=t=>[x+dx*t*t,t*drop,z+dz*t*t]
    for(let i=0;i<3;i++)b.rod(stem(i/3),stem((i+1)/3),.006-i*.001,0x669044,3,.004-i*.001,M.shoot,false)
    for(let k=0;k<5;k++){
      const p=stem(.143+k*.094),dir=a+k*2.399,v=Math.sin(dir),w=Math.cos(dir)
      const at=(t,r,h)=>[p[0]+v*t+w*r,p[1]+h,p[2]+w*t-v*r]
      for(const s of [-1,1]){
        const mid=at(.091,0,.049),wing=at(.075,.042*s,.027),color=k%2?0x53922c:0x699b3c
        b.tri(p,mid,wing,color,M.shoot)
        b.tri(wing,mid,at(.153,0,.035),color,M.shoot)
      }
    }
    for(let k=0;k<4;k++){
      const p=stem(.72+.093*k),theta=a+1.9*k
      const c=[0xcd86f7,0xd8b7fa,0x9961ba,0xb57cdf][(j+k)%4]
      const q=[p[0]+.048*Math.cos(theta),p[1]+.023,p[2]+.048*Math.sin(theta)]
      b.rod(p,q,.003,0x7a9941,3,.002,M.shoot,false)
      for(let i=0;i<4;i++){
        const v=theta+i*1.571
        const petal=(t,r,h)=>[q[0]+Math.sin(v+t)*r,q[1]+h,q[2]+Math.cos(v+t)*r]
        b.quad(q,petal(-.75,.022,.011),petal(.017,.036,.013),petal(.765,.024,.006),c,M.shoot)
      }
    }
  }
}

export function bedding(b,flowers,seed,petalTint,highlight){
  const r=rng(316+seed)
  // Small irregular tips and folded blades soften the clipped hedges.
  for(let i=0;i<7;i++){
    const x=r(-.329,.33),z=r(-.326,.326),h=flowers?r(.877,1.201):r(.72,1.153)
    const foot=[x*.65,.182,z*.65]
    const tip=[x,h,z]
    b.rod(foot,tip,.009,0x477524,4,.004,M.shoot,false)
    for(let j=0;j<4;j++){
      const t=(flowers?.506:.619)+j*.121,a=i*3.68+j*2.39
      const len=r(.103,.154)
      const p=(v,d,y)=>[x*(.65+.35*t)+Math.sin(a+v)*d*len,h*t+y,z*(.65+.35*t)+Math.cos(a+v)*d*len]
      for(let s of [-1,1])b.tri(p(0,0,0),p(.647*s,.614,.049),p(0,1,.094),s<0?0x608a37:0x7faa36,M.shoot)
    }
    if(!flowers||i>3)continue
    for(let j=0;j<8;j++){
      const a=TAU*j/8+.035*i
      const p=(v,d,y)=>[x+d*Math.sin(a+v),h+y,z+d*Math.cos(a+v)]
      b.quad(tip,p(-.467,.039,.028),p(.021,r(.043,.056),.039),p(.495,.034,.023),j%3?petalTint:highlight,M.shoot)
    }
    b.ball(x,h+.024,z,.018,.024,.018,0xffd272,5,3,M.shoot)
  }
}
