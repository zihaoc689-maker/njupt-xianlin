import {M} from './mesh.js'
import {TAU} from './math.js'
import {room,plantPot,chair,table,lunch} from './interior.js'
import {dishes,kitchen,payPanel,serviceBay} from './servery.js'
import {cream,trim,iron,ink,kai} from './architecture.js'

const jade=0x206456,honey=0xc49563,brass=0xca9852,warm=0xffdeb0,light=0xfff1d1,silver=0xa8b0ab
const h=4.596
export const foyer={span:24.2,length:18.64,head:h+.04}
export const lobby=(f,d)=>f.sub(0,(d-foyer.length)/2)

function counter(ctx,f,third){
  const {b,site}=ctx
  const board=third?jade:0x86593c
  const meals=third?['邮苑小炒','风味面点','金陵汤包','时蔬小碗']:['馄饨水饺','家常小炒','面点小吃','本地风味']
  for(let i=0;i<4;i++){
    const g=f.sub((i-1.5)*5.734,-6.897)
    serviceBay(ctx,g,5.698,false,i!==(third?2:1))
    b.cub(g,0,.579,0,5.739,1.123,1.223,cream,M.panel)
    b.cub(g,0,.116,.604,5.71,.164,.081,iron,M.metal)
    b.cub(g,0,1.141,.062,5.773,.123,1.47,0xe4e3dc,M.granite)
    for(let k=-4;k<=4;k++){
      b.cub(g,k*.632,.612,.629,.616,.83,.066,third?jade:0xc09b73,third?M.panel:M.wood)
      b.cub(g,k*.632,.612,.664,.531,.692,.01,third?0x225542:0xcba67b,third?M.panel:M.wood)
    }
    b.cub(g,0,1.047,.683,5.726,.069,.123,brass,M.metal)
    dishes(ctx,g.sub(.182,.052),1.208,5,4+i)
    b.cub(g,-2.474,1.467,.448,.093,.567,.113,iron,M.metal)
    b.cub(g,-2.474,1.661,.556,.458,.347,.143,0x314551,M.panel)
    b.cub(g,-2.474,1.677,.642,.389,.231,.033,0xaed8cd,M.light)
    payPanel(b,g,-2.474,1.677,.662)
    b.cub(g,0,3.666,-.632,5.697,1.872,2.114,third?0x134636:honey,third?M.panel:M.wood)
    b.cub(g,0,3.108,.451,5.581,.758,.091,board,M.panel)
    b.cub(g,0,2.686,.476,5.732,.078,.188,brass,M.metal)
    b.cub(g,0,2.591,.092,5.492,.091,.436,0xffe3bc,M.light)
    b.label(g,-1.648,3.101,.514,.512,.428,'0'+(i+1),0xffdead,{size:33})
    b.label(g,.264,3.101,.517,2.103,.531,meals[i],trim,{size:40,space:.126})
    b.cub(g,0,2.362,-2.118,5.743,4.664,.243,0xf3efd8,M.tile)
    for(let j=0;j<2;j++){
      b.cub(g,-2.8+j*5.6,1.92,.237,.147,1.637,.137,silver,M.metal)
      b.cub(g,-2.8+j*5.6,2.063,.237,.151,.11,.141,brass,M.metal)
    }
    site.block(...g(),5.773,1.262,g.a,'wall',3.61)
  }
}

function ceiling(ctx,f,third){
  const {b,site}=ctx
  const col=third?jade:honey
  for(let i=-3;i<=3;i++){
    const g=f.sub(i*3.065,0)
    b.cub(g,0,4.268,0,.065,.194,15.92,third?0x598473:0xdbbc85,M.metal)
    for(let j=-6;j<=6;j++)b.cub(g,j*.226,4.411,0,.102,.205,16.359,0xae7c50,M.wood)
  }
  for(let s of [-1,1]){
    for(let t of [-1,1]){
      const g=f.sub(s*5.284,t*2.784)
      b.cub(g,0,2.307,0,.698,4.613,.683,col,M.panel)
      b.cub(g,0,1.032,0,.714,2.014,.704,0xdfbf8d,M.wood)
      b.cub(g,0,.163,0,.736,.247,.736,0x536564,M.metal)
      site.block(g.x,g.z,.74,.737,g.a,'column',4.562)
      const [x,z]=g()
      if(third){
        const face=g.sub(0,0,-s*Math.PI/2)
        b.cub(face,0,2.657,.376,.382,1.971,.111,0x104b40,M.panel)
        b.label(face,0,2.668,.449,.278,1.448,t>0?'自强不息':'厚德弘毅',0xffcd86,{size:35,vert:true})
        b.cub(g,0,3.917,0,1.116,.218,1.011,0x355c51,M.panel)
      }else{
        b.post(x,z,3.795,4.167,1.749,0xf5eada,36,1.779,M.panel)
        b.post(x,z,3.739,3.799,1.628,0xffcd75,36,1.633,M.light)
        b.post(x,z,3.722,3.744,1.383,0xe7b273,36,1.384,M.wood)
        for(let i=0;i<4;i++){
          const side=g.sub(0,0,i*TAU/4)
          b.cub(side,0,2.142,.365,.054,3.194,.045,light,M.light)
        }
      }
      site.lights.push({x,z,r:5.52})
    }
    for(let u of [0,4.36,8.992]){
      const g=f.sub(s*u,0)
      if(!u&&s===1)continue
      for(let j=-1;j<=1;j++){
        b.cub(g,0,4.136,j*4.3,.191,.138,3.418,silver,M.metal)
        b.cub(g,0,4.059,j*4.3,.144,.051,3.364,light,M.light)
      }
    }
    const window=f.sub(s*11.44,0,-s*Math.PI/2)
    b.cub(window,0,1.015,0,14.662,.108,.659,honey,M.wood)
    b.cub(window,0,.448,0,14.721,.891,.454,col,M.panel)
    for(let i=-3;i<=3;i++){
      const x=i*1.969
      b.cub(window,x,1.514,.043,.072,1.989,.114,col,M.wood)
      if(i%2===0){
        const [x0,z0]=window(x,.134)
        b.post(x0,z0,1.066,1.359,.129,trim,9,.197,M.ceramic)
        for(let k=0;k<6;k++){
          const a=k*TAU/6
          b.ball(x0+Math.cos(a)*.135,1.402,z0+Math.sin(a)*.135,.129,.118+.039*k,.137,k%2?0x417256:0x73964b,7,4)
        }
      }
    }
    site.block(...window(),14.619,.571,window.a,'prop',1.116)
  }
  kitchen(ctx,f,4.077,24.2,18.64)
}

// White grills and green panels echo the postal-themed seating partitions.
function screen(ctx,f){
  const {b,site}=ctx
  for(let i of [-1,1]){
    const g=f.sub(i*7.15,6.909)
    b.cub(g,0,2.917,0,6.133,.916,.133,trim,M.panel)
    b.cub(g,0,3.408,0,6.374,.113,.217,jade,M.metal)
    for(const plate of [g,g.sub(0,0,Math.PI)]){
      b.cub(plate,0,2.811,.153,2.346,.601,.127,jade,M.panel)
      b.label(plate,0,2.821,.23,1.821,.436,'人民邮电局',warm,{size:36,font:kai})
    }
    for(let s of [-1,1]){
      const side=g.sub(s*2.43,0)
      b.cub(side,0,.493,0,1.277,.954,.19,jade,M.panel)
      b.cub(side,0,.969,0,1.424,.086,.262,trim,M.wood)
      for(let j=-2;j<=2;j++)b.cub(side,.288*j,1.724,0,.049,1.542,.073,trim,M.panel)
      b.cub(side,0,2.676,.094,1.059,.297,.089,jade)
      b.label(side,0,2.674,.146,.733,.218,s===1?'信件':'包裹',warm,{size:26})
      site.block(...side(),1.337,.214,side.a,'prop',3.19)
    }
    for(let k=-9;k<=9;k++)b.cub(g,k*.316,2.898,.084,.037,.821,.037,silver,M.metal)
  }
}

export function foodRoom(ctx,f,third){
  const {b}=ctx
  room(ctx,f,foyer.span,foyer.length,h,.04,third?'第三食堂':'第一食堂',5.096,false,true)
  b.near(71,()=>{
    const exit=f.sub(0,9.017,Math.PI)
    for(let s of [-1,1]){
      const g=exit.sub(7.286*s,.016)
      b.cub(g,0,2.006,.02,8.871,2.584,.183,third?jade:honey,M.panel)
      b.face(g,0,2.041,.129,8.66,2.398,0xa6b5b5,M.pane,6,3)
      for(let j=-4;j<=4;j++)b.cub(g,j*1.074,2.023,.186,.052,2.477,.097,iron,M.metal)
      b.cub(g,0,2.683,.145,8.717,.047,.094,silver,M.metal)
      b.cub(g,0,.498,.096,8.949,.841,.242,third?jade:honey,M.wood)
      b.cub(g,0,.935,.133,8.975,.095,.331,trim,M.limestone)
      b.cub(g,0,3.569,.127,8.896,.662,.288,third?jade:0xa37248,M.panel)
      b.label(g,0,3.577,.281,3.115,.372,s>0?'勤俭节约':'珍惜粮食',trim,{size:32,space:.316})
    }
    b.cub(exit,0,3.492,-.092,5.181,.712,.219,third?jade:0x956143,M.panel)
    b.cub(exit,0,3.492,.112,1.643,.443,.071,0x347756,M.panel)
    b.label(exit,0,3.499,.156,1.461,.299,'安全出口  EXIT',trim,{size:31})
    counter(ctx,f,third)
    ceiling(ctx,f,third)
    if(third)screen(ctx,f)
    for(let s of [-1,1]){
      plantPot(ctx,f.sub(s*10.427,7.768),.04)
      plantPot(ctx,f.sub(s*3.245,8.332),.04)
      for(let k of [0,1])for(let j=-1;j<=1;j++){
        const g=f.sub(s*(3.374+4.161*k),.431+3.716*j)
        table(ctx,g,2.16,.97,.041,1)
        if(j!==0)lunch(b,g.sub(.47,.145),0xb67943,third?0x54816a:0xe19647)
        if(j!==k)lunch(b,g.sub(-.514,-.158,Math.PI),0x749443,0xea8553)
        for(let u of [-.58,.58])for(let t of [-1,1]){
          const q=g.sub(u,t*.91,t===1?0:Math.PI)
          chair(ctx,q,.04,third?k?0x427867:0xd9a560:0xdbb27c,third&&k?2:1)
        }
      }
    }
  })
}
