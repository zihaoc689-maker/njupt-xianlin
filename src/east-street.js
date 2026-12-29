import {M} from './mesh.js'
import {place} from './details.js'
import {rng,TAU} from './math.js'
import {E} from './east-plan.js'
import {steel,iron,blue,point,notice,utilityCover} from './east-props.js'
import {arrow,diamond,studs,stripe,speedPad} from './road-marks.js'
import {routeLamp} from './route-light.js'
import {trackStreet} from './track-street.js'
import {eastVerge} from './east-verge.js'
import {crossing} from './wayfinding.js'
import {sharedCycle} from './shared-cycles.js'
import {electricBike} from './electric-bike.js'

function trafficSign(ctx){
  const {b,site}=ctx
  const h=E.sub(-2.568,-5.842)
  b.post(...h(),.081,2.47,.041,0x684a38,9,.036,M.metal)
  b.cub(h,0,2.446,0,1.458,.432,.061,0x204784,M.paint)
  b.cub(h,0,2.688,0,1.479,.033,.094,steel,M.metal)
  for(let s of [-1,1]){
    const g=h.sub(0,0,s<0?Math.PI:0)
    b.label(g,0,2.457,.041,1.086,.312,'战邮路',0xf4f4eb,{size:43,space:.54})
  }
  b.cub(h,.112,2.003,0,.102,.248,.061,steel,M.metal)
  site.pole(...h(),.067,'light',2.743)
  const pole=E.sub(-6.384,-5.873,-.379)
  for(let i=0;i<12;i++)b.post(...pole(),i*.245+.082,(i+1)*.245+.082,.046,i%2?0xf4f2de:0xae2934,9,.045,M.paint)
  for(let i=0;i<2;i++){
    const y=2.266+i*.819
    b.rod(point(pole,0,y,-.055),point(pole,0,y,.041),.412,0x8f9594,28,.412,M.metal)
    const uv=b.atlas.draw('east:limit'+i,123,123,c=>{
      c.fillStyle='#b2182b';c.beginPath();c.arc(61.5,61.5,61,0,TAU);c.fill()
      c.fillStyle='#f3f0ea';c.beginPath();c.arc(61.5,61.5,48.5,0,TAU);c.fill()
      c.fillStyle='#181c20'
      if(!i){
        c.font='900 63px Arial';c.textAlign='center';c.fillText('30',61,83,78);return
      }
      c.lineWidth=4;c.strokeStyle='#121a22';c.beginPath()
      c.moveTo(26,40);c.lineTo(26,76);c.lineTo(48,63);c.lineTo(85,63);c.arc(85,55,8,Math.PI/2,-Math.PI/2,true)
      c.lineTo(71,47);c.lineTo(71,70);c.arc(56,70,14,0,Math.PI)
      c.lineTo(42,57);c.lineTo(69,57);c.moveTo(26,40);c.lineTo(46,56);c.stroke()
      c.lineWidth=10;c.strokeStyle='#b2182b';c.beginPath();c.moveTo(19,19);c.lineTo(105,105);c.stroke()
    })
    b.face(pole,0,y,.056,.821,.821,0xffffff,M.sign,1,1,uv)
  }
  site.pole(...pole(),.065,'light',3.51)
  const cross=E.sub(-25.976,-5.863,Math.PI/2)
  place(ctx,'east:crossing',cross,.088,crossing,132)
  site.pole(...cross(),.071,'light',3.298)
}

function paints(ctx){
  const {site,b}=ctx
  for(let [a,d] of [[-80.1,-64.179],[-59.11,-52.272],[-43.719,-31.932],[-27.114,-21.598],[-16.29,14.88],[39.47,44.471]])
    stripe(b,E(a,0),E(d,0),.127,0xe9c45c)
  for(let [x,z] of [[-4.228,-2.681],[-40.871,2.78]])diamond(b,E.sub(x,z))
  for(let [x,z,s] of [[19.144,-2.529,1],[14.923,2.491,0],[25.677,2.609,0],[40.693,-2.477,1]])
    arrow(b,E.sub(x,z,s*Math.PI),3.957)
  for(let x of [-10.417,13.479])studs(b,E.sub(x,0),10.316)
  for(let s of [-1,1]){
    for(let j=0;j<8;j++){
      const f=E.sub(s<0?36.129:23.413,s*(.482+j*.519))
      place(ctx,'traffic-cushion',f,0,speedPad,96,1,1,.519,false)
    }
  }
  for(let [u,v] of [[6.679,.82],[-14.225,3.964],[18.664,1.276]])utilityCover(ctx,E.sub(u,v),.003,1.046)
  for(let u of [-7.937,-4.564,-1.263]){
    const g=E.sub(u,-5.116)
    place(ctx,'east:cone',g,.006,(b,f)=>{
      b.box(0,.029,0,.312,.061,.312,0x282a2b)
      for(let j=0;j<7;j++)b.post(0,0,.046+j*.091,.137+j*.091,.141-.016*j,j%2?0xdfd695:0x353737,12,.125-.016*j,M.paint)
    },87)
    site.eastGate.kerb.push(site.pole(...g(),.143,'prop',.71))
  }
  for(let [x,z] of [[-.543,5.134],[.122,5.139],[6.915,5.13],[7.553,5.139],[10.841,5.121],[11.467,5.129]]){
    const g=E.sub(x,z)
    place(ctx,'east:granite-ball',g,.002,b=>{
      b.post(0,0,0,.081,.276,0x878680,20,.271,M.granite)
      b.post(0,0,.081,.152,.244,0xa1a09b,20,.196,M.granite)
      b.ball(0,.35,0,.274,.269,.274,0xb2b0a8,20,12,M.granite)
    },99)
    site.eastGate.kerb.push(site.pole(...g(),.278,'prop',.634))
  }
  for(let [x,z] of [[-1.436,5.298],[8.608,5.297],[-13.626,-5.255],[23.876,-5.277]]){
    const g=E.sub(x,z)
    b.floor(g.x,.021,g.z,1.116,.348,0x534f47,E.a,M.drain,[0,0,1,0,1,1,0,1])
    b.near(41,()=>{
      for(let k=-10;k<=10;k++)b.cub(g,k*.052,.026,0,.028,.012,.321,0x81807a,M.metal)
    })
  }
}

function bicycles(ctx){
  const {site}=ctx
  const r=rng(294)
  for(const [j,x] of [-9.373,-10.762,-11.857,-12.931,-14.159,-15.112,-16.345,-17.447].entries()){
    const g=E.sub(x,4.566+r(-.04,.031),r(.24,.479))
    sharedCycle(ctx,g,.002,.973,[1,0,0,1,3,1,3,0][j])
    site.eastGate.kerb.push(site.block(...g(),.478,1.62,g.a,'prop',1.237))
  }
  for(let i=0;i<5;i++){
    const g=E.sub(4.118+i*.864,-10.342,-.53+r(-.119,.228))
    electricBike(ctx,g,-.112,i%3,.941,i%2,1)
  }
  for(let i=0;i<7;i++){
    const g=E.sub(-24.124-i*.941,-9.196,.279+r(-.241,.146))
    if(i%3)electricBike(ctx,g,.011,i%3,.96,i%2)
    else {
      sharedCycle(ctx,g,.009,1,3)
      site.block(...g(),.51,1.622,g.a,'prop',1.2)
    }
  }
}
export function zhanyouStreet(ctx){
  trafficSign(ctx)
  paints(ctx)
  bicycles(ctx)
  eastVerge(ctx)
  noticeBoards(ctx)
  avenueLamps(ctx)
  waste(ctx)
  trackStreet(ctx)
}


function noticeBoards(ctx){
  const {site,b}=ctx
  for(let i=0;i<3;i++){
    const f=E.sub(-38.726+3.242*i,-9.456)
    for(let s of [-1,1]){
      b.cub(f,1.476*s,1.102,0,.116,2.296,.121,0x154486,M.metal)
      b.cub(f,1.477*s,.107,0,.246,.149,.407,0x817e71,M.concrete)
    }
    b.cub(f,0,1.612,0,3.056,1.269,.093,0x194989,M.paint)
    for(const sign of [-1,1]){
      const g=f.sub(0,0,sign<0?Math.PI:0)
      b.cub(g,0,1.622,.062,2.852,1.091,.038,0xe7e5d9,M.panel)
      b.cub(g,0,2.035,.087,2.829,.021,.018,0xb54438)
      const title=['文明校园','校园安全','平安出行'][i]
      b.label(g,0,1.941,.103,1.286,.164,title,0xa62b2b,{size:26,space:.32})
      for(let j=-2;j<=2;j++)notice(b,g,j*.531,1.469,.095,.477,.612,(j+i+4)%4===2?2:3)
    }
    site.block(...f(),3.071,.135,f.a,'prop',2.241)
  }
}
function waste(ctx){
  const {b,site}=ctx,g=E.sub(5.393,-5.941)
  const base=site.floor(...g())
  b.cub(g,0,base+.08,0,1.419,.12,.546,0x434745,M.metal)
  b.cub(g,0,base+.559,0,1.404,.901,.506,iron,M.metal)
  b.cub(g,0,base+1.051,0,1.441,.078,.574,0x5b5e59,M.metal)
  for(let i=0;i<3;i++){
    const x=(i-1)*.45
    b.cub(g,x,base+.457,.254,.408,.648,.029,[0x555853,0xa33242,0x295784][i],M.paint)
    b.cub(g,x,base+.898,.254,.37,.147,.037,0x141b20)
    b.cub(g,x,base+.747,.281,.153,.031,.013,steel,M.metal)
    b.label(g,x,base+.55,.278,.269,.082,['其他垃圾','有害垃圾','可回收物'][i],0xf1efe1,{size:17})
  }
  site.block(...g(),1.431,.566,g.a,'prop',base+1.08)
  const f=E.sub(6.934,-5.953,.118)
  b.cub(f,0,base+.522,0,.598,.982,.547,0xb63648,M.paint)
  b.cub(f,0,base+1.034,0,.668,.095,.638,0xca3c48,M.paint)
  b.cub(f,0,base+1.112,-.189,.443,.081,.037,0x972639,M.paint)
  notice(b,f,0,base+.626,.281,.262,.431,1)
  for(let s of [-1,1])b.rod(point(f,s*.312,base+.091,-.164),point(f,s*.35,base+.091,-.164),.094,0x282828,10)
  site.block(...f(),.611,.552,f.a,'prop',base+1.11)
}
function avenueLamps(ctx){
  const {site,b}=ctx
  for(let [x,z] of [[-12.61,5.943],[-37.258,5.953],[-76.634,5.914],[-101.836,5.932],[-127.033,5.92],[-147.66,5.961],[-91.172,-5.983],[-120.58,-5.944],[-55.582,-5.943],
    [-23.456,-5.957],[10.528,-5.922],[25.479,5.92]]){
    const g=E.sub(x,z),y=site.floor(...g())
    routeLamp(ctx,g,Math.sign(z),y)
    if(x!==-12.61&&x!==25.479&&x!==-37.258)continue
    const p=(d,h)=>point(g,0,y+h,-d)
    b.rod(p(0,4.798),p(2.726,4.798),.037,steel,9,.033,M.metal)
    b.rod(p(0,4.248),p(1.867,4.782),.018,steel,7)
    b.rod(p(2.49,4.783),p(2.49,4.523),.023,steel,7)
    b.post(...g(0,-2.49),y+4.428,y+4.571,.137,0xdedcd1,14,.091,M.metal)
    b.ball(...p(2.49,4.43),.115,.146,.115,0x313539,13,7,M.pane)
  }
}
