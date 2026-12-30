import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {schoolRow} from './teaching-study.js'
import {china,base,west,partition,skirting,doorLeaf,luminaire,finish,canopy,pool} from './teaching-kit.js'

const navy=0x374c72,blue=0x4b6796,metal=0x969a97

function frontBoard(b,wall,y,width){
  b.cub(wall,0,y+1.644,.226,width,1.618,.088,metal,M.metal)
  b.face(wall,0,y+1.644,.276,width-.103,1.524,0x365849,M.panel)
  b.cub(wall,0,y+.838,.327,width-.043,.057,.159,alloy,M.metal)
  b.cub(wall,.191,y+.897,.325,.183,.064,.074,0x77624c,M.wood)
  for(let i=0;i<3;i++)b.cub(wall,-.254-i*.077,y+.878,.331,.054,.017,.018,i===1?0xe3be88:china,M.panel)
  if(width>6){
    b.cub(wall,0,y+1.638,.304,3.452,1.56,.043,0xedece3,M.panel)
    b.cub(wall,0,y+2.489,.236,3.508,.093,.217,alloy,M.metal)
  }
}

// Narrow pleats continue down the blue curtains visible beyond the
// pale desks at 74.6 s. Light shows through between the three bays.
function backCurtains(b,back,y){
  for(const u of [-3.579,0,3.579]){
    const f=back.sub(u,.128)
    b.cub(f,0,y+1.751,.042,3.237,2.14,.081,0x878faa,M.metal)
    b.face(f,0,y+1.763,.095,3.127,2.044,0xdadff2,M.studyGlass)
    b.cub(f,0,y+2.996,.154,3.363,.144,.29,china,M.panel)
    b.cub(f,0,y+.66,.081,3.281,.048,.117,0xb9b9b4,M.metal)
    const edge=(j,low)=>{
      const t=j/64
      return point(f,(t-.5)*3.109+(low?.019*Math.sin(4*t+u):0),
        y+(low?.328+.022*Math.sin(j*.82+u):2.955),
        .225+.054*Math.sin(j*1.569+u+t*.759)+.014*Math.sin(t*26.6))
    }
    for(let j=0;j<64;j++){
      const shade=.873+.119*Math.cos(j*1.569+u)+.066*Math.sin(j*.781+u)
      b.quad(edge(j,false),edge(j,true),edge(j+1,true),edge(j+1,false),0x7288d9,M.canvas,undefined,shade)
    }
  }
}

function studyKit(b,q,y,computer){
  b.cub(q,0,y+.775,.016,.298,.028,.215,0xeae8e2,M.panel,-.071)
  b.cub(q,.273,y+.782,.057,.154,.022,.081,0x344756,M.canvas)
  if(computer){
    b.cub(q,0,y+.796,-.032,.31,.017,.214,0xa4aaa9,M.metal)
    b.cub(q,0,y+.891,-.124,.31,.193,.019,0xb9bcb5,M.metal)
    b.face(q,0,y+.893,-.111,.281,.168,0x384e61,M.glass)
    for(let k=0;k<3;k++)b.face(q,-.026,y+.946-k*.028,-.109,.172,.012,0xc2d9df,M.panel)
  }else{
    b.cub(q,.011,y+.793,.022,.178,.012,.026,0x213a75,M.metal,.298)
    b.post(...q(-.278,.041),y+.759,y+.981,.044,0xa4b6c4,10,.046,M.metal)
    b.post(...q(-.278,.041),y+.982,y+1.014,.046,0x27436a,10)
  }
}

// The rooms on the north side share a solid party wall. Line the inside
// windows up with the three exterior bays, behind the last row of desks.
function northWindows(b,back,y,width,closed){
  const span=(width-.436)/3
  for(const i of [-1,0,1]){
    const f=back.sub(span*i,.124)
    b.cub(f,0,2.396,.037,span,2.361,.068,0x848e93,M.metal)
    b.face(f,0,2.396,.074,span-.127,2.245,0x647185,M.studyGlass)
    for(const u of [-1,1])b.cub(f,span*u/6,2.396,.092,.052,2.266,.038,0xc9c9c4,M.metal)
    b.cub(f,0,2.965,.095,span,.049,.042,0xd4d4ce,M.metal)
    b.cub(f,0,1.214,.117,span,.072,.173,0xcacac3,M.granite)
    b.cub(f,0,3.578,.142,span,.091,.226,china,M.panel)
    const folds=closed&&i===0?12:3
    for(const s of [-1,1])for(let j=0;j<folds;j++){
      const x=(span*.5-.067-.124*j)*s
      b.cub(f,x,2.358,.211+.041*(j%2),.133,2.328,.118,j%2?0xb1b8c3:0x969dab,M.canvas)
    }
  }
  b.cub(back,0,y+3.192,.214,.207,.067,.163,china,M.panel)
  b.ball(...point(back,0,y+3.151,.239),.066,.062,.071,0x292933,9,5,M.glass)
}

// Both north openings in 2 and the side opening in 3 look in past
// the teaching wall. Preserve a through aisle behind the open leaf.
export function flatRoom(ctx,h,plan){
  const {b,site}=ctx,y=h.level,{g,door,width,rowSeats,rows}=plan,center=g.sub(0,-3.961)
  const north=h.id===2
  // The gallery floor reaches into the reveal, under the threshold
  // strip. Begin the classroom tile at the same edge.
  const inset=north?.086:.161
  const room=finish(ctx,h,center.sub(0,-inset/2),width,7.922-inset,plan.label,'lobby'+h.id,north?0:.976)
  // Inset the diffuse pool so the adjacent stair stays dark behind the wall.
  if(north)pool(ctx,center,width-2.244,7.922,.976)
  room.study=plan
  canopy(ctx,center,width,7.922,3.963,4.681)
  const back=g.sub(0,-7.801)
  partition(ctx,back,width,.235,0,4.637,0xe4e5df,M.smallTile)
  if(north){
    const outside=back.sub(0,-.132,Math.PI)
    b.face(outside,0,2.396,.018,width-.436,2.361,0x8094ab,M.window,3)
    b.cub(outside,0,1.172,.063,width,.151,.259,china,M.smallTile)
  }
  for(const s of [-1,1]){
    const side=g.sub(s*(width/2-.081),-3.874,-s*west)
    partition(ctx,side,7.756,.164,0,4.606)
    skirting(b,side.sub(0,.088),7.714,y)
    const jamb=door.sub(.647*s,0)
    b.cub(jamb,0,y+1.135,-.088,.087,2.268,.239,navy,M.metal)
    b.cub(jamb,0,y+.992,.053,.078,.102,.066,0x35383d,M.metal)
    b.cub(jamb,s*.148,y+1.076,.046,.067,.127,.081,0x2d2f35,M.metal)
    if(north)continue
    for(let k=0;k<3;k++){
      const w=side.sub((k-1)*2.094,.101)
      b.cub(w,0,y+1.765,.034,1.873,2.098,.057,0x939797,M.metal)
      b.face(w,0,y+1.762,.068,1.746,1.958,s>0?0xa6b0bf:0xd9dfeb,M.studyGlass)
      b.cub(w,0,y+1.762,.077,.044,1.965,.046,0xf2f1e6,M.metal)
      b.cub(w,0,y+2.174,.084,1.831,.055,.061,0xedefef,M.metal)
      for(const edge of [-1,1])for(let j=0;j<3;j++)
        b.cub(w,edge*(.944-.102*j),y+1.833,.154+.047*(j%2),.123,2.541,.149,j%2?0x5264a2:0x7385c5,M.canvas)
      b.cub(w,0,y+3.096,.144,2.081,.122,.244,china,M.panel)
    }
  }
  const leaf=door.sub(.592,-.594,Math.PI/2)
  place(ctx,'school:open-blue',leaf,y,(batch,q)=>doorLeaf(batch,q,-1,true,blue),46,1.326,1,1,false)
  site.block(...leaf(.021,.046),1.146,.104,leaf.a,'prop',y+2.23)
  b.cub(door,0,y+2.252,-.092,1.376,.083,.243,navy,M.metal)
  b.cub(door,0,(y+2.29+4.654)/2,-.109,1.387,4.654-y-2.29,.216,china,M.hallWall)
  b.cub(door,0,y+.009,-.037,1.213,.017,.258,base,M.hallFloor)
  b.cub(door,0,y+2.421,.043,.428,.139,.063,0xc3a168,M.metal)
  const front=g.sub(0,0,Math.PI)
  const westRoom=north&&g.x< -115
  if(north){
    frontBoard(b,front.sub(-1.782,0),y,5.189)
    frontBoard(b,front.sub(3.467,0),y,1.487)
    northWindows(b,back,y,width,westRoom)
  }else{
    frontBoard(b,front,y,7.652)
    backCurtains(b,back,y)
  }
  skirting(b,back.sub(0,.149),width-.317,y,false)
  // Sills and curtain folds occupy the strip beyond the plaster wall.
  site.block(...back(0,.237),width-.317,.249,back.a,'prop',y+3.17)
  const short=rowSeats===4,deskWidth=3.429-(5-rowSeats)*.662
  for(let j=0;j<rows;j++)for(const s of [-1,1]){
    const row=g.sub((short?1.956:2.392)*s,short?-6.538+j*1.059:-5.573+j*1.102,Math.PI)
    place(ctx,'school:cream-row'+rowSeats,row,y,(b,q)=>schoolRow(b,q,0xd9c090,0xe6d3ac,0xf2e4c3,rowSeats),43,1,1,1,false)
    site.block(...row(0,.21),deskWidth,.811,row.a,'prop',y+.903)
    for(let k=0;k<rowSeats;k++){
      const u=(k-(rowSeats-1)/2)*.662
      const [x,z]=row(u,.357)
      const reading=westRoom?j===3&&s<0&&k===3||j===1&&s>0&&k===2:
        j===1&&s<0&&k===2||j===0&&s>0&&k===rowSeats-2
      ctx.seats.push({x,z,y:y-.002,a:row.a+Math.PI,inside:true,flatClass:plan,reading})
      if(reading)b.near(31,()=>studyKit(b,row.sub(u,0),y,north&&s===(westRoom?1:-1)))
    }
  }
  for(const k of [-1,0,1])for(let i=0;i<3;i++)luminaire(ctx,g.sub(k*(short?2.739:3.293),-1.444-i*2.519),3.957,.794,true)
  pool(ctx,door.sub(0,.381),1.227,1.484,.874)
}
