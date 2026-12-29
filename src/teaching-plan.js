import {frame,Z} from './math.js'

// Signed distances on the campus grid. x increases towards Dingxin Avenue.
// z is measured from the centre of each entrance, positive to the south.
// Buildings 2 and 4 have the enclosed span on the north. 3 is mirrored.
export const halls=[
  null,
  {id:1,z:-54.4,front:-27.05,level:.235,name:'教一',title:'求是楼'},
  {id:2,z:Z(2784),front:-31.44,level:.528,name:'教二',title:'知行楼',side:-1},
  {id:3,z:Z(2641),front:-31.44,level:.528,name:'教三',title:'博雅楼',side:1},
  {id:4,z:Z(2492),front:-31.44,level:.528,name:'教四',title:'教学四楼',side:-1}
]
for(const h of halls){
  if(!h)continue
  h.f=frame(0,h.z)
  h.door=h.f.sub(h.front,0,Math.PI/2)
}
export const eastCore=-82.18,westCore=-138.56,arcade=-184
export const westernPassage=-130.514
// At the other end of the cross aisle in 2, a recessed door sits
// between the flight and the window. Allow space for its side wall.
export const storeOffset=1.922,storeWindow=-137.926-storeOffset
export const northWash={lo:-104.238,hi:-102.238,back:-7.557}
export const northRecess=-139.47
// The two projecting sets of doors must have matching recesses in
// both the outer building shell and the tiled face inside the court.
export const southJambs={
  3:{x:-167.893,indent:.308},
  4:{x:-144.424,indent:.459}
}
// In 3 the glass doorway and stair vestibule share the arcade axis.
// East of the landing, two sets of fire doors stand side by side.
export const boyaLanding=westernPassage+2.265
export const linkFrame=frame(0,arcade)
// In the first passage of 6178eb23, heading south towards 2. The two
// glass doors are on the left. Negative local v leads east up the tiers.
const front=linkFrame.sub(-79.925,7.339,-Math.PI/2)
export const hall100={
  id:'study100',label:'2-100 · 大型自习教室',g:front,level:.528,w:18.774,d:29.896,
  doors:[-6.285,6.285],aisles:[-8.296,-2.879,2.879,8.296],
  entry:front(-6.285,2.412),target:front(-6.285,-1.916),bounds:[-9.11,9.11,-29.652,2.653]
}
// A brief view across the open classroom in the enclosed north passage.
// This is a different door from the nearby brass 2-115 plate.
function flatPlan(label,g,offset){
  return {label,g,door:g.sub(offset,0),entry:g(offset,1.563),cross:-1.623,
    doors:[offset],aisles:[-4.636,0,4.636],bounds:[-5.486,5.486,-7.673,1.841]}
}
export const northRoom=flatPlan('教二 · 北廊教室',halls[2].f.sub(-115.986,-12.704),0)
export const southRoom=flatPlan('教三 · 南廊教室',halls[3].f.sub(-72.45,13.159,Math.PI),4.636)
// The north flight sits beyond the axis of the north aisle. Standing
// at the last pillar, one can look straight through to the west windows.
export const westInset=4.193
export const westEnd=-196.96
// In 4 the base of the stair is in line with the centre of the west
// lobby. Both approaches turn past its east jamb, beside the fire box.
export const westTurn=h=>h.id===1?-78.187:h.id===4?-184.109:-184.226
// The filmed exercise hall is glazed on both sides. Keep the playable
// lecture room in the adjoining bay behind the two navy double doors.
// Its interior and dimensions are an approximation, outside the film.
// Leave the three stair windows and the smaller terrace entrance clear.
export const terraceEdge=.872,terracePortal=2.17
export const landingPanes=[4.326,6.255,8.184]
export const classThree=halls[3].f.sub(-125.56,4.295)
export const lectureTarget=classThree(0,.361)
export const lectureDoors={g:classThree.sub(0,5.189),level:halls[3].level,doors:[boyaLanding+1.578-classThree.x,7.244],half:.899}
export const lectureStudy={
  g:classThree,doors:[lectureDoors.doors[1],lectureDoors.doors[0]],cross:3.829,aisles:[0],
  entry:lectureDoors.g(lectureDoors.doors[1],1.654),bounds:[-8.314,8.314,-4.706,7.066]
}
export const lectureCross=classThree(0,lectureStudy.cross)
export const gymThree=classThree.x+18
// Three glazed pairs face the covered side of the terrace in building 4.
export const gymFour=-110.32
export const courtDoors={g:halls[4].f.sub(gymFour,-2.044),level:halls[4].level,doors:[-5.92,0,5.92],half:1.164}
// Stand at the long opening and face into the side lobby. The open room
// is on the left in all three films. 3 is on the other side of its court.
// Two rooms in 4 have another pair of doors directly onto the gallery.
export const annexWidth=9.56,annexDepth=13.72
export function annex(h){
  const sign=h.id===3?-1:1
  return h.f.sub(-62.8,13.32*sign,sign<0?Math.PI:0)
}
function sideRoom(h,extra=false){
  const sign=h.id===3?-1:1,q=annex(h),dir=extra?-1:1
  const g=q.sub(dir*(annexWidth+annexDepth)/2,annexDepth/2,-dir*Math.PI/2)
  // The left room has a second door just before the glazing at the
  // back. The far door on the right is visible in 3 at 14.7 seconds.
  const offset=extra&&h.id===3?-5.494:-3.766*dir
  const doors=extra?[offset]:[offset,5.494]
  const name=extra?(h.id===3?' · 侧厅东教室':' · 侧厅西教室'):' · 自习教室'
  const shut=doors.filter(u=>u!==offset||h.id===3||extra&&h.id===2)
  const leaves={g:g.sub(0,annexDepth/2-.086),level:h.level,half:.9375,doors:shut,side:true}
  return {g,sign,offset,h,extra,id:'study'+h.id,label:h.name+name,leaves,
    target:g(offset,4.976),entry:g(offset,8.934),
    doors,aisles:[-5.976,-2.409,2.409,5.976],cross:3.794,
    bounds:[-6.645,6.645,-6.593,9.08]}
}
export const studies=halls.slice(2).map(h=>sideRoom(h))
export const oppositeStudies=halls.slice(2).map(h=>sideRoom(h,true))
export const annexRooms=[...studies,...oppositeStudies]
export const names=['','教一 · 旗厅','教二 · 东厅','教三 · 东厅','教四 · 东厅']
export const westNames=['','','教二 · 西厅','教三 · 西厅','教四 · 西厅']
export const linkName='教二教三连廊'

// Recessed thresholds, narrow columns and the first step all use the same
// measurements for the collision surface, the rendered slab and the plan.
export function zone(site,h,g,w,d,label,poi,level=h.level){
  const room=site.reserve(...g(),w,d,g.a)
  room.place={id:poi,label,short:label,indoor:true,kind:'教学',pos:g(),target:g(),radius:3}
  room.level=level
  site.corridors.add(g.x,g.z,Math.abs(room.c)*room.w+Math.abs(room.s)*room.d+2,
    Math.abs(room.c)*room.d+Math.abs(room.s)*room.w+2,room)
  site.hallFloors.push(room)
  return room
}
