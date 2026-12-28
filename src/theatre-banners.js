import {M} from './mesh.js'
import {point} from './route-facade.js'
import {kai} from './architecture.js'
import {lantern} from './pavilion.js'
import {place} from './details.js'
import {topiary} from './topiary.js'

const panels=[
  ['校训','厚德弘毅','求是笃行','#ae7781'],
  ['南邮精神','信达天下','自强不息','#6389bb'],
  ['校风','勤奋求实','进取创新','#769493']
]

// Screen printing for the three long drapes over the north terrace.
// All three share the same line drawing of the theatre at the hem.
function print(p,w,h,i){
  const [heading,upper,lower,bg]=panels[i]
  p.fillStyle=bg;p.fillRect(0,0,w,h)
  p.fillStyle='#edeae1';p.strokeStyle='#e6e5db'
  p.textAlign='center';p.textBaseline='middle'
  p.font='bold 17px '+kai
  p.fillText('南京邮电大学',w/2+11,31)
  p.font='5.5px Arial'
  p.fillText('NANJING UNIVERSITY OF POSTS AND TELECOMMUNICATIONS',w/2+11,45,105)
  for(let [line,x,start,step,size] of [[heading,168,75,12,10],[upper,121,89,52,41],[lower,69,141,52,41]]){
    p.font='bold '+size+'px '+kai
    Array.from(line).forEach((c,k)=>p.fillText(c,x,start+k*step))
  }
  p.globalAlpha=.49;p.lineWidth=.69
  p.strokeRect(28,352,136,33);p.strokeRect(45,349,41,36)
  p.strokeRect(89,359,63,14);p.strokeRect(89,375,63,7)
  for(let j=0;j<9;j++)p.strokeRect(47+j*4,362,4,21)
  for(let j=0;j<10;j++)p.strokeRect(91+j*6,361,5,9)
  for(let j=0;j<3;j++)p.strokeRect(46-j*5,386+j*2.4,45+j*10,2)
  for(let j=0;j<2;j++)p.strokeRect(12+j*152,374,17,10)
  p.globalAlpha=.055
  for(let x=0;x<w;x+=2)p.fillRect(x,0,1,h)
}

function drape(b,g,i){
  const atlas=b.atlas.draw('stage-drape'+i,196,410,(p,w,h)=>print(p,w,h,i))
  const u=x=>atlas[0]+x*(atlas[2]-atlas[0]),v=y=>atlas[1]+y*(atlas[5]-atlas[1])
  const width=5.323,h=12.885,y=5.954
  const pos=(x,t)=>{
    const tension=Math.sin(t*Math.PI)
    const fold=Math.sin(x*28.227+t*1.14+i)+.21*Math.cos(46*x-i*.261+t*2)
    return point(g,(x-.5)*width,y+h*t-.054*Math.sin(Math.PI*x)*(1-t),.097+.121*tension+.046*tension*fold)
  }
  for(let k=0;k<26;k++)for(let j=0;j<9;j++){
    const l=k/26,r=(k+1)/26,a=j/9,d=(j+1)/9
    b.quad(pos(l,a),pos(r,a),pos(r,d),pos(l,d),0xffffff,M.drape,[u(l),v(a),u(r),v(a),u(r),v(d),u(l),v(d)])
  }
  for(let t of [0,1]){
    const left=pos(0,t),right=pos(1,t)
    b.rod(left,right,.057,0x9da7ac,9,.057,M.metal)
    for(let s of [-1,1]){
      const x=s*(width*.5-.164)
      b.cub(g,x,y+h*t,-.172,.072,.122,.596,0xa8b0b3,M.metal)
    }
  }
}

export function theatreBanners(ctx,g){
  const {b}=ctx
  for(let i=0;i<3;i++)drape(b,g.sub(5.526+i*5.721,3.961),i)
  for(let s of [-1,1]){
    const q=g.sub(-7.034+s*4.031,4.109)
    b.post(...q(),4.811,5.366,.021,0x726252,8)
    place(ctx,'lantern',q,4.531,lantern,123,1.752,1.348,1.752)
  }
  for(let j=0;j<3;j++)b.cub(g,24.738,12.135+j*.9,3.419,4.48,.079,.043,0x939a9b,M.smallTile)
  for(let k=-3;k<=3;k++){
    const u=11.359+1.427*k
    b.cub(g,u,2.756,1.751,.689,3.865,.069,0x404445,M.metal)
    for(let j=0;j<16;j++)b.cub(g,u,1.023+.229*j,1.824,.637,.062,.174,0x889297,M.metal)
  }
}

export function theatreBed(ctx,g,s){
  const {b,site}=ctx,w=10.134,d=s>0?3.338:5.619
  for(const [v,W,D,y,leg] of [[0,w,d,.566,0],[s>0?-.413:-.644,w-1.399,s>0?2.289:d-1.639,1.189,.552]]){
    const q=g.sub(0,v)
    b.cub(q,0,(y+leg)/2-.053,0,W,y-leg+.116,D,0x98846c,M.granite)
    b.cub(q,0,y,0,W+.072,.083,D+.093,0xb39f8b,M.granite)
    b.cub(q,0,y+.038,0,W-.348,.043,D-.316,0x574437,M.gravel)
    for(let j=-3;j<=3;j++)b.cub(q,j*W/8,(y+leg)/2,D/2,.011,y-leg-.087,.008,0x554f45)
  }
  const bed=site.block(...g(),w,d,g.a,'hedge',1.721)
  topiary(ctx,g.sub(0,d/2-.713),.537,w-.494,.816,.47,'privet')
  topiary(ctx,g.sub(0,s>0?.146:.761),1.213,w-1.9,1.014,.699,'plum')
  topiary(ctx,g.sub(-s*1.483,s>0?-.815:-.732),1.203,4.618,s>0?1.046:1.587,.541,'privet')
  const q=g.sub(3.023*s,s>0?-.679:-1.127)
  b.post(...q(),1.158,2.034,.124,0x654d33,10,.085,M.bark)
  topiary(ctx,q,1.815,2.868,2.762,1.717,'laurel',true)
  site.pole(...q(),.148,'tree',3.528).bed=bed
}
