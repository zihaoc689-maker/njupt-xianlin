import * as T from 'three'
import {dist,lerp,clamp} from './math.js'

export class Trail {
  constructor(scene,site){
    this.site=site
    const tex=document.createElement('canvas')
    tex.width=tex.height=128
    const c=tex.getContext('2d')
    c.lineCap='round';c.lineJoin='round'
    c.beginPath()
    c.moveTo(23,88);c.lineTo(64,46);c.lineTo(105,88)
    for(const [w,color] of [[33,'#663a1866'],[27,'white'],[16,'#ffac26']]){
      c.lineWidth=w;c.strokeStyle=color;c.stroke()
    }
    const map=new T.CanvasTexture(tex)
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
    const material=new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide,alphaTest:.01})
    this.mesh=new T.InstancedMesh(new T.PlaneGeometry(1.08,1.46).rotateX(-Math.PI*.5),material,32)
    this.mesh.frustumCulled=false;this.mesh.renderOrder=2;this.mesh.count=0
    scene.add(this.mesh)
    this.matrix=new T.Matrix4()
    this.normal=new T.Vector3()
    this.xAxis=new T.Vector3()
    this.zAxis=new T.Vector3()
  }
  update(nav,player,time,visible){
    const {mesh,site,matrix,normal,xAxis,zAxis}=this
    mesh.visible=!!(nav.goal&&visible)
    if(!mesh.visible)return
    mesh.count=0
    const p=player.pos
    let a=[p.x,p.z],walked=0,at=2.23+((nav.remaining+time*.7)%2.31)
    for(let i=nav.index;i<nav.path.length&&at<63;i++){
      const b=nav.path[i],l=dist(a,b)
      if(l<.002)continue
      const dx=(b[0]-a[0])/l,dz=(b[1]-a[1])/l
      while(at<walked+l&&at<63){
        const x=a[0]+dx*(at-walked),z=a[1]+dz*(at-walked)
        const levels=nav.path.heights
        const feet=i<nav.path.lower?0:levels&&i<levels.length?
          lerp(levels[i-1],levels[i],(at-walked)/l):Infinity
        const sx=site.floor(x+.42,z,feet)-site.floor(x-.42,z,feet)
        const sz=site.floor(x,z+.42,feet)-site.floor(x,z-.42,feet)
        normal.set(-sx,.84,-sz).normalize()
        zAxis.set(-dx,0,-dz)
        xAxis.crossVectors(normal,zAxis).normalize()
        zAxis.crossVectors(xAxis,normal).normalize()
        matrix.makeBasis(xAxis,normal,zAxis)
        matrix.setPosition(x,site.floor(x,z,feet)+.12+Math.min(.11,(Math.abs(sx)+Math.abs(sz))*.5),z)
        mesh.setMatrixAt(mesh.count++,matrix)
        at+=2.31
      }
      walked+=l;a=b
    }
    mesh.instanceMatrix.needsUpdate=true
  }
}
