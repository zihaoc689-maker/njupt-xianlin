import {M} from './mesh.js'
import {lit} from './shop-graphics.js'
import {point,alloy,whiteTile} from './route-facade.js'

const ruby=0xd22924,cream=0xfff5db,ink=0x393431

// The three light boxes, the strip under the sign and the outside
// advertising case have different viewing angles along the arcade.
function board(b,vertical){
  const w=vertical?183:455,h=vertical?366:141
  return b.atlas.draw('mei-iced-drink:'+vertical,w,h,c=>{
    const bg=c.createLinearGradient(0,0,w*.45,h)
    bg.addColorStop(0,'#fff5d7');bg.addColorStop(.52,'#fffcf4');bg.addColorStop(1,'#efa55c')
    c.fillStyle=bg;c.fillRect(0,0,w,h)
    const circle=(x,y,r,color)=>{
      c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*Math.PI);c.fill()
    }
    const drink=(x,y,s,i)=>{
      c.save();c.translate(x,y);c.rotate(i%2?.083:-.064);c.scale(s,s)
      c.fillStyle='#ffffff';c.fillRect(-34,-77,67,11)
      c.fillStyle=['#dc7541','#efa529','#d7ac8e','#cd684c'][i]
      c.beginPath();c.moveTo(-30,-65);c.lineTo(31,-65);c.lineTo(23,18);c.lineTo(-22,18)
      c.closePath();c.fill()
      for(let j=0;j<12;j++)circle(17*Math.sin(4.3*j),15-2*j,3.4,i%2?'#ffdb6a':'#653521')
      for(let j=0;j<5;j++)circle(Math.sin(j*6)*16,-58+4*j,6,'#fee4aa')
      c.fillStyle='#eff6ff';c.fillRect(-25,-43,51,19)
      c.fillStyle='#c93d26';c.font='bold 10px Microsoft YaHei'
      c.fillText('蜜雪冰城',0,-30);c.restore()
    }
    c.textAlign='center'
    if(vertical){
      c.font='bold 25px Microsoft YaHei';c.fillStyle='#873819'
      c.fillText('蜜 雪 冰 城',91,39)
      c.font='15px Microsoft YaHei';c.fillText('冰淇淋与茶',91,64)
      circle(34,112,26,'#efb824');circle(34,112,22,'#fde799')
      circle(149,247,20,'#fbdb46');circle(149,247,17,'#fff8aa')
      drink(61,214,1.28,1);drink(119,244,1.546,2)
      for(let j=0;j<6;j++)circle(68+j*9,282+j%2*5,7,'#a24527')
      c.fillStyle='#ab461e';c.font='bold 15px Microsoft YaHei'
      c.fillText('现 制 鲜 饮',91,339)
    }else{
      for(let j=0;j<4;j++){
        const x=59+112*j
        if(j){c.fillStyle='#d9be97';c.fillRect(x-56,3,1,h-6)}
        drink(x,83,.893,j)
        c.font='bold 17px Microsoft YaHei';c.fillStyle='#ad331c'
        c.fillText(['冰鲜柠檬水','鲜橙果茶','珍珠奶茶','红茶拿铁'][j],x,121)
      }
    }
  })
}

export function teaWindow(b,f){
  const menu=board(b,false)
  // Shallow service counter, visible from outside through the folding
  // door. The glass plane is the limit of the playable area.
  b.cub(f,0,1.432,-1.242,4.401,2.147,.137,0xf6dfbe,M.tile)
  b.cub(f,0,1.295,-.892,4.436,.132,.922,0xe2c8af,M.panel)
  for(let i of [-1,0,1]){
    const x=1.405*i
    b.cub(f,x,2.693,-1.257,1.41,.534,.154,0x9e2f2b,M.metal)
    b.face(f,x,2.687,-1.172,1.352,.481,0xfffadf,M.litSign,1,1,menu)
    b.cub(f,x,2.321,-1.132,1.394,.145,.135,ruby,M.panel)
    b.cub(f,x,.816,-.796,1.369,.826,.581,whiteTile,M.panel)
    for(let j=0;j<5;j++)b.cub(f,x,.684+j*.041,-.498,1.238,.013,.019,alloy,M.metal)
    for(let k of [-1,1]){
      const t=x+.341*k
      for(let n=0;n<3;n++){
        const a=f(t+n*.139-.114,-.767),y=1.461+n*.033
        b.post(...a,1.356,y,.048,n===1?0xe9a036:0xe6c2a4,10,.065,M.paint)
        b.post(...a,y,y+.02,.066,cream,10,.066,M.panel)
        b.post(...a,y+.021,y+.083,.061,whiteTile,10,.066,M.panel)
        b.post(...a,y+.084,y+.096,.066,ruby,10,.067,M.panel)
      }
    }
  }
}

export function teaFront(ctx,f){
  const {b,site}=ctx
  for(const s of [-1,1]){
    b.cub(f,s*2.368,1.783,.107,.261,2.863,.265,ruby,M.panel)
    b.cub(f,s*2.368,1.717,.246,.075,2.388,.018,0xffefe8,M.lightBox)
    b.cub(f,s*2.014,1.821,.133,.517,2.829,.216,whiteTile,M.mosaic)
    for(let j=0;j<3;j++)
      b.cub(f,s*(.242+.492*j),1.723,.119,.015,2.51,.022,alloy,M.metal)
  }
  b.cub(f,0,3.152,.282,4.743,.105,.234,0xffefe3,M.lightBox)
  for(let i=-4;i<=4;i++)b.post(...f(i*.539,.282),3.063,3.111,.055,cream,10,.057,M.lightBox)
  b.cub(f,1.956,1.817,.251,.75,1.751,.063,0x85664e,M.metal)
  b.face(f,1.956,1.817,.29,.695,1.686,0xffffff,M.litSign,1,1,board(b,true))
  // Round stool with a wire base and a cone folded against the wall.
  const seat=f.sub(1.925,.512)
  b.post(...seat(),.689,.732,.187,0xd6dad6,22,.188,M.metal)
  const ring=(j,y)=>point(seat,.161*Math.cos(j*Math.PI/8),y,.161*Math.sin(j*Math.PI/8))
  for(let i=0;i<16;i++){
    b.rod(ring(i,.329),ring(i+1,.329),.009,alloy,6)
    if(i%4===0)b.rod(ring(i,.329),ring(i,.696),.009,alloy,6)
  }
  site.block(...seat(),.38,.382,seat.a,'prop',.734)
  const cone=f(2.334,.475)
  b.post(...cone,.317,.368,.162,ink,12,.162,M.matte)
  b.post(...cone,.361,.633,.144,0xe54c26,14,.033,M.paint)
  b.post(...cone,.493,.548,.095,cream,14,.073,M.panel)
  site.pole(...cone,.163,'prop',.642)
}

export function printFront(b,f){
  b.cub(f,0,3.751,.273,3.356,.997,.077,0xe8561d,M.lightBox)
  lit(b,f,0,3.818,.325,2.896,.586,'图文快印',cream,39)
  b.cub(f,0,3.129,.147,3.334,.304,.633,0xffc24c,M.lightBox)
  lit(b,f,0,3.124,.473,2.871,.192,'论文装订  彩印  各种名片',0x78312e,21)
  for(let side of [-1,1]){
    b.cub(f,side*.682,1.508,.147,1.331,.104,.016,ruby,M.paint)
    b.label(f,side*.682,1.509,.162,1.153,.084,'打印   复印   装订',whiteTile,{size:17})
  }
  const names=['资料打印','彩色复印','照片冲印','证件照','扫描','塑封']
  const color=[0x1f8b96,0xa73460,0x98b145,0x5a5771,0xe59437,0x9844a8]
  for(let j=0;j<6;j++){
    const u=.651,y=2.61-.147*j
    b.cub(f,u,y,.151,.544,.121,.012,color[j],M.paint)
    b.label(f,u,y,.159,.428,.103,names[j],whiteTile,{size:17})
  }
}

export function marketFascia(b,f){
  // Only the short suffix is certain. Keep the shapes of the three
  // blown-out glyphs in the left panel without indexing a guessed name.
  const uv=b.atlas.draw('mei:corner-shop',360,110,(c,w,h)=>{
    c.fillStyle='#fff8e0';c.fillRect(1,9,92,92)
    c.strokeStyle='#fff8e0';c.lineWidth=8;c.lineJoin='round';c.lineCap='round'
    c.translate(112,20)
    for(let i=0;i<3;i++){
      c.stroke(new Path2D('M1 10L18 10L18 50L1 51Z'))
      c.stroke(new Path2D(i===0?
        'M38 0L26 17M34 7L64 7Q55 29 24 33M32 17L46 25M45 29L30 44M43 37L69 37Q59 63 28 67M37 47L52 56':
        'M27 13L62 13M24 32L66 32M45 1L45 66M42 32Q38 47 23 57M48 32Q54 50 66 55'))
      c.translate(85,0)
    }
  })
  b.face(f,-.672,3.759,.287,2.698,.823,0xfffbe9,M.litSign,1,1,uv)
  lit(b,f,1.424,3.69,.282,1.256,.426,'便利店',0xfffaeb,33)
}
