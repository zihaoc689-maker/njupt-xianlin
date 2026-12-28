import {M} from './mesh.js'

// Original seasonal graphics used by the foyer and the activity centre.
// The motifs are the campus gate, a postage cancellation, sound and light.
function print(kind,c,w,h){
  const palettes=[
    ['#153f64','#36a1ad','#a7e3d8','#fbd58c','光影仙林','CAMPUS   /   PHOTO'],
    ['#813752','#d96356','#f9a37b','#fee0ac','青春舞台','THEATRE   /   SHOW'],
    ['#303468','#7369ae','#c2bfef','#fedea5','星海之声','SOUND   /   LIVE'],
    ['#175349','#2f9680','#bddf8f','#fff1b1','春日来信','SPRING   /   POST']
  ]
  const [dark,mid,light,gold,title,caption]=palettes[kind]
  const dot=(x,y,r,col)=>{c.beginPath();c.arc(x,y,r,0,6.284);c.fillStyle=col;c.fill()}
  const band=(x,y,u,v,col)=>{c.fillStyle=col;c.fillRect(x,y,u,v)}
  const label=(text,y,font,color)=>{c.font=font;c.fillStyle=color;c.textAlign='center';c.fillText(text,w*.5,y)}
  band(0,0,w,h,dark)
  const gradient=c.createLinearGradient(0,26,0,h-78)
  gradient.addColorStop(0,dark);gradient.addColorStop(1,mid)
  band(0,0,w,h-68,gradient)
  dot(115,119,72,gold)
  if(kind===0){
    for(let s of [-1,1]){
      const x=102+73*s
      band(x-35,108,70,113,dark);band(x-36,100,72,8,light)
      for(let k=0;k<4;k++)for(let j=0;j<4;j++)band(x-28+k*15,119+j*22,10,14,mid)
      band(x-s*28,104,5,103,light)
    }
    band(57,126,99,8,mid);band(55,123,103,4,light)
    for(let k=0;k<6;k++)band(79+k*9,110,4,7,dark)
  }else if(kind===1){
    for(let s of [-1,1])for(let i=0;i<7;i++){
      c.beginPath();c.moveTo(107+s*i*17,41)
      c.quadraticCurveTo(122+s*i*15,97,107+s*(68+i*7),154)
      c.lineTo(107+s*116,218);c.lineTo(107+s*116,41)
      c.fillStyle=i%2?dark:mid;c.fill()
    }
    for(let k=0;k<4;k++)for(let i=-6;i<=6;i++)dot(102+i*19,158+k*15-8*Math.cos(i),11,[mid,dark,light,dark][k])
  }else if(kind===2){
    dot(115,119,66,dark)
    for(let k=-24;k<=24;k++){
      const n=5+Math.abs(26*Math.sin(.283*k)+16*Math.sin(.497*k))
      band(104+4*k,132-n,2,2*n,k%4?light:gold)
    }
    for(let j=0;j<56;j++)dot(10+(j*57)%194,48+(j*j*41)%101,j%2?1.48:.821,light)
  }else{
    band(29,119,156,88,light)
    c.beginPath();c.moveTo(28,119);c.lineTo(107,183);c.lineTo(185,119);c.fillStyle='#f6eed8';c.fill()
    for(let j=0;j<5;j++)for(let k=0;k<5;k++){
      const a=k*1.257+j*1.11
      dot(44+j*33+8*Math.cos(a),109+18*Math.sin(j*2.6)+8*Math.sin(a),6,j%2?mid:'#f7b4be')
    }
  }
  band(0,201,w,53,dark)
  label('N J U P T    •    X I A N L I N',25,'bold 10px Arial',gold)
  label(title,241,'bold 36px Microsoft YaHei, sans-serif','#fffbef')
  label(caption,269,'bold 14px Arial',light)
  band(59,282,96,1,gold)
  label('南 京 邮 电 大 学',303,'13px Microsoft YaHei, sans-serif','#fff7e0')
}
export function poster(b,f,x,y,z,kind,scale=1){
  const uv=b.atlas.draw('playbill:'+kind,214,318,(...args)=>print(kind,...args))
  const w=1.301*scale,h=1.936*scale
  b.cub(f,x,y,z,w+.169,h+.188,.122,0x323a42,M.metal)
  b.cub(f,x,y,z+.067,w+.066,h+.066,.026,0xecdebf,M.panel)
  b.face(f,x,y,z+.086,w,h,0xffffff,M.sign,1,1,uv)
  b.cub(f,x,y+h/2+.139,z+.054,w+.157,.089,.281,0x564537,M.metal)
  b.cub(f,x,y+h/2+.091,z+.133,w-.147,.032,.087,0xffebc4,M.light)
}
