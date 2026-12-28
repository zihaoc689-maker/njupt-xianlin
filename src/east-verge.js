import {M} from './mesh.js'
import {place} from './details.js'
import {rng,smooth,clamp,TAU} from './math.js'
import {E} from './east-plan.js'
import {point,curb,utilityCover} from './east-props.js'
import {windblown,tripod} from './roadside.js'
import {bareTree} from './route-grove.js'
import {topiary} from './topiary.js'

function bush(ctx,x,z,w,h,kind='laurel'){
  const g=E.sub(x,z),y=ctx.site.floor(...g())
  topiary(ctx,g,y,w,w*.956,h,kind,true)
  ctx.site.pole(...g(),.34*w,'hedge',y+h*.935)
}

// A separate bank between the brick pavement and the fenced courts.
// Fit its visible mesh and the walkable profile to the same points. The toe
// is beyond the kerb even at the western taper and the opening by the tent.
function bank(ctx){
  const {site,b}=ctx,r=rng(5154)
  const lo=-60.4,hi=-4.349,a=8.399,end=22.74,n=44,m=13
  const rise=(x,z)=>{
    const level=Math.min((z-a)*.219,(end-z)*.348,1.723+.093*Math.sin(x*.507))
    const cap=smooth(Math.min((x-lo)/5.36,(hi-x)/4.798))
    return -.062+cap*level*(.982+.065*Math.cos(.436*x+.931*z))
  }
  const pt=(i,j)=>{
    const x=lo+i*(hi-lo)/n,z=a+j*(end-a)/m
    return [x,z,rise(x,z)]
  }
  const grid=Array.from({length:n+1},(_,i)=>Array.from({length:m+1},(_,j)=>pt(i,j)))
  for(let i=0;i<n;i++)for(let j=0;j<m;j++){
    const A=grid[i][j],B=grid[i+1][j],C=grid[i+1][j+1],D=grid[i][j+1]
    for(const tri of [[A,D,B],[B,D,C]]){
      b.tri(...tri.map(([u,v,y])=>point(E,u,y,v)),j<2?0x776349:0x817349,j<2?M.gravel:M.winterSward,1,tri.flatMap(([u,v])=>[u,v]))
    }
  }
  const profile=(x,z)=>{
    const [u,v]=E.local(x,z),p=n*clamp((u-lo)/(hi-lo)),q=m*clamp((v-a)/(end-a))
    const i=Math.min(n-1,Math.floor(p)),j=Math.min(m-1,Math.floor(q)),s=p-i,t=q-j
    const A=grid[i][j][2],B=grid[i+1][j][2],C=grid[i+1][j+1][2],D=grid[i][j+1][2]
    return s+t<1?A*(1-s-t)+B*s+D*t:B*(1-t)+D*(1-s)+C*(s+t-1)
  }
  site.platform(...E((lo+hi)/2,(a+end)/2),hi-lo,end-a,E.a,1.9,0,0,profile)
  curb(b,E(lo,a),E(hi,a),.074)
  site.eastGate.bank=profile
  // Broken stone and windrows of dead leaves between the tree roots.
  for(let k=0;k<103;k++){
    const x=r(lo+.61,hi-.78),z=r(8.791,13.55),p=E.sub(x,z,r(0,TAU)),h=profile(...p())
    const s=r(.096,.427)
    if(k%2)place(ctx,'east:outcrop',p,h-.064,b=>{
      b.ball(0,0,0,1,.6,.81,0x756956,7,4,M.rock,(u,y,v)=>[u+y*.35,y+u*.134,v-.151*y])
    },59,s,s,s)
    for(let i=0;i<3;i++){
      const g=p.sub(r(-.409,.404),r(-.327,.327),r(0,TAU))
      windblown(ctx,g,profile(...g())+.017,k+i,r(.962,1.468))
    }
  }
  for(let i=0;i<11;i++){
    const x=-57.784+5.008*i
    for(let j=0;j<2;j++){
      const g=E.sub(x+r(-.668,.684)+j*.886,10.882+j*4.622+r(-.545,.614),r(0,TAU))
      if(i%3===1&&j)site.eastGate.trees.push([...g(),r(.993,1.255),'camphor'])
      else bareTree(ctx,g,r(.941,1.219),false,i%4===0,{y:profile(...g())-.036})
    }
  }
  for(let x of [-56.14,-47.011,-36.616,-30.228,-23.783,-17.431,-10.685,-7.877])
    bush(ctx,x,8.987,r(1.529,2.076),r(1.175,1.564))
  for(let x of [-48.042,-37.211,-26.811,-15.034,-6.317])
    site.eastGate.trees.push([...E(x,18.706),r(1.15,1.34),'camphor'])
}

function streetTrees(ctx){
  const {site,b}=ctx,r=rng(7331)
  // Whitewashed, staked trees interrupt the dark timber facade. Feet of
  // the stays are either side of the trunk, clear of the pedestrian line.
  for(let [x,size] of [[-4.433,.614],[3.465,.712],[16.927,.793]]){
    const g=E.sub(x,-5.958,.054)
    const y=site.floor(...g())
    b.cub(g,0,y-.016,0,1.346,.044,.821,0x70563a,M.gravel)
    for(let s of [-1,1])b.cub(g,s*.681,y+.017,0,.051,.034,.836,0x979789,M.granite)
    place(ctx,'tree-stays',g,y,tripod,53,.812,.953,.556)
    site.eastGate.trees.push([...g(),size,'camphor'])
  }
  for(let [x,z,k] of [[-71.275,9.77,1.006],[-63.225,9.384,.932],[-75.82,-9.57,1.21],[-67.347,-10.179,1.113],
    [-56.615,-10.082,1.102],[22.631,-8.987,1.141],[35.946,-15.536,1.236],[39.172,-18.373,1.09],
    [31.719,-18.903,1.327],[30.633,-26.451,1.008],[29.759,-34.329,1.173],[24.793,-44.855,1.109],
    [-.976,17.617,1.004],[-3.551,15.656,1.149],[18.329,22.718,1.126],[22.42,17.227,.971]])
    site.eastGate.trees.push([...E(x,z),k,'camphor'])
  // Gap in the white kerb opposite the inner barrier for approaching the
  // mailboxes. The groups of clipped shrubs flank, not cross, that path.
  for(let [x,z,w,h] of [[4.438,9.721,2.788,1.864],[6.502,9.318,1.689,1.157],[13.075,9.459,1.797,1.368],
    [14.263,10.67,1.647,1.22],[3.263,11.138,1.58,.916],[21.346,10.957,.911,.78]])
    bush(ctx,x,z,w,h)
  for(let [x,z,d] of [[10.443,-9.104,1.17],[12.281,-9.123,.956],[14.739,-10.451,1.051],
    [19.623,-10.329,.873],[2.569,8.959,1.005],[20.373,10.91,.783]])
    utilityCover(ctx,E.sub(x,z),site.floor(...E(x,z)),d)
  for(const [u,v,w,d,n] of [[4.1,9.173,3.288,.834,39],[13.38,9.117,1.484,.757,27],[-31.224,-9.773,6.211,1.343,91]]){
    for(let i=0;i<n;i++){
      const g=E.sub(u+r(-w,w),v+r(-d,d),r(0,TAU))
      windblown(ctx,g,site.floor(...g())+.005,i,r(.726,1.262))
    }
  }
  for(let i=0;i<84;i++){
    const g=E.sub(r(1.04,23.057),r(-11.496,-8.362),r(0,TAU))
    if(site.blocked(...g(),.25))continue
    windblown(ctx,g,site.floor(...g())+.011,i,r(.714,1.271))
  }
}
export function eastVerge(ctx){
  bank(ctx)
  streetTrees(ctx)
}
