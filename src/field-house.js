import {M} from './mesh.js'
import {hall,side} from './architecture.js'
import {point,curtain} from './route-facade.js'
import {castLetter} from './lettering.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {TAU} from './math.js'

const tile=0xe1e1dc,frame=0xb8bfc4,iron=0x4b5765,cream=0xebebe6,red=0xa3242b
const gap=9.621,offset=1.51,bay=7.27,tower=48.61

function balcony(b,f){
  b.cub(f,0,1.608,.033,bay,3.218,.116,0x858783,M.mosaic)
  for(let s of [-1,1]){
    b.face(f,s*1.011,1.343,.124,1.117,2.336,0x404851,M.soffit)
    b.face(f,s*1.011,1.193,.141,.967,1.905,0x384654,M.metal)
    curtain(b,f,s*2.343,.84,.109,1.359,1.531,2,[1.049],0x5b7181,0x929da4,.054)
    b.cub(f,s*1.745,2.619,.216,.272,.137,.363,0xfbf2d1,M.light)
    b.cub(f,s*3.558,1.517,.443,.109,3.232,.831,0xb3b6b8,M.metal)
  }
  b.cub(f,0,.125,.922,bay,.279,1.951,tile,M.concrete)
  b.cub(f,0,.338,1.807,bay,.178,.167,frame,M.slate)
  b.cub(f,0,.788,1.784,4.89,1.021,.169,0xc1c2be,M.mosaic)
  b.cub(f,0,1.328,1.791,4.972,.065,.261,0x808890,M.metal)
  b.cub(f,0,3.046,1.083,bay,.326,1.713,tile,M.mosaic)
  b.cub(f,0,2.858,1.756,bay,.039,.369,0x727570,M.metal)
  b.cub(f,0,2.843,.963,bay-.157,.045,1.472,0x77726e,M.soffit)
  b.cub(f,0,.419,1.896,bay,.069,.037,0x92928d,M.concrete)
}
function balconyRail(b,f){
  b.cub(f,0,1.677,.143,.465,.478,.038,0xd7e4cc,M.panel)
  b.cub(f,0,1.731,.179,.434,.042,.023,0x6b9d82,M.panel)
  for(let s of [-1,1]){
    for(let y of [.631,.872,1.125,1.407])b.cub(f,s*2.923,y,1.797,1.021,.033,.034,iron,M.metal)
    b.cub(f,s*2.83,.93,1.791,.033,.992,.034,iron,M.metal)
    for(let j=0;j<5;j++)b.cub(f,s*1.011,2.163+j*.065,.156,.976,.023,.06,iron,M.metal)
    for(let i=0;i<8;i++)b.cub(f,s*(1.71+i*.181),1.603,.208,.018,1.508,.033,0x93999c,M.metal)
  }
}

function bridges(ctx,g){
  const {site,b}=ctx,w=gap
  const a=g.sub(0,-5.9)
  b.cub(g,0,1.717,-5.994,w+.038,3.726,14.898,0xcbcdca,M.mosaic)
  b.cub(g,0,18.544,-5.994,w+.038,3.838,14.898,tile,M.mosaic)
  site.block(...a(),w+.01,14.89,g.a,'building',3.596)
  site.block(...a(),w+.01,14.89,g.a,'ceiling',20.467,16.628)
  for(let i=0;i<4;i++){
    const y=3.57+i*3.284
    b.cub(g,0,y-.1,.069,w+.15,.322,3.25,0x909baa,M.concrete)
    b.cub(g,0,y-.059,1.631,w+.096,.294,.25,0x405d89,M.paint)
    b.cub(g,0,y-.255,1.491,w+.06,.133,.369,0x3f5266,M.metal)
    b.cub(g,-3.371,y+1.501,-2.414,2.876,3.219,6.692,0xb5babc,M.concrete)
    curtain(b,g,-3.366,y+.524,.977,2.573,2.299,3,[1.474],0x536f7b)
    for(let h of [.236,.879,1.023])b.cub(g,0,y+h,1.626,w,.039,.047,iron,M.metal)
    for(let j=0;j<18;j++)b.cub(g,w*((j+.5)/18-.5),y+.552,1.631,.039,1.062,.04,iron,M.metal)
  }
  for(let i=-17;i<=17;i++)b.cub(g,i*.259,16.581,-4.062,.078,.107,11.042,iron,M.metal)
  curtain(b,g,0,.211,1.511,w-.314,2.736,9,[1.224,2.279],0x546574,iron,.065)
  b.cub(g,0,3.009,2.269,8.824,.597,1.982,0x653739,M.metal)
  b.cub(g,0,2.976,3.27,8.544,.379,.089,0x202832,M.panel)
  b.cub(g,0,.016,2.529,9.142,.221,2.764,0xbdbbb8,M.concrete)
  for(let s of [-1,1]){
    b.cub(g,4.071*s,1.472,2.912,.332,2.854,.398,0xb28575,M.mosaic)
    site.block(...g(4.071*s,2.905),.359,.416,g.a,'column',3.087)
  }
  b.label(g,0,2.962,3.323,2.945,.316,'菊苑  21 舍',0xffdd92,{size:26})
  site.platform(...g(0,2.529),9.142,2.764,g.a,.128)
}

// Thin, folded protective sheeting caught on the inner stair rails.
function wraps(b,g,side){
  const p=(u,v)=>{
    const w=1.896+.17*Math.sin(12*v),y=2.522+v*15.274
    const seam=.5+.5*Math.cos(v*TAU*4.739)
    const x=-side*(3.461+u*w+.217*Math.sin(5*v)+.127*Math.cos(7*u+v))
    const z=2.673+.454*Math.sin(u*Math.PI)+.072*Math.sin(36*u+11*v)-.166*seam
    return point(g,x,y,z)
  }
  for(let j=0;j<26;j++)for(let i=0;i<13;i++){
    const a=i/13,x=(i+1)/13,c=j/26,d=(j+1)/26
    b.quad(p(a,c),p(x,c),p(x,d),p(a,d),j<14?0x809ecc:0xbfc5c6,M.canvas)
  }
  for(let j of [.077,.188,.383,.541,.763,.969])for(let k=0;k<9;k++)
    b.rod(p(k/9,j),p((k+1)/9,j),.024,0x596476,5,.024,M.metal)
}

function stairTower(ctx,g,s){
  const {b,site}=ctx
  b.cub(g,0,11.713,1.306,4.978,23.631,2.967,tile,M.mosaic)
  b.cub(g,0,23.611,1.007,8.933,.519,3.551,cream,M.concrete)
  b.cub(g,0,23.931,1.003,9.153,.136,3.665,0xb3b8b8,M.metal)
  b.cub(g,-3.982*s,21.951,.203,.457,3.982,.368,tile,M.mosaic)
  b.cub(g,s*4.136,22.058,.527,.303,3.043,.558,tile,M.mosaic)
  b.cub(g,s*4.136,11.61,.45,.303,23.722,1.117,tile,M.mosaic)
  site.block(...g(0,1.309),8.484,2.896,g.a,'wall',23.977)
  for(let j=0;j<=5;j++){
    const y=3.619+j*3.243
    b.cub(g,0,y-.143,1.541,8.563,.212,2.652,0x8e8d8e,M.concrete)
    b.cub(g,0,y-.108,2.866,8.681,.156,.135,0x96999b,M.metal)
    for(let t of [-1,1]){
      const x=t*3.333
      for(let h of [.153,.373,.73,.984,1.162])b.cub(g,x,y+h,2.676,1.787,.038,.037,iron,M.metal)
      for(let u of [-.794,0,.791])b.cub(g,x+u,y+.569,2.673,.052,1.199,.062,iron,M.metal)
      if(j<5)b.face(g,x,y+1.541,.203,1.644,2.986,0x41454a,M.soffit)
      if(j<5)for(let i=0;i<4;i++)b.cub(g,t*3.326,y+.16+i*.331,.53+i*.48,1.379,.18,.55,0xb6b7b7,M.concrete)
    }
  }
  wraps(b,g,s)
  const inscription=s<0?'锻造绝对忠诚绝对纯洁绝对可靠的举旗人':'培养有灵魂有本事有血性有品德的国防生'
  // Individually cast glyphs respect the floor seams on both towers.
  for(let j=0;j<inscription.length;j++){
    const y=22.443-1.137*j
    castLetter(b,g,0,y,2.936,1.338,1.095,.109,inscription[j],red,0x742f2f,{size:50,bold:900})
  }
  const door=g.sub(s*3.41,2.69)
  b.cub(door,0,1.371,0,1.587,2.734,.107,0x9c3935,M.paint)
  b.cub(door,0,1.24,.065,1.322,2.442,.073,0x515a58,M.metal)
  b.cub(door,0,1.719,.107,1.206,1.241,.029,0x546f79,M.pane)
  b.cub(door,0,1.227,.129,.047,2.319,.043,iron,M.metal)
  b.cub(door,0,2.841,.322,1.916,.163,1.061,0xa5a297,M.concrete)
  for(let t of [-1,1])b.cub(door,.08*t,1.218,.169,.025,.352,.037,frame,M.metal)
  if(s<0)b.post(...g(1.709,.344),23.79,26.492,.046,0x66676a,8,.028,M.metal)
}

// The last pair of rooms has its own projecting bay. A narrow
// washroom window and the condensers sit beside it, not on the stairs.
function endRooms(ctx,g,s,w){
  const {b,site}=ctx
  const start=tower+4.212,limit=w*.5+s*offset,span=limit-start
  const win=start+2.682,slit=start+6.318,ta=0xd4d5d0
  const bay=g.sub(s*win,0),edge=g.sub(s*(limit-.17),0)
  b.cub(bay,0,9.867,.186,5.248,20.273,.481,ta,M.mosaic)
  b.cub(edge,0,10.036,.103,.37,20.114,.369,ta,M.concrete)
  for(let j=0;j<6;j++){
    const y=j*3.34
    for(const k of [-1,1]){
      const x=k*1.109
      b.cub(bay,x,y+1.727,.453,2.06,2.104,.126,0x4d545a,M.soffit)
      curtain(b,bay,x,y+.799,.528,1.93,1.958,2,[1.323],0x4a5b63,0x9faaa9,.052)
      b.cub(bay,x,y+.963,.633,1.918,.368,.066,0x647281,M.panel)
      b.cub(bay,x,y+.726,.57,2.057,.081,.413,0x95999a,M.granite)
      b.near(82,()=>{
        for(let i=-5;i<=5;i++)b.cub(bay,x+i*.159,y+1.446,.708,.016,1.236,.02,0x737b80,M.metal)
        for(let u of [.852,1.907])b.cub(bay,x,y+u,.716,1.947,.027,.035,iron,M.metal)
      })
    }
    b.cub(bay,0,y+1.677,.542,.211,3.29,.213,ta,M.mosaic)
    curtain(b,g,s*slit,y+1.31,.068,.775,1.437,1,[1.143],0x71818a,frame,.054)
    const motor=g.sub(s*(slit+.722),.458)
    place(ctx,'ac',motor,y+.846,acUnit,154)
    b.cub(motor,0,y+.493,0,1.027,.089,.614,0x6e7475,M.metal)
    if(span>10.29)curtain(b,g,s*(limit-1.008),y+.775,.13,.938,1.964,2,[1.326],0x54626a,frame,.052)
    const lip=y+3.281
    b.cub(g,s*(start+limit)/2,lip,.392,span+.296,.176,1.047,0xa4a29c,M.concrete)
    b.cub(g,s*(start+limit)/2,lip-.087,.871,span+.303,.027,.071,0x666c72,M.metal)
    // The end rail projects past the silhouette in views across the field.
    if(j>0){
      b.cub(edge,s*.367,y+.046,-1.769,1.39,.178,4.567,0x96928e,M.concrete)
      for(let h of [.345,.888,1.114]){
        b.cub(edge,s*.493,y+h,.471,1.129,.03,.04,iron,M.metal)
        b.cub(edge,s*1.021,y+h,-1.776,.04,.033,4.493,iron,M.metal)
      }
      for(let k=0;k<6;k++)b.cub(edge,s*1.021,y+.624,.471-.898*k,.051,1.13,.041,iron,M.metal)
    }
  }
  for(let x of [win-2.581,slit+1.336]){
    const pipe=g.sub(s*x,.767)
    b.post(...pipe(),.29,19.935,.053,0xbdb8b1,9,.053,M.metal)
    b.near(93,()=>{for(let j=0;j<12;j++)b.post(...pipe(),.651+1.661*j,.713+1.661*j,.073,0x82857f,8,.073,M.metal)})
  }
  // The short rain canopy links the red door and the ground floor windows.
  const x0=tower+2.412,x1=win+2.634,mid=(x1+x0)/2
  const p=g.sub(s*mid,2.389)
  b.cub(p,0,3.043,-.427,x1-x0,.134,2.742,0xa4a29c,M.concrete)
  b.cub(p,0,2.986,.978,x1-x0+.12,.103,.089,0xb5bac1,M.metal)
  for(const x of [tower+2.513,win+2.487]){
    const post=g.sub(s*x,3.219)
    b.post(...post(),-.083,3.057,.068,frame,9,.068,M.metal)
    site.pole(...post(),.084,'column',3.062)
  }
  b.cub(g,s*(limit+start)*.5,.149,.485,span,.365,.378,0x945255,M.slate)
  b.cub(g,s*(limit+start)*.5,.357,.581,span,.052,.242,0xa39890,M.granite)
}

function fieldFacade(ctx,f,w,d){
  const {b,site}=ctx,g=side(f,w,d,2).sub(-offset,0)
  site.southRide.juField=g
  bridges(ctx,g)
  for(let s of [-1,1]){
    const inner=gap/2,edge=tower-3.129
    const bays=5,len=(edge-inner)/bays
    const centre=s*(inner+edge)/2
    b.cub(g,centre,1.728,.843,edge-inner,3.673,2.046,tile,M.mosaic)
    b.cub(g,centre,.135,1.872,edge-inner,.361,.112,0x9d584f,M.slate)
    site.block(...g(centre,.927),edge-inner,1.874,g.a,'wall',20.563)
    for(let j=0;j<bays;j++){
      const x=s*(inner+len*(j+.5)),q=g.sub(x,0)
      for(let n=0;n<4;n++){
        const y=3.521+n*3.268
        place(ctx,'field:apartment',q,y,balcony,315,len/bay,1,1)
        place(ctx,'field:rail',q,y,balconyRail,173,len/bay,1,1)
      }
      for(let k of [-1,1]){
        const u=x+k*len*.264
        curtain(b,g,u,.937,1.884,1.816,2.087,2,[1.488,1.825],0x454f53,0x939798,.052)
        b.cub(g,u,.905,2.014,1.925,.083,.392,0x93938d,M.granite)
        b.cub(g,u,3.045,2.026,1.957,.084,.543,0xa9a69b,M.concrete)
        b.cub(g,u,2.627,2.025,1.801,.079,.081,0x485053,M.metal)
        b.near(95,()=>{for(let a=-6;a<=6;a++)b.cub(g,u+a*.141,1.987,2.011,.023,2.141,.026,0x747a78,M.metal)})
      }
    }
    for(let j=0;j<=bays;j++){
      const x=s*(inner+len*j)
      b.cub(g,x,9.946,1.364,.972,13.495,1.27,tile,M.mosaic)
      b.cub(g,x,9.994,2.013,.116,13.034,.055,0xbcbfbe,M.concrete)
    }
    endRooms(ctx,g,s,w)
    stairTower(ctx,g.sub(tower*s,0),s)
  }
  const span=2*(tower-3.312)
  b.cub(g,0,17.105,.913,span,1.871,1.933,tile,M.mosaic)
  b.cub(g,0,20.056,1.046,span+.042,1.414,2.105,0xd1d3ce,M.mosaic)
  curtain(b,g,0,17.919,.081,span-1.075,1.531,53,[1.111],0x4d5e6d,frame,.046)
  for(let j=-14;j<=14;j++)b.cub(g,j*(span-1.839)/28,18.662,.938,.176,1.498,1.729,0x7091ae,M.metal)
  const words='铁心跟党历练过硬本领　知识报国争当信息尖兵'
  for(let j=0;j<words.length;j++){
    if(j===10)continue
    castLetter(b,g,(j-10)*2.249,17.104,2.033,1.544,1.362,.123,words[j],red,0x793635,{size:56,bold:900})
  }
}

// Split the main block at the breezeway. Floor plates, gallery roofs and
// the bridges frame a real opening through to the next courtyard.
export function fieldHouse(ctx,f,w,d,top,core,tint,accent){
  for(let s of [-1,1]){
    const width=w/2-gap/2-s*offset,x=offset+s*(gap+width)/2
    hall(ctx,f.sub(x,0),width,d,top,'dorm',{color:tint,accent,core:core-x,skip:[1,2,3],rail:'steel',material:M.mosaic,flat:true})
  }
  fieldFacade(ctx,f,w,d)
}
