import {M} from './mesh.js'
import {point} from './route-facade.js'
import {sweep} from './spline.js'

const silver=0xb2b6b6,blue=0x245589,milk=0xeae8e2,scarlet=0x963429

// Stainless picture frames beside the drive and the security porch.
export function notice(b,g,small=false){
  const s=small?.453:.591,top=small?1.766:2.185,h=small?.893:.547
  const U=[[-s,top+.08,0],[-s,h+.081,0],[-s+.025,h+.022,0],[-s+.078,h,0],
    [s-.078,h,0],[s-.025,h+.022,0],[s,h+.081,0],[s,top+.08,0]]
  sweep(b,U,U.map(()=>.026),silver,M.metal,9)
  b.cub(g,0,top,0,2*s,.039,.038,silver,M.metal)
  for(let d of [-1,1]){
    b.ball(s*d,top+.096,0,.062,.062,.062,silver,9,6,M.metal)
    b.post(.357*d,0,-.017,h,.034,silver,9,.026,M.metal)
    b.post(.357*d,0,-.006,.075,.061,silver,8,.049,M.metal)
    for(let v of [.174,.827])b.cub(g,d*(s-.044),h+(top-h)*v,0,.088,.019,.023,silver,M.metal)
  }
  b.cub(g,0,(h+top)*.5,0,s*2-.152,top-h-.173,.043,silver,M.metal)
  b.face(g,0,(h+top)*.5,.023,s*2-.189,top-h-.202,milk,M.panel)
  if(small){
    b.face(g,0,top-.174,.025,.685,.091,blue)
    for(let j=0;j<9;j++)b.face(g,-.061,top-.273-j*.046,.025,.552-.124*(j%3),.008,0x919395)
    return
  }
  b.label(g,-.238,1.805,.029,.321,.103,'社会主义',scarlet,{size:22})
  b.label(g,.059,1.883,.031,.279,.219,'核心',scarlet,{size:44,font:'KaiTi'})
  b.label(g,.292,1.814,.029,.199,.089,'价值观',scarlet,{size:22})
  for(let [k,line] of ['富强 民主 文明 和谐','自由 平等 公正 法治','爱国 敬业 诚信 友善'].entries()){
    b.label(g,0,1.607-k*.171,.029,.694,.085,line,0x643934,{size:20})
  }
  for(let j=0;j<24;j++){
    const x=j/24-.5,H=.881+.031*Math.sin(j*.235)
    b.cub(g,x,.895,.025,.033,.044+(j*37%19)*.003,.005,0xba7663)
    b.quad([x,.655,.029],[x+.042,.655,.029],[x+.042,H,.029],[x,H,.029],scarlet,M.paint)
  }
}

export function noCycles(b,g){
  for(let s of [-1,1]){
    for(let i of [-1,1])b.rod(point(g,.296*s,.016,.226*i),point(g,.296*s,.653,0),.021,silver,7)
    b.rod(point(g,-.295,.022,.221*s),point(g,.295,.022,.221*s),.019,silver,7)
  }
  b.rod([-.309,.654,0],[.309,.654,0],.021,silver,9)
  b.quad([-.282,.052,.211],[.282,.052,.211],[.282,.623,.013],[-.282,.623,.013],blue,M.paint)
  b.rod([0,.441,.045],[0,.441,.105],.117,milk,20,.117,M.paint)
  for(let x of [-.046,.046]){
    b.rod([x,.429,.104],[x,.429,.109],.037,blue,11,.037,M.panel)
    b.rod([x,.429,.109],[x,.429,.111],.026,milk,10,.026,M.panel)
    b.rod([x,.429,.114],[-x*.49,.481,.114],.006,blue,6)
  }
  b.rod([-.078,.51,.116],[.078,.363,.116],.009,scarlet,7)
  b.face(g,0,.227,.175,.42,.082,blue,M.panel)
  b.label(g,0,.231,.178,.381,.071,'请勿停放车辆',milk,{size:20})
}

export function chargeSign(b,g){
  b.post(0,0,-.096,2.517,.041,silver,10,.037,M.metal)
  b.cub(g,0,2.076,.046,.494,.822,.048,silver,M.metal)
  b.face(g,0,2.076,.072,.47,.797,blue,M.paint)
  b.label(g,0,2.292,.075,.389,.113,'充电车位',milk,{size:26})
  b.face(g,0,2.14,.076,.41,.272,milk,M.panel)
  for(let j=0;j<7;j++)b.face(g,-.012,2.236-j*.029,.078,.297+.07*Math.sin(4*j),.009,0x66728a)
  b.label(g,0,1.848,.075,.098,.124,'P',milk,{size:24})
  b.cub(g,0,2.831,.062,.472,.619,.038,milk,M.metal)
  for(let i=0;i<9;i++)b.face(g,-.014,3.05-.05*i,.084,.326+.045*Math.sin(2*i),.014,i===0?blue:0x666466)
}
