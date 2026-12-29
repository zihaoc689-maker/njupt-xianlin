import {M} from './mesh.js'
import {towerFace,towerWidth,diagonal,spanLength} from './grove-plan.js'
import {side,solid} from './architecture.js'
import {curtain,shades} from './route-facade.js'
import {teachingWall,drain,cooler,ivory,ash,cap,grout} from './grove-facade.js'
import {labCourt} from './blocks.js'

const clay=0xc8876f,edge=0x955b49,iron=0x6d7172
function stairWindow(b,g,x,y,id,bars){
  const w=1.323,h=2.421
  b.face(g,x,y+h*.5,.043,w,h,0x536678,M.pane,1,1,[id,0,id+1,0,id+1,1,id,1])
  b.cub(g,x,y+h*.68,.078,w,.067,.063,iron,M.metal)
  for(let j of [-1,1]){
    const a=x+j*w*.5
    b.cub(g,a,y+h*.5,.084,.076,h,.118,0x493d35,M.metal)
    b.cub(g,x,y+h*(j+1)/2,.066,w,.074,.106,0x615952,M.metal)
    b.cub(g,a,y+h*.5,.384,.055,h+.124,.717,edge,M.smallTile)
  }
  b.cub(g,x,y-.008,.441,w+.118,.084,.768,0xa66a4d,M.smallTile)
  b.cub(g,x,y+h,.386,w+.049,.068,.704,0x784633,M.smallTile)
  b.near(124,()=>{
    const rail=bars?2.372:.682
    for(let i=-4;i<=4;i++)b.post(...g(x+i*.142,.654),y+.031,y+rail,.014,iron,5,.014,M.metal)
    for(let v of [.081,rail])b.cub(g,x,y+v,.664,w,.048,.046,iron,M.metal)
    if(bars)b.cub(g,x,y+1.212,.668,w,.049,.053,iron,M.metal)
  })
}

// One continuous brick face across the diagonal. The windows on each
// landing sit well behind the outer tile, with bars at the sill and an
// occasional full-height guard. The return towards the bridge is solid.
function stairCore(ctx,s){
  const {b,site}=ctx,core=towerFace(s),width=towerWidth,D=11.596
  const step=3.157,H=24.294,rise=4.126
  const face=.795
  solid(ctx,core.sub(0,-D*.5),width,D,H,clay,M.smallTile)
  for(let i=-1;i<=1;i++){
    const x=i*step
    for(let j=0;j<5;j++){
      const y=1.048+rise*j
      stairWindow(b,core,x,y,5*(i+1)+j+(s===1?17:0),j===3&&i===-1&&s<0)
      if(j<4&&(j<2||s===1&&j===3&&i!==0||j===2&&i!==0))cooler(ctx,core,x,y+.289,.364,i===1?-1:1)
    }
    for(let k=0;k<=5;k++){
      const y=k?1.048+rise*(k-1)+2.42:0,top=k===5?H:1.048+rise*k
      b.cub(core,x,(y+top)*.5,.389,1.324,top-y,.812,clay,M.smallTile)
    }
  }
  for(const sign of [-1,1]){
    for(const [x,l] of [[step*.5,step-1.324],[(width/2+step+.662)*.5,width/2-step-.662]]){
      b.cub(core,x*sign,H/2,.389,l,H,.812,clay,M.smallTile)
    }
    const q=core.sub(sign*width*.5,-D*.5,sign*Math.PI/2)
    if(sign!==s){
      const x=-sign*1.813
      for(let j=0;j<4;j++){
        const y=2.123+rise*j
        b.cub(q,x,y,.019,1.254,1.882,.046,edge,M.smallTile)
        curtain(b,q,x,y-.814,.058,1.015,1.616,2,[1.028],0x546679,iron,.051)
        b.cub(q,x,y-.861,.127,1.211,.101,.258,0x955d4c,M.smallTile)
      }
      drain(b,q,-sign*4.849,H-.27,.136,0x997265)
    }
    b.cub(q,0,H+.086,.058,D+.104,.179,.144,iron,M.metal)
  }
  b.cub(core,0,.214,.419,width+.025,.548,.872,0x87786a,M.slate)
  b.cub(core,0,H+.051,-(D-face)*.5,width+.321,.159,D+face+.304,0x595451,M.metal)
  b.cub(core,0,H+.153,-(D-face)*.5,width+.247,.057,D+face+.215,cap,M.curb)
  site.block(...core(0,.389),width,.812,core.a,'wall',H)
}

// Close the short returns towards the auditorium, leaving the original
// north entrance and the windows facing the courtyard in place.
export function computingReturn(ctx,f,w,d,levels,s){
  const {b,site}=ctx,g=side(f,w,d,s),h=levels*4.28
  b.cub(g,0,h/2,.044,d+.033,h,.172,clay,M.smallTile)
  for(const y of [4.329,8.455,12.581,16.707]){
    const x=-s*(d/2-2.38)
    curtain(b,g,x,y+.176,.193,.819,1.851,1,[1.25],0x566878,iron,.064)
    b.cub(g,x,y+.139,.231,.984,.078,.314,edge,M.smallTile)
  }
  const front=f.sub(s*(w*.5-2.826),d*.5)
  b.cub(front,0,h/2,.19,5.794,h,.609,clay,M.smallTile)
  for(let j=0;j<5;j++)for(const x of [-1.267,1.267]){
    b.face(front,x,j*4.28+2.269,.508,1.418,2.519,0x7390a4,M.window)
    b.cub(front,x,j*4.28+.959,.55,1.569,.121,.219,grout,M.curb)
  }
  site.block(...front(0,.229),5.776,.53,front.a,'wall',h)
}

export function computingRear(ctx,f,w,d,levels,s){
  // The narrow classroom windows on the long wings run up to the angled
  // stair cores. Darker first and second floors below limestone courses.
  const {b}=ctx,g=side(f,w,d,2)
  teachingWall(ctx,g,w,Math.round((w-1.442)/2.47),levels,4.28,{dense:true,air:4,cream:0xe6d6b7})
  const z=g.sub(s*1.181,0)
  for(let j=2;j<=5;j++){
    b.cub(z,0,j*4.28-.217,.337,w-2.246,.511,.793,0xd8c7a8,M.smallTile)
    b.cub(z,0,j*4.28-.451,.596,w-2.178,.086,.361,0x908270,M.curb)
    b.cub(z,0,j*4.28+.048,.464,w-2.097,.092,.678,cap,M.metal)
  }
}

// The south perspective shows a quiet cream soffit spanning the two
// red cores. The panel seams follow the span, not either wing's grid.
export function computingBridge(ctx){
  for(const s of [-1,1])stairCore(ctx,s)
  const W=9.916,L=spanLength+.124,g=diagonal.sub(0,-W*.5-.391)
  const {site,b}=ctx,y=19.633,h=2.112
  b.cub(g,0,y+h*.5,0,L,h,W,0xd4c8b3,M.panel)
  b.cub(g,0,y+h,0,L+.025,.127,W+.161,0x908e87,M.metal)
  b.cub(g,0,y-.066,0,L,.133,W-.096,0xd7ceb9,M.panel)
  for(const k of [-1,1]){
    const q=g.sub(0,k*W*.5,k<0?Math.PI:0),n=Math.round(L/1.477),step=L/n
    b.cub(q,0,y+h*.5,.02,L,h,.079,0x9c988c,M.panel)
    for(let i=0;i<n;i++){
      const x=(i+.5-n*.5)*step
      b.cub(q,x,y+h*.5,.069,step-.032,h-.063,.134,i%4?0xf0ebdf:0xeae6dc,M.panel)
      b.near(97,()=>b.cub(g,x,y-.136,k*W/4,.016,.022,W*.5,0x968e81,M.soffit))
    }
    b.cub(q,0,y+.01,.081,L,.078,.133,0xb8b1a6,M.metal)
    for(let j=1;j<4;j++)b.cub(g,0,y-.137,k*W*j/8,L,.016,.024,0xab9e8f,M.soffit)
    const pads=diagonal.sub(k*spanLength/2,-W/2-.391)
    b.cub(pads,0,y-.137,0,.197,.227,W+.132,0x998675,M.metal)
    b.cub(pads,0,y+h+.088,0,.324,.267,W+.474,0x807878,M.metal)
  }
  site.grove.bridge=site.block(...g(),L,W,g.a,'canopy',y+h,y-.136)
  // An external service door and the ventilation band behind the vines.
  const back=labCourt.sub(0,-8.9,Math.PI)
  b.cub(back,0,3.818,.065,16.68,7.629,.231,0xb9ad98,M.smallTile)
  curtain(b,back,0,.046,.193,4.837,3.163,4,[.311,2.461],0x506675,iron)
  for(const side of [-1,1]){
    shades(b,back,side*5.451,1.037,.25,3.746,13,.149,.104,0x736e66)
    drain(b,back,side*9.973,8.63,.38)
  }
  b.cub(back,0,3.593,1.049,9.283,.273,2.274,cap,M.panel)
  b.cub(back,0,3.438,1.74,4.312,.044,.133,0xffedbd,M.light)
  b.cub(back,0,5.781,.168,16.598,2.822,.141,ash,M.smallTile)
}

export function trainingRear(ctx,f,w,d,levels,s){
  const {b}=ctx,g=side(f,w,d,2).sub(s*3.1055,0),width=w-6.211
  if(levels!==4){
    teachingWall(ctx,g,width,Math.round(width/3.218),levels,4.28,{dense:true,air:4,sills:2,cream:ivory})
    return
  }
  // The opposite wall behind the grass bays has tall slit windows in
  // pairs, with a wide grey-tiled pier between each pair.
  const step=(width-1.367)/9
  for(let j=0;j<4;j++){
    const y=4.28*j,tone=j<2?0x948e8b:ivory
    b.cub(g,0,y+2.14,.045,width,4.278,.179,tone,M.smallTile)
    for(let i=0;i<9;i++)for(let k of [-1,1]){
      const x=(i-4)*step+k*.977,h=3.032
      b.cub(g,x,y+2.207,.149,.917,h+.167,.091,0x555256,M.metal)
      b.face(g,x,y+2.207,.199,.82,h,0x60778b,M.pane,1,1,[i,j,i+1,j,i+1,j+1,i,j+1])
      b.near(97,()=>{
        for(let v of [-1,1]){
          b.cub(g,x+v*.456,y+2.21,.218,.083,h+.233,.239,tone,M.smallTile)
          b.cub(g,x,y+2.21+v*(h*.5+.055),.228,.961,.093,.276,tone,M.smallTile)
        }
        for(let v of [1.56,2.863])b.cub(g,x,y+v,.214,.811,.061,.043,iron,M.metal)
      })
    }
    b.cub(g,0,y+4.155,.174,width,.229,.161,tone,M.curb)
    b.cub(g,0,y+4.29,.25,width,.074,.276,0x887c6a,M.metal)
  }
  for(let x of [-width*.5+.262,width*.5-.244])drain(b,g,x,17.111,.31)
}
