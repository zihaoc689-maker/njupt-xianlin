import {loft} from './coachwork.js'
export {parkedCar,compactCar} from './coachwork.js'
import {M} from './mesh.js'
import {TAU,frame,clamp,lerp} from './math.js'
import {place} from './details.js'
import {sweep} from './spline.js'

const tire=0x24252a,rubber=0x151c24,chrome=0xbac2c9,glass=0x253446

// Axis along X. The rounded shoulder is part of the tyre, separate from
// the recessed brake disc, machined wheel and cap.
export function wheel(b,s,z,offset,r,w,coach=false){
  const x=(d)=>s*(offset+d*w)
  const ring=(a,t,d)=>[x(d),r*(1+Math.cos(a)*t),z+r*Math.sin(a)*t]
  const face=(p,q,rad,c,k=0,n=19)=>b.rod([x(p),r,z],[x(q),r,z],rad*r,c,n,rad*r,k)
  const profile=[[.12,.61],[.123,.84],[.22,.969],[.364,1],[.75,1],[.89,.963],[.951,.82],[.973,.71],[.948,.653]]
  for(let i=0;i<24;i++){
    const a=i*TAU/24,u=(i+1)*TAU/24
    for(let j=1;j<profile.length;j++){
      const [d,t]=profile[j-1],[e,h]=profile[j]
      b.quad(ring(a,t,d),ring(u,t,d),ring(u,h,e),ring(a,h,e),j>5?tire:rubber)
    }
  }
  face(.15,.91,.664,0x363839)
  face(.916,.942,.644,chrome,M.metal)
  face(.948,.96,.572,0x40454b,M.metal)
  if(coach)face(.965,.997,.504,0x9aa3a9,M.metal)
  const n=coach?10:7
  for(let i=0;i<n;i++){
    const a=i*TAU/n
    if(coach)b.rod(ring(a,.428,.99),ring(a,.428,1.008),r*.069,rubber,7)
    else{
      const l=ring(a-.276,.169,1.019),m=ring(a+.271,.169,1.019)
      b.quad(l,m,ring(a+.216,.611,.968),ring(a+.058,.611,.968),0xc7ced1,M.metal)
      b.quad(l,m,ring(a-.021,.611,.974),ring(a-.165,.611,.974),0x8c969d,M.metal)
    }
  }
  face(.939,1.044,coach?.257:.195,0x949ca3,M.metal,12)
  face(1.04,1.058,.107,0x48525d,M.metal,9)
}

function line(b,points,r,color,style=M.metal){
  sweep(b,points,points.map(()=>r),color,style,6)
}
function coachBody(b,city=false){
  const white=city?0xeaf4fa:0xecf0ed,blue=city?0x97d3ea:0x155582,cyan=0x2996aa,body=M.paint
  const w=1.242,r=.494,front=5.464,rear=-5.437
  b.box(0,.757,0,1.79,.918,10.679,tire)
  b.box(0,1.254,-.013,w*2,.509,10.59,white,0,body)
  b.box(0,2.244,-.097,2.427,1.541,10.424,rubber)
  // Roof extrusion with rounded shoulders. Ventilators and condenser fans
  // are visible from the trees on Dingshan and in survey view.
  const roof=[]
  for(const z of [-5.287,5.077]){
    const row=[]
    for(let i=0;i<=14;i++){
      const a=i*Math.PI/14
      row.push([1.226*Math.cos(a),2.997+.209*Math.sin(a),z])
    }
    roof.push(row)
  }
  loft(b,roof,white,body)
  for(const row of roof)for(let j=1;j<row.length;j++)b.tri([0,2.975,row[j][2]],row[j-1],row[j],white,body)
  b.box(0,3.246,-.088,1.736,.256,4.417,0xdfe4e6,0,M.metal)
  for(const s of [-1,1])for(let j=-1;j<=1;j++){
    const x=.429*s,z=j*1.411
    b.post(x,z,3.366,3.401,.374,tire,21)
    for(let i=-5;i<=5;i++){
      const u=.059*i
      b.box(x,3.414,z+u,2*Math.sqrt(.367**2-u*u),.021,.023,0x797c7c,0,M.metal)
    }
    b.post(x,z,3.407,3.434,.064,chrome,10)
  }
  for(const z of [-3.72,3.77]){
    b.box(0,3.197,z,.896,.107,1.032,0x8d9da2)
    b.box(0,3.257,z,.827,.051,.956,white)
  }
  for(const s of [-1,1]){
    for(const z of [-3.196,3.017]){
      wheel(b,s,z,.856,r,.371,true)
      const arch=[]
      for(let j=0;j<18;j++){
        const a=j*Math.PI/17,h=r+.592*Math.sin(a),v=z+.588*Math.cos(a)
        arch.push([s*1.25,h,v])
        if(!j)continue
        const p=arch[j-1],q=arch[j]
        b.quad(p,q,[s*w,1.271,v],[s*w,1.271,p[2]],white,body)
        b.quad(p,q,[s*1.067,h,v],[s*1.067,p[1],p[2]],tire)
      }
      line(b,arch,.035,city?0x8c9ca0:blue)
    }
    const g=frame(s*w,0,s*Math.PI*.5)
    const strip=(z,y,width,h,col,t=.018,k=body)=>b.cub(g,-s*z,y,t,width,h,.016,col,k)
    const point=(z,y,d=.027)=>[s*(w+d),y,z]
    for(const [a,u] of [[-5.291,-3.784],[-2.608,2.429],[3.605,5.278]]){
      b.box(s*1.095,.709,(a+u)*.5,.306,.841,u-a,white,0,body)
      strip((a+u)*.5,.365,u-a,.156,blue)
      strip((a+u)*.5,.443,u-a,.012,chrome)
      strip((a+u)*.5,.298,u-a,.034,tire)
    }
    strip(-.086,2.257,10.39,1.544,rubber)
    strip(-.078,1.52,10.444,.029,chrome,.039,M.metal)
    strip(-.097,3.019,10.418,.034,white)
    for(let i=0;i<7;i++){
      const center=-4.506+i*1.36
      strip(center,2.264,1.318,1.336,glass,.031,city?M.busGlass:M.windshield)
      if(city){
        strip(center,1.934,1.34,.036,0x1a1f23,.054)
        strip(center-.254,2.322,.023,.785,0x272a31,.053)
        strip(center+.34,1.947,.166,.027,chrome,.063,M.metal)
        strip(center-.062,1.622,.096,.035,0x90969b,.067,M.paint)
      }
      strip(center,1.606,1.303,.052,0x425461,.049)
      strip(center,2.811,1.314,.061,0x252a32,.046)
      for(const v of [-.593,.589])strip(center+v,2.19,.027,1.108,0x3e4a52,.051)
      for(const v of [-.054,.054])strip(center+v,2.696,.065,.01,0xc6b88a,.048)
    }
    strip(4.438,2.252,1.262,1.335,glass,.032,city?M.busGlass:M.windshield)
    if(city){
      // Pale blue sweeps from the rear of the bus, below a continuous
      // black window ribbon. Keep the doors and wheel wells open.
      const paint=(a,u,low,high,color,o=.029)=>{
        const p=(z,y)=>point(z,y,o)
        for(let j=0;j<28;j++){
          const x=lerp(a,u,j/28),z=lerp(a,u,(j+1)/28)
          b.quad(p(x,low(x)),p(z,low(z)),p(z,high(z)),p(x,high(x)),color,body)
        }
      }
      for(let [a,d,y] of [[-5.281,-3.8,.451],[-3.8,-2.596,1.113],[-2.596,2.398,.451],[2.398,3.677,1.102],[3.677,5.239,.451]]){
        const high=z=>Math.max(y,Math.min(1.475,1.083-.216*z))
        paint(a,d,()=>y,high,0xb9def1)
        paint(a,d,()=>y,z=>Math.max(y,Math.min(high(z),.757-.316*z)),0x8dceee,.031)
        paint(a,d,()=>y,z=>Math.max(y,Math.min(high(z),.366-.258*z)),0x60a5d9,.032)
      }
      for(let i=0;i<3;i++){
        const u=-2.495+i*.208,v=1.072-i*.166
        const p=(z,y)=>point(u+z,v+y,.043)
        b.quad(p(.009,.083),p(.854,-.093),p(.584,.104),p(.18,.196),white,body)
      }
      strip(.098,3.047,10.264,.089,blue,.036)
      strip(-4.271,1.356,1.552,.216,0x458dba,.04)
      b.label(g,s*4.267,1.356,.056,1.33,.194,'南京公交',white,{size:32,bold:700,space:.12})
    }else{
      for(const [h1,h2,c] of [[.112,.261,blue],[.038,.098,cyan]]){
        let prev
        for(let i=0;i<=38;i++){
          const z=-5.281+10.541*i/38
          const y=1.323-.759*clamp((z+3.44)/2.68)+.68*clamp((z-1.124)/1.693)
          const t=Math.min(h2,1.466-y),base=point(z,y+Math.min(h1,1.457-y)),top=point(z,y+t)
          if(prev)b.quad(prev[0],base,top,prev[1],c,body)
          prev=[base,top]
        }
      }
      b.label(g,-s*.364,1.201,.054,2.615,.348,'南京邮电大学',blue,{size:55,font:'STKaiti, KaiTi, serif',space:.24})
      strip(.046,.982,2.501,.02,cyan)
    }
    for(let i=0;i<4;i++){
      const z=-2.48+i*1.588
      strip(z,.811,.016,1.038,0x64696d,.038)
      if(i<3)strip(z+.795,.844,.217,.053,0x636d72,.041)
    }
    for(let j=0;j<9;j++)strip(-4.486,.56+j*.074,1.173,.044,0x48535d,.039)
    for(const z of [-5.072,-2.391,.88,2.131,4.871])strip(z,.484,.103,.048,0xf69f2c,.047)
    if(s<0){
      for(const z of [-1.644,4.392]){
        strip(z,1.631,1.096,2.648,rubber,.067)
        for(const t of [-.264,.264]){
          strip(z+t,1.953,.486,1.88,glass,.085,M.windshield)
          strip(z+t,.728,.486,.476,glass,.085,M.windshield)
        }
        strip(z,.377,1.106,.057,0xdec975,.086)
        strip(z+.486,1.209,.036,.321,chrome,.104)
      }
    }
  }
  for(const [z,dir] of [[front,1],[rear,-1]]){
    const f=frame(0,z,dir>0?0:Math.PI)
    const p=(x,y,v=0)=>[x,y,z+v*dir]
    for(let j=-9;j<9;j++){
      const ring=(k,h,recess,scale=1)=>{
        const a=k/9
        return p(1.243*scale*a,h,recess-.209*Math.abs(a)**4)
      }
      const band=(h,d,H,D,c,k=body)=>b.quad(ring(j,h,d),ring(j+1,h,d),ring(j+1,H,D),ring(j,H,D),c,k)
      band(.293,-.078,.399,.012,blue)
      band(.399,.012,.873,0,white)
      band(.873,0,1.039,-.011,blue)
      if(dir>0){
        band(1.039,-.011,1.117,-.022,rubber)
        band(1.117,-.022,1.883,-.046,glass,M.windshield)
        band(1.883,-.046,2.776,-.195,glass,M.windshield)
        band(2.776,-.195,3.016,-.248,rubber)
        band(3.016,-.248,3.131,-.408,white)
      }else{
        band(1.039,-.011,1.631,-.027,white)
        band(1.631,-.027,2.803,-.069,glass,M.windshield)
        band(2.803,-.069,3.068,-.095,white)
      }
    }
    b.cub(f,0,.518,.037,1.421,.151,.075,tire)
    b.cub(f,0,.52,.081,.487,.171,.024,city?0x77c897:0xe7af28)
    b.label(f,0,.521,.096,.414,.136,city?'NJ·G259':'NJ·UPT',0x433816,{size:29})
    for(const s of [-1,1]){
      b.cub(f,s*1.176,1.983,dir>0?-.309:-.255,.107,2.035,.239,white,body)
      if(dir>0){
        b.cub(f,.932*s,.73,-.034,.454,.219,.182,rubber)
        for(const x of [.841,.997]){
          b.rod(p(x*s,.739,.046),p(x*s,.739,.089),.076,chrome,14,.068,M.metal)
          b.rod(p(x*s,.739,.087),p(x*s,.739,.094),.046,0xe3f1ff,12,.042,M.light)
        }
        b.cub(f,s*.981,.623,.055,.359,.018,.036,0xf3b434)
        line(b,[p(.872*s,1.106,-.069),p(.227*s,1.244,.021),p(.069*s,1.766,.008)],.016,0x252b30)
        line(b,[p(1.204*s,2.632,-.531),p(1.434*s,2.694,-.314),p(1.519*s,2.669,.256),p(1.529*s,2.303,.322)],.053,white)
        b.cub(f,1.513*s,2.211,.317,.166,.498,.23,rubber,body,-s*.166)
        b.cub(f,1.513*s,2.241,.442,.158,.398,.034,white,body,-s*.166)
      }else{
        b.cub(f,1.051*s,1.051,-.068,.196,1.107,.118,0x9a1519,body)
        for(let j=0;j<6;j++)b.cub(f,1.051*s,.609+.169*j,.001,.177,.104,.057,j===2?0xe9b437:0xe84022,body)
      }
    }
    if(dir>0){
      b.cub(f,0,2.913,-.222,1.971,.293,.086,rubber)
      b.label(f,0,2.91,-.172,1.782,.256,city?'南 京 公 交':'仙林  ⇄  三牌楼',0xffbb42,{size:43})
      if(city){
        b.cub(f,0,.716,.021,.822,.142,.022,chrome,M.metal)
        b.label(f,0,.72,.036,.526,.114,'NANJING',0x33536d,{size:23})
        continue
      }
      b.cub(f,-.652,1.311,-.018,.644,.255,.086,0xe3ebea)
      b.label(f,-.652,1.311,.034,.587,.221,'交通车',blue,{size:37})
      b.label(f,0,.763,.012,.611,.151,'NJUPT',blue,{size:29,space:.19})
    }else{
      for(let j=0;j<7;j++)b.cub(f,0,.706+j*.073,.017,1.506,.033,.026,0x5c676e)
      b.label(f,0,1.379,.012,1.329,.23,city?'南京公交':'南京邮电大学',city?0x457897:blue,{size:32})
    }
  }
}

export function coach(ctx,f,y,city=false){
  place(ctx,city?'wenyuan:bus':'shuttle',f,y,b=>coachBody(b,city),194)
  return ctx.site.block(f.x,f.z,2.613,11.04,f.a,'prop',3.41)
}
