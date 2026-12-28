import {M} from './mesh.js'
import {place} from './details.js'
import {point,curtain,stoneSteps,pinboard} from './route-facade.js'
import {border} from './topiary.js'

const iron=0x56616a,alloy=0xa5acad,sand=0xe1d7bd,stone=0x948c84,brick=0x9f533e
function labPane(b){
  for(let x of [-1,0,1])b.box(x,0,.075,.067,2.591,.152,iron,0,M.metal)
  for(let y of [-1.268,.732,1.279])b.box(0,y,.069,2.034,.066,.144,iron,0,M.metal)
  b.box(0,-1.325,.214,2.294,.145,.499,0xa7a5a0,0,M.concrete)
  b.box(.525,.994,.072,.902,.516,.068,0x889497,0,M.panel)
  for(let k=0;k<5;k++)b.box(.525,.809+k*.097,.139,.832,.043,.093,alloy,0,M.metal)
}
function blades(b){
  b.box(0,0,-.005,.596,3.148,.115,0x3e4345,0,M.panel)
  for(let s of [-1,1])b.box(.32*s,0,.077,.066,3.232,.269,0x8d8f8a,0,M.metal)
  for(let j=0;j<29;j++){
    const y=1.506-j*.108
    b.quad([-.297,y-.068,.197],[.297,y-.068,.197],[.297,y,.069],[-.297,y,.069],alloy,M.metal)
    b.box(0,y-.069,.191,.598,.034,.034,0x747c7b,0,M.metal)
  }
}
function entry(ctx,g){
  const {b,site}=ctx,y=.682
  const door=site.scienceFront.doors=g
  // Open exterior landing, with only the façade fixed behind the doors.
  const steps=g.sub(0,4.413)
  stoneSteps(ctx,steps,6.508,1.925,y+.057,5,-.057)
  b.cub(g,0,.279,1.65,7.222,.806,3.602,0xb1ada7,M.granite)
  site.platform(...g(0,1.65),7.222,3.602,g.a,y)
  b.cub(g,0,2.472,.432,6.416,3.585,.579,0x594e47,M.slate)
  curtain(b,g,0,y,.74,5.773,3.184,6,[.228,1.08,2.452],0x385369,alloy,.074)
  for(let j of [-2,-1,0,1,2])for(let k of [-1,1]){
    const x=j*.961+k*.159
    b.rod(point(g,x,1.46,.885),point(g,x,2.257,.885),.029,0xc8c7b8,8,.029,M.metal)
    for(let h of [1.52,2.195])b.rod(point(g,x,h,.801),point(g,x,h,.885),.021,alloy,7,.024,M.metal)
  }
  for(let s of [-1,1]){
    const p=(z,h)=>point(door,3.284*s,h,z)
    b.cub(g,s*3.17,2.54,.71,.534,3.727,1.363,brick,M.slate)
    b.cub(g,s*3.17,2.51,1.411,.461,3.664,.057,0xc57051,M.panel)
    for(let j=0;j<=6;j++)b.cub(g,s*3.17,.981+j*.526,1.448,.467,.021,.022,0x633628,M.panel)
    for(let j=0;j<=4;j++){
      const z=3.493+j*.424,v=y-.146*j
      b.rod(p(z,v-.15),p(z,v+.93),.035,alloy,8,.035,M.metal)
    }
    for(let h of [.483,.928])b.rod(p(3.495,y+h),p(5.397,h+.021),.037,alloy,8,.037,M.metal)
    site.block(...g(3.303*s,4.411),.087,2.013,g.a,'rail',1.527)
  }
  b.cub(g,0,4.029,1.65,7.329,.195,3.565,0x4b4b4a,M.soffit)
  b.cub(g,0,4.193,3.372,7.38,.479,.187,0x494b4d,M.panel)
  for(let s of [-1,1])b.cub(g,s*3.583,4.193,1.663,.162,.499,3.512,0x5b5753,M.metal)
  b.cub(g,0,3.924,2.639,4.624,.035,.099,0xfff4dc,M.light)
  b.label(g,0,4.567,3.478,4.15,.75,'自动化学院',0xeaeae3,{size:52,bold:700,space:.182})
  for(let k=-2;k<=2;k++)b.cub(g,k*.837,4.383,3.269,.03,.695,.042,0x3a3330,M.metal)
  site.block(...g(0,.389),5.836,.856,g.a,'wall',4.196)
  for(const s of [-1,1])site.block(...g(s*3.17,.721),.548,1.47,g.a,'column',4.573)
  pinboard(b,g,-5.376,1.979,.94,2.45,1.338,5)
}
export function automationWing(ctx,f){
  const {site,b}=ctx,g=f.sub(0,-10.16,Math.PI)
  const width=70.8,spacing=width/18
  b.cub(g,0,4.299,.182,width,8.609,.484,stone,M.slate)
  b.cub(g,0,4.298,.34,width,.746,.924,0x7b746f,M.slate)
  b.cub(g,0,.224,.381,width,.667,1.067,0x736961,M.rock)
  for(let j=0;j<18;j++){
    const u=(j-8.5)*spacing,vestibule=j===13||j===14
    const x=u-spacing*.5
    b.cub(g,x,4.286,.412,.442,8.572,.843,stone,M.slate)
    b.cub(g,x,14.882,.153,.297,12.783,.379,sand,M.clad)
    for(let k=0;k<5;k++){
      if(vestibule&&k<2)continue
      const low=k<2,y=k*4.28+2.167,v=low?.453:.057
      const window=g.sub(u-.264,v)
      b.face(window,0,y,0,2.059,2.556,0x476177,M.window,1,1,[j,k,j+1,k,j+1,k+1,j,k+1])
      place(ctx,'auto-window',window,y,labPane,106,1,1,1,false)
      if(low){
        b.cub(g,u-1.413,y,.614,.352,3.576,.883,0x928e89,M.slate)
        b.cub(g,u+.817,y,.586,.263,3.512,.824,0x817e77,M.slate)
        place(ctx,'auto-louvres',g.sub(u+1.308,.552),y,blades,81,1,1,1,false)
      }else{
        b.cub(g,u+1.3,y,.089,.53,2.659,.216,0xb6aaa1,M.concrete)
        b.cub(g,u+.961,y,.24,.147,2.734,.465,sand,M.panel)
      }
    }
  }
  // The dark stair light sits over the entrance between two brick cheeks.
  for(const [x,y,w,d] of [[0,8.603,width,.642],[0,17.13,width,.287],[0,21.156,width+.46,.718]]){
    b.cub(g,x,y,.353,w,d,1.217,0xc7bca9,M.clad)
    b.cub(g,x,y-d*.5,.804,w,.083,.387,0x797267,M.panel)
    b.cub(g,x,y+d*.5,.861,w+.116,.085,.411,0xd9d4c5,M.panel)
  }
  const u=5*spacing
  b.cub(g,u,9.051,.52,7.074,9.784,1.065,0x423c39,M.panel)
  curtain(b,g,u,4.242,1.068,6.131,9.593,5,[2.053,4.208,6.522,8.314],0x3b505d,iron)
  for(let s of [-1,1]){
    b.cub(g,u+s*3.509,9.094,1.12,.845,9.971,1.171,brick,M.panel)
    b.cub(g,u,9.094+s*4.633,1.126,7.772,.74,1.166,brick,M.panel)
    for(let k=-7;k<=7;k++)b.cub(g,u+s*3.509,9.094+k*.577,1.716,.851,.021,.029,0x864f3a,M.panel)
  }
  site.block(...g(0,.411),width,.867,g.a,'wall',8.912)
  site.plaza(...g(u,4.393),15.268,9.172,g.a,'parking')
  site.plaza(...g(u,10.496),4.39,5.939,g.a,'parking')
  for(let [a,c] of [[-33.715,-9.266],[-5.481,11.381],[28.41,34.714]]){
    border(ctx,g(a,2.086),g(c,2.086),-.108,1.21,.873,'laurel')
  }
  entry(ctx,g.sub(u,0))
}

// Only the lettering on the end wall is identifiable in the moving
// shot. Do not change the destination of the geography building.
export function crossCentre(ctx,f){
  const {b,site}=ctx
  const g=f.sub(-23.998,-6.682,-Math.PI/2)
  b.cub(g,0,9.204,.281,7.111,18.604,.884,0xe5d8bd,M.clad)
  for(let i=0;i<=4;i++){
    const y=.58+i*4.208
    for(let q of [0,.412])b.cub(g,0,y+q,.727,7.148,.115,.154,0xa69983,M.panel)
  }
  b.cub(g,0,18.614,.235,7.167,.219,1.179,0xc4bdb0,M.panel)
  b.label(g,-1.722,10.269,.831,1.334,14.98,'未来信息学科交叉中心',0x213b6a,{vert:true,size:44,bold:700,space:.325})
  site.block(...g(0,.263),7.121,.935,g.a,'wall',18.753)
}
