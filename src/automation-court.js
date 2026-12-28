import {M} from './mesh.js'
import {training as h} from './blocks.js'
import {rng,TAU} from './math.js'
import {automationEmblem,driveNotice} from './automation-signs.js'
import {border,topiary} from './topiary.js'
import {shadeTree,bareTree} from './route-grove.js'
import {grassBays} from './grass-bays.js'
import {sharedCycle} from './shared-cycles.js'
import {electricBike} from './electric-bike.js'
import {trafficSign} from './route-signs.js'
import {point} from './route-facade.js'
import {stripe} from './road-marks.js'
import {osmanthus} from './osmanthus.js'

const pi=Math.PI,grey=0x83878a,steel=0xb5b9bb,porcelain=0xf0f1ed
// A low planted island between the two arms of the drive. The split is
// just outside the pedestrian route. Do not cut through the footway.
function southFork(ctx){
  const {site,b}=ctx,{west}=site.westRide,S=site.scienceFront
  const forecourt=site.plaza(...h(-139.88,81.33),25.42,12.402,h.a,'slab')
  forecourt.motors=true
  const island=h.sub(-144.19,81.362)
  const rim=(a,y,z=1)=>point(island,2.679*z*Math.cos(a),y,1.031*z*Math.sin(a))
  for(let j=0;j<32;j++){
    const a=j*TAU/32,d=(j+1)*TAU/32
    const c=j%5?0xb5b0a6:0xaba798
    b.quad(rim(a,-.071),rim(d,-.071),rim(d,.036),rim(a,.036),c,M.curb)
    b.quad(rim(a,.036),rim(d,.036),rim(d,.053,.939),rim(a,.053,.939),c,M.curb)
    b.tri(point(island,0,.091,0),rim(d,.053,.939),rim(a,.053,.939),0x615043,M.gravel)
  }
  for(let j=-2;j<=2;j++){
    const d=2.213-.284*Math.abs(j)
    topiary(ctx,island.sub(1.01*j,0),.043,1.463,d,.79-.098*Math.abs(j),'plum',true)
  }
  S.island=island
  S.fixtures.push(site.block(...island(),4.793,1.792,island.a,'hedge',.743))
  driveNotice(ctx,west(738.643,8.976).sub(0,0,-1.827))
  // Control box, camera and open lifting arm on the outer channel.
  const arm=h.sub(-137.976,81.698,-pi/2)
  b.cub(arm,0,.482,0,.441,1.044,.329,0x676c6e,M.panel)
  b.cub(arm,0,.864,0,.469,.284,.363,0xe8c264,M.paint)
  b.cub(arm,0,.556,.182,.311,.196,.035,0x255140,M.light)
  b.rod(point(arm,.115,.917,0),point(arm,.582,4.89,0),.066,porcelain,8,.052,M.panel)
  for(let k of [0,1,2,3,4,5]){
    const p=t=>point(arm,.115+.467*t,.917+3.973*t,0)
    b.rod(p(.095+.144*k),p(.165+.144*k),.0675,0xb4392a,8,.066,M.paint)
  }
  S.fixtures.push(site.block(...arm(),.468,.369,arm.a,'prop',1.359))
  const watch=arm.sub(-.476,-.956)
  b.post(...watch(),-.104,3.281,.058,0x465258,10,.047,M.metal)
  b.cub(watch,0,3.031,-.031,.186,.169,.446,porcelain,M.metal)
  b.cub(watch,0,3.017,.189,.148,.131,.023,0x282e33,M.glass)
  b.cub(watch,0,3.144,.073,.212,.051,.512,steel,M.metal)
  b.cub(watch,0,2.078,-.009,.412,.581,.343,0xe2e1d9,M.panel)
  S.fixtures.push(site.pole(...watch(),.204,'light',3.304))
  for(let i of [-1,1])stripe(b,h(-148.283,81.323+i*1.176),h(-140.17,81.323+i*1.176),.101,0xf3e4c1,-.041)
}

function courtParking(ctx){
  const {site}=ctx,{west}=site.westRide,S=site.scienceFront
  S.hardstand=grassBays(ctx,S,h.sub(-143.609,17.6,pi/2),7,2.765,5.84,[2,'electric',0,6,1,null,0])
  site.plaza(...h(-140.387,17.6),2.075,19.487,h.a,'slab').motors=true
  const plot=h.sub(-131.52,53.76,-pi/2)
  grassBays(ctx,S,plot,8,2.733,5.622,[null,2,0,null,3,1,null,6])
  site.plaza(...h(-134.537,53.76),1.359,22.013,h.a,'slab').motors=true
  for(const [a,c] of [[-145.939,-140.387],[-133.58,-126.971],[-115.744,-112.227]]){
    border(ctx,h(a,32.967),h(c,32.967),-.119,1.519,.895,'privet')
  }
  for(const [u,v,d,w] of [[-147.109,7.364,11.329,1.394],[-131.254,7.823,7.027,1.424],[-127.046,45.032,9.174,1.543]]){
    border(ctx,h(u,v),h(u,v+d),-.112,w,.966,'laurel')
  }
  // Cut short the runs at both ends of the parking apron.
  for(const [a,c] of [[758,769],[775,788],[789,798],[799.962,808.421],[809.944,814.795]]){
    border(ctx,west(a,10.191)(),west(c,10.191)(),-.108,1.495,.913,'privet')
  }
  for(let v of [10.527,18.274,25.068,44.434,51.528,58.987,68.728]){
    const q=h.sub(v<30?-129.748:-142.943,v)
    if(site.clear(...q(),1.173))shadeTree(ctx,q,1.131,'camphor')
  }
}

function cyclePocket(ctx){
  const {b,site}=ctx,{west}=site.westRide,S=site.scienceFront
  const tree=west(804.084,8.382),y=.092
  S.bikes=[]
  // Carry the kerb height across the extra strip behind the tree pit.
  // Leave the lengthwise tactile strip completely clear of wheels.
  const pocket=west(804.76,8.658)
  site.plaza(...pocket(),7.983,1.814,pocket.a,'parking')
  b.cub(pocket,0,-.044,0,7.984,.259,1.808,0xb7afa1,M.curb)
  b.floor(pocket.x,y,pocket.z,7.982,1.79,0xb3a491,pocket.a,M.herringbone)
  site.platform(...pocket(),7.982,1.798,pocket.a,y)
  shadeTree(ctx,tree,1.277,'camphor',true)
  for(let [d,v,a,k] of [[802.674,8.386,.149,-1],[805.11,8.374,-.19,3],[806.056,8.381,-.217,9],[807.074,8.439,-.319,11]]){
    const f=west(d,v).sub(0,0,a)
    if(k===-1)S.bikes.push(electricBike(ctx,f,y,1))
    else{
      const scale=k===11?.946:.986
      sharedCycle(ctx,f,y,scale,k)
      S.bikes.push(site.block(...f(),.529,1.705*scale,f.a,'prop',1.272))
    }
  }
  S.fixtures.push(...S.bikes)
}

export function automationCourt(ctx){
  const {site}=ctx,S=site.scienceFront,r=rng(1612782)
  S.fittings=[]
  southFork(ctx)
  courtParking(ctx)
  cyclePocket(ctx)
  const f=h.sub(-124.183,32.192,-pi/2)
  site.plaza(...f(),4.341,2.801,f.a,'stone')
  automationEmblem(ctx,f)
  for(let j=0;j<12;j++){
    const x=-122.947+j*6.196
    for(const [i,z] of [[0,23.143],[1,38.248],[2,66.588]]){
      const q=h.sub(x+r(-.77,.77),z+r(-.453,.466),r(0,TAU))
      if(!site.clear(...q(),1.274)||site.roadAt(...q(),.912))continue
      if(i===1&&j<4)continue
      if(i===1||j%3===2)bareTree(ctx,q,r(.899,1.284),true)
      else{
        const a=r(1.054,1.457)
        osmanthus(ctx,q,site.floor(...q()),a,j+i)
        site.pole(...q(),a*.201,'tree',6.231*a)
      }
    }
  }
  for(let j=0;j<6;j++){
    const q=h.sub(-125.963,7.614+j*9.138,r(0,TAU))
    if(j!==3&&site.clear(...q(),1.058)&&!site.roadAt(...q(),1.117)){
      osmanthus(ctx,q,-.116,1.21,j)
      site.pole(...q(),.24,'tree',7.76)
    }
  }
  const g=site.westRide.west(818.327,9.274)
  trafficSign(ctx,g,'quiet')
}
