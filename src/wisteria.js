import {frame,TAU,rng,lerp,smooth} from './math.js'
import {M} from './mesh.js'
import {sweep} from './spline.js'
import {place} from './details.js'
import {dx} from './dingxin.js'

// One-sided C ribs: the outside of the curve is on the hill, the lip
// floats over the eastern part of the footpath. The three-dimensional
// training wires, trunks, new shoots and flower heads use the same spine.
const {mid,rx,ry,cy}=dx.arc,start=-.82,end=2.407
const arc=(a,z=0,off=0)=>[(rx+off)*Math.cos(a),cy+(ry+off)*Math.sin(a),z]
const facing=0xe4e3d6
const length=dx.pitch*dx.bays
function rib(b){
  const ring=(a,r,z)=>arc(a,z,r)
  const rim=[[-.099,.084],[-.09,.093],[.082,.093],[.099,.076],[.099,-.076],[.082,-.093],[-.09,-.093],[-.099,-.084]]
  for(let i=0;i<44;i++){
    const a=lerp(start,end,i/44),next=lerp(start,end,(i+1)/44)
    for(let j=0;j<rim.length;j++){
      const p=rim[j],q=rim[(j+1)%rim.length]
      const v=ring(a,...p),u=ring(a,...q),w=ring(next,...q),t=ring(next,...p)
      b.quad(v,u,w,t,j===7?0xd3d0c0:facing,M.trellis)
      if(i===43)b.tri(t,w,arc(next),facing,M.rock)
    }
  }
  // Bent steel angle on each flange, with recessed rivet heads.
  for(let i=0;i<44;i++){
    const a=lerp(start,end,i/44),q=lerp(start,end,(i+1)/44)
    for(const s of [-1,1]){
      b.quad(arc(a,.094*s,-.059),arc(a,.094*s,-.102),arc(q,.094*s,-.102),arc(q,.094*s,-.059),0xc4cbc0,M.trellis)
      if(i%6===1||i===43){
        for(let t of [-1,1])b.rod(arc(a,.088*t,.044*s),arc(a,.101*t,.044*s),.012,0xa1917a,6,.012,M.metal)
      }
    }
  }
  const [x,y]=arc(start)
  b.box(x,y+.01,0,.386,.213,.43,0xa5a08c,0,M.rock)
  b.box(x,y+.117,0,.295,.037,.345,0x787e74,0,M.metal)
  for(const s of [-1,1])for(const k of [-1,1])b.post(x+s*.117,k*.144,.111,.164,.014,0x776b57,6)
}
function ties(b){
  for(let i=0;i<29;i++){
    const a=lerp(start+.09,end-.012,i/28)
    const p=arc(a,0,.027),q=arc(a,-dx.pitch,.027)
    const rad=i%4?.014:.029
    b.rod(p,q,rad,i%4?0x67624f:0xb0a891,6,rad,M.metal,false)
    if(i%4)continue
    // End saddles hold the longitudinal bars just off the edge of the rib.
    for(const z of [0,-dx.pitch])b.rod(arc(a,z,-.078),arc(a,z,.082),.044,0x9e8979,6,.044,M.metal)
  }
}

// The two outermost ribs overhang the last field of wires. Carry a pair
// of leaders all the way from the gravel around their flanges, so even
// the thinnest end shoots start on wood when seen from the hill side.
function endLeaders(b,side){
  const n=133
  return [-1,1].map(edge=>{
    const path=Array.from({length:n+1},(_,i)=>{
      const t=i/n,a=lerp(start,end,t),phase=edge*side
      // Both stems leave the gravel behind the base plate. The slimmer
      // one then turns around the exposed side onto the inner flange.
      const root=smooth(i/6),turn=edge<0?smooth((i-6)/9):0
      const wiggle=.024*Math.cos(t*67+phase)+.026*Math.sin(t*37+side)
      const radial=(.162+wiggle)*(1-2*turn)
      const outward=.144+.044*Math.cos(t*43+phase)+.032*Math.sin(t*88+edge)
      const z=lerp(-.474-edge*.049,Math.max(.196-.028*Math.abs(turn*2-1),outward),root)
      const p=arc(a,side*z,radial)
      if(i<6){
        p[0]=lerp(2.593+edge*.061,p[0],root)
        p[1]=lerp(-.028+i*.077,p[1],root)
      }
      if(turn>0&&turn<1)p[2]+=side*.034*Math.sin(turn*Math.PI)
      return p
    })
    const base=edge>0?.047:.028
    sweep(b,path,path.map((_,i)=>base*(1-.702*i/n)*(.963+.108*Math.sin(i*.85))),
      edge>0?0x67432b:0x80583a,M.vine,7,(i,a)=>1+.149*Math.sin(a*3+i*.24))
    return a=>path[Math.round((a-start)/(end-start)*n)]
  })
}

function youngShoot(b,p,side,r){
  const turn=r(-1.41,1.41),s=Math.sin(turn),c=side*Math.cos(turn)
  const stem=Array.from({length:7},(_,i)=>{
    const t=i/6,d=t*.221
    return [p[0]+s*d,p[1]-.151*t*t,p[2]+c*d]
  })
  sweep(b,stem,stem.map((_,i)=>.0037-i*.00045),0x71642f,M.vine,4)
  const tone=[0x79a633,0x7fa13d,0x688a2d,0x8aa842]
  for(let i=1;i<7;i++)for(const sign of i===6?[0]:[1,-1]){
    const o=stem[i],size=r(.052,.104),color=tone[(i+sign)%4]
    const a=turn+sign*1.193,u=Math.sin(a)*size,v=Math.cos(a)*side*size
    const leaf=(x,y,h)=>[o[0]+x*u-y*v,o[1]+size*h,o[2]+x*v+y*u]
    const midrib=leaf(.489,0,-.028),tip=leaf(1,0,-.355)
    for(const e of [-1,1]){
      const edge=leaf(.425,e*.237,-.115)
      b.tri(o,midrib,edge,color,M.leaflet,.913+.114*e)
      b.tri(midrib,tip,edge,color,M.leaflet,.935+.095*e)
    }
  }
}

function spurs(b,side){
  const r=rng(63452+side),fresh=rng(4854+side)
  const leaders=endLeaders(b,side)
  for(let i=0;i<32;i++){
    const a=r(-.701,2.396),q=Math.min(end+.073,a+r(.128,.694)),u=r(-.126,.103)
    const seed=r(-3.14,3.14),span=r(.15,.37),y=r(.081,.447)
    const base=leaders[u>0?1:0](a)
    const at=t=>{
      const theta=seed+9.23*t,rad=u+Math.sin(theta)*span*.54
      const swing=smooth(t*3.9)
      const p=arc(lerp(a,q,t),side*(.213+t*.186+span*.204*Math.cos(theta)),rad)
      p[0]=lerp(base[0],p[0],swing)
      p[2]=lerp(base[2],p[2],swing)
      p[1]+=(base[1]-arc(a)[1])*(1-swing)
      if(!t)return base
      p[1]=Math.max(p[0]<1.612?2.719:-.064,p[1]-y*t*t*t)
      return p
    }
    const line=Array.from({length:25},(_,k)=>at(k/24))
    const bark=[0x6e5131,0x765134,0x483325,0x583926,0x775124][i%5]
    const width=r(.009,u>0?.026:.019)*(1-.4*(a+.71)/3.11)
    if(i%3!==1||a<.17)youngShoot(b,line[14+i%11],side,fresh)
    sweep(b,line,line.map((_,k)=>lerp(width,.00217,k/24)),bark,M.vine,5)
    for(let j=0;j<2;j++){
      const base=line[8+j*11],dir=r(-1,1),w=r(.024,.064)
      const tie=Array.from({length:15},(_,k)=>{
        const t=k/14,theta=t*12.58
        return [base[0]+dir*.21*t+w*Math.sin(theta),base[1]-.351*t+.068*Math.sin(t*3.14),
          base[2]+side*(.206*t+w*(1-Math.cos(theta)))]
      })
      sweep(b,tie,tie.map((_,j)=>.0049-.000221*j),bark,M.vine,3)
    }
  }
}

// A fluted root collar and winding wood. Branches start on the parent
// spline, so their joints are continuous when seen from below the arch.
function rootstock(b,pts,j,variant,tone,rad){
  const r=rng(5914+variant*818+j*47),root=pts[1]
  for(const sign of [-1,1]){
    const w=r(.17,.43),toe=Math.max(2.29,root[0]+r(-.069,.12))
    const limb=[pts[2],root,[toe,.127,root[2]+sign*w*.198],
      [toe+.068,.08,root[2]+sign*w*.493],[toe+.197,.032,root[2]+sign*w*.831],
      [toe+.211,-.027,root[2]+sign*w]]
    sweep(b,limb,[.048,rad*.937,.079,.043,.027,.011],tone,M.vine,7,
      (i,a)=>1+.166*Math.sin(3*a-.743*i))
  }
  const side=j%2?-1:1
  const cable=pts.slice(1,21).map(([x,y,z],k)=>{
    const angle=side*(k*1.091+j)+variant,depth=Math.sin(angle)*rad*(1-k*.019)
    return [x+depth*.743,y-.55*depth,z+Math.cos(angle)*rad*(1-k*.016)]
  })
  cable[0]=pts[1];cable[19]=pts[20]
  sweep(b,cable,cable.map((_,i)=>.038-.00153*i),j%2?0x553521:0x866342,M.vine,5)
  for(let k=0;k<3;k++){
    const start=1+Math.floor(r(0,10)),v=pts[start],delta=side*r(.381,.717)
    const stop=pts[start+5],reach=r(.12,.279)
    const line=Array.from({length:9},(_,i)=>{
      if(!i)return v
      const t=i/8,u=reach*Math.sin(Math.PI*t)
      return [Math.max(2.349,lerp(v[0],stop[0],t)-u+.081*Math.sin(13*t)),
        lerp(v[1],stop[1],t)+u*Math.sin(t*8.1+j),lerp(v[2],stop[2],t)+delta*Math.sin(t*2.61)]
    })
    sweep(b,line,line.map((_,i)=>.026-i*.00286),k===1?tone:0x685039,M.vine,4)
    const base=line[5],tip=line[7]
    const spur=[base,[base[0]-.092,base[1]-.068,base[2]-.04*side],
      [base[0]-.126,base[1]-.151,base[2]-.103*side],
      [lerp(tip[0],base[0],.7)-.133,base[1]-.224,base[2]-.173*side]]
    sweep(b,spur,[.009,.006,.004,.001],0x806544,M.vine,3)
  }
}

function trunk(b,variant){
  const r=rng(31418+variant*421)
  for(let j=0;j<4;j++){
    const shift=r(-.21,.21),root=j%2?-.915:.27
    const a0=lerp(start,-.71,r()),a1=r(1.829,2.526)
    const offset=r(-.17,.28)
    const tangle=t=>{
      const a=lerp(a0,a1,t)
      const z=root+shift+(.17*Math.sin(t*12+j*3.14+variant)+offset)*(.27+t*.88)+.07*Math.cos(t*23+j)
      const d=shift*Math.sin(t*18+j)+.073*Math.sin(t*32+j*3.12+variant)+.078*j/4
      return arc(a,z,d)
    }
    const pts=Array.from({length:38},(_,k)=>tangle(k/37))
    pts[0][1]=-.073
    const rad=r(.054,.111)
    const tone=[0x755539,0x61442d,0x927252,0x65533e][j]
    sweep(b,pts,pts.map((_,i)=>rad*(1.03-.928*(i/37)**1.16)),tone,M.vine,8,
      (i,a)=>1+.112*Math.cos(a*5+.283*i)+.092*Math.sin(a*3+.45*i))
    rootstock(b,pts,j,variant,tone,rad)
    for(let k=0;k<8;k++){
      const v=r(.056,.918),t=lerp(a0,a1,v),off=r(-.93,.86)
      const branch=[tangle(v)]
      const bx=branch[0][2]
      for(let m=1;m<=8;m++){
        const q=m/8
        branch.push(arc(t+q*.429,bx+q*off+.148*Math.sin(q*12+j)*q,.026+.139*Math.sin(q*8+k)))
      }
      sweep(b,branch,branch.map((_,i)=>lerp(.024,.004,i/8)),tone,M.vine,4)
      if(!k||t<.2)continue
      for(let n=0;n<2;n++){
        const p=branch[4+n],x=p[0]+r(-.472,.192),z=p[2]+r(-.36,.37)
        const q=[lerp(p[0],x,.46),p[1]+r(-.21,.097),lerp(p[2],z,.39)]
        const u=[x,p[1]+r(-.529,.155),z]
        sweep(b,[p,q,u],[.009,.005,.002],0x715335,M.vine,3)
      }
    }
  }
}
// Woody laterals between the primary stems. Follow the actual ellipse
// as the shoots pass in and out of the old runner rather than filling the
// back of the bench with a flat leaf panel.
function laterals(b,variant){
  const r=rng(7104+variant*781)
  for(let j=0;j<3;j++){
    const startZ=-1.73+j*.655+r(-.32,.11),side=j%2?1:-1
    const bend=r(.68,1.6),reach=r(1.39,2.17)
    const radius=r(.032,.058),tone=[0x624731,0x523c29,0x86613e][j]
    const stem=Array.from({length:18},(_,k)=>{
      const t=k/17,z=startZ+.196*Math.sin(t*16+j)+side*bend*t
      const a=-.793+reach*t
      return arc(a,z,.151+.128*Math.cos(t*14+variant)+.067*Math.sin(t*46))
    })
    stem[0][1]=-.026
    sweep(b,stem,stem.map((_,i)=>radius*(1-.84*i/17)),tone,M.vine,6)
    for(let k=0;k<12;k++){
      const i=Math.floor(r(2,14)),a=-.793+i*reach/17
      const z=stem[i][2],dz=(k%2?1:-1)*r(.53,1.274),da=r(-.281,.626)
      const sprout=[stem[i]]
      for(let n=1;n<=6;n++){
        const t=n/6
        sprout.push(arc(a+da*t+r(-.047,.047),z+dz*t,.056+.147*Math.sin(t*8+k)))
      }
      sweep(b,sprout,[.017,.014,.011,.009,.006,.003,.0014],tone,M.vine,3)
      const p=sprout[3],q=sprout[4]
      const fork=[p,[q[0]-.094,q[1]-.038,p[2]+.07],[q[0]-.064,q[1]-.143,p[2]+.136]]
      sweep(b,fork,[.0079,.0041,.0009],tone,M.vine,3)
    }
  }
}

// A cluster of small, keeled fallen petals. Positions are skewed toward
// the foot of the arbour, with loose trails extending into the open lane.
function drift(b,index){
  const r=rng(5192+index*378)
  for(let j=0;j<46;j++){
    const x=r(-.49,.49),z=r(-.48,.48),a=r(0,TAU)
    const f=frame(x,z,a),length=r(.015,.034),w=length*r(.36,.7)
    const tint=[0xa899d6,0xddd5fc,0xe8e1ff,0xcac0ed,0xf8f4ff,0xb4a5de,0xd6d1ec,0xd6d3fc][j%8]
    const p=(u,h,v)=>{const [x,z]=f(u*w,length*v);return [x,h,z]}
    const g=p(0,.001,-.5),c=p(0,.003,.13)
    for(const s of [-1,1]){
      const q=p(.73*s,.005,.24),t=p(.53*s,.004,.574)
      b.tri(g,c,q,tint,0,s>0?.77:1)
      b.tri(q,c,t,tint)
      b.tri(t,c,p(0,.003,.412),tint)
    }
  }
}

export function timeWalk(ctx){
  const {site,b}=ctx,r=rng(888)
  const center=-dx.trellis-length*.5
  b.box(dx.right+.627,-.054,center,1.254,.132,length+1.78,0xc2b2a3,0,M.rock)
  b.floor(dx.right+.627,.014,center,1.254,length+1.78,0xd0b8a3,0,M.paving)
  b.box(26.276,.017,center,.491,.045,length+1.704,0x655240,0,M.gravel)
  b.box(26.057,.062,center,.068,.095,length+1.801,0x8c8778,0,M.curb)
  b.box(dx.right+1.291,-.047,center,.129,.173,length+1.854,0xa39a85,0,M.rock)
  site.block(26.713,center,.856,length+.217,0,'prop',2.927)
  // A low camera is clear under the soffit. A rising orbit shortens smoothly.
  site.block(24.088,center,5.636,length+.27,0,'canopy',4.484,3.218)
  for(let i=0;i<=dx.bays;i++){
    const z=-dx.trellis-i*dx.pitch,f=frame(mid,z)
    const outside=i===0?.607:i===dx.bays?-.607:0
    place(ctx,'C-rib',f.sub(0,outside),0,rib,216,1,1,outside?1.56:1)
    if(outside){
      const s=Math.sign(outside)
      place(ctx,'vine-ends-'+s,f.sub(0,outside),0,b=>spurs(b,s),52,1,1,1,false)
    }
    site.block(26.058,z+outside,.409,outside?.704:.452,0,'prop',.678)
    if(i===dx.bays)break
    const front=i===0?.607:0,back=i===dx.bays-1?.607:0
    place(ctx,'wisteria-wire',f.sub(0,front),0,ties,146,1,1,1+(front+back)/dx.pitch)
    const variant=(i*7+(i>>2))%5
    // Keep the loose shoots of the first rootstock behind the wide
    // terminal flange. Only the two trained leaders reach its front.
    place(ctx,'wisteria-twist-'+variant,f.sub(0,-front),0,b=>trunk(b,variant),117)
    place(ctx,'woven-vines-'+variant,f,0,b=>laterals(b,variant),64,1,1,1,false)
    const t=rng(29475+i*334),bed=f.sub(2.623,-dx.pitch*.5)
    ctx.beds.push({f:bed,w:.492,d:dx.pitch-.528,h:.036,rise:t(.227,.492),flower:'green'})
    b.near(36,()=>{
      for(let n=0;n<19;n++){
        const [x,z]=bed(t(-.171,.098),t(-1.084,1.083))
        b.ball(x,.04,z,t(.026,.069),t(.018,.031),t(.029,.063),
          [0x97836b,0x645746,0x766b5a,0xa18d71][n%4],5,3,M.rock)
      }
    })
    for(let k=0;k<13;k++){
      const x=dx.right-.564-4.277*r()**2.1
      const j=Math.floor(r(0,4)),scale=r(.506,1.19)
      const s=frame(x,z+r(-dx.pitch-.17,.17),r(0,TAU))
      place(ctx,'lilac-fall-'+j,s,dx.y+.0011,b=>drift(b,j),23,scale,1,scale,false)
    }
  }
}

// Location of a hanging raceme, anchored to a real leader or wire. Unlike
// the outer leaf mass, flowers fall nearly vertically at every rib angle.
function tassel(b,r){
  const x=r(-.12,.12),z=r(-.13,.13),h=r(.39,.714)
  const root=t=>[x*t*t,-h*t,z*t*t]
  const points=Array.from({length:7},(_,i)=>root(i/6))
  sweep(b,points,points.map((_,i)=>.0037-i*.00037),0x839547,M.vine,4)
  const colours=[0xaea4df,0xd4c8f3,0x8c7ac7,0xd9d5ff,0x958fcc,0xbaa8fb]
  for(let j=0;j<42;j++){
    const t=(j+1)/43,a=j*2.3982+.27*Math.sin(j),p=root(t)
    const d=r(.036,.082)*(1.01-.726*t)
    const rad=d*.527,s=Math.sin(a),c=Math.cos(a),tint=colours[j%6]
    const v=(u,w,y)=>[p[0]+s*u*d+c*w*rad,p[1]+y*rad,p[2]+c*u*d-s*w*rad]
    const lip=v(1.03,0,-.32),bud=v(.81,0,-.88),tail=v(.934,0,-1.74)
    b.tri(p,v(.72,.174,-.47),v(.72,-.185,-.45),0x738647)
    // The broad dorsal standard and the two wings fold over a paler keel.
    for(let sign of [-1,1]){
      const side=v(.868,.748*sign,-.14),end=v(1.071,.46*sign,.407)
      b.tri(p,side,lip,tint,0,.68)
      b.tri(side,end,lip,0xd6cdff)
      b.tri(p,bud,side,tint)
      b.tri(side,bud,tail,tint,0,.86)
      b.tri(bud,v(.97,.215*sign,-.98),tail,0xf4edff)
    }
  }
}

export function flowersOnRibs(ctx,mesh,use,finish,card){
  const r=rng(9285)
  const spray=mesh(),cluster=mesh(),pendant=mesh(),twig=mesh()
  const leaf=[0x95b542,0x748f2c,0x80ab38,0x86ad3b,0x57812b,0x7c9c40]
  for(let k=0;k<8;k++){
    const a=2.399*k
    card(spray,k%3===1?14:4,Math.sin(a)*.317,r(-.13,.129),Math.cos(a)*.317,
      r(.88,1.47),r(.874,1.328),a,r(-1.54,1.52),leaf[k%6],[0,-.14,0],r(-1,1),.178)
    if(k<3)card(cluster,10,Math.sin(a)*.141,-.309,Math.cos(a)*.141,.563,.803,
      a,r(-.15,.15),0xf2f0ff,[0,-.427,0],r(-.116,.116),.07)
    if(!k)tassel(pendant,r)
  }
  // Paired leaflets and a winding shoot are visible just beyond the rim.
  const branch=Array.from({length:10},(_,k)=>[.054*Math.sin(k*.64),-.0079*k*k,.083*k])
  sweep(twig,branch,branch.map((_,i)=>.0074-.00062*i),0x5e6034,M.vine,4)
  for(const [i,p] of branch.entries()){
    for(const side of [-1,1]){
      const n=r(.063,.188)
      const v=(u,h,w)=>[p[0]+u*side*n,p[1]+n*h,p[2]+n*w]
      const c=v(.51,-.057,.223),tip=v(1,-.43,.457),t=leaf[i%6]
      for(const s of [-1,1]){
        const m=v(.48+.12*s,-.138,.219-.183*s)
        twig.tri(p,m,c,t,M.leaflet,1-.1*s)
        twig.tri(c,m,tip,t,M.leaflet,.94-.086*s)
      }
    }
  }
  const leaves=use(spray,151,21,true),bundles=use(cluster,105,21,true)
  const old=rng(6434)
  const bells=use(pendant,12,7,false),buds=use(twig,23,12,false)
  for(let i=0;i<dx.bays;i++){
    const at=t=>-dx.trellis-dx.pitch*(i+t)
    // Sunlight penetrates through a run of younger growth. The trellis
    // remains continuous overhead and both flowering entrances stay dense.
    const clear=1-.76*Math.exp(-(((i-12.4)/1.56)**2))
    const foliage=(a,x,y,z,rot,w,h,d)=>{
      const shape=a<.63?1:clear
      leaves.add(x,y,z,rot,w*shape,h*shape,d*shape)
    }
    for(let k=0;k<46;k++){
      const a=r(-.54,end+.042),d=r(.018,.32)
      const [x,y,z]=arc(a,at(r(0,1)),d)
      const size=r(.81,1.194)*(a<.57?.469:a<1.08?.795:1)
      foliage(a,x+mid,y,z,r(0,TAU),size,r(.69,1.13)*size,size)
      if(a>.626&&r()>(a<1.88?.779:.541)){
        const [u,h]=arc(a,0,a>1.81?r(-.14,.427):r(-.294,.112))
        const scale=r(.554,.923)*(.27+clear*.73)
        bundles.add(u+mid,h,z,r(0,TAU),scale,Math.min((h-2.456)*1.25,r(.546,1.014)*(.1+clear*.9)),scale)
      }
    }
    // Knotty screens between supports. Leaflets droop over the training
    // wires while the white foot of each end rib remains visible.
    for(let j=0;j<17;j++){
      const a=r(-.619,1.56),[x,y,z]=arc(a,at(r(.015,.987)),r(.118,.417))
      foliage(a,x+mid,y,z,r(0,TAU),r(.47,.917),r(.726,1.133),r(.771,1.117))
    }
    // Older foliage follows the laterals, shading the lower trellis.
    // Keep separate randomness so changing undergrowth never moves flowers.
    for(let j=0;j<12;j++){
      const a=old(-.486,.852),[x,y,z]=arc(a,at(old(.12,.941)),old(.06,.467))
      const h=old(.67,.992)
      foliage(a,x+mid,y,z,old(0,TAU),.751,h,1.043)
      if(j%2===0)buds.add(x+mid-.094,y,z,old(-2.55,-.97),.696,.813,.671)
    }
    for(let j=0;j<14;j++){
      const a=r(1.68,end+.029),[x,y,z]=arc(a,at(r(.016,.973)),r(.178,.531))
      foliage(a,x+mid,y,z,r(0,TAU),r(.84,1.194),r(1.11,1.49),r(.884,1.173))
    }
    for(let j=0;j<22;j++){
      const a=r(.27,end+.177),k=arc(a,at(r(0,1)),r(-.061,.38))
      const scale=r(.681,1.188)
      buds.add(k[0]+mid,k[1],k[2],r(0,TAU),scale,scale,scale)
    }
    for(let j=0;j<13;j++){
      const a=j%3?r(1.871,end+.035):r(.984,1.851)
      const [x,y,z]=arc(a,at(r(0,1)),r(-.25,.173))
      const s=r(.84,1.339)*(.36+.64*clear)
      bells.add(x+mid,y,z,r(0,TAU),s,Math.min((y-2.398)*1.324,r(.638,1.234)*(.1+clear*.9)),s)
    }
  }
  // Both entrances have a heavier brow of foliage. Racemes here emerge
  // on the outside of the leading rib, visible even from along the avenue.
  for(const north of [false,true]){
    const z=north?-dx.trellis-length:-dx.trellis
    const out=north?-1:1
    for(let j=0;j<71;j++){
      const angle=r(.20,2.5),u=r(.143,.534),d=r(.137,.803)
      const [x,h]=arc(angle,0,u)
      leaves.add(mid+x,h,z+d*out,r(0,TAU),r(.772,1.261),r(.784,1.31),r(.741,1.166))
      const size=r(.57,1.31)
      buds.add(mid+x,h,z+(.38+d)*out,r(-1.65,1.65),size,size,size)
      if(j%3&&angle>.49){
        const s=r(.526,.966)
        bundles.add(mid+x,h+.086,z+(.399+d)*out,r(-1.19,1.119),s,Math.min((h-2.317)*1.241,r(.659,1.233)),s)
      }
    }
  }
  // Bright, uneven cascades at the two mouths. The cluster cards keep
  // the silhouette, individual keel petals appear at walking distance.
  for(const dir of [-1,1]){
    const z=dir>0?-dx.trellis:-dx.trellis-length
    for(let j=0;j<13;j++){
      const angle=.648+j*.15+r(-.076,.076),distance=r(.977,1.455)
      const ht=r(.46,1.02)
      for(let k=0;k<4;k++){
        const [x,y]=arc(angle+r(-.061,.059),0,r(.08,.441))
        const s=r(.467,.921),h=Math.min((y-2.38)*1.147,r(.63,1.29)*ht)
        const station=z+dir*(distance+r(-.131,.28))
        bundles.add(mid+x,y,station,r(-.884,.88),s,h,s)
        if(k<2)bells.add(mid+x,y,station+.061*dir,r(0,TAU),s,h*1.21,s)
        const sprig=r(.469,1.034)
        buds.add(mid+x,y+.249,station+.001*dir,r(0,TAU),sprig,sprig,sprig)
      }
    }
  }
  for(const [name,model] of Object.entries({leaves,bundles,bells,buds})){
    model.geometry.name='trellis-'+name
    finish(model,true)
  }
}
