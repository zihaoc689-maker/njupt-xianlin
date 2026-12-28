import {frame,TAU} from './math.js'
import {M} from './mesh.js'
import {castLetter} from './lettering.js'
import {relief} from './identity.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {pairedStandard} from './west-walk.js'
import {cycleRow} from './quad-cycles.js'
import {kai} from './architecture.js'

const slate=0x535c66,cap=0x767f89,iron=0x4e5559
export const gateZ=27.52
const datum=-.057
const front=0xefe0a2,returnGold=0x9b773d

// One red plinth, cut-out characters and a shield with a plain blue reverse.
// The second view from the museum shows daylight through the lettering.
function installation(ctx){
  const {b,site}=ctx,f=frame(0,-19.982)
  const body=site.block(...f(),7.734,.853,0,'display',2.146)
  site.southGate.display=body
  const edge=(s,t)=>point(f,3.887*s,.006,.458*t)
  const top=(s,t)=>point(f,3.762*s,.456,.338*t)
  for(let s of [-1,1]){
    b.quad(edge(-s,s),edge(s,s),top(s,s),top(-s,s),0xca4349,M.paint)
    b.quad(edge(s,s),edge(s,-s),top(s,-s),top(s,s),0xac343d,M.paint)
    for(let j=-2;j<=2;j++){
      const k=j*1.481
      b.cub(f,k,.078,s*.455,.12,.042,.054,0x89363d,M.metal)
      b.cub(f,k,.096,s*.442,.047,.01,.042,0xf7bac1,M.metal)
    }
  }
  b.cub(f,0,.455,0,7.532,.048,.69,0xf16a72,M.metal)
  b.cub(f,0,.032,0,7.789,.057,.926,0x983941,M.metal)
  for(const s of [-1,1]){
    b.cub(f,-2.576+s*.356,.772,-.123,.043,.595,.056,0x434b72,M.metal)
    b.cub(f,-2.576+s*.356,.499,-.123,.141,.063,.139,0x1e2d51,M.metal)
  }
  relief(b,f,-2.576,1.274,-.066,1.645,0x23366a)
  const red=0xe63a4c,blue=0x185baa
  for(const [j,ch] of Array.from('奋进新征程').entries()){
    const u=(j-2)*.757+.347
    castLetter(b,f,u,1.606,.096,.737,.907,.14,ch,red,0x9b2331,{size:94,space:0,pad:.022,bold:900})
    b.cub(f,u,1.188,0,.042,.241,.056,0x565a66,M.metal)
  }
  for(const [j,ch] of Array.from('建功新时代' ).entries()){
    const u=(j-2)*.697-.005
    castLetter(b,f,u,.832,.113,.669,.861,.174,ch,blue,0x193671,{size:84,space:0,pad:.023,bold:900})
    for(let s of [-1,1])b.cub(f,u+s*.172,.515,-.046,.037,.091,.022,0x163055,M.metal)
  }
  b.cub(f,.099,1.18,-.02,3.79,.049,.049,iron,M.metal)
  castLetter(b,f,2.576,.686,.103,1.475,.539,.127,'NJUPT',blue,0x183671,{size:63,space:.047,pad:.025,bold:900,font:'Arial, sans-serif'})
  b.cub(f,2.586,.492,.028,1.548,.035,.083,blue,M.metal)
  b.near(42,()=>{
    for(let u of [-2.602,-.891,.132,1.261,2.342])for(let s of [-1,1]){
      const p=f(u,s*.282)
      b.post(...p,.469,.498,.022,iron,6)
      b.post(...p,.497,.501,.011,0xb5b0a4,6)
    }
  })
}

function drain(b){
  b.post(0,0,-.12,.004,.39,0x505252,48,.396,M.metal)
  b.post(0,0,.004,.009,.366,0x252a2f,48,.366,M.matte)
  b.post(0,0,.009,.012,.354,0x6d6963,48,.354,M.metal)
  b.post(0,0,.012,.015,.099,0x575652,20,.101,M.metal)
  for(let j=0;j<40;j++){
    const f=frame(0,0,TAU*j/40)
    for(let k=0;k<3;k++){
      if(k===0&&j%2)continue
      b.cub(f,0,.015,.147+.074*k,.012,.006,.061,0x433e3a,M.matte,k%2?.34:-.34)
    }
    if(j%5===0)b.post(...f(0,.328),.012,.023,.012,0x393532,7)
  }
}

function poolFixtures(b,g){
  b.post(0,0,0,.041,.111,0x343c43,16,.113,M.metal)
  b.post(0,0,.027,.089,.035,0x88958d,12,.035,M.metal)
  b.post(0,0,.082,.149,.075,iron,16,.107,M.metal)
  b.post(0,0,.149,.164,.11,0x9b988d,16,.109,M.metal)
  b.post(0,0,.162,.168,.086,0xffdf97,14,.084,M.light)
  for(let s of [-1,1]){
    b.cub(g,s*.083,.067,0,.017,.101,.032,0x767971,M.metal)
    b.cub(g,s*.089,.096,0,.024,.02,.041,0x9e9e99,M.metal)
  }
}

function basin(ctx,f,north){
  const {site,b}=ctx,depth=north?5.315:2.88
  const W=15.904,D=depth-.356
  const skin=.132
  // Face = north when the plaza is viewed from within the campus.
  b.cub(f,0,-.024,.376+D/2,W,.095,D,0x263641,M.blueGranite)
  for(let d of [-1,1]){
    b.cub(f,d*7.773,.068,.312+D*.5,.346,.327,D+.18,slate,M.blueGranite)
    b.cub(f,d*7.773,.224,.312+D*.5,.408,.064,D+.18,cap,M.blueGranite)
    b.cub(f,d*7.773,.258,.312+D*.5,.369,.016,D+.18,0x96a0a4,M.blueGranite)
    const n=north?5:3
    for(let j=0;j<n;j++)b.cub(f,d*7.773,.256,.42+D*j/n,.41,.025,.009,0x4a5359,M.slate)
  }
  b.cub(f,0,.066,depth,W,.337,.419,slate,M.blueGranite)
  for(let i=-6;i<=6;i++){
    const x=i*1.228
    b.cub(f,x,.23,depth,1.22,.069,.486,cap,M.blueGranite)
    b.cub(f,x,.264,depth,1.208,.018,.462,0x949b9c,M.blueGranite)
    b.cub(f,x,.186,depth+.211,1.212,.019,.04,0x38454e,M.metal)
  }
  for(let j=-3;j<=3;j++){
    const q=f.sub(j*2.173,1.242)
    place(ctx,'south:pool:lamp',q,.027,poolFixtures,54,.773,.727,.773)
    site.lights.push({x:q.x,z:q.z,y:.625,r:2.719})
  }
  site.block(...f(0,depth/2+.132),W,depth+.117,f.a,'basin',.28)
  site.southGate.pools.push({f:f.sub(0,depth*.5+.081),w:15.241,d:depth-.566,y:skin})
}

function inscriptions(ctx){
  const {b,site}=ctx,f=frame(0,gateZ)
  site.block(...f(),15.756,.822,0,'monument',2.087)
  b.cub(f,0,.121,0,15.827,.442,.981,0x4c545a,M.blueGranite)
  b.cub(f,0,1.167,0,15.673,1.823,.706,0x393f44,M.slate)
  for(let j=-4;j<=4;j++){
    const x=j*1.746
    b.cub(f,x,2.09,0,1.738,.057,.821,cap,M.blueGranite)
    for(let d of [-1,1]){
      const q=f.sub(0,0,d>0?0:Math.PI)
      for(let k=0;k<2;k++){
        b.cub(q,x,.762+k*.887,.381,1.738,.875,.075,(j+5+k)%3?0x59626e:0x5e6570,M.blueGranite)
      }
      b.cub(q,x,.304,.387,1.738,.055,.097,iron,M.blueGranite)
    }
  }
  for(let s of [-1,1])b.cub(f,s*7.861,1.187,0,.069,1.804,.849,slate,M.blueGranite)
  const g=frame(0,gateZ,Math.PI)
  for(const [j,letter] of Array.from('勤奋求实进取创新').entries()){
    const x=(Math.floor(j/2)-1.5)*3.667+(j%2-.5)*1.372
    castLetter(b,g,x,1.234,.516,1.055,1.309,.094,letter,front,returnGold,
      {size:115,pad:.044,font:kai,bold:500,space:0},M.gilded)
  }
  for(const [j,letter] of Array.from('南京邮电大学').entries()){
    const x=(j-2.5)*1.815
    castLetter(b,f,x,1.209,.526,1.316,1.544,.105,letter,front,returnGold,
      {size:160,font:kai,space:0,pad:.039,bold:400},M.gilded)
  }
  basin(ctx,g,true)
  basin(ctx,f,false)
}

export function southSquare(ctx){
  const {b,site}=ctx
  const gate=site.southGate={z:gateZ,pass:12.208,pools:[],fixtures:[],tents:[],hedges:[],cars:[],stones:[]}
  const square=site.plaza(0,60,45.28,126.6,0,'forecourt')
  square.taper=(x,z)=>z<=115.6-.34*x
  square.outline=[[-22.64,123.3],[22.64,107.9],[22.64,-3.3],[-22.64,-3.3]]
  square.draw=b=>{
    const p=(x,z)=>[x,datum,z]
    b.quad(p(-22.64,123.3),p(22.64,107.9),p(22.64,-3.3),p(-22.64,-3.3),0xbeb7b1,M.gateSquare)
  }
  inscriptions(ctx)
  installation(ctx)
  for(let [x,z] of [[-9.381,13.54],[5.163,17.695],[16.75,9.987],[-15.616,59.627],[12.901,68.26],[18.854,89.642],[-17.4,76.292]])
    place(ctx,'south:square:inspection',frame(x,z,z*.31),datum,drain,63,1,1,1,false)
  for(let s of [-1,1]){
    const g=frame(14.675*s,-18.427,s<0?0:Math.PI)
    const y=site.floor(...g())
    place(ctx,'standard:pair',g,y,pairedStandard,245)
    gate.fixtures.push(site.pole(...g(),.134,'light',8.15))
    site.lights.push({x:g.x-s*1.224,z:g.z,y:y+7.849,r:16.401})
  }
  cycleRow(ctx,frame(-34.927,-16.386,-.034),25,.764,26345,true,.093)
}
