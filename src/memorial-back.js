import {rng} from './math.js'
import {M} from './mesh.js'
import {point} from './route-facade.js'

// The two faces share an envelope. The west face is planar, raked
// slightly backwards. Its joints and inscription follow that same plane.
export function inscription({b},f,base){
  const p=(u,h,t=.008)=>point(f,6.71-u+.881*h/2.947-.37,base+.263+h,-.981-.11*h/2.947-t)
  const slab=(x,y,w,h,t,c,m=M.granite,uv)=>b.quad(p(x,y,t),p(x+w,y,t),p(x+w,y+h,t),p(x,y+h,t),c,m,uv)
  slab(-.044,-.025,13.51,2.989,.009,0xc7ab97,M.marble)
  const rand=rng(194205)
  for(let i=0;i<12;i++)for(let j=0;j<4;j++){
    slab(.248+i*1.079,.062+j*.671,1.075,.667,.016,
      [0x805444,0x845746,0x805245,0x825443][Math.floor(rand(0,4))],M.granite)
  }
  slab(.046,2.756,13.389,.178,.022,0xdcc6ac,M.marble)
  slab(.198,.038,12.999,.043,.026,0xe7ceb0)
  const heading=b.atlas.text('信达天下',{font:'KaiTi, STKaiti, serif',fg:'#f4d693',size:54,space:.54})
  slab(5.379,2.218,2.668,.442,.031,0xffeebb,M.sign,heading)
  // Only the title is legible in the overview. Represent the density of
  // the two groups of incised panels with an abstract gilded tessellation.
  const detail=b.atlas.draw('memorial-gold',422,118,(c,w,h)=>{
    for(let j=0;j<8;j++){
      for(let i=0;i<54-(j%2===0?1:6);i++){
        if(rand()<.21)continue
        c.fillStyle=rand()<.44?'#d4a467':'#dfbe82'
        let x=i*w/54,y=j*h/8+1
        for(let k=0;k<4;k++){
          let d=rand()<.52
          c.fillRect(x+rand(0,d?2:5),y+rand(0,d?8:4),d?rand(2,5):1.1,d?1.21:rand(3,6))
        }
      }
    }
  })
  for(let i=0;i<4;i++){
    const x=1.259+i*2.821
    slab(x,.351,.024,1.77,.029,0xddbb77,M.gold)
    slab(x+.076,.357,2.568,1.791,.036,0xf7e2c1,M.sign,detail)
    if(i===1)slab(6.628,.366,.019,1.704,.029,0xe3c287,M.gold)
  }
  for(let s of [-1,1]){
    let u=s*4.268
    b.cub(f,u,base+.037,-1.622,.259,.08,.196,0x464449,M.metal)
    b.cub(f,u,base+.113,-1.614,.399,.118,.182,0xabaea6,M.metal)
    b.cub(f,u,base+.178,-1.614,.372,.029,.143,0xfff4d5,M.light)
    b.cub(f,u,base+.145,-1.693,.436,.169,.037,0x626461,M.metal)
  }
}
