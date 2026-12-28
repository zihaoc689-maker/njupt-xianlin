import {rng} from './math.js'
import {M} from './mesh.js'
import {point,alloy} from './route-facade.js'
import {schoolScript,decal} from './identity.js'
import {acUnit} from './facade.js'
import {place} from './details.js'
import {shopLight} from './arcade-light.js'

let prints
export async function prepareExhibit(source){
  prints=new Image()
  prints.src=source
  await prints.decode()
}

// The ten numbered columns, gold rules, end panel and overposted notices
// follow the 60–62 s pan. Use views rendered from this campus for the
// little prints. The unreadable running text is represented by linework.
function display(c,w,h){
  const r=rng(74125)
  c.scale(w/1920,h/236)
  function gradient(x,y,u,v,colors){
    const g=c.createLinearGradient(x,y,u,v)
    colors.forEach((k,i)=>g.addColorStop(i/(colors.length-1),k))
    return g
  }
  const fill=(ink,...args)=>{c.fillStyle=ink;c.fillRect(...args)}
  const tint=gradient(0,0,0,236,['#77251b','#b73221','#bc3c26','#ca492d','#a93625'])
  fill(tint,0,0,1920,236)
  for(let i=0;i<9;i++)fill('#ffcb63',0,211+2.91*i,1920,1.13)
  const glare=gradient(0,184,0,228,['#ee922700','#ffb72a09','#ffd93652','#e57f190a'])
  fill(glare,0,184,1920,52)
  for(let j=0;j<10;j++){
    const x=12+169.4*j
    const grad=gradient(x,0,x+161,0,['#ffcb67','#f0a643','#ce6228','#a7331c'])
    fill('#8e2619',x+.5,24,157,22)
    fill(grad,x,22,157,22)
    fill('#ffbd56',x,22,158,1)
    fill('#ffbc57',x+156,23,3,6)
    c.fillStyle='#823511'
    c.font='bold 20px Georgia'
    c.textAlign='center'
    c.fillText(j+1,x+13,40)
    c.textAlign='left'
    c.font='bold 11px "Microsoft YaHei",sans-serif'
    c.fillStyle='#fff1a2'
    c.fillText(['仙林校区','校园印记','中博湖畔','图书馆','学科大楼','教学园区','体育场馆','战邮广场','校园风景','林荫步道'][j],x+29,35)
    fill('#ffe4a5',x+29,39,r(77,119),1.2)
    for(let k=0;k<23;k++){
      const span=(k<13||j%2===0)?71:154
      const indent=k%7===0?6:0
      const width=span*(k%7===6?r(.391,.74):r(.924,.994))-indent
      fill('#ffdb90',x+indent,56+k*5.67,width,1.5)
      for(let a=1;a<width-1;a+=r(2,5.6))fill('#b44826',x+indent+a,55.99+k*5.67,.72,1.6)
    }
    for(let k=0;k<3;k++){
      const slide=j*3+k
      const a=x+79,b=53+43.7*k
      if(k===2&&j%2)break
      fill('#ffe3ab',a-1,b-1,76,41)
      c.drawImage(prints,slide%5*100,Math.floor(slide/5)*60,100,60,a,b,74,39)
      fill('#f7d9b117',a,b,74,39)
    }
    if(j%2){
      fill('#f4d6af',x,146,155,37)
      for(let i=0;i<3;i++)c.drawImage(prints,(j*3+2+i)%5*100,Math.floor((j*3+2)/5)*60,
        100,60,x+1+51*i,147,50,35)
    }
  }
  // White scraps lie over the original red printing. Each piece has
  // an irregular torn edge, a warm edge and a fragment of type.
  for(let [left,span,count] of [[233,91,11],[871,127,9],[1240,91,17],[1493,141,33]]){
    for(let i=0;i<count;i++){
      c.save();c.translate(r(left,left+span),r(144,222));c.rotate(r(-.189,.19))
      const w=r(17,45)
      const d=r(6,25)
      c.beginPath();c.moveTo(0,0);c.lineTo(w,1)
      for(let k=0;k<=8;k++)c.lineTo(w*(8-k)/8,d*r(.64,1.143))
      c.closePath();c.fillStyle=['#f5dec9','#d2d1c0','#f5ede0','#f0e0b2','#c29080'][i%5]
      c.fill();c.clip()
      if(i%3===0)fill(i%2?'#934435':'#70442c',3,3,w-7,3)
      for(let a=7;a<d;a+=3)fill('#9e978a',3,a,r(4,w-3),1)
      c.restore()
    }
  }
  c.save()
  c.translate(1718,92);c.rotate(-.065);c.transform(1,0,-.083,1,0,0)
  c.fillStyle='#ffe393';c.font='bold 36px STXingkai,KaiTi,serif'
  c.fillText('强国建设',0,-3)
  c.fillText('南邮有为',39,32)
  c.restore()
  c.fillStyle=gradient(0,133,0,177,['#ffe096','#de8644'])
  c.font='900 48px Arial,sans-serif'
  c.textAlign='center'
  c.fillText('NJUPT',1813,172,189)
  fill('#ffce82',1748,180,134,1)
  c.font='10px "Microsoft YaHei",sans-serif'
  c.fillText('厚德  弘毅  求是  笃行',1813,195)
}

export function meiBoard(ctx,head){
  const {b,site}=ctx,panel=head.sub(-2.408,0),w=19.224
  const uv=b.atlas.draw('mei:bulletin',1920,236,display)
  b.cub(panel,0,2.257,0,w+.126,2.397,.151,0x9e3421,M.metal)
  b.face(panel,0,2.25,.084,w,2.321,0xffffff,M.sign,1,1,uv)
  decal(b,head,5.977,3.163,.091,.233)
  schoolScript(b,head,6.619,3.179,.094,.932,0xffdc91)
  b.cub(panel,0,3.527,.176,w+.336,.13,.871,0x6e4c3b,M.metal)
  b.cub(panel,0,3.599,.216,w+.355,.044,.962,alloy,M.metal)
  for(let j=-3;j<=3;j++){
    const x=j*w/6
    b.cub(panel,x,1.754,-.076,.092,3.586,.251,0x844739,M.metal)
    b.cub(panel,x,.108,0,.261,.346,.365,0xaaa296,M.concrete)
    b.cub(panel,x,3.432,.193,.117,.134,.717,0x6e6862,M.metal)
    b.rod(point(panel,x,3.142,.026),point(panel,x,3.443,.511),.014,alloy,7)
    if(j===0||Math.abs(j)===3)b.cub(panel,x,2.264,.086,.043,2.441,.043,0x8e3828,M.metal)
    if(j<3)b.cub(panel,x+w/12,3.413,.497,1.872,.027,.059,0xffe5bf,M.lightBox)
  }
  site.block(...panel(),w+.178,.353,panel.a,'wall',3.644)
  const kerb=panel.sub(0,-.44)
  b.cub(kerb,0,-.005,0,w+.66,.173,.883,0x797674,M.concrete)
  for(let x of [-7.46,-6.317,-3.694,-2.613,1.344,3.127,5.395,6.571,8.247]){
    const unit=kerb.sub(x,-.126)
    place(ctx,'mei-case-condenser',unit,.581,acUnit,56)
    site.block(...unit(),.914,.44,unit.a,'prop',.902)
  }
  shopLight(site,panel.sub(0,.813),w-.498,2.137,7.769,[.591,.429,.333])
}
