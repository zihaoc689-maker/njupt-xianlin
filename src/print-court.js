import {M} from './mesh.js'
import {rng} from './math.js'
import {point,alloy,curtain,whiteTile} from './route-facade.js'
import {shopLight} from './arcade-light.js'
import {acUnit} from './facade.js'
import {place} from './details.js'

const dark=0x394654,paint=0xe9e5d8,red=0xcb3429
function supplies(b,f){
  // Folding trestle, blue sorting tray and leaning page holder.
  b.cub(f,0,.685,0,1.344,.035,.397,paint,M.panel)
  b.cub(f,0,.653,.001,1.31,.038,.355,0x534034,M.wood)
  for(const s of [-1,1]){
    const x=.6*s
    for(const t of [-1,1]){
      b.rod(point(f,x,.019,.167*t),point(f,x,.669,-.153*t),.014,dark,6)
      b.post(...f(x,.167*t),0,.043,.021,dark,6)
    }
    b.rod(point(f,x,.252,-.138),point(f,x,.252,.139),.012,dark,6)
  }
  b.cub(f,-.142,.713,.027,.249,.021,.196,alloy,M.metal)
  b.quad([-.261,.728,.096],[-.014,.728,.096],[-.014,.928,-.011],[-.261,.928,-.011],0x33549a,M.panel)
  for(let i=0;i<3;i++)b.cub(f,.089,.72+.037*i,.082,.159,.031,.166,i===2?0xdfd1a7:paint,M.panel)
  b.cub(f,.419,.719,.016,.391,.028,.312,0x2785ba,M.panel)
  for(let s of [-1,1]){
    b.cub(f,.419,.774,.014+.149*s,.402,.109,.014,0x59b9e0,M.panel)
    b.cub(f,.419+.19*s,.774,.017,.016,.102,.296,0x4898c6,M.panel)
  }
  // Two stored extinguishers below the table, with gauges and hoses.
  for(const x of [.087,.278]){
    b.post(...f(x,0),.012,.417,.083,red,10,.077,M.paint)
    b.post(...f(x,0),.416,.472,.077,red,10,.024,M.paint)
    b.post(...f(x,0),.161,.311,.085,whiteTile,10,.082,M.panel)
    b.cub(f,x,.497,0,.158,.036,.069,dark,M.metal)
    b.rod(point(f,x,.483,.019),point(f,x+.071,.25,.089),.012,dark,6)
  }
  b.cub(f,-.386,.25,-.043,.307,.49,.042,whiteTile,M.panel)
  // Broom against the return pier.
  b.rod([-.859,.047,.15],[-.783,1.433,-.251],.016,0xc8beac,8)
  b.box(-.855,.051,.151,.168,.092,.047,0x9c8062,0,M.wood)
}

function title(b,f){
  b.cub(f,0,1.811,.046,3.271,2.296,.104,0x445776,M.metal)
  b.face(f,0,2.027,.104,3.163,1.768,0xcbc8bd,M.lightBox)
  for(let j=-2;j<=2;j++)b.cub(f,.637*j,2.026,.132,.043,1.813,.079,0x53698a,M.metal)
  b.cub(f,0,2.464,.154,3.231,.047,.079,0x566789,M.metal)
  const labels=['彩打','胶装','复印','扫描']
  for(let [i,label] of labels.entries()){
    b.label(f,-.951+i*.635,1.817,.173,.427,.89,label,red,{vert:true,size:31,space:.187})
  }
  b.label(f,0,2.694,.181,2.721,.24,'图 文 快 印',dark,{size:26,space:.28})
  b.cub(f,0,.896,.156,3.182,.397,.044,0xf8df4c,M.panel)
  b.label(f,-.102,.89,.188,2.603,.188,'论文装订  ·  资料打印',0xa1231f,{size:20,space:.089})
}

// The alley is open at the back, alongside the ladder, so it can be
// explored from the dormitory path as well as the lit arcade.
export function printCourt(ctx,g,a,d){
  const {site,b}=ctx
  const wall=g.sub(a,-.45,Math.PI/2),table=wall.sub(-.381,.427)
  title(b,wall)
  place(ctx,'stationery:counter',table,.331,supplies,41)
  site.block(...table(-.111,.008),1.622,.436,table.a,'prop',1.424)
  shopLight(site,wall.sub(0,.21),2.823,.741,3.71,[.563,.579,.469])
  const x=(a+d)*.5
  const base=g.sub(x,-5.792)
  const yard=site.plaza(...base(),d-a+.44,5.039,g.a,'gravel')
  yard.draw=b=>{
    b.floor(base.x,-.043,base.z,d-a+.44,5.039,0x938e7c,g.a,M.roadSlab)
    const soil=base(-.315,0)
    b.floor(soil[0],-.028,soil[1],d-a-.72,5.035,0x939751,g.a,M.winterSward)
  }
  site.platform(...base(),d-a+.44,5.039,g.a,-.043)
  site.platform(...base(-.32,0),d-a-.72,5.035,g.a,-.028)
  for(let [v,y,len] of [[-1.371,.335,2.597],[-3.047,.142,.437],[-5.791,-.031,5.031]]){
    b.cub(g,d-.589,y,v,.14,.024,len,0x93948a,M.drain)
    b.near(39,()=>{
      for(let k=-len*.49;k<len*.49;k+=.063)b.cub(g,d-.589,y+.015,v+k,.114,.006,.026,dark,M.metal)
    })
  }
  const side=g.sub(a,-5.311,Math.PI/2),other=g.sub(d,-5.311,-Math.PI/2)
  shopLight(site,side.sub(0,.328),3.932,1.338,4.962,[.378,.401,.339])
  shopLight(site,other.sub(.368,.112),3.414,1.332,2.829,[.171,.161,.135])
  for(const f of [side,other]){
    b.cub(f,0,2.012,-.613,5.384,4.275,1.221,0xdededa,M.mosaic)
    site.block(...f(0,-.611),5.384,1.219,f.a,'wall',4.222)
    b.cub(f,0,4.19,-.338,5.482,.163,1.953,0xb8b9b5,M.concrete)
    b.cub(f,0,.141,.009,5.36,.272,.093,0x93948e,M.granite)
    b.cub(f,0,3.956,.487,5.421,.056,.983,alloy,M.metal)
    for(let k=-2;k<=2;k++)b.rod(point(f,k,3.382,.052),point(f,k,3.951,.943),.017,alloy,6)
    curtain(b,f,-.214,f===side?1.104:2.952,.031,4.452,f===side?2.338:.823,5,f===side?[.433,1.859]:[],0x718492,dark)
    if(f===other)for(let i=0;i<34;i++){
      const x=-2.393+i*.132
      b.post(...f(x,.128),2.976,3.764,.014,0x515960,5,.014,M.metal)
    }
  }
  for(const [i,v] of [-2.16,-.871,1.527].entries()){
    const q=side.sub(v,.311)
    place(ctx,'ac',q,.532+.039*i,acUnit,57)
    site.block(...q(),.91,.393,q.a,'prop',.93)
    b.cub(q,0,.082,0,.857,.228,.444,0x9c9d96,M.concrete)
  }
  const back=g.sub(a+.326,-8.126)
  b.cub(back,0,2.328,-.133,2.546,4.911,.257,0xd4d4d0,M.mosaic)
  site.block(...back(0,-.133),2.546,.257,back.a,'wall',4.799)
  b.cub(back,0,.103,.016,2.541,.309,.066,0x8c8d89,M.granite)
  const at=(x,y)=>point(back,.941+x,y,.476-y*.17)
  for(const s of [-1,1])b.rod(at(s*.192,0),at(s*.192,1.882),.026,alloy,7)
  for(let k=0;k<6;k++)b.rod(at(-.192,.186+.298*k),at(.192,.186+.298*k),.023,0xaab0ae,7)
  site.block(...back(.942,.313),.47,.384,back.a,'prop',1.89)
  b.cub(back,.784,2.783,.072,.139,.122,.204,dark,M.metal)
  b.rod(point(back,.784,2.789,.132),point(back,.755,2.617,.342),.078,whiteTile,9)
  b.ball(...point(back,.755,2.621,.347),.063,.062,.065,0x1e2023,9,6,M.pane)
  const r=rng(7493)
  b.near(43,()=>{
    for(let i=0;i<187;i++){
      const u=r(-.779,.604),v=r(-2.236,2.388),w=r(.023,.088)
      b.tri(point(base,u,-.026,v),point(base,u+.026,-.026,v),point(base,u+.02,w-.023,v-.035),
        i%3?0x849354:0xa4a453,M.blade)
    }
    for(let [z,y] of [[-2.012,.334],[-5.745,-.018]]){
      b.rod(point(g,a+.282,y,z),point(g,d-.439,y+.003,z-.272),.009,0xb9ac8e,5)
    }
  })
}
