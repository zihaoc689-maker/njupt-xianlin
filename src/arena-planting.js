import {M} from './mesh.js'
import {rng,lerp,TAU} from './math.js'
import {point} from './route-facade.js'

// Each piece of the raised planting bed has two slopes, split along the
// exact same diagonal as the mesh. Use the same interpolation for roots,
// supports, drifts of leaves and the trim behind the benches.
export function plantedBanks(ctx,f){
  const pieces=[],{b}=ctx
  const r=rng(2863)
  function surface(p,a,c,q,tone){
    const args=tri=>[...tri.map(([x,z,y])=>point(f,x,y,z)),tone,M.winterSward,1,tri.flatMap(([u,v])=>[u,v])]
    b.tri(...args([p,c,a]))
    b.tri(...args([p,q,c]))
    pieces.push([p,a,c,q])
  }
  function sample(x,z){
    for(const [p,a,c,q] of pieces){
      if(x<p[0]||x>a[0])continue
      const t=(x-p[0])/(a[0]-p[0]),start=lerp(p[1],a[1],t),end=lerp(q[1],c[1],t)
      if(z<start||z>end)continue
      return z<lerp(p[1],c[1],t)?
        lerp(p[2],a[2],t)+(z-start)*(c[2]-a[2])/(c[1]-a[1]):
        lerp(q[2],c[2],t)+(z-end)*(q[2]-p[2])/(q[1]-p[1])
    }
    return null
  }
  function dress(){
    const straw=[0x8b7742,0xb79962,0x83804d,0xb4a167,0x60672c,0x716237]
    const leaf=[0xa09343,0xa36635,0x805128,0xb19a53,0x7a6641]
    const onSoil=(x,z,y)=>point(f,x,y,z)
    b.near(46,()=>{
      for(const [p,a,c,q] of pieces){
        const w=a[0]-p[0],area=w*(c[1]-a[1]+q[1]-p[1])*.5
        for(let i=0;i<area*7.53;i++){
          const t=r(.056,.944),u=p[0]+t*w,v=r(lerp(p[1],a[1],t)+.073,lerp(q[1],c[1],t)-.073)
          const count=r(4,11)
          for(let j=0;j<count;j++){
            const x=u+r(-.15,.15),z=v+r(-.12,.12),y=sample(x,z)
            if(y==null)continue
            const ang=j*2.3994+r(-.19,.19),s=Math.sin(ang),k=Math.cos(ang),d=r(.015,.058)
            const at=(w,h,l)=>onSoil(x+k*w+s*l,z-s*w+k*l,y+h)
            b.tri(at(.007,-.011,0),at(-.006,-.009,0),at(.001,r(.014,.072),d),straw[Math.floor(r(0,6))],M.shoot)
          }
          if(i%2)continue
          const angle=r(0,TAU),l=r(.041,.074),g=v+Math.sin(angle)*l,x=u+Math.cos(angle)*l
          const h=sample(u,v),H=sample(x,g)
          if(h==null||H==null)continue
          const line=(t,k,o)=>point(f,lerp(u,x,t)+(v-g)*k,lerp(h,H,t)+o,lerp(v,g,t)+(x-u)*k)
          const tone=leaf[Math.floor(r(0,5))]
          for(let s of [-1,1]){
            b.quad(line(0,0,.007),line(.473,s*.35,.009),line(1.456,0,.014),line(.474,0,.018),tone,M.canvas,undefined,s<0?.81:.974)
          }
        }
      }
    })
  }
  return {sample,surface,dress}
}

// Small winter blooms in the azalea and camellia planting along the wall.
// Vary the lean of the stems rather than orienting petals to the camera.
export function floweringShoots(b,seed){
  const r=rng(22812+seed*3)
  for(let j=0;j<13;j++){
    const a=j*2.39996,d=r(.17,.425)
    const root=[Math.sin(a)*d*.796,-.103,Math.cos(a)*d*.796]
    const h=r(.277,.633),x=d*Math.sin(a),z=d*Math.cos(a)
    const tip=[x,h,z]
    b.rod(root,tip,.0049,0x483625,4,.003,M.bark,false)
    for(let k=0;k<5;k++){
      const t=.244+k*.131,q=a+k*2.144
      const start=root.map((v,i)=>lerp(v,tip[i],t))
      const at=(u,v,y)=>[start[0]+u*Math.cos(q)+v*Math.sin(q),start[1]+y,start[2]-u*Math.sin(q)+v*Math.cos(q)]
      for(let s of [-1,1])b.tri(start,at(.024*s,.044,.017),at(0,.083,.021),k<3?0x385636:0x476436,M.shoot,s<0?.622:.894)
    }
    if(j%4===2)continue
    for(let k=0;k<9;k++){
      const theta=a+2.39996*k,R=k>5?.032:.048
      const q=(v,h)=>[x+Math.sin(v)*R,h,z+Math.cos(v)*R]
      const p=q(theta-.584,h+.019),u=q(theta+.323,h+.024)
      const mid=[x+Math.sin(theta)*R*.673,h+.011,z+Math.cos(theta)*R*.673]
      const tone=k%3===0?0xe48293:k%2?0xb53558:0x9f2b42
      b.tri(tip,p,mid,tone,M.canvas)
      b.tri(mid,p,u,tone,M.canvas,.912)
      b.tri(tip,mid,u,tone,M.canvas,.711)
    }
    b.ball(x,h+.023,z,.013,.013,.012,0xe99c62,6,3,M.canvas)
  }
}
