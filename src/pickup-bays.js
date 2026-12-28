import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy,whiteTile} from './route-facade.js'
import {shopLight} from './arcade-light.js'

const frame=0xe1d7bb,ochre=0xe3b736,base=.32,step=.223

// Eight rows of inset windows. A few are glowing and the remaining
// doors have a dark recess behind a brushed aluminium surround.
function door(b,f,on,loaded){
  const tint=on?0xffdc52:0x343630
  b.box(0,0,0,.218,.207,.049,frame,0,M.panel)
  b.face(f,0,.001,.026,.182,.146,0x665f50,M.metal)
  b.cub(f,0,.003,.031,.171,.126,.007,tint,on?M.lightBox:M.pane)
  b.cub(f,0,-.069,.037,.187,.012,.033,on?0xffef91:0x817c73,M.metal)
  b.cub(f,-.098,.016,.027,.012,.127,.016,0x8d896d,M.metal)
  b.cub(f,.089,-.012,.037,.012,.058,.012,0xbab097,M.metal)
  b.cub(f,-.038,.084,.028,.088,.01,.004,0xb0a98e,M.panel)
  if(loaded){
    b.face(f,-.023,-.011,.036,.108,.086,0x969f96,M.canvas)
    b.face(f,-.008,.013,.037,.054,.019,0xd6d0c5,M.paint)
  }
}

function crate(b,f){
  const blue=0x345791,edge=0x486fa6
  b.box(0,.018,0,.476,.036,.368,blue,0,M.panel)
  for(let i=0;i<4;i++){
    const g=f.sub(0,0,i*Math.PI/2),w=i%2?.348:.49,d=i%2?.239:.169
    b.cub(g,0,.139,d,w,.258,.021,blue,M.panel)
    b.cub(g,0,.307,d,w,.043,.023,blue,M.panel)
    b.cub(g,0,.275,d,w,.035,.017,0x193357,M.metal)
    for(const y of [.047,.201,.239,.323])b.cub(g,0,y,d+.014,w,.012,.034,edge,M.panel)
    for(let j=-3;j<=3;j++)b.cub(g,j*w*.156,.174,d+.014,.011,.299,.033,edge,M.panel)
  }
}
function bank(ctx,f,cols,lan){
  const {site,b}=ctx,w=cols*step+.078
  const yellow=lan?0xe5b426:0xebc541
  b.cub(f,0,1.271,0,w,1.883,.496,0xa28b54,M.metal)
  b.cub(f,0,.391,0,w+.062,.138,.557,ochre,M.metal)
  b.cub(f,0,.336,0,w+.012,.024,.513,0x585852,M.metal)
  b.cub(f,0,2.189,.027,w+.052,.143,.563,yellow,M.metal)
  for(const s of [-1,1]){
    b.cub(f,s*(w*.5-.012),1.341,0,.042,1.815,.549,yellow,M.panel)
    b.cub(f,s*(w*.5-.029),1.341,.282,.031,1.766,.021,ochre,M.metal)
  }
  let lit=0
  for(let j=0;j<cols;j++)for(let i=0;i<8;i++){
    const k=lan?cols-1-j:j,x=(j-(cols-1)*.5)*step
    const on=lan?k<3&&i!==7||k===10&&i>4||k===8&&i===1||k===9&&i%2===0&&i<5:
      k<7&&i<7&&(k*3+i)%5!==0||k===8&&i===2||k===11&&i===6
    if(on)lit++
    const loaded=!on&&((k+17*i)%11<2)
    place(ctx,'takeaway:'+(on?'filled':loaded?'bag':'empty'),f.sub(x,.258),.565+i*.209,
      (b,q)=>door(b,q,on,loaded),71)
    if(on&&((lan&&k===1)||(!lan&&k===2))&&i===3){
      // Reader on the end panel, below its small colour display.
      b.cub(f,x,1.321,.322,.186,.439,.033,frame,M.metal)
      b.cub(f,x,1.359,.343,.147,.211,.027,0x3d3b37,M.panel)
      b.face(f,x,1.382,.361,.103,.107,0x9bc5cd,M.lightBox)
      b.cub(f,x,1.181,.359,.102,.044,.044,0x494648,M.metal)
    }
  }
  if(lan){
    b.cub(f,0,2.511,.055,w+.04,.066,.917,yellow,M.metal)
    b.cub(f,0,2.482,.503,w+.036,.074,.017,ochre,M.metal)
    for(let i=-2;i<=2;i++){
      const u=i*w*.221
      b.cub(f,u,2.361,-.005,.041,.218,.074,frame,M.metal)
      b.rod(point(f,u,2.264,.018),point(f,u,2.489,.389),.014,frame,6)
    }
  }
  const body=site.block(...f(),w,.573,f.a,'prop',lan?2.55:2.281)
  const q=f.sub(lan?-.422:-.963,.665,lan?.093:-.178)
  place(ctx,'takeaway:blue-crate',q,base,crate,56)
  const tray=site.block(...q(),.506,.374,q.a,'prop',.648)
  shopLight(site,f.sub(lan?.837:-.862,.297),1.032,.528,2.978,[.622,.45,.083])
  shopLight(site,f.sub(lan?-.687:.422,.292),1.233,.691,2.617,[.239,.176,.065])
  return {body,tray,lit,count:cols*8}
}

// Unpacked water and light cartons on the open rack just inside Lan.
function rack(ctx,g){
  const {site,b}=ctx,bar=0x303637
  for(const s of [-1,1])for(const z of [-.242,.242]){
    b.cub(g,.909*s,1.348,z,.024,2.038,.024,bar,M.metal)
    b.cub(g,.909*s,.382,z,.049,.072,.049,bar,M.metal)
  }
  for(let j=0;j<4;j++){
    const y=.518+.565*j
    b.cub(g,0,y,0,1.851,.046,.487,bar,M.metal)
    b.cub(g,0,y+.087,-.239,1.865,.129,.014,bar,M.perforated)
    for(let t of [-1,1])b.cub(g,.912*t,y+.079,0,.018,.105,.487,bar,M.wire)
    if(j>2)break
    for(let i=0;i<5;i++){
      const u=(i-2)*.336
      const c=[0xd3b083,0xa59c92,0xd9d5c9,0xb49e7f,0x85818b][(i+3*j)%5]
      if(j===1&&i===2||i===3&&j===2)continue
      if(j===0&&i===0||i===4&&j===1){
        for(let k=0;k<3;k++){
          const p=g(u+.092*(k-1),.081)
          b.post(...p,y+.025,y+.276,.044,0x91acc5,8,.047,M.panel)
          b.post(...p,y+.275,y+.316,.047,0xa3b7c7,8,.016,M.pane)
          b.post(...p,y+.31,y+.342,.022,0x4556a2,8,.022,M.paint)
          b.post(...p,y+.075,y+.169,.049,0x6a7fbd,8,.049,M.paint)
        }
      }else{
        const h=.367-.069*((5-i+2*j)%4)
        b.cub(g,u,y+.024+h*.5,.013,.311,h,.364,c,M.canvas)
        b.cub(g,u,y+.024+h*.5,.017,.044,h+.005,.365,0xe3c398,M.panel)
        b.face(g,u-.06,y+.037+h*.5,.197,.148,.092,0xebebdb,M.panel)
        for(let l=-1;l<=1;l++)b.face(g,u-.062,y+.036+h*.5+.016*l,.199,.103,.006,0x323943)
      }
    }
  }
  site.block(...g(),1.879,.525,g.a,'prop',2.381)
  const m=g.sub(1.314,.329,.174)
  place(ctx,'takeaway:blue-crate',m,base,crate,51)
  site.block(...m(),.504,.379,m.a,'prop',.657)
  shopLight(site,g.sub(0,.471),2.731,2.328,4.809,[.825,.834,.776])
}
// The white surround behind the parcel rack, the square pier with its
// little blue notice, and the downlit reveal of the covered crossing.
function lanThreshold(ctx,L){
  const {b,site}=ctx,f=L.g.sub(L.gate,0)
  b.cub(f,-2.627,2.318,-.815,2.553,4.011,.177,0xddd9cb,M.arcadeTile)
  b.cub(f,-2.628,2.965,-.687,2.587,.213,.187,alloy,M.metal)
  b.cub(f,-2.628,3.052,-.506,2.416,.059,.418,whiteTile,M.metal)
  b.cub(f,-2.631,3.007,-.382,2.318,.038,.089,0xfff7e5,M.lightBox)
  site.block(...f(-2.627,-.815),2.553,.18,f.a,'wall',4.329)
  for(const [x,z,r] of [[-1.665,.684,.453],[1.747,4.693,.546]]){
    const q=f.sub(x,z)
    b.cub(q,0,2.373,0,r,4.119,r,whiteTile,M.arcadeTile)
    b.cub(q,0,.398,0,r+.029,.169,r+.033,0x666465,M.granite)
    b.cub(q,0,4.369,0,r+.097,.217,r+.106,whiteTile,M.panel)
    site.block(...q(),r+.027,r+.031,q.a,'column',4.471)
    if(x<0){
      const front=q.sub(0,r*.5+.014)
      b.cub(front,0,2.516,0,.334,.473,.024,0x2a4480,M.panel)
      b.label(front,0,2.623,.015,.201,.147,'驿站',whiteTile,{size:17})
      b.label(front,0,2.411,.015,.285,.081,'取件处',whiteTile,{size:14})
      for(let j of [-1,1])b.cub(q,.211*j,2.345,.22,.017,3.698,.022,0xb7a688,M.metal)
    }
  }
  // The narrow glazed skylight continues above the six-metre opening.
  // An opaque header shades the exit looking south.
  b.cub(f,1.76,4.059,2.371,.579,.877,5.218,whiteTile,M.arcadeTile)
  b.cub(f,1.732,3.615,2.371,.648,.067,5.266,alloy,M.metal)
  site.block(...f(1.76,2.371),.648,5.266,f.a,'roof',4.497,3.588)
  for(let s of [-1,1])b.cub(f,1.466,3.779,2.365+s*1.309,.035,.086,2.396,0xe2ceff,M.lightBox)
  b.cub(f,-.236,4.338,2.356,3.38,.207,3.883,0xd7d4cf,M.soffit)
  for(let i=-3;i<=3;i++)b.cub(f,-.238,4.207,2.377+i*.552,3.413,.066,.045,alloy,M.metal)
  shopLight(site,f.sub(.573,1.489),2.113,3.951,4.725,[.248,.208,.263],.097)
  shopLight(site,f.sub(2.489,2.277),2.311,3.473,3.932,[.096,.055,.124],.038)
}

export function pickupBays(ctx,L,E){
  const {site,b}=ctx
  const l=L.g.sub(L.gate-2.703,4.799,Math.PI),e=E.g.sub(E.gate+3.587,-1.092,-Math.PI/2)
  site.southRide.pickup=[bank(ctx,l,12,true),bank(ctx,e,14,false)]
  rack(ctx,L.g.sub(L.gate-2.802,-.399))
  lanThreshold(ctx,L)
  // The slatted white soffit continues across the right-hand opening.
  // Stop it just before the tall, transparent part of the entrance.
  const g=L.g.sub(L.gate-2.98,2.339)
  b.cub(g,0,4.524,0,4.231,.159,3.731,0x41494f,M.soffit)
  for(let i=-11;i<=11;i++){
    b.cub(g,0,4.416,.158*i,4.229,.125,.067,0xdededa,M.metal)
    if(i===-8||i===7)b.cub(g,0,4.348,i*.158,3.877,.023,.106,0xf5f5e8,M.lightBox)
  }
  shopLight(site,g,4.177,4.973,3.936,[.485,.472,.426],.435)
}
