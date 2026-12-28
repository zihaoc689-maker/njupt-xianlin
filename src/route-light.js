import {M} from './mesh.js'
import {place} from './details.js'
import {kai} from './architecture.js'

const shaft=0xe5e7e2,silver=0xb0b7ba
// The smaller writing in the recording is indistinct. Use the motto and
// the campus inscriptions, with line silhouettes of the pavilion and gate.
function banner(atlas,blue){
  return atlas.draw('route:flag:'+(blue?'blue':'red'),108,266,(c,w,h)=>{
    const pale=blue?'#fff8e0':'#ffe6ac'
    const col=c.createLinearGradient(0,0,w,0)
    col.addColorStop(0,blue?'#214283':'#ae1932')
    col.addColorStop(.41,blue?'#365eaf':'#cd2335')
    col.addColorStop(1,blue?'#25468c':'#b52133')
    c.fillStyle=col;c.fillRect(0,0,w,h)
    c.fillStyle=c.strokeStyle=pale;c.lineWidth=1.2
    c.strokeRect(2,2,w-4,h-4)
    c.textBaseline='middle';c.textAlign='center'
    c.font='bold 10px Arial'
    c.fillText('N J U P T',54,33)
    c.font='bold 19px '+kai
    const text=blue?['厚德弘毅','求是笃行']:['信达天下','自强不息']
    text.forEach((s,j)=>[...s].forEach((ch,i)=>c.fillText(ch,70-31*j,81+29*i)))
    const line=(...a)=>{
      c.beginPath()
      for(let j=0;j<a.length;j+=2)c.lineTo(a[j],a[j+1])
      c.stroke()
    }
    c.strokeRect(28,49,52,1)
    if(blue){
      line(54,211,54,218,32,228,18,226,31,234,78,234,90,226,74,228,54,218)
      line(25,231,50,224,83,231);line(20,251,87,251)
      for(let u of [31,38,70,77])line(u,234,u,251)
    }else{
      c.strokeRect(12,230,84,19)
      c.strokeRect(23,226,63,5)
      c.fillRect(40,223,28,7)
      for(let u of [20,27,34,74,81,88])line(u,233,u,249)
      c.clearRect(40,235,28,13)
      c.fillStyle='#ba2035';c.fillRect(40,235,28,13)
      line(15,252,93,252)
    }
  })
}

function heritage(atlas,first){
  return atlas.draw('route:post:'+first,108,266,(c,w,h)=>{
    const cloth=c.createLinearGradient(0,0,w,0)
    cloth.addColorStop(0,'#9c2031');cloth.addColorStop(.45,'#c22734');cloth.addColorStop(1,'#a21c29')
    c.fillStyle=cloth;c.fillRect(0,0,w,h)
    c.lineWidth=1.3;c.fillStyle=c.strokeStyle='#ffddad'
    c.textAlign='center';c.textBaseline='middle'
    c.font='bold 11px Arial';c.fillText('N J U P T',54,19)
    if(first){
      // A post horn and a folded letter stand in for the indistinct portrait.
      for(let r of [36,32]){c.beginPath();c.arc(54,84,r,0,Math.PI*2);c.stroke()}
      c.lineWidth=2;c.strokeRect(34,72,40,25)
      c.beginPath();c.moveTo(34,72);c.lineTo(54,89);c.lineTo(74,72);c.stroke()
      for(let i=0;i<4;i++)c.fillRect(27+i*2,59+3.4*i,15,1.4)
      c.font='bold 16px '+kai;c.fillText('战邮精神',54,147)
      c.font='bold 10px Microsoft YaHei'
      for(let i=0;i<3;i++)c.fillText(['坚定信念','勇往直前','传邮万里'][i],54,178+17*i)
    }else{
      c.font='bold 20px '+kai
      for(let [j,s] of ['厚德弘毅','求是笃行'].entries())
        for(let [i,ch] of [...s].entries())c.fillText(ch,71-j*35,62+39*i)
    }
    for(let k=0;k<3;k++){c.beginPath();c.moveTo(0,252+k*7);c.bezierCurveTo(33,217+k*7,57,283+k*7,111,229+k*7);c.stroke()}
  })
}
function mast(b,f,history){
  b.box(0,.051,0,.293,.119,.289,0xabb0af,0,M.rock)
  b.post(0,0,.097,.305,.129,silver,12,.109,M.metal)
  b.post(0,0,.226,7.941,.091,shaft,12,.047,M.metal)
  b.post(0,0,7.931,8.036,.057,shaft,10,.053,M.metal)
  for(const x of [-.105,.105])for(const z of [-.105,.105])b.post(x,z,.107,.146,.019,0x6c7072,6,.019,M.metal)
  for(const h of [.188,.27,2.368,4.132,6.567,6.73,7.823])
    b.post(0,0,h,h+.047,h<5?.1:.078,silver,10,h<5?.1:.078,M.metal)
  for(const height of [6.617,6.767]){
    const p=t=>[0,height+.429*t-.189*t*t,1.641*t-.148]
    for(let j=0;j<5;j++)b.rod(p(j/5),p((j+1)/5),.028,shaft,7,.028,M.metal,false)
  }
  b.rod([0,6.921,1.468],[0,7.846,0],.014,shaft,7,.016,M.metal)
  b.rod([0,6.86,1.401],[0,6.981,1.824],.044,0xa9acad,8,.052,M.metal)
  b.ball(0,6.987,1.986,.168,.081,.405,0x9ca3a8,12,6,M.metal,(x,y,z)=>[x,y+.84*z,z])
  b.ball(0,6.937,1.998,.147,.047,.359,0xffebbc,12,6,M.light,(x,y,z)=>[x,y+1.26*z,z])
  if(history===null)return
  for(const y of [2.411,4.166])b.cub(f,0,y,0,.04,.028,1.632,silver,M.metal)
  for(const s of [1,-1]){
    const g=f.sub(0,0,s*Math.PI/2)
    for(const side of [1,-1]){
      const u=side*.439
      if(s===1)b.cub(g,u,3.294,0,.701,1.733,.014,!history&&side<0?0x274991:0xb42133,M.canvas)
      for(let j=0;j<4;j++){
        const lo=j/4,hi=(j+1)/4
        const left=g(u+(lo-.5)*.704,.024+.009*Math.sin(lo*6.28))
        const right=g(u+(hi-.5)*.704,.024+.009*Math.sin(hi*6.28))
        const [l,bottom,r,,,,,top]=history?heritage(b.atlas,side<0):banner(b.atlas,side<0)
        const L=l+lo*(r-l),R=l+hi*(r-l)
        const v=(p,h)=>[p[0],h,p[1]]
        b.quad(v(left,2.419),v(right,2.419),v(right,4.166),v(left,4.166),
          0xffffff,M.sign,[L,bottom,R,bottom,R,top,L,top])
      }
    }
  }
}

export function routeLamp(ctx,along,side,y=ctx.site.floor(...along()),history=false){
  // Model arm is +Z, over the road. Opposite banners are legible in both directions.
  const f=along.sub(0,0,side>0?Math.PI:0)
  place(ctx,history===null?'plain-mast':history?'heritage-mast':'route-mast',f,y,(b,f)=>mast(b,f,history),246)
  const pole=ctx.site.pole(...f(),.143,'light',y+8.04)
  const [x,z]=f(0,1.994)
  const light={x,z,y:y+6.935,r:12.73}
  ctx.site.lights.push(light)
  ctx.site.southRide.furniture.push(pole)
  return light
}
