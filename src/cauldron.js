import {M} from './mesh.js'
import {TAU} from './math.js'
import {sweep} from './spline.js'
const verdigris=0x567364,bronze=0x688073,gilt=0xad9a6b,dark=0x384f46
const at=(f,x,y,z)=>{const p=f(x,z);return[p[0],y,p[1]]}
function turn(b,f,rings,c,m=M.bronze,res=84){
  const xyz=(i,a)=>at(f,rings[i][0]*Math.sin(a),rings[i][1],rings[i][0]*Math.cos(a))
  for(let i=1;i<rings.length;i++)for(let j=0;j<res;j++){
    const a=j*TAU/res,t=(j+1)*TAU/res
    b.quad(xyz(i-1,a),xyz(i-1,t),xyz(i,t),xyz(i,a),c,m)
  }
}
function filigree(b,f,y,n,r,h,w,col=bronze){
  // Cut a meander into each band, following the body of the casting.
  const p=(a,y)=>at(f,r*Math.sin(a),y,r*Math.cos(a))
  for(let j=0;j<n;j++){
    const path=[[0,.96],[.83,.96],[.83,.218],[.318,.218],[.318,.586],[.558,.586],[.558,.411]]
    const keys=path.map(([s,v])=>p((j+s)*TAU/n,y+v*h))
    for(let k=1;k<keys.length;k++)b.rod(keys[k-1],keys[k],w,col,5,w,M.bronze,false)
  }
}
export function tripod(ctx,f){
  const {b,site}=ctx
  // Paving rosettes, concentric granite plinths and brass inset seams.
  for(const [r,y,c] of [[17.38,.021,0x938c81],[17.03,.03,0xddd8ca],[15.83,.037,0xc3b398],[15.64,.043,0xe1ded2],[6.36,.051,0xb9a790],[6.2,.059,0xa69883],[5.65,.067,0xd7d1bf]]){
    b.post(...f(),-.123,y,r,c,96,r,M.tile)
  }
  for(let k=0;k<32;k++){
    const a=k*TAU/32
    const q=f.sub(0,0,a)
    b.cub(q,0,.045,10.996,.043,.009,9.229,0xaa9380,M.panel)
    if(k%2===0){
      const p=at(q,0,.065,7.924)
      for(const s of [-1,1])b.tri(at(q,0,.065,6.361),at(q,.329*s,.065,6.84),p,s>0?0xa49177:0xb2a498,M.rock)
    }
  }
  site.platform(...f(),34.76,34.76,0,.046,.046,0,(x,z)=>(x-f.x)**2+(z-f.z)**2<=17.38**2?.046:-1)
  for(const [i,r] of [3.56,3.259,2.964].entries()){
    const h=.291+i*.235
    b.post(...f(),.036,h,r,0xb7a79b,64,r,M.rock)
    turn(b,f,[[r,h-.063],[r+.053,h-.046],[r+.046,h-.014],[r,h+.014]],0xe3d7c4,M.panel,64)
  }
  const y=.781
  for(let j=0;j<3;j++){
    const a=j*TAU/3,g=f.sub(0,0,a),centres=[[1.216,y],[1.191,.834],[1.156,1.086],[1.156,1.556],[1.187,1.862],[1.23,2.193]]
    sweep(b,centres.map(([d,h])=>at(g,0,h,d)),[.226,.254,.189,.176,.269,.365],bronze,M.bronze,18)
    for(let k=0;k<4;k++)b.post(...g(0,1.171),1.362+.102*k,1.4+.102*k,.215+.018*k,k%2?bronze:dark,16,.228+.018*k,M.bronze)
    b.ball(...at(g,0,1.962,1.43),.317,.364,.165,verdigris,14,9,M.bronze)
    for(let s of [-1,1])b.ball(...at(g,.131*s,1.934,1.561),.072,.054,.082,gilt,9,6,M.bronze)
  }
  turn(b,f,[[0,1.673],[.773,1.72],[1.06,1.82],[1.289,1.976],[1.464,2.157],[1.564,2.382],[1.671,2.733],[1.697,3.064],[1.717,3.197],[1.803,3.329],[1.824,3.508],[1.623,3.509],[1.56,3.251],[1.523,2.849],[1.382,2.267],[1.16,2.083],[.683,1.93],[0,1.908]],verdigris)
  for(let [r,h,col] of [[1.624,2.422,dark],[1.728,2.724,bronze],[1.756,3.159,dark],[1.817,3.314,gilt],[1.879,3.438,dark]]){
    turn(b,f,[[r-.135,h-.044],[r,h-.039],[r+.027,h],[r,h+.047],[r-.156,h+.081]],col)
  }
  filigree(b,f,2.78,24,1.709,.311,.024,0x8b9171)
  filigree(b,f,2.479,36,1.66,.185,.016,gilt)
  // Rounded angular handles, open at the centre with a raised rib.
  for(const s of [-1,1]){
    const pts=[[1.194,3.496],[1.173,4.383],[1.254,4.613],[1.428,4.681],[1.937,4.681],[2.089,4.577],[2.114,4.419],[1.802,3.382]]
    sweep(b,pts.map(([x,y])=>at(f,s*x,y,0)),pts.map(()=>.182),bronze,M.bronze,10)
    for(let a of [-1,1])sweep(b,pts.map(([x,y])=>at(f,s*x,y,.161*a)),pts.map(()=>.029),0x97936d,M.bronze,6)
    for(const x of [1.197,1.796])b.post(...f(x*s,0),3.446,3.595,.236,dark,12,.197,M.bronze)
  }
  site.pole(f.x,f.z,3.447,'prop',4.864)
}
