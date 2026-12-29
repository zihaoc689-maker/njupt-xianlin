import {M} from './mesh.js'
import {place} from './details.js'
import {track as f,gate1,brick,terrace,east} from './track-plan.js'
import {E} from './east-plan.js'
import {rng,TAU} from './math.js'
import {courtBin,courtSeat} from './track-shelter.js'
import {windblown} from './roadside.js'

const violet=0x464571,yellow=0xe7af47,cap=0xb7ad8a
function station(b,g,low){
  const upright=(x,z,h)=>{
    b.post(x,z,-.16,h,.066,violet,9,.064,M.paint)
    b.post(x,z,h-.135,h-.063,.07,0x50527b,9,.07,M.metal)
    b.post(x,z,h-.007,h+.023,.072,cap,10,.064,M.metal)
    b.post(x,z,h+.023,h+.054,.063,yellow,9,.023,M.paint)
    b.post(x,z,-.098,.059,.098,0x555567,9,.08,M.metal)
  }
  const bar=(p,q,r=.024,c=yellow)=>b.rod(p,q,r,c,8,r,M.metal,false)
  if(low){
    for(const x of [-1.371,1.371])upright(x,0,1.034)
    bar([-1.381,.943,0],[1.381,.943,0],.029,0x787274)
    return
  }
  for(let s of [-1,1]){
    const z=s*.42
    for(const x of [-1.752,1.752]){
      upright(x,z,2.426)
      bar([x,.291,0],[x,.291,z],.026,0x373e68)
      bar([x,.657,0],[x,.657,z],.026,0x373e68)
    }
    for(let y of [2.131,2.352])bar([-1.745,y,z],[1.745,y,z],.03)
    for(let i=0;i<5;i++)bar([-1.493+i*.746,2.138,z],[-1.493+i*.746,2.343,z],.016)
  }
  for(let i=0;i<13;i++){
    const x=-1.626+i*.271
    bar([x,2.337,-.428],[x,2.337,.428],.0175)
  }
}
function workout(ctx){
  const {site,b}=ctx
  site.southCourtWalk.exercise=[]
  for(let j=0;j<3;j++){
    const low=j===2
    const line=E.sub(-101.53,[15.711,18.883,22.763][j])
    const count=low?10:8,step=low?3.062:3.925
    for(let i=0;i<count;i++){
      const q=line.sub(-step*(i+.5),0),h=site.floor(...q())
      place(ctx,low?'track:stretch':'track:monkey-bars',q,h,(b,g)=>station(b,g,low),133)
      site.southCourtWalk.exercise.push(q)
      if(!low)site.block(...q(),3.59,.929,q.a,'canopy',h+2.49,h+2.1)
      for(let s of [-1,1]){
        const u=(low?1.371:1.752)*s
        site.block(...q(u,0),.145,low?.145:.967,q.a,'rail',h+(low?1.098:2.492))
        // The white concrete sockets meet the ground even on the last bay.
        for(let v of low?[0]:[-.42,.42]){
          const y=site.floor(...q(u,v))
          b.cub(q,u,y-.083,v,.227,.19,.224,0x878377,M.concrete)
          if(Math.abs(y-h)>.082)b.post(...q(u,v),Math.min(y,h)-.05,Math.max(y,h)+.14,.067,violet,9,.067,M.paint)
        }
      }
      if(low)site.block(...q(),2.762,.058,q.a,'rail',h+.986)
    }
  }
}
function posters(b,g){
  const uv=b.atlas.draw('track:handbills',534,257,(c,w,h)=>{
    const r=rng(41512)
    c.fillStyle='#b9b2a8';c.fillRect(0,0,w,h)
    for(let j=0;j<700;j++){
      const x=r(1,w),y=r(0,h)
      c.fillStyle=['#928e8b','#d5cfbe','#847e77','#d9d8c8'][j%4]
      c.fillRect(x,y,r(2,16),r(1,8))
      if(j%5===0)c.fillRect(x,y,1.4,r(4,22))
    }
    const signs=[
      ['#574675','#f5ece0',['留 学','英 港 新','硕 士']],
      ['#733433','#feeacc',['考 研','英语  数学','四六级  培训']],
      ['#b44833','#ffe1ce',['中政公考','公务员考试','事业单位']],
      ['#ecc247','#432f20',['朗阁','雅思 托福','GRE GMAT','四六级 考研','小语种  留学']]
    ]
    for(const [i,[bg,ink,rows]] of signs.entries()){
      c.save();c.translate(70+i*132,23+r(-4,4));c.rotate(r(-.022,.022));c.textAlign='center'
      c.fillStyle=bg;c.fillRect(-65,0,129,172)
      c.fillStyle=ink
      for(const [k,label] of rows.entries()){
        c.font='bold '+(k===0?27:k===1?23:18)+'px Microsoft YaHei'
        c.fillText(label,0,36+25*k,124)
      }
      for(let j=0;j<3;j++)c.fillRect(-49,i===3?148+4*j:111+7*j,87-j*5,1.7)
      if(i!==3){
        c.fillRect(-12,136,24,24);c.fillStyle=bg
        for(let k=0;k<63;k++)c.fillRect(r(-11,9),r(137,158),2.5,2.5)
      }
      c.restore()
    }
  })
  for(let s of [-1,1]){
    b.post(1.524*s,0,-.23,2.754,.041,0x634b44,9,.042,M.metal)
    b.ball(1.524*s,2.784,0,.064,.071,.064,cap,9,5,M.metal)
  }
  b.cub(g,0,1.856,0,3.014,1.496,.054,0x98918b,M.metal)
  b.face(g,0,1.856,.031,3.008,1.488,0xffffff,M.sign,1,1,uv)
  for(let h of [1.152,2.544])b.cub(g,0,h,-.04,3.096,.047,.036,0x625650,M.metal)
}
function cabinet(b,g){
  b.box(0,.946,0,.946,1.86,.342,0xb13536,0,M.paint)
  for(let s of [-1,1]){
    b.cub(g,s*.221,.993,.184,.417,1.554,.036,0xd75147,M.paint)
    b.cub(g,s*.217,1.453,.205,.244,.288,.011,0x573c3b,M.glass)
    for(let j=0;j<7;j++)b.cub(g,s*.217,.347+j*.043,.206,.297,.018,.016,0x883f41)
    b.cub(g,s*.072,.982,.213,.031,.142,.034,0xbbb8ac,M.metal)
  }
  b.cub(g,0,1.906,0,.974,.067,.413,0xcb4643,M.panel)
}

export function trackTraining(ctx){
  const {site}=ctx
  workout(ctx)
  const g=f.sub(47.635,-119.44,Math.PI/2)
  place(ctx,'track:notice-board',g,site.floor(...g()),posters,133)
  site.block(...g(),3.142,.12,g.a,'prop',site.floor(...g())+2.85)
  const r=rng(67111)
  for(let i=0;i<156;i++){
    const p=g.sub(r(-5.1,2.7),r(-2.485,.707),r(0,TAU))
    windblown(ctx,p,site.floor(...p())+.019,i,r(.869,1.569))
  }
  // Front bays in the tennis enclosure, outside the actual run-off.
  for(let j=0;j<5;j++){
    const p=f.sub(east+.421+j*15.32,gate1-2.98,Math.PI/2)
    courtSeat(ctx,p.sub(0,.22),terrace+.008,false,{courtSide:true})
    courtBin(ctx,p.sub(2.518,0),terrace+.008)
  }
  for(let j=0;j<2;j++){
    const t=f.sub(east+.646+j*1.33,-59.664)
    place(ctx,'track:red-cabinet',t,brick,cabinet,98)
    site.block(...t(),.975,.412,t.a,'prop',1.979)
  }
}
