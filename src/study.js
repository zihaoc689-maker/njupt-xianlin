import {rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'

const ivory=0xf6efda,steel=0x435359,rim=0xb4c2bf,ink=0x244257,brass=0xd3af68
const categories=[
  ['计算机网络','数据结构','操作系统','图形学','程序设计','机器视觉'],
  ['通信原理','数字电路','信号与系统','光纤通信','电磁场','信息论'],
  ['汉字学','古汉语','训诂学','大学英语','语言学','现代汉语'],
  ['高等数学','线性代数','复变函数','光学','力学','量子物理'],
  ['唐诗三百首','论语','诗经','世说新语','古文观止','楚辞'],
  ['六朝史','史记','后汉书','江南通史','中国地理','南京史话']
]
const palette=['#225068','#b39161','#576d6a','#a94837','#496752','#725547','#4c5e70','#8c7147','#316079','#895347','#215e61','#526388']
function spine(atlas,index,type){
  const title=categories[type][index%6]
  return atlas.draw('spine:'+title+':'+(index>=6),32,162,(c,w,h)=>{
    const col=palette[(index+type*5)%palette.length],reverse=(index+type)%3===1
    const fg=reverse?col:'#fff1d4',bg=reverse?'#e2d7bf':col
    c.fillStyle=bg;c.fillRect(0,0,w,h)
    c.fillStyle=fg;c.fillRect(3,6,w-6,1)
    c.fillRect(2,9,w-4,1.46)
    c.textAlign='center';c.font='bold 15px Microsoft YaHei, serif'
    ;[...title].forEach((v,j)=>c.fillText(v,16,31+17*j))
    c.fillRect(3,114,26,2);c.fillRect(3,153,26,2)
    c.fillStyle='#faf4db';c.fillRect(1,120,30,24)
    c.fillStyle='#344858';c.font='bold 10px Arial'
    c.fillText(['TP','TN','H','O','I','K'][type],16,130)
    c.fillText(''+(172+index*8),16,141)
    for(let i=0;i<3;i++){c.fillStyle='rgba(0,0,0,'+(.06+.045*i)+')';c.fillRect(w-3+i,0,1,h)}
    c.fillStyle='#ffffff37';c.fillRect(1,0,2,h)
  })
}
export function volumes(ctx,f,y,type){
  place(ctx,'library-collection:'+type,f,y,(b,q)=>{
    const r=rng(2103+type)
    for(let k=0;k<5;k++){
      const base=.113+k*.456
      for(let m=0;m<3;m++){
        const start=(m-1.5)*1.253
        let u=start+.03,id=0
        while(u<start+1.166){
          const w=r(.028,.075),h=r(.226,.352),d=r(.477,.558)
          const uv=spine(b.atlas,Math.floor(r(0,12)),type)
          const x=u+w/2
          b.box(x,base+h*.5,0,w,h,d,ivory,0,M.canvas)
          for(let v of [-1,1]){
            const a=q.sub(x,v*(d*.5+.0021),v<0?Math.PI:0)
            b.face(a,0,base+h*.5,0,w+.001,h+.001,0xffffff,M.sign,1,1,uv)
          }
          u+=w+.003
          if(++id%11===0)u+=.021
          if(id===11&&r()<.161)break
        }
      }
    }
    for(const x of [-.627,.627])b.box(x,1.217,0,.048,2.252,.59,0x896344,0,M.wood)
    for(let s of [-1,1]){
      for(let k=0;k<5;k++){
        b.box(0,.057+k*.456,s*.304,3.92,.023,.02,0x7a533d,0,M.wood)
        b.box(0,.094+k*.456,s*.307,3.92,.011,.015,brass,0,M.metal)
      }
      b.box(0,2.307,.269*s,3.792,.041,.024,0xffe3ab,0,M.light)
    }
  },51)
}
function terminal(c,w,h){
  c.fillStyle='#1d5367';c.fillRect(0,0,w,h)
  c.fillStyle='#fff3cf';c.font='bold 18px Microsoft YaHei, sans-serif';c.fillText('智能存包柜',17,31)
  for(let i=0;i<2;i++){
    c.fillStyle=i?'#32a590':'#327ea0'
    c.fillRect(17+i*78,47,72,48)
    c.fillStyle='#fffff2';c.fillText(i?'取包':'存包',36+i*78,78)
  }
  c.fillStyle='#bfe3cf';c.fillRect(19,107,146,2)
}
export function lockers(ctx,f,y){
  const n=14,step=.432,w=step*n
  ctx.site.block(...f(),w,.571,f.a,'prop',y+2.146)
  place(ctx,'reading-lockers',f,y,(b,q)=>{
    b.box(0,1.087,0,w,2.071,.546,0x394242,0,M.panel)
    b.box(0,.044,0,w-.12,.088,.432,0x303838)
    b.box(0,2.139,0,w+.036,.043,.558,steel,0,M.metal)
    for(let i=0;i<n;i++){
      const x=(i-(n-1)/2)*step
      for(let j=0;j<5;j++){
        const h=.31+.403*j
        b.box(x,h,.277,.412,.393,.034,0xeceadd,0,M.panel)
        if(i===1&&j===3){
          b.box(x,h,.299,.36,.258,.018,steel)
          const uv=b.atlas.draw('locker-screen',184,124,terminal)
          b.face(q,x,h,.312,.333,.226,0xffffff,M.sign,1,1,uv)
        }else if(i===1&&j===4){
          b.label(q,x,h,.304,.325,.122,'存包柜',0xa24732,{size:33})
        }else{
          const side=i%2?1:-1
          b.box(x+.173*side,h,.301,.023,.139,.018,rim,0,M.metal)
          b.box(x+.13*side,h+.153,.297,.104,.043,.007,0xd2d7cf)
          b.box(x+.13*side,h+.151,.302,.07,.008,.006,0x667679)
          b.box(x-.187*side,h+.172,.301,.014,.016,.01,(i*3+j)%9?0x77b39a:0xe3b373,0,M.light)
        }
      }
    }
  },73)
}

function catalogue(c,w,h){
  c.fillStyle='#edf1f1';c.fillRect(0,0,w,h)
  c.fillStyle='#225348';c.fillRect(0,0,w,41)
  c.fillStyle='#ffffff';c.font='bold 14px Microsoft YaHei';c.fillText('南邮图书馆    /    馆藏检索',12,26)
  c.fillStyle='#aec5bf';c.fillRect(15,62,w-30,31)
  c.fillStyle='#ffffff';c.fillRect(17,64,w-99,27)
  c.fillStyle='#214e53';c.font='13px Microsoft YaHei';c.fillText('通信原理',27,83);c.fillText('检 索',w-66,83)
  for(let i=0;i<4;i++){
    c.fillStyle=i%2?'#d2e3df':'#e4e5de';c.fillRect(15,103+19*i,w-30,17)
    c.fillStyle='#456566';c.fillRect(22,110+19*i,62+(7*i)%13,3)
    c.fillRect(116,110+19*i,44,3);c.fillRect(243,110+19*i,43,3)
  }
}
export function laptop(ctx,f,y){
  place(ctx,'catalogue-computer',f,y,(b,q)=>{
    b.box(0,.014,0,.387,.025,.268,0x969a98,0,M.metal)
    b.box(0,.026,-.044,.359,.008,.148,steel,0,M.matte)
    b.box(0,.029,.082,.107,.009,.068,rim,0,M.panel)
    for(let x=-6;x<=6;x++)for(let z=-2;z<=2;z++)
      b.box(x*.027,.033,z*.028-.042,.023,.009,.021,0x7e898e,0,M.panel)
    b.box(0,.144,-.126,.388,.247,.018,0x86918e,0,M.metal)
    b.box(0,.149,-.115,.381,.231,.006,0x1c262f)
    b.face(q,0,.15,-.11,.361,.206,0xffffff,M.sign,1,1,b.atlas.draw('catalogue',320,182,catalogue))
    b.box(0,.142,-.137,.056,.015,.008,rim,0,M.metal)
    b.rod([-.188,.033,-.115],[.188,.033,-.115],.009,ironColor,6,.009,M.metal)
  },41)
}
const ironColor=0x626b6c
export function opened(ctx,f,y,kind=0){
  place(ctx,'textbook:'+kind,f,y,(b,q)=>{
    const r=rng(306+kind)
    b.box(0,.011,0,.433,.022,.284,kind?0x8f5246:ink,0,M.canvas)
    for(let s of [-1,1]){
      b.box(s*.108,.031,0,.205,.027,.273,ivory)
      const uv=b.atlas.draw('page:'+s+':'+kind,126,164,(c,w,h)=>{
        c.fillStyle='#f9f3e8';c.fillRect(0,0,w,h)
        c.fillStyle='#235364';c.fillRect(12,13,43,6)
        for(let i=0;i<20;i++){
          if(s===1&&i<8&&i>1){
            c.fillStyle='#c1ddd9';c.fillRect(13,27+i*6,98,5)
            continue
          }
          c.fillStyle=i===12?'#285479':'#707475';c.fillRect(13,27+i*6,i%6?r(86,97):64,2)
        }
        if(s===1){
          c.strokeStyle='#135675';c.lineWidth=1.5;c.beginPath()
          for(let j=0;j<95;j++)c.lineTo(15+j,56+11*Math.sin(j*.236))
          c.stroke()
        }
        c.fillRect(s===1?104:11,153,8,2)
      })
      b.floor(s*.108,.045,0,.203,.273,0xffffff,0,M.sign,uv)
    }
    b.box(0,.038,.09,.006,.007,.171,0xb35335)
    for(const [a,z,t,c] of [[.238,.088,-.207,ink],[.262,-.042,-.207,brass]]){
      b.box(a,.007,z,.01,.01,z<0?.027:.121,c,t,M.metal)
    }
  },45)
}
