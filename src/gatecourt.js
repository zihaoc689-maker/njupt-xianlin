import {M} from './mesh.js'
import {frame,rng,TAU} from './math.js'
import {place} from './details.js'

const pale=0xe7e8e5,grey=0x899495,dark=0x364952

function squareLight(b,f){
  // An inset reveal around each square stairwell light. Mullions are
  // behind the face bricks, and the sill projects a little past them.
  b.cub(f,0,0,.009,1.248,1.303,.061,0x5b6768,M.panel)
  b.face(f,0,0,.053,.812,.792,0x32485a,M.pane)
  for(const s of [-1,1]){
    b.cub(f,.556*s,0,.296,.317,1.368,.594,pale,M.smallTile)
    b.cub(f,0,.535*s,.296,.804,.283,.589,pale,M.smallTile)
  }
  b.cub(f,0,-.391,.416,.858,.042,.511,0xafa994,M.granite)
  b.cub(f,0,.187,.079,.788,.053,.068,dark,M.metal)
  b.cub(f,0,0,.091,.039,.762,.061,grey,M.metal)
}

// Pair of tall, recessed sashes in each of five bays. Glass is one plane
// per opening so the folds and reflections continue behind the transom.
const white=0xe7e8e5,frameTint=0xd0d4d5
function sash(b,f){
  for(let u of [-1.697,-.846,0,.846,1.697]){
    b.cub(f,u,0,.026,.076,2.876,.112,0x59626d,M.metal)
    b.cub(f,u,0,.085,.055,2.874,.055,frameTint,M.metal)
  }
  for(const y of [-1.41,.754,1.41]){
    b.cub(f,0,y,.027,3.427,.094,.118,0x646969,M.metal)
    b.cub(f,0,y,.088,3.439,.061,.043,frameTint,M.metal)
  }
  b.cub(f,0,-1.503,.196,3.532,.093,.461,0xa8aca9,M.granite)
  b.cub(f,0,-1.48,.421,3.531,.056,.048,0xd8d8d5,M.metal)
  for(let s of [-1,1]){
    for(const y of [.758,1.417])b.cub(f,s*1.279,y-.046,.128,.814,.035,.043,0xe6e5e0,M.metal)
    b.cub(f,s*.829,.197,.143,.032,.167,.032,dark,M.metal)
    b.cub(f,s*.872,.275,.127,.109,.029,.049,grey,M.metal)
  }
}

function upperCanopy(ctx,west){
  const {b}=ctx
  // The taller slab on the teaching side is a separate, open roof
  // above the portico. Columns land directly over the portal supports.
  const roof=frame(-27.28,-52.5)
  b.cub(roof,0,25.811,0,17.287,.887,33.226,white,M.panel)
  b.cub(roof,0,26.304,0,17.503,.136,33.43,0xa1a7a7,M.metal)
  b.cub(roof,0,25.349,0,17.05,.084,33.125,0xc5c5c0,M.soffit)
  for(let s of [-1,1]){
    for(let x of [-22.783,-25.618]){
      const v=s*5.141
      b.post(x,roof.z+v,17.31,25.342,.536,0xc3cbcd,20,.536,M.metal)
      for(let i=0;i<5;i++)b.post(x,roof.z+v,17.427+i*1.761,17.448+i*1.761,.542,0x6b7276,20,.542,M.metal)
      b.post(x,roof.z+v,25.172,25.363,.602,0x9aa2a3,20,.602,M.metal)
    }
    b.cub(roof,4.028,25.163,s*5.141,8.583,.334,1.179,0xb2b8b9,M.panel)
    b.cub(roof,0,25.409,s*16.618,17.327,.119,.068,0xe2e5e3,M.metal)
  }
  for(let i=-13;i<=13;i++){
    b.cub(roof,5.113,25.226,i*1.161,6.775,.181,.163,0xd2d3ce,M.metal)
  }
  b.cub(west,28.405,24.08,1.934,2.237,.174,32.969,0xe1e0d9,M.panel)
  const edge=west.sub(29.465,1.941,Math.PI/2)
  for(let k=-8;k<=8;k++)b.cub(edge,k*2.023,24.694,0,.043,1.084,.049,grey,M.metal)
  for(let h of [.25,.543,.804,1.041])b.cub(edge,0,24.158+h,0,32.418,.043,.049,grey,M.metal)
}

function southWindows(ctx,south){
  const {b,site}=ctx
  const centre=-2.58,span=8.64
  b.cub(south,centre,9.05,.089,43.343,18.1,.192,white,M.smallTile)
  // Spandrels between the lower and upper pairs of floors. The middle
  // band is deeper than the thin reveals on either side of each window.
  for(let [y,h] of [[.495,1.017],[4.411,1.01],[8.704,1.957],[13.367,1.018],[17.295,1.17]]){
    b.cub(south,centre,y,.311,43.942,h,.541,white,M.smallTile)
    if(y>1)b.cub(south,centre,y-h/2-.011,.424,43.891,.048,.215,0xa5a9a7,M.panel)
  }
  for(let k=0;k<=5;k++){
    const x=centre+(k-2.5)*span
    b.cub(south,x,8.941,.479,.743,17.918,1.062,white,M.smallTile)
    b.cub(south,x,.306,.621,.761,.611,.879,0xadaeaa,M.granite)
    for(let s of [-1,1])b.cub(south,x+s*.309,12.713,1.032,.036,8.106,.068,0xf1f3f2,M.metal)
    b.cub(south,x,20.084,1.692,.529,4.734,.593,white,M.smallTile)
    b.cub(south,x,21.837,1.031,.563,.608,2.074,white,M.smallTile)
  }
  const tiers=[2.432,6.355,11.252,15.265]
  for(let k=-2;k<=2;k++){
    const u=centre+k*span
    for(let [j,y] of tiers.entries()){
      if(!k&&!j)continue
      b.cub(south,u,y,.334,.527,3.32,.531,white,M.smallTile)
      for(let side of [-1,1]){
        const x=u+side*1.986,a=k*2+(side>0?1:0)+5
        b.cub(south,x,y,.209,3.534,2.974,.085,0x454f59,M.panel)
        b.face(south,x,y,.259,3.42,2.863,0xd4d7df,M.curtainedGlass,1,1,[a,j,a+1,j,a+1,j+1,a,j+1])
        place(ctx,'qiushi-ribbon',south.sub(x,.269),y,sash,227)
        for(let s of [-1,1])b.cub(south,x+s*1.797,y,.401,.114,3.33,.452,white,M.smallTile)
      }
    }
    b.cub(south,u,20.216,.206,8.647,4.712,.477,0x6a7279,M.panel)
    b.face(south,u,19.826,.457,8.416,3.789,0x536070,M.curtain,7,1)
    for(let j=-3;j<=3;j++)b.cub(south,u+j*1.191,19.794,.513,.085,3.704,.174,frameTint,M.metal)
    b.cub(south,u,20.724,.494,8.599,.081,.184,frameTint,M.metal)
    // Set back the glazing behind a continuous upper-floor balcony.
    b.cub(south,u,17.74,1.006,8.641,.428,2.022,0xe4e6e3,M.smallTile)
    b.cub(south,u,17.983,1.032,8.642,.076,2.153,0xb9bcb8,M.slate)
    for(let i=-4;i<=4;i++)b.cub(south,u+i*.914,18.539,1.721,.041,1.047,.057,0x777f83,M.metal)
    for(let i=0;i<4;i++)b.cub(south,u,18.198+i*.288,1.716,8.66,i===3?.071:.032,.077,grey,M.metal)
  }
  b.cub(south,centre,21.998,1.21,43.963,.733,2.411,white,M.smallTile)
  b.cub(south,centre,21.633,2.312,44.034,.067,.392,0x979a98,M.metal)
  for(let s of [-1,1]){
    const a=s>0?1.291:-6.451,d=s>0?19.397:-24.41
    site.block(...south((a+d)/2,.387),Math.abs(a-d),.791,south.a,'wall',17.954)
  }
}

// Angular end bay immediately beside the main south entrance.
export function qiushi(ctx,west,south){
  const {b,site}=ctx
  const g=south.sub(21.692,.184)
  b.cub(g,0,.476,.233,4.531,.935,.776,0x999994,M.granite)
  const pitch=1.371,base=3.157
  // Four groups of nine deeply recessed square stair lights.
  for(let j=0;j<4;j++){
    const low=base+j*4.717
    const bottom=j?low-4.717+pitch*3:.918
    b.cub(g,0,(low+bottom)*.5,.279,4.328,low-bottom+.045,.625,white,M.smallTile)
    for(let k=-1;k<=1;k++)for(let i=0;i<3;i++)
      place(ctx,'qiushi-stair-glass',g.sub(k*1.438,0),low+(i+.5)*pitch,squareLight,294)
  }
  b.cub(g,0,22.198,.289,4.328,1.561,.631,white,M.smallTile)
  b.cub(g,0,2.279,.449,3.39,.879,.352,0x6a7375,M.soffit)
  for(let i=0;i<5;i++)b.cub(g,0,1.865+i*.186,.664,3.39,.067,.106,0xa9aaa3,M.metal)
  site.block(...g(0,.282),4.422,.714,g.a,'wall',23.381)
  upperCanopy(ctx,west)
  southWindows(ctx,south)
  // Projecting eave, shadow joint and vertical service chases.
  b.cub(south,0,22.927,1.357,58.965,.121,2.993,0xc1beb0,M.soffit)
  b.cub(south,0,23.157,3.006,59.04,.149,.204,0x8e918a,M.metal)
  b.cub(south,0,23.917,3.068,59.139,.077,.147,0xd7d6d1,M.metal)
  for(let k=-12;k<=12;k++)b.cub(south,k*2.314,22.856,1.69,.152,.137,2.438,0xbebeb7,M.metal)
  for(let s of [-1,1]){
    const u=s*25.744
    const p=south(u,1.072)
    b.post(...p,.04,22.942,.074,grey,9,.074,M.metal)
    for(let i=0;i<9;i++)b.post(...p,.48+i*2.56,.551+i*2.56,.096,dark,9,.096,M.metal)
    b.cub(west,11.1,24.47,6.17*s,1.12,.874,2.217,grey,M.soffit)
    b.cub(west,11.1,24.95,6.17*s,1.236,.124,2.342,0xd0cfc8,M.panel)
  }

}

export function gatePlanting(ctx,bed){
  ctx.topiary=[]
  // The flower ribbons stop short of the middle and both side walks.
  for(let s of [-1,1]){
    // Rose strips set back from the crossing, with breaks for the foot
    // traffic from the round building and the western colonnade.
    for(const z of [-26.65,-38.51]){
      const f=frame(s*18.23,z)
      bed(ctx,f,2.28,9.289,'lime',.113,.513,0xb0a797)
      ctx.trees.push([s*18.23,z-2.433,.962,'camphor'],[s*18.23,z+2.371,.903,'camphor'])
      for(const u of [-2.39,2.39])ctx.topiary.push([f.x,z+u,.392,.747,.747])
    }
  }
}

export function clippedHedges(ctx,mesh,use,finish,card){
  const b=mesh(),r=rng(49199)
  const leaf=[0x42702e,0x6c9739,0x386227,0x5f892c,0x6a9728,0x608129]
  b.ball(0,.148,0,.913,.686,.906,0x476a2e,13,9,M.shoot)
  for(let j=0;j<108;j++){
    const a=2.399*j,t=r(-.49,1),radius=Math.sqrt(1-t*t),y=.169+.671*t
    const x=radius*Math.sin(a)*.86,z=radius*Math.cos(a)*.86
    const size=r(.49,.814)
    card(b,4,x,y,z,size,size,a,Math.asin(t),leaf[j%6],[0,-.23,0],r(-1,1),.077)
  }
  const obj=use(b,149,61,true)
  for(let [x,z,y,d,h] of ctx.topiary)obj.add(x,y,z,r(0,TAU),d,h,d*r(.86,1.07))
  finish(obj)
}
