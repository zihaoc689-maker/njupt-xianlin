import {M} from './mesh.js'
import {TAU} from './math.js'
import {place,distant} from './details.js'
import {sweep} from './spline.js'
import {parked,distantCycle} from './cycle-parking.js'

const tyre=0x262828,iron=0x41494c,hub=0xb3b9b7,alloy=0xdce3e2
const paint=[0x73dacf,0xf7a532,0x75cce8,0x374e5e,0xbac1bb,0x94ac46]
const r=.318
function wheel(b,z,c,near,shared){
  const n=24,at=(i,d,x=0)=>[x,r+Math.sin(TAU*i/n)*d,z+Math.cos(TAU*i/n)*d]
  const belt=(j,x,d,u,R,color,k)=>b.quad(at(j,d,x),at(j,R,u),at(j+1,R,u),at(j+1,d,x),color,k)
  if(!near){
    for(let j=0;j<n;j++){
      belt(j,-.021,r,.021,r,tyre)
      for(let s of [-1,1]){
        belt(j,s*.021,r,s*.021,r-.041,tyre)
        belt(j,s*.021,r-.041,s*.012,r-.063,shared?c:alloy,M.metal)
      }
      if(j<11&&j>=(z<0?3:0)||z>0&&j===n-1){
        belt(j,-.039,.345,.039,.345,c,M.paint)
        for(let s of [-1,1])belt(j,s*.039,.345,s*.031,.327,c,M.paint)
      }
    }
    b.rod([-.06,r,z],[.06,r,z],shared?.059:.027,iron,8,shared?.059:.027,M.metal)
    return
  }
  for(let i=0;i<24;i++){
    const x=i%2?.023:-.023
    const a=at(i,.046,x),q=at(i+1.72,r-.052)
    b.quad(a,q,at(i+1.768,r-.052),at(i+.27,.046,x),hub,M.metal)
    belt(i,-.011,r-.063,.011,r-.063,iron,M.metal)
  }
  for(let s of [-1,1]){
    b.rod([.062*s,r,z],[.074*s,r,z],.022,hub,6,.022,M.metal)
    const v=at(s>0?1:13,.177)
    b.box(...v,.019,.029,.087,0xffc74a,0,M.panel)
    b.rod([s*.046,r,z],at(z>0?.658:9.311,.336,s*.037),.005,iron,4)
  }
}
function basket(b,f,c,near){
  const z=-.622,y=.755
  if(!near){
    b.cub(f,0,y,z,.302,.019,.246,c,M.metal)
    b.cub(f,0,.739,z+.146,.063,.047,.224,iron,M.metal)
  }
  for(let j=0;j<4;j++){
    const g=f.sub(0,z,j*Math.PI/2)
    const w=j%2?.303:.387,depth=j%2?.191:.15
    const v=(x,h)=>{
      const [u,q]=g(x*w*(.792+.207*h),depth*(.792+.207*h))
      return [u,y+h*.22,q]
    }
    if(!near){
      b.quad(v(-.5,0),v(.5,0),v(.5,1),v(-.5,1),c,M.wire,[0,0,11,0,11,8,0,8])
      b.rod(v(-.5,1),v(.5,1),.009,c,5,.009,M.metal,false)
      b.rod(v(.5,0),v(.5,1),.008,c,5,.008,M.metal,false)
      if(j===2)b.cub(g,0,.873,depth+.001,.215,.089,.018,c,M.paint)
    }else{
      b.rod(v(-.5,.146),v(.5,.146),.005,c,4,.005,M.metal,false)
      for(let u of [-.31,0,.31])b.rod(v(u,0),v(u,1),.004,c,4,.004,M.metal,false)
      if(j===2){
        b.cub(g,0,.87,depth+.012,.144,.048,.004,0xeeeae3,M.panel)
        b.cub(g,0,.869,depth+.016,.119,.017,.005,c,M.metal)
      }
    }
  }
}

function frameParts(b,f,id,near){
  const c=paint[id],orange=id===1,white=orange||id===2?0xf0f3ed:c,shared=id<3
  const pipe=(a,t,d,col=c,n=5)=>b.rod(a,t,d,col,n,d,M.metal,false)
  wheel(b,-.514,c,near,shared)
  wheel(b,.518,c,near,shared)
  basket(b,f,c,near)
  if(!near){
    for(const s of [-1,1]){
      pipe([s*.054,r,.518],[s*.037,.286,0],.019)
      pipe([s*.054,r,.518],[s*.026,.702,.169],.012)
      pipe([s*.053,r,-.514],[s*.035,.664,-.402],.021)
      pipe([s*.035,.663,-.401],[0,.687,-.391],.019)
      pipe([0,1.021,-.331],[s*.147,1.043,-.267],.017,hub)
      pipe([s*.147,1.043,-.267],[s*.283,1.067,-.22],.021,tyre)
    }
    pipe([0,.291,.025],[0,.741,.194],.037,c,7)
    pipe([0,.712,.184],[0,.886,.238],.023,hub)
    if(shared){
      sweep(b,[[0,.395,.078],[0,.373,-.062],[0,.382,-.172],[0,.433,-.221],[0,.766,-.383]],
        [.04,.039,.041,.044,.046],white,M.paint,7)
      b.cub(f,0,.653,.159,.101,.105,.091,white,M.paint)
      // Covered chain and lock over the back wheel.
      b.rod([.031,.309,.01],[.107,.309,.01],.111,c,13,.111,M.paint)
      b.cub(f,.079,.308,.271,.061,.155,.536,c,M.paint)
      b.rod([.038,.314,.512],[.112,.314,.512],.078,c,9,.078,M.paint)
      b.cub(f,0,.605,.326,.185,.156,.114,iron,M.metal)
      b.cub(f,0,.683,.326,.181,.043,.129,tyre)
    }else{
      pipe([0,.298,.025],[0,.71,-.394],.031)
      pipe([0,.644,.119],[0,.785,-.368],.021)
      pipe([0,.681,.337],[0,.68,.751],.031,iron)
    }
    pipe([0,.642,-.412],[0,.876,-.362],.041,white,7)
    pipe([0,.849,-.369],[0,1.024,-.331],.023,hub)
    b.ball(0,.895,.218,.107,.045,.113,tyre,8,3)
    b.ball(0,.899,.116,.056,.031,.105,tyre,7,3)
    b.cub(f,0,.598,.706,.098,.063,.052,0xbf3634,M.paint)
    pipe([-.033,.27,.105],[-.195,.011,.264],.012,iron)
    return
  }
  // Small attachments have shorter draw distance than the silhouette.
  for(let s of [-1,1]){
    pipe([s*.072,.313,.009],[s*.093,.313-.089*s,.016+.093*s],.014,hub)
    b.cub(f,s*.141,.313-.089*s,.016+.093*s,.114,.034,.077,tyre)
    b.cub(f,s*.146,.313-.089*s,.058+.093*s,.079,.013,.011,0xffb134,M.panel)
    pipe([s*.161,1.047,-.277],[s*.239,1.039,-.321],.008,iron)
    const brake=[[s*.171,1.042,-.311],[s*.109,.98,-.416],[s*.115,.835,-.483],[s*.054,.789,-.483],[0,.764,-.416]]
    sweep(b,brake,brake.map(()=>.004),tyre,M.matte,4)
    b.rod([s*.282,1.067,-.22],[s*.296,1.067,-.215],.023,c,7,.023,M.paint)
    pipe([s*.071,.326,.505],[s*.063,.603,.703],.006)
  }
  if(!shared){
    for(let i of [-1,1])pipe([.061,.312+i*.082,0],[.061,.312+i*.036,.519],.005,tyre)
    b.rod([-.081,.312,.004],[.068,.312,.004],.074,iron,14,.074,M.metal)
  }else{
    b.rod([.109,.313,.009],[.113,.313,.009],.063,white,12,.063,M.panel)
    b.cub(f,0,.711,.334,.085,.027,.077,alloy,M.panel)
    b.cub(f,0,.727,.334,.056,.011,.055,tyre,M.wire)
    b.cub(f,.112,.312,.253,.012,.032,.161,white,M.panel)
  }
  b.ball(.109,1.062,-.295,.036,.031,.036,0xb7bdbd,8,4,M.metal)
  b.rod([0,.827,-.403],[0,.827,-.444],.03,0xfff8c2,8,.033,M.light)
  b.cub(f,-.19,.011,.264,.047,.022,.072,tyre)
}
export function sharedCycle(ctx,g,y,size,id){
  if(id>=6)return parked(ctx,g.x,y,g.z,g.a,size,id-6)
  for(const near of [false,true]){
    const model=place(ctx,'dockless-'+id+(near?'-parts':''),g,y,
      (b,f)=>frameParts(b,f,id,near),near?24:92,size,size,size,!near)
    if(!near&&!model.lod)distant(model,42,(b,f)=>distantCycle(b,f,paint[id],id<3,paint[id],true))
  }
}

// The dark bicycle beside the striped hatchback has tipped onto the
// basket, pedal and handlebar. These angles set those three actual contact
// points on the same brick plane. Keep the upright fleet meshes unchanged.
export function restingCycle(ctx,g,y){
  const key='cycle:fallen'
  const first=!ctx.catalogue.has(key)
  place(ctx,key,g,y,(b,f)=>{
    frameParts(b,f,3,false)
    frameParts(b,f,3,true)
  },71)
  if(first)ctx.catalogue.get(key).geometry.rotateZ(-1.3900738).rotateX(-.1611193).translate(-.544,.14422,0)
  return ctx.site.block(...g(),1.174,1.713,g.a,'prop',y+.597)
}

function warningCone(b,f){
  const black=0x333634,lime=0xd5ef43
  b.cub(f,0,.026,0,.405,.048,.405,black,M.matte)
  b.post(0,0,.042,.093,.183,tyre,16,.156,M.matte)
  const radius=t=>.156-.154*(t-.092)
  for(let [a,d,col] of [[.088,.165,tyre],[.165,.588,lime],[.588,.704,black]]){
    b.post(0,0,a,d,radius(a),col,18,radius(d),col===lime?M.paint:M.matte)
  }
  for(let z of [.232,.411])for(let j=0;j<12;j++){
    const p=(i,h)=>{
      const t=i*TAU/12,y=z+Math.abs((i%4)-2)*.046+h
      return [Math.sin(t)*(radius(y)+.003),y,Math.cos(t)*(radius(y)+.003)]
    }
    b.quad(p(j,0),p(j+1,0),p(j+1,.069),p(j,.069),black,M.matte)
  }
  b.post(0,0,.699,.739,.056,black,10,.038,M.matte)
  b.post(0,0,.74,.741,.022,0x191e1a,10)
}
export function cone(ctx,g,y=.006){
  place(ctx,'black-cone',g,y,warningCone,93)
  return ctx.site.block(...g(),.403,.403,g.a,'prop',y+.74)
}

function utility(b,f,closed,green){
  const cyan=green?0x469675:closed?0x4698d2:0x69add0,nvy=green?0x244737:0x325577,sidewall=0x303336
  const bar=(p,q,r=.022,col=iron)=>b.rod(p,q,r,col,8,r,M.metal)
  for(let [x,z] of [[-.594,.733],[.594,.733],[0,-.957]]){
    const disc=(w,r,c)=>b.rod([x-w,.271,z],[x+w,.271,z],r,c,24,r,M.metal)
    disc(.078,.265,sidewall);disc(.081,.179,0x181a1b);disc(.084,.154,hub);disc(.093,.062,iron)
    for(let j=0;j<6;j++)for(const s of [-1,1]){
      const a=TAU*j/6
      bar([x+s*.085,.271+Math.cos(a)*.114,z+Math.sin(a)*.114],
        [x+s*.091,.271+Math.cos(a)*.114,z+Math.sin(a)*.114],.021,iron)
    }
  }
  b.cub(f,0,.319,.079,1.032,.174,2.108,nvy,M.metal)
  b.cub(f,0,.228,.685,.876,.173,.536,iron,M.metal)
  b.cub(f,0,.496,.639,1.251,.106,1.421,cyan,M.paint)
  b.cub(f,0,.43,-.567,1.033,.112,1.084,iron,M.matte)
  b.cub(f,0,.619,-.269,.857,.271,.482,cyan,M.paint)
  b.cub(f,0,.774,-.271,.869,.119,.524,tyre,M.matte)
  b.cub(f,0,.984,-.048,.869,.384,.094,tyre,M.matte)
  b.cub(f,0,.773,-1.069,.946,.36,.192,cyan,M.paint)
  b.cub(f,0,.76,-1.174,.291,.139,.045,0xffecc4,M.light)
  bar([0,.604,-.969],[0,1.142,-.765],.038)
  bar([-.409,1.139,-.756],[.409,1.139,-.756])
  b.cub(f,0,.988,.696,1.219,closed?.85:.08,1.299,cyan,M.paint)
  b.cub(f,0,1.681,-.566,1.27,.115,1.104,cyan,M.paint)
  b.cub(f,0,1.747,-.554,1.206,.044,1.039,0x5588ad,M.metal)
  for(let s of [-1,1]){
    bar([s*.575,.438,-.012],[s*.575,1.676,-.012],.048,cyan)
    bar([s*.513,.904,-1.102],[s*.543,1.681,-1.031],.034,cyan)
    bar([s*.103,.266,-.951],[s*.086,.704,-.888],.025,hub)
    b.cub(f,s*.57,.878,-.762,.058,.066,.684,cyan,M.metal)
    b.cub(f,s*.369,.407,1.371,.218,.113,.061,0xcc251e,M.paint)
    b.cub(f,s*.311,.411,1.409,.068,.078,.021,0xf1a22d,M.panel)
    b.cub(f,s*.528,.802,.648,.093,.511,1.41,cyan,M.paint)
    const g=f.sub(.579*s,.635,s*Math.PI/2)
    b.cub(g,0,.778,0,1.401,.421,.139,cyan,M.paint)
    b.cub(g,0,1.033,0,1.417,.085,.154,nvy,M.metal)
    for(let j=0;j<6;j++)b.cub(g,(j-2.5)*.229,.783,.084,.053,.364,.051,0x4986b4,M.metal)
    b.cub(f,.538*s,.429,-.583,.166,.072,.553,nvy,M.metal)
    bar([s*.517,1.171,-1.063],[s*.731,1.288,-1.09],.019,iron)
    b.cub(f,s*.742,1.34,-1.091,.113,.171,.071,iron,M.metal)
    b.cub(f,s*.742,1.34,-1.051,.091,.146,.019,alloy,M.metal)
    if(closed){
      b.cub(f,.312*s,1.011,1.347,.611,.829,.047,cyan,M.paint)
      b.cub(f,.036*s,1.036,1.385,.023,.604,.031,nvy,M.metal)
      for(let y of [.667,1.347])b.cub(f,.559*s,y,1.385,.109,.071,.028,hub,M.metal)
    }
  }
  b.cub(f,0,.531,1.366,1.367,.081,.133,nvy,M.metal)
  b.cub(f,0,.361,1.396,.341,.132,.022,0x184896,M.panel)
  if(closed){
    b.cub(f,0,1.449,.658,1.321,.077,1.431,0x4a83a5,M.metal)
    b.cub(f,0,1.134,1.387,.25,.061,.028,iron,M.metal)
  }else{
    b.cub(f,0,.814,1.282,1.229,.435,.158,cyan,M.metal)
    for(let k=0;k<3;k++){
      const x=(k-1)*.328
      b.cub(f,x,1.175,.659,.299,.471,.746,k?0x499b87:0x42779d,M.panel)
      b.cub(f,x,1.436,.667,.331,.055,.773,k?0x37765e:0x435a71,M.panel)
    }
  }
}
export function serviceTrike(ctx,g,y,closed,green=false){
  place(ctx,'service-trike-'+closed+(green?'-green':''),g,y,(b,f)=>utility(b,f,closed,green),124)
  ctx.clear.quad(...[[-.508,.94,-1.083],[.508,.94,-1.083],[.534,1.619,-1.043],[-.534,1.619,-1.043]].map(([x,h,z])=>{
    const p=g(x,z)
    return [p[0],y+h,p[1]]
  }),0x6d898a,M.clear)
  return ctx.site.block(...g(0,.043),1.377,2.736,g.a,'prop',1.738+y)
}
