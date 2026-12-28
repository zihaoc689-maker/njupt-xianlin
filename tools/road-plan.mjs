import sharp from 'sharp'
import {layout} from '../src/world-data.js'
import {S,along,frame,dist,contains} from '../src/math.js'
import {boundary,inLake,lakes} from '../src/site.js'
import {plant} from '../src/green.js'
const ctx=layout()
plant(ctx)
const {site}=ctx
const u=x=>x/S+1180,v=z=>z/S+3000,pt=([x,z])=>u(x)+','+v(z)
const panels={
  se:[1350,1740,375,1220,1.3],sw:[680,2150,520,1100,1.4],w:[540,1230,640,730,1.6],
  nw:[150,780,740,910,1.4],ne:[1130,675,735,880,1.5],mid:[870,650,670,985,1.32],
  lower:[690,1770,985,1430,.96],upper:[130,410,1740,1480,.87],all:[100,360,1800,3000,.65]
}
const visits=[]
for(const [i,r] of site.streets.entries()){
  let a=[]
  const rad=r.width/2
  along(r.path,.35,(x,z,angle,n,l)=>{
    const f=frame(x,z,angle)
    let b=site.blocked(x,z,.4,site.ground(x,z))
    if(b&&b.kind!=='edge'&&b.kind!=='island')a.push([x,z,b.kind])
    else if(inLake(x,z))a.push([x,z,'water'])
  })
  if(a.length){
    visits.push(...a)
    console.log(i,r.name||r.type,Math.round(.35*a.length),pt(a[0]).split(',').map(Math.round).join(),pt(a.at(-1)).split(',').map(Math.round).join(),...new Set(a.map(p=>p[2])))
  }
}
for(const key of process.argv.slice(2)){
  const [x,z,w,d,s]=panels[key]
  let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+Math.round(w*s)+'" height="'+Math.round(d*s)+'" viewBox="'+[x,z,w,d].join(' ')+'"><rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+d+'" fill="#deddd8"/><style>text{font: bold '+(13/s)+'px Arial;fill:#2d3249;paint-order:stroke;stroke:white;stroke-width:1.4px;}</style>'
  const line=(p,c,w,t='none')=>svg+='<polyline points="'+p.map(pt).join(' ')+'" fill="'+t+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linejoin="round"/>'
  const label=(x,z,str,c='')=>svg+='<text x="'+x+'" y="'+z+'" '+c+'>'+str+'</text>'
  line(boundary,'#4d7058',1,'#c3d9b5')
  for(const lake of lakes)line(lake,'#2578ab',1,'#66a5d1')
  for(const r of site.streets){
    line(r.path,'#aba69a',(r.width+2*r.walk+1)/S)
    line(r.path,'#f1f1ee',(r.width+2*r.walk)/S)
    line(r.path,r.type==='trail'?'#deb384':r.width>6?'#8e969d':'#fbfcfb',r.width/S)
  }
  for(const b of site.objects){
    if(b.base>1.8||['edge','shore','tree','light'].includes(b.kind))continue
    if(b.radius)svg+='<circle cx="'+u(b.x)+'" cy="'+v(b.z)+'" r="'+b.radius/S+'" fill="#576572"/>'
    else {
      let f=frame(b.x,b.z,b.angle)
      line([f(-b.w,b.d),f(b.w,b.d),f(b.w,-b.d),f(-b.w,-b.d),f(-b.w,b.d)],'#7e786c',.47,b.kind==='building'?'#856861':b.kind==='hedge'?'#769356':'#c49b61')
    }
  }
  for(const [i,r] of site.streets.entries()){
    line(r.path,'#499aab',.9)
    let p=r.path[Math.floor((r.path.length-1)*.5)],q=r.path[Math.floor((r.path.length-1)*.5)+1]
    label((u(p[0])+u(q[0]))*.5,(v(p[1])+v(q[1]))*.5,i)
  }
  for(const a of visits)svg+='<circle cx="'+u(a[0])+'" cy="'+v(a[1])+'" r="1.82" fill="#f12f33"/>'
  for(let i=x-x%50;i<x+w;i+=50){
    svg+='<path stroke="#0004" stroke-width=".5" d="M'+i+' '+z+'v'+d+'"/>'
    for(let j=z;j<z+d;j+=400)label(i-11,j+13,i)
  }
  for(let i=z-z%50;i<z+d;i+=50){
    svg+='<path stroke="#0004" stroke-width=".5" d="M'+x+' '+i+'h'+w+'"/>'
    for(let j=x;j<x+w;j+=400)label(j+2,i,i)
  }
  await sharp(Buffer.from(svg+'</svg>')).png().toFile('.test/roads-'+key+'.png')
}
