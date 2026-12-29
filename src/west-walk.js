import {frame,TAU,rng} from './math.js'
import {M} from './mesh.js'
import {place} from './details.js'
import {slatted} from './avenue.js'
import {cameraArm} from './route-signs.js'
import {scholarStone} from './grove.js'
import {teachingCycleBays} from './teaching-garden.js'
import {cycleRow} from './quad-cycles.js'
import {bareTree,shadeTree} from './route-grove.js'
import {leaves} from './roadside.js'
import {paintDome} from './ball-art.js'
import {point} from './route-facade.js'

const metal=0x444c53,steel=0xb7b9b7

export function westWalk(site){
  const f=frame(-22.051,-299.264)
  const pad=site.plaza(...f(),11.201,422.932,0,'stone')
  pad.name='教学楼东侧铺装'
  pad.draw=b=>b.floor(pad.x,-.05,pad.z,11.201,422.932,0xb6afa3,0,M.westPaving)
  site.reserve(-42.703,-415,38.878,75.11).meadow=true
}

export function pairedStandard(b,f){
  b.cub(f,0,.068,0,.292,.176,.283,0x8b8a81,M.granite)
  b.cub(f,0,3.827,0,.139,7.436,.154,metal,M.metal)
  b.cub(f,0,3.804,.081,.071,7.369,.011,0x637079,M.metal)
  b.cub(f,0,3.804,-.082,.071,7.369,.011,0x596570,M.metal)
  for(let s of [1,-1]){
    const h=s<0?4.729:7.422
    const tip=t=>[s*(.018+1.385*t*t),h+.944*t-.429*t*t,0]
    for(let j=0;j<8;j++)b.rod(tip(j/8),tip((j+1)/8),.077,metal,8,.059,M.metal,false)
    const arm=f.sub(s*1.172,0,s<0?Math.PI:0)
    b.ball(...point(arm,0,h+.548,0),.459,.087,.118,0x535961,11,6,M.metal,(x,y,z)=>[x,y+x*.76,z])
    b.ball(...point(arm,.152,h+.481,0),.282,.049,.113,0xfff4d3,10,5,M.light,(x,y,z)=>[x,y+x*.41,z])
  }
  const uv=b.atlas.draw('five-stars-pennant',143,196,(c,w,h)=>{
    c.fillStyle='#cc1823';c.fillRect(0,0,w,h)
    c.fillStyle='#ffda51'
    for(const [x,y,r,rot] of [[36,36,21,.01],[75,17,7,-1.991],[91,37,7,-1.525],[91,60,7,-1.163],[75,76,7,-.921]]){
      c.beginPath()
      for(let j=0;j<10;j++){
        const a=j*Math.PI/5+rot,l=j%2?r*.382:r
        c.lineTo(x+Math.sin(a)*l,y-Math.cos(a)*l)
      }
      c.fill()
    }
  })
  for(let h of [2.393,4.161]){
    b.cub(f,0,h,0,2.682,.044,.039,steel,M.metal)
    b.cub(f,0,h,0,.183,.068,.178,0x929692,M.metal)
    for(let s of [-1,1])b.ball(1.36*s,h,0,.037,.037,.037,0xbabdb9,7,5,M.metal)
  }
  for(const s of [-1,1]){
    const p=(a,h)=>[s*(.112+a*1.161),2.409+1.733*h,(.043*Math.sin(7.54*a+h*.619)+.026)*Math.sin(Math.PI*h)]
    for(let i=0;i<10;i++)for(let j=0;j<3;j++){
      const a=i*.1,q=a+.1,k=j/3,n=k+1/3
      const u=t=>uv[0]+(uv[2]-uv[0])*(s>0?1-t:t),v=t=>uv[1]+(uv[5]-uv[1])*t
      b.quad(p(a,k),p(q,k),p(q,n),p(a,n),0xffffff,M.flag,[u(a),v(k),u(q),v(k),u(q),v(n),u(a),v(n)])
    }
  }
}

function poleRow(ctx){
  const {site,avenue}=ctx
  site.westLights=[]
  const crossroads=site.streets[0].crossings
  for(const side of [-1,1])for(const d of [503.228,478.064,449.154,426.171,399.741,377.872,352.777,323.765,
    301.723,278.854,251.553,226.774,205.883,179.731,152.063,129.187,104.681]){
    const x=side*(side>0?13.332:15.879)
    for(const v of [0,1.71,-1.71,3.24,-3.24,4.821,-4.821,6.183,-6.183]){
      const z=-d+v,g=frame(x,z,side>0?Math.PI:0)
      if(crossroads.some(q=>Math.abs(q.z-z)<3.814)||site.roadAt(x,z,.422,site.streets[0]))continue
      if(!site.valid(x,z,.451)||avenue.planes.some(t=>t.side===side&&Math.abs(t.z-z)<1.967))continue
      if(avenue.rows.some(q=>q.x*side>0&&q.gaps.some(([u,a])=>Math.abs(u-z)<a+.59)))continue
      const y=site.floor(x,z)
      if(y<.054)continue
      place(ctx,'standard:pair',g,y,pairedStandard,245)
      site.pole(x,z,.132,'light',8.12)
      site.westLights.push(g)
      site.lights.push({x:x-side*1.223,z,y:y+7.849,r:16.401})
      break
    }
  }
}

function benches(ctx){
  const {site,seats}=ctx
  for(const d of [496.14,474.219,445.74,423.61,400.44,381.52,359.418,337.761,306.676,290.371,270.192,247.663,
    213.978,197.807,168.376,151.885,125.425,114.889]){
    const f=frame(-17.023,-d,-Math.PI/2)
    if(!site.valid(...f(),1.033))continue
    if([-1.174,0,1.174].some(u=>site.roadAt(...f(u,0),.243)))continue
    place(ctx,'dingxin-seat',f,-.048,(b,g)=>slatted(b,g,true),137)
    site.block(...f(),1.74,.564,f.a,'prop',.787)
    seats.push({x:f.x,z:f.z,y:-.053,a:f.a,westWalk:true})
  }
}

function colouredStops(ctx){
  const {b,site}=ctx
  const tint=[0xc4dfd7,0xc9412d,0xebda58,0x68b0ce,0x78bfa9,0xf3f1ec,0x80515e,0xc4dfe7]
  for(const [j,x] of [-15.087,-12.52,-9.834,-7.228,-5.036,5.172,7.297,10.254,13.301,15.724,18.329].entries()){
    const z=-528.14,y=site.floor(x,z)
    if(!site.valid(x,z,.547)||site.roadAt(x,z,.322,site.streets[0]))continue
    const o=site.pole(x,z,.296,'bollard',.63)
    ;(site.libraryBalls??=[]).push(o)
    const c=tint[j%tint.length]
    b.post(x,z,y,y+.083,.27,c,22,.245,M.concrete)
    b.post(x,z,y+.081,y+.153,.233,0xd6d6cb,22,.191,M.slate)
    b.ball(x,y+.357,z,.286,.284,.286,c,22,13,M.paint)
    paintDome(b,frame(x,z,j*.632),y+.357,j)
  }
}

function lawnEdge(ctx){
  const {b,site}=ctx
  const g=frame(-16.336,-527.877,Math.PI)
  place(ctx,'traffic-camera',g,-.055,(b,f)=>cameraArm(b,f,false),182)
  site.pole(...g(),.212,'light',7.327)
  for(const x of [-51.3,-42.619,-33.929,-25.475,-15.739,-7.323,9.267,17.688,26.133]){
    const q=frame(x,-531.053)
    if(!site.roadAt(...q(),1.26))shadeTree(ctx,q,1.086)
  }
  for(let i=0;i<12;i++){
    for(let x of [-.031,14.634]){
      const q=frame(-18.614-i*8.14,-642.855-x)
      if(site.valid(...q(),1.311)&&!site.roadAt(...q(),1.071))bareTree(ctx,q,.85+i%3*.079)
    }
  }
  colouredStops(ctx)
}

function teachingRows(ctx){
  // Keep bays clear of the transverse lanes and the openings leading
  // into the courts. All rows on the avenue side face the street trees.
  let n=0
  for(const [d,h] of [[98,112],[116,129.091],[147,158],[195,210],[240,254.853],[266,281],
    [289,300],[303,319.612],[331.326,349.451],[352.744,363.205]]){
    cycleRow(ctx,frame(-17.505,-(d+h)*.5,Math.PI/2),Math.floor((h-d)/.803),.803,302+n++,true,.23)
  }
  for(const [d,h] of [[117.722,131.32],[151.532,161.68],[208.715,220.412],[239.609,253.42],[300.632,319.439],[330.903,351.805]]){
    cycleRow(ctx,frame(-26.233,-(d+h)*.5,-Math.PI/2),Math.floor((h-d)/.692),.692,210+n++,false,.037)
  }
}

function copse(ctx){
  const {site,b}=ctx,r=rng(10495)
  // Thin upright trunks at a regular pitch in the grove, with ochre
  // leaves between exposed roots along the short stone retaining edge.
  for(let i=0;i<7;i++)for(let j=0;j<13;j++){
    const q=frame(-29.935-i*5.325+r(-.66,.56),-380.23-j*5.744+r(-.67,.637),r(0,TAU))
    if(!site.valid(...q(),1.21)||site.roadAt(...q(),1.582))continue
    if(ctx.trees.some(([x,z])=>(q.x-x)**2+(q.z-z)**2<6))continue
    const height=r(.721,1.062)
    const [u,v]=scholarStone.local(...q())
    // Keep the approach and both ends of the inscription in view.
    if(v>0&&v<15.2&&Math.abs(u)<4.49)continue
    bareTree(ctx,q,height)
  }
  for(const [a,d] of [[379.175,453.447],[462.084,509.251]]){
    const n=Math.ceil((d-a)/.886)
    for(let j=0;j<n;j++){
      const l=(d-a)/n
      b.box(-27.667,-.011,-a-l*(j+.5),.194,.182,l-.007,j%2?0xbdbcad:0xc4c3b8,0,M.curb)
    }
  }
  for(let i=0;i<492;i++){
    const q=frame(i%4===0?r(-24.919,-17.864):r(-44.561,-27.098),r(-455.31,-296.973),r(0,TAU))
    if(!site.valid(...q(),.42)||site.roomAt(...q(),1.18))continue
    const id=i%4
    place(ctx,'windfall-'+id,q,site.floor(...q())+.011,b=>leaves(b,id),24,1.117,1,1.1,false)
  }
}

export function teachingStreet(ctx){
  poleRow(ctx)
  benches(ctx)
  lawnEdge(ctx)
  teachingRows(ctx)
  teachingCycleBays(ctx)
  copse(ctx)
}
