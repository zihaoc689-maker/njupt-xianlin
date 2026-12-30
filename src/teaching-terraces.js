import {fourthDeck,blueSash,condenserRow} from './teaching-four-deck.js'
import {westernPassage,northWash,gymDepth,gymThree,gymFour,terraceEdge,terracePortal,landingPanes} from './teaching-plan.js'
import {M} from './mesh.js'
import {hall} from './architecture.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {curtain,alloy} from './route-facade.js'
import {castLetter} from './lettering.js'
import {partition,china,pool,slab,canopy} from './teaching-kit.js'
import {rails} from './teaching-wing.js'

// Continuous bands of blue curtains along the terrace. Mullions, rain
// hoods and short sections of grillwork project past the tile surface.
function classroomBay(b,g){
  b.cub(g,0,1.455,0,3.611,2.938,.172,0x373d43,M.panel)
  curtain(b,g,0,.069,.094,3.447,2.763,4,[2.135],0x92a4cb,0x757981,.057)
  b.cub(g,0,.024,.153,3.775,.141,.416,china,M.smallTile)
  b.cub(g,0,2.946,.139,3.856,.148,.556,0xc6c9c9,M.smallTile)
  for(const s of [-1,1]){
    b.cub(g,1.838*s,1.464,.126,.112,2.92,.366,china,M.smallTile)
    b.cub(g,1.56*s,1.101,.143,.288,2.041,.028,0x6572a2,M.canvas)
  }
  for(let x=-1.542;x<1.65;x+=.438)b.cub(g,x,2.477,.162,.027,.644,.042,alloy,M.metal)
}

function plantRack(ctx,p,y,floors){
  const {b,site}=ctx
  for(let i=0;i<floors;i++){
    const base=y+i*.829
    place(ctx,'ac',p.sub(0,.427),base+.46,acUnit,84)
    for(let side of [-1,1])b.cub(p,.421*side,base+.077,.41,.051,.062,.776,alloy,M.metal)
  }
  for(let side of [-1,1])b.cub(p,side*.574,y+.418*floors,.115,.053,.852*floors,.086,0x7d837e,M.metal)
  site.block(...p(0,.436),1.223,.818,p.a,'prop',y+.848*floors)
}

// 22.1–23.7 s on the north terrace of 3. To the west of the grille
// are three tall condensers. A low single unit stands on the east side.
// The baffle bars do not continue through the glass above.
function northService(ctx,g,y){
  const {b}=ctx
  const frame=0x6c7377
  b.cub(g,0,y+1.702,.019,3.573,3.262,.102,0x3d4547,M.panel)
  for(const x of [-1.698,0,1.698])b.cub(g,x,y+1.672,.109,.079,3.315,.103,frame,M.metal)
  for(const v of [.061,.563,2.763,3.265])b.cub(g,0,y+v,.11,3.451,.064,.109,frame,M.metal)
  for(const s of [-1,1]){
    b.face(g,s*.852,y+3.014,.083,1.605,.424,0x727e86,M.studyGlass)
    b.face(g,s*.852,y+1.668,.088,1.582,2.116,0x424a52,M.studyGlass)
    b.cub(g,s*1.786,y+1.67,.062,.135,3.333,.301,0xcccac0,M.smallTile)
    b.cub(g,s*.094,y+1.396,.2,.043,.687,.088,alloy,M.metal)
  }
  b.cub(g,0,y+.052,.31,3.735,.07,.368,0x95958b,M.granite)
  b.near(62,()=>{
    for(let j=-15;j<=15;j++)if(j)
      b.cub(g,.106*j,y+1.406,.127,.026,2.655,.034,0x8c9192,M.metal)
  })
  condenserRow(ctx,g.sub(-2.376,.433),y,[1])
  condenserRow(ctx,g.sub(3.189,.438),y,[2,2,2])
  pool(ctx,g.sub(0,.95),3.894,2.141,.109)
}

// Keep the lights behind the sash bars. Blue curtains close different
// portions of the panes on successive floors and stay fixed as one turns.
function curtainBay(b,g,closed){
  b.cub(g,0,1.455,0,3.611,2.938,.16,0x363e47,M.panel)
  b.face(g,0,1.472,.082,3.512,2.776,0xfff9e9,M.studyGlass)
  for(const s of [-1,1]){
    const w=closed?1.624:(s<0?.432:.316)
    b.face(g,s*(1.676-w/2),1.481,.092,w,2.689,closed?0x5063c0:0x637ed4,M.studyGlass)
    for(let j=0;j<(closed?8:2);j++)
      b.cub(g,s*(1.589-.195*j),1.477,.096,.065,2.656,.038,0x485caa,M.studyGlass)
    b.cub(g,1.847*s,1.444,.13,.117,2.939,.314,china,M.smallTile)
  }
  for(let j=-2;j<=2;j++)b.cub(g,j*.876,1.45,.159,.061,2.837,.083,0x565d67,M.metal)
  for(const v of [.066,1.161,2.213,2.826])b.cub(g,0,v,.156,3.57,.058,.104,0x535d68,M.metal)
  for(const v of [.013,2.912])b.cub(g,0,v,.117,3.782,.123,.471,china,M.smallTile)
}

function towerFins(b,f){
  for(let k=-17;k<=17;k++)
    b.cub(f,k*.222,1.944,.021,.047,3.34,.146,0x9e9f98,M.metal)
  for(const v of [.31,3.606])b.cub(f,0,v,0,7.959,.071,.24,0x666e71,M.metal)
}

export function innerWing(ctx,h,lo,hi){
  const {b}=ctx,s=h.side,y=h.level,w=hi-lo,edge=terraceEdge
  const depth=20.609+edge
  const end=h.f.sub((lo+hi)/2,-s*edge,s>0?Math.PI:0)
  const fourth=h.id===4,recess=fourth?edge+2.044:0
  // Keep the facade facing the northern passage fixed as the centre
  // of the south elevation steps back over the glass exercise hall.
  hall(ctx,end.sub(0,-(depth+recess)*.5),w,depth-recess,4,'teach',{y:4.79,floor:4.048,skip:[0,1,3],bay:4.014,flat:true})
  const wallDepth=9.311+edge
  if(h.id===3){
    const remaining=hi-gymThree-9
    partition(ctx,end.sub((remaining-w)/2,-wallDepth/2),remaining,wallDepth,0,4.706,china,M.smallTile)
    // The existing lecture room occupies the western bay. Across the
    // middle, the deck continues under cover to the glass exercise hall.
    b.cub(end,w/2-9,2.389,-.033,18,4.786,.16,china,M.smallTile)
    const d=edge+2.044,port=h.f.sub(gymThree,(2.044-edge)/2,Math.PI)
    const sill=11.12-gymDepth/2
    slab(ctx,h.f.sub(gymThree,(sill-edge)/2,Math.PI),18,edge+sill,y,0x92918d,M.schoolDeck)
    canopy(ctx,port,18,d,3.878,4.824)
    for(const s of [-1,1]){
      const p=port.sub(8.924*s,0,s>0?-Math.PI/2:Math.PI/2)
      partition(ctx,p,d+.044,.181,0,4.753,china,M.smallTile)
      plantRack(ctx,p.sub(s*.598,.105),y,2)
    }
    for(let u of [-6.736,0,6.736])b.cub(port,u,y+.004,0,.67,.009,d-.002,0x747471,M.schoolDeck)
    pool(ctx,port,17.81,d-.083,.109)
  }else if(h.id===4){
    fourthDeck(ctx,h,end,lo,hi)
    for(const [a,z] of [[lo,gymFour-9],[gymFour+9,hi]]){
      const wing=end.sub((a+z)/2-end.x,-recess*.5),w=z-a
      b.cub(wing,0,12.886,0,w,16.193,recess+.049,0xd9d9d1,M.smallTile)
      b.cub(wing,0,20.836,0,w+.211,.443,recess+.653,china,M.clad)
      b.cub(wing,0,21.192,0,w+.444,.411,recess+.912,0xcdd0cc,M.clad)
      b.cub(wing,0,21.422,0,w-.094,.103,recess,0x9a9da0,M.roof)
      b.cub(wing,0,4.31,0,w,.986,recess+.05,china,M.smallTile)
      const pipe=end.sub((a===lo?z-.243:a+.243)-end.x,.184)
      b.post(...pipe(),y,20.762,.069,0x9a9996,8,.069,M.metal)
      for(let j=0;j<10;j++)b.post(...pipe(),1.261+j*2,1.325+j*2,.084,alloy,8,.084,M.metal)
    }
  }else{
    // The recessed lift lobby at 2-111 opens on the south side of the
    // north corridor, opposite the approach to the western bridge.
    const a=westernPassage-2.57,z=westernPassage+2.57
    const fill=(x0,x1,back)=>partition(ctx,h.f.sub((x0+x1)/2,(edge+back)/2),x1-x0,edge-back,0,4.71,china,M.smallTile)
    fill(lo,a,-9.311);fill(a,z,-5.372)
    fill(z,northWash.lo,-9.311);fill(northWash.hi,hi,-9.311)
    fill(northWash.lo,northWash.hi,northWash.back+.149)
    b.cub(end,westernPassage-end.x,4.273,-edge-7.38,5.142,1.027,4.028,china,M.smallTile)
  }
  const open=h.id===3
  for(const [a,z] of open?[[lo,gymThree-9],[gymThree+9,hi]]:h.id===4?[[lo,lo+3.71],[gymFour+9,hi]]:[[lo,hi]])
    b.cub(end,(end.x-(a+z)/2)*s,y+.211,.011,z-a,.44,.197,0x797e83,M.granite)
  for(let j=0;j<5;j++){
    const floor=j===0?y:4.79+(j-1)*4.048
    if(fourth){
      for(const [a,z,v]of [[lo,gymFour-9,0],[gymFour-9,gymFour+9,-recess],[gymFour+9,hi,0]])
        b.cub(end,(a+z)*.5-end.x,floor+3.72,.171+v,z-a,.262,.46,0xc3c7ca,M.smallTile)
    }else b.cub(end,0,floor+3.72,.171,w,.262,.46,0xc3c7ca,M.smallTile)
    for(let i=0;i<10;i++){
      const middle=fourth&&i>=3&&i<=6
      const x=middle?gymFour-end.x+4.5*(i-4.5):w*((i+.5)/10-.5)
      const q=end.sub(x,.169-(middle?recess:0))
      if(!j&&open&&Math.abs(q.x-gymThree)<10.9)continue
      if(open&&!j&&i===1){
        northService(ctx,q,y)
        continue
      }
      if(h.id===4&&j===0){
        if(i===1||i===2)blueSash(ctx,q,y+.085,i===1?2:1)
        if(i>=7)blueSash(ctx,q.sub(0,.147),y+.085,0)
        if(i>=7)pool(ctx,q.sub(0,.701),3.657,1.147,.339,2)
        continue
      }
      if(fourth&&j>=1&&j<=3&&(i===1||i===2||i===7||i===8||(middle&&(i+j)%3!==0))){
        blueSash(ctx,q.sub(0,.147),floor+.479,0)
        continue
      }
      // 59.9–63.8 s in 2 and 22–25 s in 3. Keep the less illuminated
      // central bay separate from these two banks of bright classrooms.
      if(!fourth&&j>0&&j<4&&(i<4||i>5)){
        const closed=open?(i+j)%3===2:(i+2*j)%4!==0
        place(ctx,'school:lit-sash'+closed,q,floor+.561,(b,f)=>curtainBay(b,f,closed),146,1,1,1,false)
      }else place(ctx,'school:terrace-window',q,floor+.561,classroomBay,151,1,1,1,false)
      if(!j)pool(ctx,q.sub(0,.364),3.166,.503,.171)
    }
  }
  for(let side of [-1,1]){
    if(fourth)continue
    const q=end.sub(17.009*side,.22)
    if(!open||side>0){
      plantRack(ctx,q,y,2)
      plantRack(ctx,q.sub(1.327*side,0),y,1)
    }
    b.post(...end(side*14.51,.332),y,20.58,.071,0xa3a299,7,.071,M.metal)
    b.near(52,()=>{
      for(let k=0;k<10;k++)b.post(...end(side*14.51,.332),y+.274+k*1.91,y+.341+k*1.91,.103,0x858786,8,.103,M.metal)
    })
  }
}

function stairWindow(b,g,lit){
  b.cub(g,0,1.044,0,1.969,2.146,.113,0x656c70,M.metal)
  curtain(b,g,0,.042,.062,1.853,2.044,2,[1.57],0xabb8bf,0x8f9293,.053)
  // The recessed landing panes have a warm, fixed light behind them.
  for(let s of [-1,1]){
    b.face(g,s*.463,.83,.071,.85,1.505,lit?0xf5e8bf:0x74818a,M.studyGlass)
    b.face(g,s*.463,1.852,.071,.85,.41,lit?0xe5d7ae:0x62717e,M.studyGlass)
  }
  b.cub(g,0,.033,.107,2.081,.123,.293,china,M.smallTile)
}

// Looking back toward the avenue in 2 and 4, the smaller landing windows
// are on the left, the open door is central, and the glass tower is on the
// right. Building 3 presents this same arrangement to the north instead.
export function terraceLanding(ctx,h,bay,east){
  const {b}=ctx,sign=-h.side*(east?1:-1)
  const tower=bay.sub(0,-2.289,Math.PI),outer=tower.sub(0,2.272)
  b.cub(tower,0,12.459,0,18.322,15.951,4.434,0xcacbc3,M.smallTile)
  b.cub(tower,0,20.426,0,18.699,.386,4.92,china,M.smallTile)
  for(let i=1;i<5;i++){
    const base=4.524+(i-1)*3.937
    for(const j of [0,1,2]){
      const lit=(i+j+(east?1:0)+h.id)%4!==1
      const q=outer.sub(sign*landingPanes[j],.051)
      place(ctx,'school:stair-sash'+lit,q,base+.806,(b,f)=>stairWindow(b,f,lit),135,.687,1,1,false)
    }
    const q=outer.sub(-4.288*sign,0)
    b.cub(q,0,base+1.992,0,7.294,3.39,.143,0x74909a,M.glassBrick)
    b.cub(q,0,base+.072,.104,8.535,.306,.412,china,M.smallTile)
    for(const [z,w] of [[11.098,3.409],[terracePortal,2.317]]){
      const head=outer.sub(z*sign,0)
      b.cub(head,0,base+1.961,-.133,w+.483,3.98,.473,china,M.smallTile)
      curtain(b,head,0,base+.306,.117,w,3.293,3,[2.326],0x9fabba,alloy)
      rails(b,head.sub(0,.433),base+.139,w+.023,3)
      b.cub(head,0,base+.057,.216,w+.658,.27,.814,0xbfc0bc,M.smallTile)
    }
  }
  const stem=outer.sub(18.578*sign,.671)
  b.cub(stem,0,10.508,-.378,10.988,21.047,.976,0xc8cac6,M.smallTile)
  b.cub(stem,0,20.926,.136,11.162,.276,1.56,china,M.smallTile)
  const facade=stem.sub(-1.337*sign,.116)
  for(let i=0;i<5;i++){
    const floor=.444+i*4.067
    b.cub(facade,0,floor+1.941,.107,7.914,3.857,.266,0x8d9da0,M.glassBrick)
    b.cub(facade,0,floor+.077,.185,8.246,.371,.671,china,M.smallTile)
    b.cub(facade,0,floor+.307,.216,8.264,.079,.762,0x7e8485,M.metal)
    place(ctx,'school:tower-fins',facade.sub(0,.368),floor,towerFins,89,1,1,1,false)
  }
  const title=stem.sub(4.203*sign,.183)
  b.cub(title,0,10.561,.102,2.762,20.422,.416,0xdddfd8,M.smallTile)
  if(h.id===2&&east)castLetter(b,title,0,12.426,.412,1.69,7.246,.105,'知行楼',0x263e74,0x424a66,{size:56,space:.321,vert:true})
  ctx.site.block(...stem(),10.991,1.142,stem.a,'wall',21.154)
  pool(ctx,outer.sub(4.18*sign,.217),6.694,.518,.214)
}
