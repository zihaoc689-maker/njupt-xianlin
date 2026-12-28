import {clamp,wrap,damp,contains} from './math.js'
import {walkBoundary as boundary} from './site.js'
import {Vector3} from 'three'
const projected=new Vector3()
// A label is attached to a specific roof, landform or gateway. The selected
// landing point is on the approach, just as it is on the walking map.
const keypoints=[
  ['south',2],['lake',0],['library',29],['peak',6],['track1',0],['north',4],
  ['gym',19],['teach3',19],['south2',13],['material',22],['track2',0],['square',11],
  ['club',14],['east',4],['west',4],['sunflowers',1],['fourth',14],
  ['motto',2],['wish',4],['court2',0],['street',3],['diligence',2],['pavilion',6],['plaza',4],
  ['hill',2],['post',4],['clinic',13],['south1',15],['south3',15],['computer',20],['arts',19],
  ['theatre',13],['round',23],['westflowers',0],['teach5',20],['admin',16],['wisteria',3]
]
export class Overlook{
  active=false
  x=-105;z=-742;yaw=0;pitch=-1.06;distance=460;ideal=460
  constructor(camera,site){this.camera=camera;this.site=site}
  labels(get){
    const container=document.getElementById('aerialPoints')
    this.needle=document.querySelector('#alignNorth i')
    this.land=document.querySelector('#survey .land')
    this.pins=keypoints.map(([id,h])=>{
      const place=get(id),[x,z]=place.pos
      const tag=document.createElement('button')
      tag.textContent=place.short
      tag.title='查看'+place.label
      tag.addEventListener('click',()=>{
        this.choice=place
        ;[this.x,this.z]=place.target
        this.ideal=218
        this.pitch=-.98
        this.yaw=place.yaw
        this.pose()
      })
      container.appendChild(tag)
      return {tag,x,y:this.site.elevation(x,z)+h,z,w:place.short.length*6.5+13}
    })
  }
  showLabels(){
    const width=innerWidth,height=innerHeight
    const heading=Math.atan2(Math.sin(this.yaw),-Math.sin(this.pitch)*Math.cos(this.yaw))
    this.needle.style.transform='rotate('+heading+'rad)'
    this.land.disabled=!contains(boundary,this.x,this.z)
    const reserved=[]
    const small=width<685||height<460,tiny=width<400
    let limit=this.distance>(tiny?1200:1540)?(small?8:13):this.distance>810?17:this.pins.length
    for(const pin of this.pins){
      const {tag,w}=pin
      if(limit--<=0){tag.hidden=true;continue}
      const p=projected.set(pin.x,pin.y,pin.z).project(this.camera)
      const x=Math.round((1+p.x)*.5*width),y=Math.round((1-p.y)*.5*height)
      if(p.z>1||p.z<0||x<w+6||x>width-w-6||y<49||y>height-(small?74:98)
        ||(x<170&&y<105)||(x>width-100&&y<109)
        ||(small&&x<158&&y>height-222)
        ||(Math.abs(x-width*.5)<w+12&&Math.abs(y-height*.5-20)<38)
        ||reserved.some(a=>Math.abs(x-a.x)<w+a.w+6&&Math.abs(y-a.y)<39)){
        tag.hidden=true;continue
      }
      tag.hidden=false
      tag.style.transform='translate('+x+'px,'+y+'px) translate(-50%, -100%)'
      reserved.push({x,y,w})
    }
  }
  begin(x,z,yaw=0,high=false){
    this.active=true
    this.choice=null
    this.x=x;this.z=z
    this.yaw=yaw;this.pitch=-.921
    this.distance=this.ideal=358
    this.camera.near=.65;this.camera.far=8320
    if(high)this.full()
    this.pose()
  }
  end(){
    if(!this.active)return
    this.active=false
    this.camera.far=2300;this.camera.near=.145;this.camera.fov=48
    this.camera.updateProjectionMatrix()
  }
  full(){
    this.choice=null
    const a=this.camera.aspect,wide=a>1.12
    this.yaw=wide?1.32:.032
    this.pitch=wide?-.94:-1.32
    this.x=-104;this.z=-741
    // Fit the campus polygon in perspective, leaving space underneath for
    // the controls. Recenter for perspective foreshortening at each pass.
    const s=Math.sin(this.yaw),c=Math.cos(this.yaw),sp=-Math.sin(this.pitch),cp=Math.cos(this.pitch)
    let d=wide?1840:3050
    for(let j=0;j<7;j++){
      let l=1e5,r=-1e5,lo=1e5,hi=-1e5
      for(const [x,z] of boundary){
        const u=(x-this.x)*c-(z-this.z)*s,v=(x-this.x)*s+(z-this.z)*c
        const k=.4452287*(d-v*cp)
        const px=u/(k*a),py=v*sp/k
        l=Math.min(l,px);r=Math.max(r,px)
        lo=Math.min(lo,py);hi=Math.max(hi,py)
      }
      const k=.4452287*d,dx=(l+r)*.5*a*k,dz=((lo+hi)*.5+.088)*k/sp
      this.x+=c*dx+s*dz;this.z+=c*dz-s*dx
      d*=Math.max(.86,Math.min(1.2,Math.max((r-l)/1.8,(hi-lo)/1.46)))
    }
    this.distance=this.ideal=clamp(d,1160,3980)
    this.pose()
  }
  look(dx,dy){
    this.yaw=wrap(this.yaw-dx)
    this.pitch=clamp(this.pitch-dy,-1.52,-.32)
    this.pose()
  }
  zoom(delta){
    this.ideal=clamp(this.ideal*Math.exp(clamp(delta,-450,450)*.00158),128,3980)
  }
  pose(){
    const {camera,x,z,distance:d,yaw,pitch}=this
    const l=d*Math.cos(pitch)
    camera.position.set(x+l*Math.sin(yaw),this.ground()-d*Math.sin(pitch),z+l*Math.cos(yaw))
    camera.rotation.set(pitch,yaw,0,'YXZ')
    camera.fov=48
    // Preserve centimetre-scale pavement detail from several kilometres up.
    camera.near=clamp(d*.08,1,300)
    camera.updateProjectionMatrix()
  }
  ground(){return this.site.elevation(this.x,this.z)*clamp((680-this.distance)/440)}
  landing(nav){
    if(!contains(boundary,this.x,this.z))return null
    if(this.choice)return this.choice
    const p=nav.landing(this.x,this.z)
    return {id:'point',pos:p,target:p,label:'俯瞰选点',yaw:this.yaw,pitch:-.067}
  }
  move(dt,input){
    if(input.x||input.z)this.choice=null
    this.distance=damp(this.distance,this.ideal,10,dt)
    const c=Math.cos(this.yaw),s=Math.sin(this.yaw)
    const k=dt*Math.min(655,this.distance*.365)*(input.run?1.87:1)
    this.x=clamp(this.x+(input.x*c+input.z*s)*k,-674,458)
    this.z=clamp(this.z+(input.z*c-input.x*s)*k,-1723,221)
    this.look(input.turn*dt*1.42,input.tilt*dt*1.19)
  }
}
