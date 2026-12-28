// Both faces share the same destination. The arrow is drawn as geometry in
// the reader's coordinate system, so a sign still works on a slanted road.
import {frame,clamp,dist} from './math.js'
import {place} from './details.js'
import {M} from './mesh.js'
import {trim,ink} from './architecture.js'

const navy=0x195076,steel=0x40515c,rail=0xb4bdbe,bronze=0xe4af48
function casing(b,f){
  b.cub(f,0,.085,0,.451,.257,.421,0x79776f,M.granite)
  b.cub(f,0,.222,0,.412,.036,.382,0xb6b3a6,M.granite)
  b.post(0,0,.235,.261,.176,steel,12,.176,M.metal)
  for(let s of [-1,1])for(let k of [-1,1])b.post(s*.113,k*.119,.243,.282,.02,rail,6,.019,M.metal)
  b.post(0,0,.255,.48,.121,steel,12,.108,M.metal)
  b.post(0,0,.471,1.771,.095,steel,14,.073,M.metal)
  for(const [y,r] of [[.467,.118],[.527,.102],[1.59,.082],[1.676,.093]]){
    b.post(0,0,y,y+.029,r,rail,14,r,M.metal)
  }
  // Terminate the supporting column inside the first panel. Concealed
  // fasteners in the gaps are thinner than the two recessed enamel faces.
  for(const [y,r] of [[1.723,.086],[2.13,.058],[2.537,.058]]){
    for(let s of [-1,1])b.cub(f,s*.055,y,0,r+.027,.097,.103,steel,M.metal)
  }
  for(const [y,h,w,title] of [[2.769,.444,2.24,true],[2.333,.377,2.2,false],[1.925,.377,2.2,false]]){
    const edge=title?navy:0x717f87
    b.cub(f,0,y,0,w,h,.153,edge,M.metal)
    b.cub(f,0,y,0,w-.053,h-.039,.17,title?0x155578:0xfaf3e4)
    for(let s of [-1,1]){
      b.cub(f,s*(w/2-.012),y,0,.023,h-.006,.179,rail,M.metal)
      for(let k of [-1,1]){
        const t=s*(w*.5-.049)
        b.rod([t,y+k*(h*.5-.047),-.091],[t,y+k*(h*.5-.047),.091],.012,rail,7,.012,M.metal)
      }
    }
  }
  b.cub(f,0,3.012,0,2.27,.047,.194,bronze,M.metal)
  b.cub(f,0,3.042,0,2.222,.015,.145,rail,M.metal)
  b.cub(f,0,1.725,0,2.155,.024,.17,steel,M.metal)
}

export function installDirectories(ctx){
  const {site}=ctx
  ctx.directories=[]
  for(const [x,z,a,title,...ids] of ctx.signposts){
    if(!site.valid(x,z,.25))continue
    const f=frame(x,z,a),h=site.floor(x,z)
    place(ctx,'guide-panel',f,h,casing,155)
    site.pole(x,z,.116,'light',h+3.06)
    ctx.directories.push({f,h,title,ids})
  }
}

const captions={teach1:'求是楼',teach3:'教学区',court1:'南网球场',peak:'登山步道',dorm20:'菊苑'}
export function signTargets(ctx,points,board){
  const origin=board.f()
  return board.ids.map(id=>{
    const dest=id==='food'?points.filter(p=>['south1','south2','south3','fourth'].includes(p.id))
      .sort((a,b)=>dist(a.pos,origin)-dist(b.pos,origin))[0]:points.find(p=>p.id===id)
    const name=captions[id]||dest.label
    let target=dest.pos
    // For a street, point to the nearest place to join it instead of a
    // single map pin hundreds of metres away from the north dormitories.
    if(id==='dingshan-east'){
      const [x,z]=origin
      for(const r of ctx.site.streets)if(r.name===name){
        for(let i=1;i<r.path.length;i++){
          const [u,v]=r.path[i-1],dx=r.path[i][0]-u,dz=r.path[i][1]-v
          const k=clamp(((x-u)*dx+(z-v)*dz)/(dx*dx+dz*dz||1))
          const pos=[u+dx*k,v+dz*k]
          if(dist(pos,origin)<dist(target,origin))target=pos
        }
      }
    }
    return {name,target}
  })
}

function arrow(b,f,y,target){
  const [x,z]=f.local(...target)
  const length=Math.hypot(x,z),u=x/length,v=-z/length,p=(t,w)=>{
    const [a,c]=f(.843+t*u+w*v,.099)
    return [a,y+t*v-w*u,c]
  }
  const [a,c]=f(.843,.084),[d,e]=f(.843,.096)
  b.rod([a,y,c],[d,y,e],.133,navy,24)
  b.quad(p(-.088,-.018),p(-.088,.018),p(.022,.018),p(.022,-.018),trim)
  b.tri(p(.012,-.071),p(.012,.071),p(.105,0),trim)
}

export function letterDirectories(ctx,points){
  const b=ctx.b
  b.near(155,()=>{
    for(const panel of ctx.directories){
      const {f,h,title}=panel,targets=signTargets(ctx,points,panel)
      for(const g of [f,f.sub(0,0,Math.PI)]){
        b.label(g,0,h+2.77,.091,Math.min(.322*title.length,2.013),.356,title,trim,{size:48})
        for(const [i,{name,target}] of targets.entries()){
          const y=h+2.333-i*.408
          b.label(g,-.168,y,.091,Math.min(.256*name.length,1.574),.304,name,ink,{size:43,bold:600})
          b.face(g,.61,y,.092,.009,.254,0x9dadad)
          arrow(b,g,y,target)
        }
      }
    }
  })
}
