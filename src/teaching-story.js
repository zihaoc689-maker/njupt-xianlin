import {eastDoors,westGarden,northDoors} from './teaching-four.js'
import {fourthLanding,northStairs,southBay} from './teaching-four-landings.js'
import {M} from './mesh.js'
import {terraceLanding,innerWing} from './teaching-terraces.js'
import {point,stoneSteps,alloy} from './route-facade.js'
import {classroom} from './interior.js'
import {northLanding,northGarden,exitLanding,eastStairHall,boyaWall,fireDoor,landingWindows,spineFlight} from './teaching-boya.js'
import {flatRoom} from './teaching-flat.js'
import {northWall,washEntry,northLights,rinseBay,southReturn,eastService} from './teaching-zhixing.js'
import {westernPassage,northWash,northRecess,westSlab,southJambs,storeOffset,boyaLanding,terraceEdge,lectureStudy,classThree,gymThree,gymFour,eastCore,westCore,zone,northRooms,northSpan,greenEntry,fourthOpening,southRoom} from './teaching-plan.js'
import {glassBank,passageGlass,skirting,blueDoor,redSignDoor,partition,canopy,pillar,highWindow,finish,luminaire,exitPanel,base,china,west,pool,slab,grate} from './teaching-kit.js'
import {stairsBay,elevator,westLiftTwo,westHall,eastHall} from './teaching-foyers.js'
import {chalkboard,bench,bin,fireCase,directory,caution,storage} from './teaching-objects.js'
import {classroomLobby} from './teaching-annex.js'
import {pumpBay} from './teaching-forecourt.js'
import {exercise} from './teaching-study.js'
import {awards,cases} from './teaching-displays.js'
import {garden,gallery} from './teaching-court.js'
import {parked} from './cycle-parking.js'
import {terraceParking} from './teaching-drive.js'
import {cycleRow} from './quad-cycles.js'
import {bareTree} from './route-grove.js'
import {topiary} from './topiary.js'

const left=-134.56,right=-86.21,axis=gymFour,limit=9.45,course=11.12

function galleryWalls(ctx,h,s,rear){
  const {b}=ctx,lo=rear?-181.9:-78.15,hi=rear?-142.56:-47.419
  const y=h.level,d=hi-lo
  const g=gallery(ctx,h,lo,hi,rear?westSlab:13.32,limit,s,rear)
  const span=(p,len)=>{
    partition(ctx,p.sub(0,-.09),len,.18,y)
    skirting(b,p,len,y)
  }
  if(!rear&&s===(h.id===3?-1:1)){
    classroomLobby(ctx,h)
    return
  }
  if(!rear&&h.id===3&&s>0){
    const u=g.x-southRoom.door.x,gap=.686
    for(const [a,z] of [[-d/2,u-gap],[u+gap,d/2]])span(g.sub((a+z)/2,0),z-a)
    flatRoom(ctx,h,southRoom)
    const q=x=>g.sub(g.x-x,0)
    chalkboard(b,q(-75.148),y,.882)
    for(let x of [-74.637,-70.741,-64.438,-59.678,-53.938])highWindow(ctx,q(x),y,false,1.203,true)
    for(let x of [-67.63,-56.821,-48.346])blueDoor(ctx,q(x),y,false,'',true)
    bin(ctx,h.f.sub(-76.356,9.973),y)
    bin(ctx,h.f.sub(-48.579,9.978),y)
    return
  }
  if(rear&&s<0&&h.id===2){
    span(g,d)
    return rinseBay(ctx,h,g)
  }
  if(rear&&s>0&&southJambs[h.id]){
    const {x,indent}=southJambs[h.id],a=g.x-x,w=1.016
    // Sink the jamb into the wall to leave the full walking lane clear
    // past the projecting door leaf and its handle.
    span(g.sub((a-w-d/2)/2,0),d/2+a-w)
    span(g.sub((a+w+d/2)/2,0),d/2-a-w)
    const niche=g.sub(a,-indent)
    span(niche,2*w)
    for(const k of [-1,1])partition(ctx,niche.sub(w*k,indent/2),.074,indent,y)
    b.cub(niche,0,y+2.89,indent/2,2*w,.742,indent,china,M.hallWall)
    b.cub(niche,0,y-.038,indent/2,2*w,.079,indent,base,M.hallFloor)
    if(h.id===4)return westGarden(ctx,h,g,false,niche)
    awards(ctx,g.sub(13.792,0),y)
    cases(ctx,g,y)
    redSignDoor(ctx,niche,y,g.sub(a,0))
    blueDoor(ctx,g.sub(7.662,0),y,true,'',false,0x213451,1,0x234e58)
    bin(ctx,g.sub(6.558,2.476),y)
    return
  }
  span(g,d)
  if(rear&&s<0&&h.id===3)return northGarden(ctx,h,g)
  if(!rear&&s<0){
    eastService(ctx,h,g)
    if(h.id===4)eastDoors(ctx,h,g)
    return
  }
  if(rear&&s>0&&h.id===2)return southReturn(ctx,h,g)
  westGarden(ctx,h,g,s<0)
}

function floorDrain(ctx,q,y){
  const {b}=ctx
  b.post(...q(),y+.002,y+.019,.126,0x393c3d,12,.12,M.metal)
  for(let i=-2;i<=2;i++)b.cub(q,.034*i,y+.024,0,.01,.009,.166-Math.abs(i)*.024,0x86837a,M.metal)
}

function endCore(ctx,h,isEast){
  const {site,b}=ctx,s=h.side,y=h.level
  const x=isEast?eastCore:westCore,width=isEast?8.06:8,depth=isEast?26.64:25.05
  const g=h.f.sub(x,0),a=isEast?west:-west
  const id=(isEast?'lobby':'rear')+h.id
  const dim=h.id!==4&&isEast
  finish(ctx,h,g,width,depth,h.name+(isEast?' · 东梯厅':' · 西梯厅'),id,dim?.093:.518)
  canopy(ctx,g,width,depth,3.857,4.512)
  // The lift and the two flights leave a continuous north-south passage.
  const bay=g.sub(isEast?.499:-.575,0,a)
  if(h.id===4){
    fourthLanding(ctx,h,g,isEast)
    terraceLanding(ctx,h,bay,isEast)
    return
  }
  if(isEast&&h.id===3){
    stairsBay(ctx,g.sub(-1.57,-13.316),y,3.851)
    eastStairHall(ctx,h,g)
    exitLanding(ctx,h,true)
    terraceLanding(ctx,h,bay,true)
    return
  }
  landingWindows(ctx,h,g,isEast)
  spineFlight(ctx,bay,y)
  for(let sign of [-1,1]){
    const return3=!isEast&&sign>0&&h.id===3
    const cut=return3?1.349:0
    const face=bay.sub(sign*(5.741-cut/2),0)
    partition(ctx,face.sub(0,-.821),6.912-cut,1.642,y,4.358)
    skirting(b,face,6.895-cut,y)
    const rear=face.sub(0,-1.647,Math.PI)
    skirting(b,rear,6.879-cut,y)
    const edge=face.sub(sign*(3.456-cut/2),-.821,-sign*west)
    skirting(b,edge,1.632,y)
    if(sign===s&&!return3)b.cub(rear,0,2.432,.019,4.453,3.234,.034,0x96a19d,M.glassBrick)
    const lift=!isEast&&sign<0&&h.id!==3
    if(lift){
      blueDoor(ctx,face.sub(.821,0),y,false)
      if(h.id===2)directory(b,face.sub(-1.749,0),y+1.681,'楼梯   →')
    }else if(dim&&sign>0){
      storage(ctx,face.sub(-1.348,.273),y,3)
      storage(ctx,face.sub(1.744,.289),y,2)
    }else if(sign===(isEast?1:-1))elevator(ctx,face,y)
    else{
      blueDoor(ctx,face,y,true)
      if(!return3)directory(b,face.sub(-2.037,0),y+1.582,'洗手间  →')
    }
    const panel=g.sub(3.957*(isEast?1:-1),sign*4.616,-a)
    if(h.id===2&&isEast){
      // The lockers face a continuous white wall. The light ahead comes
      // through the end landing rather than the length of the garden.
      partition(ctx,panel.sub(0,-.042),9.238,.155,y)
      skirting(b,panel.sub(0,.039),9.232,y)
    }else glassBank(ctx,panel,9.213,y,3.836,0xb5c0c1,0,false)
    const z=sign*(depth/2-.091)
    const wall=g.sub(0,z,sign===1?Math.PI:0)
    if(return3){
      const far=westernPassage-2.265,span=far-(x-width/2)
      const back=h.f.sub(far-span/2,12.385,Math.PI)
      partition(ctx,back.sub(0,-.081),span,.174,y)
      skirting(b,back,span,y)
      blueDoor(ctx,h.f.sub(far-1.372,12.386,Math.PI),y,true,'',false)
      // Close the short strip between the end of the wing and the
      // west wall of the glazed entrance, without capping the passage.
      partition(ctx,h.f.sub((left+far)/2,16.542),far-left,8.156,0,4.782,china,M.smallTile)
      floorDrain(ctx,h.f.sub(westernPassage,12.074),y)
    }else if(!isEast&&(h.id===2&&sign>0||h.id===3&&sign<0)){
      const start=x-width/2,stop=northRecess-(h.id===2?storeOffset:0)
      const end=h.f.sub((start+stop)/2,z,wall.a)
      partition(ctx,end.sub(0,-.077),stop-start,.179,y)
      skirting(b,end,stop-start,y)
      if(h.id===2)southBay(ctx,h,false)
      else northLanding(ctx,h,end)
    }else if(isEast&&h.id===2&&sign>0){
      partition(ctx,wall.sub(0,-.083),width,.173,y)
      skirting(b,wall,width-.012,y)
      const window=wall.sub(-2.159,.011)
      b.cub(window,0,y+1.535,.021,2.07,2.979,.051,0x303739,M.metal)
      b.face(window,0,y+1.537,.053,1.93,2.846,0x6c7481,M.studyGlass)
      for(const v of [.331,.666,.994,1.381,2.301])b.cub(window,0,y+v,.056,1.968,.052,.04,base,M.metal)
      b.cub(window,0,y+1.548,.071,.055,2.957,.044,base,M.metal)
      b.cub(wall,2.434,y+1.482,.053,2.849,2.938,.099,0xa4afb5,M.glassBrick)
      directory(b,wall.sub(.094,0),y+1.734,'一层',.668)
      const bank=g.sub(2.275,9.205,Math.PI)
      glassBank(ctx,bank,3.432,y,3.773,0xb5c0c1,2.532,true)
      floorDrain(ctx,g.sub(2.127,8.49),y)
    }else if(!(isEast&&h.id!==4&&sign===s)){
      partition(ctx,wall.sub(0,-.074),width,.181,y)
      skirting(b,wall,width-.019,y)
      if(lift){
        fireCase(ctx,wall.sub(.933,0),y)
      }else{
        highWindow(ctx,wall.sub(-1.947,0),y,true)
        blueDoor(ctx,wall.sub(1.226,0),y,false)
        fireCase(ctx,wall.sub(2.76,0),y)
      }
    }
    const passage=g.sub(0,sign*course)
    if(!dim||sign>0)luminaire(ctx,passage,3.85,dim?.437:.767,true)
    if(sign!==s){
      // The north jamb of this bank abuts the recess wall in 3.
      // Stop its glazing and anti-collision strip at that corner.
      const short=h.id===3&&!isEast
      const entry=g.sub((isEast?-1:1)*(width/2-.071),sign*(short?10.858:11.007),-a)
      if(h.id===2&&!isEast)passageGlass(ctx,entry,3.585,y,3.794,0xb5c0c1,2.677,'Zhixing terrace',-1)
      else glassBank(ctx,entry,short?3.226:3.585,y,3.794,0x375493,2.677,true)
      exitPanel(b,entry.sub(0,-.12,Math.PI),y+2.787)
      if(h.id===3)caution(ctx,entry.sub(1.377,-1.226,Math.PI-.41),y)
      if(h.id===2&&!isEast)b.cub(entry,0,y+.009,-.773,2.287,.018,1.214,0x993732,M.canvas)
    }
  }
  if(!dim)for(let z of [-6.592,0,6.592])luminaire(ctx,g.sub((isEast?1:-1)*2.251,z),3.853,.394)
  for(const z of [-4.996,4.942])luminaire(ctx,g.sub(isEast?-2.513:2.507,z),3.856,dim?.216:.471)
  if(h.id===2&&!isEast)pool(ctx,g.sub(1.601,7.226),4.815,10.413,.748)
  if(h.id===3)exitLanding(ctx,h,isEast)
  terraceLanding(ctx,h,bay,isEast)
}

function corridor(ctx,h,lo,hi){
  const {b}=ctx,s=h.side,y=h.level,w=hi-lo,n=Math.ceil(w/4.49)
  const g=h.f.sub((lo+hi)/2,s*course,s<0?0:Math.PI)
  const shaded=h.id===3&&hi<=axis
  finish(ctx,h,g,w,3.34,h.name+(s<0?' · 北廊':' · 南廊'),(hi<=axis?'rear':'lobby')+h.id,shaded?.094:.646)
  canopy(ctx,g,w,3.34,3.614,4.52)
  const wall=(q,width,outer)=>{
    if(h.id===3)return boyaWall(ctx,q,y,width,outer)
    if(h.id===2&&!outer&&q.x+width/2>northWash.hi){
      for(const [a,z] of [[q.x-width/2,northWash.lo],[northWash.hi,q.x+width/2]]){
        const f=h.f.sub((a+z)/2,-course+1.584,Math.PI)
        partition(ctx,f.sub(0,-.101),z-a,.222,y)
        skirting(b,f,z-a,y)
      }
      washEntry(ctx,h,q)
      northWall(ctx,q,y,width,false)
      return
    }
    partition(ctx,q.sub(0,-.101),width,.222,y)
    skirting(b,q,width,y)
    if(h.id===2)northWall(ctx,q,y,width,outer)
    else if(outer||hi!==right)northDoors(ctx,q,y,width,outer)
  }
  if(h.id===4){
    const panel=(a,z,inner)=>wall(h.f.sub((a+z)/2,-course+(inner?1.584:-1.584),inner?Math.PI:0),z-a,!inner)
    // Keep both door recesses out of the solids and the skirting.
    if(lo===left){
      panel(-129.824,hi,true)
      panel(-129.824,hi,false)
    }else{
      const {x,width}=fourthOpening
      panel(lo,x-width/2,true)
      panel(x+width/2,hi,true)
      // Place the furnishings once, across both pieces of this wall.
      northDoors(ctx,h.f.sub((lo+hi)/2,-course+1.584,Math.PI),y,w,false)
      panel(lo,-90.132,false)
      panel(-87.852,hi,false)
    }
  }else{
    if(h.id===2){
      for(const [a,z] of [[left,westernPassage-2.57],[westernPassage+2.57,hi]])
        wall(h.f.sub((a+z)/2,-course+1.584,Math.PI),z-a,false)
      westLiftTwo(ctx,h)
    }else wall(g.sub(0,1.584,Math.PI),w,false)
    if(lo===left&&h.id===3){
      // The bridge is reached *before* passing through the fire doors.
      // The unlit classroom passage beyond has a continuous outer wall.
      wall(h.f.sub((boyaLanding+hi)/2,12.704,Math.PI),hi-boyaLanding,true)
      pool(ctx,h.f.sub((left+boyaLanding)/2,course),boyaLanding-left,3.34,.633)
      pool(ctx,h.f.sub(boyaLanding+1.933,course),3.867,3.292,.639)
    }else if(lo===left){
      // Leave both classrooms and the green stair doors clear of the skirting.
      const [east,west]=northRooms.map(room=>room.door.x)
      for(const [a,z] of [[lo,westernPassage-1.977],[westernPassage+1.977,greenEntry.x-1.131],
        [greenEntry.x+1.131,west-.686],
        [west+.686,east-.686],[east+.686,hi-4.791]])
        wall(h.f.sub((a+z)*.5,-course-1.584),z-a,true)
    }else wall(h.f.sub((lo+hi-4.791)/2,12.704,Math.PI),w-4.791,true)
    if(hi===right){
      // Both right-hand glances occur at the eastern side of the
      // enclosed passage. The two flights climb in opposite directions.
      const stair=h.f.sub(hi-2.518,s*12.756,s<0?0:Math.PI)
      stairsBay(ctx,stair,y,3.784,'side',h.id===3)
      // Reach the east vestibule across the full depth of the metal sill.
      zone(ctx.site,h,stair.sub(-s*1.351,-1.219),2.696,2.444,h.name+' · 东梯厅','lobby'+h.id)
      const door=h.f.sub(right-.021,s*14.029,west)
      fireDoor(ctx,door,y,0x738a85)
      for(const [z,w] of [[12.569,.718],[15.234,.226]]){
        const post=h.f.sub(right-.02,s*z)
        partition(ctx,post,.277,w,0,3.861)
        b.cub(post,0,y+.083,0,.314,.166,w+.017,base,M.metal)
      }
      b.cub(door,0,y+.002,-.103,2.18,.007,.341,base,M.hallFloor)
      // Meet the slab under the flight as well as the bridge lobby.
      // Stopping at the metal jamb left 68 mm of bare ground.
      ctx.site.platform(...door(0,.055),2.162,.824,door.a,y)
      const label=h.f.sub(right+.094,s*12.573,west)
      directory(b,label,y+2.003,'楼梯',.483)
      b.cub(stair,0,3.685,-.044,4.846,.323,.331,china,M.hallWall)
      b.cub(stair,0,y+.003,.076,4.703,.009,.141,base,M.hallFloor)
      pool(ctx,stair.sub(0,-1.944),4.683,3.61,h.id===2?.251:.106)
      pool(ctx,stair.sub(1.211*s,-1.724),2.173,3.264,h.id===2?.521:.193)
      if(h.id===2)fireDoor(ctx,h.f.sub(right-.032,-course,-west),y,0x748e84)
    }
  }
  if(h.id===2)northLights(ctx,g,w)
  else for(let j=0;j<n;j++){
    const fitting=g.sub(w*((j+.5)/n-.5),0)
    // The middle of the south passage in 3 is dark. The lamp at the
    // turn lights the fire case but the remaining fittings are off.
    if(shaded&&j<n-3){
      b.post(...fitting(),3.547,3.612,.17,0xa0a4a5,12,.18,M.metal)
      b.post(...fitting(),3.531,3.548,.149,0xc0bfba,12,.155,M.panel)
    }else{
      const lamp=shaded&&j===n-2?h.f.sub(boyaLanding+.672,course):fitting
      luminaire(ctx,lamp,3.609,shaded&&j===n-3?.545:.824)
    }
  }
  for(let u of [-w/2+.142,w/2-.142]){
    b.cub(g,u,y+.003,0,.221,.009,3.212,base,M.hallFloor)
    b.cub(g,u,3.492,0,.226,.289,3.271,china,M.panel)
  }
}

function middle(ctx,h){
  const {b}=ctx,s=h.side,y=h.level
  // The right-hand route is always the north aisle. The exposed section
  // comes first in 3 and on the way back in 2 and 4.
  const gym=h.id===3?gymThree:axis
  innerWing(ctx,h,left,right)
  if(h.id===2){
    corridor(ctx,h,left,right)
    for(const plan of northRooms)flatRoom(ctx,h,plan)
  }
  else{
    corridor(ctx,h,left,gym-9)
    corridor(ctx,h,gym+9,right)
    exercise(ctx,h,h.f.sub(gym,s*course,s<0?0:Math.PI),18)
    if(h.id===3){
      classroom(ctx,classThree,h.level)
      ctx.site.roomAt(...classThree()).study=lectureStudy
      pool(ctx,classThree,17.769,10.218,.277)
    }else northStairs(ctx,h)
  }

  // Ground floor rooms surrounding the narrow passage are opaque. The
  // central gym and the common arcade bay are left open in the exterior.
  const spans=h.id===2?[[left,northSpan[0]],[northSpan[1],right]]:[[left,gym-9],[gym+9,right]]
  for(const [a,z] of spans){
    const x0=a!==left||h.id===4?a:h.id===2?-128.518:boyaLanding
    const k=h.f.sub((x0+z)/2,s*16.724,s>0?0:Math.PI)
    if(a===left&&h.id===2){
      // The flight rises north, sharing its landing with the west passage.
      const edge=x0+4.492
      if(z>edge)partition(ctx,h.f.sub((edge+z)/2,-16.724),z-edge,7.792,0,4.782,0xdfdfdb,M.smallTile)
      partition(ctx,h.f.sub((x0+edge)/2,-19.142),edge-x0,2.956,0,4.782,0xdfdfdb,M.smallTile)
    }else if(a===left&&h.id===3){
      // The shallow first flight under the west stair is a real recess.
      const edge=boyaLanding+2.004
      partition(ctx,h.f.sub((edge+z)/2,16.724),z-edge,7.792,0,4.782,0xdfdfdb,M.smallTile)
      partition(ctx,h.f.sub((x0+edge)/2,17.918),edge-x0,5.404,0,4.782,0xdfdfdb,M.smallTile)
    }else if(h.id===4||z===right){
      const rear=a===left
      const clear=rear?4.736:5.131,indent=rear?5.711:h.id===4?5.897:4.424
      const sign=rear||s>0?-1:1
      partition(ctx,k.sub(sign*clear/2,0),z-x0-clear,7.792,0,4.782,0xdfdfdb,M.smallTile)
      partition(ctx,k.sub(-sign*(z-x0-clear)/2,indent/2),clear,7.792-indent,0,4.782,0xdfdfdb,M.smallTile)
    }else partition(ctx,k,z-x0,7.792,0,4.782,0xdfdfdb,M.smallTile)
    const face=k.sub(0,3.946)
    if(h.id===3){pumpBay(ctx,face,z-x0,a===left,y);continue}
    b.face(face,0,2.398,.018,z-x0-.613,2.362,0x8494ab,M.window,Math.max(2,Math.round((z-x0)/3.725)))
    b.cub(face,0,1.172,.058,z-x0,.151,.259,china,M.smallTile)
    for(let j=0;j<(z-x0)/4-1;j++)b.cub(face,j*4-(z-x0)/2+.336,2.38,.041,.407,4.623,.341,china,M.smallTile)
  }
}

function terrace(ctx,h){
  const {b,site}=ctx,s=-h.side,y=h.level,w=right-left,x=(right+left)/2
  const g=h.f.sub(x,13.68*s,s>0?0:Math.PI)
  if(h.id!==3)terraceParking(ctx,h)
  const label=h.name+' · 露台'
  const inset=(terraceEdge-4.074)/2,deck=g.sub(0,inset),d=19.212-2*inset
  slab(ctx,deck,w,d,y,0xa6a4a0,M.schoolDeck)
  site.reserve(...deck(),w,d)
  ;(site.terraces??=[]).push({h,g:deck,label,w,d})
  // Cool light from classroom windows reaches the long stone bands.
  pool(ctx,g.sub(0,-1.93),w-1.14,10.671,.127)
  for(let j=-3;j<=3;j++)b.cub(g,j*6.697,y+.002,inset,.672,.009,d-.032,0x737675,M.schoolDeck)
  for(let v of [-8.093+inset*1.92,-1.978,5.664])b.cub(g,0,y+.007,v,w,.011,.612,0x777977,M.schoolDeck)
  stoneSteps(ctx,g.sub(0,10.68),w,2.149,y+.057,5,-.057)
  for(const side of [-1,1]){
    const p=g.sub((w/2-.721)*side,-2.397,-side*west)
    pool(ctx,p,2.223,2.314,.276)
    const screen=h.id===2&&side>0,trees=h.id===3&&side<0
    const seat=g.sub(14.477*side,screen?2.422:3.506,Math.PI)
    // Walking east across 2, the first row of bicycles precedes
    // the hedge and bench. The dense row in 3 ends by the west tower.
    const bikes=h.id===2?side===-1:side===1
    const row=(count,start,spacing,v,variants,size)=>{
      for(let j=0;j<count;j++){
        const f=g.sub(side*(start-spacing*j),v+(j%2)*.141,.146*Math.sin(j*2.629))
        parked(ctx,f.x,y,f.z,f.a,size,variants[j%variants.length])
        site.block(...f(),.434*size,1.765*size,f.a,'prop',y+1.067*size)
      }
    }
    if(bikes){
      if(h.id===3)row(17,21.914,.713,2.932,[2,1,0,1,1,2,0],.971)
      else if(h.id===2)row(12,20.752,.786,3.095,[4,2,3,0,5],.953)
      else row(7,21.478,.832,2.976,[5,0,1,4,3],.962)
    }
    if(!bikes||h.id===4){
      const chair=bikes?seat.sub(1.974,0):seat
      bench(ctx,chair,y,true)
      pool(ctx,chair,2.635,1.739,.187)
    }
    // The short east group in 2 is below the steps (eastApron).
    const rack=g.sub(15.338*side,13.363)
    if(!screen)cycleRow(ctx,rack,13,.728,h.id*24+side,true,.18)
    // The long hedge in 2 ends before the corner of the glass tower.
    // 3 has two benches along a strip of winter trees, then the cycle row.
    const length=screen?10.243:trees?13.497:6.322
    const pylon=g.sub((screen?10.992:trees?10.634:15.78)*side,screen?4.22:5.277)
    b.cub(pylon,0,y+.173,0,length,.346,1.917,0x8f8d85,M.granite)
    if(h.id===3){
      b.cub(pylon,0,y+.341,0,length-.251,.04,1.658,0x877e4e,M.grass)
      bareTree(ctx,pylon.sub(1.544*side,.152,side*1.75),.737,false,false,{y:y+.337,plane:true,enclosed:true})
      const stop=pylon.sub(-2.237*side,-.317)
      b.post(...stop(),y+.348,y+1.253,.076,china,9,.074,M.metal)
      b.post(...stop(),y+1.246,y+1.283,.088,alloy,9,.083,M.metal)
      if(trees){
        bench(ctx,seat.sub(-7.846,0),y,true)
        for(const u of [-5.326,4.804]){
          const tree=pylon.sub(u,.106,u*.536)
          bareTree(ctx,tree,.661,false,false,{y:y+.337,plane:true,enclosed:true})
        }
        for(const [u,size] of [[-3.421,2.824],[.53,1.89],[2.365,2.573]]){
          topiary(ctx,pylon.sub(u,.194,u*.163),y+.356,2.141,1.682,size,'laurel',true)
        }
      }
    }else{
      topiary(ctx,pylon,y+.342,length-.207,1.739,screen?1.741:.795,screen?'laurel':'privet')
      if(screen){
        bench(ctx,seat.sub(6.946,0),y,true)
        for(const [u,z,size] of [[-4.179,.139,3.292],[-2.283,.109,3.682],[.011,.116,4.437],[2.133,-.122,3.794],[4.084,.104,3.176]]){
          const t=pylon.sub(u,z,u*.313)
          b.post(...t(),y+.347,y+2.947,.132,0x524434,8,.086,M.bark)
          topiary(ctx,t,y+.986,3.466,2.653,size,'laurel',true)
        }
      }
    }
    site.block(...pylon(),length+.03,1.945,pylon.a,'bed',y+(screen?2.149:1.181))
  }
  if(h.id===3){
    for(let j=-3;j<=3;j++)for(let v of [-1.977,3.389]){
      const p=g.sub(j*6.697,v)
      b.cub(p,0,y+.019,0,.613,.011,.601,0x54535b,M.metal)
      grate(b,p,y+.033,.551,.546,0x737476,.008)
    }
  }
  for(let u of [-8.81,8.81])b.cub(g,u,y+.011,7.737,.103,.013,3.291,0xd6b44f,M.stripe)
  for(let j=-4;j<=4;j++){
    b.cub(g,j*1.883,y+.011,7.737,.082,.013,4.297,0xd6b44f,M.stripe,-.704)
    if(j%2===0)b.cub(g,j*1.883,y+.013,7.737,.081,.013,4.297,0xd6b44f,M.stripe,.704)
  }
  for(let t of [-1,1])b.cub(g,0,y+.014,7.737+1.642*t,17.721,.012,.114,0xd6b44f,M.stripe)
}

export function teachingFloor(ctx,h){
  // Keep one pedestrian route along each real gallery centreline. The
  // doors at the two ends of the stair halls open across the aisle edges.
  const aisles=ctx.site.walkAisles??=[]
  for(const side of [-1,1])aisles.push({z:h.z+side*course,left:-181.9,right:-47.419})
  eastHall(ctx,h)
  westHall(ctx,h)
  for(const rear of [false,true]){
    garden(ctx,h,rear?-181.9:-78.15,rear?-142.56:-47.419,limit,rear)
    for(const side of [-1,1])galleryWalls(ctx,h,side,rear)
    endCore(ctx,h,!rear)
  }
  middle(ctx,h)
  terrace(ctx,h)
}
