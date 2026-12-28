import * as T from 'three'
import {Part} from './student.js'
import {TAU,lerp,damp,clamp,wrap} from './math.js'

const paint=0x0ba7b1,light=0x7ddedd,trim=0xffca47,ink=0x233a50
const rubber=0x20222c,steel=0xb4c4cc,darkSteel=0x44535c,leather=0x583934
const radius=.342,front=-.812,rear=.33,stem=-.656
const midZ=-.243,midY=.329,arm=.166
function pivot(parent,x,y,z){
  const obj=new T.Group()
  parent.add(obj);obj.position.set(x,y,z)
  return obj
}
function straight(m,a,b,r,t,n=9){
  m.tube([a,b],r,t,n,1)
}
function ring(p,x,y,z,r,d,color,n=44){
  p.add(new T.TorusGeometry(r,d,8,n),color,x,y,z,1,1,1,0,Math.PI/2)
}
function wheel(root,z,back=false){
  const o=pivot(root,0,radius,z),p=new Part(o)
  ring(p,0,0,0,radius-.026,.026,rubber,52)
  ring(p,0,0,0,radius-.054,.014,steel,48)
  for(let s of [-1,1]){
    ring(p,.021*s,0,0,radius-.037,.004,0xb5b8b5,44)
    straight(p,[0,0,0],[s*.075,0,0],.024,darkSteel)
  }
  for(let i=0;i<24;i++){
    const a=i*TAU/24
    straight(p,[i%2?.044:-.044,0,0],[0,.287*Math.cos(a),.287*Math.sin(a)],.0027,steel,4)
  }
  p.box(0,.227,0,.018,.058,.029,trim,.005)
  p.box(0,-.227,0,.018,.058,.029,trim,.005)
  if(back)ring(p,.065,0,0,.027,.013,ink,18)
  p.build()
  return o
}
function frameModel(root){
  const p=new Part(root)
  straight(p,[0,midY,midZ],[0,.826,0],.032,paint)
  straight(p,[0,midY,midZ],[0,.701,stem-.037],.047,paint)
  straight(p,[0,.372,-.294],[0,.474,-.422],.049,light)
  straight(p,[0,.394,-.32],[0,.426,-.36],.051,ink)
  straight(p,[0,.642,stem-.058],[0,.872,stem+.02],.042,ink)
  straight(p,[0,.77,stem-.008],[0,.678,-.068],.031,paint)
  straight(p,[0,.771,stem-.008],[0,.758,-.566],.032,trim)
  straight(p,[0,.763,-.034],[0,.903,.024],.022,steel)
  p.ball(0,.897,.025,.1,.038,.118,leather)
  p.ball(0,.891,-.073,.048,.029,.111,leather)
  p.box(0,.877,.126,.152,.032,.034,0xce542d,.011)
  for(let s of [-1,1]){
    straight(p,[s*.052,midY,midZ],[s*.059,radius,rear],.016,paint)
    straight(p,[s*.047,.706,-.035],[s*.061,radius,rear],.014,paint)
    straight(p,[s*.061,radius,rear],[s*.072,.717,rear+.138],.009,darkSteel)
    straight(p,[s*.07,.717,rear+.17],[s*.07,.717,.085],.009,darkSteel)
    straight(p,[s*.04,.737,-.002],[s*.07,.717,.105],.009,darkSteel)
    p.tube(Array.from({length:15},(_,i)=>[s*.018,radius+.362*Math.cos(i*.183-1.09),rear+.362*Math.sin(i*.183-1.09)]),.019,ink,6,22)
  }
  p.box(0,.704,.526,.128,.061,.031,0xd14131,.009)
  for(let i=0;i<7;i++)p.box(0,.72,.108+.062*i,.147,.016,.022,darkSteel,0)
  for(let s of [-1,1])straight(p,[.069,midY+s*.077,midZ],[.069,radius+.035*s,rear],.007,darkSteel,5)
  straight(p,[-.096,midY,midZ],[.096,midY,midZ],.026,steel)
  ring(p,.069,midY,midZ,.075,.011,darkSteel,32)
  p.tube([[.018,.877,-.63],[.102,.84,-.795],[.058,.647,-.748],[.022,.52,-.807]],.006,ink,5,15)
  p.build()
}
function handlebars(root){
  const o=pivot(root,0,0,stem),p=new Part(o)
  for(let s of [-1,1]){
    p.tube([[.058*s,radius,front-stem],[.056*s,.496,-.089],[.052*s,.618,-.064],[0,.678,-.044]],.02,paint,10,12)
    p.tube([[0,1.059,0],[s*.098,1.066,0],[s*.146,1.095,.012],[s*.291,1.106,.036]],.012,steel,9,11)
    straight(p,[s*.184,1.1,.02],[s*.296,1.109,.038],.018,leather)
    straight(p,[s*.171,1.09,.019],[s*.249,1.06,-.021],.009,darkSteel)
    p.tube([[s*.179,1.086,.013],[s*.204,.972,-.106],[s*.076,.931,-.105],[0,.861,.01]],.004,rubber,5,13)
    p.tube(Array.from({length:11},(_,i)=>[s*.016,radius+.361*Math.cos(i*.18-.6),front-stem+.361*Math.sin(i*.18-.6)]),.018,paint,6,16)
  }
  straight(p,[0,.79,-.006],[0,1.041,.053],.018,steel)
  straight(p,[0,1.019,.053],[0,1.061,-.026],.019,darkSteel)
  p.box(0,.856,-.064,.09,.074,.102,ink,.022)
  p.box(0,.858,-.121,.079,.053,.021,0xfde7ab,.011)
  p.ball(.138,1.127,.006,.032,.022,.032,trim)
  p.build()
  return o
}
function crank(root){
  const disc=pivot(root,0,midY,midZ),p=new Part(disc),pads=[]
  for(let s of [-1,1]){
    straight(p,[s*.087,0,0],[s*.087,s*arm,0],.015,steel)
    straight(p,[s*.087,s*arm,0],[s*.17,s*arm,0],.01,darkSteel)
    const o=pivot(disc,s*.141,s*arm,0),pedal=new Part(o)
    pedal.box(0,0,0,.103,.028,.091,ink,.006)
    pedal.box(0,.001,.048,.073,.017,.008,trim,0)
    pedal.build();pads.push(o)
  }
  p.build()
  return {disc,pads}
}
export class Bicycle {
  phase=.29;rotation=0;motion=0;roll=0;tilt=0;steer=0;lastYaw=0;y=0
  constructor(scene){
    const root=this.root=pivot(scene,0,0,0)
    frameModel(root)
    this.fork=handlebars(root)
    this.front=wheel(this.fork,front-stem)
    this.back=wheel(root,rear,true)
    this.pedals=crank(root)
    this.tail=new T.Mesh(new T.BoxGeometry(.098,.041,.014),new T.MeshBasicMaterial({color:0xff3023}))
    this.tail.position.set(0,.705,.544)
    root.add(this.tail)
    const lens=new T.Mesh(new T.BoxGeometry(.069,.042,.007),new T.MeshBasicMaterial({color:0xfff0b8}))
    lens.position.set(0,.858,-.135);this.fork.add(lens)
    root.visible=false
  }
  reset(player){
    this.motion=this.roll=this.tilt=this.steer=0
    this.lastYaw=player.yaw;this.y=player.pos.y
    this.root.visible=true
  }
  update(player,dt){
    const {site,pos,speed,yaw,forward}=player
    const s=Math.sin(yaw),c=Math.cos(yaw)
    const at=u=>site.floor(pos.x+u*s,pos.z+u*c,pos.y)
    const a=at(front),b=at(rear)
    const turning=wrap(yaw-this.lastYaw)/Math.max(.001,dt)
    this.lastYaw=yaw
    this.roll=damp(this.roll,clamp(turning*speed*.026,-.219,.219),7.8,dt)
    this.tilt=damp(this.tilt,clamp(Math.atan2(a-b,rear-front),-.41,.41),16.7,dt)
    this.steer=damp(this.steer,clamp(turning*.139,-.27,.27),11,dt)
    this.motion=damp(this.motion,clamp(speed/1.3),10,dt)
    this.y=damp(this.y,clamp(lerp(b,a,rear/(rear-front)),pos.y-.107,pos.y+.154),21,dt)
    const d=speed*dt*(forward<-.2?-1:1)
    this.rotation=(this.rotation-d/radius)%TAU
    this.phase=(this.phase+d*TAU/(3.36+Math.abs(speed)*.241))%TAU
    this.pedals.disc.rotation.x=-this.phase
    for(const o of this.pedals.pads)o.rotation.x=this.phase
    this.front.rotation.x=this.back.rotation.x=this.rotation
    this.fork.rotation.y=this.steer
    this.root.position.set(pos.x,this.y,pos.z)
    this.root.rotation.set(this.tilt,yaw,this.roll,'YXZ')
  }
}
