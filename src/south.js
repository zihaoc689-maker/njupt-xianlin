import {collegeFront,historyFront} from './gateway-facades.js'
import {gatewayDing} from './gateway-ding.js'
import {gatePlanting,qiushi} from './gatecourt.js'
import {stoneShore} from './shoreline.js'
import {X,Z,pt,pts,frame,TAU,DEG,arc,curve,rng} from './math.js'
import {M} from './mesh.js'
import {kai,iron,blue,grey,glass,cream,trim,ink,red,gold,solid,hall,entry,column,side,skybridge,stairs,rock} from './architecture.js'
import {ringDetail,ganlin,gallerySteps} from './waterfront.js'
import {gateCanopy,lettering} from './entrance.js'
import {southSquare} from './south-square.js'
import {checkpoints} from './gate-booth.js'
import {southApron} from './gate-lawn.js'
import {wenyuanStreet} from './wenyuan.js'
import {administration} from './administration.js'
import {lakeEdges,engravedWalls} from './lakeside.js'

export function bed(ctx,f,w,d,flower='pink',h=.38,rise=.35,stone=0xb4b3a9){
  const {site,b}=ctx
  if(h>0){
    b.cub(f,0,h*.5-.097,0,w,h+.046,d,stone,M.limestone)
    b.cub(f,0,h-.081,0,w+.041,.048,d+.041,0x837d70,M.slate)
    b.cub(f,0,h-.04,0,w+.115,.084,d+.115,0xada89b,M.clad)
    b.cub(f,0,h,0,w-.392,.035,d-.392,0x594533,M.gravel)
    b.near(57,()=>{
      // Segmented stone coping, a projecting drip edge and recessed mortar.
      for(let k=0;k<4;k++){
        const g=f.sub(0,0,k*Math.PI*.5)
        const span=(k%2?d-.396:w+.14),v=(k%2?w:d)*.5-.064
        const n=Math.max(1,Math.round(span/.934)),length=span/n
        for(let i=0;i<n;i++){
          const u=(i+.5-n*.5)*length
          const tint=[0xd4cfc1,0xddd8cc,0xe4dfd0,0xdcd8cd][(i*3+k)%4]
          b.cub(g,u,h-.027,v,length-.009,.089,.267,tint,M.granite)
          b.cub(g,u,h+.015,v,length-.018,.023,.243,tint,M.granite)
        }
      }
    })
  }
  ctx.beds.push({f,w,d,h,rise,flower})
  site.block(f.x,f.z,w,d,f.a,'hedge',h+rise)
}
export function buildSouth(ctx){
  const {b,site}=ctx
  site.plaza(0,-34.6,58,53)
  for(const [x,z,w,d] of [[-53,-19.895,62.25,20.91],[46,-25.35,42.51,20.76]]){
    // The forecourt stays paved up to the foot of both facades.
    const square=site.plaza(x,z,w,d,0,'forecourt')
    square.draw=b=>b.floor(x,-.052,z,w,d,0xc6c4be,0,M.gateSquare)
  }
  // 求是楼 and the steel/concrete colonnade extending across Dingxin Avenue.
  const west=frame(-53.85,-54.4)
  hall(ctx,west,53.6,47.8,5,'teach',{bay:4.74,skip:[0,1],floor:4.54,color:0xe2e3e1,material:M.smallTile})
  const south=west.sub(0,23.9)
  b.cub(west,0,23.48,0,59,1.03,53.8,0xe3e5e3,M.panel)
  b.cub(west,0,24.04,0,59.5,.14,54.25,grey)
  b.cub(west,-4,24.84,0,28,2.3,19,0xcccac3,M.clad)
  b.cub(west,-4,26.2,0,28.8,.42,20,trim)
  entry(ctx,south.sub(-2.58,.083),7.387,'求是楼',3.82)
  for(const s of [-1,1]){
    b.cub(south,s*25.19,11.63,.35,2.54,23.32,1.14,0xe7e8e5,M.smallTile)
    for(let k=0;k<2;k++)b.cub(south,s*(25.3+k*.58),11.65,.975,.12,21.86,.11,0xb1b3ae)
  }
  qiushi(ctx,west,south)
  collegeFront(ctx,west.sub(26.8,0,Math.PI/2))
  const span=frame(.25,-52.5)
  gateCanopy(ctx,span)
  b.cub(span,0,16.52,0,67,1.03,15.7,0xdfdbcb,M.clad)
  b.cub(span,0,17.11,0,67.52,.21,16.2,trim)
  b.cub(span,0,17.26,0,67.63,.127,16.4,grey)
  site.block(.25,-52.5,67,16,0,'canopy',17.4,15.96)
  for(let x of [-19,-9,0,9,19]){
    b.cub(span,x,15.94,0,1.42,.135,1.42,iron)
    b.cub(span,x,15.86,0,1.24,.06,1.24,0xffecc5,M.light)
    site.lights.push({x:x+.25,z:-52.5,y:15.79,r:17})
  }
  for(let x of [-22.93,-13.877,13.377,22.678])b.cub(span,x,15.806,0,1.577,.43,15.814,0xbfc1c0,M.panel)
  lettering(ctx,span.sub(0,6.74))
  for(let x of [-23.8,23.8]){
    for(let s of [-1,1])b.box(x+s*.55,15.31,-52.5,.21,.23,15.8,grey)
  }
  gatewayDing(ctx)
  roundHouse(ctx)
  frontGate(ctx)
  lakePark(ctx)
  offices(ctx)
}
function roundHouse(ctx){
  const {b,site}=ctx
  const x=55.2,z=-55.1,r=22.55
  const f=frame(x,z),steps=64
  function drum(y,h,rad,c,material=M.clad){
    b.post(x,z,y,y+h,rad,c,steps,rad,material)
  }
  site.pole(x,z,r+.3,'building',25)
  site.footprints.push({x,z,w:r,d:r,angle:0,radius:r,c:1,s:0,height:24.6,base:-1})
  drum(-.15,1.52,r+.286,0xa8a59a,M.rock)
  drum(1.23,22.72,r-.34,0xa9b1ad,M.clad)
  ringDetail(ctx,f,r,steps)
  const ring=arc(x,z,r,steps)
  for(let j=0;j<5;j++){
    const ht=1.09+j*4.34
    drum(ht,.82,r+.18,j===2?0xb9cbd2:0xddd8c9)
    drum(ht+.78,.19,r+.3,trim)
    for(let i=0;i<steps;i++){
      if(!j&&i>=8&&i<=24)continue
      const a=ring[i],d=ring[i+1]
      const p=(pos,y)=>[pos[0],y,pos[1]]
      const U=i*2,V=j*2
      b.quad(p(d,ht+.91),p(a,ht+.91),p(a,ht+4.27),p(d,ht+4.27),j===2?0x8a9dab:0x929eac,M.lakeGlass,[U,V,U+2,V,U+2,V+2,U,V+2])
      const ang=-Math.atan2(a[1]-z,a[0]-x)
      b.box(a[0],ht+2.59,a[1],.24,3.42,i%4===0?.335:.094,i%4===0?0xc7ccca:iron,ang)
    }
    if(j===1||j===3){
      drum(ht+3.99,.29,r+1.09,0xe2e6de)
      drum(ht+3.9,.12,r+1.12,grey)
    }
  }
  drum(5.087,.319,r+.652,0xe4e6e3,M.panel)
  drum(5.045,.083,r+.682,0x959da0,M.metal)
  drum(22.58,1.92,r+.68,0xe3e5e3,M.panel)
  drum(22.505,.136,r+.751,0x8c9496,M.metal)
  drum(22.621,.063,r+.756,0xbedfee,M.ice)
  drum(24.51,.16,r+.769,iron)
  b.cub(f,-2.38,24.43,0,35.1,1.39,34.3,cream,M.clad)
  b.cub(f,0,25.84,0,21.8,3.83,21,0xd16b47,M.brick)
  b.cub(f,0,27.88,0,22.12,.25,21.2,0xbc5335)
  for(const s of [-1,1]){
    b.cub(s>0?f.sub(0,0,-.791):f,0,12.24,s*22.31,2.31,24.71,1.356,0xe8eae6,M.smallTile)
    b.cub(f,-19.9,25.82,s*7.86,21.3,1.03,25,cream,M.clad)
    b.cub(f,-19.9,26.42,s*7.86,21.69,.14,25.7,iron)
    for(let v of [13.211,17.82]){
      const [xp,zp]=f(s>0?-26.83:-22.782,v*s-(s>0?.951:0))
      const foot=s<0?0:5.381
      b.post(xp,zp,foot,25.54,.638,0xc3c8ca,22,.638,M.metal)
      for(let y=foot+.225;y<25.43;y+=1.81)b.post(xp,zp,y,y+.026,.643,0x53545a,22,.643,M.metal)
      site.pole(xp,zp,.642,'column',25.559)
    }
    b.cub(f,s>0?-26.83:-22.782,24.881,s*15,1.81,.61,6.95,cream)
  }
  b.cub(f,23.5,20.25,0,21.6,.97,20.1,0xe1dcd0,M.clad)
  b.cub(f,23.5,20.8,0,21.92,.17,20.6,0x8b9091)
  for(let u of [27.3,31.25])for(let v of [-7.59,0,7.59])column(ctx,f,u,v,.36,19.83,.54)
  const east=f.sub(23,0,Math.PI/2)
  ganlin(ctx,east)
  gallerySteps(ctx)
  historyFront(ctx)
}

function frontGate(ctx){
  southSquare(ctx)
  checkpoints(ctx)
  gatePlanting(ctx,bed)
  southApron(ctx)
  wenyuanStreet(ctx)
  // Open the view along the white base of the drum. The shorter trees
  // are along the classroom wing, beyond the cycle parking.
  for(let s of [-1,1])for(let j=0;j<2;j++){
    const x=s*(19.8+j*4.5)
    if(s<0||!j)bed(ctx,frame(x,-19.2),4.33,1.83,'lime',.16,.386)
  }
  for(let [x,z,k] of [[-71.9,-22.91,1.038],[-64.4,-22.434,.832],[-51.23,-22.579,.667],
    [-45.414,-23.01,.662],[-37.28,-22.951,.573],[-82.998,-21.122,.936],
    [-77.005,-23.393,.892],[20.171,-19.215,.714],[22.896,-26.268,.756]])
    ctx.trees.push([x,z,k,'camphor'])
  for(let s of [-1,1]){
    ctx.signposts.push([s*21.3,6.56,0,'鼎新大道','library','lake'])
    ctx.signposts.push([s>0?14.67:-16.8,-73.6,0,'鼎新大道','teach3','hill'])
  }
}
function lakePark(ctx) {
  const {b,site}=ctx
  // Conserve the irregular shore. A short stone balustrade opens into the pavilion.
  stoneShore(ctx)
  lakeEdges(ctx)
  pavilion(ctx,frame(...pt(1458,2824),-.5),4.71,0,'三好亭')
  for(let [x,z] of [[1228,2750],[1283,2735],[1354,2771],[1413,2788],[1451,2858],[1522,2970],[1349,3059],[1284,3084],[1246,3073],[1295,2959],[1487,3012]]){
    ctx.trees.push([...pt(x,z),1.04,'willow'])
  }
  ctx.fountains.push([X(1355),Z(2846),4.8])
  engravedWalls(ctx,frame(...pt(1458,2824),-.5).sub(5.83,11.52,-.84))
  for(let [u,v,a] of [[1312,2740,.46],[1377,2771,.27],[1274,2735,-.22],[1422,3009,2.88],[1317,3066,3.12]]){
    ctx.benches.push([X(u),Z(v),a])
  }
}


import {pavilion} from './pavilion.js'
export {pavilion}

function offices(ctx){
  administration(ctx,frame(...pt(910,3054)))
  const motto=frame(...pt(747,3109),1.23)
  // Keep the lawn between the inscription and viewing point open.
  ctx.site.reserve(...motto(0,5.89),13.65,20.72,motto.a)
  rock(ctx,motto,3.7,6.21,2.42,'',false,0xbb9a7b)
  pavilion(ctx,frame(...pt(881,2911)),4.52,0,'无涯亭')
  pavilion(ctx,frame(...pt(1293,2253)),4.82,ctx.site.ground(...pt(1293,2253)),'八七亭')
}


export function hangFlags(ctx) {
  const {b,flags}=ctx
  for(let [x,y,z,j,east] of flags) {
    const uv=b.atlas.draw('banner'+j,384,256,(c,w,h)=>{
      c.fillStyle=j===0?'#ed231d':j>0?'#fdfdfd':'#1554a9'
      c.fillRect(0,0,w,h)
      if(j===0){
        c.fillStyle='#ffdf27'
        for(let [u,v,r,a] of [[5,5,3,0],[10,2,1,-2.11],[12,4,1,-1.71],[12,7,1,-1.29],[10,9,1,-.89]]){
          c.beginPath()
          for(let i=0;i<10;i++){
            let angle=a+i*TAU/10,radius=(i%2?.382:1)*r
            const q=(u+Math.sin(angle)*radius)*w/30,t=(v-Math.cos(angle)*radius)*h/20
            if(!i)c.moveTo(q,t);else c.lineTo(q,t)
          }
          c.closePath();c.fill()
        }
      }else{
        // The crest is sampled directly from its own atlas cell, on both
        // sides of the cloth. Only typeset the adjoining words here.
        const color=j>0?'#212e7d':'#ffffff'
        c.fillStyle=color;c.strokeStyle=color;c.textAlign='center'
        c.font='bold 42px STXingkai, KaiTi, serif';c.fillText('南京邮电大学',226,133,224)
        c.font='bold 13px Georgia, serif'
        c.fillText('NANJING UNIVERSITY OF POSTS',226,151,228)
        c.fillText('AND TELECOMMUNICATIONS',226,165,214)
      }
    })
    const l=uv[0],t=uv[5],r=uv[2],bot=uv[1]
    const point=(s,q)=>[x+s*(east||-3.24),y-q*(east?east*2/3:2.16)-s*.14,z+s*.29*Math.sin(8.1*s+q*.81)]
    for(let i=0;i<24;i++)for(let k=0;k<4;k++){
      const p=i/24,q=(i+1)/24,m=k/4,n=(k+1)/4
      const x0=j&&!east?r-(r-l)*p:l+(r-l)*p,x1=j&&!east?r-(r-l)*q:l+(r-l)*q,y0=t+(bot-t)*m,y1=t+(bot-t)*n
      // The flag shader reads the crest from the back face. Keep the
      // physical normal pointing north even when the wind turns east.
      if(east)b.quad(point(q,n),point(p,n),point(p,m),point(q,m),0xffffff,M.flag,[x1,y1,x0,y1,x0,y0,x1,y0])
      else b.quad(point(p,n),point(q,n),point(q,m),point(p,m),0xffffff,M.flag,[x0,y1,x1,y1,x1,y0,x0,y0])
    }
  }
}

