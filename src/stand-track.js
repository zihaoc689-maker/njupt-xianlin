import {M} from './mesh.js'
import {curtain,point,stoneSteps} from './route-facade.js'
import {place} from './details.js'
import {castLetter} from './lettering.js'

const wall=0xe0e0db,bar=0xa7b0b5,shade=0x70797f,cap=0xb3b4ae

// The low metal barrier is shared by the access balconies and the
// entrances from the track. Coordinates are relative to the platform.
export function rail(ctx,g,w,y,h=1.051,bars=4,rise=0,base=.024){
  const {b,site}=ctx,n=Math.ceil(w/1.565)
  const pt=(t,v)=>point(g,(t-.5)*w,y+t*rise+v,0)
  for(let i=0;i<=n;i++){
    const t=i/n
    b.rod(pt(t,base),pt(t,h),.033,bar,8,.033,M.metal)
    b.cub(g,w*(t-.5),y+t*rise+base+.076,0,.099,.167,.112,shade,M.metal)
  }
  for(let i=0;i<=bars;i++){
    const radius=i===bars?.043:.016,off=base+(h-base)*(i+1)/(bars+1)
    b.rod(pt(0,off),pt(1,off),radius,i===bars?0xbec5c5:bar,8,radius,M.metal)
  }
  site.block(...g(),w+.062,.094,g.a,'rail',y+Math.max(0,rise)+h+.051,y+Math.min(0,rise)-.146)
}

function leagueArt(atlas){
  // Draw lettering and original football pictograms directly in the sign
  // atlas. No footage or portraits are needed in the offline game.
  return atlas.draw('2026 provincial football',1024,161,(c,w,h)=>{
    const grad=c.createLinearGradient(0,0,w,h)
    grad.addColorStop(0,'#8fbde6');grad.addColorStop(.48,'#a4e0f3');grad.addColorStop(1,'#84c7e6')
    c.fillStyle=grad;c.fillRect(0,0,w,h)
    const circle=(u,v,r,colour)=>{c.beginPath();c.arc(u,v,r,0,Math.PI*2);c.fillStyle=colour;c.fill()}
    const line=(x,y,a,b,k,col)=>{c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=k;c.strokeStyle=col;c.stroke()}
    for(let i=0;i<5;i++){
      c.beginPath();c.moveTo(0,131+i*7);c.bezierCurveTo(w*.37,158+i*3,w*.7,160+i*3,w,74+i*18)
      c.lineWidth=[7,2,6,5,2][i];c.strokeStyle=['#6f9edd','#daedff','#7aa7ed','#839fe0','#f5e39d'][i];c.stroke()
    }
    function football(x,y,r){
      circle(x,y,r,'#fff');circle(x-r*.21,y,r*.39,'#293f63')
      for(let j=0;j<5;j++){let a=j*Math.PI*.4;circle(x+.69*r*Math.cos(a),y+.714*r*Math.sin(a),.207*r,'#333d56')}
    }
    function athlete(x,y,t,shirt,shorts,k){
      c.save();c.translate(x,y);c.scale(t,Math.abs(t));c.lineCap='round'
      for(let s of [-1,1]){
        line(1,1,s*11,2+s*6,5,'#e9be9f');line(s*11,2+s*6,17*s,3+s,4,'#efceae')
        line(-4,17,s*11,22,6,shorts);line(s*11,22,s*(17+k),28+k*s*.6,4,'#e8be9f')
        line(s*(17+k),28+k*s*.6,(21+k)*s,33+s*k,4,shirt)
        line((21+k)*s,33+s*k,(21+k)*s+3,33+s*k,3,'#444055')
      }
      line(0,0,-4,14,11,shirt);circle(4,-8,5.2,'#f7cfb1');circle(3,-10,5,'#413949')
      c.restore()
    }
    athlete(57,114,1.06,'#c02f35','#9b3448',-6);football(93,142,5)
    athlete(161,111,1.02,'#f9fdff','#4565ac',-2);athlete(204,108,-1.08,'#efd453','#ac2840',-5)
    football(188,151,5);athlete(823,107,.9,'#d63034','#324e93',-5);athlete(868,93,-.97,'#fbe17c','#f25846',4)
    football(838,136,5);football(953,79,23)
    for(let j=-2;j<=2;j++){
      const x=w/2+j*28
      circle(x,15,10,'#f3f7ff');circle(x,15,8,['#27889c','#4576ac','#258d93','#c86060','#61a67a'][j+2])
      circle(x,15,6,'#d4ecf3');circle(x-2,14,3,'#458c92')
    }
    c.font='900 32px Microsoft YaHei, sans-serif';c.textAlign='center'
    c.strokeStyle='#eff9ff';c.lineWidth=3;c.lineJoin='round'
    const event='2026 “省长杯” 江苏省大学生男子足球联赛（普通组）'
    c.strokeText(event,w/2,71,942);c.fillStyle='#466aad';c.fillText(event,w/2,71,942)
    c.fillStyle='#f3f8ff';c.font='bold 11px Microsoft YaHei, sans-serif'
    c.fillText('南京邮电大学',w/2,102);c.fillText('2026 年 12 月',w/2,121)
  })
}

function raceFront(ctx,g,west){
  const {site,b}=ctx
  const width=west?21.933:31.671,h=west?3.477:.758
  const sign=g.sub(0,west?3.759:1.794)
  b.cub(sign,0,west?1.831:3.331,-.089,width+.068,h+.083,.163,0x679caa,M.canvas)
  b.face(sign,0,west?1.831:3.331,.008,width,h,0xffffff,M.sign,1,1,leagueArt(b.atlas))
  if(!west)return
  site.block(...sign(0,-.04),width+.08,.252,sign.a,'prop',3.572)
  for(let j=-6;j<=6;j++){
    b.cub(sign,j*1.764,1.841,-.193,.071,3.671,.084,shade,M.metal)
    b.cub(sign,j*1.764,.111,-.49,.098,.093,.957,shade,M.metal)
  }
}

function trackEntry(ctx,f,s,base){
  const {b,site}=ctx
  const len=6.61,half=.883,top=8.634,cx=top+len/2,z=2.57
  const g=f.sub(s*cx,z,s*Math.PI/2),entry=f.sub(s*(top-1.085),z)
  const n=19,rise=(base-.026)/n,tread=len/n
  for(let i=0;i<n;i++){
    const h=.026+(i+1)*rise
    b.cub(g,0,h-.209,tread*(n/2-.5-i),2*half,.418,tread+.002,0xc7c7bd,M.granite)
  }
  site.platform(...g(),half*2+.012,len+.013,g.a,base,.026,n)
  // Sloping stringers beside the concrete steps.
  for(const t of [-1,1]){
    const x=t*(half+.061)
    const v=(a,h)=>point(g,x,.026+(base-.026)*a+h,len*(.5-a))
    b.quad(v(0,-.664),v(1,-.664),v(1,.074),v(0,.074),wall,M.smallTile,[0,0,7.4,0,7.4,.7,0,.7])
    const center=g.sub(x,0,-Math.PI/2)
    rail(ctx,center,len,.026,1.041,4,base-.026)
    site.block(...center(),len,.126,g.a-Math.PI/2,'wall',base+.911)
  }
  b.cub(entry,0,base-.273,-.073,2.214,.544,2.103,wall,M.smallTile)
  site.platform(...entry(0,-.069),2.23,2.115,f.a,base)
  rail(ctx,entry.sub(0,.992),2.211,base)
  rail(ctx,entry.sub(-1.069*s,.018,Math.PI/2),2.014,base)
  site.block(...entry(0,-.054),2.207,2.085,f.a,'wall',base-.044).belowFlight=true
  return [g(0,len/2+.884),g(0,0),entry(),entry(0,-1.785)]
}
// The east catwalk is on the other side of the long-jump run-up.
// Turn its two stairs back along the end walls, clear of the whole apron.
function outerStair(ctx,g,s,base){
  const {b,site}=ctx,mid=49.134*s,d=6.101,w=2.681,top=-.31
  const step=g.sub(mid,top-d/2,Math.PI)
  stoneSteps(ctx,step,w,d,.057+base,18,-.057,0xbdbab5)
  for(let t of [-1,1])rail(ctx,step.sub((w/2+.069)*t,0,Math.PI/2),d,-.057,1.062,4,base+.057,.139)
  const rest=g.sub(mid,.653)
  b.cub(rest,0,base/2-.054,0,3.016,base+.109,1.936,wall,M.smallTile)
  site.platform(...rest(),3.025,1.954,rest.a,base)
  rail(ctx,rest.sub(1.464*s,0,Math.PI/2),1.919,base)
  rail(ctx,rest.sub(0,.908),3.017,base)
  return [step(0,d/2+1.143),step(),rest(),g(46.633*s,.777)]
}

function slatted(b,g){
  b.cub(g,0,0,.053,4.867,1.201,.092,0x253648,M.panel)
  b.face(g,0,0,.107,4.81,1.155,0x597078,M.curtain,6,2)
  for(let i=-3;i<=3;i++){
    b.cub(g,i*.803,0,.124,.052,1.201,.092,shade,M.metal)
    b.cub(g,i*.803,0,.213,.037,1.227,.054,bar,M.metal)
  }
  for(let i=-4;i<=4;i++)b.cub(g,0,i*.147,.249,4.86,.029,.037,0xbac4ce,M.metal)
  for(let t of [-1,1])b.cub(g,0,t*.642,.124,5.047,.097,.306,wall,M.smallTile)
}

function notice(b,f){
  b.cub(f,0,0,0,1.477,1.168,.069,0x713237,M.metal)
  b.cub(f,0,-.037,.044,1.389,.921,.018,0xe5e5dc,M.panel)
  b.cub(f,0,.492,.045,1.422,.173,.018,0xa13340,M.panel)
  b.cub(f,0,.493,.059,.719,.046,.008,0xefdfc8,M.panel)
  for(let j=0;j<12;j++){
    const u=j%3===2?.834:1.254
    b.cub(f,(u-1.24)/2,.322-.061*j,.059,u,.018,.009,j===0?0x6585a0:0x989590,M.panel)
  }
  for(let t of [-1,1])b.cub(f,t*.601,.583,0,.055,.143,.045,0x818480,M.metal)
}
function speaker(b,f){
  b.cub(f,0,0,0,.731,1.214,.598,0x24262a,M.matte)
  b.cub(f,0,.021,.304,.638,1.113,.061,0x343538,M.perforated)
  for(let [y,r] of [[-.166,.255],[.299,.139]]){
    b.rod([0,y,.332],[0,y,.353],r,0x151a21,24,r,M.matte)
    b.rod([0,y,.354],[0,y,.379],r*.769,0x343740,20,r*.341,M.matte)
    b.rod([0,y,.38],[0,y,.391],r*.349,0x1f2021,15,r*.274,M.matte)
  }
  b.cub(f,0,-.637,-.081,.846,.081,.851,0x4d5560,M.metal)
  for(let s of [-1,1])b.rod([.326*s,-.644,.226],[.31*s,-1.147,-.497],.026,0x444a54,7,.026,M.metal)
}

export function trackside(ctx,bank){
  const {b,site}=ctx,{f,front,base,west}=bank
  const g=f.sub(0,front)
  bank.entry=[]
  b.cub(g,0,base/2-.071,-.221,95.429,base+.142,.481,wall,M.smallTile)
  b.cub(g,0,.105,.031,95.444,.218,.127,0x908f8c,M.slate)
  b.cub(g,0,base-.213,.682,95.497,.404,1.811,wall,M.smallTile)
  b.cub(g,0,base-.409,.848,95.489,.098,1.525,shade,M.panel)
  b.cub(g,0,base-.019,.828,95.487,.038,1.664,0xc6c4bc,M.frostStone)
  site.platform(...g(0,.812),95.407,1.644,g.a,base)
  site.block(...g(0,-.134),95.431,.451,g.a,'wall',base-.069).belowFlight=true
  for(let s of [-1,1]){
    for(let i=1;i<=7;i++){
      const u=s*i*6.235
      if(i===3||i===6){
        curtain(b,g,u,.013,.142,1.746,2.427,2,[2.003],0x35424f,shade,.067)
        for(let t of [-1,1]){
          b.cub(g,u+t*1.375,1.678,.115,.664,1.044,.051,0xd4d8db,M.panel)
          b.cub(g,u+t*1.375,2.136,.145,.664,.128,.013,t===1?0x61a7b8:0xd7bc5c,M.panel)
          for(let j=0;j<11;j++)b.cub(g,u+t*1.375,1.991-j*.063,.149,.535,.013,.014,0x868787)
        }
      }else place(ctx,'stand-grille',g.sub(u,.016),1.678,slatted,147)
      b.post(...g(u+s*2.997,.175),.073,base-.434,.058,0xbfbfbb,9,.057,M.metal)
    }
    if(west){
      place(ctx,'stand:notice',g.sub(s*25.892,.312),1.651,notice,95)
      const speakerPost=f.sub(7.314*s*5,bank.rear-.093)
      place(ctx,'stand:pa',speakerPost,bank.high+.754,speaker,123)
      site.block(...speakerPost(),.733,.579,f.a,'prop',bank.high+1.388,bank.high+.118)
    }
    if(west)for(let x of [22.316,34.132]){
      const q=g.sub(s*x,2.016)
      for(let t of [-1,1])b.cub(q,t*1.017,.226,0,.137,.456,.372,0x514b49,M.metal)
      for(let j=-2;j<=2;j++)b.cub(q,0,.465,j*.094,2.962,.063,.079,0x825840,M.wood)
      site.block(...q(),2.991,.501,f.a,'prop',.489).belowFlight=true
      for(let k=-1;k<=1;k++)ctx.seats.push({x:q(k*.841)[0],z:q(k*.841)[1],a:q.a,y:.018,trackBench:true})
    }
    const lo=west?8.687:0,hi=47.754
    rail(ctx,g.sub(s*(lo+hi)/2,1.556),hi-lo,base)
    bank.entry.push((west?trackEntry:outerStair)(ctx,g,s,base))
  }
  if(west)rail(ctx,g.sub(0,1.557),12.868,base)
  raceFront(ctx,g,west)
}

export function eastSlogan(ctx,bank){
  const {b,site}=ctx,{f,rear}=bank
  const words='无创新不南邮爱运动邮未来'
  for(let j=0;j<12;j++){
    const x=(Math.floor(j/3)-1.5)*22+(j%3-1)*5.261,y=site.eastPass.crown(x)+1.868
    const g=f.sub(x,rear-1.854)
    for(let s of [-1,1]){
      b.cub(g,.749*s,y-.176,0,.044,1.876,.058,bar,M.metal)
      b.cub(g,0,y+.777*s,0,1.535,.048,.051,bar,M.metal)
    }
    castLetter(b,g,0,y,.152,1.63,1.918,.102,words[j],0xbe2435,0x721926,{size:41,bold:860})
  }
}
