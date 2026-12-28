import {M} from './mesh.js'
import {TAU} from './math.js'
import {place} from './details.js'
import {plantPot} from './interior.js'
import {poster} from './playbill.js'
import {sweep} from './spline.js'

const cherry=0xb41827,ruby=0xe22332,black=0x282934,oak=0xbe824f,wood=0x985134
const aluminium=0xb3ac9e,linen=0xf5e7d5,cream=0xe2d0b7,ivory=0xfff9df
const at=(f,x,y,z)=>{const [a,b]=f(x,z);return[a,y,b]}

// Rounded upholstery over a dark moulded seat shell. Both cushions have
// softly rolled edges, with the back raked away from the stage.
function upholstery(b,rows,col){
  let before
  for(const [y,w,z,d] of rows){
    const ring=[]
    for(let j=0;j<=20;j++){
      const a=TAU*j/20,s=Math.sin(a),c=Math.cos(a)
      const edge=n=>Math.sign(n)*Math.pow(Math.abs(n),.51)
      ring.push([edge(s)*w,y,z+edge(c)*d])
      if(j&&before)b.quad(before[j-1],before[j],ring[j],ring[j-1],col,M.canvas)
    }
    before=ring
  }
}
function chair(b){
  b.box(0,.281,.025,.56,.099,.151,black,0,M.metal)
  for(let s of [-1,1]){
    b.box(s*.274,.054,.027,.082,.091,.492,black,0,M.metal)
    b.box(s*.276,.338,.081,.054,.581,.198,black,0,M.metal)
    b.box(s*.273,.427,-.009,.047,.374,.467,cherry,0,M.canvas)
    b.box(s*.271,.634,-.027,.077,.047,.516,0x633533,0,M.wood)
  }
  upholstery(b,[[.355,.185,-.042,.146],[.377,.233,-.042,.231],[.437,.235,-.046,.246],[.474,.206,-.046,.206],[.493,.009,-.04,.009]],ruby)
  upholstery(b,[[.311,.203,.187,.013],[.4,.247,.187,.063],[.832,.251,.27,.056],[.945,.224,.285,.052],[.977,.19,.285,.043],[.991,.04,.285,.017]],black)
  upholstery(b,[[.42,.205,.125,.064],[.55,.246,.12,.071],[.902,.254,.209,.077],[.986,.234,.229,.061],[1.013,.186,.241,.033],[1.019,.017,.241,.006]],ruby)
  b.box(0,.862,.339,.17,.093,.014,0x2e5070,0,M.metal)
  for(let j of [-1,1])b.box(.053*j,.866,.352,.025,.023,.01,aluminium,0,M.panel)
}
function downlight(b){
  b.post(0,0,-.093,.094,.127,0x8e847c,14,.141,M.metal)
  b.post(0,0,-.106,-.092,.099,ivory,14,.099,M.light)
}
function air(b){
  b.post(0,0,-.073,.071,.281,0xb6ac9c,16,.292,M.metal)
  for(let i=0;i<4;i++)b.post(0,0,-.085-.013*i,-.067-.013*i,.249-.054*i,i%2?0xdfdad1:0x7a746d,16,.247-.054*i,M.panel)
}
function ceiling(ctx,f){
  const {b}=ctx
  // Four curved white acoustic reflectors overlap at recessed, dark joints.
  const y=(u,v)=>11.664-u*u*.0079+.158*Math.sin(v*.421)
  for(let j=0;j<4;j++){
    const v=-8.51-6.04*j
    for(let k=-9;k<9;k++){
      const u=k*1.556,end=u+1.556,d=5.94
      const a=at(f,u,y(u,v),v),q=at(f,end,y(end,v),v),p=at(f,end,y(end,v-d)-.41,v-d),e=at(f,u,y(u,v-d)-.41,v-d)
      b.quad(a,q,p,e,linen,M.slate,[0,0,1.556,0,1.556,d,0,d])
      b.quad(a,q,at(f,end,y(end,v)+.69,v),at(f,u,y(u,v)+.69,v),cream,M.panel)
      b.rod(p,e,.073,0xffe4ae,6,.073,M.light)
      for(let i=0;i<3;i++){
        const x=u+.779,z=v-.89-i*2.076,t=(v-z)/d
        const h=y(x,v)*(1-t)+(y(x,v-d)-.41)*t
        if((k+1)%3===0&&i!==1)place(ctx,'hall-down',f.sub(x,z),h,downlight,58,1,1,1,false)
        if(k%4===0&&i===1)place(ctx,'hall-air',f.sub(x,z),h,air,58,1,1,1,false)
      }
    }
  }
  for(let s of [-1,1])for(let j=0;j<7;j++){
    const v=-10.283-j*3.685
    b.cub(f,s*13.898,5.736,v,.183,11.642,3.69,oak,M.wood)
    b.cub(f,s*13.78,5.792,v+1.693,.366,11.628,.57,linen,M.panel)
    b.cub(f,s*13.614,5.792,v+1.398,.064,11.372,.061,aluminium,M.metal)
    b.cub(f,s*13.72,.803,v,.374,1.585,3.688,wood,M.wood)
    if(j%2===1){
      b.cub(f,s*13.626,4.661,v,.397,.887,.569,0x59453c,M.metal)
      for(const k of [-1,1])b.cub(f,s*13.603,4.66+k*.448,v,.421,.114,.576,0xffe8a3,M.light)
    }
  }
  b.cub(f,0,12.285,-19.4,27.94,.519,21.883,black,M.panel)
}
function lobby(ctx,f){
  const {b,site}=ctx
  b.cub(f,0,.731,-5.886,17.18,1.589,11.825,cream,M.tile)
  site.platform(...f(0,-5.886),17.146,11.831,f.a,1.526)
  b.cub(f,0,5.847,-4.23,17.2,.257,8.546,linen,M.panel)
  site.block(...f(0,-4.231),17.192,8.568,f.a,'ceiling',12.58,5.697)
  for(let j=-3;j<=3;j++)for(let k=0;k<3;k++)place(ctx,'hall-down',f.sub(2.291*j,-1.18-2.827*k),5.682,downlight,58,1,1,1,false)
  for(let s of [-1,1]){
    b.cub(f,s*8.444,3.625,-4.007,.247,4.234,8.321,oak,M.wood)
    b.cub(f,s*8.319,1.735,-4.007,.127,.389,8.284,black,M.panel)
    plantPot(ctx,f.sub(7.351*s,-6.936),1.526)
    for(let j=0;j<2;j++)poster(b,f,(3.917+1.978*j)*s,3.37,-7.912,(s<0?0:2)+j,1.118)
    for(let j=0;j<7;j++)b.cub(f,s*(6.873+.205*j),3.671,-7.952,.093,4.191,.292,0xc88b57,M.wood)
    b.cub(f,5.624*s,1.673,-7.905,5.463,.276,.198,0x68402d,M.wood)
    b.cub(f,s*2.286,2.873,-6.621,.079,.703,.105,0xb6a896,M.metal)
    for(let h of [2.461,3.936])b.cub(f,s*2.241,h,-7.451,.067,.049,1.468,0xc5a068,M.metal)
    // The trimmed open doors face each other on the short entrance passage.
    b.cub(f,s*2.816,3.116,-.031,.136,3.169,.292,black,M.metal)
    ctx.clear.cub(f,s*2.725,3.061,-.814,.071,2.984,1.46,0x7095a3,M.clear)
    for(let y of [1.602,2.671,4.539])b.cub(f,s*2.72,y,-.818,.137,.089,1.518,aluminium,M.metal)
    b.cub(f,s*2.72,3.112,-1.53,.137,3.167,.083,black,M.metal)
    b.cub(f,s*2.61,2.865,-1.352,.069,.681,.07,aluminium,M.metal)
    b.cub(f,s*8.284,6.062,-8.231,11.46,12.047,.411,0xbb7b46,M.wood)
    site.block(...f(s*8.284,-8.231),11.46,.411,f.a,'wall',12.047)
    b.cub(f,s*2.546,3.053,-8.219,.203,3.135,.751,0x604236,M.wood)
    b.cub(f,s*2.33,3.06,-7.331,.071,3.045,1.743,wood,M.wood)
    b.cub(f,s*2.193,2.877,-6.673,.08,.589,.044,aluminium,M.metal)
    site.block(...f(s*2.342,-7.532),.172,1.989,f.a,'wall',5.023)
    const back=f.sub(0,-8.52,Math.PI)
    b.cub(back,s*5.494,3.163,.034,2.411,3.268,.133,0x7c4f33,M.wood)
    for(let k of [-1,1])b.cub(back,s*5.494+k*.151,2.933,.192,.039,.747,.066,aluminium,M.metal)
    b.cub(back,s*5.494,5.152,.161,.86,.43,.081,0x286347,M.panel)
    b.label(back,s*5.494,5.151,.218,.736,.299,'EXIT',0xdeffdf,{size:32})
    b.cub(back,s*9.48,5.822,.134,1.687,9.383,.49,linen,M.clad)
  }
  b.cub(f,0,5.015,-.094,5.73,.659,.58,black,M.panel)
  b.label(f,0,5.019,.24,2.311,.432,'观 众 厅',ivory,{size:49})
  b.cub(f,0,8.416,-8.227,5.162,7.867,.601,oak,M.wood)
  site.block(...f(0,-8.237),5.231,.624,f.a,'ceiling',12.23,4.468)
  b.cub(f,0,4.92,-7.851,3.812,.758,.168,black,M.panel)
  b.label(f,0,4.941,-7.756,2.685,.412,'观 众 厅',ivory,{size:49})
  const back=f.sub(0,-8.685,Math.PI)
  b.cub(back,0,7.054,.091,8.07,1.643,.398,black,M.metal)
  b.face(back,0,7.062,.315,7.716,1.386,0x1b3345,M.screen,6,1)
  for(const y of [6.141,7.906])b.cub(back,0,y,.186,8.137,.141,.489,aluminium,M.metal)
  b.cub(back,0,4.967,.076,1.661,.389,.141,0x21684e,M.panel)
  b.label(back,0,4.97,.173,1.457,.289,'安全出口',ivory,{size:32})
}

function presentation(ctx,f){
  const {b,site}=ctx,stage=f.sub(0,-35.384)
  b.cub(stage,0,.377,0,27.951,.958,8.978,wood,M.wood)
  b.cub(stage,0,.837,4.363,27.982,.147,.373,oak,M.wood)
  site.platform(...stage(),27.951,8.978,f.a,.875)
  b.cub(stage,0,.319,4.714,28,.433,.419,oak,M.wood)
  site.platform(...stage(0,4.714),28,.42,f.a,.541)
  b.cub(stage,0,5.452,-4.271,28.042,10.731,.53,0x300f20,M.canvas)
  b.cub(stage,0,5.539,-3.907,17.524,8.17,.258,0x16192a,M.panel)
  b.cub(stage,0,9.882,.37,27.949,4.554,1.813,0x28181d,M.matte)
  for(let i=-43;i<=43;i++){
    b.post(...stage(i*.291,1.331),7.588+.154*Math.cos(.47*i),9.767,.193,i%2?0x791726:0x9d172a,8,.163,M.canvas)
  }
  b.cub(stage,0,9.61,1.565,25.433,.263,.137,0x3b1e27,M.panel)
  b.cub(stage,0,7.42,1.217,24.617,.152,.32,black,M.metal)
  for(let s of [-1,1]){
    const x=s*10.281
    b.cub(stage,x,4.463,1.137,2.932,7.844,.623,0x361725,M.canvas)
    site.block(...stage(x,1.14),2.953,.753,f.a,'wall',9.363)
    for(let k=-7;k<=7;k++)b.post(...stage(x+k*.19,1.459),.885,8.789,.149,k%2?cherry:0x801523,10,.183,M.canvas)
    b.cub(stage,s*12.643,5.718,.811,2.612,11.362,2.268,black,M.matte)
    site.block(...stage(s*12.643,.828),2.612,2.261,f.a,'wall',11.35)
    for(let i=0;i<5;i++){
      const p=stage.sub(s*11.96,2.108+i*.059)
      b.cub(p,0,8.834-i*.412,0,.84,.388,.767,black,M.metal)
      b.cub(p,0,8.834-i*.412,.397,.763,.341,.041,0x141927,M.soffit)
    }
    const speaker=stage.sub(s*7.363,3.79,s*.291)
    b.cub(speaker,0,1.083,0,.911,.437,.483,black,M.slate)
    b.cub(speaker,0,1.095,.246,.833,.375,.049,0x17191c,M.soffit)
    site.block(...speaker(),.93,.54,speaker.a,'prop',1.37)
    for(let x of [1.94,4.669,7.412]){
      const q=stage.sub(s*x,2.081)
      b.cub(q,0,7.721,0,.389,.582,.644,black,M.metal)
      site.lights.push({x:q.x,z:q.z,y:7.603,r:2.64})
      b.rod(at(q,0,7.732,.27),at(q,0,7.632,.417),.148,0xffddb9,12,.149,M.light)
    }
  }
  // A lit screen set several metres behind the proscenium.
  const uv=b.atlas.draw('youth-stage',659,287,(c,w,h)=>{
    const fill=c.createLinearGradient(0,0,w,h)
    fill.addColorStop(0,'#102840');fill.addColorStop(1,'#215677')
    c.fillStyle=fill;c.fillRect(0,0,w,h)
    for(let j=0;j<36;j++){
      c.strokeStyle=j%3?'#4ab6c959':'#f3c0769d'
      c.beginPath();c.moveTo(0,214+j*1.77)
      c.bezierCurveTo(142+j*4,67+j*5,432,413-j*1.12,669,158+j*3.199);c.stroke()
    }
    c.textAlign='center';c.fillStyle='#e3c37e';c.font='500 15px Georgia, serif'
    c.fillText('N J U P T     /     X I A N L I N',w/2,69)
    c.font='600 57px STKaiti,KaiTi,serif';c.fillStyle='#fff5e7';c.fillText('青 春 剧 场',w/2,151)
    c.font='400 18px Microsoft YaHei,sans-serif';c.fillStyle='#d7efff'
    c.fillText('南 京 邮 电 大 学',w/2,196)
  })
  b.face(stage,0,4.569,-3.763,16.284,6.039,0xffffff,M.sign,1,1,uv)
  const podium=stage.sub(-5.813,2.172,.063)
  b.cub(podium,0,.983,0,1.332,.234,.825,0x593325,M.wood)
  b.cub(podium,0,1.521,0,.981,1.148,.624,0x94442e,M.wood)
  b.cub(podium,0,2.067,0,1.254,.132,.817,0x733622,M.wood)
  b.label(podium,0,1.696,.327,.733,.157,'NJUPT',0xf3dd99,{font:'Georgia',size:32})
  site.block(...podium(),1.353,.846,podium.a,'prop',2.37)
  for(let s of [-1,1]){
    const v=[at(podium,s*.31,2.087,.241),at(podium,s*.307,2.322,.22),at(podium,s*.182,2.438,-.06)]
    sweep(b,v,[.017,.013,.019],black,M.metal,6)
    b.ball(...v[2],.021,.023,.048,black,6,4)
  }
}

export function audience(ctx,f){
  const {b,site}=ctx
  site.rooms.push(site.reserve(...f(0,-19.936),27.992,39.885,f.a))
  lobby(ctx,f)
  b.near(87,()=>{
    ceiling(ctx,f)
    presentation(ctx,f)
    const rows=14,run=1.191,rise=.091
    // Downhill from the foyer towards the stage. Four banks leave three
    // continuous aisles, with a transverse passage in front of the stage.
    b.cub(f,0,.691,-10.111,28,1.669,3.455,cream,M.tile)
    site.platform(...f(0,-10.111),28,3.455,f.a,1.525)
    for(let i=0;i<rows;i++){
      const z=-11.832-(i+.5)*run,y=1.526-(i+1)*rise
      b.cub(f,0,y*.5-.054,z,28,y+.108,run+.009,0xe0cdb3,M.tile)
      site.platform(...f(0,z),28,run+.009,f.a,y)
      b.cub(f,0,y-.032,z-run*.5,27.994,.06,.043,0xa57f57,M.metal)
      for(let s of [-1,1]){
        for(let dx of [.743,6.739,7.736,12.978]){
          b.cub(f,dx*s,y+.004,z-run*.414,.16,.019,.098,0xffdc9a,M.light)
        }
        for(let bank of [0,1]){
          const n=bank?7:8,width=n*.631,x=(bank?10.347:3.811)*s
          const row=f.sub(x,z,s*(bank?.069:.032))
          site.block(...row(),width-.054,.575,row.a,'chair',y+1.04)
          for(let j=0;j<n;j++){
            const q=row.sub((j+.5-n*.5)*.631,0)
            place(ctx,'theatre-seat',q,y,chair,49,1,1,1,false)
            ctx.seats.push({x:q.x,z:q.z,y:y+.044,a:row.a+Math.PI,inside:true,theatre:true})
          }
        }
      }
    }
    b.cub(f,0,.059,-29.927,28,.377,2.904,cream,M.tile)
    site.platform(...f(0,-29.927),28,2.917,f.a,.252)
    for(let i=-1;i<=1;i++)for(let k=0;k<5;k++){
      const [x,z]=f(i*7.8,-5.31-7.553*k)
      site.lights.push({x,z,r:9.774})
    }
  })
}
