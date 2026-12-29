import {frame} from './math.js'
import {M} from './mesh.js'
import {castLetter} from './lettering.js'
import {kai} from './architecture.js'
import {point,alloy,curtain,whiteTile,stoneSteps} from './route-facade.js'
import {glassBank,passageGlass} from './teaching-kit.js'
import {rails} from './teaching-wing.js'

const tint=0xe4e5e2,stainless=0xb6bfc2,slate=0x636970,ink=0x20334b,cap=5.381

function entranceLabel(b,g){
  const opts={font:'Georgia, serif',size:31,pad:.025,space:.022}
  const line=(x,y,w,h,txt)=>b.label(g,x,y,2.516,w,h,txt,ink,opts)
  line(-8.743,4.922,7.314,.611,'COLLEGE OF OVERSEAS')
  line(-8.743,4.283,4.383,.598,'EDUCATION')
  line(0,4.809,7.854,.967,'PORTLAND')
  b.cub(g,0,4.18,2.511,7.88,.034,.033,ink,M.metal)
  b.cub(g,0,4.181,2.537,3.927,.324,.064,ink,M.panel)
  b.label(g,0,4.185,2.579,3.77,.257,'INSTITUTE',tint,opts)
  line(8.619,4.946,5.921,.693,'EUROPEAN')
  line(7.627,4.278,3.995,.578,'CYPRUS')
  line(10.914,4.215,2.228,.329,'INSTITUTE')
}

export function collegeFront(ctx,f){
  const {b,site}=ctx
  b.cub(f,0,13.252,.149,47.683,19.243,.346,tint,M.smallTile)
  for(let s of [-1,1]){
    const g=f.sub(s*18.497,1.214)
    b.cub(g,0,11.426,-.296,10.628,23.215,2.417,tint,M.smallTile)
    b.cub(g,0,.134,.923,10.649,.369,.095,0x8c8e86,M.granite)
    b.cub(g,-s*5.188,11.376,1.044,.493,23.106,.517,tint,M.smallTile)
    site.block(...g(0,-.076),10.628,2.167,g.a,'wall',23.1)
    if(s<0)castLetter(b,g,0,12.345,1.122,1.419,8.476,.101,'三维通信楼',0xffffff,0x9f9f9a,{vert:true,size:57,space:.242})
    else b.label(g,1.21,18.479,.916,2.186,1.125,'教 1',0x346299,{size:52})
  }
  b.cub(f,0,4.624,1.416,26.567,1.791,2.158,whiteTile,M.clad)
  entranceLabel(b,f)
  b.cub(f,0,3.7,1.354,26.657,.129,2.349,0xa1a5a7,M.metal)
  b.cub(f,0,3.63,1.402,26.623,.056,2.169,0xb3b2ac,M.soffit)
  for(let j=-1;j<=1;j++){
    const g=f.sub(j*6.474,.426)
    if(j)glassBank(ctx,g,6.391,.235,3.609,0xb8d450,0,false)
    else passageGlass(ctx,g,6.391,.235,3.609,0xb8d450,2.817,'Qiushi entrance',-1)
    for(let s of [-1,1]){
      if(j<1&&s>0)continue
      b.cub(g,s*3.227,1.934,.843,.694,3.59,.934,tint,M.smallTile)
      b.cub(g,s*3.227,.314,.85,.739,.161,.978,slate,M.granite)
      site.block(...g(s*3.227,.843),.715,.966,g.a,'column',3.702)
    }
  }
  for(const s of [-1,1])glassBank(ctx,f.sub(s*11.365,.426),3.195,.235,3.609,0xb8d450,0,false)
  const landing=f.sub(0,1.47)
  b.cub(landing,0,.062,0,25.777,.345,2.377,0xb7b8b1,M.granite)
  site.platform(...landing(),25.777,2.377,f.a,.235)
  stoneSteps(ctx,f.sub(0,3.037),25.777,.766,.292,2,-.057)
  for(let l=0;l<4;l++){
    const y=5.785+l*4.151
    for(let j=-2;j<=2;j++){
      const g=f.sub(j*5.148,.746)
      b.cub(g,0,y+1.52,-.221,5.104,3.291,.475,0x535a5e,M.panel)
      curtain(b,g,0,y+.033,.044,4.964,3.14,5,[.594,2.512],0x849198,stainless,.064)
      b.cub(g,0,y-.17,.579,5.128,.386,1.724,tint,M.smallTile)
      b.cub(g,0,y+3.378,.346,5.164,.367,1.769,tint,M.smallTile)
      for(let s of [-1,1])b.cub(g,s*2.516,y+1.492,.387,.19,3.516,1.11,whiteTile,M.smallTile)
      rails(b,g.sub(0,1.357),y+.069,4.941,4)
      if((l+2*j+7)%4===0){
        b.cub(g,-.731,y+1.358,1.391,.847,2.084,.046,0x7494c1,M.canvas)
        for(let k=0;k<4;k++)b.cub(g,-1.023+k*.197,y+1.36,1.424,.039,2.071,.042,0x7188ad,M.canvas)
      }
    }
  }
  b.cub(f,0,22.456,1.483,26.963,.441,2.632,tint,M.panel)
}


function displayWall(ctx,g){
  const {b,site}=ctx
  // A shallow, recessed glass entrance. The stair on either side
  // leads up to the separate telecommunications gallery.
  b.cub(g,0,2.573,-5.139,21.402,5.406,7.928,0xd3cbbb,M.limestone)
  site.block(...g(0,-5.128),21.431,7.977,g.a,'wall',cap).belowFlight=true
  b.cub(g,0,4.34,-.37,21.413,1.791,1.937,0xe4dacc,M.limestone)
  for(let s of [-1,1]){
    const q=g.sub(s*7.982,-.34)
    b.cub(q,0,1.75,-.083,5.494,3.821,1.633,0xdcd4c5,M.limestone)
    site.block(...q(0,-.128),5.492,1.81,q.a,'wall',4.011).belowFlight=true
    b.face(q,.26*s,1.727,.492,3.3,3.401,0x413a31,M.slate)
    for(let i=-10;i<=10;i++)b.cub(q,.26*s+.162*i,1.698,.57,.063,3.492,.18,0xb8996a,M.wood)
    for(let k=0;k<4;k++){
      const x=s*(5.128-.159*k)
      b.cub(g,x,1.621,.49-.117*k,.154,3.366,.262,0xdcd3c3,M.limestone)
    }
    site.block(...g(4.926*s,.19),.704,.889,g.a,'column',3.369).belowFlight=true
  }
  b.cub(g,0,5.301,-.193,21.65,.158,1.891,0xe8dfcd,M.limestone)
  b.cub(g,0,5.172,.614,21.547,.06,.166,0x756655,M.metal)
  for(let i=0;i<3;i++){
    b.cub(g,0,3.557-i*.13,.581-i*.148,21.59-3.191*i,.143,.279,0xe3d9c8,M.limestone)
    b.cub(g,0,3.496-i*.132,.726-i*.148,20.98-3.131*i,.027,.014,0x877f70,M.metal)
  }
  for(let j=0;j<6;j++)b.cub(g,0,3.264,-.081-j*.194,9.268,.092,.089,0x544939,M.wood)
  curtain(b,g,0,.069,-1.054,9.614,3.121,6,[.161,2.818],0x3b372e,0xbdb6a7,.041)
  const sill=g.sub(0,-.117)
  b.cub(sill,0,-.011,0,9.496,.149,2.077,0xc6bca5,M.granite)
  site.platform(...sill(),9.497,2.077,g.a,.064)
  b.cub(g,0,1.902,-.981,9.617,.041,.031,0xb89c68,M.metal)
  for(let s of [-1,1]){
    b.cub(g,s*.202,1.394,-.894,.051,.904,.064,0xd9c39d,M.metal)
    for(let y of [1.01,1.802])b.cub(g,s*.203,y,-.941,.061,.046,.151,0xd9c39d,M.metal)
  }
  const script={font:kai,size:109,bold:400,space:0}
  for(const [j,t] of [...'校史馆'].entries()){
    castLetter(b,g,(j-1)*2.62,4.384,.714,1.494,1.227,.104,t,0xe7b466,0x735237,script,M.gilded)
  }
  const u=g.sub(0,-5.095)
  b.cub(u,0,10.13,-2.126,11.25,9.526,4.997,0xd4cdbf,M.limestone)
  site.block(...u(0,-2.126),11.27,5,g.a,'wall',14.9,cap-.03)
  b.face(u,0,7.161,.414,8.673,3.666,0x3a352f,M.slate)
  for(let j=-34;j<=34;j++){
    b.cub(u,j*.127,7.166,.532,j%9?.059:.124,3.623,j%9?.116:.19,j%9?0xaf8152:0xb48a5f,M.wood)
  }
  for(let s of [-1,1])b.cub(u,s*4.894,7.377,.487,1.162,3.967,.484,0xe2ddd0,M.limestone)
  b.cub(u,0,9.477,.475,10.545,.889,.614,0xdcd8cc,M.panel)
  for(const [txt,y] of [['通信展览馆',7.964],['邮政文化馆',6.597]]){
    castLetter(b,u,0,y,.79,5.997,1.018,.114,txt,0xe3d8b9,0x392f21,{...script,size:64,space:.276})
  }
  b.cub(u,0,10.189,1.007,11.722,.343,3.263,whiteTile,M.smallTile)
  curtain(b,u,0,10.331,.41,10.8,3.159,8,[.97,2.546],0x556875,stainless)
  rails(b,u.sub(0,2.527),10.321,11.581,7)
  for(let s of [-1,1])b.cub(u,s*4.112,9.864,1.153,.266,.43,2.763,0xd6d4c8,M.concrete)
}

function deck(ctx,x0,x1,z0,z1){
  const {b,site}=ctx,x=(x0+x1)*.5,z=(z0+z1)*.5,w=x1-x0,d=z1-z0
  b.box(x,cap-.21,z,w,.417,d,0xb7b5aa,0,M.panel)
  b.floor(x,cap,z,w,d,0xc3bbaa,0,M.tile)
  site.platform(x,z,w,d,0,cap)
}

function guard(ctx,x0,x1,z0,z1){
  const {site,b}=ctx,w=Math.hypot(x1-x0,z1-z0),g=frame((x0+x1)*.5,(z0+z1)*.5,Math.atan2(z0-z1,x1-x0))
  rails(b,g,cap,w,Math.ceil(w/1.221))
  b.cub(g,0,cap+.024,0,w,.119,.154,0xb9b7ab,M.granite)
  site.block(...g(),w,.154,g.a,'rail',cap+1.139,cap-.17)
}


function northFlight(ctx){
  const {b,site}=ctx,w=7.146,x=28.045,bottom=-84.634,run=12.262,top=bottom+run
  const step=frame(x,bottom+run*.5,Math.PI),a=x-w*.5,d=x+w*.5
  const apron=site.plaza(27.881,-75.407,10.877,28.727,0,'stone')
  apron.draw=b=>b.floor(apron.x,-.054,apron.z,10.877,28.727,0xb1b1ab,0,M.paving)
  stoneSteps(ctx,step,w,run,cap+.055,28,-.055,0xb9b8b0)
  for(let s of [-1,1]){
    const u=x+s*(w*.5-.115)
    for(let j=0;j<=14;j++){
      const t=j/14,y=-.055+(cap+.055)*t,v=bottom+run*t
      b.post(u,v,y-.111,y+1.047,.036,alloy,9,.035,M.metal)
      b.post(u,v,y+.018,y+.133,.059,0x959e9f,9,.059,M.metal)
      if(j!==14)site.block(u,v+run/28,.203,run/14+.006,0,'rail',y+1.494)
    }
    for(let y of [.043,.31,.542,.766,1.064]){
      const r=y<.1?.112:y<1?.018:.039
      b.rod([u,y-.025,bottom],[u,cap+y+.041,top],r,y<.1?0xb3b3ad:stainless,9,r,y<.1?M.granite:M.metal)
    }
    for(let j=1;j<28;j++){
      const t=j/28
      b.near(93,()=>b.box(u,cap*t-.303,bottom+t*run,.253,.077,.151,j%2?slate:alloy,0,M.metal))
    }
  }
  deck(ctx,a,d,top,-65.143)
  b.box(x,2.411,(top-65.148)/2,w,5.136,-65.148-top,0xc9c8bc,0,M.clad)
  site.block(x,(top-65.148)/2,w,-65.148-top,0,'wall',cap).belowFlight=true
  guard(ctx,d-.074,d-.074,top,-65.172)
  site.museumNorth={top,bottom,x,w}
}

export function historyFront(ctx){
  const {site,b}=ctx,f=frame(25.21,-54.44,-Math.PI/2)
  displayWall(ctx,f)
  northFlight(ctx)
  // The wide platform above the entrance links the two flanking stairs.
  deck(ctx,24.478,34.776,-65.143,-43.738)
  deck(ctx,24.478,29.746,-43.738,-37.92)
  deck(ctx,29.746,34.792,-43.738,-41.846)
  b.box(27.111,2.362,-40.823,5.274,5.251,5.827,0xd1cfc6,0,M.clad)
  site.block(27.111,-40.823,5.274,5.827,0,'wall',cap).belowFlight=true
  b.box(32.261,2.383,-42.792,5.041,5.29,1.898,0xd1cebf,0,M.panel)
  site.block(32.261,-42.792,5.041,1.898,0,'wall',cap).belowFlight=true
  guard(ctx,24.571,24.571,-72.376,-37.951)
  guard(ctx,24.571,29.771,-37.963,-37.963)
  guard(ctx,31.544,34.783,-65.078,-65.078)
  guard(ctx,34.689,34.689,-65.078,-60.412)
  guard(ctx,34.685,34.685,-47.328,-43.745)
  site.historyPortal=f
}

