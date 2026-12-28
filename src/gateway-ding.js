import {frame,TAU,rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'

const y0=1.141,bronze=0x899b9f,raised=0xa6b3af,groove=0x4c585b,V=M.verdigris
const foot=.724,belt=1.443

function plinth(b,f){
  // The lettering lies on an inclined face rather than a floating sign.
  const base=1.447,half=1.141,slope=.184
  b.cub(f,0,.043,0,2*base+.012,.071,2*half+.012,0x513535,M.polishedGranite)
  for(let i=0;i<4;i++){
    const g=f.sub(0,0,i*Math.PI/2),a=i%2?half:base,d=i%2?base:half
    const p=(t,h,v=0)=>point(g,t*(a-h*slope/y0),h,d-h*slope/y0+v)
    for(let j=0;j<4;j++){
      const l=j/2-1,r=l+.499
      b.quad(p(l,.061),p(r,.061),p(r,y0),p(l,y0),0x743e35,M.polishedGranite)
      b.quad(p(r,.061),p(r+.001,.061),p(r+.001,y0),p(r,y0),0xa79882,M.granite)
    }
    const label=(txt,x,y,w,h,size)=>{
      const uv=b.atlas.text(txt,{size,space:.073,font:'LiSu, KaiTi, Microsoft YaHei, sans-serif'})
      const q=(s,k)=>point(g,x+w*.5*s,y+h*.5*k,d-(y+h*.5*k)*slope/y0+.003)
      b.quad(q(-1,-1),q(1,-1),q(1,1),q(-1,1),0xf0ca5e,M.sign,uv)
    }
    if(i===0)label('后母戊鼎',0,.566,2.186,.496,86)
    if(i===2){
      label('南京邮电大学河南校友会 赠',0,.613,2.427,.182,28)
      label('二〇一二年四月',.754,.311,.943,.113,25)
    }
  }
  const w=(base-slope)*2,d=(half-slope)*2
  for(let j=0;j<4;j++)b.cub(f,(j-1.5)*w*.25,y0-.013,0,w*.25-.0016,.031,d,0x724136,M.polishedGranite)
}

function motif(b,f){
  function thread(path,r){
    for(let j=0;j<path.length-1;j++){
      const p=i=>point(f,path[i][0],path[i][1],.011)
      b.rod(p(j),p(j+1),r,raised,5,r,V,false)
    }
  }
  // Hooked scroll and paired eyes from the low relief on the upper leg.
  for(let s of [-1,1]){
    const trail=[]
    for(let j=0;j<=14;j++){
      const a=.05+j*.471,r=.059-.00294*j
      trail.push([s*(.064-Math.cos(a)*r),.011+Math.sin(a)*r])
    }
    thread(trail,.009)
    thread([[.002*s,.053],[.034*s,.092],[.121*s,.092],[.121*s,-.063],[.048*s,-.063]],.008)
    b.ball(.059*s,.007,.011,.017,.017,.013,groove,8,4,V)
  }
  b.cub(f,0,-.001,.014,.021,.146,.026,raised,V)
}

// Wrap the relief over the four cylindrical legs. The fins point out
// diagonally but the eye, hook and nested curls face the sides of the vessel.
function legCurl(b){
  const point=(x,h,d)=>{
    const a=x/.155,r=.127+.026*h/foot+d
    return [Math.sin(a)*r,h,Math.cos(a)*r]
  }
  function trace(path,w=.0046){
    for(let i=1;i<path.length;i++){
      const p=path[i-1],q=path[i]
      for(const [d,r,c] of [[.0008,w*1.65,groove],[.0062,w,raised]])
        b.rod(point(...p,d),point(...q,d),r,c,5,r,V,false)
    }
  }
  trace([[-.103,.412],[-.103,.641],[-.085,.658],[.077,.658],[.099,.638],[.099,.424],[.081,.408],[-.101,.408]])
  trace([[-.078,.609],[-.051,.635],[.038,.635],[.065,.62],[.066,.602],[.047,.588],[-.048,.588],[-.073,.565],[-.074,.538],[-.046,.519],[-.011,.519]],.0084)
  trace([[.028,.612],[-.043,.612],[-.054,.602]])
  trace([[.075,.566],[.005,.565],[.005,.543],[.033,.531],[.076,.53],[.076,.568]])
  for(const s of [-1,1]){
    const spiral=[]
    for(let i=0;i<18;i++){
      const r=.044-.00217*i,a=3.056-.411*i
      spiral.push([s*(.043+r*Math.cos(a)),.464+r*Math.sin(a)])
    }
    trace(spiral,.0058)
  }
  b.ball(.037,.551,.145,.013,.01,.009,raised,7,4,V)
}

function vessel(ctx,f){
  const {b}=ctx
  const w=1.639,d=1.181
  const add=(u,y,v,a,sc=1)=>place(ctx,'ding-relief',f.sub(u,v,a),y0+y,motif,49,sc,sc,sc)
  for(let s of [-1,1])for(let k of [-1,1]){
    const x=s*.622,z=k*.406,g=f.sub(x,z)
    b.post(...g(),y0,y0+foot+.016,.127,bronze,24,.153,V)
    for(let i=0;i<5;i++)b.post(...g(),y0+.258+i*.029,y0+.272+i*.029,.147,raised,22,.147,V)
    for(let i=0;i<2;i++)b.post(...g(),y0+.667+i*.022,y0+.683+i*.022,.162,raised,24,.162,V)
    const a=Math.atan2(s,k)
    for(let i=0;i<4;i++)place(ctx,'ding:leg',g.sub(0,0,i*Math.PI/2),y0,legCurl,17)
    const tip=g.sub(0,0,a)
    b.cub(tip,0,y0+.541,.172,.024,.257,.073,raised,V)
    for(let t of [-1,1]){
      const q=g.sub(0,0,a+t*.938)
      for(let i=0;i<3;i++)b.cub(q,0,y0+.442+.085*i,.153,.087,.022,.014,raised,V)
    }
  }
  b.cub(f,0,y0+foot+.039,0,w,.087,d,groove,V)
  for(let s of [-1,1]){
    // Open vessel, inward-tapered lips, and the hooked ribs at the corners.
    for(let i=0;i<2;i++){
      const face=f.sub(0,0,(s<0?Math.PI:0)+i*Math.PI/2)
      const l=i?d:w,h=(i?w:d)*.5,n=i?4:6
      b.cub(face,0,y0+1.127,h-.035,l,.798,.074,bronze,V)
      b.cub(face,0,y0+1.129,h+.006,l-.341,.402,.023,0x93a3ab,V)
      for(const [y,depth,thick] of [[.735,.143,.038],[.782,.101,.019],[.917,.111,.016],
        [1.321,.112,.017],[1.472,.107,.02],[1.519,.16,.074],[1.566,.13,.042]]){
        b.cub(face,0,y0+y,h-.017,l+depth*.384,thick,depth,y>1.5?0x626e6e:raised,V)
      }
      for(let j=0;j<n;j++){
        const u=(j+.5-n*.5)*l/n
        for(let y of [.841,1.392])place(ctx,'ding-relief',face.sub(u,h+.036),y0+y,motif,47,.924,.587,.811)
      }
      for(let t of [-1,1]){
        const u=t*(l*.5-.087)
        for(let j=0;j<3;j++)place(ctx,'ding-relief',face.sub(u,h+.039,0),y0+.988+.129*j,motif,47,.535,.567,.768)
        b.cub(face,t*(l*.5-.01),y0+1.142,h+.038,.053,.849,.107,0x556060,V)
      }
      for(let y of [.843,belt])b.cub(face,0,y0+y,h+.063,.042,.197,.081,0x637471,V)
    }
    const x=s*.774
    for(let v of [-1,1]){
      b.cub(f,x,y0+1.768,v*.259,.128,.423,.132,bronze,V)
      b.cub(f,x,y0+1.764,v*.326,.072,.397,.031,raised,V)
      add(x,1.772,.33*v,v<0?Math.PI:0,.419)
      for(let z of [1.661,1.842])add(s*.84,z,.261*v,s*Math.PI/2,.439)
    }
    b.cub(f,x,y0+1.927,0,.151,.126,.651,bronze,V)
    b.cub(f,x+s*.076,y0+1.926,0,.011,.092,.58,raised,V)
  }
}

// Open, glossy broadleaf shrubs in wheel-thrown fluted pots. The distribution
// follows the north view at 00:08 and the south close-up at 00:33. The two
// central pots stand on the donor side only.
function planter(b){
  const c=0x24447b,m=M.cobalt
  const shape=[[0,.138],[.034,.14],[.058,.126],[.098,.155],[.178,.192],[.225,.199],[.273,.193],[.309,.182],[.314,.19],[.332,.193],[.342,.184],[.342,.163],[.303,.156]]
  const N=96
  const rim=(i,j)=>{
    const [h,w]=shape[j],a=TAU*i/N
    const r=w+(j>1&&j<8?.0043*Math.cos(24*a)*Math.sin((h-.043)*11.51):0)
    return [r*Math.sin(a),h,r*Math.cos(a)]
  }
  for(let i=0;i<N;i++)for(let j=0;j<shape.length-1;j++)
    b.quad(rim(i,j),rim(i+1,j),rim(i+1,j+1),rim(i,j+1),j===0?0x8ea3b8:j>6?0x172a54:c,m,undefined,j>1&&j<7?1.08+.28*Math.sin(i*TAU*.25):1)
  b.post(0,0,.291,.312,.16,0x493728,36,.161,M.gravel)
}
function pottedTree(b,seed){
  const r=rng(seed),bark=0x635646
  const stem=(p,q,w,d)=>b.rod(p,q,w,bark,5,d,M.bark,false)
  const polar=(p,q,d,h)=>[p[0]+Math.sin(q)*d,p[1]+h,p[2]+Math.cos(q)*d]
  const root=[0,.3,0],fork=[r(-.022,.025),.535,r(-.016,.016)],leader=[r(-.04,.04),.794,r(-.041,.043)]
  stem(root,fork,.017,.014);stem(fork,leader,.015,.009)
  const colors=[0x263322,0x394628,0x455b30,0x506836,0x5d7337]
  function shoot(p,a,y){
    const m=polar(p,a,.061,y*.42),t=polar(m,a+.36,.049,y*.58)
    stem(p,m,.0033,.0021);stem(m,t,.0022,.001)
    for(let j=0;j<8;j++){
      const v=(j+.28)/4,base=v>1?m:p,end=v>1?t:m
      const start=base.map((u,k)=>u+(end[k]-u)*(v%1))
      const q=a+.142+j*2.396+r(-.496,.53),L=r(.052,.092),W=r(.015,.026)
      const lift=r(-.058,.045)+(v>1?.017:0)
      const P=(s,h,off)=>polar(polar(start,q,L*h,off),q+Math.PI/2,W*s,0)
      const mid=P(0,.522,lift*.522+.022),tip=P(0,1,lift)
      const color=colors[Math.floor(r(.02,y>.064?4.99:3.99))]
      for(let s of [-1,1]){
        const side=P(s,.512,lift*.512+.013+r(-.009,.009))
        b.quad(start,side,tip,mid,color,M.shoot,undefined,s<0?.91:1.12)
      }
    }
  }
  for(let i=0;i<16;i++){
    const theta=2.4*i+r(-.214,.214),t=i/16
    const origin=fork.map((q,k)=>q+(leader[k]-q)*t)
    const bend=polar(origin,theta-.204,.084,.094)
    const end=polar(bend,theta,.131-.103*t*t,.056+.127*t)
    stem(origin,bend,.0088,.0053);stem(bend,end,.0058,.0038)
    for(let j=0;j<4;j++){
      const v=.32+.217*j,q=theta+(-1)**j*r(.37,1.647)
      const p=bend.map((m,k)=>m+(end[k]-m)*v)
      const tip=polar(p,q,.064,r(.028,.093))
      stem(p,tip,.0038,.0027)
      shoot(tip,q+.35,r(.024,.131))
    }
  }
  for(let j=0;j<6;j++){
    const a=2.39996*j,end=polar(leader,a,r(.044,.123),r(.23,.346))
    stem(leader,end,.006,.0026)
    shoot(end,a,r(.077,.168))
  }
}

export function gatewayDing(ctx){
  const {site,b}=ctx,f=frame(0,-39.932),items=[]
  plinth(b,f)
  vessel(ctx,f)
  items.push(site.block(...f(),2.897,2.308,0,'monument',3.13))
  for(let s of [-1,1])for(const [x,z,i] of [[1.837,1.05,0],[1.837,-1.05,1],[.591,-1.434,2]]){
    const g=f.sub(x*s,z,(x+z)*s*2)
    place(ctx,'ding:pot',g,.009,planter,88)
    place(ctx,'ding:shrub-'+i,g,.009,b=>pottedTree(b,919+53*i),67)
    items.push(site.pole(...g(),.268,'prop',1.334))
  }
  site.streets[0].monument=new Set(items)
  site.gatewayDing=f
}

