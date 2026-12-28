import {arena as field} from './blocks.js'
import {point} from './route-facade.js'
import {dist,lerp,middle,rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {plantedBanks,floweringShoots} from './arena-planting.js'
import {topiary} from './topiary.js'
import {bareTree} from './route-grove.js'

// Cut into the lawn at the two seating niches. The planted slope, the
// exposed steel and the collision outline all use the same break points.
export function courtyard(ctx){
  const {b,site}=ctx,f=field,r=rng(7814)
  const {surface,sample,dress}=plantedBanks(ctx,f)
  const screen=(p,q)=>{
    const a=f(p[0],p[1]),c=f(q[0],q[1]),g=middle(a,c),w=dist(a,c)
    const high=Math.max(p[2],q[2])
    const colour=high<.1?0x847566:0x815245
    const key=(s,h,y,z)=>point(g,s*w/2,h+y,z)
    for(const z of [-.026,.026]){
      b.quad(key(-1,0,-.078,z),key(1,0,-.078,z),key(1,q[2],.04,z),key(-1,p[2],.04,z),colour,M.metal)
    }
    b.quad(key(-1,p[2],.04,-.033),key(-1,p[2],.04,.033),key(1,q[2],.04,.033),key(1,q[2],.04,-.033),0x633931,M.metal)
    if(high>.12){
      for(let k=1;k<Math.ceil(w/2.04);k++){
        const t=k/Math.ceil(w/2.04),y=lerp(p[2],q[2],t)
        b.cub(g,(t-.5)*w,y/2-.004,0,.011,y+.081,.056,0x472b23,M.metal)
      }
    }
    site.block(...g(),w+.027,.072,g.a,'hedge',high+.064)
  }
  // Each cross-section specifies x, north and south edges and both levels.
  const patch=(rows,colour=0xbbab7f)=>{
    let prev
    for(let j=0;j<rows.length;j++){
      const [x,v,z,h=-.02,y=h]=rows[j],a=[x,v,h],c=[x,z,y]
      if(!j||j===rows.length-1)screen(a,c)
      if(prev){
        const [p,q]=prev
        screen(p,a);screen(q,c)
        surface(p,a,c,q,colour)
        const n=Math.max(1,Math.ceil(Math.max(Math.abs(v-p[1]),Math.abs(z-q[1]))/.247))
        for(let k=0;k<n;k++){
          const t=(k+.5)/n,z0=lerp(p[1],v,t),z1=lerp(q[1],z,t)
          site.block(...f(lerp(p[0],x,t),(z0+z1)/2),(x-p[0])/n,z1-z0,f.a,'hedge',Math.max(p[2],q[2],h,y)+.081)
        }
      }
      prev=[a,c]
    }
  }
  patch([[10.537,-25.546,11.407,.018],[12.831,-25.546,11.407,.021]],0x83784d)
  patch([[16.986,-25.493,-21.274,.008,.018],[21.722,-25.493,-21.274,.008,.782],[25.146,-25.493,-18.554,.009,1.052]])
  patch([[25.146,-25.493,-18.554,.009,1.052],[27.392,-25.493,-18.554,.008,.089]],0x8e8753)
  patch([[25.146,-18.554,-9.122,1.052,1.052],[27.392,-18.554,-9.122,.089,.089]],0x939451)
  patch([[16.937,-19.578,-13.178],[19.456,-19.578,-13.178],[22.831,-17.172,-15.411]])
  patch([[16.977,-10.827,-5.593,.013,.022],[20.153,-10.827,-5.593,.014,.66],[25.146,-9.122,-4.298,1.052,.907]])
  patch([[25.146,-9.122,-4.298,1.052,.907],[27.392,-9.122,-4.298,.089,.078]],0x8b8454)
  patch([[25.146,-4.298,3.587,.907,.907],[27.392,-4.298,3.587,.078,.089]],0x879151)
  patch([[16.912,-3.731,2.962],[19.484,-3.731,2.962],[22.884,-2.241,1.227]],0x8b8c54)
  patch([[16.867,5.394,11.376,.011,.017],[21.329,5.394,11.376,.039,.082],[25.146,3.587,11.376,.907,.082]],0x8f8f5d)
  patch([[25.146,3.587,11.376,.907,.082],[27.392,3.587,11.376,.089,.084]],0x868349)
  dress()
  for(let [x,z,w,d] of [[10.389,-7.05,.317,37.61],[27.562,-7.05,.312,37.61],[22.071,-25.707,10.939,.33],[22.068,11.593,10.939,.312]]){
    const q=f.sub(x,z)
    b.floor(...point(q,0,-.032,0),w,d,0xe3ded3,f.a,M.gravel)
  }
  for(let z of [-14.156,-.686]){
    const q=f.sub(24.765,z,-Math.PI/2)
    for(let s of [-1,1])b.cub(q,1.579*s,.176,0,.178,.476,.651,0xc7c4b9,M.granite)
    b.cub(q,0,.113,0,2.923,.187,.572,0x676362,M.metal)
    for(let j=-3;j<=3;j++)b.cub(q,0,.372,j*.082,3.019,.095,.076,0x704836,M.wood)
    site.block(...q(),3.346,.683,q.a,'prop',.419)
    for(let s of [-1,1]){
      const [x,z]=q(.785*s,0)
      ctx.seats.push({x,z,a:q.a,y:-.057,arena:true})
    }
  }
  // Fine exposed stone along the two internal façades.
  const gravel=rng(393241)
  for(let i=0;i<126;i++){
    const side=i%2?-1:1,base=f.sub(side<0?10.396:27.555,-25.6+(i>>1)*.596,Math.PI*.5)
    place(ctx,'arena:stone'+i%7,base,-.032,b=>{
      const r=rng(461+i%7)
      for(let j=0;j<28;j++){
        const c=[0xc8c0b2,0xede6d8,0xd7d1c5,0xafa591][j%4]
        b.ball(r(-.282,.282),.004,r(-.13,.13),r(.023,.059),r(.009,.024),r(.023,.039),c,5,2,M.granite)
      }
    },27,gravel(.949,1.029),1,1,false)
  }
  // The supported trees on the raised edge are leafless. Lower clipped
  // evergreens and a ribbon of gravel follow the surrounding glazing.
  const trees=[[18.131,-23.681],[21.718,-23.797],[26.208,-21.826],[26.214,-18.663],[26.187,-15.612],[26.125,-12.182],[26.311,-8.006],[26.175,-5.612],[26.175,-2.345],[26.294,1.085],[26.198,5.168],[23.176,7.312],[19.433,7.732],[18.761,.059]]
  for(const [i,[x,z]] of trees.entries()){
    const a=f.sub(x,z,i),y=sample(x,z)??-.047
    const deciduous=[1,3,4,5,8,9,12,13].includes(i)
    if(deciduous){
      const joint=bareTree(ctx,a,r(.85,1.072),true,false,{y,sleeve:true})
      for(let k=0;k<3;k++){
        const p=a.sub(0,0,k*2.094)
        for(let d of [.889,.683,.532,.391]){
          const foot=sample(...f.local(...p(0,d)))
          if(foot==null)continue
          b.rod(joint,point(p,0,foot-.113,d),.024,k===1?0x57473c:0xb7ae95,6,.032,M.bark)
          break
        }
      }
    }else{
      const crown=1.114+.111*Math.sin(i*1.313)
      b.post(...a(),y-.191,y+crown+.077,.103,0x5e4c3d,9,.064,M.bark)
      for(let k=0;k<5;k++){
        const u=a.sub(0,0,k*2.393)
        b.rod(point(u,0,y+.187,0),point(u,.269,y-.135,-.048),.064,0x604c39,6,.031,M.bark)
      }
      topiary(ctx,a,y+crown,2.591+.364*Math.sin(i*2.467),2.363,2.923+.283*Math.cos(i*.674),'laurel',true)
      site.pole(...a(),.128,'tree',y+4.419)
    }
  }
  for(let j=0;j<9;j++){
    const q=f.sub(11.776,-23.467+4.029*j,Math.PI/2)
    topiary(ctx,q,.024,3.831,1.626,r(.358,.741),j%3?'laurel':'dormant')
    if(j%2)bareTree(ctx,q,.778,true,false,{y:.02,sleeve:true})
  }
  // Keep the beds level with the sloping steel borders and interleave
  // yellow-green and brown foliage near the end of each slope.
  const rand=rng(91213)
  function shrubs(x,z,w,d,kind){
    const n=Math.ceil(w/.963),m=Math.ceil(d/.886)
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){
      const u=x+w*((i+.5)/n-.5),v=z+d*((j+.5)/m-.5)
      const h=sample(u,v)
      if(h==null)continue
      const g=f.sub(u,v,rand(-.072,.073)),t=rand(.342,.661)
      topiary(ctx,g,h-.117,w/n*1.018,d/m*1.091,t,rand()<.27?'privet':kind)
    }
  }
  shrubs(18.986,-23.143,3.471,2.521,'dormant')
  shrubs(20.263,8.543,5.546,3.693,'dormant')
  shrubs(24.864,8.726,3.282,2.652,'laurel')
  shrubs(18.518,-.552,2.564,5.011,'dormant')
  shrubs(20.656,-.512,1.603,3.221,'privet')
  for(let i=0;i<9;i++)shrubs(26.591,-20.949+i*3.492,1.276,3.381,i%3?'laurel':'dormant')
  for(let [i,[x,z]] of [[20.431,6.909],[21.095,7.046],[22.021,7.116],[19.213,9.318],
    [20.09,-22.718],[18.082,-21.989],[18.573,.462],[25.954,-5.236]].entries()){
    const q=f.sub(x,z,i*1.855)
    place(ctx,'camellia:'+i%4,q,sample(x,z)+.199,b=>floweringShoots(b,i%4),42,.981,1.051,.979,false)
  }
  for(let [x,z] of [[17.431,-18.21],[18.326,-14.168],[17.572,-8.556],[21.339,-2.016],[17.565,5.891],...[0,1,2,3,4,5].map(i=>[12.687,-23.49+i*6.447])]){
    const q=f.sub(x,z)
    b.cub(q,0,.043,0,.153,.124,.161,0x312f2e,M.metal)
    b.cub(q,0,.289,0,.088,.362,.092,0xffdf8e,M.light)
    for(let s of [-1,1])for(let t of [-1,1])b.cub(q,.058*s,.323,.058*t,.022,.455,.022,0x403732,M.metal)
    b.cub(q,0,.561,0,.159,.058,.162,0x302c28,M.metal)
    site.pole(...q(),.095,'light',.591)
  }
}
