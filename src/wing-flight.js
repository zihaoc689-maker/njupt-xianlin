import {M} from './mesh.js'
import {kai} from './architecture.js'
import {decal} from './identity.js'
import {point,alloy} from './route-facade.js'
import {wingMural} from './wing-murals.js'
import {muralStep} from './stair-mural.js'
import {sharedCycle} from './shared-cycles.js'

const height=4.59,count=27,run=.279,half=3.963,apron=4.639,rest=.996
const lower=12,land=apron-lower*run,upper=land-rest,back=upper-(count-lower)*run

function glassRail(ctx,f,side,start,end,lo,hi,n){
  const {b,clear,site}=ctx
  const u=(half-.068)*side
  const p=(t,h,v=0)=>point(f,u+v,lo+t*(hi-lo)+h,start+t*(end-start))
  b.rod(p(0,1.093),p(1,1.093),.046,alloy,10,.046,M.metal)
  b.rod(p(0,.106),p(1,.106),.024,0x919899,7,.024,M.metal)
  for(let j=0;j<n;j++){
    const a=(j+.025)/n,q=(j+.975)/n
    clear.quad(p(a,.21),p(q,.21),p(q,1.043),p(a,1.043),0x93b1bb,M.clear)
    const t=j/n
    const v=start+t*(end-start),y=lo+t*(hi-lo)
    b.cub(f,u,y+.522,v,.046,1.119,.078,alloy,M.metal)
    b.cub(f,u,y+.084,v,.11,.177,.13,0x838a85,M.metal)
    b.near(55,()=>{
      for(const [r,h] of [[a,.329],[a,.886],[q,.312],[q,.864]]){
        b.rod(p(r,h,-.049),p(r,h,.04),.031,0xd6d3c7,7,.029,M.metal)
        b.rod(p(r,h,-.052),p(r,h,.049),.017,0x757e86,7,.016,M.metal)
      }
    })
  }
  site.block(...f(u,(start+end)*.5),.14,start-end,f.a,'rail',hi+1.103)
  // Side cheeks taper to the soffit. The two flights leave daylight at
  // either side, with a full-width opening at the intermediate landing.
  const a=-side*.31,d=side*.086
  for(let v of [a,d])b.quad(p(0,.17,v),p(0,-.409,v),p(1,-.409,v),p(1,.17,v),0xd0cfc8,M.granite)
  b.quad(p(0,.17,a),p(0,.17,d),p(1,.17,d),p(1,.17,a),0xccccca,M.slate)
  b.quad(p(0,-.409,a),p(0,-.409,d),p(1,-.409,d),p(1,-.409,a),0x92918f,M.concrete)
}

function information(ctx,f){
  const {site,b}=ctx
  const g=f.sub(-4.979,4.422)
  const uv=b.atlas.draw('information-office',185,415,(c,w,h)=>{
    c.fillStyle='#284884';c.fillRect(0,0,w,h)
    c.fillStyle='#f9f8f3';c.beginPath();c.moveTo(0,101);c.lineTo(w,212);c.lineTo(w,h);c.lineTo(0,h);c.fill()
    c.fillStyle='#23427c';c.textAlign='center';c.textBaseline='middle'
    c.font='700 20px '+kai
    Array.from('信息化建设与管理办公室').forEach((letter,i)=>c.fillText(letter,31,164+21.6*i))
    c.save();c.translate(61,277);c.rotate(Math.PI/2)
    c.font='700 10px Georgia';c.fillText('Information Construction and Management Office',0,0,218);c.restore()
    c.beginPath();c.arc(128,270,31,0,6.29);c.lineWidth=2;c.strokeStyle='#284884';c.stroke()
    c.beginPath();c.moveTo(105,270);c.lineTo(125,258);c.lineTo(125,266);c.lineTo(148,266)
    c.lineTo(148,274);c.lineTo(125,274);c.lineTo(125,282);c.fill()
  })
  b.cub(g,0,1.459,-.068,1.323,3.02,.227,0x2e4781,M.panel)
  b.cub(g,.09,.911,-.062,1.375,1.887,.208,0xf1f1ed,M.panel)
  b.face(g,0,1.459,.061,1.332,3.021,0xfafafa,M.mural,1,1,uv)
  decal(b,g,-.017,2.482,.068,.553)
  site.block(...g(0,-.047),1.524,.297,g.a,'prop',3.006)
  const q=f.sub(-5.083,-.36,.231)
  sharedCycle(ctx,q,-.055,.956,2)
  site.block(...q(),.585,1.712,q.a,'prop',1.17)
}

function freestandingRail(ctx,g){
  const {b,site}=ctx
  for(const s of [-1,1]){
    b.cub(g,s*1.022,-.008,0,.072,.054,.566,alloy,M.metal)
    b.cub(g,s*1.022,.436,0,.057,.89,.045,alloy,M.metal)
  }
  for(let j=0;j<11;j++)b.cub(g,(j-5)*.17,.48,0,.023,.715,.023,alloy,M.metal)
  for(let y of [.118,.839])b.cub(g,0,y,0,2.051,.046,.047,alloy,M.metal)
  site.block(...g(),2.086,.101,g.a,'rail',.858)
}

export function wingFlight(ctx,f,north){
  const {site,b}=ctx,uv=wingMural(b,north)
  const h=lower*height/count
  const flights=[[apron,land,0,h,12],[land,upper,h,h,0],[upper,back,h,height,15],[back,-6.697,height,height,0]]
  for(let j=0;j<flights.length;j++){
    const [a,d,y,t,n]=flights[j]
    const mid=(a+d)*.5
    site.platform(...f(0,mid),2*half,a-d,f.a,t,y,n)
    if(!n)b.cub(f,0,y-.199,mid,half*2,.398,a-d+.006,0xbebdb6,M.slate)
    else{
      const p=(x,v,q)=>point(f,x,q-.251,v)
      b.quad(p(-half,a,y),p(-half,d,t),p(half,d,t),p(half,a,y),0x8a8984,M.concrete)
    }
    for(let side of [-1,1])glassRail(ctx,f,side,a,d,y,t,n/3||Math.ceil(a-d))
  }
  for(let i=0;i<count;i++){
    let z=apron-(i+.5)*run-(i<lower?0:rest),y=(i+1)*height/count
    b.cub(f,0,y-.142,z,2*half,.284,run+.002,0xb9b9b7,M.slate)
    muralStep(b,f,half*2,height,count,run*count,0,i,z,uv)
  }
  for(let s of [-1,1]){
    b.cub(f,s*3.25,2.274,-3.852,.504,4.60,.511,0xd4d4d0,M.limestone)
    b.rod(point(f,s*(half-.068),1.097,apron),point(f,s*(half-.068),.757,apron+.187),.048,alloy,8,.048,M.metal)
    if(north)for(const x of [5.341,8.104,10.621,13.192])freestandingRail(ctx,f.sub(x*s,6.901))
  }
  if(!north)information(ctx,f)
}
