import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {clamp,damp,TAU,lerp,rng} from './math.js'

// All dimensions in metres. Local -Z faces forward. Each rigid part is merged
// once, so articulation does not require one draw call per eye, clasp or lace.
const ivory=0xfff6e4, navy=0x1f3960, piping=0xe7b04c, ink=0x15233a, skin=0xf6bf91, sole=0xdcded7
const brown=0x3c2d38, lip=0xb06463
const denim=0x344965, fabric=0x455e80, gold=0xf9ad2f, honey=0xd17b20, zip=0x603f32
const uniformMaterial=new T.MeshPhongMaterial({vertexColors:true,shininess:12,specular:0x12131b,side:T.DoubleSide})
const pos=new T.Vector3(), rot=new T.Quaternion(), scale=new T.Vector3(), eul=new T.Euler()
const transform=new T.Matrix4()
function joint(parent,x=0,y=0,z=0){
  const g=new T.Group()
  parent.add(g);g.position.set(x,y,z)
  return g
}
const signPow=(x,q)=>Math.sign(x)*Math.abs(x)**q
function loftGeom(rows,n=24,q=1,shape=null){
  const positions=[],indices=[]
  for(let i=0;i<rows.length;i++){
    const [y,w,d,z=0,x=0]=rows[i]
    for(let j=0;j<n;j++){
      const a=j*TAU/n
      const v=[x+w*signPow(Math.cos(a),q),y,z-d*signPow(Math.sin(a),q)]
      if(shape)shape(v,a,i)
      positions.push(...v)
      if(i>0){
        const l=(i-1)*n+j,k=(i-1)*n+(j+1)%n
        indices.push(l,k,k+n,l,k+n,l+n)
      }
    }
  }
  const end=(rows.length-1)*n
  for(let j=1;j<n-1;j++)indices.push(0,j+1,j,end,end+j,end+j+1)
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(positions,3))
  g.setIndex(indices);g.computeVertexNormals()
  return g
}
export class Part {
  gs=[]
  constructor(parent,segments=14){this.parent=parent;this.segments=segments}
  add(g,c,x=0,y=0,z=0,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0){
    const matrix=transform.compose(pos.set(x,y,z),rot.setFromEuler(eul.set(rx,ry,rz)),scale.set(sx,sy,sz))
    let geom=g.index?g.toNonIndexed():g
    if(g!==geom)g.dispose()
    geom.applyMatrix4(matrix);geom.deleteAttribute('uv')
    const colors=new Float32Array(geom.attributes.position.count*3)
    const col=new T.Color(c)
    for(let j=0;j<colors.length;j+=3)col.toArray(colors,j)
    geom.setAttribute('color',new T.BufferAttribute(colors,3))
    this.gs.push(geom)
  }
  loft(rows,c,n=22,q=1,shape=null){this.add(loftGeom(rows,n,q,shape),c)}
  ball(x,y,z,w,h,d,c,rx=0,ry=0,rz=0){this.add(new T.SphereGeometry(1,this.segments,Math.round(this.segments*.714)),c,x,y,z,w,h,d,rx,ry,rz)}
  box(x,y,z,w,h,d,c,r=.006,rx=0,ry=0,rz=0){
    this.add(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),c,x,y,z,1,1,1,rx,ry,rz)
  }
  tube(points,r,c,n=8,steps=12){
    const path=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
    this.add(new T.TubeGeometry(path,steps,r,n,false),c)
  }
  build(){
    const geom=mergeGeometries(this.gs)
    this.gs.forEach(g=>g.dispose());this.gs=[]
    const model=new T.Mesh(geom,uniformMaterial)
    model.castShadow=true;model.receiveShadow=true
    this.parent.add(model);return model
  }
}
function patch(parent,x,y,z,width,height,draw,front=false){
  const map=document.createElement('canvas')
  map.width=384;map.height=Math.round(384*height/width)
  const c=map.getContext('2d')
  draw(c,map.width,map.height)
  const tex=new T.CanvasTexture(map);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4
  const tag=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshLambertMaterial({map:tex,alphaTest:.42}))
  tag.position.set(x,y,z);if(front)tag.rotation.y=Math.PI
  tag.receiveShadow=true;parent.add(tag)
  return tag
}
// A shared facial rig for the player and nearby students. Keep the exact
// eye line and neck pivot when changing between seated and standing poses.
export function portrait(p,pony,style=0,complexion=skin){
  const r=rng(71+style*573)
  const [hair,brown]=[[0x292333,0x3c2d38],[0x231f2a,0x362832],[0x402d29,0x513837],[0x2b2129,0x433138],[0x201e27,0x31262a]][style]
  const skin=complexion
  p.loft([
    [-.113,.038,.047,-.042],[-.092,.076,.085,-.028],[-.058,.103,.108,-.016],
    [-.01,.116,.116,-.014],[.038,.117,.122,-.004],[.085,.104,.106],
    [.118,.071,.08],[.132,.021,.027]
  ],skin,32,.92)
  p.ball(0,-.038,-.13,.012,.011,.012,0xf7b186)
  for(const s of [-1,1]){
    p.ball(.111*s,-.022,.003,.022,.033,.023,skin)
    p.ball(.121*s,-.023,-.01,.011,.016,.01,0xdb8d6d)
    p.ball(.046*s,-.009,-.123,.019,.023,.007,0xfef8f1,0,-s*.34)
    p.ball(.046*s,-.008,-.128,.0138,.021,.004,0x352937,0,-s*.34)
    p.ball(.046*s,-.015,-.131,.009,.011,.003,0x85533b,0,-s*.34)
    p.ball(.046*s,-.006,-.132,.0083,.013,.003,0x262031,0,-s*.34)
    p.ball(.046*s-.004,-.002,-.135,.0045,.0043,.0033,0xffffff)
    p.tube([[.021*s,.011,-.127],[.044*s,.015,-.122],[.073*s,.01,-.104]],.0039,hair,6,8)
    p.tube([[.025*s,.033,-.124],[.049*s,.037,-.114],[.071*s,.034,-.102]],.0048,brown,6,8)
    p.ball(.069*s,-.04,-.103,.021,.006,.003,0xf3a283,0,-s*.55)
  }
  p.tube([[-.021,-.066,-.117],[0,-.071,-.118],[.02,-.065,-.117]],.0021,lip,6,10)
  // Overlapping tapered locks form a swept fringe, layered nape and sideburns.
  p.loft([[-.079,.079,.072,.053],[-.036,.119,.098,.044],[.034,.136,.126,.021],
    [.081,.132,.139,.004],[.125,.118,.118,.009],[.16,.087,.089,.004],[.183,.042,.051,.008],[.19,.008,.01]],hair,32)
  const locks=style?17:22
  for(let j=0;j<locks;j++){
    const a=j*TAU/locks
    const front=Math.sin(a)<-.31, fringe=Math.sin(a)<-.64
    const c=Math.cos(a),s=Math.sin(a)
    const tip=fringe?r(.002,.052)+(style===2?.021:0):front?r(-.066,.014):r(-.088,-.031)
    const offset=(style===3?-1:1)*(fringe?.027:.011)
    const pos=(len,y,t,spread,depth)=>[y,spread,depth,s*len+.005,c*len+offset*(1-t)]
    p.loft([
      pos(.115,tip,0,.002,.002),pos(.128,lerp(tip,.113,.36),.29,.023,.023),
      pos(.127,lerp(tip,.132,.73),.66,.032,.031),pos(.086,.137,.88,.036,.032),
      pos(.039,.178,1,.014,.018)
    ],[hair,brown,hair,brown,hair][j%5],style?7:10)
  }
  if(!pony){
    for(let j=-3;j<=3;j++){
      const d=j*.023
      p.tube([[d,.146,.027],[d+.01,.167,-.004],[d+.04,.156,-.053]],.013,j%2?brown:hair,7,8)
    }
  }else{
    p.ball(0,.076,.127,.064,.071,.052,brown)
    p.ball(0,.073,.163,.049,.043,.035,piping)
  }
  if(style===1||style===4){
    const frame=style===4?0x865a43:ink
    for(let s of [-1,1]){
      const ring=[]
      for(let j=0;j<=16;j++){
        const a=j*TAU/16
        ring.push([s*(.053+.039*signPow(Math.cos(a),style===4?.965:.793)),-.009+.034*Math.sin(a),-.145+.0078*Math.cos(a)])
      }
      p.tube(ring,.0031,frame,5,22)
      p.tube([[.091*s,-.001,-.138],[.106*s,.003,-.093],[.123*s,.009,-.023],[.122*s,-.011,.016]],.0036,frame,5,8)
    }
    p.tube([[-.016,0,-.151],[0,.004,-.154],[.016,0,-.151]],.0029,frame,6,4)
  }
}
function headModel(head,pony){
  const p=new Part(head)
  portrait(p,pony)
  p.build()
}

function backpack(spine){
  const pack=joint(spine,0,.317,.153)
  const p=new Part(pack)
  p.box(0,.01,.018,.344,.456,.162,zip,.058)
  p.box(0,0,.035,.338,.45,.165,gold,.051)
  p.box(0,-.176,.052,.341,.107,.16,honey,.039)
  p.box(0,-.109,.133,.295,.151,.078,honey,.032)
  p.box(0,-.115,.14,.287,.139,.078,0xffb53e,.034)
  p.box(0,-.078,.179,.244,.009,.008,zip,.002)
  p.box(0,.134,.081,.327,.154,.102,0xffbd48,.037)
  p.tube([[-.048,.226,.02],[-.035,.253,.017],[.034,.253,.017],[.052,.224,.02]],.009,zip)
  p.tube([[-.164,.053,.118],[-.054,.034,.136],[.045,.034,.136],[.161,.053,.118]],.004,0xf9d789)
  for(let s of [-1,1]){
    p.box(.115*s,.037,.135,.025,.124,.012,zip,.003)
    p.box(.115*s,.036,.144,.036,.04,.013,ink,.006)
    p.box(.115*s,.037,.149,.019,.02,.007,0xa7acaf,.002)
    p.box(.161*s,-.118,.035,.056,.157,.108,zip,.021)
    p.box(.171*s,-.078,.035,.052,.011,.109,0x564139,.003)
  }
  p.loft([[-.095,.037,.037,.031,.17],[.037,.036,.036,.031,.17],[.063,.024,.024,.031,.17]],0x70b2ae,14)
  p.box(.17,.069,.031,.047,.025,.048,trimWhite,.009)
  p.box(.092,-.094,.187,.016,.034,.007,0x8b4a16,.005)
  p.box(.016,.136,.134,.163,.071,.008,0xe9dfc2,.004)
  patch(pack,.016,.136,.139,.154,.062,(c,w,h)=>{
    c.strokeStyle='#2c4b67';c.lineWidth=7;c.strokeRect(5,5,w-10,h-10)
    c.fillStyle='#223f61';c.textBaseline='middle';c.textAlign='center'
    c.font='bold 101px Arial';c.fillText('NJUPT',w/2,h/2+6)
  })
  const charm=joint(pack,-.157,.056,.118)
  const m=new Part(charm)
  m.tube([[0,0,0],[-.008,-.043,.011],[-.004,-.071,.017]],.0047,zip)
  m.box(-.003,-.097,.019,.054,.041,.012,0xea6242,.004)
  m.box(-.003,-.097,.026,.041,.028,.003,0xffeaca,0)
  m.tube([[-.022,-.086,.031],[-.003,-.099,.031],[.015,-.086,.031]],.0019,redOrange,5,4)
  m.build()
  p.build()
  return {pack,charm}
}
const trimWhite=0xf1f3ec,redOrange=0xd44a31
function torso(spine,hoodie) {
  const p=new Part(spine)
  const cloth=hoodie?0x45738e:navy
  p.loft([[-.006,.165,.116],[.024,.181,.119],[.083,.176,.11],[.15,.18,.12],[.223,.168,.112],[.36,.185,.123],[.448,.216,.113],[.507,.187,.101],[.553,.08,.074]],cloth,26,.85)
  p.loft([[.48,.066,.065],[.629,.061,.061]],skin,16)
  if(hoodie)for(let s of [-1,1]){
    p.tube([[s*.054,.511,-.11],[s*.061,.48,-.124],[s*.055,.406,-.134],[s*.043,.344,-.133]],.0045,ivory,6,9)
    p.box(s*.043,.336,-.134,.009,.03,.01,piping,.002)
  }
  for(let i=0;i<3;i++)p.loft([[-.009+i*.017,.176,.121],[.007+i*.017,.178,.122]],i===1?ivory:ink)
  p.tube([[0,.038,-.123],[0,.16,-.122],[0,.241,-.115],[0,.365,-.127],[.002,.529,-.094]],.0047,0x637993)
  for(let s of [-1,1]){
    p.tube([[s*.13,.119,-.068],[s*.086,.218,-.102]],.0074,ivory,6,5)
    p.tube([[s*.157,.158,.044],[s*.182,.289,-.047],[s*.149,.419,-.096],[s*.134,.512,-.078],[s*.117,.546,.009],[s*.117,.484,.133]],.023,ink,8,17)
    p.tube([[s*.148,.416,-.12],[s*.135,.503,-.104],[s*.129,.532,-.043]],.006,honey,6,9)
    p.tube([[s*.106,.25,.18],[s*.168,.135,.092],[s*.172,.09,.04]],.013,ink)
    p.box(s*.17,.263,-.078,.039,.043,.024,0x66767d,.005,0,-s*.28,s*.12)
  }
  for(let i=0;i<3;i++)p.loft([[.514+i*.013,.119-i*.012,.107-i*.013],[.529+i*.013,.114-i*.012,.103-i*.013]],i===1?ivory:ink)
  for(let i=0;i<5;i++)p.ball(.011,.106+i*.08,-.123,.005,.006,.005,piping)
  p.ball(0,.492,.078,.194,.076,.111,ivory)
  p.ball(0,.473,.112,.177,.066,.108,0xe8e4da)
  patch(spine,.081,.383,-.117,.071,.077,(c,w,h)=>{
    c.strokeStyle='#f6edda';c.lineWidth=26;c.font='900 371px Georgia';c.textAlign='center'
    c.strokeText('N',w/2,h-79);c.fillStyle='#f6b340';c.fillText('N',w/2,h-79)
  },true)
  p.build()
}
function armModel(upper,fore,s){
  const p=new Part(upper)
  p.loft([[-.316,.068,.068],[-.261,.081,.081],[-.241,.076,.075],[-.142,.086,.082],[-.044,.078,.081],[.017,.075,.076],[.049,.061,.06],[.067,.033,.034]],ivory)
  for(let i of [0,1])p.loft([[-.122+i*.024,.0858,.083],[-.108+i*.024,.0856,.0841]],i===1?navy:piping)
  p.build()
  const q=new Part(fore)
  q.loft([[-.27,.045,.045],[-.245,.063,.064],[-.21,.063,.064],[-.186,.067,.069],[-.075,.068,.068],[-.044,.075,.081],[0,.071,.067],[.03,.06,.063]],ivory)
  for(let j=0;j<3;j++)q.loft([[-.295+j*.016,.05,.052],[-.278+j*.016,.052,.054]],j===1?piping:navy,18)
  q.loft([[-.366,.021,.037],[-.337,.034,.049],[-.305,.032,.038],[-.28,.029,.039]],skin,14)
  q.ball(-s*.022,-.335,-.032,.017,.039,.021,skin,-.38)
  for(let j=0;j<4;j++)q.ball(-s*.006,-.367-.012*Math.sin(.87*j),.029-j*.02,.018,.031,.012,skin,0,0,-s*.22)
  q.build()
}
function legModel(upper,lower,ankle){
  const p=new Part(upper)
  p.loft([[-.458,.072,.079],[-.423,.08,.088],[-.343,.084,.088],[-.158,.092,.103],[-.053,.091,.122],[.034,.088,.116],[.069,.069,.09]],denim,20,.94)
  p.build()
  const q=new Part(lower)
  q.loft([[-.39,.051,.056],[-.356,.071,.073],[-.324,.064,.072],[-.276,.071,.068],[-.159,.073,.081,.012],[-.06,.081,.079],[.02,.076,.077],[.049,.064,.066]],denim,20)
  q.loft([[-.384,.065,.071],[-.346,.068,.074]],fabric,20)
  q.loft([[-.426,.048,.055],[-.378,.05,.054]],ivory,16)
  q.build()
  const a=new Part(ankle)
  a.loft([[-.091,.061,.128,-.045],[-.084,.068,.137,-.047],[-.047,.068,.142,-.049]],sole,24,.73)
  a.loft([[-.053,.069,.142,-.048],[-.019,.065,.14,-.048],[.012,.065,.094,-.009],[.045,.06,.07,.008]],ivory,24,.8)
  a.loft([[-.088,.069,.14,-.048],[-.082,.069,.14,-.048]],0x65798a,24,.73)
  a.box(0,-.022,.082,.105,.056,.023,navy,.008)
  for(let s of [-1,1])a.tube([[s*.066,-.036,.03],[s*.066,-.015,-.025],[s*.061,-.031,-.112]],.008,navy,5,8)
  a.box(0,.003,.086,.06,.019,.02,piping,.004)
  for(let i=0;i<3;i++)a.box(0,.009+i*.009,-.115+i*.018,.076,.008,.011,navy,.003)
  a.build()
}


export function createStudent(scene,pony=false) {
  const root=joint(scene),hip=joint(root),spine=joint(hip),head=joint(spine,0,.679,-.013)
  const chest=new Part(hip)
  chest.ball(0,-.012,.008,.166,.118,.114,denim)
  chest.build()
  torso(spine,pony)
  headModel(head,pony)
  const {pack,charm}=backpack(spine)
  const tail=joint(head,0,.073,.15)
  if(pony){
    const part=new Part(tail)
    part.loft([[-.295,.018,.02,.088],[-.244,.048,.048,.069],[-.18,.053,.051,.071],[-.08,.055,.056,.054],[-.03,.048,.05,.042],[0,.017,.021,.018]],brown)
    part.build()
  }
  const limbs=[]
  for(let s of [-1,1]){
    const thigh=joint(hip,s*.095,0,0),shin=joint(thigh,0,-.433),shoe=joint(shin,0,-.416)
    const arm=joint(spine,s*.213,.448,0),elbow=joint(arm,0,-.293)
    legModel(thigh,shin,shoe);armModel(arm,elbow,s)
    limbs.push({s,thigh,shin,shoe,arm,elbow})
  }
  let phase=0,weight=0,run=0
  // Solve the two-link chains against the actual rotating footrests and
  // the steering bar, rather than translating a static seated pose.
  function ride(bike,t){
    const {phase,steer,motion:k}=bike
    hip.position.set(0,lerp(.91,1.024,k),lerp(-.171,0,k))
    hip.rotation.y=0
    spine.rotation.set(-.286-.167*k+.008*Math.sin(t*2.17),0,.024*Math.sin(phase)*k)
    head.rotation.x=-spine.rotation.x*.78
    head.rotation.y=.055*Math.sin(t*.82)
    pack.position.y=.316
    charm.rotation.z=-.07+.23*k*Math.sin(phase*2)
    tail.rotation.x=-.39+.16*Math.sin(t*7)*k
    for(const {s,thigh,shin,shoe,arm,elbow} of limbs){
      const rest=s<0?1-k:0
      const pedalY=.329+s*.166*Math.cos(phase),pedalZ=-.243-s*.166*Math.sin(phase)
      const ankleY=lerp(pedalY+.106,.092,rest),ankleZ=lerp(pedalZ+.066,-.15,rest)
      const drop=hip.position.y-ankleY,ahead=hip.position.z-ankleZ
      const knee=Math.acos(clamp((drop*drop+ahead*ahead-.433**2-.416**2)/(2*.433*.416),-1,1))
      const upper=Math.atan2(ahead,drop)+Math.atan2(.416*Math.sin(knee),.433+.416*Math.cos(knee))
      thigh.position.x=s*(.129+.046*rest)
      thigh.rotation.set(upper,0,0)
      shin.rotation.x=-knee
      shoe.rotation.set(knee-upper,-s*.028,0)
      const targetZ=-.656+.032*Math.cos(steer)-s*.244*Math.sin(steer)
      const targetX=.032*Math.sin(steer)+s*.244*Math.cos(steer)
      const tilt=spine.rotation.x
      const dz=hip.position.z+.448*Math.sin(tilt)-targetZ
      const dy=hip.position.y+.448*Math.cos(tilt)-1.107
      const dx=targetX-s*.213
      const bend=Math.acos(clamp((dz*dz+dy*dy+dx*dx-.293**2-.331**2)/(2*.293*.331),-1,1))
      const shoulder=Math.atan2(dz,dy)-Math.atan2(.331*Math.sin(bend),.293+.331*Math.cos(bend))
      arm.rotation.set(shoulder-tilt,0,dx/.60)
      elbow.rotation.set(bend,0,0)
    }
  }
  const tick=(dt,speed,t,air=false,sit=false,forward=1,strafe=0,bike=null,seatDrop=0)=>{
    if(bike){weight=run=0;ride(bike,t);return}
    hip.position.z=0
    const motion=Math.min(1,speed/1.65)
    weight=damp(weight,motion,17,dt);run=damp(run,clamp((speed-2.25)/2.9),13,dt)
    if(speed>.05)phase=(phase+dt*speed/lerp(1.61,2.86,run))%1
    const angle=phase*TAU,s=Math.sin(angle),bounce=(1-Math.cos(2*angle))*.5
    const lift=(.035+run*.055)*bounce*weight
    hip.position.y=sit?.531:lerp(.914,.852-.064*run,weight)+lift
    hip.position.x=sit?0:(.019+.004*Math.sin(t*1.72))*(1-weight)
    hip.rotation.y=.097*s*weight
    spine.rotation.x=-.035-weight*.059-run*.128+Math.sin(t*2.14)*.008
    spine.rotation.z=(sit?0:.022*weight*s+.023*(1-weight)-.08*weight*strafe)+.005*Math.cos(t*1.55)
    spine.rotation.y=-s*.217*weight
    head.rotation.x=.03+run*.061+Math.sin(t*2.41)*.016+.018*bounce*weight
    head.rotation.y=s*.066*weight+Math.sin(t*.77)*.051*(1-weight)
    pack.position.y=.32+Math.sin(t*2.14)*.003+lift*.095
    charm.rotation.z=.09+.6*weight*Math.cos(angle)+.066*Math.sin(t*3.46)
    tail.rotation.x=-.34-.24*run+.21*weight*Math.cos(angle*2)
    for(const {s,thigh,shin,shoe,arm,elbow} of limbs){
      thigh.position.x=s*.095
      const a=(phase+(s<0?.5:0))%1
      const contact=lerp(.55,.38,run)
      const v=clamp((a-contact)/(1-contact)),swing=Math.sin(v*Math.PI)
      const stride=lerp(1.61,2.86,run)*contact
      const pace=weight*((a<contact?a/contact-.5:Math.cos(v*Math.PI)*.5)*stride)
      const fz=pace*forward+s*.055*(1-weight)
      const stepSide=clamp(-pace*strafe*.68,-.14,.14)
      const fy=weight*swing*(.115+.22*run)*(.92+.34*Math.cos(v*Math.PI))
      const down=hip.position.y-.094-fy
      const length=clamp(Math.hypot(fz,stepSide,down),.079,.848)
      const knee=Math.acos(clamp((length*length-.433**2-.416**2)/(2*.433*.416),-1,1))
      let upper=Math.atan2(-fz,down)+knee*.491,lower=-knee
      if(air){upper=.59+s*.41;lower=-.97-s*.34}
      if(sit){
        // Low folding seats leave the feet on the floor and raise the
        // knees. The lower leg stays near vertical as the hip descends.
        upper=seatDrop?Math.acos((hip.position.y-seatDrop-.416-.094)/.433):1.54
        lower=.03-upper
      }
      thigh.rotation.x=upper;shin.rotation.x=lower
      thigh.rotation.z=sit?s*.044:(s*.048-.019)*(1-weight)+Math.atan2(stepSide,down)+s*.044*Math.abs(strafe)
      shoe.rotation.z=-thigh.rotation.z
      shoe.rotation.x=-upper-lower-swing*.61*weight
      shoe.rotation.y=-s*(.153-weight*.118)
      arm.rotation.x=air?-.65: sit?.63:-.181-s*.054*(1-weight)-run*.26-weight*(.48+.31*run)*Math.cos(a*TAU)
      arm.rotation.z=s*(.14+.021*Math.sin(t*1.45+s)+run*.07+(air?.61:0))
      elbow.rotation.x=sit?.93:.307+weight*(.18+.83*run)+weight*.107*Math.cos(a*TAU)
      elbow.rotation.z=-s*(.069+run*.088)
      if(sit&&seatDrop){
        arm.rotation.set(.339,0,s*.064)
        elbow.rotation.set(1.084+seatDrop*1.82,0,-s*.351)
      }
    }
  }
  tick(0,0,0)
  // First-person riding still casts a complete silhouette onto the
  // road. Hide the head and backpack only from the colour/depth pass.
  const shadowOnly=new T.MeshBasicMaterial({colorWrite:false,depthWrite:false})
  // Keep the same double-sided shadow as the visible uniform. This also
  // avoids compiling a back-face depth program on the first bike ride.
  shadowOnly.shadowSide=uniformMaterial.side
  const hidden=[]
  const keep=obj=>{if(obj.isMesh)hidden.push([obj,obj.material])}
  for(const part of spine.children)if(!limbs.some(l=>l.arm===part))part.traverse(keep)
  for(const part of hip.children)keep(part)
  let helmetCam=false
  function riderView(active){
    if(active===helmetCam)return
    helmetCam=active
    for(const [mesh,original] of hidden)mesh.material=active?shadowOnly:original
  }
  return {root,tick,riderView}
}

