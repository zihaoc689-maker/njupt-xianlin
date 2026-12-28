import {M} from './mesh.js'
import {TAU} from './math.js'
import {point} from './route-facade.js'

export function paintDome(b,g,y,j,size=1){
  const uv=b.atlas.draw('ground-art-'+j%4,116,100,(c,w,h)=>{
    c.lineWidth=4;c.lineJoin='round';c.strokeStyle='#443731'
    function dot(x,y,r,t){
      c.fillStyle=t;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
    }
    if(j%4===0){
      for(let i=0;i<8;i++)dot(w/2+22*Math.cos(i*TAU/8),h/2+22*Math.sin(i*TAU/8),14,'#fff7cc')
      dot(w/2,h/2,19,'#ffc538')
    }else if(j%4===1){
      c.fillStyle='#407d47'
      c.fillRect(55,22,6,71)
      for(let i=0;i<8;i++)dot(58+24*Math.cos(i*TAU/8),37+14*Math.sin(i*TAU/8),12,i%3?'#84b141':'#97c950')
      dot(57,38,19,'#a5cd47')
      return
    }else if(j%4===2){
      c.fillStyle='#ffedcf';c.beginPath()
      for(let k=0;k<10;k++){
        const r=k%2?25:46
        c.lineTo(58+Math.sin(k*Math.PI/5)*r,50-Math.cos(k*Math.PI/5)*r)
      }
      c.fill()
    }else{
      for(let x of [31,85])dot(x,27,13,'#383740')
      dot(58,55,36,'#fffaee')
      for(let x of [42,74])dot(x,53,12,'#524948')
    }
    for(let x of [43,73]){dot(x,51,5,'#362d2d');dot(x+1,49,2,'white')}
    c.beginPath();c.moveTo(50,60);c.quadraticCurveTo(58,69,66,60);c.stroke()
  })
  const n=12,p=(a,d)=>{
    const k=a*1.764-.882,t=d*1.624-.572
    return point(g,.289*size*Math.cos(t)*Math.sin(k),y+.287*size*Math.sin(t),.289*size*Math.cos(k)*Math.cos(t))
  }
  b.near(40,()=>{
    for(let i=0;i<n;i++)for(let k=0;k<8;k++){
      const v=i/n,t=(i+1)/n,a=k/8,d=a+.125
      const u=s=>uv[0]+s*(uv[2]-uv[0]),w=s=>uv[1]+s*(uv[5]-uv[1])
      b.quad(p(v,a),p(t,a),p(t,d),p(v,d),0xfff6ee,M.sign,[u(v),w(a),u(t),w(a),u(t),w(d),u(v),w(d)])
    }
  })
}
