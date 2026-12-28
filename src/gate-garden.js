import {TAU,frame} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {barrier} from './axis-bays.js'

const red=0xca2a40,oxblood=0x842538,lip=0xc9cdcb,pearl=0xe6e8e2,gunmetal=0x505d62
function ringStand(b,f){
  b.cub(f,0,.131,0,.821,.262,.491,oxblood,M.panel)
  b.cub(f,0,.241,0,.827,.034,.496,red,M.paint)
  b.cub(f,0,.684,0,.493,.877,.225,red,M.paint)
  for(let s of [-1,1]){
    b.cub(f,s*.271,.712,0,.067,.94,.274,oxblood,M.metal)
    b.cub(f,0,.716,s*.126,.432,.095,.027,pearl,M.metal)
  }
  // Rolled coloured metal frames with an open centre, in the two
  // planted strips. Keep the narrow centre panel legible from both sides.
  const p=(i,r,v)=>[r*Math.sin(i*TAU/32),1.875+r*Math.cos(i*TAU/32),v]
  for(let i=0;i<32;i++){
    for(let s of [-1,1]){
      const a=s>0?i:i+1,d=s>0?i+1:i
      b.quad(p(d,.847,.119*s),p(a,.847,.119*s),p(a,.738,.119*s),p(d,.738,.119*s),red,M.paint)
    }
    for(let r of [.847,.738]){
      const a=r>.8?i+1:i,d=r>.8?i:i+1
      b.quad(p(a,r,-.119),p(d,r,-.119),p(d,r,.119),p(a,r,.119),oxblood,M.metal)
    }
  }
  b.cub(f,0,1.861,0,.542,1.495,.162,oxblood,M.panel)
  for(let s of [-1,1]){
    b.cub(f,0,1.861,.091*s,.479,1.356,.035,red,M.paint)
    b.cub(f,0,1.867,.112*s,.375,1.217,.021,0xf5e7cd,M.panel)
    for(let k=0;k<3;k++){
      const y=1.472+k*.379
      b.cub(f,0,y,.128*s,.168,.168,.021,red,M.paint)
      b.cub(f,0,y,.142*s,.114,.114,.012,0xfdf3e5,M.panel)
    }
  }
}
export function gateRings(ctx){
  const rows=ctx.site.southGate.rings=[]
  for(let s of [-1,1])for(let z of [-22.637,-31.679,-38.494]){
    const g=frame(s*17.579,z,-s*Math.PI/2)
    place(ctx,'south:ring',g,.107,ringStand,197)
    rows.push(ctx.site.block(...g(),1.701,.499,g.a,'display',2.837))
  }
}

function courtLamp(b,g){
  b.post(0,0,-.061,.175,.167,gunmetal,12,.163,M.blueGranite)
  b.post(0,0,.17,1.34,.099,lip,12,.064,M.metal)
  for(let h of [.35,.924,1.235])b.post(0,0,h,h+.086,.114,pearl,12,.115,M.metal)
  b.post(0,0,1.286,3.721,.143,0xd9dbdb,28,.321,M.panel)
  const ring=k=>point(g,.442*Math.sin(TAU*k/32),4.014,.442*Math.cos(TAU*k/32))
  for(let k=0;k<32;k++){
    const a=TAU*k/32,s=Math.sin(a),c=Math.cos(a)
    b.rod(ring(k),ring(k+1),.021,lip,5,.021,M.metal,false)
    if(k%4===0){
      b.rod([s*.132,1.291,c*.132],[s*.322,3.715,c*.322],.01,lip,5,.01,M.metal)
      b.rod([s*.218,3.701,c*.218],ring(k),.019,lip,5,.019,M.metal)
    }
  }
  b.post(0,0,3.663,3.732,.324,0x949d9e,21,.324,M.metal)
  b.post(0,0,3.732,3.774,.229,0xf8f4d9,20,.188,M.light)
  for(let i=0;i<11;i++){
    const y=1.406+i*.211,r=.158+i*.0151
    b.post(0,0,y,y+.01,r,0xc2c5c2,20,r,M.metal)
  }
}

function vergeBoard(ctx,g){
  const {site,b}=ctx
  for(let s of [-1,1]){
    b.post(...g(s*.594,0),.019,2.522,.041,lip,8,.041,M.metal)
    b.cub(g,s*.594,1.933,.016,.07,.936,.108,gunmetal,M.metal)
  }
  b.cub(g,0,2.104,.071,2.164,1.097,.093,lip,M.metal)
  const blue=0x315b9c
  b.cub(g,0,2.104,.124,2.108,1.042,.021,0xebece7,M.panel)
  b.face(g,0,2.36,.14,2.067,.493,blue)
  b.label(g,0,2.363,.15,1.946,.267,'南京邮电大学仙林校区',0xffffff,{size:26,pad:.003})
  b.cub(g,-.816,1.842,.148,.275,.298,.026,blue,M.paint)
  b.label(g,-.816,1.842,.167,.174,.223,'P',0xffffff,{size:24})
  for(let i=0;i<3;i++)b.cub(g,-.028+i*.09,1.95-i*.087,.161,1.147-i*.157,.042,.014,0x818e91,M.paint)
  for(let s of [-1,1])b.rod(point(g,.716,1.811,.165),point(g,.893,1.811+s*.109,.165),.015,blue,5)
  b.cub(g,.818,1.811,.164,.262,.033,.016,blue,M.paint)
  site.southGate.fixtures.push(site.block(...g(0,.07),2.172,.195,g.a,'prop',2.671))
}
export function eastBorder(ctx){
  const {b,site}=ctx
  const g=frame(21.992,73.151)
  place(ctx,'south:lamp',g,.266,courtLamp,143)
  site.lights.push({x:g.x,z:g.z,y:3.851,r:7.323})
  site.southGate.fixtures.push(site.pole(...g(),.153,'light',4.291))
  vergeBoard(ctx,frame(22.12,67.612,-Math.PI/2))
  // White railing just behind the signs. It ends before the two
  // pedestrian approaches and stays inside the kerb of the driveway.
  for(let [a,d] of [[55.532,66.114],[69.147,72.344],[74.152,83.16]]){
    const q=frame(22.041,(a+d)*.5,-Math.PI/2),width=d-a,n=Math.ceil(width/2.953)
    for(let i=0;i<n;i++){
      place(ctx,'axis:buffer',q.sub(((i+.5)/n-.5)*width,0),-.03,barrier,183,width/n/2.92)
    }
    b.post(...q(width/2,0),-.073,.964,.049,pearl,8,.049,M.metal)
    site.southGate.fixtures.push(site.block(...q(),width+.088,.162,q.a,'rail',1.038))
  }
}
