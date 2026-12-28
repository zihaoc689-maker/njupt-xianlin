import {Vector3} from 'three'
import {place} from './details.js'
import {frame,TAU,clamp,lerp} from './math.js'
import {Batch,M} from './mesh.js'

const paint=M.clearcoat,bright=M.metal,pane=M.windshield
const rubber=0x171b22,glass=0x243140,chrome=0xc4ccd0,dark=0x313840
const shades=[0xe7e6df,0x55636f,0xb0b6b9,0x253549,0x882839,0x22252e,0xd4d1c4,0x698989]
const both=[-1,1]
const seq=(n,fn)=>Array.from({length:n+1},(_,i)=>fn(i/n,i))
const mix=(a,b,t)=>a.map((v,i)=>lerp(v,b[i],t))

// Smooth continuous highlight along the bonnet, sides, roof and sill.
// Each station is a cross section normal to the vehicle's longitudinal axis.
export function loft(b,rows,c,k){
  const normals=rows.map((row,j)=>row.map((p,i)=>{
    const p0=row[Math.max(i-1,0)],p1=row[Math.min(i+1,row.length-1)]
    const q0=rows[Math.max(j-1,0)][i],q1=rows[Math.min(j+1,rows.length-1)][i]
    const v=(a,b)=>new Vector3(a[0]-b[0],a[1]-b[1],a[2]-b[2])
    return v(p1,p0).cross(v(q1,q0)).normalize()
  }))
  for(let j=1;j<rows.length;j++)for(let i=1;i<rows[j].length;i++){
    const a=rows[j-1],p=rows[j],u=normals[j-1],v=normals[j]
    b.quad(a[i-1],a[i],p[i],p[i-1],c,k,undefined,1,[u[i-1],u[i],v[i],v[i-1]])
  }
}


// Stitch strips in surface coordinates. Decorative trims conform to the
// same panels (including their wrap around the corners) as the paint.
function strip(b,points,col,material=paint){
  for(let i=1;i<points.length;i++){
    const [a,c]=points[i-1],[u,v]=points[i]
    b.quad(a,u,v,c,col,material)
  }
}
function pipe(b,path,r,c=chrome,m=bright,n=5){
  for(let i=1;i<path.length;i++)b.rod(path[i-1],path[i],r,c,n,r,m,false)
}

const sill=.166,nose=2.016,tail=-2.012
const cuts=[0,.08,.179,.231,.349,.556,.706,.804,.893,.962,1]
const flare=[-.067,-.024,-.014,-.007,-.004,.005,.012,.021,.019,-.009,-.071]
const over=[-.097,-.021,.018,.026,.029,.005,-.003,-.001,-.012,-.052,-.091]
function sample(array,t){
  const upper=Math.max(1,cuts.findIndex(q=>q>=t))
  return lerp(array[upper-1],array[upper],(t-cuts[upper-1])/(cuts[upper]-cuts[upper-1]))
}

function design(id){
  const striped=id==='stripes',mini=id==='compact',electric=id==='electric',deep=id==='reverse'||id==='crossover'
  const short=striped||mini
  const hatch=[1,3,6,7].includes(id)||deep||electric||short
  const tone=id==='taxi'?0xf2c541:short?(mini?0x175449:0xebe9e2):electric?0xf1f0eb:id==='crossover'?0x222329:deep?0x212a39:shades[id]
  const radius=short?.328:hatch?.354:.338
  const axle=short?1.451:hatch?1.377:1.359
  const arch=radius+.049
  const height=short?1.708:electric?1.539:hatch?1.627:1.463
  const width=z=>.88+.017*Math.exp(-(((Math.abs(z)-axle)/.484)**2))-(short?.014:0)
  const belt=z=>(short?1.036:hatch?1.028:.977)-.037*z-.154*clamp((z-.871)/1.27)**1.603
    -.138*clamp((-z-1.38)/.94)**1.41+.013*Math.cos(3.7*z)
  // Longitudinal ribs on the hood and the boot lid. Continue the crown
  // across the engine cover all the way to the glass weatherstrip.
  const camber=u=>(1-u*u)*.067+.013*Math.exp(-(((Math.abs(u)-.784)/.093)**2))
  const rim=(z,t)=>width(z)+sample(flare,t)
  const lower=z=>{
    const p=Math.abs(z)-axle
    return Math.abs(p)<arch+.000001?radius+Math.sqrt(Math.max(0,arch*arch-p*p)):sill
  }
  const side=(s,z,t,offset=0)=>{
    const low=lower(z)
    const blend=clamp((low-sill)/.37)
    const w=width(z)+sample(flare,t)+blend*(.052*(1-t)**1.8+.016*Math.sin(t*Math.PI))
    return [s*(w+offset),lerp(low,belt(z),t),z]
  }
  // Keep the endpoints coincident with the longitudinal body, and tangent
  // to the opposing bumper at its centre line.
  const end=(d,u,t,offset=0)=>{
    const z=d>0?nose:tail
    const crown=t**5*camber(u)
    const curve=(1-.113*u*u-.887*u**8)*(.267+sample(over,t))
    return [u*rim(z,t),lerp(sill,belt(z),t)+crown,z+d*(curve+offset)]
  }
  const bonnet=(z,u)=>[u*rim(z,1),belt(z)+camber(u),z]
  return {id,striped,mini,short,electric,deep,hatch,tone,radius,axle,arch,height,
    width,belt,lower,rim,side,end,bonnet}
}
const columns=[-1,-.979,-.933,-.854,-.729,-.531,-.267,0,.267,.531,.729,.854,.933,.979,1]
function body(b,D,fine,wheels=true){
  const {tone,axle,arch,radius,side,width,hatch,end,bonnet,belt,lower}=D
  const stations=[tail,-1.924]
  for(let d of both){
    const z=d*axle
    stations.push(z-arch-.011,...seq(12,t=>z-arch*Math.cos(t*Math.PI)),z+arch+.011)
    if(d<0)stations.push(-.81,-.618,-.396,-.193,.102,.392,.639,.78)
  }
  stations.push(1.925,nose)
  if(!fine){
    b.box(0,.362,0,1.452,.327,4.261,rubber)
    b.box(0,.676,0,1.412,.341,3.27,rubber)
    for(let d of both){
      const z=d>0?nose:tail
      loft(b,cuts.map(t=>columns.map(u=>end(d,u,t))),tone,paint)
      const cap=stations.filter(k=>d*k>.984).map(v=>columns.map(u=>bonnet(v,u)))
      // Keep a dark closed compartment under the long windscreen.
      if(d<0)cap.unshift(columns.map(u=>end(d,u,1)))
      else cap.push(columns.map(u=>end(d,u,1)))
      loft(b,cap,tone,paint)
      strip(b,columns.map(u=>[end(d,u,.03,.006),end(d,u,hatch?.176:.116,.006)]),rubber,bright)
    }
    b.box(0,.813,-.151,1.554,.123,2.759,dark)
  }
  for(let s of both){
    if(!fine){
      loft(b,stations.map(z=>cuts.map(t=>side(s,z,t))),tone,paint)
      strip(b,stations.map(z=>[side(s,z,0),[s*.69,lower(z),z]]),rubber)
      strip(b,stations.map(z=>[[s*.689,lower(z)-.047,z],[s*.689,.799,z]]),rubber)
      const rails=[-.966,-.867,-.573,.174,.648,.811,.973]
      strip(b,rails.map(z=>[side(s,z,.007,.004),side(s,z,.084,.005)]),hatch?rubber:dark)
      strip(b,rails.map(z=>[side(s,z,.085,.005),side(s,z,.104,.005)]),hatch?chrome:tone,bright)
    }
    for(let d of both){
      const z=axle*d
      if(wheels)tyre(b,D,s,z,fine)
      if(fine)continue
      const lip=seq(16,t=>{
        const a=Math.PI*t
        return [arch-.017,arch+(hatch?.039:.015)].map(r=>{
          const p=z-r*Math.cos(a)
          return [s*(width(p)+.01),radius+r*Math.sin(a),p]
        })
      })
      strip(b,lip,hatch?rubber:tone)
    }
    if(!fine)continue
    // A recessed shut line and a light catcher. Use the panel profile
    // itself to keep the seams flush over the changing wheel arches.
    for(let [start,finish] of [[-.904,-1.224],[-.12,-.163],[.842,.917]]){
      const curve=cuts.slice(0,-1).map(t=>{
        const z=lerp(start,finish,clamp((t-.463)/.54)**1.5)
        return [-.005,.005].map(k=>side(s,z+k,t,.005))
      })
      strip(b,curve,0x36393c,bright)
    }
    for(let z of [-.808,.038]){
      const x=width(z)+.031
      b.ball(x*s,.784-.052*z,z,.016,.036,.126,dark,9,4)
      b.ball(s*(x+.02),.791-.052*z,z,.026,.026,.109,hatch?tone:chrome,9,4,bright)
    }
    const rocker=[-.888,-.453,.174,.662,.903]
    strip(b,rocker.map(z=>[side(s,z,.156,.009),side(s,z,.176,.009)]),hatch?dark:tone,bright)
  }
}

function tyre(b,{radius:r,deep,hatch,electric},s,z,fine){
  const offset=.669,w=.246
  const p=(a,t,d)=>[s*(offset+w*d),r*(1+t*Math.cos(a)),z+r*t*Math.sin(a)]
  const metal=deep?0x81868d:electric?0x9b9fa1:0xb5b8b8
  if(!fine){
    const sections=[[.013,.91],[.121,1],[.783,1],[.931,.96],[.994,.784],[.976,.672]]
    const ring=seq(19,t=>t*TAU)
    loft(b,sections.map(([x,h])=>ring.map(a=>p(a,h,x))),rubber,0)
    strip(b,ring.map(a=>[p(a,.682,.989),p(a,.605,.987)]),metal,bright)
    for(let i=1;i<ring.length;i++){
      for(let [x,d] of [[.018,.934],[.969,.642]])b.tri(p(0,0,x),p(ring[i-1],d,x),p(ring[i],d,x),0x36383b)
    }
    return
  }
  const ring=seq(24,t=>t*TAU)
  strip(b,ring.map(a=>[p(a,.722,.988),p(a,.698,1.005)]),0x42444a)
  strip(b,ring.map(a=>[p(a,.519,.978),p(a,.237,.978)]),0x696765,bright)
  const n=deep?10:electric?5:hatch?7:5
  for(let i=0;i<n;i++){
    const a=i/n*TAU
    for(let t of both){
      const tip=t*(n===5?.311:.186)
      const edge=a+tip
      const l=p(a+t*.084,.165,1.046)
      const u=p(a+t*.426,.189,1.031)
      b.quad(l,u,p(edge+t*.105,.619,.994),p(edge,.626,1.002),metal,bright)
      b.quad(l,p(edge,.626,1.002),p(edge-t*.075,.627,.991),p(a,.164,1.019),electric?dark:0x727884,bright)
    }
    b.tri(p(0,0,1.047),p(a,.194,1.037),p(a+TAU/n,.194,1.037),metal,bright)
    b.tri(p(0,0,1.052),p(a,.098,1.055),p(a+TAU/n,.098,1.055),dark,bright)
  }
}

function glazing(b,D,fine){
  const {short,mini,tone,hatch,electric,height,rim,belt}=D
  const lowRear=short?-2.021:hatch?-1.986:-1.698
  const highRear=short?-1.792:hatch?-1.609:-.949
  const highFront=short?.568:electric?.259:.323
  const lowFront=short?1.201:1.136
  const roofPaint=mini?0xe0e1d7:electric?0x20222b:tone
  const width=short?.703:hatch?.682:.663
  // A common arch profile connects the A- and C-pillars to the roof
  // header. Pull the centre of the laminated glass outwards at the feet.
  const section=(u,t,d,delta=0)=>{
    const top=d>0?highFront:highRear,low=d>0?lowFront:lowRear
    const r=1-u*u
    const x=lerp(rim(low,1)+.017,width,t)+Math.sin(Math.PI*t)*.039
    const y=lerp(belt(low)-.035,height-.094,t)+r*lerp(.103,.091,t)
    const z=lerp(low,top,t)+d*(lerp(.154,.029,t)*r+.069*Math.sin(Math.PI*t)+delta)
    return [x*u,y,z]
  }
  const top=(u,v,delta=0)=>{
    const arch=Math.sin(v*Math.PI)**.646
    const z=lerp(highRear,highFront,v)+(v*2-1)*.029*(1-u*u)
    const r=width+.017*arch
    return [u*r,height-.094+.091*(1-u*u)+.049*arch+delta,z]
  }
  const corners=[-1,-.916,-.785,-.547,-.286,0,.286,.547,.785,.916,1]
  const lines=[0,.058,.168,.417,.721,.909,.978,1]
  if(!fine)loft(b,lines.map(v=>corners.map(u=>top(u,v))),roofPaint,paint)
  for(let d of both){
    const glassPoint=(u,t,h=0)=>section(u,t,d,h)
    const p=glassPoint
    if(!fine){
      loft(b,[0,.19,.44,.757,1].map(t=>corners.map(u=>p(u,t))),glass,pane)
      strip(b,corners.map(u=>[p(u,0,.009),p(u,.147,.012)]),rubber)
      strip(b,corners.map(u=>[p(u,.957,.011),p(u,1,.004)]),dark)
      for(let s of both){
        const span=d>0?.049:hatch?.091:.139
        const wrap=seq(5,t=>[p(s,t,.006),p(s*(1-span),t,.014)])
        strip(b,wrap,d<0&&hatch?rubber:tone)
      }
    }else if(d>0){
      for(let x of [-.417,.414]){
        const a=p(x+.257,.13,.028)
        pipe(b,[p(x+.14,.139,.041),a,p(x-.347,.216,.024)],.009,rubber,0)
        pipe(b,[p(x-.382,.193,.031),p(x-.257,.193,.04),p(x+.127,.206,.041)],.011,rubber,0)
      }
    }else{
      if(hatch){
        pipe(b,[p(.074,.128,.048),p(.195,.166,.047),p(.613,.19,.036)],.013,rubber)
        strip(b,corners.map(u=>[p(u,.883,.06),p(u,1,.145)]),roofPaint)
        strip(b,corners.map(u=>[p(u,1,.145),p(u,1,.005)]),roofPaint)
        strip(b,corners.map(u=>[p(u,.936,.107),p(u,1,.147)]),dark)
      }
      strip(b,[-.32,0,.32].map(u=>[p(u,.913,.086),p(u,.949,.12)]),0xa51521)
      for(let t of [.188,.339,.495,.653,.799])
        strip(b,corners.slice(2,-2).map(u=>[p(u,t,.012),p(u,t+.006,.012)]),0x53402b,bright)
    }
  }

  for(let s of both){
    const panel=(q,t,offset=0)=>{
      const r=section(s,t,-1),f=section(s,t,1)
      const p=mix(r,f,q)
      const v=Math.max(0,Math.sin(q*Math.PI))**.649
      const rise=(1-q)*belt(lowRear)+q*belt(lowFront)
      p[0]+=s*(offset+v*(.028-.011*t))
      p[1]+=lerp((belt(p[2])-rise)*v,.048*v,t)
      return p
    }
    const q1=hatch?.212:.153,pillar=.511
    const cols=[0,.052,q1,.33,pillar-.021,pillar+.018,.711,.922,.969,1]
    if(!fine){
      // Rounded side glass with black perimeter rubbers. Continue the
      // tinted glass all the way beneath the B-pillar insert.
      loft(b,[0,.31,.69,1].map(t=>cols.map(q=>panel(q,t))),glass,pane)
      const band=(a,d,c,k=paint)=>loft(b,seq(6,t=>[panel(a,t,.009),panel(d,t,.014)]),c,k)
      band(pillar-.024,pillar+.021,rubber)
      band(.953,1,hatch?dark:tone)
      band(0,hatch?.061:.126,tone)
      if(hatch)band(q1-.009,q1+.009,rubber)
      for(let [l,h] of [[.002,.062],[.927,1]])
        strip(b,cols.map(q=>[panel(q,l,.013),panel(q,h,.017)]),rubber)
      strip(b,cols.map(q=>{
        const p=panel(q,0,.009),z=p[2]
        return [[s*rim(z,1),belt(z)-.004,z],[p[0]+.009*s,p[1]+.013,z]]
      }),tone)
      continue
    }
    for(let t of [.065,.944]){
      strip(b,cols.map(q=>[panel(q,t,.026),panel(q,t+.026,.028)]),mini?dark:chrome,bright)
    }
    pipe(b,seq(6,t=>section(s,t,1)),.014,hatch?dark:tone,paint)
    pipe(b,seq(6,t=>section(s,t,-1)),.02,hatch?dark:tone,paint)
    const lip=lines.map(u=>top(s,u))
    pipe(b,lip,.024,roofPaint,paint)
    if(hatch&&!electric&&!mini){
      const rail=lines.slice(1,-1).map(u=>top(.81*s,u,.081))
      pipe(b,rail,.021,mini?dark:chrome)
      for(let u of [.089,.882])b.rod(top(.81*s,u),top(.81*s,u,.085),.034,rubber,6,.026)
    }
    b.rod([s*.824,.946,.735],[s*.997,1.051,.75],.04,rubber,7,.033)
    b.ball(s*1.021,1.054,.732,.154,.073,.087,rubber,11,5)
    b.ball(s*1.025,1.078,.746,.154,.059,.084,mini?dark:tone,12,6,paint)
    b.ball(s*1.024,1.058,.678,.116,.053,.028,glass,10,4,pane)
    b.box(s*1.096,1.064,.803,.109,.01,.017,chrome,0,bright)
  }
}


function face(b,D,d,fine){
  const {hatch,short,mini,deep,electric,tone,id,end}=D,front=d>0
  const lens=(a,t,h)=>end(d,a,t,h)
  const band=(u,v,q,h,l,r,c,k=paint,n=8)=>{
    const coords=[q,...cuts.filter(t=>q+.029<t&&t<h-.029),h]
    for(let j=1;j<coords.length;j++){
      const pair=(p,a)=>lens(p,a,lerp(l,r,(a-q)/(h-q)))
      strip(b,seq(n,t=>{
        const x=lerp(u,v,t)
        return [pair(x,coords[j-1]),pair(x,coords[j])]
      }),c,k)
    }
  }
  const contour=(s,x,y,w,h,j,c,m=bright)=>{
    const p=(a,t,k)=>lens(s*(x+a*w),y+h*t,j+k)
    const edge=[[.086,0],[.386,.007],[.742,.079],[.907,.144],[1,.222],[1,.786],[.898,.988],[.715,.96],[.423,.92],[.077,.826],[0,.637],[.012,.18]]
    for(let i=0;i<edge.length;i++){
      b.tri(p(.621,.47,.014),p(...edge[i],0),p(...edge[(i+1)%edge.length],0),c,m)
    }
  }
  // Full-size lights and sill are visible down the street. The stepped
  // grille, separate LED elements and trims are in the close batch.
  if(!fine){
    if(front){
      const t=deep?.668:electric?.426:.612
      band(-.532,.532,.161,t,.018,.019,rubber,0)
      band(-.412,.412,t-.033,t,.024,.023,chrome,bright)
      band(-.848,.848,.095,.184,.022,.019,dark,0,18)
    }else{
      band(-.875,.875,.08,.185,.022,.017,rubber,0,18)
      if(!short)band(-.48,.48,.715,.758,.029,.029,hatch?0x761321:chrome,bright)
    }
    for(let s of both){
      if(!front&&short){
        if(mini){
          contour(s,.568,.349,.312,.459,.044,chrome)
          contour(s,.598,.368,.277,.416,.066,0x531423)
          contour(s,.613,.386,.241,.384,.084,0x971529)
        }else{
          contour(s,.642,.489,.292,.438,.028,0x681720)
          contour(s,.658,.504,.253,.402,.047,0xb31827)
        }
      }else{
        const u=front?.444:.354
        contour(s,u,.598,.935-u,.243,.021,front?0x26313a:0x5b0a14)
        contour(s,u+.015,.653,.898-u,.159,.043,front?0x96a8af:0xb22933)
      }
      if(short&&!front)continue
      // Lamp return around the corner to the wheel arch.
      const z=front?nose:tail
      let pairs=[]
      const t=front?.724:.737
      for(let u of [.812,.851,.917,.979,1])pairs.push([lens(s*u,t-.039,.034),lens(s*u,t+.11,.034)])
      for(let m of [.052,.11,.174,.216]){
        const q=z-d*m,h=.069-.246*m
        pairs.push([D.side(s,q,t+.012-h,.022),D.side(s,q,t+.012+h,.022)])
      }
      strip(b,pairs,front?0x586b77:0x881429,bright)
    }
  }else{
    if(front){
      if(deep){
        for(let s of both){
          const bars=[.026,.058,.101,.147,.193,.239,.283,.326,.363,.409,.454,.49]
          for(let i=0;i<bars.length;i++){
            const x=bars[i]
            band(s*x,s*(x+.011),.261+.04*x,.684-.087*x,.048,.049,i===0?chrome:0x737e87,bright,1)
          }
        }
      }else{
        for(let j=0;j<(electric?3:5);j++){
          const t=.208+j*.061,h=.493-j*.018
          band(-h,h,t,t+.015,.03,.03,0x707684,bright)
        }
      }
      band(-.216,.216,.652,.679,.023,.024,chrome,bright,4)
      b.ball(0,.607,2.309,.048,.043,.017,chrome,12,5,bright)
    }else if(mini){
      band(-.416,.416,.707,.821,.034,.048,rubber,bright)
      band(-.169,.169,.751,.773,.061,.061,chrome,bright)
      b.ball(0,.792,-2.308,.037,.037,.017,chrome,10,5,bright)
      band(-.81,.81,.077,.232,.035,.038,rubber,0,18)
    }else if(!short){
      band(-.557,.557,.849,.873,.017,.022,0x575c66,bright)
      band(-.727,.727,.914,.955,.037,.026,tone)
      b.ball(0,.783,-2.295,.055,.041,.019,chrome,13,5,bright)
    }
    for(let s of both){
      if(!front&&mini){
        contour(s,.673,.43,.136,.031,.129,0xcfc1ab)
        contour(s,.675,.674,.166,.028,.122,0xeb665c)
        contour(s,.556,.153,.159,.034,.081,0xc72933)
        continue
      }
      if(!front&&short){
        contour(s,.674,.575,.189,.074,.087,chrome)
        contour(s,.712,.771,.167,.063,.078,0xf57163)
      }else{
        const x=front?.509:.411
        strip(b,seq(7,t=>{
          const u=lerp(x,.893,t),h=.682+.066*t+.036*t*t
          return [lens(s*u,h,.058),lens(s*u,h+.034,.057)]
        }),front?0xe4ecec:0xf56958,bright)
        for(let j=0;j<4;j++)contour(s,.617+.055*j,.745+.012*j,.037,.042,.067,front?0xc3d3d7:0xa92225)
      }
      if(front){
        if(deep){
          band(s*.031,s*.47,.667,.707,.052,.056,chrome,bright,5)
          band(s*.472,s*.498,.203,.667,.038,.048,chrome,bright,1)
        }
        contour(s,.606,.181,.262,.312,.018,rubber)
        contour(s,.677,.228,.143,.054,.041,chrome)
      }else{
        contour(s,.659,.202,.196,.052,.023,0xbe2828)
        if(!electric)contour(s,.427,.112,.162,.042,.052,0x727578)
      }
      // Bonnet shut lines following the flared front guards.
      if(front)strip(b,[1.128,1.29,1.49,1.596,1.729,1.884,nose].map(z=>{
        const t=.684+.201*(z-1.127)
        return [D.bonnet(z,t*s),D.bonnet(z,(t+.011)*s)].map(([x,y,v])=>[x,y+.004,v])
      }),dark)
    }
  }
  const h=front?.427:mini?.57:short?.613:.538
  const f=frame(0,front?2.327:-2.325,d>0?0:Math.PI)
  const green=electric||id==='crossover'||[6,7].includes(id)
  if(!fine){
    b.cub(f,0,h,-.019,.473,.166,.067,0x31353d)
    b.cub(f,0,h,.021,.45,.142,.024,green?0x61b99c:0x214c91)
  }else{
    const number=typeof id==='string'?{compact:2026,stripes:1234,electric:8026,reverse:4789,crossover:1612,taxi:2951}[id]:1942+41*id
    b.label(f,0,h,.035,.424,.108,'NJ·U'+number,green?0x14392f:0xf1f1e9,{size:22,space:.06})
    for(const s of both)b.cub(f,.213*s,h,.037,.009,.012,.005,0xafb8bd,bright)
  }
}

function livery(b,D){
  for(let s of both){
    const color=s<0?0x732f38:0x334477
    strip(b,cuts.map(t=>[.073,.235].map(u=>D.end(-1,u*s,t,.017))),color)
    strip(b,seq(7,t=>[.059,.187].map(u=>{
      const [x,y,z]=D.bonnet(lerp(1.11,2.016,t),s*u)
      return [x,y+.008,z]
    })),color)
    const belt=[[-.781,.201],[-.131,.203],[.276,.389],[.588,.385],[.882,.586]]
    strip(b,belt.map(([z,t])=>[D.side(s,z,t,.013),D.side(s,z,t+.056,.013)]),color)
    for(const v of [-.725,.923]){
      b.box(s*.672,1.684,v,.074,.079,.203,rubber)
    }
  }
}

// Nanjing street cab. The door decals conform to the same crown and belt
// as the sheet metal so they stay on the car at grazing angles.
function taxi(b,D,fine){
  const z=-.204,off=0xf4f0e8
  if(!fine){
    b.box(0,1.509,z,.437,.032,.176,0x424644)
    const profile=(y,rx,rz)=>seq(16,t=>[rx*Math.cos(TAU*t),y,z+rz*Math.sin(TAU*t)])
    loft(b,[profile(1.52,.215,.087),profile(1.61,.172,.064),profile(1.625,.162,.052),profile(1.628,.001,.001)],off,M.light)
  }
  for(let s of both){
    const g=frame(0,z,s<0?Math.PI:0)
    const door=frame(.899*s,0,s*Math.PI/2)
    if(fine){
      b.label(g,0,1.573,.089,.197,.068,'TAXI',0x315660,{size:24,font:'Arial, sans-serif',bold:800,pad:.024})
      b.label(door,-s*.391,.672,.021,.269,.143,'出租',0x2f7770,{size:26,bold:800,space:.07})
      b.label(door,s*.494,.667,.019,.366,.101,'TAXI',0x277879,{size:25,font:'Arial, sans-serif',bold:700,space:.08})
      b.label(door,s*.494,.582,.017,.316,.064,'南 京',0x4d716a,{size:21,space:.07})
      for(let dz of [-1,1])b.cub(door,dz*.838,.66,.016,.021,.109,.009,0xfae474,M.paint)
    }else{
      for(const [center,rx] of [[.391,.233],[-.494,.339]]){
        const pos=(u,v,h)=>D.side(s,center+rx*u,.608+v*.117,h)
        for(let i=0;i<24;i++){
          const at=(p,r,d)=>pos(Math.cos(p*TAU/24)*r,Math.sin(p*TAU/24)*r,d)
          b.tri(at(i,1,.011),at(i+1,1,.011),pos(0,0,.011),off,M.paint)
          b.quad(at(i,1,.011),at(i+1,1,.011),at(i+1,1.076,.011),at(i,1.076,.011),0xeab951,M.paint)
        }
      }
      strip(b,seq(11,t=>[.131,.169].map(u=>D.side(s,lerp(-.924,.907,t),u,.011))),0xe0a732)
    }
  }
}

// The moving cars reuse the parked fleet's panels, seals and wheels.
// Build a single axle at the origin, ready to rotate about local X.
export function driveModel(atlas,key){
  const D=design(key),shell=new Batch(atlas,true),axle=new Batch(atlas,true)
  for(let fine of [false,true]){
    body(shell,D,fine,false)
    glazing(shell,D,fine)
    for(let s of both){
      face(shell,D,s,fine)
      tyre(axle,D,s,0,fine)
    }
  }
  for(let s of both)for(let d of both){
    const z=d>0?.692:.619
    const line=seq(7,t=>D.end(d,s*(.612+.238*t),z+.061*t,.056))
    pipe(shell,line,.018,d>0?0xfff2cf:0xfc4837,M.light)
  }
  const wheels=axle.bake()
  wheels.translate(0,-D.radius,0)
  return {body:shell.bake(),wheels,offset:D.axle,radius:D.radius}
}

function make(ctx,f,y,key){
  const D=design(key)
  const sx=D.short?.938:D.deep?1.004:1
  const sy=D.mini?.922:D.striped?.964:1
  const sz=D.mini?.85:D.striped?.877:1
  for(const fine of [false,true]){
    const name=(fine?'trim:vehicle:':'vehicle:')+key
    place(ctx,name,f,y,b=>{
      body(b,D,fine)
      glazing(b,D,fine)
      for(let d of both)face(b,D,d,fine)
      if(fine&&D.striped)livery(b,D)
      if(key==='taxi')taxi(b,D,fine)
    },fine?37:143,sx,sy,sz,!fine)
  }
  const collider=ctx.site.block(f.x,f.z,1.869*sx,4.69*sz,f.a,'prop',y+(D.height+(key==='taxi'?.171:.082))*sy)
  collider.parkedAxle=D.axle*sz
  return collider
}

export function parkedCar(ctx,f,y,variant){
  return make(ctx,f,y,typeof variant==='number'?variant%shades.length:variant)
}
export function compactCar(ctx,f,y){return make(ctx,f,y,'compact')}

