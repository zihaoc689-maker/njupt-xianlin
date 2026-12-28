import {M} from './mesh.js'
import {rng,TAU} from './math.js'
import {slow} from './road-marks.js'
import {point,pinboard} from './route-facade.js'
import {place} from './details.js'
import {round} from './route-signs.js'
import {firePlug} from './ju-verge.js'
import {curbing} from './service-garden.js'
import {parkedCar} from './vehicles.js'
import {litterBin} from './street-models.js'
import {osmanthus} from './osmanthus.js'
import {border} from './topiary.js'
import {opticsA as a,opticsWing as wing} from './blocks.js'

const ivory=0xf6f4ed,silver=0xb8bcba,steel=0x616b73
function parkingNotice(b,f){
  b.post(0,0,-.12,2.654,.044,steel,10,.041,M.metal)
  for(let k=0;k<8;k++)b.post(0,0,.477+k*.171,.648+k*.171,.045,k%2?ivory:0x22547f,10,.045,M.metal)
  b.box(0,2.169,.054,.768,.954,.056,silver,0,M.metal)
  b.face(f,0,2.169,.086,.734,.928,ivory,M.panel)
  b.face(f,0,2.328,.089,.707,.582,0x477aba,M.panel)
  round(b,f,0,2.336,'park',.267)
  for(let j=0;j<2;j++)b.label(f,0,1.939-j*.141,.097,.614,.126,j?'泊位内除外':'全线禁停',0x243241,{size:26,space:.085})
}
function beacon(b,f){
  b.box(0,.044,0,.384,.085,.321,0x949998,0,M.metal)
  b.post(0,0,.076,4.85,.067,0xf4f5ea,12,.054,M.metal)
  for(let s of [-1,1]){
    const g=f.sub(.169*s,0)
    b.cub(g,0,3.337,0,.28,.646,.227,0x31373d,M.metal)
    for(let k of [-1,1]){
      const h=3.343+k*.151
      b.rod(point(g,0,h,.103),point(g,0,h,.16),.121,0x21272a,16,.117,M.metal)
      b.rod(point(g,0,h,.149),point(g,0,h,.166),.098,k*s===1?0xecab3c:0x513d28,18,.093,k*s===1?M.light:M.glass)
      for(let j=0;j<6;j++){
        const rim=(i,z)=>point(g,.128*Math.cos(i*Math.PI/6),h+.123*Math.sin(i*Math.PI/6),z)
        b.quad(rim(j,.109),rim(j,.318),rim(j+1,.318),rim(j+1,.109),0x2a2c2e,M.metal)
      }
      b.ball(.173*s,h,-.126,.131,.126,.094,0x383938,9,5,M.metal)
    }
  }
  b.box(.115,3.499,-.177,.189,.571,.123,silver,0,M.panel)
  for(let u of [-.154,.154])for(let v of [-.12,.12])b.post(u,v,.081,.134,.019,steel,6,.021,M.metal)
}

function approach(ctx){
  const {b,site}=ctx,{at:c,width}=site.westOptic,half=width/2
  // The apron curves into the side drive, between the warning signal and
  // the directory. Keep every bevel out of the two through lanes.
  const start=5.148
  for(const s of [-1,1]){
    const R=s===1?3.156:2.531
    const at=(d,v)=>point(c(d,v),0,-.009,0)
    const root=at(start,half*s)
    let prev
    for(let j=0;j<=12;j++){
      const a=j*Math.PI/24
      const p=at(start+R*(1-Math.cos(a)),s*(half+R*(1-Math.sin(a))))
      if(prev){
        b.tri(root,prev,p,0xa5a5a2,M.asphalt,1,[0,0,.09,.24,0,.29])
        curbing(b,[prev[0],prev[2]],[p[0],p[2]],.018+.053*j/12,.133)
      }
      prev=p
    }
  }
  slow(ctx,c,15.482,width-.318)
  const g=c(11.539,4.419).sub(0,0,-2.75)
  place(ctx,'optic-no-parking',g,site.floor(...g()),parkingNotice,97)
  site.westOptic.fixtures.push(site.pole(...g(),.081,'light',2.611))
  const q=site.westRide.west(693.469,5.689).sub(0,0,-Math.PI/2)
  place(ctx,'optic-flash',q,site.floor(...q()),beacon,119)
  site.westOptic.fixtures.push(site.pole(...q(),.106,'light',4.957))
  const bin=c(20.384,4.551).sub(0,0,Math.PI)
  litterBin(ctx,bin)
  site.westOptic.fixtures.push(site.objects.at(-1))
}
function colonnade(ctx){
  const {b,site}=ctx,f=site.westRide.opticPass
  for(let s of [-1,1]){
    const wall=f.sub(s*3.718,0,-s*Math.PI/2)
    for(let j=0;j<5;j++){
      const x=(j-2)*4.124
      if(j===2){
        pinboard(b,wall,0,1.814,.135,3.08,1.492,6,2)
        b.cub(wall,0,2.636,.196,3.21,.133,.36,0x757d7d,M.metal)
        b.cub(wall,0,2.553,.269,2.942,.038,.062,0xfff1cb,M.light)
        continue
      }
      b.cub(wall,x,2.168,.044,2.936,1.765,.141,0x988f81,M.slate)
      b.cub(wall,x,2.161,.126,2.693,1.586,.077,0x425159,M.panel)
      for(let i=-4;i<=4;i++)b.cub(wall,x+i*.272,2.15,.192,.035,1.571,.071,0x9fa19a,M.metal)
      for(let k=0;k<14;k++)b.cub(wall,x,1.443+k*.106,.184,2.656,.059,.089,0x6d797a,M.metal)
      b.cub(wall,x,1.267,.142,3.13,.093,.33,0x9a978d,M.granite)
    }
    for(let i=-2;i<=2;i++){
      b.cub(wall,i*4.124,.282,.015,.518,.706,.113,0x686863,M.slate)
      b.cub(wall,i*4.124,3.867,.011,.612,.388,.129,0x928e80,M.concrete)
    }
    const [x,z]=f(s*3.362,0)
    b.floor(x,-.043,z,.194,20.317,0x4d5050,f.a,M.drain)
  }
  for(let i of [-1,1])for(let k of [-1,1]){
    const g=f.sub(i*3.162,k*11.689)
    const y=site.floor(...g())
    b.post(...g(),y,y+.811,.077,0x9da7a9,12,.076,M.metal)
    b.post(...g(),y+.646,y+.744,.079,0x983e34,12,.078,M.paint)
    b.ball(g.x,y+.809,g.z,.078,.031,.078,0xd0d6d6,10,4,M.metal)
    b.post(...g(),y,y+.091,.112,steel,10,.111,M.metal)
    site.westOptic.fixtures.push(site.pole(...g(),.097,'prop',y+.87))
  }
}
export function opticDrive(ctx){
  const {site}=ctx,r=site.westOptic,g=r.at,rand=rng(161279)
  r.fixtures=[]
  approach(ctx)
  colonnade(ctx)
  // A dark car and the bicycle queue sit outside the moving lanes.
  const car=g(49.083,5.278).sub(0,0,-Math.PI/2+.018)
  site.plaza(...car(),3.202,5.858,car.a,'slab')
  r.fixtures.push(parkedCar(ctx,car,-.047,3))
  firePlug(ctx,g(34.181,-7.889))
  for(let [i,j,v] of [[21.51,30.967,-8.689],[38.199,41.566,-7.792],[69,78.543,-4.154],
    [88.398,93.587,-4.119],[107.123,121.066,-4.128]]){
    const p=g(i,v)(),q=g(j,v)()
    if(site.valid(...p,.791)&&site.valid(...q,.791))border(ctx,p,q,-.111,.886,.686,'dormant')
  }
  const grow=(f,h,i)=>{
    if(!site.valid(...f(),1.177)||site.roadAt(...f(),.86)||site.covered(...f(),1.577))return
    const y=site.floor(...f())
    osmanthus(ctx,f,y,h,i)
    site.pole(...f(),h*.211,'tree',6.618*h)
  }
  for(let j=0;j<6;j++)grow(wing.sub(-20.668+j*5.693,20.313+rand(-.36,.361),rand(0,TAU)),rand(1,1.296),j)
  for(let j=0;j<12;j++){
    const t=64.328+j*5.765
    grow(g(t,5.361+rand(-.264,.417)).sub(0,0,rand(0,TAU)),rand(.937,1.243),j+1)
  }
  for(let j=0;j<8;j++)grow(a.sub(44.621,-31.721+j*5.276,rand(0,TAU)),rand(.83,1.131),j+2)
}
