import {M} from './mesh.js'
import {smooth} from './math.js'
import {thirdEntry} from './blocks.js'
import {foldingScreens} from './library-curtain.js'
import {relief} from './identity.js'
import {point} from './route-facade.js'

const dark=0x212a35,ivory=0xfffced,silver=0xbbc0c1
export const green=0x386b69,navy=0x254295,white=0xf2f1eb
export function fluted(b,g,x,y,v,w,h,col=navy,pitch=.068){
  b.cub(g,x,y,v-.11,w,h,.214,col,M.panel)
  b.face(g,x,y,v+.006,w,h,col,M.flutedMetal,w/pitch,h)
}
function poly(ctx,points,fill,line=0){
  ctx.beginPath()
  for(const [x,y] of points)ctx.lineTo(x,y)
  ctx.closePath()
  if(line){ctx.strokeStyle=fill;ctx.lineWidth=line;ctx.stroke()}
  else{ctx.fillStyle=fill;ctx.fill()}
}
function word(c,x,y,text,size,w,col='#fff',font='Microsoft YaHei, sans-serif'){
  c.textBaseline='middle';c.textAlign='center';c.fillStyle=col
  c.font='bold '+size+'px '+font
  c.fillText(text,x,y,w)
}

// Both ends have the same blue lightbox. The university emblem is the
// lossless enamel used on the gates, independent of the lettering atlas.
export function plate(b,g,x,y,v,w){
  const h=w*.252
  const uv=b.atlas.draw('third:first-floor',524,132,c=>{
    const wash=c.createLinearGradient(0,0,0,132)
    wash.addColorStop(0,'#193881');wash.addColorStop(.45,'#3657b8');wash.addColorStop(1,'#1e3c88')
    c.fillStyle=wash;c.fillRect(0,0,524,132)
    const edge=[[12,27],[27,12],[134,12],[153,23],[427,23],[449,12],[495,12],[512,26],
      [512,82],[516,92],[516,108],[500,121],[335,121],[316,116],[83,116],[63,123],[23,123],
      [9,110],[9,98],[14,91]]
    for(const d of [0,5]){
      const inset=edge.map(([x,y])=>[x+(x>262?-d:d),y+(y>66?-d:d)])
      poly(c,inset,'#dae9ff',d?1.35:2.22)
    }
    for(let s=0;s<2;s++)for(let i=0;i<6;i++){
      const x=(s?446:28)+7*i,y=s?31:104
      poly(c,[[x,y],[x+5,y-6],[x+7,y-6],[x+3,y],[x+7,y+6],[x+5,y+6]],'#ecfaff')
    }
    word(c,82,29,'RESTAURANT',11,97)
    word(c,286,14,'CREATIVITY   &   NUTRITION',10,228,'#c7dcfb')
    word(c,295,68,'南 邮 第 三 食 堂 一 楼',41,379)
    word(c,130,99,'NJUPT',15,59)
    word(c,448,99,'巨百餐饮',14,85)
    c.fillStyle='#dae9ff';c.fillRect(168,94,225,2);c.fillRect(168,100,203,1)
  })
  b.cub(g,x,y,v-.087,w+.071,h+.078,.175,dark,M.metal)
  b.face(g,x,y,v+.006,w,h,0xffffff,M.litSign,1,1,uv)
  relief(b,g,x-.37*w,y-.043*h,v+.012,.447*h)
}

// Black padded windbreaks have separate seams, a small framed vision
// panel in each leaf and a gathered hem. The central six at the public
// door are separate moving panels on the winter track below.
export function windbreak(b,g,x,y,v,w,h,open=false){
  const pitch=w/10
  b.cub(g,x,y+h,v,w+.124,.119,.18,dark,M.metal)
  if(!open)b.cub(g,x,y+h/2,v-.052,w,h,.059,0x1f2832,M.matte)
  for(let i=0;i<10;i++){
    if(open&&i>=2&&i<8)continue
    const f=g.sub(x+(i-4.5)*pitch,v),phase=i*2.372
    const mid=y+h*.61,win=pitch*.259,hh=h*.088
    const cloth=(u,a)=>point(f,pitch*u,y+h*a,.037+.029*Math.cos(u*9.5+phase+a*1.6)+
      .067*Math.pow(1-a,2)*(.5+.5*Math.sin(phase+u*8)))
    for(let j=0;j<5;j++){
      const u=j*.2-.497,r=u+.2
      b.quad(cloth(u,.014),cloth(r,.014),cloth(r,.998),cloth(u,.998),i%3===0?0x393c4b:0x303442,
        M.paddedDoor,[j*.1644,0,(j+1)*.1644,0,(j+1)*.1644,h,j*.1644,h])
    }
    b.cub(f,0,mid,.077,win*2+.044,hh*2+.064,.069,0x14181e,M.matte)
    b.face(f,0,mid,.116,win*2-.014,hh*2-.012,i%4===0?0xa6b0b3:0x67747c,M.curtain)
    b.near(58,()=>{
      b.cub(f,pitch*.46,y+h*.509,.071,.019,h*.969,.017,0x161d27,M.matte)
      for(let s of [-1,1]){
        b.cub(f,s*win,mid,.117,.019,hh*2,.015,0x3b4145,M.metal)
        b.cub(f,0,mid+s*hh,.118,win*2,.017,.019,0x3b4145,M.metal)
      }
    })
  }
}

export function smile(b,g,y){
  const uv=b.atlas.draw('third:keep-smile',288,109,c=>{
    c.fillStyle='#ffe665'
    c.beginPath();c.arc(68,78,65,Math.PI,0);c.lineTo(133,103);c.lineTo(3,103);c.fill()
    c.fillStyle='#352918'
    for(let x of [82,106]){
      c.beginPath();c.ellipse(x,52,4.8,9,-.16,0,Math.PI*2);c.fill()
    }
    c.strokeStyle='#382a12';c.lineWidth=3.8;c.lineCap='round'
    c.beginPath();c.arc(95,68,26,.13,3.077);c.stroke()
    for(let x of [69,121]){c.beginPath();c.moveTo(x-3,72);c.lineTo(x+3,68);c.stroke()}
    word(c,209,40,'保持微笑',21,126,'#fff9bd')
    word(c,209,67,'KEEP SMILE',21,133,'#fffee0','Arial')
    word(c,210,90,'HAPPY   ·   EVERYDAY',10,120,'#eeeffb','Arial')
  })
  b.face(g,0,y,.062,2.647,1.013,0x111b35,M.sign,1,1,uv)
  b.face(g,-.031,y+.049,.098,2.647,1.013,ivory,M.litSign,1,1,uv)
}

// Illustrated food cards for the narrow menu lightboxes by the steps.
export function dishes(b,g,x,y,v,w,h,id=0){
  const uv=b.atlas.draw('third:menu:'+id,96,156,c=>{
    const bg=['#6f2023','#ffefcb','#372220'][id],fg=id===1?'#8e291e':'#fff2ce'
    c.fillStyle=bg;c.fillRect(0,0,96,156)
    c.fillStyle=fg;c.fillRect(6,6,84,1);c.fillRect(6,149,84,1)
    const round=(x,y,r,s,col)=>{
      c.fillStyle=col;c.beginPath();c.ellipse(x,y,r,s,0,0,Math.PI*2);c.fill()
    }
    word(c,48,20,['美味上新','今日推荐','特色风味'][id],16,79,fg)
    for(let k=0;k<2;k++){
      const x=38+20*k,y=58+k*54
      round(x,y+3,30,22,'#a67142');round(x,y,30,22,'#fff7e7');round(x,y,26,18,'#e69743')
      for(let i=0;i<27;i++){
        const a=(i+id)*2.4,r=4*Math.sqrt(i+1)
        round(x+Math.sin(a)*r,y+Math.cos(a)*r*.68,5,3,['#be562a','#f2c351','#749a43','#803f2a','#fff3c7'][(i+k+id)%5])
      }
      c.fillStyle=fg
      for(let j=0;j<3;j++)c.fillRect(k?6:72,y-5+j*5,j===2?11:17,2)
    }
  })
  b.cub(g,x,y,v-.028,w+.039,h+.033,.056,0x574841,M.metal)
  b.face(g,x,y,v+.01,w,h,0xffffff,M.litSign,1,1,uv)
}

export function cooler(ctx,g,y){
  const {b,site}=ctx,red=0xab1f2e
  b.cub(g,0,y+1.01,0,.787,1.968,.747,red,M.panel)
  b.cub(g,0,y+1.034,.375,.685,1.575,.065,0x262930,M.metal)
  b.cub(g,0,y+.105,0,.798,.171,.761,0x515057,M.louvre)
  b.label(g,0,y+1.893,.38,.678,.146,'冰爽畅饮',ivory,{size:23})
  b.near(64,()=>{
    for(let j=0;j<5;j++){
      b.cub(g,0,y+.279+.296*j,.424,.68,.029,.074,ivory,M.metal)
      for(let i=-2;i<=2;i++){
        const p=g(.124*i,.426),h=y+.296*j+.302
        b.post(...p,h,h+.195,.047,[0xaf2d37,0xa3cddd,0x599e7a,0xfa9931][(j+(i===2?1:0))%4],7,.039,M.panel)
        b.post(...p,h+.194,h+.23,.019,white,6)
      }
    }
    ctx.clear.face(g,0,y+1.032,.492,.684,1.478,0x9aaebb,M.clear)
    b.cub(g,.284,y+1.046,.503,.026,.48,.057,silver,M.metal)
  })
  for(let s of [-1,1]){
    const f=g.sub(s*.394,0,s*Math.PI/2)
    b.label(f,0,y+1.33,.009,.625,.37,'冰镇饮品',0xfffff7,{size:21})
    b.cub(f,0,y+.647,.008,.603,.043,.018,white,M.panel)
  }
  site.block(...g(),.792,.837,g.a,'prop',y+2.03)
}

// The centre of each dark padded strip has a real cut-out, with a welded
// black border on both faces. The game camera can see through either way.
function paddedLeaf(b){
  const w=.5498,h=2.634,y=1.609,x=.136,v=.211,c=0x303444,trim=0x191c24
  for(let [u,t,width,height] of [[0,(y-v)/2,w,y-v],[0,(h+y+v)/2,w,h-y-v],
    [-w/4-x/2,y,w/2-x,2*v],[w/4+x/2,y,w/2-x,2*v]]){
    b.box(u,t,0,width,height,.038,c,0,M.paddedDoor)
  }
  for(let s of [-1,1]){
    b.box(s*x,y,0,.047,2*v+.049,.064,trim,0,M.matte)
    b.box(0,y+s*v,0,x*2,.041,.064,trim,0,M.matte)
    b.box(s*(w*.5-.015),h/2,0,.027,h,.059,0x1d222c,0,M.matte)
    b.box(0,h/2+s*(h/2-.041),0,w,.078,.047,0x212737,0,M.paddedDoor)
    for(let j=0;j<4;j++)b.box((j-1.5)*.106,2.501,s*.022,.027,.249,.015,0x262832,0,M.matte)
  }
}
export function canteenScreens(scene,material,atlas){
  const fold=(u,v,y)=>smooth((5.25-Math.max(Math.abs(v-1.26),Math.abs(u)-.5,Math.abs(y-.19)*1.76))/3.11)
  return foldingScreens(scene,material,atlas,paddedLeaf,thirdEntry,'third-winter-screens',.14,1.303,.5498,.453,fold)
}
