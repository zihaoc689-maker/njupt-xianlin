import {M} from './mesh.js'
import {place} from './details.js'
import {frame,TAU,rng} from './math.js'
import {sweep} from './spline.js'

const bronze=0x536269,black=0x2f404a,chrome=0xb9c3c2,white=0xe8e6db,brick=0xc87850
// Nominal 3 x 2 metre opening. Only the window module scales, separate
// bridge, downpipe and compressor parts keep their true physical dimensions.
function windowBay(b,f,shop=false){
  const c=shop?0x324551:0x72858b
  const uprights=shop?[-1.486,0,1.486]:[-1.486,-.5,.5,1.486]
  for(const u of uprights)b.box(u,0,.041,.043,2,.084,c,0,M.metal)
  for(const y of [-.98,shop?.13:.461,.976])b.box(0,y,.056,3,.042,.082,c,0,M.metal)
  for(const s of [-1,1]){
    b.box(s*1.468,0,.002,.024,2,.138,black,0,M.metal)
    b.box(s*.52,-.274,.097,.017,1.42,.024,chrome,0,M.metal)
  }
  b.box(0,-1.024,.113,3.04,.075,.291,white,0,M.panel)
  b.box(0,-1.079,.217,3.04,.033,.061,0x92948f)
  b.box(0,.982,.062,3.02,.045,.193,0x555f5f)
}
function tiltPane(b){
  // Open hopper vent with a lower pivot and its own projecting sash.
  const pt=(x,y)=>[x,y*.49,.045+y*.246]
  const pane=(x,y,u,v,c,m=0)=>b.quad(pt(x,y),pt(u,y),pt(u,v),pt(x,v),c,m)
  pane(-.464,0,.464,1,0x33607a,M.pane)
  for(const x of [-.48,.45])pane(x,0,x+.03,1,chrome,M.metal)
  for(const y of [0,.94])pane(-.48,y,.48,y+.06,bronze,M.metal)
  for(const s of [-1,1])b.rod([s*.43,.08,.015],pt(s*.43,.78),.011,chrome,4)
}
export function acUnit(b,f){
  b.box(0,0,0,.845,.576,.354,0xe1e2de,0,M.panel)
  b.box(0,.272,.024,.858,.033,.36,0xc9cccd)
  b.face(f,-.112,.002,.183,.532,.532,0xcbd0ca,M.fan)
  b.box(.176,0,.182,.018,.53,.008,0xabb0af)
  b.box(.29,.13,.185,.172,.06,.009,0x497a93)
  b.box(.29,.06,.187,.172,.034,.01,0xd7b886)
  for(const s of [-1,1]){
    b.box(s*.284,-.319,.006,.058,.06,.475,bronze,0,M.metal)
    b.box(s*.284,-.351,-.176,.068,.34,.043,bronze,0,M.metal)
    b.rod([s*.284,-.512,-.175],[s*.284,-.312,.173],.015,bronze,5)
    for(const h of [-.155,.16])b.box(s*.425,h,0,.014,.045,.248,0x879191)
  }
  sweep(b,[[.413,-.05,0],[.475,-.12,.016],[.508,-.26,0],[.508,-.4,-.096],[.481,-.45,-.267]],
    [.025,.024,.024,.024,.024],0xbbb5aa,0,5)
}
function balcony(b,f,style){
  // Balustrade between the concrete base and the tubular top rail.
  if(style==='steel'){
    for(let s of [-1,0,1])b.box(s*1.556,1,0,.034,.585,.046,bronze,0,M.metal)
    for(let y of [.907,1.055,1.186])b.rod([-1.565,y,.014],[1.565,y,.014],.017,chrome,6,.017,M.metal)
  }else for(let i=-5;i<=5;i++){
    b.box(i*.303,.985,0,i%5?.028:.05,.532,.042,0x53605e,0,M.metal)
  }
  if(style==='louvre'){
    for(let y of [.853,1.016,1.167])b.box(0,y,.045,3.15,.137,.056,0x60676a,0,M.metal)
    for(let i=0;i<6;i++)b.box(1.397-i*.159,1.943,.001,.084,2.159,.184,0xb3915f,.33,M.metal)
  }
  b.box(0,.796,0,3.12,.049,.052,bronze)
  b.box(0,1.212,0,3.12,.043,.043,bronze)
  b.box(0,1.268,0,3.16,.052,.088,0xabb1ac,0,M.metal)
  b.box(0,.706,-.032,3.17,.054,.194,0xdcddd7)
  b.box(0,2.56,-.32,2.57,.033,.037,chrome)
  for(let s of [-1,1])b.box(s*1.22,2.931,-.32,.027,.751,.029,0x898981)
}
function drying(b){
  // A shirt with short sleeves and two folds on a wire hanger.
  b.rod([-.24,-.122,0],[0,-.026,0],.011,0xc5c6c3,4)
  b.rod([.24,-.122,0],[0,-.026,0],.011,0xc5c6c3,4)
  b.rod([0,-.04,0],[0,.038,0],.01,0x7e8083,4)
  const a=[[-.27,-.16],[-.093,-.095],[0,-.159],[.093,-.095],[.27,-.16]]
  const low=[[-.24,-.75],[-.114,-.768],[0,-.72],[.12,-.756],[.242,-.74]]
  const P=(q,i)=>[q[i][0],q[i][1],i%2?.018:-.038]
  for(let i=0;i<4;i++)b.quad(P(a,i),P(low,i),P(low,i+1),P(a,i+1),0xf8f6ec,M.canvas)
  for(const s of [-1,1]){
    b.quad([s*.242,-.165,-.024],[s*.4,-.35,.02],[s*.257,-.425,.01],[s*.154,-.293,0],0xd0d1cc,M.canvas)
  }
}
function flowerBox(b){
  b.box(0,0,0,.66,.166,.19,0x955437)
  b.box(0,.085,0,.694,.062,.23,0xbd7856)
  const r=rng(431)
  for(let i=0;i<11;i++){
    const x=(i-5)*.052,h=r(.174,.328)
    b.rod([x,.071,0],[x+.026,h,.037],.018,0x406331,4)
    b.ball(x,h-.062,0,.085,.061,.089,i%2?0x699536:0x407746,5,2)
    if(i%2)b.ball(x,h,.06,.044,.045,.041,0xe95257,5,2)
  }
}
function downpipe(b){
  b.post(0,0,0,1,.067,0x9a9f9e,9,.067,M.metal)
  for(let i=0;i<6;i++){
    b.post(0,0,(i+.4)/6,(i+.4)/6+.0041,.082,0x718084,8,.082,M.metal)
    b.box(0,(i+.4)/6,-.066,.12,.0024,.15,bronze)
  }
}
function drain(b){
  sweep(b,[[0,.36,0],[0,.168,0],[0,.082,.029],[0,.036,.089],[0,.012,.181]],
    [.067,.068,.071,.073,.073],0x91968d,M.metal,9)
  b.box(0,.014,.198,.153,.086,.022,0x43555c)
}
function vent(b,f){
  b.box(0,.55,0,2.68,1.06,1.33,0xcacbc6,0,M.panel)
  for(const a of [0,Math.PI]){
    b.face(f.sub(0,0,a),0,.55,.68,2.49,.75,0x516069,M.soffit,3,9)
  }
  for(let s of [-1,1]){
    b.post(.658*s,0,1.075,1.21,.561,0xb9beba,14)
    b.floor(.658*s,1.216,0,1.12,1.12,0x97a2a0,0,M.fan,[0,0,1,0,1,1,0,1])
    b.box(s*1.041,.11,0,.167,.22,1.57,0x77858a)
  }
}
function exhaust(b){
  b.box(0,.116,0,.988,.232,.947,0x81888a,0,M.panel)
  b.post(0,0,.225,.829,.34,0xafb9ba,10,.29,M.metal)
  b.post(0,0,.693,.745,.38,0x50646e,10,.38,M.metal)
  b.post(0,0,.771,.911,.421,0xb6c6ca,10,.17,M.metal)
}
function roofAccess(b,f){
  b.box(0,.938,.02,1.23,1.904,.076,0x565f67,0,M.panel)
  b.box(0,.948,.062,1.094,1.82,.036,0x899899,0,M.metal)
  b.face(f,0,1.422,.083,.712,.482,0x485867,M.soffit,2,6)
  b.box(-.386,.954,.121,.196,.057,.074,chrome,0,M.metal)
  b.box(0,1.993,.317,1.588,.088,.71,0x788385,0,M.metal)
  b.box(0,.051,.344,1.41,.102,.872,0xc1bbb3,0,M.wall)
}
function pipeBracket(b){
  for(const s of [-1,1])b.box(s*.297,.124,0,.071,.244,.203,bronze,0,M.metal)
  b.box(0,.257,0,.775,.06,.196,chrome,0,M.metal)
}
export function roofline(ctx,f,w,d,h,dorm,flat,type){
  const {b}=ctx
  if(w<7||d<5)return
  // Real parapets have a shadow line and metal coping, visible in the overview.
  for(const s of [-1,1]){
    b.cub(f,0,h+.715,s*(d*.5-.072),w,.52,.226,0xc2c3b9,M.panel)
    b.cub(f,0,h+.985,s*(d*.5-.072),w+.15,.071,.34,0x969e9e,M.metal)
    b.cub(f,s*(w*.5-.092),h+.715,0,.21,.52,d-.31,0xb3b3ac,M.panel)
    b.cub(f,s*(w*.5-.092),h+.985,0,.332,.07,d-.09,0x969e9e,M.metal)
  }
  if(type==='material')return // Dedicated extraction system on all four wings.
  if(w>18&&d>8){
    let n=flat?1:Math.min(dorm?3:5,Math.max(1,Math.floor(d/3.1)))
    for(let i=0;i<n;i++){
      const q=f.sub(w*.247,(i+.5-n/2)*1.72)
      place(ctx,'hvac',q,h+.5,vent,265,1,1,1,true)
    }
    // Low service trunk linking the condensing bank to the utility room.
    // Keep clear of the parapets when the long side of a wing faces north.
    if(!flat&&w>24&&d>11){
      const hut=Math.min(7.6,w*.26),right=.247*w-1.611,left=-.22*w+hut*.5
      const depth=-d*.19,run=right-left
      const end=f.sub(left,depth,Math.PI*.5)
      place(ctx,'roof-door',end.sub(-1.25,0),h+.49,roofAccess,197)
      b.near(264,()=>{
        b.cub(f,(left+right)*.5,h+.975,depth-.428,run+.05,.429,.819,0xbec9cb,M.metal)
        for(let i=1;i<run/3.48;i++){
          const x=left+i*3.48
          b.cub(f,x,h+.964,depth-.428,.071,.514,.894,0x7d8d91,M.metal)
          b.cub(f,x,h+.624,depth-.428,.17,.288,.926,0x8b8f90,M.panel)
        }
        b.cub(f,right,h+.843,depth-.428,.522,.714,.838,0x9ca9ad,M.metal)
      })
    }
    if(w>27&&d>9){
      const count=dorm?4:2
      for(let i=0;i<count;i++){
        const x=(i+.5-count*.5)*w*.75/count
        place(ctx,'roof-cowl',f.sub(x,d*.381),h+.49,exhaust,219)
      }
    }
    b.near(194,()=>{
      const row=w*.247-1.765
      for(let z=-d*.353;z<d*.409;z+=3.083)
        place(ctx,'pipe-bracket',f.sub(row,z),h+.49,pipeBracket,188)
      for(const x of [w*.247-1.61,w*.247-1.92]){
        const a=f(x,-d*.36),p=f(x,d*.41)
        b.rod([a[0],h+.847,a[1]],[p[0],h+.847,p[1]],.085,0x79878e,7,.085,M.metal)
        for(const q of [a,p])b.post(...q,h+.49,h+.91,.094,0x829096,7,.094,M.metal)
      }
      const mast=f(-w*.416,d*.39)
      b.post(...mast,h+.51,h+3.41,.041,0x626c72,5,.018,M.metal)
    })
  }
}

export function bays(ctx,f,o){
  const {count,spacing,y,floor,floors,divider,balconies,meal,dorm,lab,end,side,door}=o
  const random=rng(Math.floor(f.x*3467+f.z*5488))
  for(let i=0;i<count;i++){
    const u=(i+.5-count*.5)*spacing
    if(o.core&&Math.abs(u-o.core)<2.41)continue
    for(let k=0;k<floors;k++){
      const base=y+k*floor,h=floor*(dorm?.61:meal?.72:.56)
      const g=f.sub(u,.074)
      const cy=base+.531*floor
      const open=spacing-divider
      if(!k&&door&&Math.abs(u)<3.01)continue
      const scale=spacing/3
      place(ctx,meal?'cafe:frame':'sash',g,cy,(b,f)=>windowBay(b,f,meal),75,scale,h/2,1,false)
      if(open>1.43&&random()<(dorm?.24:.12)&&!meal){
        const pane=g.sub(random()>.5?spacing*.312:0,.016)
        place(ctx,'hopper',pane,cy+.236*h,tiltPane,67,scale*.92,h*.49,1)
      }
      if(balconies&&k>0){
        const q=f.sub(u,.984)
        place(ctx,'balustrade:'+(o.rail||'bars'),q,base,(b,f)=>balcony(b,f,o.rail),98,spacing/3.17,1,1)
        if(random()<(dorm?.72:.33))place(ctx,'ac',q.sub(spacing*.5-.694,-.493),base+2.21,acUnit,108)
        if(random()<.42){
          const colors=[0xa9bdcd,0xc3bfab,0x997476,0x9bafce,0xfff5df,0x57778d,0xd98b86,0x849ca4]
          const cnt=random()<.48?2:1
          for(let j=0;j<cnt;j++){
            const a=q.sub(-.79+j*.621,-.304,random(-.34,.34))
            const col=colors[Math.floor(random(0,colors.length))]
            place(ctx,'laundry',a,base+2.55,drying,72,random(.72,.94),random(.82,1.19),1,false,col)
          }
        }else if(random()<.23)place(ctx,'plants',q.sub(.15,-.073),base+1.329,flowerBox,41)
      }else if((lab||dorm)&&!end&&k>0&&side===2&&random()<.306){
        place(ctx,'ac',g.sub(spacing/2-.62,.24),base+.59,acUnit,108)
      }
    }
    if(i%5===0&&count>=4){
      const p=f.sub(u-spacing*.5,balconies?1.11:.34)
      place(ctx,'downpipe',p,y+.23,downpipe,130,1,floors*floor-.36,1)
      if(y===0)place(ctx,'drain',p,.052,drain,60)
    }
  }
}

export function fittings(ctx,f,width,base,h){
  const {b}=ctx
  const half=width*.5
  const n=Math.max(2,Math.floor(width/2.8)*2),bay=width/n
  b.near(93,()=>{
    for(let i=0;i<=n;i++){
      const x=-half+i*bay
      b.cub(f,x,base+h*.5,.398,.065,h,.114,0x586773,M.metal)
      if(i<n){
        b.cub(f,x+bay*.5,base+.306,.39,bay-.04,.28,.052,0x9ba6a5,M.metal)
        if(i%2===0)for(let s of [-1,1]){
          const u=x+bay+s*.121
          b.cub(f,u,base+1.29,.487,.036,.58,.056,0xe7e5cc,M.metal)
          for(let d of [-1,1])b.cub(f,u,base+1.29+.24*d,.432,.032,.035,.155,chrome,M.metal)
        }
      }
    }
    b.cub(f,0,base+h-.51,.408,width,.079,.137,bronze,M.metal)
    for(const s of [-1,1]){
      const a=f(s*half*.84,.06),p=f(s*half*.84,2.71)
      b.rod([a[0],base+h+1.41,a[1]],[p[0],base+h+.18,p[1]],.032,bronze,8)
      b.cub(f,s*half*.84,base+h+1.41,.087,.119,.262,.185,0x555f63,M.metal)
      b.cub(f,s*(half-.67),base+h-.078,1.48,.79,.041,.264,0xffedc5,M.light)
    }
    b.cub(f,0,base+.218,1.483,width+.94,.047,.063,black)
    const q=f.sub(half+.23,.435)
    b.cub(q,0,base+1.417,.05,.181,.29,.124,0x1f303d)
    b.cub(q,0,base+1.442,.12,.106,.047,.018,0x84fbd1,M.light)
    for(let i=0;i<3;i++)b.cub(q,0,base+1.329+i*.031,.119,.087,.009,.009,0x98c7bf)
    for(let i=0;i<7;i++)b.cub(f,(i-3)*width/7,base+h+.204,1.524,.058,.072,2.51,0xc0c7c5,M.metal)
  })
}
