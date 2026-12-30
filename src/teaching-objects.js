import {M} from './mesh.js'
import {place,distant} from './details.js'
import {point,alloy} from './route-facade.js'
import {china,ink,pool,base,partition,grate} from './teaching-kit.js'
import {halls} from './teaching-plan.js'

const iron=0x43494f,silver=0x979da1

function furnishing(ctx,name,g,y,w,d,h,draw,range=46,scale=1){
  place(ctx,'school:'+name,g,y,draw,range,scale,scale,scale,false)
  ctx.site.block(...g(),w*scale,d*scale,g.a,'prop',y+h*scale)
}
// 87293d1a, just behind the clock wall. The open side looks into the
// planted court and a single chair can be used from either side.
function clubChair(b,f){
  const dark=0x30343b
  for(const s of [-1,1]){
    b.rod([s*.248,.044,-.193],[s*.248,.437,.192],.019,alloy,7)
    b.rod([s*.248,.044,-.193],[s*.248,.044,.196],.019,alloy,7)
    b.rod([s*.248,.428,-.175],[s*.248,.69,-.194],.017,alloy,7)
  }
  b.rod([-.245,.044,.196],[.245,.044,.196],.019,alloy,7)
  b.post(0,0,.386,.461,.264,dark,18,.277,M.canvas)
  const arc=(i,r,v)=>point(f,Math.sin(i*.326)*r,v,-Math.cos(i*.326)*r)
  for(let i=-4;i<4;i++){
    const a=arc(i,.299,.837),z=arc(i+1,.299,.837)
    const p=arc(i,.277,.584),q=arc(i+1,.277,.584)
    b.quad(p,q,z,a,dark,M.canvas)
    b.quad(a,z,q,p,0x383b41,M.canvas)
    b.rod(a,z,.018,dark,5)
    b.rod(p,q,.018,alloy,5)
  }
}
export function discussion(ctx,h){
  const {site,b}=ctx,y=h.level
  for(let j=-1;j<=1;j++){
    const g=h.f.sub(-45.439,j*3.25)
    place(ctx,'school:cafe',g,y,(b)=>{
      b.post(0,0,.019,.059,.298,0x343537,12,.263,M.metal)
      b.post(0,0,.052,.726,.059,alloy,9,.052,M.metal)
      b.post(0,0,.687,.734,.537,0x464846,20,.541,M.metal)
      b.post(0,0,.732,.768,.543,0x353738,20,.543,M.panel)
    },47,1,1,1,false)
    site.pole(...g(),.542,'prop',y+.77)
    for(const [k,a] of [0,Math.PI,-Math.PI/2].entries()){
      const q=g.sub(0,0,a).sub(0,-.846)
      const chair=q.sub(0,0,.083*Math.sin(j*6+k))
      furnishing(ctx,'club-chair',chair,y,.578,.558,.848,clubChair)
      ctx.seats.push({x:q.x,z:q.z,a:chair.a,y:y-.015,inside:true,club:true,reading:j===-1&&k!==0})
    }
    if(j!==1){
      b.cub(g,.156,y+.782,.071,.282,.026,.239,china,M.panel,-.141)
      b.cub(g,.139,y+.799,.041,.142,.019,.014,0x192655,M.metal)
      b.post(...g(-.113,-.178),y+.772,y+.977,.038,0x627677,9,.037,M.metal)
      b.post(...g(-.113,-.178),y+.977,y+.998,.04,alloy,9,.039,M.metal)
    }
  }
}

export function washTools(ctx,g,y){
  const {b}=ctx
  partition(ctx,g.sub(0,-.104),2.86,.222,0,3.775,china,M.smallTile)
  b.cub(g,0,y-.024,.331,2.818,.056,.682,0x79766c,M.granite)
  grate(b,g.sub(0,.581),y+.021,2.797,.176)
  for(const u of [-.759,.24]){
    b.rod(point(g,u,y+.594,.014),point(g,u,y+.594,.229),.027,alloy,7)
    b.post(...g(u,.224),y+.49,y+.608,.024,alloy,8,.032,M.metal)
    b.post(...g(u,.105),y+.621,y+.688,.018,alloy,8,.016,M.metal)
    b.cub(g,u,y+.698,.111,.124,.022,.035,alloy,M.metal)
  }
  b.rod(point(g,-.345,y+.033,.467),point(g,-.276,y+1.53,.076),.024,0xb58d47,9)
  b.rod(point(g,-.345,y+.033,.467),point(g,-.329,y+.316,.393),.029,0xb64439,8)
  b.rod(point(g,-.276,y+1.474,.064),point(g,-.274,y+1.573,.068),.065,0x495048,8)
  for(let i=-6;i<=6;i++){
    const p=-.273+.017*i
    b.rod(point(g,p,y+1.511,.115),point(g,p+i*.013,y+1.097+.069*Math.sin(i*3.519),.139),.027,
      i%2?0x34363b:0x5e5e56,5,.013)
  }
  b.rod(point(g,.886,y+.068,.455),point(g,.93,y+1.38,.073),.017,0x909795,7)
  b.cub(g,.887,y+.062,.443,.386,.073,.136,0xb7c7bb,M.metal)
  b.cub(g,.891,y+.026,.485,.407,.04,.103,0x50635a,M.panel)
}

// A pale metal cabinet runs beside the dark stair landing. Individual
// locks and the perforations belong to one reusable section.
export function storage(ctx,g,y,n){
  for(let i=0;i<n;i++){
    const q=g.sub((i-(n-1)/2)*1.191,0)
    pool(ctx,q.sub(0,.232),1.342,.754,.235)
    furnishing(ctx,'locker'+(i%2),q,y,1.184,.483,1.897,(b,f)=>{
      b.cub(f,0,.948,0,1.179,1.886,.468,0x818879,M.metal)
      b.cub(f,0,.079,.239,1.179,.067,.022,0xb7bdb4,M.metal)
      for(const s of [-1,1]){
        b.cub(f,s*.569,.947,.257,.026,1.876,.029,0xf1efe2,M.metal)
        b.cub(f,s*.48,.032,.243,.104,.064,.053,0x424644,M.metal)
      }
      for(let j=0;j<23;j++){
        const x=.543*Math.sin(j*83.37+i*1.541),w=.048+.031*Math.sin(j*1.58)
        const t=.117+.086*Math.pow(Math.cos(j*5.68),5)
        b.face(f,x,t,.272+j*.00013,w,.043+.031*Math.sin(j*1.294),j%2?0x63473a:0x70594b,M.panel)
      }
      for(let j=-1;j<=1;j++)for(let k=0;k<5;k++){
        const p=f.sub(.388*j,.249),t=.291+k*.351
        const tint=[0xd2d4c6,0xbfc5b9,0xdfdfca,0xc8c9bf][(i*2+j+5+k*3)%4]
        b.cub(p,0,t,0,.378,.341,.028,tint,M.metal)
        for(const y of [-.087,.087])b.cub(p,.178,t+y,.022,.022,.061,.02,0x73766d,M.metal)
        b.cub(p,-.113,t+.107,.02,.098,.046,.016,0x588f7b,M.panel)
        b.cub(p,-.133,t-.005,.033,.026,.143,.041,0x43464a,M.metal)
        b.cub(p,-.133,t-.004,.055,.018,.024,.012,alloy,M.metal)
        for(const a of [-1,0,1])b.cub(p,.043,t-.079+.016*a,.017,.158,.009,.007,0x666f68,M.metal)
      }
    },46)
  }
}

// Stainless emergency eyewash at the garden edge, including the pull
// handle below the shower head. The eye cups face the passage.
export function eyeWash(ctx,q,y){
  furnishing(ctx,'rinse',q,y,.454,.433,2.48,(b,f)=>{
    const yellow=0xe1b026
    b.post(0,-.078,0,.093,.131,alloy,9,.129,M.metal)
    b.post(0,-.078,.088,2.452,.032,yellow,8,.031,M.metal)
    b.rod([0,2.427,-.079],[0,2.427,.511],.033,yellow,8)
    b.post(0,.51,2.259,2.43,.146,yellow,11,.041,M.metal)
    b.post(0,.085,.712,.847,.066,yellow,14,.224,M.metal)
    b.post(0,.085,.849,.873,.224,yellow,14,.226,M.metal)
    b.rod([0,.597,-.079],[0,.597,.086],.032,yellow,7)
    b.post(0,.086,.593,.717,.031,yellow,7,.031,M.metal)
    for(const s of [-1,1]){
      b.rod([0,.866,.087],[s*.124,.977,.097],.014,yellow,7)
      b.post(s*.124,.094,.944,.996,.034,yellow,7,.047,M.metal)
      b.rod([.135,1.713,.037],[.135+.094*s,1.54,.037],.01,yellow,6)
    }
    b.rod([.135,1.716,.037],[.135,2.416,.037],.008,alloy,6)
    b.cub(f,.135,1.54,.037,.197,.037,.026,yellow,M.metal)
  })
}

export function bin(ctx,g,y,scale=1){
  furnishing(ctx,'waste',g,y,.394,.395,.545,(b,f)=>{
    b.post(0,0,0,.471,.154,0x365dac,12,.218)
    b.post(0,0,.424,.517,.22,0x232528,12,.233)
    b.post(0,0,.518,.524,.189,0x101619,12)
    for(let a=-1;a<=1;a++)b.ball(a*.077,.521,a*.04,.056,.035,.049,a?0x585c58:0xcac8bc,6,3)
  },35,scale)
}
// Both sides of the fourth side hall and the wash stations in 2–4
// have cream frames, a dark hose reel and two yellow illustrated strips.
function fireStrip(b,f,h,upper){
  const diagram=b.atlas.draw('school:fire-strip'+upper,224,57,(c,w,h)=>{
    c.fillStyle=upper?'#e9d593':'#e5cf54';c.fillRect(0,0,w,h)
    c.font='bold 12px Microsoft YaHei, sans-serif';c.fillStyle='#87342a';c.textAlign='center'
    c.fillText(upper?'室 内 消 火 栓':'灭 火 器',w/2,13)
    const n=upper?5:3
    for(let j=0;j<n;j++){
      const x=21+j*189/n,span=177/n
      c.fillStyle='#f2e7ca';c.fillRect(x-2,16,span+4,29)
      c.fillStyle=['#485982','#51496d','#405671'][j%3];c.fillRect(x,17,span,26)
      c.fillStyle='#b6c4c0';c.fillRect(x+span*.51,20,span*.27,14+j%3*2)
      c.fillStyle='#b9563e';c.fillRect(x+span*.23,25,span*.31,15)
      c.fillStyle='#302d41';c.fillRect(x+span*.24,22,span*.39,4)
      c.fillStyle='#ad623e';c.fillRect(x,48,span,2)
    }
    c.fillStyle='#8e4633';c.fillRect(5,3,3,h-6)
  })
  b.face(f,0,h,.119,.595,.158,0xffffff,M.sign,1,1,diagram)
}
export function fireCase(ctx,g,y){
  place(ctx,'hydrant',g,y,(b,f)=>{
    const frame=0xcac6b4
    b.cub(f,0,.992,.028,.756,1.872,.063,0xaba797,M.metal)
    b.face(f,0,1.026,.061,.662,1.78,0x542722,M.panel)
    for(const x of [-.351,.351])b.cub(f,x,1.007,.076,.048,1.866,.074,frame,M.metal)
    for(const v of [.092,.793,1.91])b.cub(f,0,v,.079,.731,.058,.07,frame,M.metal)
    b.cub(f,0,.792,.116,.087,.026,.011,iron,M.metal)
    for(const z of [1.316,.486]){
      b.cub(f,-.346,z,.117,.019,.096,.015,iron,M.metal)
      b.cub(f,-.345,z,.13,.017,.054,.02,silver,M.metal)
    }
    const disk=(x,h,z,r,col)=>b.rod([x,h,z],[x,h,z+.005],r,col,20,r,M.metal)
    for(let j=0;j<5;j++)disk(.026,1.457,.066+j*.005,.236-.034*j,j%2?0x81362d:0x6c2a25)
    b.cub(f,-.151,1.267,.088,.284,.029,.035,0xb8b3a6,M.metal)
    for(let j=0;j<3;j++)disk(-.222,1.043,.072+j*.008,.076-.016*j,[0xadaba1,0x697070,0x29282a][j])
    b.rod([.201,.865,.082],[.241,1.16,.082],.027,alloy,8,.016,M.metal)
    for(const x of [-.211,0,.211]){
      b.cub(f,x,.334,.078,.163,.368,.031,0x98352c,M.metal)
      b.cub(f,x,.429,.097,.114,.094,.007,0xc9b880,M.panel)
      b.cub(f,x,.534,.078,.086,.057,.028,iron,M.metal)
    }
    fireStrip(b,f,1.792,true)
    fireStrip(b,f,.681,false)
  },58,1,1,1,false)
  ctx.clear.face(g,0,y+1.004,.111,.659,1.762,0x918679,M.clear)
}
export function fireBox(ctx,g,y){
  furnishing(ctx,'firebox',g,y,.671,.217,.61,(b,f)=>{
    b.cub(f,0,.301,0,.662,.593,.209,0x9b3325,M.schoolDoor)
    b.cub(f,0,.585,0,.684,.056,.222,0xa6422d,M.metal)
    b.label(f,0,.373,.107,.467,.133,'灭火器箱',0xe9bd68,{size:24})
  })
}
// A solid leaf with two round escutcheons. Reused at the wash stations
// and along the north side of the western court in building 4.
export function utilityDoor(b,p,y,tone,hand=1,marked=false){
  b.cub(p,0,y+1.108,.024,.927,2.248,.073,0x272934,M.metal)
  b.cub(p,0,y+1.091,.077,.841,2.157,.047,tone,M.schoolDoor)
  b.cub(p,0,y+.014,.088,.959,.022,.167,0x424348,M.granite)
  b.near(33,()=>{
    if(marked){
      // The pale room tag is visible but the lettering isn't legible.
      b.cub(p,0,y+1.936,.108,.324,.154,.012,0xe5dec3,M.panel)
      b.face(p,0,y+1.966,.115,.224,.013,0x59564a,M.panel)
      for(let j=-1;j<=1;j++)b.face(p,j*.036,y+1.911,.115,.024,.026,0x584c46,M.panel)
    }
    for(const k of [.233,1.109,2.014])b.cub(p,-.427*hand,y+k,.11,.034,.101,.029,0x978056,M.metal)
    for(const k of [.957,1.106])b.rod(point(p,.329*hand,y+k,.101),point(p,.329*hand,y+k,.139),.044,alloy,9,.039,M.metal)
    b.cub(p,.296*hand,y+.971,.181,.169,.027,.028,0xd7d3c6,M.metal)
    b.cub(p,.33*hand,y+.956,.147,.033,.036,.063,alloy,M.metal)
    b.cub(p,.331*hand,y+1.108,.143,.009,.023,.009,base)
    for(let j=1;j<=12;j++){
      const k=(tone%7)*5+j
      b.face(p,.307*hand+.084*Math.cos(k*7.687),y+.294+.733*Math.abs(Math.sin(k*3.488)),.105,
        .008+.019*Math.abs(Math.cos(k*2.866)),.038,.5>Math.cos(k*4)?0x877e74:0xa59d95,M.panel)
    }
  })
}

// A row of pressed brown seats on a continuous tubular sled base.
// Leave the open ends of the metal arms visible from the west glass.
function waitingRow(b,g){
  for(let s of [-1,1]){
    const p=(y,z)=>point(g,s*1.061,y,z)
    const path=[[.453,-.234],[.139,-.289],[.056,-.281],[.034,-.225],[.034,.193],
      [.041,.261],[.099,.289],[.557,.289],[.603,.248],[.611,-.188],[.581,-.243],[.429,-.281]]
    for(let i=1;i<path.length;i++)b.rod(p(...path[i-1]),p(...path[i]),.024,alloy,8,.024,M.metal)
    b.rod(p(.042,-.194),p(.042,.211),.03,iron,8,.03,M.metal)
    b.rod(p(.61,-.152),p(.61,.183),.027,0x785133,9,.027,M.wood)
  }
  for(const z of [-.165,.161])b.cub(g,0,.368,z,2.143,.074,.056,iron,M.metal)
  for(let j=-1;j<=1;j++){
    const q=g.sub(j*.691,0)
    const path=[[.443,.247],[.404,.096],[.408,-.136],[.427,-.196],[.498,-.232],[.762,-.29],[.878,-.346]]
    for(let k=0;k<path.length-1;k++){
      const [v,t]=path[k],[w,u]=path[k+1]
      const p=(x,y,z)=>point(q,x,y,z)
      const c=k%2?0x9f6434:0x935d33
      const a=p(-.334,v,t),d=p(.334,v,t),e=p(.334,w,u),f=p(-.334,w,u)
      b.quad(a,d,e,f,c,M.wood)
      b.quad(f,e,d,a,0x654433,M.wood)
      for(let s of [-1,1])b.rod(p(.334*s,v,t),p(.334*s,w,u),.012,0x624229,6,.012,M.wood)
    }
    b.cub(q,0,.874,-.342,.684,.021,.024,0xbb8552,M.wood)
    b.cub(q,0,.443,.247,.674,.026,.023,0x7b4e2d,M.wood)
  }
}
export function bench(ctx,g,y,wood=false){
  furnishing(ctx,'chairs'+wood,g,y,2.228,.604,.889,(b,f)=>{
    if(wood==='tube')return waitingRow(b,f)
    for(const s of [-1,1]){
      b.cub(f,s*.835,.21,.005,.071,.376,.069,silver,M.metal)
      b.cub(f,s*.835,.046,0,.116,.067,.584,iron,M.metal)
      b.cub(f,s*1.084,.505,0,.031,.286,.043,alloy,M.metal)
      b.cub(f,s*1.084,.635,0,.056,.047,.379,alloy,M.metal)
    }
    b.cub(f,0,.354,-.075,2.162,.079,.103,iron,M.metal)
    if(wood){
      for(let i=0;i<5;i++){
        b.cub(f,0,.423,i*.103-.185,2.161,.067,.09,0x976644,M.wood)
        if(i<4)b.cub(f,0,.528+i*.105,-.243,2.165,.087,.061,0xb08051,M.wood)
      }
      for(let s of [-1,1])b.cub(f,.826*s,.625,-.282,.043,.496,.057,iron,M.metal)
    }else for(let s of [-1,0,1]){
      b.cub(f,s*.716,.421,.019,.674,.056,.494,alloy,M.metal)
      b.cub(f,s*.716,.646,-.225,.676,.486,.038,alloy,M.metal)
      b.face(f,s*.716,.65,-.201,.601,.384,0x737d84,M.perforated)
    }
  },63)
  for(const i of [-1,0,1]){
    const [x,z]=g(i*.71,.079)
    ctx.seats.push({x,z,y:y-.024,a:g.a,inside:true})
  }
}
export function chalkboard(b,g,y,scale=1,debate=false){
  b.cub(g,0,y+1.517,.042,1.916*scale,.869,.083,0xb2b4ab,M.metal)
  b.face(g,0,y+1.517,.087,1.84*scale,.792,0x455953,M.panel)
  b.cub(g,0,y+1.112,.087,1.906*scale,.042,.103,alloy,M.metal)
  b.near(29,()=>{
    const v=debate?3:Math.abs(Math.floor(g.x*.56))%3
    const uv=b.atlas.draw('school:chalk'+v,248,104,(c,w,h)=>{
      c.fillStyle='#455b52';c.fillRect(0,0,w,h)
      c.lineWidth=4.2;c.lineCap='round';c.strokeStyle='rgba(216,224,211,.045)'
      for(let k=0;k<26;k++){
        c.beginPath()
        c.moveTo(4+7*k,38+Math.sin(k)*31)
        c.quadraticCurveTo(27+7*k,52,46+7*k,58+Math.cos(k)*31)
        c.stroke()
      }
      for(let i=0;i<66;i++){
        const x=119+114*Math.sin(i*23.821+v),y=61+39*Math.cos(i*1.437+v)
        c.strokeStyle=i%6?'#c8d1c226':'#dcd7c8a5';c.lineWidth=i%3?.83:1.37
        c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.sin(i)*4,y+2*Math.cos(i*3));c.stroke()
      }
      if(v===1){
        c.save();c.translate(41,32);c.rotate(.269);c.fillStyle='#909b89'
        c.fillRect(-14,0,29,14);c.fillStyle='#c4c8b9';c.fillRect(-13,0,27,11)
        c.restore()
      }
      if(v===2){
        c.fillStyle='#ccd7c557';c.font='14px KaiTi';c.fillText('自习',59,52)
        c.strokeStyle='#e9ebe36f';c.beginPath();c.moveTo(54,55);c.lineTo(99,57);c.stroke()
      }
      if(debate){
        // The last board on the return to the flag hall, 33.9 s.
        c.save();c.translate(22,49);c.rotate(-.028)
        c.fillStyle='#e6eee2be';c.font='21px KaiTi'
        c.fillText('校辩论队面试',0,0)
        c.font='italic 16px KaiTi';c.fillText('12.6  2:00~4:00',7,23)
        c.restore()
      }
      c.fillStyle='#263771';c.fillRect(0,0,w,17)
      c.textAlign='center';c.fillStyle='#f0f2f4';c.font='bold 11px Microsoft YaHei'
      // Clear on the board after 2-115, at 25.66 s in 87293d1a.
      c.fillText('随手关灯一小步  节约电能一大步',w/2,13,w-13)
      for(let x of [9,51,231]){c.fillStyle=x===51?'#b9c8bc':'#ceb777';c.fillRect(x,22,3,3)}
    })
    b.face(g,0,y+1.517,.091,1.836*scale,.789,0xffffff,M.sign,1,1,uv)
    b.cub(g,.183,y+1.146,.1,.116,.038,.062,0xc59e6a,M.wood)
    for(let j=0;j<3;j++)b.cub(g,.427+j*.068,y+1.138,.115,.052,.013,.013,j?china:0xdbb086)
  })
}
export function noBikes(b,g,y){
  b.cub(g,0,y+1.611,.021,.72,.441,.039,0x35478f,M.panel)
  b.label(g,0,y+1.703,.044,.603,.104,'楼内禁止停放',0xfcfeff,{size:27,space:.13})
  b.label(g,0,y+1.527,.045,.606,.093,'电动车、自行车',0xf3f7ff,{size:26,space:.054})
}
export function classArrow(b,g,y,numbers,right){
  const w=.663
  b.cub(g,0,y+1.523,.022,w,.416,.043,0x4359a0,M.panel)
  b.label(g,0,y+1.599,.047,.429,.106,numbers,0xf1f4ff,{font:'Georgia, Microsoft YaHei, serif',size:25})
  const s=right?1:-1
  b.cub(g,-s*.046,y+1.455,.046,.46,.03,.008,0xe9eff9,M.panel)
  const p=(u,v)=>point(g,s*u,y+1.455+s*v,.051)
  b.tri(p(.152,-.059),p(.283,0),p(.152,.059),0xe9eff9,M.panel)
}

export function directory(b,g,y,msg,w=1.344){
  b.cub(g,0,y,.033,w,.41,.061,ink,M.metal)
  b.label(g,0,y+.056,.068,w*.927,.208,msg,0xf0f4ff,{size:31,space:.041})
  b.face(g,0,y-.086,.071,w-.139,.009,0x9fb2cf)
  b.label(g,0,y-.14,.07,w*.517,.057,'N J U P T    /    1 F',0xe0efff,{size:14})
}
export function caution(ctx,g,y){
  furnishing(ctx,'caution',g,y,.328,.412,.63,(b,f)=>{
    for(let s of [-1,1]){
      const q=f.sub(0,0,s<0?Math.PI:0)
      b.quad(point(q,-.186,0,.21),point(q,.186,0,.21),point(q,.132,.633,.016),point(q,-.132,.633,.016),0xf2ba26,M.panel)
      b.cub(q,0,.412,.107,.16,.193,.019,0xedbd4a)
      b.label(q,0,.411,.119,.137,.168,'!',0x2b2421,{size:32})
      b.label(q,0,.206,.162,.282,.084,'小心地滑',0x312b21,{size:18})
    }
    b.cub(f,0,.64,0,.297,.037,.082,0xe0a926)
  },38)
}

// Narrow, full-height glass coolers. The aisle side has a vertical
// latch and a grille at the foot. The low shelves contain cans, bottles
// higher up have a coloured shoulder and a narrow cap.
function drinks(b,f,type,far=false){
  const steel=0xa8adae,ink=0x38404b,cold=0xd6e8ec
  b.cub(f,0,1,-.046,.987,1.971,.705,ink,M.metal)
  b.cub(f,0,.161,.371,.968,.219,.166,steel,M.metal)
  b.face(f,0,.15,.458,.797,.116,0x404a50,M.metal)
  for(let j=0;j<4;j++)b.cub(f,0,.105+j*.031,.463,.861,.013,.013,steel,M.metal)
  b.face(f,0,1.123,.312,.924,1.675,0xacc5df,M.schoolLight)
  for(const k of [-1,1]){
    b.cub(f,k*.464,1.122,.411,.063,1.715,.226,steel,M.metal)
    b.cub(f,k*.426,1.119,.497,.029,1.608,.031,cold,M.schoolLight)
    b.cub(f,0,1.121+k*.819,.47,.867,.055,.083,cold,M.schoolLight)
  }
  b.cub(f,-.458,1.088,.535,.086,.331,.063,ink,M.metal)
  b.face(f,-.458,1.149,.569,.061,.072,0x78a5cd,M.panel)
  b.face(f,-.458,1.046,.569,.055,.056,0x242830,M.metal)
  const colors=[0xb64b3a,0x4379a6,0x73a55c,0xd6923a,0xedddab,0x9371ae,0x415376,0xb8384f]
  for(let i=0;i<6;i++){
    const h=.341+i*.26
    b.cub(f,0,h,.399,.817,.023,.181,0xcdd8df,M.metal)
    b.face(f,0,h,.495,.821,.013,0xc9d4df,M.schoolLight)
    const can=i===1||i===4&&type===0
    for(let j=0;j<7;j++){
      const x=(j-3)*.114,group=(type*3+i*5+(j>>1))%8
      const c=colors[group],top=h+(can?.168:(group%3===0?.214:.238))
      if(far){
        b.face(f,x,h+.111,.438,.092,.187,c,M.schoolLight)
        continue
      }
      // Only the front half is visible behind the door. Use a curved
      // profile for the label and bottle instead of stacking flat boxes.
      const at=(k,y,r=1)=>[x+Math.sin(k)*.051*r,y,.406+Math.cos(k)*.039*r]
      for(let k=-2;k<2;k++){
        const a=k*.81,t=a+.81
        const stripe=(lo,hi,r,s,tone,mode=M.schoolLight)=>b.quad(at(a,lo,r),at(t,lo,r),at(t,hi,s),at(a,hi,s),tone,mode)
        stripe(h+.013,h+.052,.93,1,can?c:0x9da8a4)
        stripe(h+.052,h+.118,1,1,c)
        stripe(h+.118,top-(can?.013:.051),1,1,can?c:0xd6d7c7)
        stripe(top-(can?.013:.051),top-.005,1,can?.952:.376,can?0xb4bec3:0xa3b9c2)
        stripe(top-.005,top+.01,can?.952:.376,can?.952:.376,can?0xdde3de:c)
      }
      b.face(f,x,h+.091,.449,.056,.014,group%3?0xfff5dc:0xed6c47,M.panel)
      if(j%2===0)b.face(f,x,h,.497,.057,.022,0xeadca7,M.panel)
    }
  }
}
export function coolers(ctx,g,y,split){
  const size=split?.638:.677,b=ctx.b
  // Dark fascia above the refrigerators. Keep the six pools of light
  // separate so the vertical highlights remain visible on the stone.
  b.cub(g,0,y+2.628,-.455,4.167,1.294,.121,0x283344,M.metal)
  for(let j=-2;j<=2;j++)b.cub(g,j*1.022,y+2.617,-.368,.038,1.28,.079,0x404d5a,M.metal)
  b.cub(g,0,y+2.002,-.121,4.222,.059,.741,0x3d4758,M.metal)
  for(const s of [-1,1])b.cub(g,s*2.083,y+1.017,-.085,.05,2.011,.714,0x273445,M.metal)
  for(let j=0;j<6;j++){
    const q=g.sub((j-2.5)*1.017*size+(split?(j<3?-.102:.102):0),0)
    const model=place(ctx,'school:drinks'+(j%2),q,y,(b,f)=>drinks(b,f,j%2),48,size,1,1,false)
    if(!model.lod)distant(model,14,(b,f)=>drinks(b,f,j%2,true))
    ctx.clear.face(q,0,y+1.125,.506,.803*size,1.563,0xb9d7e1,M.clear)
    ctx.site.block(...q(),size,1.081,q.a,'prop',y+2.05)
    pool(ctx,q.sub(0,.62),.497,.263,.608,2)
  }
}
export function mirror(ctx,g,y){
  // Lettering is printed on the room side of the reflective glass.
  ctx.site.foyerMirror={frame:g.sub(0,.036),gap:y+1.115,height:1.719,width:2.17,h:halls[2]}
  ctx.b.near(29,()=>{
    const opts={font:'Microsoft YaHei, sans-serif',size:32,space:.048}
    ctx.b.label(g,-.383,y+1.757,.044,1.186,.167,'赠 南邮仙林校区',0xe6e6d6,opts)
    ctx.b.label(g,.579,y+.589,.044,.616,.114,'南京制镜厂',0xc5c5b0,opts)
    ctx.b.label(g,.592,y+.427,.044,.735,.089,'二〇〇三年十二月',0xc5c5b0,opts)
  })
  furnishing(ctx,'mirror',g,y,2.254,.628,2.054,(b,f)=>{
    for(const s of [-1,1]){
      b.cub(f,1.104*s,1.039,0,.057,2.003,.065,0xc3c8c5,M.metal)
      b.cub(f,1.104*s,.112,0,.064,.051,.613,silver,M.metal)
      for(const i of [-1,1]){
        b.cub(f,1.104*s,.053,.231*i,.051,.093,.082,iron,M.metal)
        b.rod([s*1.104,.118,.286*i],[s*1.104,.502,0],.026,silver,7)
      }
      b.cub(f,0,1.116+s*.887,0,2.201,.045,.079,silver,M.metal)
    }
    b.cub(f,0,1.115,0,2.18,1.734,.058,0x929a9e,M.metal)
  })
}
