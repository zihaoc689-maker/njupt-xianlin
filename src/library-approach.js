import {M} from './mesh.js'
import {place} from './details.js'
import {card} from './leaves.js'
import {rng,TAU} from './math.js'

export function libraryCourt({site},front){
  // The grey stripes in the granite lead towards the central flight.
  // Work in entrance coordinates so that the stripes meet the nosing.
  const apron=site.plaza(...front(0,15.3),126,30,front.a)
  apron.name='图书馆西门广场'
  const strip=(b,u,w,v,d,y)=>{
    const [x,z]=front(u,v)
    const a=u-w/2,q=u+w/2,k=v+d/2,l=v-d/2
    b.floor(x,y,z,w,d,0xc7c5bd,front.a,M.libraryCourt,[a,k,q,k,q,l,a,l])
  }
  const {libraryWalk}=site
  const width=libraryWalk.width
  const [,start]=front.local(...libraryWalk.path[0]),[,toe]=front.local(...libraryWalk.path[1])
  // Tile around the walkway rather than drawing a second, misaligned
  // gravel path over the warning studs at the foot of the staircase.
  apron.draw=b=>{
    const side=63-width*.5
    for(const s of [-1,1])strip(b,s*(width+side)*.5,side,15.3,30,-.061)
    strip(b,0,width,(toe+.3)*.5,toe-.3,-.061)
    for(const s of [-1,1]){
      const x=s*width*.5
      const v=(h,t)=>{const [u,z]=front(x,t);return [u,h,z]}
      b.quad(v(-.061,toe),v(-.061,30.3),v(-.036,30.3),v(-.036,toe),0xa9a69e,M.slate)
    }
  }
  libraryWalk.draw=b=>strip(b,0,width,(start+toe)*.5,start-toe,-.036)
}

function pot(b){
  const r=rng(704),body=0x4b504c,edge=0x666960
  // Rolled rim, fluted stoneware, an exposed ring of soil and a multi-stem
  // clipped crown. The tiny leaves are a separate near-only instance.
  for(const [lo,hi,a,q,c] of [[0,.055,.21,.217,body],[.055,.117,.192,.233,edge],
    [.117,.391,.228,.304,body],[.39,.443,.313,.326,edge],[.441,.462,.327,.313,body]]){
    b.post(0,0,lo,hi,a,c,24,q,M.panel)
  }
  b.post(0,0,.46,.465,.289,0x473325,22)
  for(let j=0;j<20;j++){
    const a=TAU*j/20,s=Math.sin(a),c=Math.cos(a)
    b.rod([s*.231,.128,c*.231],[s*.302,.383,c*.302],.007,edge,4,.011,M.panel,false)
  }
  for(let j=0;j<7;j++){
    const a=j*TAU/7,u=Math.sin(a),v=Math.cos(a)
    b.rod([u*.058,.456,v*.058],[u*.107,.781,v*.107],.036,0x735234,6,.025,M.bark)
    b.rod([u*.085,.673,v*.085],[u*.32,1.029,v*.32],.023,0x706341,5,.012,M.bark)
  }
  const colors=[0x68812e,0x4f762d,0x688932,0x91a831,0x7f982a,0x526925]
  b.ball(0,1.083,0,.373,.305,.37,0x415f24,11,7,M.leaflet)
  for(let j=0;j<39;j++){
    const h=(2*j+1)/39-1,a=2.4*j,rad=Math.sqrt(1-h*h)*.311
    b.ball(rad*Math.sin(a),1.089+.243*h,rad*Math.cos(a),r(.075,.122),r(.081,.119),r(.091,.13),
      colors[Math.floor(r(0,6))],6,4,M.leaflet)
  }
}

function crown(b){
  const r=rng(91736)
  const tint=[0x739430,0x7d9526,0x6b882c,0x5d7a29,0x90a824]
  for(let j=0;j<78;j++){
    const h=(2*j+1)/78-1,a=j*2.39995,rad=Math.sqrt(1-h*h)*.392
    card(b,4,rad*Math.sin(a),1.089+.317*h,rad*Math.cos(a),r(.235,.329),r(.207,.313),
      a+r(-.75,.75),-Math.asin(h)+r(-.33,.46),tint[j%5],[0,1.083,0],r(-2,2),.036)
  }
}

function boxLeaves(b){
  const r=rng(745)
  for(let i=0;i<673;i++){
    const a=2.39996*i,h=r(-1,1),q=Math.sqrt(1-h*h)
    const sn=Math.sin(a),cs=Math.cos(a),l=r(.035,.087)
    const u=r(.384,.456),v=r(.316,.368)
    const at=(s,t,y)=>[sn*(q*u+t*l)+cs*l*s,1.085+h*v+l*y,cs*(q*u+t*l)-sn*l*s]
    const shade=[0x738c18,0x84963d,0x9bb24c,0x59803b,0x9dac2a][i%5]
    const p=at(0,-.49,-.42),m=at(0,.235,.124),tip=at(r(-.24,.291),q*.653,h*.573+.471)
    for(const s of [-1,1]){
      const t=at(s*.264,.046,.155)
      b.tri(p,t,m,shade,M.leaflet,.89+s*.129)
      b.tri(m,t,tip,shade,M.leaflet,1.031+s*.132)
    }
  }
}

export function stairEdging(ctx,f){
  const {site,b,clear}=ctx
  // Three painted risers per tempered-glass panel. Keep the stone rail
  // below the glass, and cover the blue returns visible in a side view.
  for(const side of [-1,1]){
    const rail=f.sub(6.755*side,14.285)
    const p=(u,h,t)=>{
      const [x,z]=rail(u*side,-1.02*t)
      return [x,h+4.58*t/12,z]
    }
    for(let k=0;k<12;k++){
      const j=k+.006,l=k+.995
      b.quad(p(-.092,.171,j),p(.165,.171,j),p(.165,.171,l),p(-.092,.171,l),0xc4c3b8,M.slate)
      b.quad(p(.165,.171,j),p(.165,.171,l),p(.165,-.097,l),p(.165,-.097,j),0xa7a69f,M.slate)
      b.rod(p(.159,.143,j),p(.159,.143,l),.009,0x676962,5,.009,M.metal,false)
      b.rod(p(.036,.215,j),p(.036,.215,l),.018,0xb9bbb4,5,.018,M.metal,false)
      b.near(45,()=>{
        for(const t of [k+.089,k+.911])for(const y of [.327,.846]){
          b.rod(p(-.031,y,t),p(.031,y,t),.031,0x8a908e,10,.031,M.metal)
          b.rod(p(-.039,y,t),p(.039,y,t),.016,0xd0d4cf,8,.016,M.metal)
          const a=t<k+.5?k:k+1
          b.rod(p(.021,y,t),p(.021,y,a),.012,0xbabfbe,6,.012,M.metal)
        }
      })
    }
    b.rod(p(0,.154,12),p(0,1.058,12),.044,0x8f9491,8,.044,M.metal)
    b.rod(p(0,1.037,0),p(0,.68,-.182),.052,0xa3aca8,10,.052,M.metal)
    const upper=f.sub(6.826*side,0)
    const v=(h,t)=>{const [x,z]=upper(0,t);return [x,h,z]}
    clear.quad(v(4.688,.24),v(4.688,2.035),v(5.559,2.035),v(5.559,.24),0x91b6b7,M.clear)
    b.cub(upper,0,5.081,.243,.076,1.082,.076,0x768183,M.metal)
    // One planter is supported by a pad spanning three treads. Each pad
    // bears on its highest tread and follows the stepped section below.
    for(const i of [7,19,31]){
      const z=14.28-(i+.5)*.34,y=4.58*(i+2)/36
      const g=f.sub(side*6.134,z)
      b.cub(g,0,y-.109,0,.84,.347,.957,0x989791,M.slate)
      b.cub(g,0,y+.074,0,.882,.044,.994,0xc4c3bd,M.slate)
      const base=g.sub(0,0,side*(.17+i*.473))
      place(ctx,'library-urn',base,y+.096,pot,155)
      place(ctx,'library-box-crown',base,y+.096,crown,120,1,1,1,false)
      place(ctx,'library-box-leaves',base,y+.096,boxLeaves,38,1,1,1,false)
      site.block(g.x,g.z,.892,1.019,g.a,'prop',y+1.613,y-.409)
    }
  }
}
