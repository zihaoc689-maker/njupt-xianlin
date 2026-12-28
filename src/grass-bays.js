import {M} from './mesh.js'
import {place} from './details.js'
import {point} from './route-facade.js'
import {sweep} from './spline.js'
import {parkedCar} from './vehicles.js'

const rubber=0x25272c,steel=0x979996,amber=0xf2b126

function stop(b,g){
  b.cub(g,0,.038,0,.596,.078,.152,rubber,M.matte)
  b.cub(g,0,.08,0,.543,.088,.123,rubber,M.matte)
  for(let d of [-.178,0,.178]){
    b.cub(g,d,.082,0,.087,.092,.129,amber,M.paint)
    b.cub(g,d,.039,0,.087,.074,.155,amber,M.paint)
  }
  for(let s of [-1,1])b.post(...g(s*.093,0),.12,.131,.021,steel,7)
}

// Slim slow-charge pedestals. The slack loop, pistol and ribbed plug are
// separate geometry so the unoccupied bays read correctly from both sides.
function charger(b,g){
  const dark=0x34363b,side=0x898986
  b.cub(g,0,.051,0,.319,.153,.274,dark,M.metal)
  b.cub(g,0,.469,0,.132,.807,.123,dark,M.metal)
  b.cub(g,0,1.108,0,.292,.549,.209,side,M.paint)
  b.rod([0,1.384,-.103],[0,1.384,.103],.146,side,14,.146,M.paint)
  b.cub(g,0,1.167,.096,.228,.494,.045,rubber,M.panel)
  b.rod([0,1.398,.095],[0,1.398,.119],.115,rubber,12,.115,M.panel)
  b.face(g,0,1.393,.122,.107,.036,0xbb3132,M.paint)
  b.face(g,0,1.294,.121,.105,.087,0x496878,M.screen)
  b.face(g,0,1.154,.12,.05,.082,0xc1c2c3,M.panel)
  b.face(g,0,1.001,.121,.066,.018,0x69c499,M.light)
  for(let s of [-1,1]){
    b.post(...g(s*.115,.088),.123,.142,.019,steel,7)
    b.face(g.sub(s*.143,-.02,Math.PI*.5*s),0,1.302,.008,.085,.035,amber,M.paint)
  }
  const cable=[[-.066,.854,0],[-.146,.567,.075],[-.284,.187,.071],[-.409,.157,.061],
    [-.477,.321,.07],[-.423,.617,.094],[-.24,.971,.074]]
  sweep(b,cable,cable.map(()=>.021),rubber,M.matte,7)
  b.rod(point(g,-.269,.911,.081),point(g,-.212,1.113,.057),.035,steel,8,.041,M.metal)
  b.rod(point(g,-.224,1.12,.05),point(g,-.135,1.112,.037),.047,rubber,9,.052,M.matte)
}

// Local +Z faces the drive. The two separator rows are actual inlaid pale
// blocks. Cars use the same origin and heading as their individual stalls.
export function grassBays(ctx,S,g,count,step,depth,occupied,chargers=[]){
  const {site,b}=ctx,w=step*count,y=-.047
  const pad=site.plaza(...g(),w,depth,g.a,'grass-grid')
  pad.motors=true
  // Paint belongs only on the concrete web of each paver. Feed the
  // material one UV repeat per parking space to keep every line aligned.
  pad.draw=b=>b.floor(g.x,y,g.z,w,depth,0xa5a4a2,g.a,M.grassGrid,
    [0,0,count,0,count,depth,0,depth])
  const half=depth*.5
  for(let s of [-1,1]){
    b.cub(g,s*(w/2+.052),-.044,0,.117,.124,depth,0x8b8a86,M.granite)
  }
  b.cub(g,0,-.004,-half-.076,w+.19,.221,.16,0xb0ada7,M.curb)
  const bays=[]
  for(let j=0;j<count;j++){
    const x=step*(j-count/2)
    const q=g.sub(x+step*.5,0)
    bays.push(q)
    if(occupied[j]!=null){
      const car=q.sub(0,-.119,j%2?.014:-.013)
      S.parked.push(parkedCar(ctx,car,y,occupied[j]))
    }
    if(chargers.includes(j)){
      const unit=q.sub(.469,-half+.102)
      place(ctx,'slow-charger',unit,y,charger,105)
      S.fittings.push(site.pole(...unit(),.177,'prop',1.465))
      for(let s of [-1,1]){
        const stopAt=q.sub(.723*s,-half+1.23)
        place(ctx,'wheel-stop',stopAt,y,stop,81)
        S.fittings.push(site.block(...stopAt(),.603,.157,stopAt.a,'prop',.089))
      }
    }
  }
  return {bays,pad,frame:g}
}
