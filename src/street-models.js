import {place} from './details.js'
import {M} from './mesh.js'
import {sweep} from './spline.js'
import {TAU,frame} from './math.js'
const steel=0x3e4c52,grey=0x869298,alloy=0xadb6b6,enamel=0x355565,trim=0xefeee4
// Extruded wooden slats with rounded long edges. The local section can
// rotate from the hollow of the seat into the rake of the back.
function slat(b,y,z,w,d,a,c){
  const co=Math.cos(a),si=Math.sin(a),ring=[]
  const p=(s,h,v)=>[s*1.008,y+h*co+v*si,z+v*co-h*si]
  for(let [u,v] of [[1,1],[1,-1],[-1,-1],[-1,1]]){
    for(let i=0;i<3;i++){
      const angle=Math.PI*.5*(ring.length/3|0)+i*Math.PI/4
      ring.push([(d*.5-.009)*u+.009*Math.sin(angle),(w*.5-.009)*v+.009*Math.cos(angle)])
    }
  }
  for(let j=0;j<ring.length;j++){
    const v=ring[j],u=ring[(j+1)%ring.length]
    b.quad(p(-1,...v),p(1,...v),p(1,...u),p(-1,...u),c,M.wood)
    for(const s of [-1,1])b.tri(p(s,0,0),p(s,...u),p(s,...v),c,M.wood)
  }
}
function parkBench(b){
  for(const s of [-1,1]){
    const x=.756*s
    b.box(x,.369,.024,.079,.071,.617,steel,0,M.metal)
    for(const z of [-1,1]){
      b.box(x,.027,.251*z,.141,.054,.159,steel,0,M.metal)
      b.post(x,.251*z,.054,.069,.026,alloy,6,.026,M.metal)
      b.rod([x,.028,.231*z],[x,.368,.141*z],.037,steel,9,.053,M.metal)
      b.rod([x,.091,.208*z],[x,.317,-z*.104],.021,steel,7,.022,M.metal)
    }
    const arc=[[x,.382,.207],[x,.607,.208],[x,.646,.196],[x,.68,.16],[x,.684,.12],[x,.684,-.264]]
    sweep(b,arc,arc.map(()=>.029),steel,M.metal,8)
    b.rod([x,.321,-.219],[x,.966,-.358],.047,steel,8,.031,M.metal)
    b.box(x,.711,-.023,.081,.036,.374,0xa7693c,0,M.wood)
    b.rod([x,.69,-.25],[x,.42,-.026],.018,steel,6,.02,M.metal)
  }
  for(let i=0;i<5;i++){
    const z=(i-2)*.109+.014,h=.428+.003*(i-2)**2
    slat(b,h,z,.099,.054,.049*(i-2),i%2===0?0xb77644:0xa76438)
    for(const s of [-1,1])b.post(.757*s,z,h+.027,h+.033,.011,alloy,6,.012,M.metal)
  }
  for(let i=0;i<3;i++){
    const y=.568+i*.145,z=-.212-i*.031
    slat(b,y,z,.133,.048,1.352,i===0?0xa36a43:0xc18150)
    for(let s of [-1,1])b.rod([s*.756,y,z+.018],[s*.756,y,z+.029],.012,alloy,7,.011,M.metal)
  }
}
export function bench(ctx,f,y){
  place(ctx,'park-bench',f,y,parkBench,134)
  ctx.site.block(f.x,f.z,2.042,.682,f.a,'prop',y+.97)
  ctx.seats.push({x:f.x,z:f.z,y:y-.011,a:f.a})
}
function refuse(b,f){
  b.box(0,.062,0,1.123,.139,.581,steel,0,M.metal)
  b.box(0,.131,0,1.056,.042,.557,grey,0,M.metal)
  b.box(0,1.051,0,1.19,.084,.633,steel,0,M.metal)
  b.box(0,1.107,0,1.145,.039,.579,grey,0,M.metal)
  b.box(0,1.135,0,1.056,.021,.494,steel,0,M.metal)
  b.box(0,.576,0,.057,.937,.437,steel,0,M.metal)
  for(let s of [-1,1]){
    const x=.268*s,c=s<0?0x397aa1:0x527b73
    b.box(x,.498,0,.463,.722,.514,c,0,M.panel)
    b.box(x,.819,0,.474,.074,.536,steel,0,M.metal)
    b.box(x,.86,0,.416,.015,.442,0x1c262b)
    b.box(x,.946,0,.437,.171,.039,0x1c2429,0,M.metal)
    b.box(.531*s,.574,0,.052,.894,.47,steel,0,M.metal)
    for(let a of [0,Math.PI]){
      const g=f.sub(x,0,a)
      b.cub(g,0,.485,.271,.386,.592,.034,c,M.slate)
      b.cub(g,0,.698,.291,.178,.035,.025,steel,M.metal)
      b.cub(g,0,.693,.303,.107,.012,.015,alloy,M.metal)
      b.label(g,0,.429,.296,.342,.095,s>0?'其他垃圾':'可回收物',trim,{size:33})
      b.label(g,0,.536,.296,.126,.131,s<0?'♻':'▥',trim,{font:'Segoe UI Symbol',size:45})
      for(let k of [-1,1]){
        b.cub(g,k*.215,.492,.273,.019,.619,.026,grey,M.metal)
        b.cub(g,.19,.492+k*.24,.295,.022,.064,.016,alloy,M.metal)
      }
      for(let j=0;j<4;j++)b.cub(g,0,.23+j*.03,.292,.301,.012,.014,steel,M.metal)
      b.cub(g,0,.799,.281,.332,.018,.018,trim,M.panel)
      const p=g(-.171,.261),q=g(-.171,.21)
      b.rod([p[0],.817,p[1]],[q[0],.995,q[1]],.014,alloy,6,.015,M.metal)
    }
  }
}
export function litterBin(ctx,f){
  const {site}=ctx,y=site.floor(...f())
  place(ctx,'recycling',f,y,refuse,84)
  site.block(f.x,f.z,1.14,.601,f.a,'prop',y+1.151)
}

function footing(b){
  b.box(0,.041,0,.396,.164,.396,0x837f7a,0,M.rock)
  for(let s of [-1,1])for(let d of [-1,1])b.post(s*.137,.137*d,.122,.157,.022,alloy,6,.021,M.metal)
  b.post(0,0,.101,.167,.167,steel,10,.161,M.metal)
  b.post(0,0,.164,.559,.146,steel,10,.116,M.metal)
  b.post(0,0,.551,.644,.131,grey,10,.105,M.metal)
  b.box(0,.358,.125,.126,.244,.025,grey,0,M.metal)
}
function parkLamp(b){
  footing(b)
  b.post(0,0,.55,5.119,.091,0x606e73,12,.057,M.metal)
  for(let y of [.746,.866])b.post(0,0,y,y+.057,.099,0xf1ddaf,12,.099,M.metal)
  const p=[[0,4.813,0],[0,5.021,0],[0,5.202,.041],[0,5.366,.154],[0,5.496,.302],[0,5.58,.477],[0,5.612,.736],[0,5.591,1.115],[0,5.543,1.415]]
  sweep(b,p,p.map((_,i)=>.067-i*.0033),grey,M.metal,9)
  b.rod([0,4.635,0],[0,5.586,1.036],.027,0x718084,7,.022,M.metal)
  b.rod([0,5.321,.237],[0,5.376,.806],.018,grey,6,.019,M.metal)
  b.ball(0,5.549,1.584,.207,.084,.496,steel,14,5,M.metal)
  b.box(0,5.495,1.616,.341,.068,.721,0xb9c1c1,0,M.metal)
  b.box(0,5.456,1.687,.287,.041,.519,0xffebb7,0,M.light)
  for(let j=-2;j<=2;j++)b.box(0,5.438,1.687+.098*j,.308,.016,.013,grey,0,M.metal)
}
// The avenue lights have swept wings and a perforated blue-green shaft.
function wingLamp(b){
  footing(b)
  b.post(0,0,.53,7.121,.101,0x527b82,12,.078,M.metal)
  for(const y of [.681,2.389,4.466,6.531])b.post(0,0,y,y+.078,.126,alloy,12,.122,M.metal)
  for(let j=0;j<4;j++){
    const a=j*Math.PI/2
    const x=.099*Math.sin(a),z=.099*Math.cos(a)
    b.box(x,3.548,z,.202,5.837,.043,enamel,a,M.metal)
    for(let k=0;k<3;k++){
      const p=(k-1)*.063
      b.box(x*1.231+Math.cos(a)*p,3.84,z*1.231-Math.sin(a)*p,.029,4.53,.012,0xffe8bd,a,M.light)
    }
  }
  for(let j=0;j<35;j++)b.box(0,1.57+j*.134,0,.257,.084,.257,0x427580,0,M.metal)
  b.post(0,0,6.528,6.75,.137,0x4f7887,12,.139,M.metal)
  for(let s of [-1,1]){
    const angles=Array.from({length:12},(_,i)=>i/11)
    const path=angles.map(t=>[0,6.97+1.44*t-.696*t*t,s*(.017+2.306*t)])
    sweep(b,path,angles.map(t=>.089-.044*t),0xabb6b0,M.metal,8)
    const lip=angles.map(t=>[0,6.93+1.089*t-.651*t*t,s*(.061+2.172*t)])
    sweep(b,lip,angles.map(t=>.048+.031*t),0x8b9c9d,M.metal,8)
    b.rod([0,7.326,s*1.539],[0,7.296,s*2.322],.081,0xffe5ac,9,.092,M.light)
    b.rod([0,7.423,s*2.283],[0,7.698,s*2.297],.068,alloy,8,.061,M.metal)
    b.rod([0,6.757,s*.038],[0,6.985,s*.433],.103,0xffeeab,10,.077,M.light)
  }
}
export function light(ctx,f,tall){
  const {site}=ctx,y=site.floor(...f())
  place(ctx,tall?'avenue-light':'park-light',f,y,tall?wingLamp:parkLamp,212)
  const [u,v]=f(0,tall?1.91:1.683),h=tall?7.332:5.46
  site.pole(...f(),.136,'light',y+h)
  site.lights.push({x:u,z:v,y:y+h,r:tall?16.7:12})
}
function postLamp(b){
  b.post(0,0,-.214,.088,.134,steel,10,.131,M.metal)
  b.post(0,0,.082,.731,.109,0x68574a,10,.099,M.wood)
  b.post(0,0,.705,.773,.119,steel,12,.119,M.metal)
  b.post(0,0,.773,.954,.098,0xffedb7,12,.098,M.light)
  for(let i=0;i<5;i++){
    const a=i*TAU/5
    b.post(.095*Math.sin(a),.095*Math.cos(a),.768,.954,.012,steel,5)
  }
  b.post(0,0,.945,.982,.123,steel,12,.119,M.metal)
  b.post(0,0,.974,1.033,.133,grey,12,.019,M.metal)
}
export function bollard(ctx,x,z,y,r=4.8){
  place(ctx,'bollard',frame(x,z),y,postLamp,124)
  ctx.site.pole(x,z,.115,'light',y+1.018)
  ctx.site.lights.push({x,z,y:y+.858,r})
}
