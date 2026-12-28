// Reproject the same points on each surface over a fast cycle. A static
// camera pass separates moving shadow texels from the brickwork itself.
import assert from 'node:assert/strict'
import {launch} from './browser.mjs'
import {dx} from '../src/dingxin.js'
import {activities,arena,athletics,serviceCenter} from '../src/blocks.js'

const samples=[
  [19.5,-123,0],[20.85,-246,0],[20.85,-324,0],[20.85,-314,1],
  [...activities(-14.277,-34),0,activities.a+Math.PI,'westLane'],
  [...activities(9.457,53),0,activities.a-Math.PI*.5,'clinic'],
  [...arena(6.132,1.471),0,arena.a,'gallery'],
  [...athletics(268,103.717),0,athletics.a+Math.PI*.5,'woods'],
  [...serviceCenter(-1.68,31.535),0,serviceCenter.a+Math.PI*.5,'grid',true],
  [...serviceCenter(-1.68,31.535),1,serviceCenter.a+Math.PI*.5,'grid',true],
  [...activities(-14.277,-34),1,activities.a+Math.PI,'westLane',true],
  [-341.77402,-766.58633,0,.491613623,'westBend',true],
  [-359.86517,-820.95113,0,.137256976,'westJoin',true],
  [-312.79356,-724.30884,0,.66701696,'westFork',true]
]

const {page,browser,errors,requests}=await launch({w:960,h:540})
try{
  const report=await page.evaluate(({dx,levels,samples})=>{
    const g=testGame,{player:p,camera:cam,renderer:r}=g,w=g.world.weather
    // A cyclist in the foreground is several metres closer than the
    // asphalt it hides. Only reproject the street and its shadows here.
    g.manual();g.action('first');g.action('hud');g.action('crowd')
    const tick=w.tick.bind(w),gl=r.getContext(),rows=[]
    let shift=0,sa=0,ca=1
    w.tick=(x,y,z,t,dt)=>{
      tick(x+sa*shift,y,z+ca*shift,t,dt)
      w.u.uPlayer.value.set(x,y,z)
    }
    for(const quality of levels){
      g.action('quality'+quality)
      const W=gl.drawingBufferWidth,H=gl.drawingBufferHeight
      const pixels=new Uint8Array(W*H*4)
      const read=()=>{
        g.render(0)
        gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
        if(gl.getError()!==gl.NO_ERROR)throw Error('WebGL read failure')
      }
      const grey=i=>.299*pixels[i]+.587*pixels[i+1]+.114*pixels[i+2]
      const project=cam.position.clone()
      const sample=(x,y,z)=>{
        project.set(x,y,z).project(cam)
        const u=(project.x*.5+.5)*W-.5,v=(project.y*.5+.5)*H-.5
        if(u<0||v<0||u>=W-1||v>=H-1)return -1
        const i=4*((v|0)*W+(u|0)),j=i+4*W,s=u-(u|0),t=v-(v|0)
        return (grey(i)*(1-s)+grey(i+4)*s)*(1-t)+(grey(j)*(1-s)+grey(j+4)*s)*t
      }
      for(const [x,z,mode,yaw=0,surface='promenade',winter=false] of samples){
        const site=g.world.site,road=site.roadAt(x,z)
        sa=Math.sin(yaw);ca=Math.cos(yaw)
        w.winter=winter
        g.action('time'+mode)
        p.spawn(x,z,yaw,-.2)
        p.pose(g.t,3);g.render(4);read()
        const points=[],y=surface==='promenade'?dx.y-(z> -dx.flare?.004:0):
          surface==='grid'?-.047:surface==='gallery'?site.gymPass.raised:(road.lift||0)+site.streets.indexOf(road)*.000003
        for(let i=0;i<161;i++)for(let j=0;j<155;j++){
          const a=-1.6+i*.02,b=-2.9-Math.expm1(j*.0165)
          const u=x+a*ca+b*sa,v=z-a*sa+b*ca
          const val=sample(u,y,v)
          if(val>=0)points.push([u,v,val])
        }
        if(points.length<17000)throw Error('Insufficient road coverage')
        const metrics={quality,surface,z,mode,winter,texels:w.sun.shadow.map?.width}
        for(const moving of [false,true]){
          let total=0,flicker=0,count=0
          const origin=cam.position.clone()
          for(const dz of [-.164,-.332,-.497,-.678,-.849]){
            shift=dz
            if(moving)cam.position.set(origin.x+sa*dz,origin.y,origin.z+ca*dz)
            read()
            for(const [u,v,base] of points){
              const val=sample(u,y,v)
              if(val<0)continue
              const error=Math.abs(val-base)
              total+=error;count++
              if(error>18)flicker++
            }
          }
          shift=0;cam.position.copy(origin)
          metrics[moving?'ride':'sun']={diff:+(total/count).toFixed(3),outliers:+(100*flicker/count).toFixed(3)}
        }
        rows.push(metrics)
      }
    }
    w.tick=tick
    return rows
  },{dx,samples,levels:process.argv.length>2?process.argv.slice(2).map(Number):[1,2]})
  for(const r of report)console.log(JSON.stringify(r))
  for(const {sun,ride} of report){
    assert(sun.outliers<.5&&sun.diff<1,'Moving shadow map flicker')
    assert(ride.diff<4&&ride.outliers<4,'Visible road shimmer')
  }
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
}finally{await browser.close()}
