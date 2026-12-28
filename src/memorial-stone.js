import {M} from './mesh.js'
import {decal} from './identity.js'
import {place} from './details.js'
import {castLetter} from './lettering.js'

const milk=0xe5e4e1,stone=0xd9d9d8,soft=0xcfcecc,dark=0xb9baba,pale=0xe2e0dd

// Shallow relief, not a repeated label. The interrupted horizontal courses,
// eaves, foothills and correspondingly angled returns are in the same stone.
// Their recesses collect shadows in the changing light along the plaza.
function panel(b,f,index){
  const box=(x,y,z,w,h,d,col=stone)=>b.cub(f,x,y,z,w,h,d,col,M.marble)
  const line=(p,q,r=.009,col=stone)=>b.rod(p,q,r,col,5,r,M.marble,false)
  box(0,0,0,1,1,.159,stone)
  box(0,0,.077,.985,.982,.034,soft)
  for(let side of [-1,1]){
    box(.488*side,0,.089,.016,.971,.027,milk)
    box(0,.487*side,.089,.975,.017,.029,milk)
  }
  const relief=(outline,z,c)=>{
    const p=([x,y],v=z)=>[x,y,v]
    for(let i=2;i<outline.length;i++)b.tri(p(outline[0]),p(outline[i-1]),p(outline[i]),c,M.marble)
    for(let i=0;i<outline.length;i++){
      const a=outline[i],q=outline[(i+1)%outline.length]
      b.quad(p(a,.092),p(q,.092),p(q),p(a),soft,M.marble)
    }
  }
  const village=(x,y,w,h,z)=>{
    box(x,y,.095+z*.5,w,h,z,stone)
    relief([[x-w*.613,y+h*.412],[x+w*.611,y+h*.412],[x+w*.352,y+h*.864],[x-w*.274,y+h*.864]],.106+z,pale)
    for(let j=-1;j<=1;j++)box(x+j*w*.273,y,.105+z,w*.114,h*.532,.014,dark)
    box(x,y-h*.486,.11+z,w+.017,.017,.026,pale)
  }
  if(index===1){
    relief([[-.472,-.324],[-.063,-.231],[.182,.157],[-.191,.215],[-.472,.054]],.117,stone)
    relief([[-.084,-.269],[.471,-.152],[.471,.289],[.126,.133]],.12,pale)
    for(let i=0;i<6;i++){
      const x=(i-2.5)*.144
      line([x,.136,.121],[x+.058,.274+.034*Math.cos(i*2.2),.121],.004,milk)
    }
    village(.269,.038,.242,.163,.041)
    for(let j=0;j<7;j++){
      const y=-.417+j*.044
      line([-.413+.037*j,y,.149],[.218-.031*j,y+.057,.127],.008,pale)
    }
    line([-.36,-.292,.147],[.009,.436,.135],.014)
    line([-.122,.245,.146],[.083,.193,.146],.009)
  }else if(index===2){
    // The narrow panel is a raking view down a colonnade.
    relief([[-.47,.251],[.47,.04],[.47,.219],[-.47,.48]],.148,milk)
    relief([[-.446,-.431],[.459,-.289],[.459,.063],[-.446,.271]],.124,dark)
    for(let j=0;j<=6;j++){
      const t=1-(1-j/7)**1.319,x=t*.971-.422
      box(x,-.065,.148,.084*(1-.455*t),.718-.304*t,.047,stone)
      box(x,.244-.167*t,.167,.114-.041*t,.041,.034,milk)
      box(x,-.387+.139*t,.159,.115-.041*t,.053,.029,soft)
    }
    for(let i=0;i<4;i++)line([-.466,-.423+i*.024,.187],[.462,-.293+i*.011,.186],.012,pale)
    for(let i=0;i<14;i++){
      const u=-.447+i*.065
      line([u,.405-.235*(u+.46),.162],[u+.048,.328-.235*(u+.46),.162],.009,stone)
    }
  }else{
    const e=index===3?.417:.278
    if(index===3){
      box(0,.382,.129,.968,.186,.081,stone)
      for(let i=0;i<5;i++)box(0,.287-.049*i,.104,.964,.012,.019,stone)
    }
    for(let j=0;j<4;j++){
      const x=-.37+j*.257
      village(x,-.028+.032*Math.sin(j*4),.184,.109,.013)
    }
    // A portico is cut out of the background plane and has its own
    // receding stair, tile ends and two shadow lines under the eave.
    box(-.056,-.208,.134,e,.325,.064,stone)
    box(-.056,-.235,.17,e*.793,.274,.013,dark)
    for(let j=-1;j<=1;j++)box(-.056+j*e*.224,-.231,.181,.056,.243,.038,soft)
    for(let s of [-1,1]){
      box(-.056+s*e*.453,-.243,.183,.056,.317,.056,milk)
      box(-.056+s*e*.453,-.089,.207,.072,.023,.104,stone)
    }
    relief([[-.056-e*.642,-.067],[-.056+e*.642,-.067],[-.056+e*.41,.037],[-.056-e*.41,.037]],.218,milk)
    box(-.056,.033,.219,e*.889,.023,.021,stone)
    for(let i=0;i<5;i++)box(-.056,-.372-.021*i,.185+.009*i,e+.073+i*.041,.021,.033+i*.015,pale)
    for(let j=-7;j<=7;j++)line([-.056+j*.021,.026,.219],[-.056+j*.034,-.065,.224],.006,pale)
    if(!index)for(let j=0;j<4;j++){
      const x=-.418+.147*j
      line([x,.077,.133],[x+.061,.359+.041*Math.sin(j*1.8),.145],.009,pale)
      line([x+.032,.192,.14],[x-.044,.285,.14],.007,pale)
    }
  }
}

export function postPillar(ctx,f,base){
  const {b,site}=ctx
  const foot=base+.374
  b.cub(f,0,foot+.098,0,2.94,.256,2.944,soft,M.marble)
  b.cub(f,0,foot+.237,0,2.872,.063,2.878,pale,M.marble)
  b.cub(f,0,foot+5.956,0,2.655,11.586,2.655,0xb9b9b9,M.marble)
  const labels=['忠贞不渝','使命必达','信达天下','自强不息']
  for(let j=0;j<4;j++){
    const h=f.sub(0,0,j*Math.PI/2)
    for(let k=-19;k<=19;k++){
      const x=k*.06826
      b.cub(h,x,foot+5.987,1.357,.044,11.514,.083,0xd6d6d5,M.marble)
      b.near(99,()=>b.cub(h,x-.019,foot+5.975,1.395,.008,11.418,.014,milk,M.marble))
    }
    for(let i=0;i<2;i++){
      const text=labels[(j===0||j===3?0:2)+i],y=foot+(j===2?9.066-i*3.466:10.244-i*2.867)
      const v=i?1.724:1.758
      const span=j===2?3.413:2.795
      b.cub(h,1.008,y,1.468,.89,span,.313,stone,M.marble)
      b.cub(h,1.008,y,1.611,.85,span-.048,.079,0xd7d6d4,M.marble)
      if(j!==3)castLetter(b,h,1.012,y,v,.887,span-.139,v-1.646,text,milk,0x898c8f,
        {size:49,vert:true,space:.045,pad:.035})
      else b.label(h,1.012,y,1.657,.884,2.651,text,0x86868a,{size:49,vert:true,space:.045,pad:.035})
    }
    if(j===2)castLetter(b,h,-.791,foot+11.313,1.521,1.012,.336,.131,'2005',milk,0x777b7c,{size:41,font:'Arial',space:.087})
    else if(j===0)castLetter(b,h,-.059,foot+10.927,1.536,1.116,.387,.148,'1942',milk,0x767a7e,{size:42,font:'Arial',space:.116})
    else b.label(h,-.059,foot+10.927,1.408,1.116,.387,'1942',0x828282,{size:42,font:'Arial',space:.116})
    // The small low plaque projects to the left. The paired reliefs above
    // it are offset to preserve the exposed fluting visible in the video.
    const plaques=j===2?[[.218,1.519,2.424,1.101],[-.49,4.393,1.92,1.845],
      [-.906,9.131,1.068,1.146],[-.418,10.292,1.979,1.207]]:
      [[-.487,2.61,1.919,1.282],[.047,4.886,1.946,1.373],
      [-.831,7.478,1.081,1.665],[-.422,9.743,1.884,1.956]]
    for(const [i,[u,y,w,d]] of plaques.entries()){
      const q=h.sub(u,1.449)
      b.cub(q,0,foot+y,-.039,w-.031,d-.023,.139,soft,M.marble)
      if(j===2&&i===2){
        b.cub(q,0,foot+y,.091,w,d,.13,stone,M.marble)
        decal(b,q,0,foot+y,.164,.9)
        continue
      }
      place(ctx,'postal-relief-'+i,q,foot+y,(b,f)=>panel(b,f,i),166,w,d,.891)
    }
  }
  b.cub(f,0,foot+11.746,0,2.719,.073,2.716,milk,M.marble)
  site.block(...f(),3.336,3.336,f.a,'prop',foot+17.346)
  return foot+11.776
}
