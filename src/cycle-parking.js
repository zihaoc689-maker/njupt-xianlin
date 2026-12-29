import {Batch,M} from './mesh.js'
import {frame,TAU} from './math.js'
import {place,distant} from './details.js'
import {sweep} from './spline.js'

const tire=0x292f36,rim=0xbac4c5,metal=0x617277,steel=0x415159,ink=0x2a393e
const paint=[0x24a5ba,0xf0b133,0x398676,0xbe5c50,0x6b81a4,0xe5e1d0]
const radius=.326
function wheel(b,z,paint,fixed=false){
  const v=(a,r,x)=>[x,radius+r*Math.sin(a),z+r*Math.cos(a)]
  const n=28
  const profile=[[-.008,.326],[-.019,.317],[-.019,.294],[-.014,.288],[-.013,.278],[.013,.278],[.014,.288],[.019,.294],[.019,.317],[.008,.326],[-.008,.326]]
  for(let j=0;j<n;j++){
    const a=TAU*j/n,t=TAU*(j+1)/n
    if(!fixed)for(let k=1;k<profile.length;k++){
      const [x,r]=profile[k-1],[u,R]=profile[k]
      b.quad(v(a,r,x),v(t,r,x),v(t,R,u),v(a,R,u),k>=4&&k<=6?rim:tire,k>=4&&k<=6?M.metal:0)
    }
    if(!fixed&&j%2===0){
      const x=j%4?.032:-.032
      b.quad(v(a,.019,x),v(a,.278,0),v(a+.019,.278,0),v(a+.197,.019,x),rim,M.metal)
    }
    if(paint&&j>1&&j<(z<0?12:13)){
      b.quad(v(a,.346,-.032),v(t,.346,-.032),v(t,.346,.032),v(a,.346,.032),paint,M.metal)
      for(let s of [-1,1])b.quad(v(a,.333,s*.032),v(a,.346,s*.032),v(t,.346,s*.032),v(t,.333,s*.032),paint,M.metal)
    }
  }
  if(fixed)return
  b.rod([-.076,radius,z],[.076,radius,z],.027,rim,8,.027,M.metal)
  for(let s of [-1,1])b.box(0,.326+.205*s,z,.013,.069,.028,0xffbd45)
}
function cycle(b,f,variant,moving=false){
  const mint=moving&&variant===0,c=mint?0x84e3d9:paint[variant],low=moving||variant%2===0,front=-.528,rear=.522
  const rod=(p,q,r,color=steel,n=6)=>b.rod(p,q,r,color,n,r,M.metal,false)
  wheel(b,front,low?c:ink,moving);wheel(b,rear,low?c:ink,moving)
  // A continuous painted rim is rotationally symmetric. Keep it with
  // the frame so every shared bicycle can still use the same spoke mesh.
  if(mint)for(const z of [front,rear])for(let s of [-1,1]){
    const at=(i,r)=>[s*.021,radius+r*Math.sin(i*TAU/32),z+r*Math.cos(i*TAU/32)]
    for(let i=0;i<32;i++)b.quad(at(i,.302),at(i+1,.302),at(i+1,.275),at(i,.275),c,M.metal)
    // Painted skirt between the rack and the top of the back wheel.
    if(z===rear)for(let i=3;i<14;i++)
      b.quad(at(i,.275),at(i+1,.275),at(i+1,.199),at(i,.199),c,M.metal)
  }
  for(let s of [-1,1]){
    rod([s*.053,.329,rear],[s*.044,.317,0],.014,c)
    rod([s*.053,.329,rear],[s*.022,.693,.176],.012,c)
    rod([s*.048,.329,front],[s*.047,.666,-.376],.017,c)
    if(!moving){
      rod([s*.061,.319,.022],[s*.083,.322-s*.102,.022+s*.096],.015,rim)
      b.box(s*.136,.322-s*.102,.022+s*.096,.116,.034,.071,tire)
      b.box(s*.136,.322-s*.102,.058+s*.096,.079,.011,.009,0xffb13b)
    }
    rod([0,1.033,-.337],[s*.141,1.039,-.317],.013,rim)
    rod([s*.141,1.039,-.317],[s*.281,1.055,-.261],.021,ink)
    rod([s*.163,1.049,-.309],[s*.254,1.027,-.35],.009,metal)
    const cable=[[s*.179,1.042,-.335],[s*.159,.908,-.443],[s*.099,.824,-.427],[0,.781,-.378]]
    sweep(b,cable,cable.map(()=>.004),ink,M.metal,5)
    if(variant!==2){
      rod([s*.063,.341,rear],[s*.057,.697,.641],.009)
      rod([s*.068,.697,.739],[s*.065,.697,.333],.009)
    }
  }
  rod([0,.302,0],[0,.807,.192],.028,c)
  rod([0,.681,.139],[0,.892,.23],.019,rim)
  rod([0,.312,.012],[0,.717,-.391],.039,c,8)
  rod([0,.707,-.397],[0,.849,-.345],.037,c)
  rod([0,.44,-.114],[0,.516,-.189],.041,0xeff0de)
  if(low){
    const bar=[[0,.56,.089],[0,.521,-.027],[0,.523,-.136],[0,.592,-.224],[0,.784,-.362]]
    sweep(b,bar,bar.map(()=>.023),c,M.metal,7)
  }else rod([0,.719,.143],[0,.814,-.358],.023,c)
  rod([0,.633,-.419],[0,1.035,-.334],.023,rim)
  b.ball(0,.893,.247,.096,.036,.097,ink,9,4)
  b.ball(0,.887,.149,.046,.03,.103,tire,8,4)
  b.rod([-.071,.325,.022],[.092,.325,.022],.076,steel,15,.076,M.metal)
  b.rod([.09,.325,.022],[.099,.325,.022],.059,rim,12,.059,M.metal)
  for(let s of [-1,1])rod([.069,.325+s*.075,.021],[.069,.326+s*.029,rear],.005,ink,5)
  if(!moving){
    rod([-.054,.293,.123],[-.171,.024,.25],.012,metal)
    b.box(-.174,.018,.26,.048,.031,.064,tire)
  }
  if(variant!==2){
    for(let k=0;k<6;k++)b.box(0,.694,.361+.069*k,.143,.016,.022,steel)
    b.box(0,.679,.739,.114,.046,.021,0xd44337)
  }
  if(variant===2||variant===4){
    b.box(0,.798,-.441,.089,.066,.093,metal)
    b.box(0,.798,-.494,.076,.052,.016,0xffefc4)
    return
  }
  const g=f.sub(0,-.566)
  const basket=mint?c:variant===1?0xe69521:steel
  b.cub(g,0,.765,0,.334,.024,.272,ink,M.metal)
  rod([0,.721,-.391],[0,.754,-.579],.017,steel)
  for(let j=0;j<4;j++){
    const side=g.sub(0,0,j*Math.PI/2)
    const w=j%2?.27:.33,z=j%2?.164:.134
    b.cub(side,0,.961,z,w+.02,.018,.018,basket,M.metal)
    if(moving){
      for(let i=-4;i<=4;i++)b.cub(side,w*i/10,.866,z,.004,.189,.004,basket)
      for(let i=-2;i<=2;i++)b.cub(side,0,.866+i*.032,z,w,.004,.004,basket)
    }else b.face(side,0,.866,z,w,.19,basket,M.wire,10,6)
    b.cub(side,w*.5,.865,z,.013,.209,.013,basket,M.metal)
    if((j===2||mint)&&(j!==0))b.cub(side,0,.853,z+.016,w*.61,.07,.016,c,M.panel)
  }
  b.ball(.129,1.066,-.319,.034,.023,.035,0xceb475,8,4,M.metal)
}
// Moving bicycles share the frame dimensions of the parked fleet. Wheels,
// fenders, kickstand and crank have distinct attachments when in motion.
export function riderParts(put){
  const make=(id,build,cap=94)=>{
    const b=new Batch(null,true)
    build(b)
    put(id,b.bake(),cap)
  }
  for(const [i,variant] of [0,1,4].entries())make('cycle'+i,b=>cycle(b,frame(0,0),variant,true))
  make('wheel',b=>wheel(b,0,null),188)
  make('cranks',b=>{
    for(const s of [-1,1]){
      b.rod([s*.073,0,0],[s*.089,s*.155,0],.014,rim,7)
      b.rod([s*.08,s*.155,0],[s*.143,s*.155,0],.009,steel,7)
    }
  })
  make('pedals',b=>{
    b.box(0,0,0,.106,.03,.086,tire)
    for(const s of [-1,1])b.box(0,0,s*.044,.076,.013,.006,0xf6a52f)
  },188)
}

function stand(b){
  for(const s of [-1,1]){
    const p=[[.095*s,.063,.422],[.089*s,.29,.449],[.072*s,.37,.587],[.062*s,.369,.691],[.051*s,.301,.783],[.051*s,.024,.859]]
    sweep(b,p,p.map(()=>.015),0x839196,M.metal,6)
  }
  for(let z of [.427,.852])b.box(0,.032,z,.701,.058,.062,metal,0,M.metal)
}
function rib(b){
  for(let s of [-1,1]){
    b.box(0,.056,s*.761,.238,.134,.196,steel,0,M.metal)
    b.box(0,1.285,s*.761,.093,2.422,.123,metal,0,M.metal)
    b.rod([0,1.783,s*.759],[0,2.52,s*.073],.044,rim,7,.044,M.metal)
    b.box(0,.421,s*.761,.119,.133,.15,0xd79e3f)
  }
  const path=Array.from({length:17},(_,i)=>[0,2.637-.267*(i/8-1)**2,(i/8-1)*1.462])
  sweep(b,path,path.map(()=>.059),steel,M.metal,8)
}
function shelter(ctx,f,n,y){
  const {b,site}=ctx,L=n*.701+.418,N=Math.ceil(L/4.07)
  const p=(x,t)=>{
    const [u,v]=f(x,t*1.462)
    return [u,y+2.716-.267*t*t,v]
  }
  // Centre every column between two marked bays, even on odd length racks.
  const edge=i=>i===0?-L/2:i===N?L/2:(Math.round(n*i/N)-n/2)*.701
  const axis=j=>{
    const i=Math.floor(j/3)
    return j%3?edge(i)+(edge(i+1)-edge(i))*(j%3)/3:edge(i)
  }
  for(let j=0;j<=N*3;j++){
    const x=axis(j)
    const g=f.sub(x,0)
    if(j%3===0){
      place(ctx,'cycle-canopy-support',g,y,rib,152)
      for(let s of [-1,1])site.block(...g(0,s*.761),.142,.166,f.a,'column',y+2.512)
    }
    for(let k=-6;k<6;k++){
      let a=k/6,t=(k+1)/6
      b.rod(p(x,a),p(x,t),.026,rim,6,.026,M.metal,false)
      if(j<N*3){
        const end=axis(j+1)
        ctx.clear.quad(p(x,a),p(x,t),p(end,t),p(end,a),0x4e93b1,M.clear)
      }
    }
  }
  for(let s of [-1,1])b.cub(f,0,y+2.423,s*1.454,L+.172,.147,.141,0x345869,M.metal)
  b.cub(f,0,y+2.598,0,L+.074,.092,.117,steel,M.metal)
  b.cub(f,0,y+2.339,1.536,2.496,.416,.106,0x17536d,M.panel)
  b.label(f,0,y+2.342,1.603,2.214,.289,'非机动车停放区',0xfff7dd,{size:36})
  b.cub(f,0,y+2.512,.149,L*.827,.056,.096,0xffebc0,M.light)
  site.block(...f(),L,2.922,f.a,'canopy',y+2.768,y+2.292)
  site.lights.push({x:f.x,z:f.z,r:6.219})
}

export function parking(ctx,f,n,bays,shade){
  if(bays.length===0)return
  const {site,b}=ctx,y=site.floor(...f())
  if(shade)shelter(ctx,f,n,y)
  // The lines and hoops follow the occupied parts of a rack. Do not run
  // them across a path in front of a doorway or across an empty through lane.
  for(let u of bays){
    const g=f.sub(u,0),h=site.floor(...g())
    for(let k of [-1,1]){
      const [x,z]=g(0,.992*k)
      b.floor(x,h+.008,z,.695,.059,0xf9f2d6,f.a,M.stripe)
    }
    const [u0,v0]=g(-.341,0)
    b.floor(u0,h+.008,v0,.026,1.974,0xf3e8c7,f.a,M.stripe)
    place(ctx,'bike-hoop',g,h,stand,48,1,1,1,false)
  }
}
// Keep wheel contact, handlebar span, rack, basket and paint schemes
// at a distance. Omit the fine wire work, spokes, chain and tread profile.
export function distantCycle(b,f,c,low,basket,shared=false){
  const r=shared?.318:.326,n=16,front=shared?-.514:-.528,back=shared?.518:.522
  const tube=(a,z,d,t=c)=>b.rod(a,z,d,t,4,d,M.metal,false)
  for(const z of [front,back]){
    const p=(i,h,x=0)=>[x,r+Math.sin(TAU*i/n)*h,z+Math.cos(TAU*i/n)*h]
    for(let i=0;i<n;i++){
      b.quad(p(i,r,-.021),p(i,r,.021),p(i+1,r,.021),p(i+1,r,-.021),tire)
      for(const s of [-1,1]){
        const t=s*.02
        const a=p(i,r,t),d=p(i+1,r,t),v=p(i,r-.047,t),w=p(i+1,r-.047,t)
        if(s>0)b.quad(a,v,w,d,tire)
        else b.quad(v,a,d,w,tire)
      }
      if(i>0&&i<7)b.quad(p(i,.345,-.034),p(i,.345,.034),p(i+1,.345,.034),p(i+1,.345,-.034),low?c:ink,M.metal)
    }
  }
  tube([0,r,back],[0,.317,.013],.022)
  tube([0,r,back],[0,.69,.168],.019)
  tube([0,.302,.018],[0,.884,.235],.032)
  if(low){
    tube([0,.363,.069],[0,.394,-.199],.036)
    tube([0,.394,-.199],[0,.767,-.378],.039)
  }else{
    tube([0,.312,.014],[0,.709,-.394],.036)
    tube([0,.648,.13],[0,.799,-.368],.025)
  }
  tube([0,r,front],[0,.657,-.391],.026)
  tube([0,.657,-.391],[0,1.037,-.335],.03,rim)
  tube([-.263,1.044,-.287],[.263,1.044,-.287],.021,steel)
  b.cub(f,0,.886,.192,.161,.064,.219,tire)
  if(basket){
    const z=shared?-.622:-.566
    for(let j=0;j<4;j++){
      const side=f.sub(0,z,j*Math.PI/2)
      b.face(side,0,.865,j%2?.175:.146,j%2?.292:.35,.202,basket,M.wire,10,6)
    }
    b.cub(f,0,.764,z,.309,.027,.266,basket,M.metal)
  }
}

export function parked(ctx,x,y,z,a,size,variant){
  const model=place(ctx,'parked-bike:'+variant,frame(x,z,a),y,(b,f)=>cycle(b,f,variant),74,size,size,size,true)
  if(!model.lod)distant(model,37,(b,f)=>distantCycle(b,f,paint[variant],variant%2===0,
    variant===2||variant===4?0:variant===1?0xe69521:steel))
}
