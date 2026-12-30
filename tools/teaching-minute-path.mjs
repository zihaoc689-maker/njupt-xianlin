// One minute at 100 bpm. The entrance of each building is z=0.
// Each shot is a dolly, pan or both, planned in the same local frames as
// the interactive routes. Optical axes are in degrees, eye height in metres.
import {arcade,halls} from '../src/teaching-plan.js'

export const chapters=[
  [0,1,'教一','求是楼'],
  [20,2,'教二','知行楼'],
  [40,0,'东连廊','教二与教三之间'],
  [56,3,'教三','博雅楼'],
  [76,4,'教四','从东厅到北廊']
]

export const shots=[]
function take(end,id,start,finish,clear=false){
  const from=shots.at(-1)?.end||0
  const chapter=chapters.findLastIndex(c=>c[0]<=from)
  const hall=chapters[chapter][1]
  if(!(end>from)||chapters[chapter+1]?.[0]<end)throw Error('Bad cut at '+id)
  const z=hall?halls[hall].z:arcade
  const world=([x,d,yaw,pitch,fov=60,height=1.608])=>[x,z+d,yaw,pitch,fov,height]
  shots.push({id,from,end,chapter,key:hall?'teach'+hall:'link',a:world(start),b:world(finish),clear})
}

// Approach from the avenue, through the flags and the bamboo courtyard.
take(4,'t1-portland',[-11.38,3.98,76,8,56],[-16.63,3.17,78,5,57],true)
take(8,'t1-crest',[-28.78,-.02,90,6,62],[-32.42,-.02,90,10,63],true)
take(12,'t1-bamboo',[-47.84,-11.56,103,-5],[-52.42,-11.55,116,-4],true)
take(16,'t1-drain',[-55.48,10.782,-42,-5],[-51.77,10.8,-51,-3],true)
take(20,'t1-columns',[-24.14,1.424,-89,0,61],[-20.47,1.246,-93,5,60],true)

// Across the clock hall to the study rooms and the terrace.
take(24,'t2-entry',[-25.912,-.11,90,1,59],[-30.31,-.11,90,4,60],true)
take(28,'t2-tables',[-45.62,-7.415,163,-5],[-45.62,-4.994,182,-5])
take(32,'t2-open',[-107.37,-11.146,83,-5,61],[-110.98,-11.11,51,-6,60],true)
take(36,'t2-tower',[-104.738,11.774,-105,10,57],[-100.417,11.774,-91,15,56])
take(40,'t2-desks',[-64.125,11.78,-111,-6],[-60.566,11.78,-138,-4],true)

// Allow the actual hinges to swing, then look back from the tiers.
take(44,'link-through',[-78.486,-7.157,93,1,61],[-83.455,-7.157,88,3,61])
take(51,'link-100',[-83.341,.678,-94,2,63],[-76.493,1.23,-117,2,63],true)
take(56,'link-room',[-58.64,15.635,70,-9,65,1.875],[-62.915,15.635,61,-10,65,1.719])

// The unlit west hall gives way to the long line of brass plaques.
take(60,'t3-entry',[-27.789,.221,91,1],[-32.124,.221,88,1],true)
take(64,'t3-deck',[-95.846,-14.559,78,-2,62],[-100.235,-14.559,93,1,62])
take(67,'t3-table',[-190.721,4.468,147,-6,54],[-192.757,4.852,161,-7,53])
take(70,'t3-118',[-187.949,10.736,-124,1],[-184.718,10.926,-111,0,58],true)
take(73,'t3-awards',[-184.718,10.926,-111,0,58],[-181.247,11.151,-108,0,55],true)
take(76,'t3-class',[-80.464,11.383,-111,-5],[-77.757,11.383,-149,-6],true)

// A last circuit and the lamps on Dingxin Avenue.
take(79,'t4-entry',[-24.743,.23,90,4,60],[-28.554,.23,90,2,60],true)
take(82,'t4-ai',[-39.197,-5.473,5,-5,54],[-41.958,-5.473,-12,-4,54])
take(85,'t4-access',[-92.929,-10.63,30,5,63],[-95.477,-10.63,50,2,63],true)
take(88,'t4-rower',[-108.217,-13.514,-43,-7,62],[-106.058,-13.514,-28,-9,60])
take(92,'t4-chairs',[-187.568,-10.772,99,-4,61],[-190.849,-10.772,93,-5,61])
take(95,'t4-desks',[-130.736,2.935,-76,-7,57],[-127.51,2.935,-66,-4,57],true)
take(100,'t4-avenue',[-31.672,.921,-97,-8,58],[-25.643,.928,-92,3,57])

export function viewAt(shot,u){
  // Retain forward momentum through a cut with a little ease at either end.
  const t=u*(.78+.22*u*(3-2*u))
  return shot.a.map((v,i)=>v+(shot.b[i]-v)*t)
}
