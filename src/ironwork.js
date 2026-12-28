import {frame,TAU} from './math.js'
import {place} from './details.js'
import {M} from './mesh.js'

const dark=0x373837,edge=0x79736a,cast=0x5b5d5b
// Keep relief directly over the matching slots of the distance material.
// All dimensions are in metres. No collision step is needed at this scale.
function grate(b){
  for(let i=-6;i<6;i++){
    const x=(i+.5)*.05257
    b.box(x,.0009,0,.024,.008,.302,cast,0,M.metal)
    b.box(x-.002,.00472,0,.017,.003,.294,0x656864,0,M.metal)
  }
  b.box(0,.002,0,.659,.009,.023,cast,0,M.metal)
  for(const s of [-1,1]){
    b.box(0,.001,s*.163,.687,.01,.025,cast,0,M.metal)
    b.box(0,.005,s*.174,.712,.006,.007,edge,0,M.metal)
    b.box(s*.336,0,0,.026,.011,.311,cast,0,M.metal)
    b.box(s*.356,-.003,0,.019,.015,.365,dark,0,M.metal)
    for(const d of [-1,1])b.post(s*.316,d*.157,.004,.011,.009,edge,6,.008,M.metal)
  }
}

function ring(b,outer,inner,y,tint){
  const at=(i,r,h)=>[r*Math.cos(TAU*i/64),h,r*Math.sin(TAU*i/64)]
  for(let i=0;i<64;i++){
    b.quad(at(i,outer,y),at(i,inner,y),at(i+1,inner,y),at(i+1,outer,y),tint,M.metal)
    b.quad(at(i,outer,y),at(i+1,outer,y),at(i+1,outer,-.003),at(i,outer,-.003),dark,M.metal)
  }
}
function hatch(b){
  ring(b,.423,.388,.004,0x4c4c48)
  ring(b,.394,.388,.007,edge)
  ring(b,.37,.364,.007,0x777670)
  ring(b,.151,.142,.005,0x7b756c)
  for(let j=0;j<8;j++){
    const f=frame(0,0,(j+.5)*TAU/8)
    const p=f(0,.342)
    b.post(...p,.001,.006,.02,dark,12,.02,M.metal)
    b.post(...p,.006,.012,.014,edge,6,.011,M.metal)
  }
  for(let s of [-1,1]){
    b.box(s*.286,0,0,.042,.006,.052,dark,0,M.metal)
    b.box(s*.286,.003,0,.014,.004,.05,0x222422)
    for(let a of [-1,1])b.box(s*.286+a*.012,.006,0,.006,.006,.05,edge,0,M.metal)
  }
  const lettering=b.atlas.draw('hatch:rain',166,84,(c,w,h)=>{
    c.font='bold 64px "Microsoft YaHei",sans-serif'
    c.textAlign='center';c.textBaseline='middle'
    c.fillStyle='#403c39';c.fillText('雨水',w/2+3,h/2+5)
    c.fillStyle='#aaa699';c.fillText('雨水',w/2,h/2)
  })
  b.floor(0,.005,0,.223,.113,0xefefe3,0,M.sign,lettering)
}

export function hardware(ctx){
  for(const r of ctx.site.streets)for(const p of r.fittings){
    const f=frame(p.x,p.z,p.a)
    if(p.drain)place(ctx,'rain-grate',f,.016,grate,24,p.w/.736,1,p.d/.372,false)
    else place(ctx,'storm-drain',f,.008,hatch,23,1,1,1,false)
  }
}
