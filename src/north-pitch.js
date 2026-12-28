import {M} from './mesh.js'
import {goal} from './athletics.js'
import {point} from './route-facade.js'
import {topiary} from './topiary.js'
import {place} from './details.js'

// Two folding chairs at the small practice goal, on the green margin
// outside the touchline. Leave the full eight-lane track clear.
function foldingChair(b,f){
  const steel=0xbcc3c5,skin=0x45679f
  for(const s of [-1,1]){
    const x=.226*s,leg=(a,c)=>b.rod([x,...a],[x,...c],.012,steel,7,.012,M.metal)
    leg([0,-.229],[.406,.194])
    leg([0,.227],[.421,-.156])
    leg([.421,-.156],[.739,-.225])
    leg([.243,-.032],[.255,.041])
    b.rod([x-.023,.213,-.018],[x+.022,.213,-.018],.016,0x434c56,9)
    for(const k of [-1,1])b.post(x,.223*k,0,.026,.017,0x373536,7,.017,M.matte)
  }
  for(const [y,v] of [[.127,-.114],[.384,.156],[.737,-.223]]){
    b.rod([-.226,y,v],[.226,y,v],.013,steel,8,.013,M.metal)
  }
  b.cub(f,0,.408,.015,.419,.041,.373,skin,M.panel)
  for(let j=-5;j<5;j++){
    const edge=(i,h)=>[.042*i,.672+h,-.206+.00128*i*i-.21*h]
    b.quad(edge(j,-.082),edge(j+1,-.082),edge(j+1,.076),edge(j,.076),skin,M.panel)
  }
}

// Canvas high jump landing bed behind the larger goal. Round the top
// edges, then bind the sloping sides with a hem and corner straps.
function landingBed(ctx,g,y){
  const {b,site}=ctx,w=3.51,d=2.138,h=.845
  b.cub(g,0,y+.064,0,w*2-.29,.145,d*2-.22,0x4c505e,M.matte)
  const ring=(id,x,z,a)=>{
    const X=x*(w-[.06,0,.04,.156][id]),Z=z*(d-[.06,0,.06,.165][id])
    const halo=Math.sin(3.28*X+1.571*Z)+.516*Math.sin(8.901*X-2.241*Z)
    return point(g,X,y+[.081,.147,h-.097,h][id]+(id>1?.023:.006)*halo,Z+.018*a*halo)
  }
  for(let axis of [0,1])for(let s of [-1,1]){
    const e=(i,k)=>{
      const t=(i/16-1)*s
      return axis?ring(k,s,-t,-1):ring(k,t,s,1)
    }
    for(let i=0;i<32;i++){
      for(let k=0;k<3;k++){
        const c=axis?0x46478e:0x585a9a
        b.quad(e(i,k),e(i+1,k),e(i+1,k+1),e(i,k+1),k===2?0x7079b9:c,M.canvas)
      }
      b.tri(e(i,3),e(i+1,3),point(g,0,y+h+.013,0),0x8992c3,M.canvas)
      for(let j of [1,3])b.rod(e(i,j),e(i+1,j),.013,0x9895b0,5,.012,M.canvas,false)
      if(i%8===1){
        b.rod(e(i,0),e(i,2),.02,0x697597,6,.021,M.canvas)
        b.rod(e(i,1),e(i+2,1),.032,0x303458,6,.022,M.canvas)
      }
    }
  }
  return site.block(...g(),w*2,d*2,g.a,'prop',y+h)
}

function cornerPoles(ctx,g){
  const {site,b}=ctx
  for(let j=-1;j<=1;j++){
    const x=j*2.256,h=13.87-Math.abs(j)*.638
    const [u,v]=g(x,0)
    b.cub(g,x,.067,0,.661,.379,.621,0xaca7a1,M.granite)
    b.cub(g,x,.289,0,.595,.064,.574,0xd2d2c7,M.granite)
    b.post(u,v,.287,.519,.137,0x909ba1,12,.133,M.metal)
    b.post(u,v,.511,h,.092,0xbfc8ca,12,.048,M.metal)
    b.ball(u,h,v,.082,.088,.082,0xcec8a8,10,6,M.metal)
    b.rod(point(g,x,1.211,.098),point(g,x,h-.205,.064),.009,0xa9a388,5,.009,M.canvas)
    b.cub(g,x,1.322,.101,.033,.206,.056,0x4f5458,M.metal)
    site.block(u,v,.621,.667,g.a,'prop',h)
  }
  for(let j of [-4.961,5.017,8.058,11.026]){
    const q=g.sub(j,.574-j*j*.01026)
    if(site.valid(...q(),.822)&&!site.roadAt(...q(),.908)){
      topiary(ctx,q,-.096,1.378,1.03,.852,'laurel',true)
      site.pole(...q(),.576,'hedge',.811)
    }
  }
}

export function practiceGear(ctx,f){
  const {site,b}=ctx
  const side=f.sub(-34.131,8.754,-Math.PI/2)
  const line=site.floor(...side())
  const from=site.objects.length
  goal(ctx,side,false,true)
  const bed=landingBed(ctx,f.sub(.216,58.461,-.014),line)
  const chairs=[]
  for(const [u,v,a] of [[-4.886,1.922,-.145],[-3.467,1.922,.071]]){
    const q=side.sub(u,v,a+Math.PI)
    place(ctx,'field:folding',q,line,foldingChair,89)
    site.block(...q(),.471,.472,q.a,'prop',line+.738)
    const seat={x:q.x,z:q.z,y:line-.078,a:q.a,pitchChair:true,sport:true}
    ctx.seats.push(seat)
    chairs.push(seat)
  }
  // Ballast socks, a cloth and a bottle at the rear corners of the net.
  for(const s of [-1,1]){
    const t=side.sub(s*2.36,1.231,.138*s)
    b.ball(...point(t,0,line+.085,0),.227,.092,.17,0x393a46,10,5,M.canvas)
  }
  const folded=side.sub(-2.829,.897,.302)
  for(let j=0;j<4;j++){
    b.cub(folded,.023*j,line+.033+j*.062,0,.481,.063,.266,j===1?0x80b7d6:0xf6f6e7,M.canvas,.074*j)
  }
  const bottle=side(-3.292,1.083)
  b.post(...bottle,line,line+.213,.041,0x95c4d4,8,.046,M.ice)
  b.post(...bottle,line+.213,line+.249,.046,0x95c4d4,8,.019,M.ice)
  b.post(...bottle,line+.243,line+.262,.019,0x35508b,8,.019,M.paint)
  const tub=f.sub(-35.37,37.633)
  b.post(...tub(),line,line+.592,.225,0x25539b,12,.279,M.paint)
  b.post(...tub(),line+.539,line+.639,.284,0x191d2b,13,.29,M.matte)
  b.post(...tub(),line+.633,line+.709,.205,0x242b34,9,.126,M.canvas)
  site.pole(...tub(),.25,'prop',line+.695)
  const a=.756
  cornerPoles(ctx,f.sub(Math.sin(a)*48.648,42.2+Math.cos(a)*48.648,a))
  site.northPitch={side,bed,chairs,props:site.objects.slice(from)}
}
