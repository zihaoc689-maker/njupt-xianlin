import {westernPassage,westernWidth} from './teaching-plan.js'
import {M} from './mesh.js'
import {acUnit} from './facade.js'
import {place} from './details.js'
import {alloy,point} from './route-facade.js'
import {rails} from './teaching-wing.js'
import {china,pool,slab,canopy,west} from './teaching-kit.js'

export function compressors(ctx,q,base,stack){
  const {b,site}=ctx
  for(const [j,n] of stack.entries()){
    const u=(j-(stack.length-1)*.5)*1.176,h=n*.739
    const p=q.sub(u,0)
    for(let k=0;k<n;k++){
      const y=base+.402+.738*k
      place(ctx,'ac',p,y,acUnit,96,1.228,1.163,1.364)
      b.cub(p,0,y-.358,0,1.099,.061,.657,0x757e81,M.metal)
    }
    for(const s of [-1,1])b.cub(p,.533*s,base+h*.5,-.314,.063,h+.016,.057,0x777e7f,M.metal)
    site.block(...p(),1.123,.694,p.a,'prop',base+h)
  }
}

// South face of 3 at 27–31 s. The glazed entrance stands forward
// of the equipment bays. Both have a tiled parapet below the rail.
export function pumpBay(ctx,f,w,left,y){
  const {b,site}=ctx
  const d=1.719,start=-.068,mid=f.sub(0,(d+start)/2),span=w-.014
  // The western colonnade already runs under the corner pier.
  const trim=left?westernPassage+westernWidth/2-(mid.x-span/2):0
  slab(ctx,mid.sub(trim/2,0),span-trim,d-start,y,0xa7a7a0,M.schoolCourt)
  b.cub(f,0,.185,d,span,.682,.113,0xc9c9bd,M.smallTile)
  b.cub(f,0,y-.031,d,span,.065,.181,0xabaea9,M.granite)
  canopy(ctx,mid,span,d+.324,3.886,4.614)
  const rail=f.sub(0,d-.107)
  rails(b,rail,y,w-.12,9)
  site.block(...rail(),w,.153,f.a,'rail',y+1.094)
  const depth=3.876-y
  for(const i of [-1,1]){
    const u=(w/2-.312)*i
    b.cub(f,u,y+depth/2,d-.439,.642,depth,.822,china,M.smallTile)
    site.block(...f(u,d-.439),.642,.822,f.a,'column',3.966)
  }
  const glass=left?0x667a9c:0x818adc,n=8,len=(w-1.024)/n
  const bottom=y+.221,top=3.641,ht=top-bottom
  b.cub(f,0,(bottom+top)/2,.021,len*n+.204,ht+.118,.095,0x47515b,M.metal)
  for(let i=0;i<n;i++){
    const x=(i+(.5-.5*n))*len
    b.face(f,x,bottom+ht/2,.078,len-.06,ht-.052,glass,M.studyGlass,2.1,1)
    b.cub(f,x-len/2,bottom+ht/2,.104,.048,ht,.085,alloy,M.metal)
    for(const v of [bottom,bottom+.714,top-.658,top])b.cub(f,x,v,.111,len,.052,.082,alloy,M.metal)
    if(!left&&i<4)b.face(f,x-len*.38,bottom+ht/2,.095,.053,ht-.047,0xd0ccfe,M.studyGlass)
  }
  b.cub(f,0,bottom-.051,.095,len*n+.237,.104,.372,china,M.smallTile)
  const side=left?-1:1
  compressors(ctx,f.sub(-side*2.247,.877),y,[2,2,1])
  if(left)compressors(ctx,f.sub(2.131,.842),y,[2,2])
  else compressors(ctx,f.sub(2.652,.933),y,[2,2])
  // Vertical water pipes and the exposed conduit that passes across
  // the filled bays. Avoid duplicating the seams at the glazing.
  for(const x of [1.225*side,(w/2-.237)*side]){
    b.post(...f(x,.321),y,3.853,.049,0x797775,7,.047,M.metal)
    for(const a of [.873,2.631,3.628])b.cub(f,x,a,.225,.125,.059,.273,alloy,M.metal)
  }
  b.cub(f,0,4.141,d-.019,w+.078,.552,.498,china,M.smallTile)
  const pipe=f.sub(0,d+.271)
  b.rod(point(pipe,-w/2,4.079,0),point(pipe,w/2,4.079,0),.026,alloy,7)
  for(let j=-2;j<=2;j++)b.cub(pipe,j*2.31,4.079,-.036,.047,.109,.122,0x939590,M.metal)
  pool(ctx,f.sub(0,.851),w-.847,2.546,left?.133:.388)
  if(!left)pool(ctx,f.sub(-1.339,1.771),6.568,.084,1.119,2)
}

export function gymPortal(ctx,f,y){
  const {b,site}=ctx,h=3.88-y
  // An uninterrupted run of glazing with a small mullion between the
  // entrance and each of two dark end bays. Leave the centre gap open.
  for(const s of [-1,1]){
    const x=s*4.966
    const p=f.sub(x,.283)
    b.cub(p,0,y+h/2,0,.856,h,.737,china,M.smallTile)
    site.block(...p(),.856,.737,p.a,'column',3.885)
    b.cub(p,0,y+.079,0,.913,.157,.793,0x929392,M.granite)
    const returnWall=f.sub(8.948*s,.981,west)
    rails(b,returnWall,y,1.937,2)
    site.block(...returnWall(),1.918,.103,returnWall.a,'rail',y+1.104)
    const conduit=f.sub((s>0?7.488:5.279)*s,.248)
    const pt=(x,y,z)=>point(conduit,x*s,y,z)
    b.rod(pt(-.148,3.204,0),pt(-.152,3.794,0),.024,0x53585c,6)
    b.rod(pt(-.152,3.794,0),pt(.159,4.109,2.092),.022,0x53585c,6)
    b.rod(pt(.159,4.109,2.092),pt(-.337,4.397,2.089),.022,0x53585c,6)
  }
  b.cub(f,0,4.181,2.143,18.193,.697,.349,china,M.smallTile)
  const line=f.sub(0,2.363)
  b.rod(point(line,-9,4.057,0),point(line,9,4.057,0),.028,0x767c80,7)
  for(let j=-4;j<=4;j++)b.cub(line,j*2.161,4.058,-.017,.061,.096,.091,alloy,M.metal)
  pool(ctx,f.sub(0,3.046),17.912,3.14,.229)
}
