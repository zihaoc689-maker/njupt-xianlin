import {pt,frame,DEG} from './math.js'

// Courtyard lanes share the local survey axes of their building rows.
export const tilt=28.65*DEG
export const faculty=frame(...pt(451,1125),tilt)
export const northeast=frame(...pt(1524,1284),tilt)
// Keep the whole quadrangle aligned. Its south porch clears Guiyuan Road
// while the internal lane and both pairs of doorways keep their spacing.
export const taoyuan=northeast.sub(0,-3.24)
export const training=frame(...pt(836,1635),tilt)
export const opticsWing=frame(...pt(760,1855),tilt)
export const opticsA=frame(...pt(848,1842))
export const labCourt=frame(...pt(753,1546),-1.94)
export const libraryBlock=frame(...pt(1279,2078),-Math.PI/2)
export const libraryEntry=libraryBlock.sub(0,32)
export const serviceCenter=frame(...pt(1264,1325),tilt)
export const activities=frame(...pt(1152,1222),tilt)
export const arena=frame(...pt(940,1116),tilt)
export const athletics=frame(...pt(901,879),tilt)
export const courtBlock=frame(...pt(1175,695),tilt)
export const fieldGate=(side,j,r=49.76)=>{
  const a=.211+j*(Math.PI-.422)/44
  return athletics.sub(r*Math.cos(a),side*(42.2+r*Math.sin(a)),Math.PI/2-side*a)
}
// West fence of the court block. The three openings are shared by the
// physical mesh, the footpaths and the kerb ramps on Dingshan North Road.
export const courtPortals=[4,15,26].map(j=>courtBlock(-124.9/2,(j-15)*103.1/31))
export const oldHall=frame(...pt(1116,1008),tilt)
// Local +X points toward Dingshan East. The stage and the steel-framed
// east entrance form perpendicular frontages around the same inner court.
export const stageEntry=activities.sub(30.281,-35.226,Math.PI)
export const clubEntry=activities.sub(66.529,10.227,Math.PI/2)
// Third canteen. The south frontage follows the north edge of the Taoyuan
// courtyard. The loading arcade and the public forecourt are on opposite sides.
export const diningThree=frame(...pt(1456,1106),tilt)
export const thirdEast=diningThree.sub(34.7,-3,Math.PI/2)
export const thirdEntry=thirdEast.sub(-8.4,0)
export const thirdSouth=diningThree.sub(9.5,38.8)
export const thirdNorth=diningThree.sub(9.5,-48,Math.PI)
export const diningTwo=frame(...pt(1463,2099),-.5*Math.PI)
export const postOffice=frame(...pt(1790,1389),tilt)
export const depot=frame(...pt(1761,1312),tilt)
export const diningOne=frame(...pt(1524,2674),-.5*Math.PI+.286)

// The south field, the stepped court boundary and both kerb ramps use
// the same local frame. The campus map shows two rows of tennis at the
// top and the basketball enclosure losing a bay at each east setback.
export const southCourts=frame(...pt(1720,1488))
export const courtPlan={
  left:-35.55,walk:4.30,edging:.32,tennisStart:-33.35,tennisBay:15.32,tennisPitch:31.65,
  first:32.77,bay:17.42,pitch:30.44,rows:[4,3,3,2,2]
}
export const courtAxis=courtPlan.left-courtPlan.walk/2-courtPlan.edging
const turn=southCourts.local(...pt(1468,1522))
const tail=southCourts.local(...pt(1837,1317))
export const courtCrossings=[
  southCourts(courtAxis,turn[1]+(tail[1]-turn[1])*(courtAxis-turn[0])/(tail[0]-turn[0])),
  [southCourts(courtAxis,0)[0],pt(1702,1787)[1]]
]
