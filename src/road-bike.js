import {M} from './mesh.js'
import {TAU} from './math.js'
import {place} from './details.js'
import {sweep} from './spline.js'

// Drop-bar commuter bikes in the two arcades. The rear hub, bottom
// bracket, stays and chain use the same two axle centres as the wheels.
const rubber=0x1c1e22,carbon=0x32363d,steel=0xa3abad,brushed=0x747e85
const red=0xb83530,ivory=0xe6ded1,R=.331,front=-.493,rear=.513
const tube=(b,p,q,r,c=carbon,n=7)=>b.rod(p,q,r,c,n,r,M.metal,false)
function rim(b,z,near){
  const p=(j,d,x)=>[x,R+d*Math.sin(j*TAU/32),z+d*Math.cos(j*TAU/32)]
  for(let i=0;i<32;i++){
    function span(d,x,e,u,c,k=M.metal){
      b.quad(p(i,d,x),p(i+1,d,x),p(i+1,e,u),p(i,e,u),c,k)
    }
    if(!near){
      span(R,-.012,R,.012,rubber,M.matte)
      for(let s of [-1,1]){
        span(R,s*.012,.309,s*.016,rubber,M.matte)
        span(.31,s*.016,.303,s*.013,brushed)
        span(.303,s*.013,.267,s*.01,(i%16===1||i%16===2)?steel:carbon)
      }
      span(.267,.01,.267,-.01,rubber)
    }else{
      const x=i%2?.027:-.027,j=i+(i%4<2?2.611:-2.611)
      b.quad(p(i,.021,x),p(j,.27,0),p(j+.053,.27,0),p(i+.417,.021,x),steel,M.metal)
      if(i%4!==0)span(.076,-.047,.061,-.047,steel)
      if(i%4===1)b.quad(p(i,.022,-.047),p(i+3,.064,-.047),
        p(i+4,.064,-.047),p(i+2,.022,-.047),steel,M.metal)
      if(i===8)tube(b,p(i,.266,0),p(i,.235,0),.004,rubber,4)
    }
  }
  if(!near)b.rod([-.06,R,z],[.06,R,z],.024,brushed,9,.024,M.metal)
}
function build(b,colour,near){
  const head=[0,.857,-.313],bottom=[0,.282,.087],saddle=[0,.842,.242]
  const fork=[0,.686,-.376]
  for(const z of [front,rear])rim(b,z,near)
  if(!near){
    tube(b,bottom,saddle,.021,colour)
    tube(b,[0,.792,.222],head,.018,colour)
    tube(b,bottom,[0,.739,-.353],.032,colour,9)
    tube(b,fork,head,.033,colour,9)
    tube(b,[0,.845,-.318],[0,.937,-.294],.018)
    tube(b,[0,.921,-.304],[0,.946,-.397],.019)
    tube(b,[0,.801,.231],[0,.962,.279],.015)
    b.ball(0,.967,.282,.081,.026,.099,rubber,10,4)
    b.ball(0,.967,.169,.037,.021,.112,rubber,9,4)
    b.box(0,.901,.281,.037,.044,.027,0xc51a24,0,M.paint)
    tube(b,[-.029,.265,.156],[-.188,.008,.273],.009)
    for(const s of [-1,1]){
      const tail=[.061*s,R,rear]
      tube(b,tail,[.025*s,.686,.197],.009,colour)
      tube(b,tail,[.027*s,.282,.091],.015,colour)
      sweep(b,[[.046*s,R,front],[.041*s,.557,-.413],[.035*s,.658,-.39],fork],
        [.011,.016,.018,.02],colour,M.paint,7)
      const bar=[[0,.946,-.397],[.151,.946,-.397],[.191,.939,-.422],[.199,.941,-.495],
        [.201,.922,-.539],[.206,.868,-.562],[.211,.813,-.52],[.214,.799,-.457],[.217,.796,-.37]]
      sweep(b,bar.map(([x,y,z])=>[s*x,y,z]),bar.map(()=>.015),rubber,M.matte,7)
      tube(b,[.199*s,.926,-.51],[.197*s,.984,-.562],.02,rubber)
      tube(b,[.197*s,.952,-.569],[.196*s,.832,-.594],.009,carbon)
      const pedal=[.087*s,.282+.14*s,.087-.069*s]
      tube(b,[.074*s,.282,.087],pedal,.013,brushed)
      b.box(.131*s,pedal[1],pedal[2],.096,.023,.079,rubber)
    }
    return
  }
  // Exposed cassette, derailleur, double chainset and return through
  // the two jockey wheels. Show the brake lines only at walking range.
  for(let i=0;i<7;i++)b.rod([.039+.006*i,R,rear],[.044+.006*i,R,rear],
    .076-.007*i,brushed,12,.076-.007*i,M.metal)
  for(let j=0;j<2;j++){
    const x=.049+.011*j
    b.rod([x,.282,.087],[x+.006,.282,.087],.078+j*.023,carbon,19,.078+j*.023,M.metal)
  }
  b.rod([.066,.282,.087],[.073,.282,.087],.064,brushed,16,.064,M.metal)
  const chain=[[.387,.093],[.391,.504],[.357,.571],[.285,.552],[.251,.49],[.172,.538],[.181,.091]]
  for(let j=1;j<chain.length;j++)tube(b,[.063,...chain[j-1]],[.063,...chain[j]],.005,carbon,4)
  for(let [y,z] of [[.254,.5],[.181,.51]])b.rod([.052,y,z],[.073,y,z],.029,steel,9,.029,M.metal)
  for(const s of [-1,1]){
    sweep(b,[[s*.194,.974,-.55],[s*.155,.908,-.626],[s*.051,.819,-.641],
      [s*.058,.762,-.458],[s*.021,.781,-.366]],[.003,.003,.003,.003,.003],rubber,M.matte,4)
    for(let i=0;i<13;i++){
      const t=i*.012
      tube(b,[.217*s,.796+t*.092,-.372-t],[.217*s,.796+t*.092,-.374-t],.0156,brushed)
    }
  }
  const water=[[0,.392,.035],[0,.535,.07],[0,.558,.075],[0,.587,.081]]
  sweep(b,water,[.031,.032,.022,.02],ivory,M.panel,10)
  tube(b,water[3],[0,.603,.085],.017,red)
  tube(b,[0,.422,.042],[0,.466,.053],.033,red)
}
export function parkedRoadBike(ctx,g,y,crimson=false){
  for(let detail of [false,true]){
    const name='road-bike-'+(detail?'fittings':crimson?'red':'black')
    place(ctx,name,g,y,b=>build(b,crimson?red:carbon,detail),detail?19:66,1,1,1,!detail)
  }
  return ctx.site.block(...g(),.457,1.658,g.a,'prop',y+.989)
}
