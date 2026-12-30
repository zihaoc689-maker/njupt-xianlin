import * as T from 'three'
import {frame,dist,middle,TAU,gridKey,clamp} from './math.js'

export const M={simple:0, clad:1, asphalt:2, grass:3, tile:4, window:5, glass:6, wood:7, sign:8, light:9, rock:10, track:11, brick:12, wire:13, gold:14, field:15, flag:16, bark:17, foliage:18, stripe:19, gravel:20, screen:21, water:22, matte:23, wall:24, step:25, limewash:26, crown:27, blade:28, curb:29, paving:30, drain:31, hatch:32, gutter:33, path:34, fan:35, metal:36, panel:37, soffit:38, canvas:39, pane:40, clear:41, slate:42, mosaic:43, granite:44, gilded:45, ceramic:46, ice:47, mural:48, bronze:49, limestone:50, standingSeam:51, acoustic:52, willow:53, floret:54, shoot:55, paint:56, windshield:57, roof:58,promenade:59,planeBark:60,lantern:61,vine:62,leaflet:63,bank:64,monument:65,lakeGlass:66,forecourt:67,trellis:68,wing:69,avenue:70,perforated:71,poplar:72,sand:73,libraryCourt:74,concrete:75,hedge:76,glassBrick:77,curtain:78,marble:79,plazaStone:80,canopyGlass:81,terraceGrass:82,meadowStone:83,herringbone:84,westPaving:85,smallTile:86,portico:87,verdigris:88,polishedGranite:89,slopeMesh:90,frostStone:91,cutStone:92,oldSteps:93,roadSlab:94,resinWalk:95,grassGrid:96,winterSward:97,clearcoat:98,cobalt:99,drape:100,gateSquare:101,blueGranite:102,signal:103,busGlass:104,
  litSign:105,lightBox:106,firstSign:107,arcadeStone:108,louvre:109,stripCurtain:110,barber:111,awningMirror:112,wornPaint:113,curtainedGlass:114,greenChecks:115,campusName:116,footworn:117,paddedDoor:118,trailStone:119,frostLite:120,quilt:121,arcadeTile:122,arcadePane:123,vinylFlap:124,flutedMetal:125,groveWalk:126,courtBrick:127,sportBrick:128,sportTile:129,oldTrack:130,laneWhite:131,trackVerge:132,trackBank:133,
  hallFloor:134,hallWall:135,hallCeiling:136,schoolLight:137,studyGlass:138,schoolDoor:139,schoolCourt:140,schoolDeck:141,gymStone:142}
const palette=new Map()
function colorOf(c) {
  let col=palette.get(c)
  if(col===undefined) {
    const rgb=new T.Color(c)
    col=[Math.round(rgb.r*255),Math.round(rgb.g*255),Math.round(rgb.b*255)]
    palette.set(c,col)
  }
  return col
}
const vA=new T.Vector3(), vB=new T.Vector3(), vC=new T.Vector3(), axisX=new T.Vector3(), axisY=new T.Vector3(), axisZ=new T.Vector3()
const V=(q,y)=>[q[0],y,q[1]]
const xy = [0,0,1,0,1,1,0,1]
const tileFor = (u,v)=>[0,0,u,0,u,v,0,v]

class Bucket {
  constructor() {
    this.n=0;this.i=0;this.cap=0
    this.reserve(128)
  }
  reserve(n){
    if(this.n+n<=this.cap) return
    this.cap=Math.max((this.cap*1.6)|0,this.n+n)
    for(const [key,type,k] of [['p',Float32Array,3],['c',Uint8Array,3],['s',Uint8Array,1],['u',Float32Array,2],['nrm',Int8Array,3],['idx',Uint32Array,6]]){
      const a=new type(this.cap*k)
      if(this[key])a.set(this[key])
      this[key]=a
    }
  }
  vertex(p,n,color,mode,u,v,shade=1){
    let j=this.n++
    this.s[j]=mode;this.u[j*2]=u;this.u[j*2+1]=v
    j*=3
    this.p[j]=p[0];this.p[j+1]=p[1];this.p[j+2]=p[2]
    this.nrm[j]=127*n.x;this.nrm[j+1]=127*n.y;this.nrm[j+2]=127*n.z
    this.c[j]=Math.min(255,color[0]*shade);this.c[j+1]=Math.min(255,color[1]*shade);this.c[j+2]=Math.min(255,color[2]*shade)
  }
  quad(a,b,c,d,color,mode,uv=xy,shade=1,normals=null){
    this.reserve(4)
    const n=vA.fromArray(b).sub(vC.fromArray(a)).cross(vB.fromArray(c).sub(vC)).normalize()
    const j=this.n
    this.vertex(a,normals?normals[0]:n,color,mode,uv[0],uv[1],shade)
    this.vertex(b,normals?normals[1]:n,color,mode,uv[2],uv[3],shade)
    this.vertex(c,normals?normals[2]:n,color,mode,uv[4],uv[5],shade)
    this.vertex(d,normals?normals[3]:n,color,mode,uv[6],uv[7],shade)
    this.idx[this.i++]=j; this.idx[this.i++]=j+1; this.idx[this.i++]=j+2
    this.idx[this.i++]=j; this.idx[this.i++]=j+2; this.idx[this.i++]=j+3
  }
  tri(a,b,c,color,mode,shade=1,uv=[0,0,1,0,0,1],normals=null){
    this.reserve(3)
    const n=vA.fromArray(b).sub(vC.fromArray(a)).cross(vB.fromArray(c).sub(vC)).normalize()
    const j=this.n
    this.vertex(a,normals?normals[0]:n,color,mode,uv[0],uv[1],shade)
    this.vertex(b,normals?normals[1]:n,color,mode,uv[2],uv[3],shade)
    this.vertex(c,normals?normals[2]:n,color,mode,uv[4],uv[5],shade)
    this.idx[this.i++]=j;this.idx[this.i++]=j+1;this.idx[this.i++]=j+2
  }
  bake(){
    const g=new T.BufferGeometry()
    g.setAttribute('position',new T.BufferAttribute(this.p.slice(0,this.n*3),3))
    g.setAttribute('normal',new T.BufferAttribute(this.nrm.slice(0,this.n*3),3,true))
    g.setAttribute('color',new T.BufferAttribute(this.c.slice(0,this.n*3),3,true))
    g.setAttribute('uv',new T.BufferAttribute(this.u.slice(0,this.n*2),2))
    g.setAttribute('styleId',new T.BufferAttribute(this.s.slice(0,this.n),1))
    g.setIndex(new T.BufferAttribute(this.n>=65535?this.idx.slice(0,this.i):new Uint16Array(this.idx.subarray(0,this.i)),1))
    g.computeBoundingSphere()
    return g
  }
}
// Split free rectangles at each allocation. Retaining the unused space
// below tall glyphs lets small labels fill gaps later without reducing
// any lettering resolution or changing UVs already sent to the batches.
function atlasPlace(holes,W,H){
  let score=Infinity,winner
  for(const r of holes){
    if(r.w<W||r.h<H)continue
    const m=r.y*4096+r.x
    if(m<score){score=m;winner=r}
  }
  if(!winner)return null
  const {x,y}=winner,next=[],extras=[]
  for(const r of holes){
    const dx=r.x+r.w,dy=r.y+r.h
    if(r.x>=x+W||r.y>=y+H||dx<=x||dy<=y){next.push(r);continue}
    if(r.x<x)extras.push({...r,w:x-r.x})
    if(r.y<y)extras.push({...r,h:y-r.y})
    if(dx>x+W)extras.push({...r,x:x+W,w:dx-x-W})
    if(dy>y+H)extras.push({...r,y:y+H,h:dy-y-H})
  }
  const contains=(q,p)=>p.x>=q.x&&p.y>=q.y&&p.x+p.w<=q.x+q.w&&p.y+p.h<=q.y+q.h
  const unique=[]
  for(const r of extras){
    if(r.h<10||r.w<10||next.some(p=>contains(p,r))||unique.some(p=>contains(p,r)))continue
    for(let j=unique.length-1;j>=0;j--)if(contains(r,unique[j]))unique.splice(j,1)
    unique.push(r)
  }
  holes.length=0;holes.push(...next,...unique)
  return {x,y}
}

export class Atlas{
  constructor(){
    this.bitmap=typeof document!=='undefined'? document.createElement('canvas'):null
    if(!this.bitmap)return
    // Keep full-resolution lettering and a four-pixel bleed around every
    // panel. WebGL2 canvas textures may have non-power-of-two dimensions.
    this.bitmap.width=4096;this.bitmap.height=6144
    this.ctx=this.bitmap.getContext('2d',{willReadFrequently:true})
    this.cache=new Map()
    this.freeRects=[{x:0,y:0,w:this.bitmap.width,h:this.bitmap.height}]
    this.height=0
  }
  draw(key,w,h,paint){
    if(!this.ctx)return xy
    if(this.cache.has(key))return this.cache.get(key)
    w=Math.floor(w);h=Math.floor(h)
    const slot=atlasPlace(this.freeRects,w+8,h+8)
    if(!slot)throw Error('Tex atlas overflow '+key)
    const x=slot.x+4,y=slot.y+4,ctx=this.ctx
    this.height=Math.max(this.height,y+h+4)
    ctx.save();ctx.translate(x,y);ctx.beginPath();ctx.rect(0,0,w,h);ctx.clip()
    paint(ctx,w,h);ctx.restore()
    const {width:W,height:H}=this.bitmap
    const l=x/W,r=(x+w)/W,t=1-y/H,b=1-(y+h)/H
    const uv=[l,b,r,b,r,t,l,t]
    this.cache.set(key,uv)
    return uv
  }
  text(txt,options={}){
    const {vert=false,font='Microsoft YaHei, sans-serif',bg='',size=72,space=0.08,bold=700,fg='#ffffff',pad=.09}=options
    const len=Array.from(txt).reduce((a,b)=>a+(vert||b.codePointAt(0)>255?1:.63)+space,0)-space
    const w=Math.ceil((vert?1+2*pad:len+2*pad)*size)
    const h=Math.ceil((vert?len+2*pad:1.16+2*pad)*size)
    return this.draw('text'+txt+JSON.stringify(options),w,h,(ctx,w,h)=>{
      if(bg){ctx.fillStyle=bg;ctx.fillRect(0,0,w,h)}
      ctx.fillStyle=fg
      ctx.textAlign='center';ctx.textBaseline='middle'
      ctx.font=bold+' '+size+'px '+font
      if(vert)Array.from(txt).forEach((c,i)=>ctx.fillText(c,w/2,(pad+(i*(1+space))+.52)*size))
      else {
        ctx.letterSpacing=(size*space)+'px'
        ctx.fillText(txt,(w+size*space)/2,h/2+size*.048,w-pad*size*2)
      }
    })
  }
}
// A fixed tile is one identity instance. Fixed and repeated objects of
// the same material family can use the same linked GPU program.
const identity=new T.InstancedBufferAttribute(new Float32Array(new T.Matrix4().elements),16)
export class Batch{
  buffers=new Map()
  range=0
  zone=106
  constructor(atlas=new Atlas(),single=false) {this.atlas=atlas;this.single=single}
  bucket(x,z,mode=0) {
    const key=this.single?0:(gridKey(x,z,this.zone)*10000+this.range)*8+(this.groupFor?.[mode]??0)
    let b=this.buffers.get(key)
    if(!b){b=new Bucket();b.range=this.range;this.buffers.set(key,b)}
    return b
  }
  near(n,fn){const old=this.range;this.range=n;fn();this.range=old}
  quad(a,b,c,d,tint,mode=0,uv,shade,normals){
    this.bucket((a[0]+c[0])/2,(a[2]+c[2])/2,mode).quad(a,b,c,d,colorOf(tint),mode,uv,shade,normals)
  }
  tri(a,b,c,tint,mode=0,shade,uv,normals){
    this.bucket(a[0],a[2],mode).tri(a,b,c,colorOf(tint),mode,shade,uv,normals)
  }
  box(x,y,z,w,h,d,tint,a=0,mode=0){
    if(this.walls&&!this.range&&w>3&&h>3&&d>3&&
      (mode===M.clad||mode===M.brick||mode===M.simple||mode===M.wall||mode===M.concrete||mode===M.rock)){
      this.walls.push({x,y,z,w,h,d,a})
    }
    const f=frame(x,z,a), lo=y-h/2,hi=y+h/2,b=this.bucket(x,z,mode),color=colorOf(tint)
    const A=f(-w*.5,d*.5),B=f(w*.5,d*.5),C=f(w*.5,-d*.5),D=f(-w*.5,-d*.5)
    const a0=V(A,lo),b0=V(B,lo),c0=V(C,lo),d0=V(D,lo)
    const a1=V(A,hi),b1=V(B,hi),c1=V(C,hi),d1=V(D,hi)
    b.quad(a0,b0,b1,a1,color,mode,tileFor(w,h))
    b.quad(b0,c0,c1,b1,color,mode,tileFor(d,h))
    b.quad(c0,d0,d1,c1,color,mode,tileFor(w,h))
    b.quad(d0,a0,a1,d1,color,mode,tileFor(d,h))
    b.quad(a1,b1,c1,d1,color,mode,tileFor(w,d))
    if(this.single||lo>-.02)b.quad(d0,c0,b0,a0,color,mode,tileFor(w,d),.76)
  }
  cub(f,u,y,v,w,h,d,c,m=0,angle=0){
    const [x,z]=f(u,v)
    this.box(x,y,z,w,h,d,c,f.a+angle,m)
  }
  floor(x,y,z,w,d,c,a=0,m=M.tile,uv=tileFor(w,d)){
    const f=frame(x,z,a)
    this.quad(V(f(-w/2,d/2),y),V(f(w/2,d/2),y),V(f(w/2,-d/2),y),V(f(-w/2,-d/2),y),c,m,uv)
  }
  face(f,u,y,v,w,h,c,m=0,rep=1,rows=1,uv=tileFor(rep,rows)){
    const p=f(u-w/2,v),q=f(u+w/2,v)
    // Add a whole number of repeats to vary fixed window bays. This never
    // shifts the mullions, and never depends on the viewing direction.
    if((m===M.window||m===M.curtain)&&p[0]<-22&&p[0]>-211&&p[1]<-23&&p[1]>-355){
      const col=Math.round(p[0]*.367+p[1]*.71)%27,row=Math.round(y/4.06)
      uv=uv.map((t,i)=>t+(i%2?row:col))
    }
    this.quad(V(p,y-h/2),V(q,y-h/2),V(q,y+h/2),V(p,y+h/2),c,m,uv)
  }
  label(f,u,y,v,w,h,txt,c='#ffffff',options={}){
    this.face(f,u,y,v,w,h,c,M.sign,1,1,this.atlas.text(txt,options))
  }
  beam(a,b,y,w,h,c,m=0) {
    const f=middle(a,b)
    this.box(f.x,y,f.z,dist(a,b),h,w,c,f.a,m)
  }
  post(x,z,bottom,top,r,c,n=10,rt=r,m=0){
    this.rod([x,bottom,z],[x,top,z],r,c,n,rt,m)
  }
  rod(a,b,r,c,n=8,rt=r,m=0,caps=true){
    axisY.fromArray(b).sub(axisX.fromArray(a))
    const len=axisY.length()
    if(len<.0001)return
    axisY.normalize()
    if(Math.abs(axisY.y)>.96)axisX.set(1,0,0);else axisX.set(0,1,0)
    axisZ.crossVectors(axisX,axisY).normalize()
    axisX.crossVectors(axisY,axisZ).normalize()
    const buf=this.bucket(a[0],a[2],m),col=colorOf(c)
    let prev,prev2
    for(let i=0;i<=n;i++){
      const t=i/n*TAU,cs=Math.cos(t),sn=-Math.sin(t)
      const x=axisX.x*cs+axisZ.x*sn,y=axisX.y*cs+axisZ.y*sn,z=axisX.z*cs+axisZ.z*sn
      const lo=[a[0]+x*r,a[1]+y*r,a[2]+z*r],hi=[b[0]+x*rt,b[1]+y*rt,b[2]+z*rt]
      if(i){
        const u=i/n*TAU*r,u0=(i-1)/n*TAU*r
        buf.quad(prev,lo,hi,prev2,col,m,[u0,0,u,0,u,len,u0,len])
        if(caps){
          if(rt>.001)buf.tri(prev2,hi,b,col,m)
          if(a[1]>.06)buf.tri(lo,prev,a,col,m)
        }
      }
      prev=lo;prev2=hi
    }
  }
  ball(x,y,z,rx,ry,rz,c,n=9,rows=5,m=0,deform=null){
    const buf=this.bucket(x,z,m),col=colorOf(c)
    let prev
    for(let j=0;j<=rows;j++){
      let ring=[],b=Math.PI*(j/rows-.5),s=Math.sin(b),r=Math.cos(b)
      for(let i=0;i<=n;i++){
        const a=i/n*TAU
        let u=r*Math.cos(a),v=r*Math.sin(a)
        let p=deform?deform(u,s,v,i%n,j):[u,s,v]
        ring.push([x+p[0]*rx,y+p[1]*ry,z+p[2]*rz])
        if(i&&j){
          const shade=.74+.26*(s+1)*.5
          if(j===1)buf.tri(prev[i],ring[i-1],ring[i],col,m,shade)
          else if(j===rows)buf.tri(prev[i],prev[i-1],ring[i],col,m,shade)
          else buf.quad(prev[i],prev[i-1],ring[i-1],ring[i],col,m,xy,shade)
        }
      }
      prev=ring
    }
  }
  bake(){return this.buffers.get(0)?.bake()}
  flush(scene,mat,parts,cast=true){
    let count=0
    for(const buf of this.buffers.values()){
      if(!buf.i) continue
      const geo=buf.bake()
      const mesh=mat.transparent?new T.Mesh(geo,mat):new T.InstancedMesh(geo,mat,1)
      if(mesh.isInstancedMesh){
        mesh.instanceMatrix=identity
        mesh.boundingSphere=geo.boundingSphere
      }
      mesh.receiveShadow=true;mesh.castShadow=cast
      mesh.matrixAutoUpdate=false
      scene.add(mesh)
      const sphere=geo.boundingSphere
      parts.push({mesh,x:sphere.center.x,z:sphere.center.z,radius:sphere.radius,range:buf.range,fixed:true})
      count+=buf.i/3
    }
    this.buffers.clear()
    return count
  }
}
// Reusable objects are packed by spatial sector for frustum and distance culling.
export class Instances {
  groups=new Map()
  constructor(geometry,material,range=180,cell=82,cast=true){
    this.geometry=geometry;this.material=material;this.range=range;this.cell=cell;this.cast=cast
  }
  add(x,y,z,a=0,s=1,sy=s,sz=s,tint=null) {
    const k=gridKey(x,z,this.cell)
    if(!this.groups.has(k))this.groups.set(k,[])
    this.groups.get(k).push([x,y,z,a,s,sy,sz,tint])
  }
  flush(scene,parts){
    const matrix=new T.Matrix4(),v=new T.Vector3()
    for(const group of this.groups.values()){
      const mesh=new T.InstancedMesh(this.geometry,this.material,group.length)
      mesh.castShadow=this.cast;mesh.receiveShadow=true;mesh.matrixAutoUpdate=false
      for(let i=0;i<group.length;i++){
        const [x,y,z,a,s,sy,sz,col]=group[i]
        mesh.setMatrixAt(i,matrix.makeRotationY(a).scale(v.set(s,sy,sz)).setPosition(x,y,z))
        if(col!==null)mesh.setColorAt(i,new T.Color(col))
      }
      mesh.computeBoundingSphere()
      const sp=mesh.boundingSphere
      scene.add(mesh);parts.push({mesh,x:sp.center.x,z:sp.center.z,radius:sp.radius,range:this.range})
    }
    this.groups.clear()
  }
}

// The sun covers 152 m at 2048 or 3072 texels. A leaflet far smaller than a single
// shadow sample adds a great deal of vertex work but no useful silhouette.
// Partition the opaque index buffer once, preserving *all* visible detail.
export function shadowPrefix(geo,minArea=.0027){
  if(geo.userData.shadowPrefix!=null)return geo.userData.shadowPrefix
  const idx=geo.index.array,pos=geo.attributes.position.array
  const tiny=new idx.constructor(idx.length)
  let pass=0,tail=0
  for(let i=0;i<idx.length;i+=3){
    const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3
    const x=pos[b]-pos[a],y=pos[b+1]-pos[a+1],z=pos[b+2]-pos[a+2]
    const u=pos[c]-pos[a],v=pos[c+1]-pos[a+1],w=pos[c+2]-pos[a+2]
    const area4=(y*w-z*v)**2+(z*u-x*w)**2+(x*v-y*u)**2
    if(area4<4*minArea*minArea){
      tiny[tail++]=idx[i];tiny[tail++]=idx[i+1];tiny[tail++]=idx[i+2]
    }else{
      idx[pass++]=idx[i];idx[pass++]=idx[i+1];idx[pass++]=idx[i+2]
    }
  }
  idx.set(tiny.subarray(0,tail),pass)
  geo.userData.shadowPrefix=pass
  return pass
}
