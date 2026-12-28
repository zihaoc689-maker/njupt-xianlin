import {frame,TAU,dist,middle,offset,lerp,along,rng,pt} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {lakes} from './site.js'
import {trim,iron,kai} from './architecture.js'
import {sweep} from './spline.js'

function marker(b,f){
  b.post(0,0,.846,1.858,.043,0xa1aaa5,10,.043,M.metal)
  b.box(0,1.503,0,1.083,.622,.074,0x39545c,0,M.metal)
  for(const a of [0,Math.PI]){
    const q=f.sub(0,0,a)
    b.cub(q,0,1.503,.043,1.03,.573,.03,0xf9f3df,M.panel)
    b.label(q,0,1.615,.068,.821,.242,'水深危险',0xad2e21,{size:46})
    b.label(q,0,1.375,.068,.68,.143,'请勿戏水',0x243838,{size:32})
  }
}
function lifebuoy(b,f){
  const P=(theta,r,z)=>[r*Math.sin(theta),.784+r*Math.cos(theta),z]
  for(let i=0;i<32;i++){
    const a=i*TAU/32,t=(i+1)*TAU/32
    b.rod(P(a,.364,.218),P(t,.364,.218),.083,i%8<=1?trim:0xff6120,10,.083,M.panel,false)
  }
  for(let i=0;i<4;i++){
    let a=i*Math.PI/2+.184
    const points=[]
    for(let j=0;j<=6;j++){
      const t=j/6
      const p=P(a+t*Math.PI/2,.417+Math.sin(t*Math.PI)*.08,.235)
      p[1]-=.044*Math.sin(Math.PI*t)
      points.push(p)
    }
    sweep(b,points,points.map(()=>.013),0xf9d7a2,M.canvas,6)
  }
  for(let x of [-.24,.24]){
    b.box(x,.874,.009,.048,.64,.069,iron,0,M.metal)
    b.box(x,.467,.172,.045,.044,.362,iron,0,M.metal)
  }
}
export function lakeEdges(ctx){
  const {b,site}=ctx
  const lake=lakes[0],fringe=lake.filter(([x,z])=>x>140)
  const quay=site.quay=offset(fringe,-1.366)
  const last=quay.at(-1),before=quay.at(-2)
  // Stop a step before the stone return joining the bridge.
  quay[quay.length-1]=last.map((v,i)=>lerp(v,before[i],1.24/dist(last,before)))
  bridgeRails(ctx,fringe)
  for(let i=1;i<fringe.length;i++){
    const a=fringe[i-1],q=fringe[i],f=middle(a,q),L=dist(a,q)
    const width=i>=fringe.length-3?3.81:2.71
    const p=f.sub(0,-width*.5-.011)
    // Pavers are inset below the finish of the path where it meets the quay.
    site.plaza(p.x,p.z,L+1.214,width,p.a,'stone')
    b.cub(f,0,.021,0,L+.081,.321,.561,0x9f9b90,M.slate)
    b.cub(f,0,.194,0,L+.124,.115,.512,0xccc8bc,M.granite)
    b.cub(f,0,.347,0,L+.085,.146,.213,0xb4b1a5,M.slate)
    b.cub(f,0,.871,0,L+.131,.161,.225,0xdbd9ce,M.granite)
    b.cub(f,0,.784,0,L+.094,.047,.151,0xb3afa3,M.panel)
    for(let j=0;j<Math.ceil(L/2.45);j++){
      const x=L*(j/Math.ceil(L/2.45)-.5)
      b.cub(f,x,.512,0,.26,.951,.25,0xcfcbbf,M.granite)
      b.cub(f,x,.949,0,.319,.096,.31,0xdad8cf,M.panel)
      b.cub(f,x,.32,0,.323,.148,.344,0xb9b9b1,M.granite)
    }
    site.block(f.x,f.z,L,.29,f.a,'rail',1.023)
    if(i===4||i===8){
      place(ctx,'float',f.sub(-.364,0,Math.PI),0,lifebuoy,106)
      place(ctx,'water-sign',f.sub(-.364+2.614,0,Math.PI),0,marker,115)
    }
  }
  const h=frame(...pt(1458,2824),-.5)
  site.plaza(h.x,h.z,12.58,12.58,h.a,'stone')
  // Circular cut granite border with a band of darker voussoirs.
  const P=(i,r,y)=>[h.x+r*Math.cos(i*TAU/72),y,h.z+r*Math.sin(i*TAU/72)]
  for(let i=0;i<72;i++){
    b.quad(P(i,4.574,-.024),P(i+1,4.574,-.024),P(i+1,6.121,-.024),P(i,6.121,-.024),
      i%2?0xd5d2c4:0xe0dbc9,M.tile)
    b.quad(P(i,6.121,-.023),P(i+1,6.121,-.023),P(i+1,6.55,-.023),P(i,6.55,-.023),
      i%3?0x757b78:0x949a95,M.granite)
  }
  for(let s of [-1,1]){
    const g=h.sub(s*5.521,4.278)
    ctx.beds.push({f:g,w:2.73,d:1.056,h:-.024,rise:.539,flower:s<0?'pink':'green'})
  }
  const trail=h.sub(0,.958)
  site.plaza(...trail(0,0),2.981,21.54,trail.a)
}

const enamel=0x3175b8
function endStone(b){
  b.box(0,.329,0,.314,.298,.312,0x969589,0,M.rock)
  b.box(0,.803,0,.283,.918,.298,0xc4c2b9,0,M.granite)
  b.box(0,1.238,0,.307,.088,.319,0xb0b0a7,0,M.panel)
  b.box(0,1.287,0,.321,.046,.338,0xd3d0c4,0,M.rock)
}
function railPost(b){
  const cap=0x387cc0
  b.box(0,.243,0,.201,.052,.215,cap,0,M.metal)
  b.box(0,.743,0,.09,.949,.094,enamel,0,M.paint)
  b.box(0,1.191,0,.121,.083,.119,cap,0,M.paint)
  for(let s of [-1,1])for(let t of [-1,1])b.post(s*.071,t*.072,.269,.29,.013,0x838882,6)
}
function tubeSpan(b){
  for(let [h,r] of [[1.233,.057],[.902,.029],[.574,.028]]){
    b.rod([-1.399,h,0],[1.399,h,0],r,enamel,10,r,M.paint,false)
    for(const s of [-1,1])b.rod([s*1.243,h,0],[s*1.328,h,0],r+.008,0x2765a1,10,r+.008,M.metal,false)
  }
  b.box(0,.739,0,.053,.952,.057,0x4286c0,0,M.paint)
}
function bridgeRails(ctx,bank){
  const {b,site}=ctx,deck=site.streets.find(r=>r.type==='bridge')
  for(let s of [-1,1]){
    const pts=offset(deck.path,s*(deck.width*.5+deck.walk+.229)).filter(([x])=>x>26&&x<194)
    let lastPost=null,span=0
    const end=bank.at(-1),mouth=bank.at(-3)[0]+5.65
    let joined=false
    for(let i=1;i<pts.length;i++){
      const f=middle(pts[i-1],pts[i]),n=Math.ceil(dist(pts[i-1],pts[i])/2.814),w=dist(pts[i-1],pts[i])/n
      for(let j=0;j<n;j++){
        const g=f.sub((j+.5-n*.5)*w,0)
        // Merge the outer railing into the quay wall at the west end. The
        // former parallel spans trapped walkers between two rows of stone.
        if(s<0&&g.x>end[0]&&g.x<mouth){
          if(!joined&&lastPost){
            const q=middle(end,lastPost),L=dist(end,lastPost)
            b.cub(q,0,.11,0,L,.328,.412,0xb9b4a7,M.slate)
            site.block(...q(),L,.341,q.a,'rail',1.217)
            place(ctx,'rail-pier',frame(...end,q.a),.038,endStone,214)
            place(ctx,'lake-rail',q,.038,tubeSpan,224,L/2.779)
            joined=true
          }
          continue
        }
        // Leave a gap at the junction with the winding lake trail.
        if([-.494,0,.494].some(t=>site.roadAt(...g(t*w,0),.719,deck)))continue
        const a=g.sub(-w/2,0),p=g.sub(w/2,0)
        b.cub(g,0,-.194,0,w+.066,.781,.514,0xb6b2a7,M.rock)
        b.cub(g,0,.191,0,w+.058,.122,.535,0xd3cfc3,M.granite)
        site.block(...g(),w,.341,g.a,'rail',1.217)
        if(!lastPost||dist(lastPost,a())>.079)place(ctx,'rail-pier',a,.038,endStone,214)
        place(ctx,'lake-rail',g,.038,tubeSpan,224,w/2.779)
        if(++span%3)place(ctx,'rail-post',p,.038,railPost,214)
        else place(ctx,'rail-pier',p,.038,endStone,214)
        lastPost=p()
      }
    }
  }
}

// Four grey masonry screens beside the lakeside pavilion. The inscriptions
// run in traditional order, right to left, as viewed from across the lake.
export function engravedWalls(ctx,f){
  const {site,b}=ctx,rand=rng(3327)
  const colors=[0x9a9389,0x8c8a85,0xb4ada1,0x9c9994,0xb5ad99,0xa1a09c],words=['创新','进取','求实','勤奋']
  site.plaza(...f(0,2.27),12.261,6.938,f.a,'stone')
  ctx.waterGrove=[[-.16,-4.323,1.15],[-5.651,-8.173,1.157],[-14.97,-14.473,1.21],[-10.24,-17.357,.914],
    [-4.729,-19.417,1.287],[3.26,-12.412,.967],[.874,-16.64,1.314]].map(([x,z,k])=>[...f(x,z),k,'camphor'])
  for(let k=0;k<4;k++){
    const g=f.sub((k-1.5)*2.831,0)
    b.cub(g,0,1.308,0,2.231,2.642,.712,0x786f62,M.slate)
    b.cub(g,0,.073,0,2.437,.257,.936,0x736e69,M.slate)
    b.cub(g,0,.246,0,2.389,.129,.869,0xb0aba2,M.granite)
    b.cub(g,0,2.717,0,2.308,.129,.845,0x979389,M.granite)
    b.cub(g,0,2.806,0,2.26,.047,.781,0xb4b1a2,M.granite)
    for(let j=0;j<8;j++){
      let x=-1.14
      const h=.451+.295*j
      while(x<1.09){
        let w=rand(.413,.721)
        if(x+w>.811)w=1.14-x
        const col=colors[Math.floor(rand(0,6))]
        b.cub(g,x+w/2,h,0,w-.012,.282,rand(.748,.837),col,M.granite)
        x+=w
      }
    }
    const face=g.sub(0,.342)
    b.cub(face,0,1.892,0,1.237,1.798,.166,0xa38f6d,M.slate)
    for(let j=0;j<9;j++){
      const x=(j-4)*.133
      for(let i=0;i<16;i++){
        b.cub(face,x+((i%2)*.019-.012),1.042+i*.107,.101,.128,.101,.047,(i+j)%3?0xcaab7c:0xe0c69a,M.brick)
      }
    }
    b.cub(face,0,1.88,.143,.698,1.746,.114,0xddd4b8,M.granite)
    b.cub(face,0,1.891,.199,.638,1.701,.035,0xfff6df,M.wall)
    for(let j=0;j<2;j++){
      const uv=b.atlas.text(words[k][j],{font:kai,size:83,bold:500})
      b.face(face,.008,2.315-j*.833,.222,.578,.684,0x835d2d,M.sign,1,1,uv)
      b.face(face,0,2.327-j*.833,.225,.578,.684,0xefbb57,M.gilded,1,1,uv)
    }
    const box=g.sub(0,.892)
    b.cub(box,0,.085,0,2.617,.237,.709,0xaaa393,M.granite)
    b.cub(box,0,.201,0,2.514,.028,.619,0x695443,M.gravel)
    ctx.beds.push({f:box,w:2.495,d:.616,h:.198,rise:.418,flower:'green'})
    site.block(...g(0,.376),2.613,1.701,g.a,'prop',2.828)
  }
  for(const s of [-1,1]){
    const lamp=f.sub(s*5.914,.394)
    b.cub(lamp,0,.294,0,.269,.671,.263,0x354353,M.metal)
    b.cub(lamp,0,.627,0,.31,.164,.309,0xffe8bc,M.light)
    b.cub(lamp,0,.746,0,.383,.057,.392,0x535a56,M.metal)
    site.pole(...lamp(),.19,'light',.806)
    site.lights.push({x:lamp.x,z:lamp.z,y:.627,r:4.1})
  }
}
