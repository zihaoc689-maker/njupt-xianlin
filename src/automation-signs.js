import {M} from './mesh.js'
import {TAU} from './math.js'
import {place} from './details.js'
import {point} from './route-facade.js'

const alloy=0xb9bec0,white=0xf8f7ef,graphite=0x363944,navy=0x283669
function badge(atlas){
  // Radial lettering and colour bands from the side view at 01:18.
  // Draw only the printed centre. The sloping case, rim, brackets and
  // book above it are independent surfaces with their own shadows.
  return atlas.draw('automation-shield',304,304,(c,w,h)=>{
    c.translate(w/2,h/2)
    const circle=(radius,colour,a=0,b=TAU)=>{
      c.fillStyle=colour;c.beginPath();c.moveTo(0,0);c.arc(0,0,radius,a,b);c.fill()
    }
    const ring=(radius,colour,line)=>{
      c.beginPath();c.arc(0,0,radius,0,TAU);c.lineWidth=line;c.strokeStyle=colour;c.stroke()
    }
    const path=(pts,fill,stroke,line)=>{
      c.beginPath()
      for(const [x,y] of pts)c.lineTo(x,y)
      c.closePath()
      if(fill){c.fillStyle=fill;c.fill()}
      if(stroke){c.lineWidth=line;c.strokeStyle=stroke;c.stroke()}
    }
    const ink='#1e2968',paper='#fffdf5'
    circle(151,'#d5ceae')
    circle(145,ink)
    circle(141,'#aa3633',1.857,3.946)
    circle(142,'#2e7c59',4.372,6.16)
    circle(141,'#357ac1',-.04,1.496)
    ring(113,'#b4955f',2)
    circle(110,paper)
    ring(106,'#163661',1)
    function arc(text,r,step,top,size){
      c.fillStyle='#152251';c.textBaseline='middle';c.textAlign='center'
      c.font='bold '+size+'px Arial,"Microsoft YaHei",sans-serif'
      const letters=Array.from(text)
      for(const [i,v] of letters.entries()){
        c.save();c.rotate((i-(letters.length-1)*.5)*step*top)
        c.fillText(v,0,-r*top)
        c.restore()
      }
    }
    arc('COLLEGE OF AUTOMATION',89,.127,1,15.5)
    arc('自动化学院',86,.291,-1,22)
    // Dark-blue escutcheon, open book and the central capital A.
    c.translate(0,-2)
    const outline=[[-57,-41],[0,-66],[57,-41],[49,17],[30,44],[0,62],[-30,44],[-49,17]]
    path(outline,ink,'#954136',3)
    c.save();c.scale(.926,.917);path(outline,null,paper,2.7);c.restore()
    c.fillStyle=paper
    for(let i=-6;i<=6;i++)c.fillRect(i*7-2,-34-(6-Math.abs(i))*3.1,4.15,11+(6-Math.abs(i))*3.1)
    c.fillStyle=paper;c.fillRect(-50,-24,100,3)
    c.font='900 53px Arial';c.fillText('A',0,3)
    c.font='700 10px Georgia';c.fillText('1942',0,30)
    path([[-17,34],[0,37],[17,34],[14,43],[0,48],[-14,43]],paper)
    for(let s of [-1,1])for(let j=0;j<6;j++){
      c.save();c.translate(s*(76-j*2.37),5+8.79*j)
      c.rotate((j%2?.58:-.42)*s)
      c.beginPath();c.ellipse(0,0,2.83,6.57,0,0,TAU);c.fillStyle=ink;c.fill()
      c.restore()
    }
  })
}
export function automationEmblem(ctx,f){
  const {site,b}=ctx,S=site.scienceFront
  const depth=.514,base=site.floor(...f()),cy=base+1.893
  b.cub(f,0,base+.078,0,3.62,.238,1.039,0x837d76,M.rock)
  b.cub(f,.012,base+.235,0,3.31,.129,.787,0x93928c,M.granite)
  b.cub(f,-.18,base+.588,0,1.728,.634,depth,0x69778b,M.panel)
  for(let j=-1;j<2;j++)b.cub(f,-.18+j*.534,base+.601,.271,.043,.545,.039,alloy,M.metal)
  b.rod(point(f,-.178,cy,-.223),point(f,-.178,cy,.226),1.269,alloy,64,1.28,M.metal)
  b.rod(point(f,-.178,cy,.211),point(f,-.178,cy,.264),1.247,white,64,1.222,M.paint)
  b.rod(point(f,-.178,cy,-.243),point(f,-.178,cy,-.222),1.196,0x868a8a,48,1.22,M.metal)
  b.face(f,-.178,cy,.27,2.319,2.319,white,M.sign,1,1,badge(b.atlas))
  for(let k=0;k<2;k++){
    const start=-1.295,end=1.026,r=1.464+k*.146
    const pt=(a,off,z)=>point(f,-.178+(r+off)*Math.cos(a),cy+(r+off)*Math.sin(a),z)
    for(let j=0;j<36;j++){
      const u=start+(end-start)*j/36,v=start+(end-start)*(j+1)/36
      for(let s of [-1,1]){
        b.quad(pt(u,.056*s,-.159),pt(u,.056*s,.169),pt(v,.056*s,.169),pt(v,.056*s,-.159),alloy,M.metal)
        b.quad(pt(u,-.056,.166*s),pt(u,.056,.166*s),pt(v,.056,.166*s),pt(v,-.056,.166*s),white,M.metal)
      }
    }
    const g=pt(end,.014,0)
    b.rod(pt(end,0,0),[g[0],g[1]+.272,g[2]],.048,white,7)
  }
  for(let s of [-1,1]){
    const p=(u,z,v)=>point(f,.694+u*s,cy+1.627+v,z)
    for(let [a,d] of [[0,.156],[.156,.384]]){
      const h=u=>.426*u-.542*u*u
      b.quad(p(a,-.268,h(a)),p(d,-.268,h(d)),p(d,.28,h(d)),p(a,.28,h(a)),white,M.panel)
      b.quad(p(a,.28,h(a)),p(d,.28,h(d)),p(d,.28,h(d)-.075),p(a,.28,h(a)-.075),0xa1a4a2,M.panel)
    }
  }
  S.emblem=f
  S.fixtures.push(site.block(...f(),3.612,1.029,f.a,'prop',cy+1.731))
}

function noCycle(b,g){
  const blue=0x235889
  b.post(0,0,-.121,2.833,.042,alloy,12,.04,M.metal)
  b.box(0,2.081,.027,1.075,1.492,.071,alloy,0,M.metal)
  b.face(g,0,2.079,.067,1.058,1.476,blue,M.panel)
  b.label(g,.184,2.574,.079,.634,.164,'消防车道',white,{size:32,space:.116})
  b.label(g,.184,2.357,.079,.634,.164,'禁止占用',white,{size:32,space:.116})
  b.rod([-.302,2.478,.068],[-.302,2.478,.083],.171,0xfaf7e5,28)
  b.label(g,-.302,2.483,.088,.227,.237,'停',graphite,{size:31})
  b.rod([-.412,2.603,.099],[-.19,2.349,.099],.011,0xb44044,6)
  b.face(g,0,1.866,.077,.983,.51,white,M.panel)
  const uv=b.atlas.draw('no-bicycle-or-moped',240,110,c=>{
    c.lineWidth=6
    for(let j of [-1,1]){
      c.save();c.translate(j<0?59:181,55)
      const line=(...p)=>{
        c.beginPath()
        for(let i=0;i<p.length;i+=2)c.lineTo(p[i],p[i+1])
        c.stroke()
      }
      const rim=r=>{c.beginPath();c.arc(0,0,r,0,TAU);c.stroke()}
      c.strokeStyle='#c6272d';rim(46)
      c.strokeStyle='#202634';c.lineWidth=3
      for(let k of [-22,22]){
        c.save();c.translate(k,9);rim(11);c.restore()
      }
      line(-22,9,-10,-8,0,9,17,-8,-10,-8,-14,-15)
      line(0,9,-22,9)
      line(22,9,14,-19,23,-19)
      line(-20,-15,-7,-15)
      if(j<0){
        c.fillStyle='#23272b';c.fillRect(-28,-13,25,15);c.fillRect(-6,-8,22,15)
      }
      c.lineWidth=5;c.strokeStyle='#c6272d';line(-31,-32,32,31)
      c.restore()
    }
  })
  b.face(g,0,1.86,.081,.967,.45,white,M.sign,1,1,uv)
  b.label(g,0,1.481,.082,.949,.161,'非机动车禁止进入',white,{size:26,space:.018})
  for(let y of [1.487,2.103,2.631]){
    b.cub(g,0,y,-.043,.944,.053,.063,alloy,M.metal)
    b.cub(g,0,y,-.066,.107,.051,.053,0x787c82,M.metal)
  }
}
export function driveNotice(ctx,f){
  const y=ctx.site.floor(...f())
  place(ctx,'science-drive-traffic',f,y,noCycle,93)
  ctx.site.scienceFront.notice=f
  ctx.site.scienceFront.fixtures.push(ctx.site.pole(...f(),.091,'light',y+2.879))
}
