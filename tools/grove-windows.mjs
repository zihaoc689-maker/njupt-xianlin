import assert from 'node:assert/strict'
import {halls,terraceEdge,courtDoors} from '../src/teaching-plan.js'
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
  // Blue curtains and cool lights in the new wing also repeat per
  // instance. Watch the same piece of glass from three quality levels.
  // Sample solid fabric or unobstructed glass, clear of the slim gap
  // between each pair of curtains.
  const centres=[-1.226,-.226,.226,1.226].map(u=>u*3.447/4)
  const glass=[-1.5,-.5,.5,1.5].flatMap(j=>centres.map(u=>j*4.835+u))
  // The north-facing terrace of 3 is mirrored. Follow the new wall
  // plane while holding the observer on the deck.
  for(const h of halls.slice(2,4)){
    const wing=h.f.sub(-110.385,-h.side*terraceEdge,h.side>0?Math.PI:0)
    wall('Teaching '+h.id,wing,0,20.469-terraceEdge,.377,glass,[6.739,10.787],.263)
  }
  // The south wall of 4 steps back above the exercise hall. Project
  // onto the actual four bays on all four floors. Some have folded
  // fabric behind metal sashes, the others use the glazed curtain wall.
  const panes=[]
  for(let level=1;level<=4;level++){
    const y=4.79+(level-1)*4.048+1.949
    for(let i=3;i<=6;i++){
      const cloth=level<=3&&(i+level)%3!==0
      const bay=4.5*(i-4.5)
      for(const u of cloth?[-1.426,-.491,.491,1.426]:centres){
        const [x,z]=courtDoors.g(bay+u,cloth?.21:.263)
        panes.push([x,y,z])
      }
    }
  }
  walls.push({name:'Teaching 4',eyes:[...halls[4].f(-110.385,20.469),0,.478],panes})
  // Keep the original pan as an additional edge check. Its samples now
  // straddle frames and fabric, so track the light across each patch
  // instead of treating the median pixel as the state of a single lamp.
  wall('Teaching 4 edges',halls[4].f.sub(-110.385,terraceEdge),0,20.469-terraceEdge,.377,glass,[6.739,10.787],.263)
  walls.at(-1).edges=true
  const results=await page.evaluate(walls=>{
    const g=testGame,r=g.renderer,gl=r.getContext(),p=g.player,cam=g.camera
    g.manual()
    g.nav.cancel()
    g.prefs.crowd=false
    g.action('first');g.action('season1');g.action('time2')
    const out=[]
    for(const {name,eyes,panes,edges} of walls)for(const quality of [0,1,2]){
      g.action('quality'+quality)
      const [x,z,base,pitch]=eyes
      const v=cam.position.clone(),points=panes.map(()=>[])
      const pixels=new Uint8Array(4*gl.drawingBufferWidth*gl.drawingBufferHeight)
      const coords=[],radius=edges?4:2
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
          for(let dx=-radius;dx<=radius;dx++)for(let dy=-radius;dy<=radius;dy++){
            const k=4*(u+dx+w*(l+dy))
            coords.push(Math.round(.2126*pixels[k]+.7152*pixels[k+1]+.0722*pixels[k+2]))
          }
          points[j].push(edges?Math.round(coords.reduce((a,b)=>a+b,0)/coords.length):coords.sort((a,b)=>a-b)[12])
        }
      }
      out.push({name,quality,edges,error:gl.getError(),points:points.map(a=>[a.length,Math.min(...a),Math.max(...a),
        Math.max(...a.slice(1).map((v,i)=>Math.abs(v-a[i])))])})
    }
    return out
  },walls)
  for(const {name,quality,edges,error,points} of results){
    console.log(name,quality,points.map(p=>p.join('/')).join(' '))
    assert.equal(error,0)
    assert(points.every(([n])=>n>30),'Window outside pan')
    if(edges){
      assert(points.every(([,lo,hi,jump])=>jump<32&&hi-lo<48),'Unstable frame edge on preset '+quality)
      continue
    }
    assert(points.some(([,lo])=>lo>112)&&points.some(([,,hi])=>hi<87),'Missing room lighting at '+name)
    const reference=results.find(row=>row.name===name)
    for(const [i,[,lo,hi,jump]] of points.entries()){
      assert(jump<64&&hi-lo<84,'Unstable '+name+' pane '+i+' on preset '+quality)
      assert.equal(hi>110,reference.points[i][2]>110,'Quality changed '+name+' pane '+i)
    }
  }
}
