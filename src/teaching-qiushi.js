import {M} from './mesh.js'
import {hall,solid,kai} from './architecture.js'
import {rails} from './teaching-wing.js'
import {flags} from './teaching-flags.js'
import {decal,relief} from './identity.js'
import {castLetter} from './lettering.js'
import {point,stoneSteps,alloy} from './route-facade.js'
import {halls,names,zone} from './teaching-plan.js'
import {cycad,northPrint,northMachines,westApron} from './teaching-qiushi-props.js'
import {parked} from './cycle-parking.js'
import {place} from './details.js'
import {atrium,elevator,stairsBay} from './teaching-foyers.js'
import {gallery,garden} from './teaching-court.js'
import {china,base,west,finish,pool,slab,canopy,partition,skirting,pillar,luminaire,hallCamera,tubeLight,blueDoor,glassBank,exitPanel} from './teaching-kit.js'
import {chalkboard,classArrow,bin,washTools,caution} from './teaching-objects.js'

// The glazed poster by the lime stripe has two rows of gold on a pale
// map. In the video the lettering dissolves into reflections. Keep the
// two rows as strokes rather than inventing a slogan.
function mapDisplay(ctx,p,y){
  const {b}=ctx
  partition(ctx,p.sub(0,-.092),3.176,.188,y,3.912)
  skirting(b,p,3.176,y,false)
  const uv=b.atlas.draw('school:world',404,233,(c,w,h)=>{
    const wash=c.createLinearGradient(0,0,0,h)
    wash.addColorStop(0,'#a5cde7');wash.addColorStop(.65,'#bedcf2');wash.addColorStop(1,'#83b4da')
    c.fillStyle=wash;c.fillRect(0,0,w,h)
    c.save()
    c.translate(214,126);c.scale(.909,-1.043)
    const land=(...coords)=>{
      c.fillStyle='#8eb9df';c.strokeStyle='#97bee0';c.lineWidth=.83;c.beginPath()
      for(let j=0;j<coords.length;j+=2)c.lineTo(coords[j],coords[j+1])
      c.closePath();c.fill();c.stroke()
    }
    land(-17,16,-6,34,12,37,30,31,41,11,51,11,45,1,38,-12,30,-31,19,-34,11,-16,10,3,-4,4,-13,9)
    land(-9,36,-4,45,-5,49,9,53,6,59,21,71,39,69,48,65,52,71,95,79,129,72,160,66,180,68,166,62,156,50,149,62,137,55,127,39,121,38,121,31,111,21,107,22,108,11,105,8,98,16,103,2,95,11,92,23,86,21,78,8,72,19,65,25,54,26,49,29,57,22,44,13,35,29,25,38,17,39,13,44,17,39,7,43,2,43,0,37)
    land(7,54,8,59,16,67,28,71,32,65,23,65,21,60,17,56)
    land(112,-22,123,-15,131,-12,137,-15,143,-11,153,-27,148,-37,134,-32,117,-35)
    land(192,66,207,72,220,70,229,68,240,70,255,70,279,68,296,57,308,48,283,40,276,26,269,30,264,21,271,18,278,9,273,8,246,23,240,37,233,45,230,55,217,59,208,61,196,55,203,63)
    land(279,8,292,12,310,6,320,-3,325,-7,316,-21,300,-40,293,-55,289,-46,287,-22,280,-9)
    land(-74,11,-68,12,-50,6,-40,-3,-35,-7,-44,-21,-60,-40,-67,-55,-71,-46,-73,-22)
    land(300,81,319,83,344,77,316,60)
    for(const [x,z] of [[-3,54],[139,36],[143,43],[121,24],[122,14],[110,0],[130,-4],[49,-18],[172,-44],[167,-47],[145,-6],[100,-4]])land(x-2,z-3,x+1,z+3,x+2,z+1,x,z-3)
    c.restore()
    c.fillStyle='#8fb7dc';c.beginPath()
    c.moveTo(0,h);c.bezierCurveTo(97,191,227,228,404,198);c.lineTo(w,h);c.fill()
    c.save()
    c.globalAlpha=.78;c.filter='blur(2.2px)'
    for(let j=0;j<2;j++)for(let i=0;i<7;i++){
      const x=69+i*36,t=68+j*56
      c.fillStyle='#eaca92'
      for(let k=0;k<4;k++){
        c.fillRect(x+2,t+k*8,20+5*Math.cos(i+k),5)
        c.fillRect(x+7*k,t+3,4,23+4*Math.sin(i*5+k))
      }
    }
    c.restore()
    c.fillStyle='rgba(253,249,231,.28)'
    for(let i=0;i<4;i++)c.fillRect(w-118+i*29,31-i*5,23,63+i*5)
  })
  b.cub(p,0,y+1.637,.067,2.754,1.594,.115,0xf2eedb,M.panel)
  b.face(p,0,y+1.637,.13,2.482,1.404,0xf4f7f8,M.sign,1,1,uv)
  for(const s of [-1,1]){
    for(let j=0;j<(s<0?4:2);j++)
      b.cub(p,(1.332+j*.056)*s,y+1.637,.117,.039,1.989,.116,0x923a38,M.wood)
    b.cub(p,0,y+1.637+s*.827,.152,3.13,.047,.096,0x863132,M.wood)
  }
  const art=b.atlas.draw('school:qiushi-print',81,186,(c,w,h)=>{
    c.fillStyle='#f7f6ef';c.fillRect(0,0,w,h)
    for(let i=0;i<16;i++){
      c.save();c.translate(w/2+Math.sin(i*3.757)*17,17+i*9.7);c.rotate(i*.795-.86)
      c.fillStyle=['#363131','#474749','#d6b945','#606466','#ad4535','#406486'][i%6]
      c.fillRect(-1,-(i%3?7:19),i%4+2,i%3?15:35)
      c.restore()
    }
    c.strokeStyle='#464746';c.lineWidth=1.73
    c.beginPath();c.moveTo(23,14);c.lineTo(58,86);c.moveTo(9,64);c.lineTo(66,35);c.stroke()
  })
  const post=p.sub(-1.922,-.126)
  partition(ctx,post,.666,.463,y,3.791,0xd2d2cf,M.metal)
  b.face(post,0,y+1.994,.237,.604,1.388,china,M.sign,1,1,art)
  skirting(b,post.sub(0,.241),.677,y,false)
}

// The 1F teaching rooms at Qiushi use pale blue single leaves, short
// four-light transoms and paired door stops. The store doors are solid.
function classroom(ctx,g,y,lit=true,tone=lit?0x6ec2e5:0x5997b2){
  blueDoor(ctx,g,y,false,'',lit,tone)
  ctx.b.near(37,()=>{
    // The paint continues around the jambs and the slim bead of the
    // vision panel. The outer frame is a shade darker than the leaf.
    const b=ctx.b,c=0x548099
    for(const s of [-1,1]){
      b.cub(g,s*.469,y+1.146,.112,.066,2.291,.017,c,M.metal)
      b.cub(g,s*.115,y+1.638,.089,.019,.703,.014,tone,M.schoolDoor)
    }
    b.cub(g,0,y+2.278,.111,.997,.061,.016,c,M.metal)
    b.cub(g,0,y+1.302,.109,.241,.023,.019,c,M.metal)
    for(const u of [.517,.608]){
      const tip=point(g,u,y+.991,.103)
      ctx.b.rod(point(g,u,y+.991,.011),tip,.032,0x363a3e,8,.039)
      ctx.b.rod(tip,point(g,u,y+.991,.123),.028,0xa44242,8,.019)
    }
  })
}
function transom(ctx,g,y,scale=1,lit=true){
  place(ctx,'school:qiushi-glass'+lit,g,y+2.522,(b,f)=>{
    b.cub(f,0,0,.027,2.572,.803,.083,0x485d73,M.metal)
    for(const j of [-1.5,-.5,.5,1.5]){
      b.face(f,.617*j,0,.074,.579,.693,lit?0xe6edf6:0x8498e3,M.studyGlass)
      b.cub(f,.617*j,.364,.078,.605,.035,.051,0x8595a2,M.metal)
      if(j<1)b.cub(f,.617*(j+.5),0,.082,.041,.711,.048,0x5e7080,M.metal)
    }
    b.cub(f,0,-.407,.079,2.599,.038,.167,0xa4a9a9,M.metal)
  },70,scale,1,1,false)
}

function washCorner(ctx,h){
  const {b}=ctx,y=h.level,g=h.f.sub(-70.208,-9.125,Math.PI)
  washTools(ctx,g,y)
  // 15.4–15.9 s, just inside the grass return by the taps.
  b.near(26,()=>{
    const z=y-.114
    for(const [k,x] of [-67.846,-68.411].entries()){
      const [px,pz]=h.f(x,-8.964-k*.173),r=k?.066:.123,t=z+r*1.65
      b.post(px,pz,z-.005,t,r*.736,k?0x887045:0xb16445,11,r,M.ceramic)
      b.post(px,pz,t-.026,t+.008,r*1.079,0xcf815b,11,r*1.093,M.ceramic)
      b.post(px,pz,t+.007,t+.009,r*.938,0x473827,11)
      if(!k)for(let i=0;i<7;i++){
        const a=i*2.391
        b.rod([px,t,pz],[px+Math.cos(a)*.076,t+.107+.054*Math.sin(i),pz+Math.sin(a)*.076],
          .011,0x52793b,5,.029)
      }
    }
  })
  // The small blue bin and the bags on the opposite return both sit out
  // of the travel lane, under the garden side of a tiled column.
  for(const side of [-1,1]){
    const q=h.f.sub(-60.521+(side<0?.632:-.647),side*9.812,-side*.183)
    bin(ctx,q,y)
    if(side>0){
      for(const s of [-1,1]){
        const p=q.sub(s*.074,.021,.8*s)
        b.ball(p.x,y+.578,p.z,.119,.164,.129,s<0?0xc7baa0:0xece6d8,7,4,M.canvas)
        b.cub(p,0,y+.734,.019,.09,.067,.069,china,M.canvas)
        b.cub(p,.079,y+.593,-.071,.089,.106,.068,0xc64535,M.canvas)
      }
      b.cub(q,.021,y+.174,.409,.307,.333,.286,0xac352b,M.panel)
      b.cub(q,.021,y+.229,.409,.329,.049,.294,china,M.panel)
      ctx.site.block(...q(.021,.409),.329,.294,q.a,'prop',y+.341)
    }
  }
}

function flagHall(ctx,h){
  const {b,site}=ctx,g=h.door,y=h.level
  const center=g.sub(0,-8.2)
  finish(ctx,h,center,26.64,17.002,names[1],'lobby1',.808,true)
  atrium(ctx,h,center,4.647,true)
  const q=g.sub(0,-12.139)
  partition(ctx,q.sub(0,-.632),5.351,1.26,y,8.985,china,M.panel)
  const back=q.sub(0,-1.268,Math.PI)
  b.cub(back,0,2.021,.023,5.36,3.824,.056,0x989a93,M.smallTile)
  skirting(b,back.sub(0,.055),5.327,y,false)
  b.cub(back,1.718,y+1.337,.105,.564,.791,.11,0x7b8180,M.metal)
  b.face(back,1.718,y+1.337,.166,.497,.719,0xbec1b7,M.panel)
  b.cub(q,0,2.952,.092,2.352,5.426,.192,0xe8c7b7,M.limestone)
  b.cub(q,0,4.201,.191,2.363,.021,.023,0x887261,M.metal)
  b.cub(q,0,5.683,.133,2.353,2.911,.181,0xe8c9ba,M.limestone)
  relief(b,q,0,5.399,.234,1.587)
  for(const [j,c] of [...'厚德弘毅求是笃行'].entries()){
    castLetter(b,q,(j%2-.5)*.662,3.429-Math.floor(j/2)*.654,.249,.678,.686,.048,
      c,0xd5d0c4,0x927c6c,{size:39,font:kai})
  }
  b.cub(q,0,y+.096,.173,5.352,.191,.194,0xc9b08f,M.limestone)
  b.cub(q,0,y+.006,2.883,5.397,.012,3.934,0x7c3629,M.canvas)
  b.cub(q,0,y+.008,2.883,5.348,.016,3.889,0xc97465,M.canvas)
  for(const s of [-1,1]){
    const bay=q.sub(s*5.337,0)
    // From the south gallery at 31–32 s the two rows of flags are
    // silhouetted against the foyer. Leave both openings clear all
    // the way back to the freestanding core under the crest.
    const rear=bay.sub(0,-2.536)
    pillar(ctx,rear.sub(s*2.482,0),y,4.007,.456,1.025)
    b.cub(rear,0,3.754,0,5.383,.527,1.035,0xd3d5cb,M.smallTile)
    b.cub(rear,0,y+.116,0,5.284,.232,.328,base,M.granite)
    b.cub(rear,0,y+.246,0,5.292,.052,.367,0xabaca5,M.granite)
    site.block(...rear(),5.284,.328,rear.a,'prop',y+.272)
    const post=q.sub(8.141*s,-.282)
    pillar(ctx,post,y,4.883,.681)
    b.cub(post,0,y+2.144,.358,.607,1.356,.044,0x72c4de,M.panel)
    decal(b,post,-.151,y+2.653,.387,.197)
    // The pale columns of writing on the matching cyan posters are
    // too small to identify. Only their spacing and heading are clear.
    b.near(32,()=>{
      for(let i=0;i<2;i++)for(let j=0;j<8+i;j++){
        b.face(post,.179-i*.124,y+2.586-j*.117,.385,.057,.064,0xb2e2eb,M.panel)
      }
      for(let j=0;j<(s<0?2:4);j++){
        const u=(j+.381)*.104*s
        b.cub(q,2.731*s+u,y+.337,.014,.089,.094,.042,0xe5dfca,M.metal)
        for(const x of [-.016,.016])b.face(q,2.731*s+u+x,y+.336,.038,.008,.021,base)
      }
    })
    b.cub(bay,-s*2.458,2.037,-.278,.469,3.653,.563,0xb7b8b9,M.panel)
    b.cub(bay,-s*2.458,y+.069,-.278,.484,.139,.579,base,M.metal)
    b.cub(bay,0,4.031,-.46,5.376,1.281,.619,china,M.panel)
    b.cub(bay,0,3.427,-.463,5.193,.075,.607,0x989998,M.metal)
    b.label(bay,0,4.175,-.143,2.914,.492,s<0?'波特兰学院':'海外教育学院',0x2f4790,{size:47,space:.169})
    b.label(bay,-s*.121,3.781,-.147,s<0?2.856:3.53,.261,s<0?'Portland Institute':'College of Overseas Education',0x354982,{font:'Georgia, serif',size:23,space:.041})
    // Narrow return next to the last flag, evident when walking
    // out of the south gallery alongside the two blue doors.
    if(s<0){
      const board=bay.sub(-2.28,-.627,-2.924)
      partition(ctx,board,.986,.105,y,y+2.18,0xbbbbb5,M.panel)
      b.cub(board,0,y+1.076,.056,.903,2.116,.018,0xe1e4e1,M.metal)
      b.cub(board,0,y+.074,.011,1.015,.129,.392,alloy,M.metal)
    }
    flags(b,bay,y,s)
    site.block(...bay(0,-.256),5.147,2.183,bay.a,'prop',y+3.194)
    const wall=g.sub(13.164*s,-8.23,-s*west)
    // There is no glass partition to cross between the carpet and
    // either gallery. The lime stripes belong to the east entrance.
    const width=11.056
    const span=wall.sub(s*(width-16.953)/2,0)
    partition(ctx,span.sub(0,-.083),width,.167,y)
    skirting(b,span,width-.015,y,false)
    if(s<0){
      transom(ctx,wall.sub(7.182,0),y,.817)
      classroom(ctx,wall.sub(5.42,0),y,false)
      firePanel(ctx,wall.sub(4.32,0),y)
      classroom(ctx,wall.sub(3.231,0),y,false)
      transom(ctx,wall.sub(1.531,0),y,.713)
      transom(ctx,wall.sub(-.417,0),y,.676)
      chalkboard(b,wall.sub(1.961,0),y+.127,.628)
    }else{
      // 7.9–10.4 s. Two separate pairs of high windows flank the red
      // fire cupboard and navy doors. The second pair straddles the
      // floor seam where the flag hall gives way to the bamboo gallery.
      for(const x of [.295,-1.596])transom(ctx,wall.sub(x,0),y,.661,false)
      chalkboard(b,wall.sub(.351,0),y,.596)
      for(const x of [-3.168,-5.281])classroom(ctx,wall.sub(x,0),y,true,0x427994)
      firePanel(ctx,wall.sub(-4.212,0),y)
      transom(ctx,wall.sub(-7.041,0),y,.782)
      chalkboard(b,wall.sub(-6.719,0),y,.662)
      const p=wall.sub(-8.186,0)
      b.cub(p,0,y+1.948,.074,.206,.279,.142,0x979992,M.metal)
      b.face(p,0,y+1.948,.148,.194,.268,0xedd36b,M.panel)
      b.rod(point(p,0,y+1.962,.151),point(p,0,y+1.962,.169),.044,0x302e39,12,.036,M.glass)
      b.near(23,()=>{
        b.rod(point(p,0,y+2.048,.046),point(p,0,3.904,.046),.009,alloy,6)
        for(let v of [2.211,2.941])b.cub(p,0,y+v,.033,.026,.033,.063,0xc1c4b8,M.metal)
        b.face(p,.003,y+1.863,.151,.142,.012,0xb88d3f,M.panel)
        b.face(p,-.057,y+2.034,.151,.032,.026,0xc9ad6a,M.panel)
      })
    }
    classroom(ctx,wall.sub(s<0?-1.984:1.524,0),y,s>0)
    const corner=wall.sub(s*7.956,s>0?1.268:.667,-s*west)
    partition(ctx,corner,s>0?2.556:1.352,.227,y,3.949)
    skirting(b,corner.sub(0,.12),s>0?2.55:1.347,y,false)
    if(s>0){
      stairsBay(ctx,wall.sub(4.937,0),y,3.983,false)
      partition(ctx,wall.sub(7.917,-.083),1.121,.167,y)
      northPrint(ctx,g.sub(10.301,.113,Math.PI),y)
      northMachines(ctx,wall.sub(6.816,-.837,-west),y)
      cycad(ctx,wall.sub(5.923,-1.781,-1.41),y,.729)
    }else{
      // The red-framed display ends before the dark south recess. Its
      // side wall is set back, with tall and short cycads along the wall.
      const bay=wall.sub(-5.037,-2.174)
      slab(ctx,bay.sub(0,-.0745),4.78,4.185,y,0xbcbab3,M.schoolCourt)
      zone(site,h,bay,4.78,4.334,names[1],'lobby1')
      canopy(ctx,bay,4.778,4.337,3.944,4.113)
      partition(ctx,wall.sub(-5.037,-4.277),4.781,.146,y,3.973)
      for(let k of [-1,1])partition(ctx,bay.sub(2.297*k,0),.175,4.338,y,3.964)
      partition(ctx,wall.sub(-7.839,-.082),.83,.17,y,3.961)
      skirting(b,wall.sub(-5.037,-4.201),4.717,y)
      const side=wall.sub(-7.213,-2.121,west)
      skirting(b,side,4.183,y)
      mapDisplay(ctx,g.sub(-10.106,.229,Math.PI),y)
      for(const [j,scl] of [1.124,.634,.997,.866].entries()){
        const pot=g.sub(-12.54-j*.943,-1.485-(j%2)*.273,j*2.129)
        cycad(ctx,pot,y,scl)
      }
      exitPanel(b,wall.sub(-4.991,-4.163),3.289)
    }
    luminaire(ctx,g.sub(s*11.058,-4),3.955,.83,true)
    luminaire(ctx,g.sub(s*11.058,-12),3.955,.83,true)
  }
  exitPanel(b,g.sub(0,.354,Math.PI),3.193)
}

// Looking south across the west lobby, the lift is flanked by a store
// cupboard and the stair return. Cut the actual openings into the rear wing.
function southLanding(ctx,end,y){
  const {b,site}=ctx
  const back=(a,z,d=.277)=>{
    const q=end.sub((a+z)/2,-d/2)
    partition(ctx,q,z-a,d,y,3.971)
    skirting(b,end.sub((a+z)/2,.002),z-a,y)
  }
  back(-4.482,-1.492)
  // The classroom wall is nearer than the store and the lift. Its
  // short return becomes visible on approach to the south gallery.
  const front=end.sub(-3.313,.358)
  partition(ctx,front,2.34,.714,y,3.793)
  skirting(b,front.sub(0,.36),2.345,y)
  const jamb=end.sub(-2.141,.352,west)
  skirting(b,jamb,.716,y)
  b.cub(jamb,.128,y+1.04,.016,.083,.118,.03,0xc7c6b3,M.panel)
  back(-.457,2.655,1.54)
  elevator(ctx,end.sub(1.107,0),y,true,true)
  const room=end.sub(-3.81,.717)
  classroom(ctx,room,y,true,0x6098b0)
  b.label(room,0,y+2.414,.031,.33,.096,'1-105',0xffffff,{bg:'#eae9e5',fg:'#5f5651',size:22})
  classArrow(b,end.sub(-2.857,.718),y+.158,'101-105',false)
  const store=end.sub(-.975,0)
  b.cub(store,0,3.214,-.14,1.041,1.506,.284,china,M.hallWall)
  b.cub(store,0,y+.01,-.781,1.057,.044,1.578,0x948e81,M.hallFloor)
  for(const s of [-1,1]){
    b.cub(store,s*.519,y+1.098,.009,.056,2.22,.131,0x455667,M.metal)
    b.cub(store,s*.568,y+1.129,-.853,.123,2.269,1.705,0x99968d,M.hallWall)
  }
  b.cub(store,0,y+2.208,0,1.112,.071,.14,0x344758,M.metal)
  b.cub(store,0,y+1.168,-1.592,1.068,2.322,.17,0x91938b,M.hallWall)
  const leaf=store.sub(-.471,-.037,1.361).sub(.47,0)
  b.cub(leaf,0,y+1.081,0,.944,2.155,.054,0x55849b,M.schoolDoor)
  b.cub(leaf,0,y+1.574,.036,.193,.649,.035,0x35425b,M.glass)
  b.cub(leaf,.397,y+1.031,.089,.109,.089,.117,alloy,M.metal)
  // Racks, buckets and the colour-coded cleaning cloths visible in the gap.
  for(const v of [-1.33,-.93,-.53])b.rod(point(store,-.51,y+1.823,v),point(store,.51,y+1.823,v),.019,alloy,8)
  b.post(...store(.146,-.609),y+.03,y+.674,.154,0x9d9b94,14,.168,M.metal)
  b.post(...store(.146,-.609),y+.67,y+.735,.175,0x353536,14,.144,M.metal)
  for(const [k,c] of [0x6f8172,0xab9d65,0x888c6c,0xbab492,0x858c99].entries()){
    const u=(k-2)*.185,v=k===2?-.53:k%2?-.93:-1.33
    b.cub(store,u,y+1.553,v,.159,.587,.113,c,M.canvas)
    b.cub(store,u+.039,y+1.477,v+.063,.049,.425,.032,c,M.canvas)
  }
  for(const [i,c] of [0x475875,0x8c776e,0x4a67a3].entries()){
    b.post(...store(.251*(i-1),-1.022+i*.166),y+.024,y+.388,.104,c,8,.156,M.panel)
  }
  site.block(...store(0,-.78),1.124,1.586,store.a,'wall',3.899)
  const q=end.sub(3.478,0)
  for(const s of [-1,1])partition(ctx,q.sub(s*.813,-2.287),.133,4.733,y,4.06)
  b.cub(q,0,y+1.798,-4.473,1.693,3.873,.126,0x898984,M.hallWall)
  b.cub(q,0,3.83,-2.318,1.721,.239,4.721,china,M.hallCeiling)
  for(let j=0;j<12;j++){
    const v=-(j+.5)*.278,h=(j+1)*.159
    b.cub(q,0,y+h/2,v,1.558,h,.278,0x9d9f9e,M.granite)
    b.cub(q,0,y+h-.01,v+.118,1.551,.029,.055,0xcacbc9,M.granite)
    if(j%2===0)b.post(...q(-.649,v),y+h-.072,y+h+.962,.025,alloy,7,.025,M.metal)
  }
  b.cub(q,0,y+1.847,-3.916,1.556,.128,1.207,0x9d9f9e,M.granite)
  for(const k of [.418,.721,1.015]){
    b.rod(point(q,-.649,y+k+.061,.026),point(q,-.649,y+1.988+k,-3.353),k>1?.046:.021,k>1?0x73543e:alloy,8)
  }
  site.block(...q(0,-2.348),1.69,4.712,q.a,'wall',4.081)
  const post=end.sub(2.749,1.823)
  partition(ctx,post,.387,.629,y,3.775)
  b.cub(post,0,y+.073,0,.427,.146,.664,base,M.metal)
  b.cub(post,0,y+.006,0,.843,.015,1.053,base,M.hallFloor)
  const side=post.sub(-.196,0,-west)
  b.cub(side,0,y+1.827,.013,.494,1.026,.027,0x6998c6,M.metal)
  b.face(side,0,y+1.806,.032,.43,.863,0xe1e5db,M.panel)
  b.cub(side,.247,3.471,.048,.084,.139,.081,0xb9b48e,M.metal)
  luminaire(ctx,end.sub(.446,2.572),3.755,.747)
}

// A second narrow bay continues the bamboo corridor all the way to
// the west glass. The corner only opens up after the two utility doors.
function lastBay(ctx,h){
  const {b}=ctx,y=h.level
  const g=h.f.sub(-73.946,-9.84,Math.PI)
  partition(ctx,g.sub(0,-1.881),4.516,3.762,y,3.801)
  skirting(b,g,4.516,y)
  const side=g.sub(2.259,-1.868,west)
  skirting(b,side,3.709,y)
  for(let s of [-1,1]){
    const q=g.sub(s*.911-.419,0),tone=s<0?0x80abc0:0xa69e97
    b.cub(q,0,y+1.106,.032,1.051,2.211,.069,0x414e57,M.metal)
    b.cub(q,0,y+1.068,.065,.907,2.137,.047,tone,M.schoolDoor)
    b.cub(q,-.344,y+1.027,.121,.061,.249,.049,alloy,M.metal)
    b.cub(q,-.281,y+1.063,.166,.168,.028,.039,0xb4a67b,M.metal)
    if(s>0)for(let k=0;k<5;k++){
      b.cub(q,0,y+.319+k*.383,.097,.792,.306,.029,0x837d79,M.metal)
      b.cub(q,0,y+.316+k*.383,.117,.744,.268,.023,tone,M.schoolDoor)
    }
  }
  const wall=h.f.sub(-73.894,-13.154)
  classroom(ctx,wall.sub(-1.242,0),y)
  transom(ctx,wall.sub(.867,0),y,.969)
  firePanel(ctx,g.sub(1.714,.012),y)
  const reveal=wall.sub(-2.221,.318)
  partition(ctx,reveal,.714,.657,y,3.749)
  skirting(b,reveal.sub(0,.345),.619,y)
  classArrow(b,reveal.sub(0,.334),y,'106-110',true)
  const plate=wall.sub(-.571,.019)
  b.cub(plate,0,y+1.425,0,.134,.081,.026,0xede6d7,M.panel)
  for(const s of [-1,1])b.cub(plate,s*.029,y+1.428,.017,.044,.057,.015,0xf2ecdf,M.metal)
  tubeLight(ctx,h.f.sub(-74.143,-11.485),3.761,.946)
  // Small camera above the reflection of the long run of lights.
  const p=h.f.sub(-79.568,-11.378)
  b.post(...p(),3.621,3.763,.043,china,7,.048,M.metal)
  b.cub(p,0,3.573,0,.259,.154,.128,0xc9c9c3,M.metal)
  b.rod(point(p,.129,3.553,0),point(p,.164,3.553,0),.065,0x262d37,9)
}
function firePanel(ctx,g,y){
  place(ctx,'school:qiushi-fire',g,y,(b,f)=>{
    b.cub(f,0,1.024,.022,.69,1.875,.044,0xaba99f,M.metal)
    b.face(f,0,1.024,.046,.657,1.84,0xf6f3ee,M.panel)
    const uv=b.atlas.draw('school:fire-icon',92,222,(c,w,h)=>{
      c.fillStyle='#fffefa';c.fillRect(0,0,w,h)
      c.fillStyle='#982130';c.fillRect(0,143,w,79)
      c.fillStyle='#f5db6d';c.fillRect(5,7,82,19);c.fillRect(6,151,80,16)
      c.fillStyle='#272b28';c.font='bold 11px Microsoft YaHei';c.textAlign='center'
      c.fillText('灭 火 器',46,21);c.fillText('火灾报警按钮',46,164)
      c.fillStyle='#a5202e';c.fillRect(34,61,24,43);c.fillRect(41,48,11,15)
      c.fillRect(39,47,21,4);c.fillRect(36,103,22,5)
      c.strokeStyle='#a5202e';c.lineWidth=4;c.beginPath()
      c.moveTo(43,53);c.bezierCurveTo(24,53,33,78,22,85);c.stroke()
      c.fillStyle='#f7f5ef';c.fillRect(38,72,16,16)
      c.font='bold 8px Arial';c.fillText('FIRE ALARM',46,202)
      c.fillText('CALL POINT',46,212);c.fillRect(36,172,20,17)
      c.fillStyle='#9f2735';c.font='bold 9px Arial';c.fillText('FIRE',46,42)
      c.fillText('EXTINGUISHER',46,124)
    })
    b.face(f,0,1.024,.05,.647,1.807,0xffffff,M.sign,1,1,uv)
  },61,1,1,1,false)
}

function returnHall(ctx,h){
  const {b}=ctx,g=h.f.sub(-76.169,0),y=h.level,w=8.962
  finish(ctx,h,g,w,26.64,'教一 · 西厅','lobby1',.767,false,0xeadcb2)
  canopy(ctx,g,w,26.64,3.768,4.619)
  lastBay(ctx,h)
  for(let s of [-1,1]){
    const outer=g.sub(-4.309,s*8.446,west)
    partition(ctx,outer.sub(0,-.082),9.776,.189,0)
    skirting(b,outer,9.723,y)
    const glass=outer.sub(-s*2.563,0)
    b.cub(glass,0,y+1.796,.076,2.193,1.892,.135,0x344355,M.metal)
    b.face(glass,0,y+1.794,.148,2.03,1.723,0x55647b,M.studyGlass)
    b.cub(glass,0,y+.856,.093,2.309,.063,.274,base,M.granite)
    if(s<0)ctx.site.qiushiWindow={frame:glass.sub(0,.154),gap:y+1.794,width:2.03,height:1.723,h}
    for(let u of [-.698,.698])b.cub(glass,u,y+1.805,.154,.051,1.783,.067,0x49556b,M.metal)
    const strip=outer.sub(s*.752,0)
    b.cub(strip,0,y+1.797,.083,1.934,1.816,.122,0x455667,M.metal)
    b.face(strip,0,y+1.798,.148,1.835,1.71,0x4a5566,M.studyGlass)
    b.cub(strip,0,y+1.787,.158,.063,1.732,.058,0x4a575c,M.metal)
    for(let u of [-1.142,1.169]){
      const item=outer.sub(-s*2.563+u,.129)
      partition(ctx,item,.437,.276,y,3.781)
      skirting(b,item.sub(0,.143),.468,y)
    }
    const end=g.sub(0,s*13.141,s>0?Math.PI:0)
    for(let z of [1.938,6.068,10.826])if(s<0||z<9)tubeLight(ctx,g.sub(-1.106,s*z,west),3.76,.86)
    if(s>0){
      southLanding(ctx,end,y)
      continue
    }
    const opening=end.sub(-1.914,0)
    stairsBay(ctx,opening,y,3.769,false)
    const corner=end.sub(2.413,-.093)
    partition(ctx,corner,4.166,.185,y,3.871)
    skirting(b,corner.sub(0,.1),4.166,y)
    cycad(ctx,opening.sub(1.081,-.239,-.316),y,.978)
    const post=outer.sub(3.716,.308)
    b.cub(post,0,y+1.501,.07,.359,.293,.092,0xf3f1e9,M.panel)
    b.label(post,0,y+1.565,.125,.282,.065,'一层疏散图',0x465f5b,{size:16})
    for(let j=-2;j<3;j++)b.cub(post,j*.051,y+1.454,.127,.033,.089,.012,j===1?0x72a36a:0x90a4a3)
  }
  const face=g.sub(-4.42,0,-west)
  pool(ctx,face.sub(0,1.254),5.501,1.472,.446)
  glassBank(ctx,face,7.261,y,3.754,0x244488,2.571,true,-west+.024,0xadd8dd)
  b.cub(face,0,y+.007,-.058,7.277,.014,.203,base,M.granite)
  stoneSteps(ctx,face.sub(0,.426),7.35,.728,y+.056,2,-.056)
  westApron(ctx,face)
  const nearGlass=[[-3.096,1.697,.762],[2.126,2.028,-1.421],[4.032,1.769,.796]]
  for(const [j,pose] of nearGlass.entries()){
    const q=face.sub(...pose)
    const ground=ctx.site.floor(...q())
    parked(ctx,q.x,ground,q.z,q.a,.984,j===0?4:5)
    if(j===1){
      // Cream step-through parked across the closed glass, yellow helmet
      // on its carrier. The middle of the west entrance stays clear.
      const pack=q.sub(.012,.571)
      b.cub(pack,0,ground+.719,0,.179,.079,.396,0x4b5050,M.canvas)
      b.ball(pack.x,ground+.856,pack.z,.143,.134,.168,0xe3c576,14,7,M.panel)
      b.cub(pack,0,ground+.814,.096,.237,.071,.115,0x555046,M.glass)
      b.rod(point(q,0,ground+.342,.109),point(q,0,ground+.744,-.355),.039,0xf5ebd7,7)
    }
    ctx.site.block(...q(),.381,1.846,q.a,'prop',1.12)
  }
  for(const s of [-1,1])for(let j=0;j<3;j++){
    // The path slopes slightly north as it continues west. Keep the
    // front wheels outside the path on both sides of the yellow box.
    const q=face.sub(s*(3.926+.018*j)-.04*j,3.122+.869*j+.112*s,-s*(1.461+.093*j))
    parked(ctx,q.x,ctx.site.floor(...q()),q.z,q.a,.971,[2,4,0,5,1,3][j+(s<0?3:0)])
    ctx.site.block(...q(),.471,1.846,q.a,'prop',1.12)
  }
  hallCamera(b,g.sub(-.825,7.874,-.871))
  westStair(ctx,g,y)
  exitPanel(b,g.sub(-4.211,0,west),3.254)
}

function westStair(ctx,g,y){
  const {b,site}=ctx
  // From the north corridor one first passes the smoking prohibition,
  // then sees the ascending flight and a recess in the back of the stair.
  const q=g.sub(-.143,-1.716,-west)
  const end=q.sub(-3.263,-2.308)
  partition(ctx,end,2.224,4.615,y,3.773)
  skirting(b,end.sub(0,2.308),2.224,y)
  caution(ctx,g.sub(-.492,-5.808,.219),y)
  b.cub(q,-2.502,y+1.932,.013,.211,.319,.026,0xf3d371,M.panel)
  const uv=b.atlas.draw('school:no-smoking',56,82,(c,w,h)=>{
    c.fillStyle='#f6d857';c.fillRect(0,0,w,h)
    c.fillStyle='#25315b';c.fillRect(0,0,w,19)
    c.font='bold 12px Microsoft YaHei';c.textAlign='center'
    c.fillStyle='#fff';c.fillText('禁烟区',28,14)
    c.fillStyle='#252523';c.fillRect(9,45,32,5);c.fillRect(43,45,3,5)
    c.strokeStyle='#d13721';c.lineWidth=4;c.beginPath();c.arc(28,44,19,0,6.284)
    c.moveTo(15,31);c.lineTo(41,57);c.stroke()
    c.fillText('禁止吸烟',28,78)
  })
  b.face(q,-2.502,y+1.932,.028,.206,.312,0xfffffd,M.sign,1,1,uv)
  const rear=q.sub(1.617,-4.468)
  partition(ctx,rear,7.61,.235,y,3.775,0xc1bca8,M.smallTile)
  skirting(b,rear.sub(0,.121),7.614,y)
  site.block(...q(-.123,-2.136),4.058,4.356,q.a,'wall',3.781)
  for(let j=0;j<11;j++){
    const v=-.164-j*.296,h=.162*(1+j)
    b.cub(q,-1.08,y+h*.5,v,2.09,h,.302,0xa19e97,M.granite)
    b.cub(q,-1.08,y+h-.023,v+.138,2.104,.054,.039,0xd0cebd,M.granite)
    b.cub(q,1.024,y+3.528-h,v,2.077,.208,.31,0xc2bfac,M.granite)
    if(!(j%2))b.post(...q(-.037,v),y+h-.061,y+h+.934,.031,alloy,8,.031,M.metal)
  }
  b.cub(q,0,y+1.668,-3.811,4.261,.231,1.117,0xa8a695,M.granite)
  for(let k of [.287,.506,.727,.951])b.rod(point(q,-.036,y+k+.107,.037),point(q,-.036,y+k+1.847,-3.235),k>.94?.041:.019,k>.94?0x634727:alloy,8)
  const wall=q.sub(5.16,-2.309,-west)
  partition(ctx,wall,4.61,.212,y,3.784,0xd7d3bc,M.smallTile)
  skirting(b,wall.sub(0,.108),4.614,y)
  for(let u of [-1.084,.914]){
    const r=wall.sub(u,.111)
    b.cub(r,0,y+2.039,.029,1.017,1.511,.058,0x39445b,M.metal)
    for(const s of [-1,1])b.face(r,s*.237,y+2.039,.061,.427,1.368,0xced2c1,M.studyGlass)
    b.cub(r,0,y+1.29,.09,1.058,.049,.192,0x504f48,M.granite)
  }
  const core=q.sub(8.294,-2.306)
  partition(ctx,core,6.062,4.613,y)
  skirting(b,core.sub(0,2.311),6.06,y)
  b.rod(point(q,5.15,y+2.354,-.024),point(q,5.15,y+2.354,.018),.167,0xb0bac0,20,.164,M.panel)
  classArrow(b,wall.sub(-1.916,.12),y,'101-105',false)
  b.label(q,5.15,y+2.352,.021,.141,.178,'1',0x35425b,{size:26})
  pool(ctx,q.sub(3.52,-.713),1.88,1.766,.253)
}

export function qiushiInside(ctx,westFrame){
  const h=halls[1],{b}=ctx,y=h.level
  const options={bay:4.74,floor:4.54,color:0xe2e3e1,material:M.smallTile}
  for(let s of [-1,1]){
    const side=westFrame.sub(0,s*18.61)
    const foyer=s<0?[
      {span:4.84,length:4.462,head:4.061,offset:-24.233},
      {span:4.781,length:4.422,head:4.061,offset:23.507}]:
      [{span:6.233,length:4.815,head:4.119,offset:-23.512,north:true},
       {span:4.782,length:4.429,head:4.119,offset:23.607,north:true}]
    hall(ctx,side,53.6,10.58,5,'teach',{...options,foyer,skip:s<0?[0,1]:[0,1,2]})
    b.cub(side,0,23.48,s*1.538,59,1.03,13.87,china,M.panel)
    b.cub(side,0,24.04,s*1.538,59.5,.14,13.98,0x81878c)
    b.cub(side,-5.333,24.647,0,21.764,1.183,5.27,0xcccac3,M.clad)
    const g=side.sub(0,-s*5.29,s<0?0:Math.PI)
    for(let j=1;j<5;j++)b.face(g,0,j*4.54+2.343,.131,51.186,2.271,0x7692a4,M.window,15)
  }
  hall(ctx,h.f.sub(-76.169,0),8.962,26.64,4,'teach',{...options,y:4.59,skip:[0,2]})
  solid(ctx,h.f.sub(-35.253,0),16.406,26.64,13.702,0xe2e3e1,M.smallTile,9.014,'ceiling')
  // The upper gallery over the flags is open to the court. Its
  // horizontal rails continue past the columns in the lower gallery.
  const edge=h.door.sub(0,-16.473,Math.PI)
  b.cub(edge,0,4.189,0,26.56,.962,.314,0xc6c9c5,M.smallTile)
  b.cub(edge,0,8.598,0,26.56,.864,.314,0xcfd0c7,M.smallTile)
  for(const u of [-9.31,-3.209,3.209,9.31]){
    b.cub(edge,u,6.131,0,.483,4.052,.532,0xd6d6d0,M.smallTile)
    luminaire(ctx,edge.sub(u,-1.585),8.822,.494,true)
  }
  b.near(78,()=>rails(b,edge,4.659,26.446,23))
  for(let j=2;j<5;j++)b.face(edge,0,j*4.54+2.387,0,22.052,2.263,0x85979c,M.window,7)
  for(const [x,w] of [[-34.041,18.96],[-77.473,11.648]]){
    b.cub(h.f,x,23.48,0,w,1.03,26.59,china,M.panel)
    b.cub(h.f,x,24.04,0,w,.14,26.54,0x81878c)
  }
  flagHall(ctx,h)
  returnHall(ctx,h)
  const start=-71.688,end=-43.751
  garden(ctx,h,start,end,9.645)
  washCorner(ctx,h)
  for(const s of [-1,1]){
    const g=gallery(ctx,h,start,end,13.32,9.645,s)
    partition(ctx,g.sub(0,-.083),end-start,.177,y)
    skirting(b,g,end-start,y)
    if(s<0){
      // The first two pale doors are close together, before the bin.
      // Farther on the last fire cupboard precedes the wash alcove.
      for(let i of [-11.37,-7.197,7.606,10.611])classroom(ctx,g.sub(i,0),y,i!==7.606)
      for(let i of [-4.078,-.859,2.427,5.323,12.911])transom(ctx,g.sub(i,0),y,.827)
      for(const u of [-3.446,4.816])chalkboard(b,g.sub(u,0),y,.675)
      firePanel(ctx,g.sub(-9.812,0),y)
    }else{
      for(let i of [-4.962,3.49,10.307])classroom(ctx,g.sub(i,0),y,true)
      for(let i of [-6.974,-1.145,6.51])transom(ctx,g.sub(i,0),y,i< -5?.804:1.077)
      for(const u of [.833,8.549])chalkboard(b,g.sub(u,0),y,u===.833?.703:.675)
      // Pass two closely spaced leaves, then the debate notice. The
      // fire cupboard comes only after the change of floor material.
      for(let x of [-8.831,-10.674])classroom(ctx,g.sub(x,0),y,true,0x5189a2)
      transom(ctx,g.sub(-12.457,0),y,.884)
      chalkboard(b,g.sub(-11.946,0),y+.119,.628,true)
      b.cub(g,-13.832,y+.004,1.673,.233,.011,3.397,base,M.hallFloor)
    }
  }
}
