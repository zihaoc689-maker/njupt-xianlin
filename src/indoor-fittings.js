import {M} from './mesh.js'
import {TAU,rng} from './math.js'
import {place} from './details.js'
import {sweep} from './spline.js'

const enamel=0xf5f0e6,bronze=0xb9884d,slate=0x414e53,rail=0x71818a
export function plantPot(ctx,f,y,radius=.3){
  const variant=(Math.round(Math.abs(f.x*7.4+f.z*2.45)))%3
  place(ctx,'floor-plant:'+variant,f.sub(0,0,Math.sin(f.z)*4.23),y,b=>{
    const r=rng(982+variant),pot=variant===0?0xd2a27c:0xede5d6
    b.post(0,0,0,.039,.234,0x777167,24,.24,M.rock)
    b.post(0,0,.034,.087,.232,pot,24,.244,M.panel)
    b.post(0,0,.085,.51,.227,pot,32,.308,M.panel)
    b.post(0,0,.509,.547,.311,bronze,32,.316,M.metal)
    b.post(0,0,.546,.615,.327,enamel,32,.322,M.panel)
    b.post(0,0,.614,.625,.292,0x4f3628,32)
    for(let i=0;i<36;i++){
      const c=Math.cos(i*TAU/36),s=Math.sin(i*TAU/36)
      b.rod([c*.226,.076,s*.226],[c*.304,.513,s*.304],.008,pot,5,.013,M.panel,false)
      b.ball(c*r(.177,.251),.626,s*r(.16,.234),.023,r(.008,.024),.019,[0x75604e,0x4a3730,0x88735d][i%3],5,3,M.rock)
    }
    for(let k=0;k<20;k++){
      const a=2.399*k,c=Math.cos(a),s=Math.sin(a),p=(k+.1)/20
      const point=(x,h,w=0)=>[c*x-s*w,h,s*x+c*w]
      const size=r(.75,1.18),root=.06+.105*p,reach=(.14+.41*p)*size
      const stem=.61+(1.-p*.64)*.61*size
      const height=(variant===2?.66:.48)*size*(1.-p*.65)
      const span=(.063+.083*p)*size,width=variant===1?span*1.15:span
      const colors=[0x447340,0x3e754d,0x538340,0x487a3e,0x7b9942,0x36693d]
      const col=colors[(k+variant)%6],curl=r(-.083,.083)
      sweep(b,[point(root,.602),point(root*.93,.72),point(reach*.49,stem)],[.012,.009,.008],0x628843,M.matte,5)
      const leaf=(t,i)=>{
        const wave=Math.pow(Math.sin(t*Math.PI),variant===1?.61:.85)
        const z=t*t*curl+i*width*wave
        const h=stem+height*(t+.364*Math.sin(t*Math.PI))-p*t*t*.285
        return point(reach*(.49+.74*t),h+.025*Math.abs(i)*wave+.079*i*z*t,z)
      }
      const seg=7
      for(let j=0;j<seg;j++){
        const v=j/seg,t=(j+1)/seg
        for(let i of [-1,1]){
          const u=leaf(v,0),q=leaf(t,0),A=leaf(v,i),B=leaf(t,i)
          if(j===0)b.tri(u,B,q,col,M.matte,.86)
          else if(j===seg-1)b.tri(u,A,q,col,M.matte)
          else b.quad(u,A,B,q,col,M.matte,undefined,.85+.113*t+.043*i)
        }
        b.rod(leaf(v,0),leaf(t,0),.0038-.002*v,0x99b45f,4,.0038-.002*t,0,false)
        if(j>0&&j<6&&variant===1)for(let i of [-.91,.91])b.rod(leaf(v,0),leaf(t,i),.0017,0x82a258,3,.0005,0,false)
      }
    }
  },91)
  ctx.site.pole(f.x,f.z,radius,'prop',y+1.49)
}

// The lower window band and the transom frame retain a continuous collision
// plane, but the view through the panes is the actual exterior and vice versa.
export function entranceGlazing(ctx,g,w,h,y,accent){
  const {b,site,clear}=ctx
  const n=Math.ceil(w/1.545),a=w/n
  site.block(...g(),w,.32,g.a,'building',y+h,y>.25?y:-1)
  b.cub(g,0,y+.328,0,w,.656,.292,0xd7c8af,M.limestone)
  b.cub(g,0,y+.698,0,w,.084,.41,0xb3aaa2,M.granite)
  b.cub(g,0,y+h-.34,0,w,.68,.311,0xddd6c6,M.wall)
  for(const z of [-.085,.094])b.cub(g,0,y+1.147,z,w,.077,.054,accent,M.panel)
  for(let j=0;j<=n;j++){
    const x=-w/2+j*a
    b.cub(g,x,y+h*.5,0,.08,h-.21,.167,slate,M.metal)
    if(j===n)break
    const p=x+a*.5
    clear.face(g,p,y+h*.5,0,a-.038,h-1.307,0x95bcbe,M.clear)
    for(const t of [.744,h-.686,h-1.375])
      b.cub(g,p,y+t,0,a,.067,.159,rail,M.metal)
    b.cub(g,p,y+1.27,.01,.081,.082,.028,enamel)
  }
}
export function suspendedCeiling(ctx,f,w,d,h,y){
  // Perforated acoustic plates, cassettes and grilles.
  const {b}=ctx
  b.cub(f,0,y+h-.091,0,w-.68,.052,d-.612,0xf1f2eb,M.acoustic)
  for(const s of [-1,1])for(let j of [-1,1]){
    place(ctx,'ceiling-diffuser',f.sub(s*w*.145,j*d*.218),y+h-.122,b=>{
      b.box(0,-.041,0,1.318,.09,1.318,0xc3c9c6)
      b.box(0,-.085,0,1.229,.028,1.229,slate)
      b.box(0,-.105,0,.89,.069,.89,enamel,0,M.acoustic)
      for(let s of [-1,1]){
        for(let i=0;i<4;i++){
          b.box(0,-.104,(.473+i*.034)*s,1.168,.019,.016,0xcad2ce)
          b.box((.473+i*.034)*s,-.104,0,.016,.019,.925,0xcad2ce)
        }
        b.box(0,-.132,s*.43,.859,.036,.049,0xc8c7bd)
        b.box(s*.429,-.132,0,.049,.036,.824,0xc8c7bd)
      }
      b.box(.532,-.104,.53,.085,.014,.042,0x75d8a5,0,M.light)
    },56)
    const [x,z]=f(.362*s*w,.142*j*d)
    b.post(x,z,y+h-.211,y+h-.114,.086,enamel,12,.119)
    b.post(x,z,y+h-.217,y+h-.209,.052,0x8b9893,12)
  }
}

export function wallClock(ctx,f,y){
  place(ctx,'round-clock',f,y,(b,q)=>{
    b.rod([0,0,0],[0,0,.081],.364,slate,40,.358,M.metal)
    b.rod([0,0,.08],[0,0,.093],.331,enamel,40,.329,M.panel)
    const uv=b.atlas.draw('clock-face',176,176,(c,w,h)=>{
      c.translate(88,88)
      c.font='bold 17px Georgia';c.textAlign='center';c.textBaseline='middle'
      c.fillStyle='#18334a'
      for(let j=0;j<60;j++){
        const a=j*TAU/60
        if(j%5===0)c.fillText(''+(j/5||12),63*Math.sin(a),-63*Math.cos(a))
      }
    })
    b.face(q,0,0,.095,.652,.652,0xeeeeef,M.sign,1,1,uv)
    // Short ticks are also legible when the clock is viewed obliquely.
    for(let j=0;j<60;j++){
      const a=TAU*j/60,p=r=>[r*Math.sin(a),-r*Math.cos(a),.098]
      b.rod(p(.312),p(j%5?.301:.282),j%5?.002:.005,slate,4)
    }
    b.rod([0,0,.1],[-.148,.088,.1],.012,0x223244,6,.008)
    b.rod([0,0,.105],[.194,.131,.105],.007,0x313c4a,6,.004)
    b.rod([.046,.049,.12],[-.167,-.176,.12],.004,0xc84f32,5,.003)
    b.rod([0,0,.104],[0,0,.135],.025,bronze,10)
  },65)
}
