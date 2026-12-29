import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'

const green=0x255044,trim=0x39645a,zinc=0x98a19e,chalk=0xdeddd5

function net(b,f){
  for(const side of [-1,1]){
    const x=5.014*side
    b.post(x,0,0,2.678,.059,0x3d5c99,11,.049,M.paint)
    b.post(x,0,.005,.109,.115,zinc,10,.1,M.metal)
    b.post(x,0,2.661,2.719,.062,zinc,9,.037,M.metal)
    for(const y of [1.458,2.444]){
      b.post(x,0,y-.042,y+.032,.071,0x293b57,10,.067,M.metal)
      b.rod([x,y,0],[4.66*side,y-.041,0],.009,chalk,5)
    }
    b.cub(f,x,1.316,.067,.12,.138,.09,0x38538e,M.metal)
    b.rod([x,1.306,.118],[x-.112,1.215,.118],.019,zinc,6)
    b.rod([x-.112,1.215,.118],[x-.112,1.215,.21],.022,0x404354,6)
    b.cub(f,4.642*side,1.885,0,.052,1.024,.027,chalk,M.canvas)
    for(let j=0;j<9;j++)b.post(4.571*side,0,2.376+j*.091,2.467+j*.091,.011,j%2?0xca494a:chalk,6)
  }
  for(let i=0;i<12;i++){
    const x=k=>9.298*(k/12-.5)
    const p=(k,y)=>point(f,x(k),y+.072*(x(k)/4.65)**2,0)
    for(let [y,h,c,m] of [[1.335,.037,chalk,M.canvas],[1.369,.933,0x495255,M.wire],[2.299,.065,chalk,M.canvas]]){
      b.quad(p(i,y),p(i+1,y),p(i+1,y+h),p(i,y+h),c,m,[0,0,8,0,8,10,0,10])
    }
  }
}

export function volleyball(ctx,f){
  const {site,b}=ctx,w=14,d=27.55
  site.reserve(...f(),w,d,f.a)
  site.platform(...f(),w,d,f.a,.022)
  site.tracks.push({f,w,d,type:'volleyball',south:true})
  const paint=(x,z,w,d,c=0xe7e1c8,h=.031,m=M.stripe)=>{
    const [u,v]=f(x,z)
    b.floor(u,h,v,w,d,c,f.a,m)
  }
  paint(0,0,w,d,0x6b9083,.012,M.track)
  paint(0,0,9,18,0x95747d,.018,M.track)
  paint(0,0,9,.055)
  for(const s of [-1,1]){
    paint(4.5*s,0,.057,18.04)
    paint(0,9*s,9,.055)
    paint(0,3*s,9,.055)
    for(const t of [-1,1]){
      paint(s*4.5,t*9.295,.055,.156)
      for(let i=0;i<4;i++)paint((4.7+i*.302)*s,3*t,.145,.055)
    }
  }
  place(ctx,'track:volleyball-net',f,.023,net,160)
  site.block(...f(),10.212,.084,f.a,'rail',2.746)
}

export function chainLink(b,f,x,y,z,w,h){
  // The fence is woven diagonally. Shear the wire texture itself so that
  // its diamond cells have the same pitch on short leaves and full panels.
  const u=w*11.15,v=h*11.15
  b.face(f,x,y,z,w,h,green,M.wire,1,1,[0,0,u,-u,u+v,v-u,v,v])
}
function lamp(b,g){
  b.post(0,0,3.19,5.48,.052,green,9,.043,M.metal)
  b.rod([0,5.394,0],[0,5.394,.71],.038,green,7)
  b.rod([0,5.023,0],[0,5.395,.33],.029,trim,7)
  b.post(0,.633,5.178,5.417,.047,zinc,9)
  // The rectangular shades tilt down and into the court.
  const p=(x,y,z)=>[x,5.085+y*.784+z*.621,.703-y*.621+z*.784]
  const frame=(w,h,t)=>[p(-w,-h,t),p(w,-h,t),p(w,h,t),p(-w,h,t)]
  const a=frame(.173,.147,-.136),d=frame(.222,.196,.113)
  for(let j=0;j<4;j++)b.quad(a[j],a[(j+1)%4],d[(j+1)%4],d[j],zinc,M.metal)
  b.quad(...a,0x5c6563,M.metal)
  b.quad(...d,0x4b564f,M.paint)
  b.quad(...frame(.197,.17,.118),0xffedc9,M.light)
}

export function singleCourtLamp(ctx,g,base){
  place(ctx,'track:down-light',g,base,lamp,186)
  const [x,z]=g(0,3.94)
  ctx.site.lights.push({x,z,r:10.267,lenses:[point(g,0,base+5.107,.838)]})
}

function notice(b,f,volley){
  const plate=b.atlas.draw(volley?'volley-regulations':'tennis-regulations',195,296,(c,w,h)=>{
    c.fillStyle='#e0ddcd';c.fillRect(0,0,w,h)
    c.fillStyle='#649a9e';c.fillRect(0,0,w,40)
    c.fillStyle='#fff';c.textAlign='center';c.font='bold 15px Microsoft YaHei'
    c.fillText((volley?'排球场':'网球场')+'管理须知',w*.5,26)
    c.fillStyle='#48524d';c.font='10px Microsoft YaHei'
    const list=['一、请遵守运动场地管理规定','二、请穿运动鞋进入场地','三、爱护运动器材和地面设施','四、禁止车辆进入球场','五、自觉保持场地整洁','六、运动时请注意安全']
    for(let j=0;j<list.length;j++){
      c.fillText(list[j],w*.5,62+34*j)
      for(let k=0;k<2;k++)for(let i=0;i<27-(k+j)%6;i++)c.fillRect(21+5.7*i,69+34*j+k*6,4.1,2)
    }
    c.fillText('南京邮电大学',w*.65,282)
  })
  b.cub(f,0,1.428,0,.982,1.457,.039,0xb9b5a6,M.metal)
  b.face(f,0,1.428,.022,.957,1.422,0xffffff,M.sign,1,1,plate)
  for(let s of [-1,1])for(let y of [.776,2.084])b.cub(f,s*.421,y,.029,.027,.029,.018,zinc,M.metal)
}

function warning(b,f){
  const sign=b.atlas.draw('track:no-wheels',248,167,(c,w,h)=>{
    c.fillStyle='#119ac4';c.fillRect(0,0,w,h)
    c.fillStyle='#fffef3';c.textAlign='center';c.font='bold 20px Microsoft YaHei'
    ;['禁止非机动车、滑行车','进入运动场地，如有损坏，','照价赔偿！'].forEach((s,i)=>c.fillText(s,w/2,39+39*i,w-18))
    c.font='13px Microsoft YaHei';c.fillText('体育部',w-43,h-13)
  })
  b.cub(f,0,1.882,0,.871,.604,.031,0x38778c,M.metal)
  b.face(f,0,1.882,.019,.864,.589,0xffffff,M.sign,1,1,sign)
}

export function courtDoor(ctx,g,y,volley){
  const {site,b}=ctx
  // The two hinged leaves sit inside the enclosure. A straight approach
  // between them is left free all the way to the service area.
  for(const s of [-1,1]){
    const pivot=g.sub(1.819*s,0)
    const leaf=pivot.sub(0,0,-s*(volley?(s>0?.984:1.921):1.51)).sub(-.85*s,0)
    for(const x of [-.851,.851])b.cub(leaf,x,y+1.136,0,.052,2.163,.055,green,M.metal)
    for(const h of [.067,1.163,2.226])b.cub(leaf,0,y+h,0,1.736,.053,.054,trim,M.metal)
    chainLink(b,leaf,0,y+1.131,0,1.686,2.136)
    for(const h of [.208,1.913]){
      b.post(...pivot(),y+h-.062,y+h+.064,.071,zinc,9)
      b.cub(leaf,.681*s,y+h,0,.35,.062,.084,green,M.metal)
    }
    b.cub(leaf,-.771*s,y+1.064,.036,.203,.089,.039,0x858978,M.metal)
    site.block(...leaf(),1.748,.089,leaf.a,'rail',y+2.26)
    if(s<0)place(ctx,'track:bike-warning',leaf.sub(-.358,0),y,warning,75)
  }
  const p=g.sub(3.486,.076)
  place(ctx,volley?'track:volley-notice':'track:tennis-notice',p,y,(b,t)=>notice(b,t,volley),96)
  site.ballGates.push(g.sub(0,0,Math.PI))
}
