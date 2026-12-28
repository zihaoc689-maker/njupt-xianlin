import {Vector3} from 'three'
import {M} from './mesh.js'
import {TAU,clamp,lerp,smooth,rng} from './math.js'

// Elevation, left and right extents in the stone's own coordinate system.
// The slight lean and the offset shoulders distinguish the campus stones.
const shoulders={
  '桂苑':[[-.039,-.442,.431],[.201,-.353,.346],[.406,-.462,.236],[.633,-.507,.333],[.801,-.337,.199],[.963,-.309,.037],[1.016,-.251,-.109]],
  '信达天下 自强不息':[[-.064,-.509,.513],[.185,-.492,.535],[.475,-.521,.478],[.781,-.447,.415],[.943,-.405,.374],[1.006,-.299,.241]],
  '鼎新':[[-.055,-.402,.457],[.023,-.426,.495],[.219,-.463,.458],[.429,-.521,.372],[.67,-.468,.329],[.808,-.346,.248],[.944,-.182,.101],[.997,-.111,.016],[1.014,-.063,-.052]],
  '天道酬勤':[[-.03,-.526,.513],[.059,-.51,.481],[.242,-.47,.384],[.497,-.432,.327],[.644,-.386,.283],[.762,-.293,.222],[.92,-.147,.181],[.983,-.051,.135],[1.002,-.009,.085]],
  '校训':[[-.049,-.456,.452],[.153,-.514,.465],[.417,-.404,.48],[.61,-.395,.404],[.73,-.362,.316],[.811,-.231,.274],[.908,-.18,.194],[.997,-.119,.05],[1.015,-.054,-.035]],
  '战邮广场':[[-.043,-.467,.482],[.237,-.53,.49],[.562,-.44,.452],[.737,-.403,.354],[.941,-.233,.061],[.978,-.132,-.081]]
}

function carving(b,name){
  const vertical=name==='桂苑'||name==='校训'||name==='鼎新'
  return b.atlas.draw('stone:'+name,name==='桂苑'?167:vertical?(name==='鼎新'?619:391):825,name==='桂苑'?264:vertical?621:341,(c,w,h)=>{
    c.textAlign='center';c.textBaseline='middle';c.lineJoin='round'
    const cut=(txt,x,y,size,tilt=0)=>{
      c.save();c.translate(x*w,y*h);c.rotate(tilt)
      c.font='400 '+size+'px STXingkai, STKaiti, KaiTi, serif'
      c.fillStyle='#fae1b5';c.fillText(txt,1.32,1.86)
      c.fillStyle='#651c15';c.fillText(txt,-1.42,-1.37)
      c.fillStyle=name==='天道酬勤'?'#ff433d':'#c62820'
      c.fillText(txt,0,0)
      c.restore()
    }
    if(name==='桂苑'){
      cut('桂',.443,.343,50,-.09)
      cut('苑',.479,.587,52,-.071)
    }else if(name==='校训'){
      for(let j=0;j<4;j++){
        cut('厚德弘毅'[j],.623,.287+j*.153,83,.03)
        cut('求是笃行'[j],.359,.354+j*.151,80,-.032)
      }
    }else if(name==='鼎新'){
      cut('鼎',.522,.348,130,-.08)
      cut('新',.552,.608,125,-.092)
    }else if(name==='信达天下 自强不息'){
      for(let j=0;j<name.length;j++)cut(name[j],.167+j*.083,.455+.011*Math.sin(j*1.271),71,.026*Math.sin(j*2.86))
    }else if(name==='战邮广场'){
      const row='三维通信战邮广场'
      for(let j=0;j<row.length;j++)cut(row[j],.201+j*.084,.506+Math.sin(j*2.37)*.01,63,.019*Math.sin(j*4.153))
    }else{
      for(let j=0;j<4;j++)cut(name[j],.237+j*.131,.395+Math.sin(j*2.37)*.013,93,.017*Math.sin(j*4.153))
    }
  })
}

export function rock(ctx,f,w,h,d,txt,vert=false,tint=0xc4a98a){
  const {b,site}=ctx
  const name=txt||'校训',rows=shoulders[name]||shoulders['战邮广场']
  const seed=txt.length+.712*name.charCodeAt(0)
  const random=rng(seed*473.8)
  const signed=(x,e)=>Math.sign(x)*Math.pow(Math.abs(x),e)
  const outline=(p,y)=>{
    const [Y,L,R]=rows[p],next=rows[p+1]
    const interp=i=>{
      const r0=rows[Math.max(0,p-1)][i],r1=rows[p][i]
      const r2=rows[p+1][i],r3=rows[Math.min(p+2,rows.length-1)][i]
      return r1+.5*y*(r2-r0+y*(2*r0-5*r1+4*r2-r3+y*(3*(r1-r2)+r3-r0)))
    }
    return [lerp(Y,next[0],y),interp(1),interp(2)]
  }
  const A=54,B=(rows.length-1)*5
  const layers=[]
  const uv=carving(b,name)
  for(let j=0;j<=B;j++){
    const index=Math.min(rows.length-2,Math.floor(j/5))
    const [t,L,R]=outline(index,j/5-index)
    const thickness=Math.sqrt(clamp((1.029-t)*1.86))
    const row=[]
    for(let i=0;i<A;i++){
      const a=TAU*i/A,sa=Math.sin(a),ca=Math.cos(a)
      const fissure=.037*Math.sin(a*5.13+t*11.4+seed)+.034*Math.cos(a*12.3-t*6.3+seed*6.1)+.027*Math.cos(19*a+9*t)
      const outer=.65+.35*Math.sin(2.7*t+seed)
      const side=1+fissure+.061*Math.sin(a*3+t*3.78-seed)
      const u=(L+R)*.5+(R-L)*.5*signed(sa,.847)*side
      const flat=ca>0?smooth((Math.abs(u)-.191)/.185):1
      let v=.468*signed(ca,.66)*thickness*(1+(side-1)*.83)
      v=lerp(v,.467*thickness-(t-.328)*.062,.896*(1-flat))
      const y=t+flat*random(-.011,.011)*outer+.011*flat*Math.sin(25*a+4*t)+Math.cos(a*4.2+seed)*.009
      v+=flat*.053*Math.sin(a*12.1+3.62*y+seed)+random(-.008,.008)*(.32+1.23*flat)
      const [x,z]=f(u*w,v*d)
      row.push({point:[x,y*h,z],local:[u*w,y*h],front:ca>0,st:[lerp(uv[0],uv[2],clamp(.5+u*.893)),lerp(uv[1],uv[5],clamp(y))]})
    }
    layers.push(row)
  }
  const vec=p=>new Vector3().fromArray(p.point)
  for(let j=0;j<=B;j++)for(let i=0;i<A;i++){
    const row=layers[j]
    const du=vec(row[(i+1)%A]).sub(vec(row[(i+A-1)%A]))
    const dy=vec(layers[Math.min(j+1,B)][i]).sub(vec(layers[Math.max(0,j-1)][i]))
    row[i].n=du.cross(dy).normalize()
    row[i].top=vec(row[i]).addScaledVector(row[i].n,.012).toArray()
  }
  for(let j=1;j<=B;j++)for(let i=0;i<A;i++){
    const q=(i+1)%A
    const corners=[layers[j-1][i],layers[j-1][q],layers[j][q],layers[j][i]]
    const normals=corners.map(p=>p.n)
    b.quad(...corners.map(p=>p.point),tint,name==='信达天下 自强不息'?M.granite:M.monument,corners.flatMap(p=>p.local),1,normals)
    if(corners.every(p=>p.front)){
      b.quad(...corners.map(p=>p.top),0xffffff,M.sign,corners.flatMap(p=>p.st),1,normals)
    }
    if(j===B)b.tri(layers[j][q].point,layers[j][i].point,layers[j][0].point,tint,M.granite)
  }
  site.block(f.x,f.z,w*.93,d,f.a,'prop',h)
}
