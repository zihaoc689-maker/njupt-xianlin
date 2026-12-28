import {frame,TAU,arc,dist,middle} from './math.js'
import {waterY} from './basins.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {side,cream,trim,iron,kai} from './architecture.js'

const metal=0x9ca4a5,shadow=0x4d5d63,gunmetal=0x384c57
function mullion(b,f){
  for(const z of [-.751,.24,.983]){
    b.box(0,z,.049,2.24,.039,.115,metal,0,M.metal)
  }
  b.box(0,.033,.041,.055,3.221,.107,shadow,0,M.metal)
  b.box(.549,.621,.069,.037,1,.108,metal,0,M.metal)
  b.box(-.549,.621,.069,.037,1,.108,metal,0,M.metal)
  b.box(0,-1.607,.113,2.26,.079,.263,0xbfc2c1,0,M.metal)
}
function balcony(b,f){
  for(let x of [-1.138,0,1.138])b.box(x,.517,0,.033,1.078,.034,shadow,0,M.metal)
  for(let y of [.156,.44,.759,1.022])b.box(0,y,0,2.363,.037,.063,metal,0,M.metal)
}
// The ground storey facing the gate is closed with narrow stair lights.
// The four blue-grey ribbons above it continue round to the museum.
function drumBase(ctx,g,i,w){
  const {b}=ctx
  const wall=0xe3e5e4,v=.276
  b.cub(g,0,.291,.212,w+.038,.492,.308,0xa09990,M.granite)
  b.cub(g,0,.537,.276,w+.048,.063,.226,0xc3c3bf,M.granite)
  if(i>=9&&i<=15&&i%3===0){
    b.cub(g,0,2.746,.147,w+.027,4.403,.248,0x858d8d,M.smallTile)
    b.face(g,0,2.609,.277,1.284,4.012,0x929d9e,M.curtainedGlass)
    for(let s of [-1,1]){
      const side=(w+.037-1.329)/2
      b.cub(g,s*(.6645+side*.5),2.781,v,side,4.49,.244,wall,M.smallTile)
      b.cub(g,.626*s,2.584,.312,.063,4.059,.126,gunmetal,M.metal)
      b.cub(g,.607*s,2.584,.378,.027,4.046,.036,metal,M.metal)
    }
    for(let y of [.618,1.923,3.261,4.581])b.cub(g,0,y,.317,1.232,.066,.124,shadow,M.metal)
    b.cub(g,0,4.814,v,1.369,.437,.243,wall,M.smallTile)
    b.cub(g,0,.601,.423,1.391,.062,.151,0x919590,M.slate)
    if(i!==15)b.near(71,()=>{
      for(let j=0;j<9;j++)b.cub(g,0,3.342+j*.138,.417,1.254,.067,.156,0xb7bab7,M.metal)
    })
  }else b.cub(g,0,2.772,.186,w+.041,4.52,.419,wall,M.smallTile)
  b.cub(g,0,4.998,.241,w+.051,.188,.546,0xe6e8e6,M.panel)
  b.cub(g,0,4.906,.496,w+.053,.031,.12,0x8e9291,M.metal)
}

function sunScreen(b){
  for(let i=0;i<6;i++)b.box(0,.065,.434+i*.16,2.351,.124,.054,0xa2a8ac,0,M.metal)
  for(let s of [-1,1]){
    b.rod([.854*s,.047,1.271],[.854*s,.815,.155],.024,0x82888c,6,.024,M.metal)
    b.box(.854*s,-.04,.744,.06,.112,1.17,metal,0,M.metal)
    b.box(.854*s,.831,.172,.144,.217,.164,0x737b80,0,M.metal)
  }
  b.box(0,.032,1.318,2.363,.158,.072,0x596567,0,M.metal)
  b.box(0,.103,1.353,2.366,.036,.05,0xd6d8d7,0,M.metal)
}

export function ringDetail(ctx,f,r,steps){
  const {b}=ctx
  const ring=arc(f.x,f.z,r,steps)
  const length=dist(ring[0],ring[1])
  for(let i=0;i<steps;i++){
    const face=middle(ring[i+1],ring[i])
    const gate=i>=8&&i<=24
    if(gate)drumBase(ctx,face,i,length)
    for(let j=gate?1:0;j<5;j++){
      const ht=1.09+j*4.34
      place(ctx,'drum-sash',face,ht+2.551,mullion,139,length/2.24,1,1,false)
      if(j===2||j===4)place(ctx,'drum-balcony',face.sub(0,.96),ht+.914,balcony,178)
      else if(gate)place(ctx,'drum-balcony',face.sub(0,.379),ht+.923,balcony,163,length/2.32)
      if(gate){
        if(j===3||j===1){
          const tone=j===1?0xe7e4d9:0xd9dadb
          const offset=i*3
          b.face(face,0,ht+2.586,.022,length-.017,3.121,tone,M.curtainedGlass,1,1,
            [offset,j,offset+1,j,offset+1,j+1,offset,j+1])
        }
        b.cub(face,0,ht+.859,.297,length+.055,.167,.402,0xe3e6e5,M.panel)
        b.cub(face,0,ht+4.212,.277,length+.067,.177,.419,0xc5cac9,M.panel)
        if(j===4)place(ctx,'drum-screen',face,ht+.588,sunScreen,244,1,1,1,false)
      }
      b.near(164,()=>{
        b.cub(face,0,ht+.774,.209,length+.056,.091,.177,metal,M.metal)
        b.cub(face,0,ht+.105,.164,length+.087,.079,.115,0xb7b8b5,M.metal)
        if(j>=1&&i%3===0)b.cub(face,0,ht+.436,.192,length*.68,.419,.098,0x909ca2,M.soffit)
      })
    }
    // Shallow projecting eyebrows and the narrow maintenance walk
    // wrap all the way round the curtain. Slender grey blade brackets sit
    // behind the rail so the water remains visible between the posts.
    for(let level of [9.697,18.377]){
      b.cub(face,0,level,.684,length*1.055,.079,.945,0xc7cac7,M.metal)
      b.cub(face,0,level-.152,1.142,length*1.058,.127,.079,0x7e888d,M.metal)
      b.near(144,()=>{
        for(let k=0;k<4;k++)b.cub(face,0,level+.086,.453+.219*k,length*1.065,.109,.087,0x878e91,M.metal)
        b.cub(face,0,level-.216,.758,.083,.18,1.139,0x71787a,M.metal)
      })
    }
    if(i%4===0){
      const h=gate?17.386:22.121
      b.cub(face,-length*.48,23.344-h/2,.245,.231,h,.423,0xd0d2cb,M.panel)
      b.cub(face,-length*.48,23.311-h/2,.478,.096,h-.092,.077,0xa1a39e,M.metal)
    }
    if(i%8===0)b.cub(face,0,23.565,.257,.038,1.84,.099,0x959992,M.metal)
  }
  for(let s of [-1,1]){
    const q=f.sub(0,10.647*s,s<0?Math.PI:0)
    b.face(q,0,26.635,.013,19.783,1.774,0x475e6c,M.glass,18)
    b.cub(q,0,27.816,.21,22.46,.323,.814,0xcd603d,M.brick)
    for(let i=-8;i<=8;i++){
      b.cub(q,i*1.055,26.684,.114,.061,1.848,.232,iron,M.metal)
    }
    for(const u of [-1,1]){
      b.cub(f,-26.423+u*.554,12.6,14.996*s,.141,24.98,5.216,0xe1dfd4,M.clad)
      const face=f.sub(-26.423+u*.638,14.996*s,u*Math.PI/2)
      for(let j=0;j<11;j++)for(let k=-1;k<=1;k++){
        const y=6.41+j*1.16
        if(j===4||j===8)continue
        b.cub(face,k*1.153,y,.008,.734,.693,.06,0xa6a7a2,M.panel)
        b.face(face,k*1.153,y,.044,.589,.562,0x324e5a,M.pane)
      }
    }
    b.cub(f,-22.18,25.322,s*20.349,17.038,.301,.241,0x8c9395,M.metal)
    for(let i=0;i<=9;i++)b.cub(f,-29.697+i*1.514,25.273,s*14.86,.103,.178,10.872,0x91958d,M.metal)
  }
  drumRoof(ctx,f)
  // Open rooftop canopy above the east colonnade.
  b.cub(f,28.215,19.787,0,12.014,.087,19.64,0xafb2b2,M.soffit)
  for(let j=-5;j<=5;j++){
    b.cub(f,28.551,19.703,j*1.676,11.24,.132,.139,0x8a918d,M.metal)
    for(const u of [25.88,30.76]){
      b.cub(f,u,19.601,j*1.676,.847,.114,.216,0xffedc9,M.light)
    }
  }
  for(let x of [27.3,31.25])for(let z of [-7.59,0,7.59]){
    const p=f(x,z)
    for(let i=1;i<6;i++)b.post(...p,4.873+i*2.431,4.907+i*2.431,.565,metal,16,.565,M.metal)
    b.post(...p,19.238,19.721,.664,trim,16)
  }
}

function hallTable(b){
  b.post(0,0,0,.803,.086,metal,10,.066,M.metal)
  b.post(0,0,.747,.851,.795,0xa9845d,22,.789,M.wood)
  for(let i=0;i<4;i++){
    const q=frame(0,0,i*Math.PI/2)
    b.cub(q,0,.441,1.067,.551,.133,.464,0x937659,M.wood)
    b.cub(q,0,.736,1.288,.551,.631,.107,0x647977,M.canvas)
    for(let s of [-1,1])b.cub(q,s*.204,.246,1.032,.047,.486,.391,shadow,M.metal)
  }
}
function ceilingLight(b){
  b.post(0,0,-.613,0,.014,shadow,5)
  b.post(0,0,-.73,-.554,.267,0x526675,14,.069,M.metal)
  b.post(0,0,-.747,-.716,.243,0xffd6a9,16,.243,M.light)
}

export function ganlin(ctx,east){
  const {b,clear,site}=ctx
  const f=east.sub(0,4.82)
  const w=24.56,d=15.48
  b.cub(f,0,.011,0,w+1.99,.593,d+1.464,0x858580,M.slate)
  b.cub(f,0,.357,0,w+1.434,.387,d+1.19,0xc5c6c3,M.panel)
  b.cub(f,0,.593,0,w+.716,.156,d+.816,0x9f9380,M.tile)
  b.cub(f,0,4.648,0,w+1.279,.377,d+1.33,0xc5c6c3,M.panel)
  b.cub(f,0,4.911,0,w+1.49,.187,d+1.446,0xd3d6ce,M.metal)
  b.cub(f,0,5.054,0,w+1.164,.166,d+1.104,0x909693,M.panel)
  b.cub(f,0,2.356,-d*.5,w,4.055,.628,0x818685,M.slate)
  b.cub(f,0,2.269,-4.132,21.118,3.82,.337,0x506672,M.panel)
  b.face(f,0,2.361,-3.941,20.741,3.298,0x416887,M.glass,12,2)
  b.cub(f,0,4.369,0,w,.207,d,0x815637,M.wood)
  for(let j of [1,3]){
    const face=side(f,w,d,j)
    const width=d,panes=9,gap=width/panes
    b.cub(face,0,.819,.056,width+.235,.396,.293,0xb7b9b5,M.slate)
    b.cub(face,0,4.178,.041,width+.234,.362,.321,0x546875,M.metal)
    for(const y of [1.023,2.411,3.613,4.073])b.cub(face,0,y,.046,width,.053,.107,metal,M.metal)
    b.cub(face,0,4.612,.646,width+.013,.157,.168,0xb7e8ff,M.ice)
    b.cub(face,0,.496,.772,width+.01,.117,.164,0xa6deff,M.ice)
    for(let k=0;k<=panes;k++){
      const x=(k-panes*.5)*gap
      b.cub(face,x,2.628,.028,.129,3.734,.311,0xb5bcc0,M.metal)
      b.cub(face,x,2.628,.19,.052,3.659,.044,0x6db4ec,M.ice)
      if(k===panes)continue
      clear.face(face,x+gap*.5,2.53,.049,gap-.056,3.102,0x5d818e,M.clear)
      b.cub(face,x+gap*.5,2.994,.046,.043,1.21,.088,0x66818b,M.metal)
      b.cub(face,x+gap*.5,4.187,.238,gap-.137,.101,.102,0x9bdbff,M.ice)
      if(k%2===0)site.lights.push({x:face(x,.271)[0],z:face(x,.271)[1],y:4.629,r:7.26})
    }
  }
  for(let i=-3;i<=3;i++){
    for(let j=-1;j<=1;j++){
      const p=f.sub(i*3.21,1.594+j*3.441)
      place(ctx,'ganlin:tables',p,.672,hallTable,146)
      place(ctx,'ganlin:lights',p,4.276,ceilingLight,153)
    }
  }
  const face=curvedFront(ctx,f,w,d)
  b.cub(face,0,3.751,.278,5.568,1.304,.216,0x315674,M.panel)
  b.cub(face,0,3.157,.367,5.521,.049,.164,0xbba774,M.metal)
  b.label(face,0,3.77,.416,3.771,1.068,'甘霖榭',0xfff6d6,{font:kai,size:96})
  site.block(f.x,f.z,w+1.02,d+.985,f.a,'building',5.154)
}

// The shore-facing wall seen in the aerial is a shallow bow. Its blue
// edge lights, sill, concrete toe and roof return follow the same stations.
function curvedFront({b,clear,site},f,w,d){
  const depth=4.53,n=20,z=d*.5
  const edge=(i,offset=0)=>{
    const t=(i/n-.5)*Math.PI
    const a=t-.168*Math.sin(2*t)
    return f((w*.5+offset)*Math.sin(a),z+(depth+offset)*Math.cos(a))
  }
  const xyz=([x,z],y)=>[x,y,z]
  const layers=[
    [waterY-.28,waterY+.03,.67,0x6f736a,M.bank],
    [waterY+.03,waterY+.23,.707,0x676b64,M.bank],
    [waterY+.23,-.407,.689,0x958f83,M.bank],
    [-.407,-.193,.771,0xa7a294,M.granite],
    [-.193,.31,.912,0x858580,M.slate],
    [.31,.431,.719,0xc5c6c3,M.panel],
    [.431,.565,.847,0xb1e4ff,M.ice],
    [.565,.576,.719,0xc5c6c3,M.panel],
    [.576,.671,.369,0x9f9380,M.tile],
    [4.266,4.458,.234,0x815637,M.wood],
    [4.458,4.533,.638,0xc5c6c3,M.panel],
    [4.533,4.69,.755,0xc4ecff,M.ice],
    [4.69,4.841,.638,0xc5c6c3,M.panel],
    [4.841,5.006,.749,0xd3d6ce,M.metal],
    [5.006,5.137,.583,0x909693,M.panel]
  ]
  for(let i=0;i<n;i++){
    let prev
    for(const [lo,hi,ofs,c,material] of layers){
      const a=edge(i,ofs),q=edge(i+1,ofs)
      b.quad(xyz(a,lo),xyz(q,lo),xyz(q,hi),xyz(a,hi),c,material)
      if(prev!=null&&lo!==4.266)
        b.quad(xyz(a,lo),xyz(q,lo),xyz(edge(i+1,prev),lo),xyz(edge(i,prev),lo),c,material)
      if(hi===5.137||hi===.671||lo===4.266){
        const h=lo===4.266?lo-.01:hi+.009
        b.tri(xyz(a,h),xyz(q,h),xyz(f(0,z),h),c,material)
      }
      prev=ofs
    }
    const a=edge(i),q=edge(i+1),face=middle(a,q),gap=dist(a,q)
    for(const [y,h,depth,col,material] of [
      [.827,.412,.176,0xa4aba9,M.slate],
      [4.125,.369,.17,0x416482,M.metal],
      [4.221,.079,.197,0x86d8ff,M.ice],
      [1.031,.062,.122,metal,M.metal],
      [2.403,.048,.092,metal,M.metal],
      [3.607,.054,.096,metal,M.metal]
    ])b.cub(face,0,y,depth-.082,gap*(1+depth*.047)+.032,h,.173,col,material)
    clear.face(face,0,2.531,.018,gap-.043,3.06,0x5585a7,M.clear)
    b.cub(face,-gap*.5,2.634,0,.114,3.66,.291,0xc0cdd1,M.metal)
    b.cub(face,-gap*.5,2.634,.153,.049,3.66,.039,0xb2dbff,M.ice)
    if(i%3===0)site.lights.push({x:a[0],z:a[1],y:4.57,r:6.27})
    const q1=edge(i,.224),q2=edge(i+1,.224)
    b.quad(xyz(q1,1.037),xyz(q2,1.037),xyz(q2,1.1),xyz(q1,1.1),0x72c6fd,M.ice)
  }
  return f.sub(0,z+depth)
}

function drumRoof({b},f){
  // Standing seams and a recessed strip of shaded louvres on the lift overrun.
  b.cub(f,0,28.041,0,22.135,.11,21.244,0xb95437,M.standingSeam)
  for(let s of [-1,1]){
    const g=f.sub(10.947*s,0,s*Math.PI*.5)
    b.cub(g,0,26.35,.049,21.21,2.697,.268,0xcfcac0,M.clad)
    b.cub(g,0,27.783,.128,21.748,.341,.544,0xc36145,M.brick)
    b.cub(g,0,26.602,.195,16.572,1.828,.223,0x385368,M.glass)
    for(let i=-6;i<=6;i++)b.cub(g,i*1.346,26.612,.334,.083,1.877,.106,metal,M.metal)
    for(let k=0;k<6;k++)b.cub(g,0,26.043+k*.23,.423,16.438,.056,.217,gunmetal,M.metal)
    b.cub(f,0,28.098,10.572*s,22.338,.128,.16,0x9a4834,M.metal)
    b.cub(f,11.037*s,28.098,0,.178,.128,21.284,0x9a4834,M.metal)
    for(const x of [-7.1,-4.92,1.7,3.89]){
      b.cub(f,x,25.273,11.623*s,1.073,.377,1.149,0x7b807e,M.slate)
      b.cub(f,x,25.585,11.623*s,.861,.471,.868,0x4c5a5c,M.soffit)
      b.cub(f,x,25.877,11.623*s,1.06,.111,1.062,0x9fa6a5,M.metal)
    }
  }
  for(let k=-8;k<=8;k++)b.cub(f,k*1.211,28.128,0,.052,.082,21.169,0xc7593e,M.metal)
  const g=f.sub(34.31,0,Math.PI*.5)
  b.cub(g,0,19.761,-.063,20.269,.143,.32,0x738186,M.metal)
  b.cub(g,0,20.587,.049,20.237,.076,.102,0xb8bdbe,M.metal)
  for(let k=-7;k<=7;k++)b.cub(g,k*1.321,20.14,.017,.032,.747,.051,0x868882,M.metal)
  for(let x of [27.3,31.25]){
    b.cub(f,x,19.525,0,.484,.451,19.898,0xb3b5b0,M.soffit)
    b.cub(f,x,19.312,0,.548,.061,19.916,0x8a9194,M.metal)
    for(const z of [-7.59,0,7.59]){
      const p=f(x,z)
      b.post(...p,5.137,5.312,.703,0xb7b8b1,18,.705,M.granite)
      b.post(...p,5.313,5.733,.624,0x989f9d,18,.6,M.metal)
      b.post(...p,5.717,5.748,.639,0xbfdff6,18,.639,M.ice)
    }
  }
}

// The broad outside stair visible to the right of the colonnade rises to
// the first elevated landing. The glazed door closes the end of the walk.
export function gallerySteps(ctx){
  const {b,site}=ctx
  const x=33.891,w=8.29,run=12.16,bottom=-21.847,rise=5.381
  const stair=frame(x,bottom-run*.5),top=bottom-run,landing=frame(x,top-3.911)
  const width=w-.196,n=28
  site.reserve(x,bottom-9.381,9.12,22.54)
  site.platform(x,stair.z,w,run,0,rise,0,n)
  const silver=0xb3bec3,granite=0xbebbb0
  for(let j=0;j<n;j++){
    const h=(j+1)*rise/n,d=run/n,z=bottom-d*(j+.5)
    b.box(x,h*.5-.117,z,w,h+.128,d-.002,0x9f9a90,0,M.slate)
    b.box(x,h-.046,z,width,.095,d+.048,j%3===1?0xd9d7c9:0xc8c5b8,0,M.granite)
    b.box(x,h-.002,z+d*.425,width-.129,.018,.037,0x77776c,0,M.metal)
    b.box(x,h-.082,z+d*.55,width-.072,.034,.038,0xb9b6ad,0,M.metal)
    for(let k=-3;k<=3;k++){
      const u=k*1.088+(j%2?.246:-.246)
      b.box(x+u,h+.002,z,.008,.008,d-.073,0x747571,0,M.slate)
    }
  }
  b.cub(landing,0,rise*.5-.168,0,w,rise+.178,7.824,0xb7b5aa,M.panel)
  b.cub(landing,0,rise-.075,0,w+.018,.15,7.833,granite,M.tile)
  for(let s of [-1,1])b.cub(landing,s*(w*.5-.403),rise-.011,0,.128,.036,7.82,0x7c8181,M.slate)
  site.platform(x,landing.z,w,7.84,0,rise)
  const p=(u,y,z)=>[x+u,y,z]
  for(let sign of [-1,1]){
    const u=(w*.5-.101)*sign
    for(const y of [.212,.553,.987]){
      const radius=y<.8?.021:.046
      b.rod(p(u,y+.099,bottom),p(u,rise+y+.062,top),radius,silver,9,radius,M.metal)
      b.rod(p(u,rise+.062+y,top),p(u,rise+.062+y,top-(sign<0?3.86:7.717)),radius,silver,9,radius,M.metal)
    }
    for(let j=0;j<=14;j++){
      const v=bottom-j*run/14,y=j*rise/14
      b.post(x+u,v,y-.021,y+1.092,.034,metal,8,.034,M.metal)
      b.post(x+u,v,y+.162,y+.191,.071,shadow,9,.07,M.metal)
    }
    for(let j=1;j<=(sign<0?4:8);j++)b.post(x+u,top-.964*j,rise-.05,rise+1.042,.034,metal,8,.034,M.metal)
    // Follow the pitch for cameras looking sideways over the low end.
    for(let j=0;j<14;j++)site.block(x+u,bottom-(j+.5)*run/14,.166,run/14+.002,0,'rail',(j+1)*rise/14+1.068)
    site.block(x+u,landing.z+(sign<0?1.978:0),.166,sign<0?3.875:7.842,0,'rail',rise+1.068)
    b.rod(p(u,.12,bottom),p(u,rise+.039,top),.116,granite,8,.116,M.rock)
    b.cub(landing,u,rise+.046,sign<0?1.978:0,.176,.122,sign<0?3.878:7.834,granite,M.rock)
    const outside=landing.sub(sign*w*.5,0,sign*Math.PI*.5)
    b.cub(outside,0,4.311,.042,7.799,.166,.202,0x768084,M.metal)
    b.cub(outside,0,2.123,.086,6.211,3.643,.234,0x536272,M.panel)
    b.face(outside,0,2.051,.213,5.915,3.188,0x31547b,M.glass,7,2)
    for(let k=-3;k<=3;k++)b.cub(outside,k*.954,2.14,.231,.077,3.381,.147,metal,M.metal)
    for(let k=1;k<7;k++){
      const y=k*rise/7,v=bottom-k*run/7
      b.box(x+u,y-.498,v,.345,.161,.244,0x525964,0,M.metal)
      b.box(x+u+sign*.178,y-.517,v,.032,.091,.179,0xffefcc,0,M.light)
    }
  }
  const rear=top-7.708
  for(let y of [.236,.603,1.03])b.box(x-1.448,rise+y,rear,w-2.916,.054,.056,metal,0,M.metal)
  for(let i=0;i<6;i++)b.post(x-4.02+i*1.054,rear,rise,rise+1.054,.042,metal,8,.042,M.metal)
  site.block(x,rear,.995*w,.181,0,'rail',rise+1.097)
  const f=frame(37.71,-40.636,-.884)
  b.cub(f,0,rise+1.811,.225,4.856,3.682,.607,0xc8c8c0,M.panel)
  b.face(f,0,rise+1.738,.548,4.41,3.473,0x285778,M.glass,4,2)
  for(let k=-2;k<=2;k++)b.cub(f,k*1.083,rise+1.743,.588,.076,3.486,.111,metal,M.metal)
  b.cub(f,0,rise+2.689,.612,4.412,.084,.139,metal,M.metal)
  b.cub(f,0,rise+3.764,1.155,5.193,.201,2.784,silver,M.soffit)
  b.cub(f,0,rise+.029,.748,4.63,.058,.494,0x787d7d,M.slate)
  b.cub(f,0,rise+3.653,2.453,5.147,.049,.061,metal,M.metal)
  for(const s of [-1,1]){
    b.cub(f,s*.178,rise+1.426,.698,.041,.76,.076,0xc0ccd0,M.metal)
    for(const y of [1.069,1.783])b.cub(f,s*.178,rise+y,.644,.053,.043,.136,metal,M.metal)
    b.cub(f,s*1.179,rise+3.667,1.654,.861,.047,.242,metal,M.metal)
    b.cub(f,s*1.179,rise+3.638,1.654,.795,.023,.198,0xffefcf,M.light)
    b.cub(f,s*2.225,rise+1.691,.639,.119,3.337,.173,metal,M.metal)
  }
  site.block(...f(0,.194),4.856,.703,f.a,'wall',rise+3.765)
  site.lights.push({x:f.x-.754,z:f.z+1.056,r:9.34,y:rise+3.45})
  site.gallerySteps={x,bottom,top,rise,w}
}
