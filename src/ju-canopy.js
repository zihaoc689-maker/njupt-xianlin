import {M} from './mesh.js'
import {point,whiteTile} from './route-facade.js'
import {castLetter} from './lettering.js'
import {kai} from './architecture.js'
import {rng} from './math.js'

const metal=0x5f7378,pale=0xdcdedb
function coveredBridge(ctx,f){
  const {site,b}=ctx,grey=0x819295
  // Five exposed landings run across the gap between the 18 and 20 wings.
  // The first has a solid tiled parapet. Above are slender blue handrails.
  const g=f.sub(-3.231,-11.939),w=16.984,d=3.991
  for(let j=1;j<=5;j++){
    const y=j*3.34
    b.cub(g,0,y-.135,0,w,.283,d,pale,M.concrete)
    b.cub(g,0,y-.31,0,w,.147,d-.463,0x969996,M.soffit)
    for(let s of [-1,1]){
      const t=g.sub(0,s*d*.5,s<0?Math.PI:0)
      if(j===1){
        b.cub(t,0,y+.431,0,w,1.012,.296,0xc8ccc5,M.mosaic)
        b.cub(t,0,y+.969,0,w,.146,.395,whiteTile,M.concrete)
      }else{
        for(let x=-8;x<=8;x+=2)b.cub(t,x,y+.544,0,.073,1.125,.078,grey,M.metal)
        for(let h of [.366,.59,.847,1.077])
          b.cub(t,0,y+h,0,w,h>1?.053:.031,.061,metal,M.metal)
      }
    }
  }
  for(let x of [-5.504,5.504])for(let v of [-1.733,1.733]){
    b.post(...g(x,v),-.059,17.957,.257,0xb1b6b4,16,.257,M.concrete)
    site.pole(...g(x,v),.264,'column',17.957)
  }
  site.block(...g(),w,d,g.a,'bridge',17.941,2.957)
}

function roof(ctx,f){
  const {site,b,clear}=ctx,c=0x3b5f65
  // Cylindrical taped posts, five steel trusses and a cambered, transparent
  // canopy. The roof sits above the fourth-floor windows, not at gate height.
  const base=13.974,span=4.372
  const p=(u,v,y=0)=>point(f,u*span,base+1.246*(1-u*u)+y,v)
  const a=-10.416,z=10.719,len=z-a
  for(let j=-8;j<8;j++){
    const l=j/8,r=(j+1)/8
    clear.quad(p(l,a),p(l,z),p(r,z),p(r,a),0x269791,M.canopyGlass)
    b.rod(p(l,a),p(l,z),j%2?.032:.052,c,8,j%2?.032:.052,M.metal)
    for(let k=0;k<=10;k++){
      const v=a+len*k/10
      b.rod(p(l,v),p(r,v),.039,c,7,.039,M.metal)
      if(k%2===0){
        const t=(l+r)*.5
        b.rod(p(l,v,-.314),p(r,v,-.314),.037,c,6,.037,M.metal)
        b.rod(p(l,v,-.314),p(t,v),.016,c,5)
        b.rod(p(r,v,-.314),p(t,v),.016,c,5)
      }
    }
  }
  for(let s of [-1,1]){
    b.cub(f,s*span,base-.184,.151,.273,.451,len+.129,metal,M.metal)
    for(let i=0;i<5;i++){
      const v=z-i*len/5,u=s*4.159
      const h=i===0?base+1.198:base+.027
      b.post(...f(u,v),-.066,h,.22,0xe6e7e4,18,.218,M.concrete)
      b.post(...f(u,v),-.078,.23,.249,0xb8bdb7,16)
      if(i!==0)for(let j=0;j<4;j++){
        const y=1.791+3.246*j
        b.post(...f(u,v),y,y+.043,.225,0x949999,16,.225,M.metal)
      }
      site.pole(...f(u,v),.233,'column',h)
    }
  }
  b.cub(f,0,base+1.045,z,8.734,.402,.312,whiteTile,M.concrete)
  site.block(...f(),span*2+.4,len+.311,f.a,'roof',15.442,base-.439)
}

function rock(ctx,f){
  const {site,b}=ctx,r=rng(7384),red=0xb6404b
  const lumps=[[-.455,.534,.037,.451,.689,.356],[.068,.676,0,.468,.974,.39],
    [.546,.489,.092,.369,.591,.267],[-.198,.879,.021,.339,.453,.334],[.27,.685,.079,.274,.389,.344]]
  for(const [u,y,v,w,h,d] of lumps){
    const [x,z]=f(u,v)
    b.ball(x,y,z,d,h,w,0x8a8a85,18,13,M.rock,(x,y,z)=>{
      const v=1+.108*Math.sin((z-y)*8.44)+.099*Math.cos(9.6*x+6*y)+.069*Math.sin(7.3*y+2.6*z)
      return [x*v+.16*y,y*(v*.563+.437),z*v]
    })
  }
  for(let j=0;j<37;j++){
    const u=r(-.75,.79),y=r(.269,1.494)
    if(Math.abs(u)<.31&&y>.63||u>.304&&y>.392||Math.abs(u)>.463&&y>1.041)continue
    const p=f(u,r(.22,.303))
    b.ball(p[0],y,p[1],.069,r(.029,.115),r(.028,.082),0x545853,6,4,M.rock)
  }
  castLetter(b,f,-.031,1.083,.446,.321,.359,.013,'菊',red,0x632c36,{font:kai,size:49})
  castLetter(b,f,.555,.66,.402,.286,.302,.013,'苑',red,0x632c36,{font:kai,size:49})
  site.block(...f(),1.793,.863,f.a,'prop',1.633)
  const h=f.sub(.862,.542)
  b.cub(h,0,.048,0,.316,.294,.25,0x363939,M.metal)
  b.cub(h,0,.204,0,.28,.039,.21,0xffefcb,M.light)
}
export function juEntrance(ctx){
  const {site,b}=ctx,{juCourt}=site.southRide
  const f=juCourt(24.7).sub(0,0,-Math.PI/2)
  site.plaza(...f(),10.037,32.36,f.a,'forecourt')
  const drive=site.plaza(...juCourt(24.8)(),34.37,7.046,juCourt(0).a,'parking')
  drive.draw=b=>b.floor(drive.x,-.029,drive.z,drive.w*2,drive.d*2,0xa18b7c,drive.angle,M.paving)
  for(let i=0;i<5;i++){
    const t=f.sub(0,8.537-i*4.124)
    b.floor(t.x,-.021,t.z,7.321,.136,0xd3cabd,t.a,M.granite)
  }
  rock(ctx,juCourt(12.534,-4.979).sub(0,0,-1.385))
  coveredBridge(ctx,f)
  roof(ctx,f)
}
