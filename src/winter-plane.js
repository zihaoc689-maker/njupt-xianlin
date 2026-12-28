import {frame,TAU,rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {card} from './leaves.js'
import {sweep} from './spline.js'

// The recently pollarded trees beside the teaching buildings have a tall,
// narrow silhouette. Keep the collar aligned with the existing tripod.
const tones=[0x5c8a28,0x7ba435,0x71992c,0x578422,0x8cb13d]
// Follow the new leaders, leaving the pruned elbows and cut ends exposed.
function plane(b,id,part){
  const detail=part==='twigs',wood=part==='wood',leaf=rng(1934+id*111)
  const r=rng(77312+id*457),ash=0xcac2a5,bark=0x9c8d72
  const polar=(p,a,u,y)=>[p[0]+Math.cos(a)*u,p[1]+y,p[2]+Math.sin(a)*u]
  const head=[r(-.047,.043),r(3.318,3.833),r(-.044,.036)]
  if(wood){
    const P=h=>[head[0]*(h/head[1])**2,h,head[2]*(h/head[1])**2]
    sweep(b,[-.191,.041,.263,.511,1.134].map(P),[.29,.233,.211,.196,.183],ash,M.limewash,14,
      (j,a)=>1+(.03*Math.sin(a*5)+.05*Math.sin(a*3))*(1-j/4))
    sweep(b,[P(1.134),P(2.59),P(head[1]-.59),head],[.183,.169,.158,.185],ash,M.planeBark,14)
    b.ball(...head,.193,.179,.191,ash,10,6,M.planeBark)
  }
  const n=4+id%2
  for(let j=0;j<n;j++){
    const a=(j+r(-.22,.22))*TAU/n,v=r(.473,.82)
    const h=polar(head,a,.035,r(-.224,-.043))
    const elbow=polar(h,a-.161,v*.62,r(.284,.662))
    const cut=polar(elbow,a+.094,v*.36,r(.343,.645))
    if(wood){
      sweep(b,[h,elbow,cut],[.123,.086,.076],ash,M.planeBark,9)
      b.ball(...cut,.089,.118,.086,bark,8,5,M.planeBark)
      b.rod(cut,polar(cut,a,.081,.087),.066,0xaa9268,8,.064,M.bark)
    }
    for(let k=0;k<3;k++){
      const bearing=a+(k-1)*1.068+r(-.362,.337)
      const L=r(2.905,4.149)-(k===1?0:.63),u=r(.382,1.119)
      let last=cut
      for(let t=1;t<=5;t++){
        const p=polar(cut,bearing+r(-.175,.172),u*(t/5)**.82,L*t/5)
        const c=[.042,.032,.026,.017,.009,.002]
        if(t>3?detail:wood)b.rod(last,p,c[t-1],t<2?bark:0x645649,t===1?7:4,c[t],M.bark,false)
        const bearing2=bearing+(t%2?.981:-1.167)+r(-.36,.46)
        const twig=polar(last,bearing2,r(.137,.393),r(.41,.981))
        const tip=polar(twig,bearing2+.14,r(.013,.241),r(.295,.691))
        const twiglet=polar(twig,bearing2-1.32,r(.084,.227),r(.139,.393))
        if(part==='leaves'&&t>1){
          const w=leaf(1.265,1.686)*(t===5?.803:k===1?.931:1)
          const origin=[cut[0],twig[1]-.631,cut[2]]
          const [x,y,z]=twig
          card(b,12,x,y+.213,z,w,w*leaf(.94,1.234),bearing2,leaf(-.92,.56),
            tones[(t+k+j)%5],origin,leaf(-.858,.858),t===4?.257:0)
          if(t%2===1){
            const width=w*leaf(.581,.781)
            card(b,12,...tip,width,width*.937,bearing2+1.21,leaf(.27,1.346),
              tones[(id+j+t)%5],origin,leaf(-.785,.694))
          }
        }
        if(detail&&t>1){
          b.rod(last,twig,.011,0x544a3a,3,.007,M.bark,false)
          b.rod(twig,tip,.007,0x614f3e,3,.002,M.bark,false)
          b.rod(twig,twiglet,.005,0x614f3e,3,.001,M.bark,false)
          if((j*7+t+k*2+id)%12===0){
            const seed=[twiglet[0]+.018,twiglet[1]-.159,twiglet[2]]
            b.rod(twiglet,seed,.003,0x796040,3,.002,M.bark,false)
            b.ball(...seed,.029,.031,.029,0x805632,6,4,M.rock)
          }
        }
        last=p
      }
    }
  }
}
export function winterPlane(ctx,t){
  const f=frame(t.x,t.z,t.a),id=Math.abs(Math.round(737*t.z))%5
  place(ctx,'winter-plane-'+id,f,t.y,b=>plane(b,id,'wood'),403,t.s,1,t.s)
  place(ctx,'plane-twigs-'+id,f,t.y,b=>plane(b,id,'twigs'),104,t.s,1,t.s,false)
  place(ctx,'spring-leaf-plane-'+id,f,t.y,b=>plane(b,id,'leaves'),403,t.s,1,t.s)
}
