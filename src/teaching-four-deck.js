import {M} from './mesh.js'
import {place} from './details.js'
import {schoolRow} from './teaching-study.js'
import {gymFour,courtDoors,terraceEdge,fourthOpening} from './teaching-plan.js'
import {china,west,partition,canopy,slab,luminaire,pool,vents} from './teaching-kit.js'

const trim=0x676b74,cream=0xf7f1d7
// The purple curtains hang behind the frame. The centre of the first
// window is drawn aside, revealing the room at 65.3 s in 2ef2ebef.
function drape(b,f,style){
  const count=style===2?5:10
  const edge=style?0x637ef5:0x8e8acb,inside=style?0x4059c6:0x7978b9
  for(const s of [-1,1]){
    for(let i=0;i<count;i++){
      const u=s*(1.8-i*.187),fold=i%2===0
      b.cub(f,u,1.493,-.172+(fold?.039:0),.191,2.827,.056,fold?edge:inside,M.studyGlass,s*(fold?.24:-.19))
    }
  }
  b.cub(f,0,2.978,-.187,3.915,.153,.328,china,M.panel)
}
function frame(b,f){
  for(const h of [.04,.678,2.396,2.928])
    b.cub(f,0,h,0,3.91,h===.678?.117:.077,.105,trim,M.metal)
  for(let i=-2;i<=2;i++){
    b.cub(f,.957*i,1.492,0,.067,2.972,.106,trim,M.metal)
    if(Math.abs(i)===2)b.cub(f,.974*i,1.494,.064,.063,2.975,.163,china,M.smallTile)
  }
  b.cub(f,0,.009,.028,4.017,.086,.286,0x5f5c58,M.granite)
  b.cub(f,0,3.116,.161,4.11,.116,.659,china,M.smallTile)
  for(const s of [-1,1])b.cub(f,.087*s,1.304,.073,.046,.203,.048,trim,M.metal)
}

export function blueSash(ctx,q,y,style){
  const {b,clear}=ctx
  place(ctx,'school:four-sash',q,y,frame,125,1,1,1,false)
  place(ctx,'school:four-drape'+style,q,y,(batch,f)=>drape(batch,f,style),131,1,1,1,false)
  if(style)clear.face(q,0,y+1.474,.014,3.804,2.873,0xa4a2be,M.clear)
  else b.face(q,0,y+1.467,-.234,3.826,2.871,0x434563,M.panel)
}

// Only the view through the window was recorded. No invented door in
// the glass. The other side of the wall is the northern lift lobby.
function classroom(ctx,h,a,z,pitch){
  const {b,site}=ctx,y=h.level,w=z-a,center=(a+z)/2
  const d=6.083+terraceEdge,g=h.f.sub(center,terraceEdge),floor=g.sub(0,-d/2)
  slab(ctx,floor,w,d,y,0xdfdbcd,M.hallFloor)
  canopy(ctx,floor,w,d,3.989,4.791)
  pool(ctx,floor.sub(0,-.26),w-.474,d-.651,1.043)
  partition(ctx,g.sub(0,-d+.058),w,.206,0,4.791)
  for(const s of [-1,1]){
    const side=g.sub((w/2-.091)*s,-d/2,-s*west)
    partition(ctx,side,d,.184,0,4.794)
    b.cub(side,0,y+.073,.105,d-.01,.145,.026,0x69685a,M.metal)
    if(s<0)b.cub(side,0,y+1.862,.124,6.338,1.703,.07,0x435753,M.panel)
    else for(const x of [-2.271,-.174,2.004]){
      b.cub(side,x,y+1.414,.111,.619,.876,.043,0x96876b,M.metal)
      b.face(side,x,y+1.414,.14,.543,.807,0xe9e9e0,M.panel)
    }
  }
  const pane=(u,width)=>partition(ctx,g.sub(u,-.084),width,.207,0,4.774,china,M.smallTile)
  partition(ctx,g.sub(0,-.082),w,.184,0,y+.106,china,M.smallTile)
  b.cub(g,0,4.124,-.05,w,1.363,.17,china,M.smallTile)
  site.block(...g(),w,.126,g.a,'wall',3.673)
  const reveal=1.898,start=-134.56+pitch
  const left=start-a,right=z-start-2*pitch
  pane((left-w+pitch/2-reveal)/2,left+pitch/2-reveal)
  pane(start+pitch-center,pitch-2*reveal)
  pane((w-right-pitch/2+reveal)/2,right+pitch/2-reveal)
  for(let i=0;i<6;i++)for(const j of [-1.594,1.594]){
    const row=g.sub(-w/2+2.467+i*1.297,-d/2+j,-west)
    place(ctx,'school:cream-row',row,y,(b,q)=>schoolRow(b,q,0xd9c090,0xe6d3ac,0xf2e4c3),43,.77,1,1,false)
    if((i<2&&j<0)||(i===4&&j>0)){
      b.cub(row,.677,y+.77,-.012,.337,.022,.243,cream,M.panel,-.132)
      b.cub(row,.321,y+.796,.032,.179,.077,.109,0x526588,M.canvas)
    }
  }
  for(let u of [-3.476,0,3.476])for(let n=0;n<3;n++){
    const p=g.sub(u,-1.221-2.16*n)
    luminaire(ctx,p,3.986,.826,true)
    if(n===1)vents(b,p.sub(0,-1.052),3.975)
  }
  // Cool light on the curtains, warm strip and a round inspection cover
  // in the pool of light immediately under the drawn window.
  const central=h.f.sub(start+pitch/2,terraceEdge+.012)
  pool(ctx,central.sub(.158,.796),1.635,2.617,.747)
  pool(ctx,central.sub(-.471,2.649),1.796,2.677,.456)
  const hatch=central.sub(.319,1.75)
  b.floor(hatch.x,y+.021,hatch.z,.764,.764,0x645f54,0,M.hatch,[0,0,1,0,1,1,0,1])
}


// In 2ef2ebef the first two cabinets sit side by side (64 s).
// The taller units along the gym return at 69 s have a single housing
// with two fans. Share the blades, slats, rails and feet at all ranges.
function condenser(b,f,tall){
  const n=tall?2:1,h=.652*n+.073,base=.238
  const trim=0xacb2b5
  b.cub(f,0,base+h*.5,0,.831,h,.411,0xd4d5cd,M.panel)
  b.cub(f,0,base+h+.012,0,.857,.037,.445,0xbec1bc,M.metal)
  b.cub(f,.253,base+h*.5,.211,.014,h-.037,.011,trim,M.metal)
  b.cub(f,.334,base+h-.109,.211,.122,.047,.01,0x426286,M.panel)
  for(let j=0;j<n;j++)b.face(f,-.073,base+.363+.652*j,.211,.607,.607,0x969a95,M.fan)
  for(const s of [-1,1]){
    const face=f.sub(.417*s,0,s*west)
    b.face(face,0,base+h*.5,.005,.342,h-.137,0x404748,M.panel)
    for(let j=1;j<n*7;j++)b.cub(face,0,base+.066+(h-.132)*j/(n*7),.011,.343,.014,.014,trim,M.metal)
    b.cub(face,.043,base+h*.5,.025,.013,h-.136,.025,trim,M.metal)
    b.cub(f,s*.316,.179,0,.067,.081,.621,trim,M.metal)
    for(const t of [-1,1])b.cub(f,s*.316,.093,t*.253,.054,.186,.049,trim,M.metal)
    b.cub(f,0,.137,s*.261,.731,.049,.059,trim,M.metal)
    b.cub(f,s*.272,.229,.014,.091,.043,.304,0x505252,M.panel)
  }
}

export function condenserRow(ctx,g,y,units){
  const {site,b}=ctx
  const w=units.length*.923
  for(const [j,n] of units.entries()){
    const p=g.sub(.923*(j+.5)-w/2,0)
    place(ctx,'school:deck-ac-'+n,p,y,(b,f)=>condenser(b,f,n===2),74)
    site.block(...p(),.858,.591,p.a,'prop',y+.339+.642*n)
    b.cub(p,0,y+.393,-.252,.039,.478,.051,0x909899,M.metal)
  }
  b.cub(g,0,y+.183,-.291,w-.125,.044,.045,0x919699,M.metal)
}

export function fourthDeck(ctx,h,end,lo,hi){
  const {b}=ctx,y=h.level,a=gymFour-9,z=gymFour+9,edge=terraceEdge
  const full=9.311+edge,center=-9.311+full/2,clear=4.736,split=lo+clear
  const roomStart=lo+3.71
  // The classroom and lift are back to back. Stop the infill behind
  // the rear wall to avoid blocking the desks and their light.
  partition(ctx,h.f.sub((lo+roomStart)/2,(edge-6.323)/2),roomStart-lo,edge+6.323,0,4.71,china,M.smallTile)
  partition(ctx,h.f.sub((split+a)/2,-7.692),a-split,3.238,0,4.71,china,M.smallTile)
  const {x,width,depth,z:mouth}=fourthOpening
  const westEdge=x-width/2-.126,eastEdge=x+width/2+.126
  const back=mouth+depth
  for(const [l,r] of [[z,westEdge],[eastEdge,hi]])partition(ctx,h.f.sub((l+r)/2,center),r-l,full,0,4.71,china,M.smallTile)
  partition(ctx,h.f.sub(x,(edge+back)/2),eastEdge-westEdge,edge-back,0,4.71)
  classroom(ctx,h,roomStart,a,(hi-lo)/10)
  const d=edge+2.044+.044,p=h.f.sub(gymFour,edge-d/2)
  // The interior terrazzo finishes 108 mm beyond the door centre.
  slab(ctx,p.sub(0,.076),18,d-.152,y,0x949592,M.schoolDeck)
  // The recess runs up the full height of the elevation. Only the
  // shallow head projects over the glazed doors on the ground floor.
  canopy(ctx,courtDoors.g.sub(0,.254),18,.539,3.876,4.79)
  pool(ctx,p,17.98,d,.183)
  for(const s of [-1,1]){
    const wall=p.sub(8.897*s,0,-s*west)
    partition(ctx,wall,d,.192,0,4.788,china,M.smallTile)
    b.cub(wall,0,y+.07,.115,d,.139,.053,0x51504c,M.granite)
    condenserRow(ctx,wall.sub(0,.498),y,s>0?[2,2,1]:[1,2,2])
    b.cub(wall,0,2.726,.116,d,.146,.132,0xb2b3ae,M.metal)
  }
  condenserRow(ctx,h.f.sub(-132.538,edge+.446),y,[1,1])
  // The two boxes near the corner face the terrace, not the doors.
  condenserRow(ctx,h.f.sub(-100.288,edge+.459),y,[1,1])
  for(const u of courtDoors.doors){
    b.cub(p,u,y+.003,0,.647,.009,d,0x777873,M.schoolDeck)
    pool(ctx,courtDoors.g.sub(u,.788),3.051,2.044,.372)
  }
  for(const t of [-1,1])pool(ctx,end.sub(11.775*t,.731),4.451,1.411,.257,2)
}
