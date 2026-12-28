import {M} from './mesh.js'
import {place} from './details.js'
import {rng} from './math.js'
import {serviceTrike} from './shared-cycles.js'
import {E} from './east-plan.js'
import {tile,steel,iron,point,barredWindow,canopy,notice,slab,binBag,carton} from './east-props.js'

// Small metal letter doors in strips. A repeated face supplies enamel,
// punched address insert and latch. The deep channels, row rails and the
// occasional lifted door are geometry, so they cast shadows at grazing angles.
function mailboxPanel(b,f){
  const uv=b.atlas.draw('east:mail-panel',286,258,(c,w,h)=>{
    const r=rng(6702)
    c.fillStyle='#383b39';c.fillRect(0,0,w,h)
    for(let i=0;i<7;i++)for(let j=0;j<9;j++){
      const x=41*i,y=28.7*j
      const l=r(56,73)
      c.fillStyle='hsl(49,6%,'+l+'%)';c.fillRect(x+.5,y+.7,39.6,26.4)
      c.fillStyle='#cfcebf';c.fillRect(x+1,y+1,39,1)
      c.fillStyle='#4d4a43';c.fillRect(x+3,y+6,34,4)
      c.fillStyle='#191f1d';c.fillRect(x+3,y+6,34,2)
      c.fillStyle=r()>.16?'#e3decd':'#9ebec2';c.fillRect(x+10,y+14,18,7)
      c.fillStyle='#6c6e66';c.fillRect(x+12,y+17,12,2)
      c.fillStyle='#454744';c.beginPath();c.arc(x+34,y+20,2.3,0,6.3);c.fill()
      c.fillStyle='#d8ded7';c.fillRect(x+33,y+18,2,2)
    }
  })
  b.box(0,0,.04,1.988,1.566,.109,0x494b45,0,M.metal)
  b.face(f,0,0,.101,1.947,1.527,0xf7f6ed,M.sign,1,1,uv)
  for(let j=0;j<10;j++){
    const y=(j-4.5)*.17
    b.box(0,y,.111,1.966,.012,.029,0xc6c3b9,0,M.metal)
  }
  for(let i=0;i<8;i++)b.box((i-3.5)*.279,0,.106,.011,1.525,.029,0x85827a,0,M.metal)
}
function hood(b){
  // Rolled translucent canopy on radius arms, with a separate gutter.
  const q=(s,i)=>[s*1.212,2.776-.043*i-.012*i*i,.032+i*.352]
  for(let k=0;k<4;k++){
    for(let sign of [-1,1])b.rod(q(sign,k),q(sign,k+1),.021,0x275557,6,.021,M.metal)
  }
  for(let y of [2.4,2.44])b.box(0,y,1.443,2.437,.041,.069,0x386262,0,M.metal)
  for(let sign of [-1,1]){
    b.rod([sign*1.184,3.06,.068],[sign*1.184,2.491,1.428],.019,steel,6)
    b.box(sign*1.184,2.802,.091,.054,.645,.058,iron)
  }
}

export function mailGallery(ctx){
  const {site,b}=ctx,f=E.sub(10.47,13.227,Math.PI),w=20.437
  site.eastGate.gallery=f
  site.block(...f(0,-3.38),w,6.76,f.a,'building',4.08)
  b.cub(f,0,1.894,-3.38,w,4.126,6.76,0xd7d5cd,M.smallTile)
  b.cub(f,0,4.006,-3.38,w+.148,.101,6.928,0xb6b5b1,M.concrete)
  b.cub(f,0,.113,-3.38,w+.112,.574,6.867,0xa3a195,M.concrete)
  b.cub(f,0,3.842,.008,w+.066,.293,.147,tile,M.smallTile)
  b.cub(f,0,3.665,.049,w+.067,.064,.064,0x9e9a91,M.concrete)
  slab(site,10.47,11.849,20.99,3.121)
  // Five tall open bays, low end wings and the dark underside visible
  // through the gap between the fascia and the raised bridge.
  const step=2.424
  b.cub(f,0,5.38,.754,12.606,.376,2.036,tile,M.smallTile)
  b.cub(f,0,5.178,.792,12.297,.037,1.862,0x877f72,M.soffit)
  b.cub(f,0,5.596,.758,12.651,.071,2.115,0xcdc9be,M.granite)
  b.cub(f,0,5.277,-.143,12.404,.316,.232,tile,M.smallTile)
  for(let i=-2.5;i<=2.5;i++){
    const x=step*i
    b.cub(f,x,2.553,1.486,.446,5.359,.554,tile,M.smallTile)
    b.cub(f,x,.106,1.487,.477,.304,.614,0xa29d93,M.granite)
    b.cub(f,x,4.658,.605,.338,1.188,1.414,0xd9d7ca,M.smallTile)
    site.block(...f(x,1.486),.446,.554,f.a,'prop',5.4)
  }
  const r=rng(4052)
  for(let j=-3;j<=3;j++){
    const g=f.sub(j*step,0)
    place(ctx,'east:mailboxes',g,1.412,mailboxPanel,124)
    for(let s of [-1,1])b.cub(g,1.026*s,1.389,.068,.066,1.678,.147,0x9b968c,M.metal)
    b.cub(g,0,.577,.094,2.136,.083,.209,0xb0aaa0,M.concrete)
    b.cub(g,0,2.236,.076,2.141,.084,.183,0x595c54,M.metal)
    barredWindow(ctx,g,3.104,2.068,.688)
    place(ctx,'east:hood',g,0,hood,128)
    const q=(s,i)=>point(g,s*1.212,2.776-.043*i-.012*i*i,.032+i*.352)
    for(let k=0;k<4;k++)ctx.clear.quad(q(-1,k+1),q(1,k+1),q(1,k),q(-1,k),0x328f8b,M.canopyGlass)
    b.near(43,()=>{
      for(let k=0;k<3;k++){
        const x=Math.floor(r(-3,4))*.279,y=1.412+.17*Math.floor(r(-4,5))
        const leaf=g.sub(x-.136,.106,-r(.06,.5))
        b.cub(leaf,.136,y,0,.269,.155,.016,steel,M.metal)
        b.face(leaf,.136,y+.032,.013,.221,.024,0x202121)
        b.face(leaf,.134,y-.029,.013,.103,.032,0xe3dfce)
      }
      for(let k=0;k<6;k++){
        const x=r(-1.004,1.004),d=r(.018,.119)
        b.face(g,x,3.657-d/2,.014,r(.009,.046),d,0x928579,M.wall)
      }
    })
  }
  for(const s of [-1,1]){
    const end=f.sub(s*9.432,0)
    b.cub(end,0,1.287,.033,1.041,2.536,.136,iron,M.metal)
    b.cub(end,0,1.28,.122,.901,2.416,.106,0x636862,M.panel)
    b.cub(end,.31,1.18,.22,.05,.34,.072,steel,M.metal)
    notice(b,end,0,1.742,.185,.371,.497,2)
    b.post(...f(s*8.548,.177),-.052,4.016,.063,0x8a8074,8,.063,M.metal)
    for(let h of [.339,1.639,3.017])b.post(...f(s*8.548,.177),h,h+.04,.073,0x615648,9)
    const g=f.sub(s*10.219,-3.382,s*Math.PI/2)
    for(let x of [-1.867,1.837])barredWindow(ctx,g.sub(x,0),2.117,1.671,2.016)
  }
  // Cargo tricycle and the orange stall at the low western end.
  slab(site,-2.072,11.29,4.094,6.084)
  serviceTrike(ctx,E.sub(.684,10.283,-.314),-.047,false,true)
  canopy(ctx,E.sub(-2.55,12.671,Math.PI),-.047,2,1,true)
  for(let i=0;i<3;i++)carton(ctx,E.sub(-3.247+.697*i,13.03,.187*i),-.047,.624,.551,.681,i)
  site.block(...E(-2.527,13.029),2.089,.771,E.a,'prop',.57)
  for(let i=0;i<4;i++)binBag(ctx,E.sub(7.584+.573*i,10.846+.208*(i%2)), -.047,false,.716+i*.069)
}
