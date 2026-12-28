import {TAU,lerp,frame,rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {sweep} from './spline.js'
import {kai,gold,trim} from './architecture.js'

const n=6, turn=TAU/n,red=0xaf211f,dark=0x6a191b,paint=0x137572,stone=0xd2cec0
const v=(f,x,h,z)=>{const [u,w]=f(x,z);return [u,h,w]}
const polar=(f,i,q,y)=>v(f,Math.sin((i+.5)*turn)*q,y,Math.cos((i+.5)*turn)*q)
const along=(p,q,t)=>p.map((a,j)=>lerp(a,q[j],t))
function beamDesign(b){
  return b.atlas.draw('painted-beams',630,78,(c,w,h)=>{
    c.fillStyle='#146661';c.fillRect(0,0,w,h)
    c.lineWidth=3;c.strokeStyle='#e9bc54';c.strokeRect(4,4,w-8,h-8)
    c.strokeStyle='#853931';c.lineWidth=2;c.strokeRect(9,9,w-18,h-18)
    const path=(pts,fill)=>{
      c.beginPath();for(let i=0;i<pts.length;i++)c[i?'lineTo':'moveTo'](...pts[i])
      c.closePath();c.fillStyle=fill;c.fill()
      c.strokeStyle='#f8cf7d';c.lineWidth=1.5;c.stroke()
    }
    for(let k=-2;k<=2;k++){
      let x=w*.5+k*124
      path([[x-57,39],[x,13],[x+57,39],[x,65]],k%2?'#126e91':'#244a78')
      path([[x-26,39],[x,19],[x+26,39],[x,59]],k%2?'#b74427':'#b9802b')
      for(let i=0;i<8;i++){
        let a=i*TAU/8
        c.fillStyle=i%2?'#ffe2a4':'#dfb051'
        c.beginPath();c.ellipse(x+Math.cos(a)*10,39+Math.sin(a)*10,7.8,3.4,a,0,TAU);c.fill()
      }
      for(const s of [-1,1])for(let j of [-1,1]){
        c.beginPath();c.moveTo(x+20*s,39+22*j)
        c.quadraticCurveTo(x+63*s,39+14*j,x+53*s,39+13*j)
        c.quadraticCurveTo(x+46*s,39+12*j,x+56*s,39+18*j)
        c.lineWidth=2.3;c.strokeStyle='#ffdcaa';c.stroke()
      }
    }
  })
}
function lattice(b,f){
  for(let y of [0,.417])b.box(0,y,0,3.81,.051,.094,0x98302b,0,M.wood)
  for(let k=0;k<11;k++){
    const x=(k-5)*.336
    b.box(x-.132,.21,0,.028,.404,.037,paint)
    b.box(x+.071,.246,0,.029,.234,.038,0x9db6a2)
    b.box(x-.031,.351,0,.223,.027,.041,0x639da0)
    b.box(x+.135,.133,0,.128,.024,.038,0x67999e)
    b.box(x-.025,.219,0,.059,.056,.047,0xf1cb70)
  }
}
function bracket(b,f){
  for(let i=0;i<3;i++){
    const u=.498+i*.303,y=.156*i
    b.box(0,y,.026,u,.146,.317,i%2?paint:dark,0,M.wood)
    b.box(0,y+.082,.037,.246,.132,u,i%2?red:paint,0,M.wood)
    for(const s of [-1,1]){
      b.box(s*u*.413,y+.064,.036,.186,.14,.382,red,0,M.wood)
      b.box(s*u*.413,y+.154,.052,.221,.049,.411,gold)
    }
  }
  for(const s of [-1,1]){
    b.rod([0,-.338,0],[s*.629,.401,.123],.076,0x892420)
    b.rod([0,-.16,0],[.09,.393,s*.722],.055,0xb03827)
  }
}
export function lantern(b,f){
  b.post(0,0,.291,.592,.019,0x3f3c35,5)
  b.ball(0,0,0,.268,.294,.268,0xd32d19,18,10,M.light)
  for(let i=0;i<10;i++){
    const a=TAU*i/10,points=[]
    for(let j=0;j<=8;j++){
      const h=(.5-j/8)*2.63,r=.27*Math.cos(h)
      points.push([r*Math.sin(a),.294*Math.sin(h),r*Math.cos(a)])
    }
    sweep(b,points,points.map(()=>.0058),0xefab40,M.gold,4)
  }
  for(let s of [-1,1])b.post(0,0,s*.269-.044,s*.269+.044,.108,0xac7024,12)
  b.post(0,0,-.418,-.282,.024,gold,6)
  b.post(0,0,-.646,-.403,.052,red,10,.025,M.canvas)
}
function balusters(b,f){
  b.box(0,.47,0,3.69,.102,.211,stone,0,M.granite)
  b.box(0,1.023,0,3.78,.103,.179,trim,0,M.granite)
  for(let i=-6;i<=6;i++){
    const x=i*.27
    b.post(x,0,.488,.641,.061,stone,8,.041,M.granite)
    b.post(x,0,.634,.931,.041,trim,8,.068,M.granite)
    b.post(x,0,.91,1.021,.073,stone,8,.064,M.granite)
    b.post(x,0,.586,.657,.063,stone,8,.068,M.granite)
  }
  for(let i=-1;i<=1;i++){
    b.box(i*1.519,.184,-.23,.178,.392,.486,0xb1a89a,0,M.slate)
  }
  for(let i=0;i<4;i++)b.box(0,.408,-.108-i*.126,3.481,.087,.117,i%2?0x9a3921:0x8f341e,0,M.wood)
}

// One surface parameterisation for the soffit, the glaze, the lifted corner
// ridges and the rows of semicircular pan tiles. The ridge curves up at the tip.
function roof(i,t,d,lift=0){
  const rad=1.129*(1-t)+.023*t
  const edge=Math.pow(2*Math.abs(d-.5),3.18)
  const up=.093*edge*Math.pow(1-t,3.8)
  const h=.012+.647*Math.pow(t,1.476)+up+lift
  const r=rad+.052*edge*(1-t)**3
  const p=[r*Math.sin((i+.5)*turn),h,r*Math.cos((i+.5)*turn)]
  const q=[r*Math.sin((i+1.5)*turn),h,r*Math.cos((i+1.5)*turn)]
  return along(p,q,d)
}
function roofShell(b,f,ochre){
  const tile=ochre?0xe1a15d:0x526975
  const ridge=ochre?0xad5726:0x424f54
  const line=(i,d,lift)=>Array.from({length:16},(_,k)=>roof(i,k/15,d,lift))
  for(let i=0;i<n;i++){
    for(let j=0;j<15;j++){
      const p=j/15,q=(j+1)/15
      for(let k=0;k<12;k++){
        const s=k/12,t=(k+1)/12
        b.quad(roof(i,p,s),roof(i,p,t),roof(i,q,t),roof(i,q,s),tile,M.ceramic,[s*21,j,t*21,j,t*21,j+1,s*21,j+1])
        b.quad(roof(i,p,s,-.039),roof(i,q,s,-.039),roof(i,q,t,-.039),roof(i,p,t,-.039),0x712519,M.wood)
      }
    }
    const points=line(i,0,.014)
    sweep(b,points,points.map((p,j)=>.027-j*.00065),ridge,M.panel,9)
    for(let k=0;k<16;k++){
      const s=k/16,t=(k+1)/16
      b.quad(roof(i,0,s,-.04),roof(i,0,t,-.04),roof(i,0,t),roof(i,0,s),ridge,M.wood)
      b.rod(roof(i,0,s,-.033),roof(i,0,t,-.033),.01,0xd5893a,7)
    }
    const a=roof(i,.163,0,.023),p=roof(i,.074,0,.028),q=roof(i,0,0,.026)
    const tip=[q[0]*1.045,q[1]+.078,q[2]*1.045]
    sweep(b,[a,p,q,tip],[.031,.029,.024,.004],0xaa4824,M.panel,8)
  }
  b.post(0,0,.597,.679,.062,ridge,20,.051)
  for(let i=0;i<5;i++)b.post(0,0,.647+i*.028,.683+i*.028,.045-i*.003,i%2?0xc53523:0xb82a1c,18,.05-i*.003)
  b.post(0,0,.786,.804,.038,0xc22a1c,18,.043)
  b.ball(0,.812,0,.026,.032,.026,0xd49944,12,7,M.gold)
}
function tileRows(b,f,ochre){
  const rand=rng(274)
  for(let i=0;i<n;i++){
    for(let k=1;k<21;k++){
      const d=k/21
      const c=ochre?(rand()>.5?0xf3b86e:0xf5ac57):(rand()>.5?0x788994:0x687d8a)
      const points=Array.from({length:13},(_,j)=>roof(i,j/13,d,.003))
      sweep(b,points,points.map((p,j)=>.0122*(1-j*.059)),c,M.ceramic,6)
      const tip=roof(i,0,d,.001)
      b.ball(...tip,.014,.017,.014,c,7,4,M.panel)
      if(k%2===1){
        const a=roof(i,.797,d,-.048),p=roof(i,.302,d,-.06),q=roof(i,0,d,-.049)
        sweep(b,[a,p,q],[.016,.018,.015],0x863324,M.wood,6)
        b.ball(...q,.014,.014,.014,0xe4bb59,6,4)
      }
    }
  }
}
export function pavilion(ctx,f,r,y=0,name='八七亭'){
  const {site,b}=ctx, H=r*.835,ochre=name==='三好亭'||name==='八七亭'
  const size=r/4.71
  for(const [lo,hi,a,c] of [[-.477,.043,1.031,0xa19b90],[.047,.146,1,stone],[.143,.254,.931,trim]]){
    b.post(f.x,f.z,y+lo,y+hi,r*a,c,36,r*a,M.slate)
  }
  site.platform(f.x,f.z,r*1.23,r*1.89,f.a,y+.255)
  site.platform(f.x,f.z,r*1.84,r*1.25,f.a,y+.255)
  place(ctx,'pagoda:roof:'+ochre,f,y+H,(b,f)=>roofShell(b,f,ochre),392,r,r,r)
  place(ctx,'pagoda:tiles:'+ochre,f,y+H,(b,f)=>tileRows(b,f,ochre),111,r,r,r)
  for(let i=0;i<n;i++){
    const a=(i+.5)*turn,mid=a+turn/2
    const p=polar(f,i,r*.797,y),col=frame(p[0],p[2],a+f.a)
    b.post(col.x,col.z,y+.24,y+H,r*.038,red,20,r*.036,M.panel)
    for(const [lo,hi,rad,c] of [[.246,.337,.069,stone],[.332,.527,.058,trim],[.521,.592,.056,stone],[.592,.636,.041,dark],[H-.97,H-.9,.041,gold],[H-.819,H-.74,.041,paint]]){
      b.post(col.x,col.z,y+lo,y+hi,r*rad,c,16,r*rad,c===stone?M.granite:M.panel)
    }
    place(ctx,'pavilion:bracket',col,y+H-.617,bracket,111,size,size,size)
    site.pole(col.x,col.z,.213,'column',y+H)
    const seg=f.sub(Math.sin(mid)*r*.692,Math.cos(mid)*r*.692,mid)
    b.cub(seg,0,y+H-.464,0,r*.835,.477,.291,red,M.wood)
    b.cub(seg,0,y+H-.216,.014,r*.878,.112,.364,0x943523,M.wood)
    b.cub(seg,0,y+H-.672,0,r*.817,.056,.332,gold)
    for(let back of [0,Math.PI])b.face(seg.sub(0,0,back),0,y+H-.443,.151,r*.732,.342,trim,M.sign,1,1,beamDesign(b))
    place(ctx,'painted-lattice',seg,y+H-1.078,lattice,96,size,1,1)
    if(i%3!==2){
      place(ctx,'balusters',seg,y+.243,balusters,135,size,1,1)
      site.block(seg.x,seg.z,r*.8,.47,seg.a,'rail',y+1.314)
      const [x,z]=seg(0,-.339)
      ctx.seats.push({x,z,y:y+.239,a:seg.a+Math.PI})
    }else{
      b.cub(seg,0,y+H-.657,.22,2.107,.834,.158,0xc8994c,M.wood)
      b.cub(seg,0,y+H-.656,.291,2.026,.741,.082,0x16443e,M.panel)
      b.label(seg,0,y+H-.641,.348,1.762,.661,name,gold,{font:kai,size:85})
      for(let s of [-1,1])place(ctx,'lantern',seg.sub(s*r*.298,.255),y+H-1.23,lantern,97,.84,.857,.84)
    }
    b.rod(polar(f,i,r*.76,y+H-.411),polar(f,i,r*1.125,y+H+.244),.094,dark,9)
  }
  b.post(f.x,f.z,y+H-.236,y+H+.52,.334,dark,12)
  b.post(f.x,f.z,y+H-.319,y+H-.227,.374,0xf8d6aa,16,.374,M.light)
  site.lights.push({x:f.x,z:f.z,y:y+H-.348,r:8.23})
  site.reserve(f.x,f.z,r*2.05,r*2.05,f.a)
}
