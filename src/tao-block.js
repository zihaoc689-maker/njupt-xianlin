import {M} from './mesh.js'
import {place} from './details.js'
import {acUnit} from './facade.js'
import {curtain,point,stoneSteps} from './route-facade.js'

const frost=0xe0e2e0,ivory=0xe9e9e5,gray=0xb0b5bc,rail=0x484d54,blue=0x53728c

function landingWindow(b,f){
  b.cub(f,0,1.646,.053,1.139,2.301,.173,0xc4c7c8,M.mosaic)
  curtain(b,f,0,.567,.151,1.013,2.197,1,[.716,1.394],0x7f95a1,0xbfc3bf,.048)
  b.cub(f,0,.545,.191,1.226,.103,.309,ivory,M.granite)
}

function dryingCage(b,f){
  b.cub(f,0,1.731,.059,1.361,2.123,.159,0x45474a,M.soffit)
  b.cub(f,0,.613,.349,1.422,.143,1.073,ivory,M.concrete)
  for(let x of [-.673,.673])b.cub(f,x,1.738,.423,.107,2.277,1.018,frost,M.mosaic)
  for(let y of [.755,1.121,1.426,1.631])b.cub(f,0,y,.767,1.321,.035,.038,rail,M.metal)
  b.cub(f,0,1.176,.772,.043,.974,.044,rail,M.metal)
}

// The tile returns are handed. The 27 plaque is on the east wall, facing
// the water tanks. The opposite pair flank the low courtyard entrance.
export function tiledEnd(ctx,g,no,sign,top,floors){
  const {b}=ctx
  const flip=sign>0?-1:1
  b.cub(g,0,top*.5,.049,13.491,top+.12,.176,frost,M.mosaic)
  b.cub(g,-4.182*flip,top*.5,.136,5.054,top+.326,.219,gray,M.mosaic)
  b.cub(g,.911*flip,top*.5,.19,5.195,top+.236,.346,ivory,M.mosaic)
  b.cub(g,4.142*flip,top*.5,.184,2.537,top+.19,.305,0xc7caca,M.mosaic)
  b.cub(g,4.951*flip,top*.5,.524,.918,top+.127,.918,ivory,M.mosaic)
  b.cub(g,3.322*flip,top*.5,.514,.674,top+.126,.879,ivory,M.mosaic)
  for(let j=0;j<floors;j++){
    const y=j*3.34
    b.cub(g,-4.182*flip,y+.184,.241,5.046,.334,.094,ivory,M.mosaic)
    const shaft=g.sub(-2.098*flip,.239),vent=g.sub(3.888*flip,.225)
    place(ctx,'tao:stair-slit',shaft,y,landingWindow,242)
    place(ctx,'tao:cage',vent,y,dryingCage,187)
    if(j>0)place(ctx,'ac',vent.sub(0,.484),y+2.153,acUnit,139,.784,.828,.762)
    b.cub(g,4.032*flip,y+3.042,.558,2.179,.649,.927,frost,M.mosaic)
  }
  for(let t of [-1,1]){
    b.post(...g(t*6.373,.285),.098,top+.108,.055,0xc4c6c3,8,.055,M.metal)
    b.cub(g,6.383*t,top+.207,.223,.356,.518,.456,ivory,M.mosaic)
  }
  b.cub(g,1.16*flip,top+.308,.232,5.784,.764,.367,frost,M.mosaic)
  b.cub(g,1.17*flip,top+.724,.254,5.885,.094,.471,ivory,M.concrete)
  b.cub(g,0,.231,.181,13.57,.623,.488,0xadaeaf,M.granite)
  const x=.589*flip,y=no===27?6.168:8.473
  const u=(d)=>point(g,x,y,d)
  b.rod(u(.35),u(.422),.542,0x9eabb3,32,.523,M.metal)
  b.rod(u(.422),u(.449),.509,no===27?0x356fa9:0xecebe8,32,.503,M.paint)
  b.label(g,x,y-.031,.463,.695,.621,String(no),no===27?0xe9f0ed:0x687785,{size:48,space:-.026})
  if(no===27)b.label(g,x,y+.272,.462,.356,.118,'桃苑',0xeeeedd,{size:21})
}

function openBay(b,f){
  b.cub(f,0,1.491,.04,3.597,2.985,.15,0xb9b9b5,M.mosaic)
  b.face(f,-.851,1.131,.122,.997,2.173,0x3d4b5a,M.panel)
  curtain(b,f,.732,.932,.129,1.453,1.416,2,[1.019],0x576a7a,0x6b7778,.041)
  b.cub(f,0,.156,.866,3.706,.296,1.839,0x93918b,M.soffit)
  b.cub(f,0,.186,1.708,3.707,.362,.179,ivory,M.mosaic)
  b.cub(f,.807,.844,1.602,1.712,1.012,.19,0xb0b5bd,M.mosaic)
  b.cub(f,-1.697,1.797,1.057,.369,3.129,1.458,ivory,M.mosaic)
  b.cub(f,0,2.986,1.589,3.7,.531,.364,0xdadbd7,M.mosaic)
  b.cub(f,.79,1.366,1.631,1.771,.068,.231,0x878d91,M.metal)
}

function galleryTrim(b,f){
  for(let y of [.541,.824,1.089,1.347])b.cub(f,-.785,y,1.631,1.62,.034,.056,0x42464b,M.metal)
  b.cub(f,-.66,.848,1.606,.041,1.063,.045,rail,M.metal)
  b.cub(f,-.535,1.108,.16,.067,.413,.068,0x979fa3,M.metal)
  b.cub(f,-.826,2.339,.137,.943,.312,.042,0x393b3b,M.perforated)
  for(let x of [-1.316,-.199])b.cub(f,x,1.175,.174,.062,2.275,.077,0xe4e4de,M.concrete)
  b.cub(f,-1.258,2.538,.251,.182,.163,.234,0xfff0c6,M.light)
}
function vestibule(ctx,g){
  const {site,b}=ctx
  curtain(b,g,0,.843,.201,7.22,2.85,7,[1.217,2.19],0x52657a,0x8392a3,.067)
  b.cub(g,0,.384,2.724,7.93,.902,5.469,0xb6b6b2,M.granite)
  site.platform(...g(0,2.711),7.933,5.492,g.a,.837)
  stoneSteps(ctx,g.sub(0,6.364),6.812,1.808,.915,6,-.078)
  for(let s of [-1,1]){
    b.cub(g,s*3.674,2.261,4.941,.845,4.793,.911,frost,M.mosaic)
    b.cub(g,s*3.674,2.993,2.921,.861,3.055,4.113,frost,M.mosaic)
    b.cub(g,s*3.66,3.217,5.412,.135,.619,.061,0x6e5142,M.metal)
    site.block(...g(s*3.662,4.94),.864,.917,g.a,'column',4.742)
    site.block(...g(s*3.668,2.945),.876,4.129,g.a,'wall',4.766)
    b.cub(g,.164*s,1.863,.341,.035,.786,.176,0xcfcebd,M.metal)
  }
  b.cub(g,0,4.294,3.051,8.172,.717,6.251,0xdcdeda,M.mosaic)
  b.cub(g,0,4.637,5.012,8.191,.579,.874,ivory,M.mosaic)
  b.cub(g,0,3.944,3.049,6.442,.113,6.16,0xa3a6a7,M.soffit)
  site.block(...g(0,3.06),8.16,6.262,g.a,'canopy',4.912,3.842)
  b.cub(g,0,3.878,4.511,2.019,.056,.29,0xffedcd,M.light)
  for(let j=0;j<5;j++){
    const y=4.523+j*3.221
    b.cub(g,0,y+1.53,.04,7.643,3.223,.111,0x929798,M.soffit)
    b.cub(g,-2.708,y+1.416,1.054,1.498,3.511,2.192,ivory,M.mosaic)
    b.cub(g,1.945,y+.233,1.012,3.764,.454,1.822,frost,M.mosaic)
    for(let k=0;k<4;k++)b.cub(g,1.918,y+.649+.223*k,1.838,3.779,.05,.047,rail,M.metal)
    for(let k of [-1,1]){
      const path=t=>point(g,-.877+k*.856*t,y+1.993+.664*t,1.953)
      for(let a=0;a<4;a++)b.rod(path(-.944).map((v,i)=>i===1?v-.19*a:v),path(.956).map((v,i)=>i===1?v-.19*a:v),.024,rail,5,.024,M.metal)
    }
  }
  b.cub(g,-1.09,20.957,.752,4.454,1.266,2.757,ivory,M.mosaic)
  for(let x of [-3.212,.392,3.73])b.cub(g,x,12.316,.884,.377,16.459,2.252,frost,M.mosaic)
}
export function northCorridor(ctx,g,w,withStoop=true){
  const {b,site}=ctx,core=withStoop?10.672:0
  for(let s of [-1,1]){
    const width=w*.5-s*core-6.791
    const n=Math.round(width/3.771),pitch=width/n,mid=core+s*(width*.5+3.849)
    const f=g.sub(mid,0)
    b.cub(f,0,1.998,.677,width,4.154,1.478,0xdbddd9,M.mosaic)
    b.cub(f,0,.348,1.221,width,.815,1.744,0xbdbfbc,M.mosaic)
    site.block(...f(0,.993),width,2.007,g.a,'wall',20.145)
    for(let j=0;j<n;j++){
      const q=f.sub((j+.5-n*.5)*pitch,0)
      curtain(b,q,0,.818,1.46,pitch-.41,2.614,3,[.881,2.214],0x7c8f9d,blue,.064)
      b.near(63,()=>{
        for(let k=-10;k<=10;k++)b.cub(q,k*(pitch-.49)/21,2.121,1.577,.021,2.536,.031,0x9aa4aa,M.metal)
      })
      for(let k=0;k<5;k++){
        const h=3.973+k*3.228
        place(ctx,'tao:gallery',q,h,openBay,345,pitch/3.697,1,1)
        place(ctx,'tao:balustrade',q,h,galleryTrim,135,pitch/3.697,1,1)
      }
      if(j%4===0){
        const x=pitch*.5-.1
        b.post(...q(x,1.866),.231,20.144,.089,0xc1c4c1,8,.089,M.concrete)
        for(let k=0;k<6;k++)b.cub(q,x,2.396+k*3.172,1.848,.229,.068,.193,0x808486,M.metal)
      }
    }
    b.cub(f,0,20.377,.978,width+.267,.672,1.971,ivory,M.mosaic)
    const coreEnd=f.sub(s*(width*.5+1.431),0)
    b.cub(coreEnd,0,10.153,.938,3.092,20.621,2.194,frost,M.mosaic)
    site.block(...coreEnd(0,.912),3.08,2.172,g.a,'wall',20.439)
    for(let k=0;k<5;k++){
      const y=k*3.24+5.29
      curtain(b,coreEnd,0,y,2.043,2.415,1.099,3,[],0x85949e,0xb0b4b1,.048)
    }
  }
  if(withStoop)vestibule(ctx,g.sub(core,0))
  else b.cub(g,0,10.234,.531,7.855,20.613,1.437,0xe4e5e1,M.mosaic)
}
