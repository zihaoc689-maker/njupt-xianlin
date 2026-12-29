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

// The room at 26.7 seconds in 2 is entered on its central aisle.
// At 74.5 in 3, the camera sees the desks obliquely from the side aisle.
export function flatRoom(ctx,h,plan){
  const {b,site}=ctx,y=h.level,{g,door}=plan,center=g.sub(0,-3.961)
  const room=finish(ctx,h,center,11.4,7.922,plan.label,'lobby'+h.id,.976)
  room.study=plan
  canopy(ctx,center,11.4,7.922,3.963,4.681)
  const back=g.sub(0,-7.801)
  partition(ctx,back,11.4,.235,0,4.637,0xe4e5df,M.smallTile)
  if(h.id===2){
    const outside=back.sub(0,-.132,Math.PI)
    b.face(outside,0,2.396,.018,10.964,2.361,0x8094ab,M.window,3)
    b.cub(outside,0,1.172,.063,11.401,.151,.259,china,M.smallTile)
  }
  for(const s of [-1,1]){
    const side=g.sub(s*5.619,-3.874,-s*west)
    partition(ctx,side,7.756,.164,0,4.606)
    skirting(b,side.sub(0,.088),7.714,y)
    const jamb=door.sub(.647*s,0)
    b.cub(jamb,0,y+1.135,-.088,.087,2.268,.239,navy,M.metal)
    b.cub(jamb,0,y+.992,.053,.078,.102,.066,0x35383d,M.metal)
    b.cub(jamb,s*.148,y+1.076,.046,.067,.127,.081,0x2d2f35,M.metal)
    for(let k=0;k<3;k++){
      const w=side.sub((k-1)*2.094,.101)
      b.cub(w,0,y+1.765,.034,1.873,2.098,.057,0x939797,M.metal)
      b.face(w,0,y+1.762,.068,1.746,1.958,s>0?0xa6b0bf:0xd9dfeb,M.studyGlass)
      b.cub(w,0,y+1.762,.077,.044,1.965,.046,0xf2f1e6,M.metal)
      b.cub(w,0,y+2.174,.084,1.831,.055,.061,0xedefef,M.metal)
      if(h.id===3){
        for(const edge of [-1,1])for(let j=0;j<3;j++)
          b.cub(w,edge*(.944-.102*j),y+1.833,.154+.047*(j%2),.123,2.541,.149,j%2?0x5264a2:0x7385c5,M.canvas)
        b.cub(w,0,y+3.096,.144,2.081,.122,.244,china,M.panel)
      }else b.cub(w,-.811,y+1.81,.108,.252,2.172,.137,0x929bb2,M.canvas)
    }
  }
  const leaf=door.sub(.592,-.594,Math.PI/2)
  place(ctx,'school:open-blue',leaf,y,(batch,q)=>doorLeaf(batch,q,-1,true,blue),46,1.326,1,1,false)
  site.block(...leaf(.021,.046),1.146,.104,leaf.a,'prop',y+2.23)
  b.cub(door,0,y+2.252,-.092,1.376,.083,.243,navy,M.metal)
  b.cub(door,0,(y+2.29+4.654)/2,-.109,1.387,4.654-y-2.29,.216,china,M.hallWall)
  b.cub(door,0,y+.009,-.037,1.213,.017,.258,base,M.hallFloor)
  b.cub(door,0,y+2.421,.043,.428,.139,.063,0xc3a168,M.metal)
  // Both cameras see the modesty panels and the front of the chairs.
  // The teaching wall is on the corridor side. Keep the cross aisle
  // continuous even where the double bank in 2 flanks the entrance.
  const front=g.sub(0,0,Math.PI)
  if(h.id===2){
    for(const side of [-1,1])frontBoard(b,front.sub(side*3.098,0),y,4.137)
    const camera=back.sub(0,.191)
    b.cub(camera,0,y+2.848,0,.207,.067,.163,china,M.panel)
    b.ball(camera.x,y+2.807,camera.z,.066,.062,.071,0x292933,9,5,M.glass)
    b.cub(back,0,y+1.622,.124,11.052,3.242,.049,china,M.hallWall)
  }else{
    frontBoard(b,front,y,7.652)
    backCurtains(b,back,y)
  }
  skirting(b,back.sub(0,.149),11.083,y,false)
  for(let j=0;j<4;j++)for(let s of [-1,1]){
    const row=g.sub(2.392*s,-5.573+j*1.102,Math.PI)
    place(ctx,'school:cream-row',row,y,(b,q)=>schoolRow(b,q,0xd9c090,0xe6d3ac,0xf2e4c3),43,1,1,1,false)
    site.block(...row(0,.21),3.429,.811,row.a,'prop',y+.903)
    for(let k=-2;k<=2;k++){
      const [x,z]=row(k*.662,.357),reading=(j===1&&s<0&&k===0)||(j===0&&s>0&&k===1)
      ctx.seats.push({x,z,y:y-.002,a:row.a+Math.PI,inside:true,flatClass:plan,reading})
      if(reading)b.near(31,()=>studyKit(b,row.sub(k*.662,0),y,h.id===2&&s<0))
    }
  }
  for(const u of [-3.293,0,3.293])for(let i=0;i<3;i++)luminaire(ctx,g.sub(u,-1.444-i*2.519),3.957,.794,true)
  pool(ctx,door.sub(0,.381),1.227,1.484,.874)
}
