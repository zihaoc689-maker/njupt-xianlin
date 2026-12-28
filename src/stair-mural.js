import {M} from './mesh.js'
import {rng,lerp} from './math.js'

function painting(b){
  return b.atlas.draw('rainbow-stair',1080,540,(c,w,h)=>{
    const sky=c.createLinearGradient(0,0,0,h)
    sky.addColorStop(0,'#5faee9');sky.addColorStop(.53,'#65b7e8');sky.addColorStop(1,'#70c1ea')
    c.fillStyle=sky;c.fillRect(0,0,w,h)
    function cloud(x,y,s){
      c.save();c.translate(x*w,y*h);c.scale(s,s)
      c.fillStyle='#fffef3e9'
      c.beginPath()
      c.moveTo(-98,16)
      c.bezierCurveTo(-84,-13,-65,-2,-51,-14)
      c.bezierCurveTo(-10,-73,31,-47,44,-19)
      c.bezierCurveTo(71,-32,79,5,103,14)
      c.bezierCurveTo(41,29,4,19,-6,22)
      c.bezierCurveTo(-51,30,-82,22,-98,16)
      c.fill();c.restore()
    }
    cloud(.162,.184,.91);cloud(.276,.143,.68);cloud(.976,.538,1.09)
    cloud(.93,.134,.36);cloud(.065,.568,.81);cloud(.736,.436,.511)
    const boundary=(t,i)=>{
      const centre=.5+.194*Math.exp(-Math.pow(t/.121,2))+.006*Math.sin(t*17)
      const width=.126+.856*t**1.61-.052*Math.sin(t*5.611)
      return w*(centre+(i/7-.5)*width-.046*t)
    }
    const colors=['#cb4a42','#ffe4bd','#ffee68','#66d7ad','#51b7e8','#92a9ef','#853d94']
    for(let i=0;i<7;i++){
      c.fillStyle=colors[i];c.beginPath()
      for(let k=0;k<=h;k++)c.lineTo(boundary(k/h,i)-1,k)
      for(let k=h;k>=0;k--)c.lineTo(boundary(k/h,i+1)+1,k)
      c.closePath();c.fill()
    }
    function dove(x,y,s,a){
      c.save();c.translate(w*x,h*y);c.scale(s,s);c.rotate(a)
      c.fillStyle='#fffcf0'
      c.beginPath();c.moveTo(-21,1)
      c.lineTo(-43,-13);c.lineTo(-38,-3);c.lineTo(-46,5);c.lineTo(-15,6)
      c.bezierCurveTo(8,18,21,2,33,-1)
      c.lineTo(44,-5);c.lineTo(35,-8)
      c.bezierCurveTo(31,-16,23,-12,16,-8)
      c.bezierCurveTo(7,-28,1,-25,-15,-43)
      c.quadraticCurveTo(-19,-20,-7,-7)
      c.bezierCurveTo(-18,-17,-36,-16,-42,-34)
      c.quadraticCurveTo(-42,-12,-21,1)
      c.fill()
      c.fillStyle='#60605a';c.beginPath();c.arc(30,-8,1.3,0,6.29);c.fill();c.restore()
    }
    dove(.054,.694,.39,-.46);dove(.113,.654,.343,.02);dove(.185,.584,.409,-.24)
    dove(.239,.493,.572,-.18);dove(.273,.465,.427,.181)
    dove(.309,.407,.82,.26);dove(.366,.287,.62,-.033);dove(.494,.234,1.11,.17);dove(.56,.198,.61,-.24)
    const r=rng(98312)
    c.fillStyle='#e5e7dc36'
    for(let i=0;i<7800;i++)c.fillRect(r(0,w),r(0,h),r(.31,2.95),r(.26,1.13))
  })
}

export function muralStep(b,f,w,h,n,d,base,i,z,uv=painting(b)){
  const top=base+h*(i+1)/n
  const v=t=>lerp(uv[1],uv[5],(i+t)/n)
  const band=(a,t)=>[uv[0],v(a),uv[2],v(a),uv[2],v(t),uv[0],v(t)]
  b.face(f,0,top-h/(2*n),z+.5*d/n+.007,w-.09,h/n,0xe7e7e7,M.mural,1,1,band(0,.82))
  const [x0,z0]=f(0,z)
  b.floor(x0,top+.003,z0,w-.109,d/n-.004,0xe9e9e9,f.a,M.mural,band(.82,1))
  // Keep a thin unpainted nosing and non-slip grooves at the front of each tread.
  b.cub(f,0,top-.003,z+.5*d/n,w-.034,.013,.021,0xe0d7cc,M.panel)
  b.near(60,()=>{
    for(let k=0;k<2;k++)b.cub(f,0,top+.006,z+.5*d/n-.046-k*.023,w-.139,.005,.008,0x62747c)
  })
}
