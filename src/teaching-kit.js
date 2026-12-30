import {M} from './mesh.js'
import {place} from './details.js'
import {point,alloy} from './route-facade.js'
import {decal,schoolScript} from './identity.js'
import {zone} from './teaching-plan.js'

export const china=0xf2f1e9,base=0x353737,ink=0x293f68,blue=0x384b6c
export const west=Math.PI/2
const steel=0x9ba2aa,blueGlass=0x8094ac,edge=0x24364f

// Lighting is stamped once, using the very same frames as the walkable slabs.
// It is independent of visit order, distance to the camera and the clock.
export function pool(ctx,g,w,d,strength,kind=0){
  const a=Math.abs(Math.cos(g.a)),b=Math.abs(Math.sin(g.a))
  ;(ctx.site.schoolLights??=[]).push([g.x,g.z,w*a+d*b,w*b+d*a,strength,kind])
}

// The drain shader takes a single cover in 0..1, not world metres.
// Split long channels into plates and orient the bars across the flow.
export function grate(b,f,y,w,d,metal=0x777874,h=.023){
  const width=Math.max(w,d),depth=Math.min(w,d),n=Math.max(1,Math.round(width/.624))
  const g=w>=d?f:f.sub(0,0,west)
  b.cub(g,0,y-h/2-.006,0,width,h,depth,0x434544,M.metal)
  for(let i=0;i<n;i++){
    const p=g.sub(width*((i+.5)/n-.5),0)
    b.floor(p.x,y,p.z,width/n,depth,metal,p.a,M.drain,[0,0,1,0,1,1,0,1])
  }
}

// A patterned finish can share a single continuous walkable base.
export function slabBase(ctx,g,w,d,y,c,m){
  ctx.b.cub(g,0,y*.5-.056,0,w,y+.102,d,c,m)
  ctx.site.platform(...g(),w,d,g.a,y)
}
export function slab(ctx,g,w,d,y,c=0xdbd7c5,m=M.hallFloor){
  slabBase(ctx,g,w,d,y,c,m)
  ctx.b.floor(g.x,y,g.z,w,d,c,g.a,m)
}
export function finish(ctx,h,g,w,d,label,target,light=.56,stone=false,tone=stone?0xbdbbb6:0xeee6c4,material=stone?M.schoolCourt:M.hallFloor){
  slab(ctx,g,w,d,h.level,tone,material)
  const room=zone(ctx.site,h,g,w,d,label,target)
  pool(ctx,g,w,d,light)
  return room
}
export function canopy(ctx,g,w,d,lo=3.78,hi=4.48){
  ctx.b.cub(g,0,(lo+hi)*.5,0,w,hi-lo,d,china,M.hallCeiling)
  ctx.site.block(...g(),w,d,g.a,'ceiling',hi,lo)
}
export function partition(ctx,g,w,d,y,top=4.5,c=china,m=M.hallWall){
  ctx.b.cub(g,0,(top+y)/2,0,w,top-y,d,c,m)
  // A window or a glazed leaf is not an occluder. Only thin, full-height
  // solid walls that are skipped by the general building test qualify.
  if(!ctx.b.range&&top-y>3&&Math.max(w,d)>3&&Math.min(w,d)<=3)
    ctx.b.walls?.push({x:g.x,y:(top+y)/2,z:g.z,w,h:top-y,d,a:g.a})
  ctx.site.block(...g(),w,d,g.a,'wall',top)
}
// Wall frame is on the finished face, looking into the hall.
export function skirting(b,g,w,y,border=true){
  b.cub(g,0,y+.085,.014,w,.17,.033,base,M.metal)
  if(border)b.cub(g,0,y+.002,.136,w,.009,.22,0x454644,M.hallFloor)
}
export function pillar(ctx,g,y,top=4.37,w=.627,d=w){
  const {b,site}=ctx
  b.cub(g,0,(top+y)/2,0,w,top-y,d,0xe3e3db,M.smallTile)
  b.cub(g,0,y+.118,0,w+.054,.24,d+.054,base,M.metal)
  site.block(...g(),w+.036,d+.036,g.a,'column',top)
}

function round(b,g){
  b.post(...g(),-.059,0,.176,0xb1b8bd,14,.18,M.metal)
  b.post(...g(),-.078,-.058,.149,0xfffdf5,14,.161,M.schoolLight)
}
export function luminaire(ctx,g,y=3.78,power=.77,box=false){
  if(box){
    ctx.b.cub(g,0,y-.026,0,.621,.061,.621,0xb4babf,M.metal)
    ctx.b.cub(g,0,y-.058,0,.568,.014,.568,0xfffdf8,M.schoolLight)
    ctx.b.near(36,()=>{
      for(let i=-2;i<=2;i++)ctx.b.cub(g,i*.108,y-.068,0,.009,.01,.563,0xcfcfc9)
    })
  }else place(ctx,'school:lamp',g,y,round,51,1,1,1,false)
  pool(ctx,g,box?.61:.32,box?.61:.32,power,1)
}
// Long recessed fittings run across the narrow corridors of building 1.
export function tubeLight(ctx,g,y,power=.84){
  place(ctx,'school:tube',g,y,(b,f)=>{
    b.cub(f,0,-.021,0,.306,.052,1.478,0xa7aba7,M.metal)
    b.cub(f,0,-.046,0,.247,.018,1.391,0xe5e2d8,M.panel)
    for(const s of [-1,1]){
      b.cub(f,s*.053,-.058,0,.078,.016,1.338,0xfffdf0,M.schoolLight)
      b.cub(f,0,-.062,s*.69,.273,.023,.091,0xafb4b6,M.metal)
    }
  },58,1,1,1,false)
  pool(ctx,g,.226,1.287,power,1)
}

export function vents(b,g,y=3.78){
  b.cub(g,0,y-.015,0,.591,.034,.591,0xb5b7b8,M.metal)
  for(let j=0;j<4;j++)b.cub(g,0,y-.037-j*.006,0,.49-.116*j,.01,.49-.116*j,j%2?0xdfe0dd:0x838887,M.metal)
}
export function exitPanel(b,g,y){
  b.cub(g,0,y,0,.513,.229,.081,0x4d5850,M.metal)
  b.label(g,0,y,.044,.476,.193,'↖ 安全出口',0xeeffef,{bg:'#03633f',size:24,space:.11})
}

// Variants share jambs, locksets, impact plates and narrow wired glass.
export function doorLeaf(b,g,hand,bright,tone=blue,glass=0x7888a1){
  const metal=0xbbc0bf
  b.cub(g,0,1.109,.046,.874,2.207,.044,tone,M.schoolDoor)
  // The vision panel sits below its beaded surround, with a thin rubber
  // gasket and a second reflection along its lower sill.
  b.cub(g,0,1.637,.074,.269,.714,.019,edge,M.metal)
  b.face(g,0,1.637,.085,.231,.674,0x121822)
  b.face(g,0,1.637,.087,.203,.648,bright?0xf2ead0:glass,M.studyGlass)
  b.cub(g,0,1.302,.092,.229,.016,.027,0x708399,M.metal)
  b.cub(g,0,.068,.072,.844,.083,.011,0x687887,M.metal)
  for(const a of [.227,1.198,2.032])b.cub(g,-hand*.43,a,.079,.022,.089,.024,steel,M.metal)
  const x=hand*.349
  b.cub(g,x,1.011,.076,.061,.213,.025,metal,M.metal)
  b.cub(g,x,.976,.092,.023,.031,.012,0x424440,M.metal)
  b.cub(g,x,1.062,.109,.037,.046,.067,steel,M.metal)
  b.cub(g,hand*.29,1.061,.143,.166,.026,.032,0xd4d6d6,M.metal)
}
function doorModel(b,g,pair,bright,open=false,tone=blue,glass){
  const w=pair?1.79:.9
  b.cub(g,0,1.154,.012,w+.139,2.308,.035,0x202637,M.metal)
  for(const s of [-1,1]){
    b.cub(g,(w*.5+.023)*s,1.154,.047,.064,2.307,.097,edge,M.metal)
    b.cub(g,(w*.5+.036)*s,1.155,.098,.017,2.286,.012,0x526583,M.metal)
  }
  b.cub(g,0,2.261,.051,w+.121,.092,.091,edge,M.metal)
  b.cub(g,0,.011,.108,w,.019,.166,0x424544,M.metal)
  doorLeaf(b,g.sub(pair?-.447:0,0),1,bright,tone,glass)
  if(open){
    const q=g.sub(.683,.397,1.077)
    doorLeaf(b,q,-1,false,0x233151)
    b.cub(q,-.291,1.061,-.029,.166,.026,.032,0xd4d6d6,M.metal)
    b.face(q.sub(0,0,Math.PI),0,1.637,-.022,.217,.653,0xb0a9ac,M.studyGlass)
  }else if(pair)doorLeaf(b,g.sub(.447,0),-1,bright,tone,glass)
}

// The brass plaques end at a partly open blue door under a red display.
// A second closed leaf behind it keeps the room outside the public route.
export function redSignDoor(ctx,g,y,front){
  const {b,site}=ctx
  place(ctx,'school:ajar',g,y,(b,f)=>doorModel(b,f,true,false,true),64)
  const q=g.sub(.683,.397,1.077)
  site.block(...q(),.871,.129,q.a,'prop',y+2.21)
  // A line of light escapes between the door and the dark jamb.
  b.cub(g,.176,y+1.082,.034,.013,2.136,.028,0xffead1,M.schoolLight)
  b.cub(g,.452,y+.034,.041,.68,.024,.029,0xfff1d9,M.schoolLight)
  // Mount on the outer lintel. The jamb is recessed behind it.
  b.cub(front,0,y+2.609,.079,1.067,.305,.172,0x29292c,M.metal)
  b.cub(front,0,y+2.608,.171,.982,.226,.018,0xa20d19,M.panel)
  b.cub(front,0,y+2.452,.101,.866,.019,.081,0xee1f29,M.schoolLight)
  for(const side of [-1,1])b.cub(front,.533*side,y+2.616,.123,.013,.208,.081,0xf12731,M.schoolLight)
  // Only the glow and spacing of the matrix display resolve in the film.
  b.near(27,()=>{
    for(let k=0;k<8;k++)for(let j=0;j<6;j++){
      const u=(k-3.5)*.117+Math.sin(k*8+j*2)*.012,w=.048+.015*((k+j)%3)
      b.face(front,u,y+2.679-j*.024,.185,w,.016,0xff555c,M.schoolLight)
    }
    for(const side of [-1,1])b.cub(front,.429*side,y+2.755,.05,.073,.039,.161,alloy,M.metal)
  })
  // The LED glow crosses the full passage to the tiled pier opposite.
  pool(ctx,g.sub(0,1.667),.882,2.027,.939,3)
}
export function blueDoor(ctx,g,y,pair=true,number='',lit,tone=blue,scale=1,glass=0x7888a1){
  const bright=lit??(Math.sin(g.x*3.14+g.z*7.392)>.217)
  const name='school:'+(pair?'pair':'single')+(bright?':lit':':'+glass)+':'+tone
  place(ctx,name,g,y,(b,f)=>doorModel(b,f,pair,bright,false,tone,glass),67,scale)
  if(number)ctx.b.near(45,()=>{
    ctx.b.cub(g,0,y+2.423,.024,.472,.175,.039,0x9e8151,M.metal)
    ctx.b.label(g,0,y+2.423,.046,.451,.163,number,0xffffff,{bg:'#d6b776',fg:'#242825',size:31,space:.057})
  })
}

// Plain service leaves have a continuous metal skin without glazing.
export function serviceLeaf(ctx,q,y,single=false){
  place(ctx,single?'zhixing:service':'zhixing:store',q,y,(b,f)=>{
    const w=single?.931:1.734
    b.cub(f,0,1.158,.033,w+.088,2.317,.076,0x2a3546,M.metal)
    b.cub(f,0,.014,.097,w,.028,.169,base,M.metal)
    for(let s of single?[1]:[-1,1]){
      const x=single?0:s*w/4,span=single?w:w/2
      b.cub(f,x,1.126,.074,span-.019,2.226,.049,single?0x364763:0x283952,M.schoolDoor)
      const lock=x-s*(span*.5-.132)
      b.cub(f,lock,1.042,.113,.069,.237,.036,alloy,M.metal)
      b.cub(f,lock+s*.064,1.088,.161,.184,.037,.052,alloy,M.metal)
      for(const z of [.189,1.087,2.012])b.cub(f,x+s*(span*.5-.009),z,.111,.024,.109,.032,alloy,M.metal)
    }
    if(single){
      b.cub(f,0,1.912,.113,.418,.182,.022,0xdddcca,M.panel)
      for(let i=-1;i<=1;i++)b.cub(f,i*.077,1.913,.129,.049,.052,.011,0x646057,M.panel)
    }
  },56)
}

export function endDoors(ctx,door,y){
  const {b}=ctx
  serviceLeaf(ctx,door,y)
  b.cub(door,1.145,y+1.329,.034,.138,.159,.074,china,M.panel)
  b.near(35,()=>{
    for(const s of [-1,1]){
      b.cub(door,.62*s,y+2.089,.143,.296,.063,.082,alloy,M.metal)
      b.rod(point(door,.654*s,y+2.13,.18),point(door,.441*s,y+2.202,.148),.013,alloy,5)
      b.rod(point(door,.441*s,y+2.202,.148),point(door,.79*s,y+2.248,.069),.012,alloy,5)
    }
  })
}

export function hallCamera(b,head){
  b.near(35,()=>{
    b.post(...head(),3.381,3.778,.021,alloy,7)
    b.cub(head,0,3.423,-.065,.122,.092,.163,china,M.metal)
    const p=point(head,0,3.417,-.079),end=point(head,0,3.327,.169)
    b.rod(p,end,.052,china,9,.061,M.metal)
    b.rod(end,point(head,0,3.318,.194),.046,0x252728,9,.038,M.glass)
  })
}

// Two red paper strips on blue leaves, with one horizontal sheet above.
export function springDoor(ctx,g,y){
  blueDoor(ctx,g,y,true,'',false)
  const opts={size:36,font:'KaiTi, STKaiti, serif',bg:'#bc3124',fg:'#291f16',space:.24}
  ctx.b.near(43,()=>{
    for(const s of [-1,1])ctx.b.label(g,s*.214,y+1.693,.081,.176,1.004,s>0?'和风贺新春':'瑞气添福寿',0xffffff,{...opts,vert:true})
    ctx.b.label(g,0,y+2.449,.019,1.112,.185,'新春如意',0xffffff,opts)
  })
}

function transom(b,g,bars,lit){
  b.cub(g,0,0,.052,2.804,.728,.115,edge,M.metal)
  for(let i=-1;i<=1;i++){
    const x=i*.903
    b.face(g,x,0,.115,.845,.625,lit?0xe3e1d1:0x818dad,M.studyGlass)
    if(bars){
      for(let k=-2;k<=2;k++)b.cub(g,x+k*.152,0,.155,.024,.662,.037,0x647287,M.metal)
    }else{
      b.cub(g,x,.057,.155,.855,.031,.053,blue,M.metal)
      if(i===0){
        for(const s of [-1,1])b.rod(point(g,x+s*.402,.047,.151),point(g,x+s*.402,-.296,.314),.024,steel,5)
        b.cub(g,x,-.296,.314,.84,.042,.037,steel,M.metal)
      }
    }
  }
}
export function highWindow(ctx,g,y,bars=false,scale=1,lit=false){
  const name='school:'+(bars?'barred':'sash')+(lit?':lit':'')
  place(ctx,name,g,y+2.464,(b,f)=>transom(b,f,bars,lit),65,scale,1,1,false)
}
export function panels(ctx,g,w,y,n,barred=false,red=false){
  const unit=w/n
  for(let j=0;j<n;j++){
    const q=g.sub(unit*(j+.5)-w/2,0)
    if(red&&j===0)springDoor(ctx,q,y)
    else if(j%2===0)blueDoor(ctx,q,y,unit>3.49&&j%4===0)
    else highWindow(ctx,q,y,barred,Math.min(1.39,(unit-.4)/2.8))
  }
}

// Pulls, cable and notice on the shut pair beside the clear passage.
function pull(b,g,x,y){
  const c=0xd1cbbb
  for(const s of [-1,1]){
    const v=s*.107
    b.post(...g(x,v),y+.78,y+1.598,.0184,c,10,.0184,M.metal)
    for(const h of [.89,1.495])
      b.rod(point(g,x,y+h,0),point(g,x,y+h,v),.015,c,8,.015,M.metal)
  }
}
function shutPair(b,g,y,side){
  for(const s of [-1,1])pull(b,g,.109*s,y)
  const pt=t=>point(g,.159*Math.cos(t),y+1.142+.183*Math.sin(t)+.063*Math.cos(t),-.121-.038*Math.cos(t*2))
  for(let i=0;i<16;i++)b.rod(pt(i*Math.PI/8),pt((i+1)*Math.PI/8),.0084,0x403431,6)
  b.cub(g,-.054,y+.941,-.109,.079,.027,.026,0x646462,M.metal)
  b.cub(g,-side*.815,y+1.661,0,.248,.345,.024,0xd5e1d6,M.panel)
}
function handle(b,f,x,y){
  for(const s of [-1,1]){
    b.cub(f,x,y+1.17,s*.117,.027,.786,.029,0xb7b7ab,M.metal)
    for(const a of [.844,1.496])b.cub(f,x,y+a,s*.069,.033,.032,.106,0x82898b,M.metal)
  }
}
export function classroomStrip(b,q,y,side,scale=1){
  const face=q.sub(0,.013*side,side<0?Math.PI:0)
  decal(b,face,-.186*scale,y+1.166,.002,.081*scale)
  schoolScript(b,face,.039*scale,y+1.166,.003,.352*scale)
}
// Paired leaves rest in the open position. Glass outside the free gap is solid
// to the player. The upper light never intersects the top of either leaf.
// Document the initial leaf position separately from the static sidelights.
// These panels can part in either direction of travel without a key press.
export function passageGlass(ctx,g,w,y,top,color,opening,title,held=0){
  glassBank(ctx,g,w,y,top,color,opening,false)
  ;(ctx.site.passageDoors??=[]).push({g,level:y,doors:[0],half:opening*.5,stripe:color,title,held})
}
export function glassBank(ctx,g,w,y,top=3.77,color=0x1e4b91,opening=2.58,swing=true,angle=Math.PI/2-.087,fixedStrip=color){
  const {b,clear,site}=ctx
  const portland=color===0xb8d450||color===0xd1db70
  const rear=color===0x244488
  const ht=2.378,h=top-y,r=opening/2
  const trim=(x,v,t,d)=>b.cub(g,x,y+v,0,t,d,.128,steel,M.metal)
  const pane=(q,width,leaf=false)=>{
    clear.face(q,0,y+ht/2,0,width,ht-.076,0x86b3c6,M.clear)
    for(let v of [.064,ht-.034])b.cub(q,0,y+v,0,width,.067,.069,alloy,M.metal)
    const strip=leaf?color:fixedStrip
    b.cub(q,0,y+1.166,0,width,.103,.019,strip,M.panel)
    b.cub(q,0,y+1.081,0,width,.017,.022,strip)
    // The open classroom leaves show the school strip outside and its
    // pale backing on the inside (particularly clear at 80.4 s in 4).
    const backed=leaf&&color===0x334782
    if(backed)b.cub(q,0,y+1.166,-.013,width,.105,.008,0xdce3dc,M.panel)
    if(width>.329&&strip===color&&!portland&&color!==0xa8b0b4&&color!==0xb5c0c1)b.near(25,()=>{
      for(const s of [1,-1]){
        if(backed&&s<0)continue
        if(rear)for(const i of [-1,0,1])classroomStrip(b,q.sub(i*width/3,0),y,s,.761)
        else if(color===0x334782)classroomStrip(b,q,y,s)
        else b.label(q.sub(0,s*.012,s<0?Math.PI:0),0,y+1.166,0,.414,.067,'南京邮电大学',0xffffff,{size:21})
      }
    })
    site.block(...q(),width,.077,q.a,'wall',y+ht)
  }
  const left=(w-opening)/2
  for(const s of [1,-1]){
    if(left>.035){
      const n=Math.ceil(left/1.36),pitch=left/n
      if((rear||portland)&&n>=2)b.near(28,()=>shutPair(b,g.sub(s*(r+pitch),0),y,s))
      if(portland&&n===1&&r>0)b.near(26,()=>pull(b,g,s*(r+.109),y))
      for(let i=0;i<n;i++){
        const u=r+i*pitch
        pane(g.sub(s*(u+pitch/2),0),pitch-.019)
        trim(s*(u+pitch),h/2,.071,h)
      }
    }
    if(r>.05)trim(r*s,h/2,.08,h)
    if(r>.1&&swing){
      const q=g.sub(s*r,0,s*angle).sub(-s*(r*.475),0)
      pane(q,r*.94,true)
      const school=color===0x334782
      for(let i of [-1,1])b.cub(q,i*r*.466,y+ht/2,0,school?.044:.022,ht,.038,school?0x526c84:steel,M.metal)
      if(rear)pull(b,q,-s*(r*.43-.09),y)
      else handle(b,q,-s*(r*.43-.09),y)
      b.cub(q,0,y+ht-.098,.037,.233,.076,.074,alloy,M.metal)
    }
  }
  trim(0,ht,w,.099)
  if(h>ht+.06){
    trim(0,h-.03,w,.065)
    clear.face(g,0,top-(h-ht)/2,0,w,h-ht-.087,0x91aaba,M.clear)
    for(let j=-1;j<=1;j++)if(Math.abs(j*1.25)<r-.3)trim(j*1.25,ht+(h-ht)/2,.049,h-ht)
  }
}
