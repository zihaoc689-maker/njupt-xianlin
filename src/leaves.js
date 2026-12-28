import * as T from 'three'
import {TAU,clamp,rng} from './math.js'
import {M} from './mesh.js'
import {landscapeTextures} from './garden.js'

// A leaf sprig, a forked twig and an entire crown use different silhouettes.
// The larger sheets are reserved for distant crowns. All texture coordinates
// are attached to branches in world space, including the swaying willow tips.
const cols=3,rows=6,cell=512
export function card(b,k,x,y,z,w,h,a,pitch,c,growth=null,roll=0,fold=0) {
  const sa=Math.sin(a),ca=Math.cos(a),sp=Math.sin(pitch),cp=Math.cos(pitch)
  const p=Math.sin(roll),q=Math.cos(roll)
  const l=(k%cols)/cols,t=1-Math.floor(k/cols)/rows,d=1/cols,dy=1/rows
  const verts=[],normals=[]
  for(const [sx,sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
    const u=(q*sx*w-p*sy*h)*.5,v=(p*sx*w+q*sy*h)*.5
    const vx=x+ca*u+sa*sp*v,vy=y+cp*v,vz=z-sa*u+ca*sp*v
    verts.push([vx,vy,vz])
    if(growth){
      const [ox,oy,oz]=growth
      normals.push(new T.Vector3(vx-ox,(vy-oy)*1.56+1.27,vz-oz).normalize())
    }
  }

  if(fold){
    // The rising stem and two lobes bow in depth. Each sheet has four distinct
    // facets, preventing perfectly flat streaks when a player looks up.
    const sign=(x-growth[0])*sa*cp-(y-growth[1])*sp+(z-growth[2])*ca*cp<0?-1:1
    const points=[]
    for(let j=0;j<3;j++)for(let i=0;i<3;i++){
      const u=(q*(i-1)*w-p*(j-1)*h)*.5,v=(p*(i-1)*w+q*(j-1)*h)*.5
      const rad=((i-1)**2+(j-1)**2)
      const lift=fold*sign*(.83-rad*.65+.12*(i-1)*(j-1))
      const point=[x+ca*u+sa*(sp*v+cp*lift),y+cp*v-sp*lift,z-sa*u+ca*(sp*v+cp*lift)]
      const normal=new T.Vector3(point[0]-growth[0],(point[1]-growth[1])*1.38+1.27,point[2]-growth[2]).normalize()
      points.push({point,normal,uv:[l+i*d*.5,t-dy+j*dy*.5]})
    }
    for(const i of [0,1,3,4]){
      const q=[points[i],points[i+1],points[i+4],points[i+3]]
      b.quad(...q.map(p=>p.point),c,M.crown,q.flatMap(p=>p.uv),1,q.map(p=>p.normal))
    }
  }else b.quad(...verts,c,growth?M.crown:M.foliage,[l,t-dy,l+d,t-dy,l+d,t,l,t],1,growth?normals:undefined)
}

export function canopyAtlas(){
  const canvas=document.createElement('canvas')
  canvas.width=cols*cell;canvas.height=rows*cell
  const c=canvas.getContext('2d'), r=rng(452)
  const grey=n=>{
    const s=Math.round(clamp(n,25,255))
    return 'rgb('+s+','+s+','+s+')'
  }
  const path=(x,y,a,b,s,w)=>{
    c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=s;c.lineWidth=w;c.stroke()
  }
  const paint=(i,fn)=>{
    c.save();c.translate(i%cols*cell,Math.floor(i/cols)*cell)
    c.beginPath();c.rect(4,4,504,504);c.clip()
    fn();c.restore()
  }
  function leaf(x,y,angle,len,w,light,kind){
    c.save();c.translate(x,y);c.rotate(angle)
    c.beginPath()
    c.moveTo(0,0)
    const g=grey(light)
    if(kind===12||kind===16){
      for(const [u,v] of [[-.65,.13],[-.47,.21],[-1,.56],[-.51,.5],[-.53,.68],[-.22,.61],[0,1],[.22,.62],[.47,.73],[.38,.53],[1,.57],[.48,.23],[.63,.13]])c.lineTo(u*w,-v*len)
    }else if(kind===13){
      c.lineTo(-w*.93,-len*.72)
      c.quadraticCurveTo(-w*.63,-len*1.04,-w*.14,-len)
      c.lineTo(0,-len*.64);c.lineTo(.07*w,-len*.96)
      c.quadraticCurveTo(w*.43,-len*1.05,w*.98,-len*.73)
    }else{
      c.bezierCurveTo(-.94*w,-len*.34,-w,-len*.57,0,-len)
      c.bezierCurveTo(w*.78,-len*.76,w*.91,-len*.34,0,0)
    }
    c.closePath()
    c.fillStyle=g;c.fill()
    if(len>15){
      c.fillStyle=grey(light*.81)
      c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w*.82,-.44*len,.018*w,-len*.88);c.fill()
      path(0,0,0,-len*.86,grey(light+21),Math.max(.7,len*.032))
    }
    c.restore()
  }
  // Branches follow uneven fans. Leaves nearer the stem are darker, finely
  // lobed on the plane and fan-shaped on the ginkgo.
  for(const kind of [0,1,2,4,12,13,14,15,16,17])paint(kind,()=>{
    const petals=kind===2||kind===17,far=kind===15||kind===16||kind===17
    const sparse=kind===14,shrub=kind===4
    const groups=far?98:shrub?79:sparse?13:petals?32:33
    const scale=far?.81:shrub?1.03:sparse?1.27:.97
    const cx=256,cy=far?274:shrub?355:317
    const fan=far?1:sparse?.8:.93
    const list=[]
    for(let i=0;i<groups;i++){
      const a=i*2.399+r(-.45,.45)
      const rad=Math.sqrt(r())*(far?216:shrub?218:188)
      const x=256+rad*Math.cos(a)*fan,y=250+rad*Math.sin(a)
      const x1=x*.65+cx*.35+r(-18,18),y1=y*.76+cy*.24+r(-15,15)
      const k=clamp(r(128,208)+(.53-y/512)*66+(rad-128)*.185,75,222)
      list.push({x,y,x1,y1,k})
      const wood=grey(r(66,123))
      path(cx,cy,x1,y1,wood,far?3.1:1.65)
      path(x1,y1,x,y,wood,1.33)
    }
    list.sort((a,b)=>a.k-b.k)
    for(const {x,y,x1,y1,k} of list){
      const start=r(0,TAU),n=petals?10:far?22:shrub?26:sparse?9:14
      for(let j=0;j<n;j++){
        const a=start+j*2.4+r(-.46,.46),l=r(.09,1),d=r(.22,.95)*(far?39:42)*scale
        const u=x*l+x1*(1-l)+Math.sin(a)*d,v=y*l+y1*(1-l)-Math.cos(a)*d
        if(u<19||u>493||v<19||v>493)continue
        const len=r(12.1,27.8)*scale
        const tone=k+r(-32,48)
        if(!far)path(x,y,u,v,grey(k*.71),1.33)
        if(petals&&j%5){
          for(let s=0;s<5;s++)leaf(u,v,a+TAU*s/5,len*.58,len*.29,tone+r(-11,34),kind)
          c.fillStyle='#cda377';c.beginPath();c.arc(u,v,len*.117,0,TAU);c.fill()
        }else leaf(u,v,a+r(-1,1),len,len*(kind===12||kind===16?.5:kind===13?.79:r(.23,.47)),tone,kind)
      }
    }
  })
  paint(3,()=>{
    for(let i=0;i<21;i++){
      const x=r(65,448),y=r(8,59),bend=r(-63,63),len=r(214,434)
      let u=x,v=y
      for(let j=1;j<=47;j++){
        const t=j/47,s=j%2?1:-1,h=x+bend*Math.sin(t*1.9)+4*Math.sin(t*11),k=y+t*len
        path(u,v,h,k,'#7e8178',1.75-t*.81)
        leaf(h,k,Math.PI+s*r(.18,.78),r(17,37)*(1.15-.48*t),r(2.6,5.1),r(116,246),3)
        u=h;v=k
      }
    }
  })
  paint(8,()=>{
    // Lateral shoots made of many narrow needles for deodars.
    for(let j=0;j<31;j++){
      const t=j*2.399,x=256+Math.sin(t)*r(85,191),y=256+Math.cos(t)*r(74,175)
      path(254,353,x,y,'#777',3.17)
      for(let s=1;s<=50;s++){
        const f=s/50,u=254+(x-254)*f,v=353+(y-353)*f
        const a=Math.atan2(x-254,353-y)+(s%2?1:-1)*r(.66,1.25)
        leaf(u,v,a,r(18,47),r(3.4,6),r(108,227),8)
      }
    }
  })
  paint(5,()=>{
    for(let i=0;i<214;i++){
      const x=252+r(-124,124)*r(.28,1.76),d=r(-101,101)
      const y=r(40,361)+Math.abs(x-252)*.57
      const w=r(1.6,6.1),tip=x+d
      c.beginPath();c.moveTo(x-w,516);c.quadraticCurveTo(x-w,320,tip,y)
      c.quadraticCurveTo(x+w,327,x+w,516)
      const color=c.createLinearGradient(x,514,x,y)
      color.addColorStop(0,grey(r(82,143)));color.addColorStop(1,grey(r(153,250)))
      c.fillStyle=color;c.fill()
    }
  })
  for(const k of [6,7])paint(k,()=>{
    for(let i=0;i<(k===7?3:67);i++){
      const x=k===7?[245,144,360][i]:r(36,476)
      const y=k===7?[121,330,338][i]:r(52,472)
      const len=k===7?89:r(7,26),n=k===7?29:7
      for(let t=0;t<n;t++)leaf(x,y,t*TAU/n,len,len*(k===7?.21:.52),r(174,255),k)
      c.fillStyle=k===7?'#492c1a':'#f5db8e'
      c.beginPath();c.arc(x,y,len*.29,0,TAU);c.fill()
    }
  })
  landscapeTextures(c)
  const tex=new T.CanvasTexture(canvas)
  tex.anisotropy=4
  return tex
}
