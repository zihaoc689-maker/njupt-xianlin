import {M} from './mesh.js'
import {middle,dist,pt} from './math.js'
import {eastWallStart} from './east-plan.js'
import {place} from './details.js'

// These are also the only streets that run to the limit of the playable site.
const openings=[
  [1180,3160,72,'南门'],[633,812,24,'鼎峰路'],[663,2089,21,'西门'],
  [1834,1320,22,'战邮路'],[1731,2729,13,'文鼎路'],[696,2995,12,'文鼎路']
].map(([u,v,r,name])=>[...pt(u,v),r,name])
export function atGate(x,z,road){
  return openings.some(([u,v,r,name])=>(!road||road.name===name)&&(x-u)**2+(z-v)**2<r*r)
}

const stone=0xefd8af,edge=0xf7e5c4,iron=0x242d34
function pier(b,f){
  b.cub(f,0,.206,0,.536,.821,.561,0xd8c39f,M.limestone)
  b.cub(f,0,.615,0,.568,.041,.595,edge,M.granite)
  b.cub(f,0,1.374,0,.496,1.49,.52,stone,M.wall)
  b.cub(f,0,2.119,0,.558,.048,.581,edge,M.granite)
  b.cub(f,0,2.259,0,.541,.238,.566,stone,M.wall)
  b.cub(f,0,2.386,0,.489,.022,.508,edge,M.granite)
  for(let dir of [-1,1])for(let s of [-1,1]){
    b.cub(f,dir*.145,1.375,s*.263,.024,1.475,.015,edge)
    b.cub(f,dir*.16,1.375,s*.261,.009,1.475,.012,0xb49a77)
  }
}
function parapet(b,f){
  // V-shaped stone coping follows the lower rail between piers.
  b.cub(f,0,-.051,0,4.8,.306,.377,0x96918a,M.rock)
  b.cub(f,0,.095,0,4.8,.062,.335,0xc4b292,M.granite)
  for(const side of [-1,1]){
    const x=side*2.378
    for(const [z,c,lower,h1,h2] of [[.139,stone,.118,.264,.547],[.16,edge,.262,.315,.598]]){
      const y=lower===.118?lower:.543
      const a=[0,lower,z],d=[0,h1,z],q=[x,y,z],r=[x,h2,z]
      const mirror=([u,v,w])=>[u,v,-w]
      b.quad(a,q,r,d,c,M.wall)
      b.quad(mirror(q),mirror(a),mirror(d),mirror(r),c,M.wall)
      b.quad(d,r,mirror(r),mirror(d),c,M.wall)
      if(lower>.12)b.quad(a,mirror(a),mirror(q),q,0xcab895,M.wall)
    }
    b.rod([0,.421,0],[x,.697,0],.034,iron,6,.034,M.metal)
  }
  b.cub(f,0,2.013,0,4.618,.064,.07,iron,M.metal)
}
function rails(b,f){
  for(let j=-13;j<=13;j++){
    const h=.414+.0183*Math.abs(j)
    const foot=j%7===0?.113:0
    b.cub(f,j*.156,(2.01+h-foot)*.5,0,j%7?.031:.047,2.01-h+foot,.039,iron,M.metal)
    if(foot)b.cub(f,j*.156,h-.083,0,.072,.044,.069,iron,M.metal)
  }
  for(let side of [-1,1])for(const y of [.657,2.012])
    b.cub(f,side*2.129,y,0,.131,.095,.096,0x303943,M.metal)
}
export function campusWall(ctx){
  const {site}=ctx,p=site.limits,pillars=new Set()
  for(let i=0;i<p.length;i++){
    const a=p[i],c=p[(i+1)%p.length],f=middle(a,c),len=dist(a,c)
    const n=Math.max(1,Math.round(len/4.8)),w=len/n
    const pickup=eastWallStart(a)
    for(let j=0;j<n;j++){
      const g=f.sub((j+.5)*w-len*.5,0)
      // Inside the extended east boundary, the service fence joins the
      // first two old spans. Its other end now goes round the locker bay.
      if(pickup&&j===n-1)continue
      if([-.48,0,.48].some(t=>atGate(...g(w*t,0))))continue
      if(pickup)site.block(...g(),w+.04,.395,g.a,'wall',2.39)
      const y=site.elevation(...g())
      place(ctx,'campus-wall',g,y,parapet,0,w/4.8)
      place(ctx,'campus-rail',g,y,rails,167,w/4.8)
      for(const side of [-1,1]){
        const h=g.sub(side*w/2,0),key=Math.round(100*h.x)+','+Math.round(100*h.z)
        if(pillars.has(key))continue
        pillars.add(key)
        place(ctx,'campus-gatepost',h,site.elevation(...h()),pier,0)
      }
    }
  }
}
