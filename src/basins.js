import {curve,pts,offset} from './math.js'

// Plan geometry is shared between the bridge, the water, the retaining
// walls and the walkable bank. The opening under the bridge is deliberately
// absent from the two collision polygons: the road above remains traversable.
export const waterY=-1.286
export const bridgeLine=curve(pts(1177,2994,1244,2992,1321,2968,1394,2929,1478,2864,1519,2852),false,2)
export const lakes=[
  curve(pts(1218,2781,1242,2754,1286,2748,1323,2782,1431,2803,1451,2855,1417,2890,1340,2942,1281,2960,1221,2922),true),
  curve(pts(1241,3071,1244,3023,1321,3004,1390,2963,1461,2920,1511,2954,1506,2990,1453,3014,1351,3043,1263,3072),true)
]
const [main,south]=lakes
// The embankment wraps around the stair cheek below the Round Building.
// Retain a strip of shrubs between the north flight and the water.
main[34]=[36.612,-51.117]
main[35]=[36.467,-65.519]
main[36]=[35.641,-85.286]
main[37]=[25.411,-107.295]
export const banks=[offset(bridgeLine,-9.733),offset(bridgeLine,9.733)]
main.splice(24,5,...banks[0].slice(10,15).reverse())
south.splice(6,7,...banks[1].slice(9,15))
export const basin=[...main.slice(0,25),...south.slice(11),...south.slice(0,8),...main.slice(28)]

// The old gravel spit is below the granite esplanade. The large continuous
// water plane passes underneath it, just as it does under the bridge. Split
// only the collision/map outline, never the original ground triangulation.
export const spit=curve([[25.579,-119.84],[29.68,-119.96],[34.95,-122.346],
  [37.591,-126.33],[38.925,-132.66],[39.119,-139.876],[40.812,-144.643],[42.58,-148.291]])
export const spitEdges=[offset(spit,1.064),offset(spit,-1.064)]
for(const side of spitEdges){
  const p=side[0],a=main[37],b=main[38]
  p[0]=a[0]+(p[1]-a[1])*(b[0]-a[0])/(b[1]-a[1])
}
export const spitOutline=spitEdges[0].concat(spitEdges[1].slice().reverse())
main.splice(38,0,...spitOutline)
export const spitY=x=>.092-.962*Math.min(1,Math.max(0,(x-25.94)/7.498))

