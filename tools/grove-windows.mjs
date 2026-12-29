import assert from 'node:assert/strict'
import {groveAxis as F,towerFace} from '../src/grove-plan.js'

// Track points inside the glass, away from air conditioners, horizontal
// transoms and security grilles. Each moves across the screen during a pan.
export async function groveWindows(page){
  const walls=[]
  function wall(name,face,u,v,pitch,columns,floors,z){
    const eyes=[...face(u,v),face.a,pitch]
    const panes=floors.flatMap(y=>columns.map(x=>{
      const [i,j]=face(x,z)
      return [i,y,j]
    }))
    walls.push({name,eyes,panes})
  }
  const arts=-210.18-23.612/2,step=(23.612-1.237)/9
  wall('Arts',F,arts,17.497,.657,
    Array.from({length:7},(_,i)=>arts+(i-3)*step),[6.921,11.413],8.913)
  // The two cores look southeast. Pan in the wall's local frame.
  wall('Computing',towerFace(1),0,12.439,.614,
    [-3.157,0,3.157],[6.473,10.621,14.943],.043)
  const results=await page.evaluate(walls=>{
    const g=testGame,r=g.renderer,gl=r.getContext(),p=g.player,cam=g.camera
    g.manual()
    g.nav.cancel()
    g.prefs.crowd=false
    g.action('first');g.action('season1');g.action('time2')
    const out=[]
    for(const {name,eyes,panes} of walls)for(const quality of [0,1,2]){
      g.action('quality'+quality)
      const [x,z,base,pitch]=eyes
      const v=cam.position.clone(),points=panes.map(()=>[])
      const pixels=new Uint8Array(4*gl.drawingBufferWidth*gl.drawingBufferHeight)
      const coords=[]
      for(let i=0;i<39;i++){
        const angle=base+.145*Math.sin(i*.164)
        p.spawn(x,z,angle,pitch+.022*Math.cos(i*.153))
        if(Math.hypot(p.pos.x-x,p.pos.z-z)>.02)throw Error('View obstructed at '+name)
        g.refresh()
        g.step(.033,false)
        g.render(i?.033:3)
        const w=gl.drawingBufferWidth,h=gl.drawingBufferHeight
        gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,pixels)
        for(let j=0;j<panes.length;j++){
          v.fromArray(panes[j]).project(cam)
          const u=Math.round((1+v.x)*w*.5),l=Math.round((1+v.y)*h*.5)
          if(v.z>1||u<4||u>w-5||l<4||l>h-5)continue
          coords.length=0
          for(let dx=-2;dx<=2;dx++)for(let dy=-2;dy<=2;dy++){
            const k=4*(u+dx+w*(l+dy))
            coords.push(Math.round(.2126*pixels[k]+.7152*pixels[k+1]+.0722*pixels[k+2]))
          }
          points[j].push(coords.sort((a,b)=>a-b)[12])
        }
      }
      out.push({name,quality,error:gl.getError(),points:points.map(a=>[a.length,Math.min(...a),Math.max(...a),
        Math.max(...a.slice(1).map((v,i)=>Math.abs(v-a[i])))])})
    }
    return out
  },walls)
  for(const {name,quality,error,points} of results){
    console.log(name,quality,points.map(p=>p.join('/')).join(' '))
    assert.equal(error,0)
    assert(points.every(([n])=>n>30),'Window outside pan')
    assert(points.some(([,lo])=>lo>112)&&points.some(([,,hi])=>hi<87),'Missing room lighting at '+name)
    const reference=results.find(row=>row.name===name)
    for(const [i,[,lo,hi,jump]] of points.entries()){
      assert(jump<64&&hi-lo<84,'Unstable '+name+' pane '+i+' on preset '+quality)
      assert.equal(hi>110,reference.points[i][2]>110,'Quality changed '+name+' pane '+i)
    }
  }
}
