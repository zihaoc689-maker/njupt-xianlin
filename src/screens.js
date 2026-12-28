// The stepped red screen is assembled in pairs. Behind each deep steel
// grille a pale divider carries the floor slabs and separates two bays.
// Opaque spandrels match the heights of the narrow return windows.
import {M} from './mesh.js'
import {place} from './details.js'
const terra=0xc15d4a,brick=0xb94e3d,lip=0xd87c63,rust=0x854036
const white=0xd5dad9,cool=0xa8b4ba,graphite=0x394c59

function redScreen(b,f){
  for(let s of [-1,1]){
    b.cub(f,s*.805,0,0,.132,3.867,.218,terra,M.panel)
    b.cub(f,s*.551,0,-.032,.073,3.741,.129,rust,M.metal)
    b.cub(f,s*.746,0,.016,.038,3.665,.199,lip,M.metal)
  }
  for(let j=-5;j<=5;j++){
    const y=j*.331
    b.cub(f,0,y,-.044,1.531,.068,.312,terra,M.metal)
    b.cub(f,0,y-.038,.102,1.518,.063,.031,j%3?brick:lip,M.metal)
    b.cub(f,0,y+.063,-.168,1.518,.093,.035,rust,M.metal)
  }
  b.cub(f,0,0,.112,.063,3.821,.079,terra,M.metal)
  for(let y of [-1.864,1.864])b.cub(f,0,y,.014,1.662,.106,.277,terra,M.panel)
}

function stripWindow(b,f){
  for(let s of [-1,1])b.cub(f,s*1.243,0,0,.092,3.653,.226,graphite,M.metal)
  b.cub(f,0,1.123,.016,2.451,.11,.197,graphite,M.metal)
  b.cub(f,0,.099,.029,.059,2.044,.187,graphite,M.metal)
  b.cub(f,0,-.926,.008,2.481,.079,.222,graphite,M.metal)
  b.cub(f,0,-1.376,.029,2.596,.816,.279,0x99a1ad,M.panel)
  b.cub(f,0,-1.854,.181,2.773,.114,.671,cool,M.panel)
  b.cub(f,0,-1.913,.472,2.731,.059,.082,graphite,M.metal)
  for(let s of [-1,1]){
    b.cub(f,s*.618,1.591,.096,1.182,.777,.061,0x557586,M.pane)
    b.cub(f,s*.618,1.239,.19,1.193,.076,.232,cool,M.metal)
    b.cub(f,s*.617,1.556,.188,.039,.619,.097,graphite,M.metal)
    b.cub(f,s*.628,-.812,.136,.131,.034,.059,0x72818c,M.metal)
  }
}

function vents(b,f){
  for(let s of [-1,1])b.cub(f,s*.597,0,.045,.064,.853,.099,cool,M.metal)
  b.face(f,0,0,.042,1.202,.915,0x979fa2,M.perforated,1.2,.91)
  for(let i=-3;i<=3;i++)b.cub(f,0,i*.132,.084,1.18,.034,.15,white,M.metal)
  b.cub(f,0,0,.085,.036,.895,.128,white,M.metal)
}

function base(ctx,f){
  const {b}=ctx
  b.cub(f,0,2.617,.134,65.99,5.299,.409,0xc4caca,M.panel)
  b.face(f,0,2.027,.354,63.41,3.345,0x24475e,M.glass,28,2)
  b.cub(f,0,.221,.329,65.81,.463,.711,0x888b86,M.granite)
  b.cub(f,0,3.965,.396,65.51,.593,.682,white,M.panel)
  b.cub(f,0,5.184,.431,65.51,.316,.694,white,M.panel)
  b.cub(f,0,5.319,.645,65.57,.096,.331,graphite,M.metal)
  for(let j=-14;j<=14;j++){
    const x=j*2.273
    b.cub(f,x,2.69,.444,1.061,4.779,.615,0xc8cbca,M.panel)
    if(j===14)continue
    const mid=x+1.1365
    place(ctx,'metal-vent',f.sub(mid,.468),4.645,vents,165,1,1,1,false)
    if(Math.abs(mid)<4)continue
    b.cub(f,mid,2.496,.469,1.227,.092,.167,graphite,M.metal)
    b.cub(f,mid,1.901,.446,.055,3.257,.126,graphite,M.metal)
    b.cub(f,mid,.413,.519,1.235,.076,.621,cool,M.metal)
  }
  b.cub(f,0,6.06,.132,64.7,1.53,.401,graphite,M.metal)
  b.face(f,0,6.021,.362,63.273,1.357,0x315772,M.glass,46,1)
  for(let j=-6;j<=6;j++){
    const x=j*4.38
    b.cub(f,x,6.049,.618,1.572,1.379,.679,j%2?0xc0c7c4:0x818f9a,M.panel)
    if(j%2===0)b.face(f,x,6.056,.97,1.399,1.264,0x8d9dab,M.perforated,1.399,1.26)
    if(j===6)continue
    for(let s of [-1,1])b.cub(f,x+2.19+s*.682,6.044,.498,.103,1.338,.293,white,M.metal)
  }
}

export function materialsFront(ctx,f){
  const {b}=ctx
  base(ctx,f)
  b.cub(f,0,13.256,.094,64.4,12.711,.24,0x546976,M.metal)
  b.face(f,0,13.321,.24,63.78,12.57,0x244960,M.glass,44,9)
  for(let j=-6;j<=6;j++){
    const x=j*4.38
    if(j%2===0){
      b.cub(f,x,13.307,.611,1.729,12.893,.851,brick,M.panel)
      for(const [k,y] of [9.303,13.668,17.998].entries()){
        const scale=k===2?.858:1
        b.face(f,x,y,1.068,1.585,3.821*scale,rust,M.perforated,1.585,3.821*scale)
        place(ctx,'materials-louvres',f.sub(x,1.278),y,redScreen,247,1,scale,1,false)
      }
    }else{
      b.cub(f,x,11.424,.509,1.585,8.786,.717,white,M.panel)
      b.cub(f,x,11.452,.907,.381,8.742,.247,terra,M.panel)
      for(let s of [-1,1]){
        b.cub(f,x+s*.224,11.452,.963,.048,8.724,.191,rust,M.metal)
        b.cub(f,x+s*.691,11.445,.716,.139,8.775,.552,0xadb5ba,M.panel)
      }
      b.cub(f,x,18.008,.565,1.59,3.643,.543,white,M.panel)
      b.cub(f,x,18.008,.901,.357,3.645,.189,terra,M.panel)
      for(let u of [-.641,.641])b.cub(f,x+u,18.008,1.011,.079,3.613,.646,terra,M.metal,.253)
    }
    if(j===6)continue
    const mid=x+2.19
    b.cub(f,mid,17.953,.429,2.851,3.18,.296,0x39586d,M.perforated)
    for(let i=-3;i<=3;i++)b.cub(f,mid+i*.389,18,.936,.091,3.327,.781,0xca644e,M.metal,.263)
    for(let [k,y] of [9.303,13.668].entries()){
      const u=1.07*j,v=k*2
      b.face(f,mid,y+.24,.331,2.653,2.464,0x24465b,M.glass,1,1,[u,v,u+1,v,u+1,v+1,u,v+1])
      place(ctx,'materials-bay',f.sub(mid,.398),y,stripWindow,214,1,1,1,false)
    }
  }
  for(const [h,depth] of [[6.968,.838],[11.481,.441],[15.866,.464],[19.747,.719]]){
    b.cub(f,0,h,.663,54.332,depth,1.483,terra,M.panel)
    b.cub(f,0,h+depth*.5,1.387,54.4,.081,.179,lip,M.metal)
    b.cub(f,0,h-depth*.5,1.339,54.327,.054,.153,rust,M.metal)
    for(let k=-12;k<=12;k++)b.cub(f,k*2.19,h,1.414,.026,depth-.031,.041,rust,M.metal)
  }
  for(let s of [-1,1]){
    b.cub(f,s*27.165,13.34,.706,.195,13.546,1.416,terra,M.panel)
    b.cub(f,s*27.231,13.34,1.416,.064,13.497,.079,lip,M.metal)
  }
}
