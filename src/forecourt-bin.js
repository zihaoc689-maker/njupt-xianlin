import {M} from './mesh.js'
import {point} from './route-facade.js'
import {TAU} from './math.js'

// The open stainless bin is seen from its service side as the narrow
// walk turns into the forecourt. Both tubs have a rim and a recessed liner.
function folded(b,f,x,y,z,w,depth,h,tint){
  const edge=(i,j)=>{
    const t=j*.1666666667,phi=i*TAU/14+.263*t
    const radius=(.692+.376*Math.sin(t*3.73)+.101*Math.sin(9*t+i*3))
    return point(f,x+w*(.254*t+Math.cos(phi)*.5*radius),
      y+h*(t+.048*Math.sin(i*3.44+t)*t-.07*Math.cos(phi)*t),
      z+depth*(.449*Math.sin(phi)*radius-.206*t))
  }
  for(let i=0;i<14;i++){
    for(let j=0;j<6;j++)
      b.quad(edge(i,j),edge((i+1)%14,j),edge((i+1)%14,j+1),edge(i,j+1),tint,M.canvas)
    b.tri(edge((i+1)%14,6),edge(i,6),point(f,x+.28*w,y+h*.821,z-.17*depth),tint,M.canvas)
  }
}
export function forecourtBin(ctx,g){
  const {site,b}=ctx,base=site.floor(...g())
  const h=(x,y,z,w,d,t,c,k=M.metal)=>b.cub(g,x,y+base,z,w,d,t,c,k)
  const steel=0xbdbdbc,rim=0x878e8c,edge=0xd7d6cf,ink=0x21272c
  h(0,.042,0,1.173,.086,.551,rim)
  h(0,.091,0,1.168,.034,.558,edge)
  h(0,1.169,0,1.174,.048,.542,steel)
  h(0,1.195,0,1.152,.014,.498,edge)
  for(const x of [-.558,0,.558]){
    h(x,.613,0,.043,1.089,.478,steel)
    for(const s of [-1,1]){
      h(x,.746,.246*s,.048,.838,.012,rim)
      h(x,1.113,.247*s,.063,.018,.023,ink)
      h(x,.767,.247*s,.054,.019,.023,steel)
    }
  }
  for(const s of [-1,1]){
    const x=s*.28
    h(x,.407,0,.507,.612,.448,0x77988c,M.paint)
    h(x,.684,0,.506,.037,.438,ink,M.matte)
    for(const t of [-1,1]){
      h(x,.407,t*.224,.498,.567,.012,0xb3c9c1,M.paint)
      h(x,.742,t*.221,.516,.068,.038,steel)
      h(x,.744,t*.236,.409,.038,.025,edge)
      h(x,.705,t*.194,.506,.109,.014,ink,M.matte)
      h(x,.512,t*.241,.026,.181,.012,rim)
      h(x,.585,t*.251,.042,.02,.024,steel)
      h(x,.433,t*.251,.042,.02,.024,steel)
    }
    h(x+s*.237,.742,0,.022,.069,.421,rim)
    h(x-.236*s,.743,0,.024,.064,.421,steel)
    h(.588*s,.617,0,.023,.991,.413,rim)
    for(let j=-3;j<=3;j++)h(.602*s,.443,.054*j,.005,.548,.008,steel)
  }
  // Two folded covers propped against the bin, outside the walking strip.
  b.near(41,()=>{ 
    const flap=(u,h,z)=>point(g,u,h+base,z)
    folded(b,g,.331,base+.017,.402,.488,.323,.649,0xe3ab42)
    folded(b,g,.617,base,-.017,.294,.407,.456,0x31544a)
    const a=flap(.441,.707,.253),c=flap(.178,.115,.658)
    b.tri(a,flap(.559,.118,.463),c,0xda8e27,M.canvas)
    b.tri(a,c,flap(.047,.119,.462),0xe5af4d,M.canvas)
    b.tri(c,flap(.093,.338,.562),flap(.407,.071,.504),0xcd852c,M.canvas)
    b.rod(a,c,.009,0x926730,5)
    b.rod(flap(.319,.511,.382),flap(.295,.462,.421),.027,edge,5,.024,M.canvas)
  })
  const bin=site.block(...g(),1.191,.558,g.a,'prop',base+1.206)
  const covers=site.block(...g(.435,.171),.65,.882,g.a,'prop',base+.687)
  site.southRide.forecourtBin={bin,covers}
}
