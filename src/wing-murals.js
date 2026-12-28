// Paint across the entire flight once. Each individual nosing and riser
// samples its corresponding band instead of stretching a picture over a ramp.
import {rng} from './math.js'

function art(c,d,fill,stroke='#213354',width=4){
  const p=new Path2D(d)
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.lineWidth=width;c.strokeStyle=stroke;c.stroke(p)}
}

function spark(c,x,y,k,rot=0){
  c.save();c.translate(x,y);c.scale(k,k);c.rotate(rot)
  art(c,'M 0 -29 Q 4 -4 24 0 Q 6 4 0 30 Q -4 5 -25 0 Q -3 -5 0 -29Z','#ffe855','#263558',3.6)
  c.restore()
}

function archive(c){
  c.lineJoin='round';c.lineCap='round'
  // North steps, sea and billows, the four-pointed sparkles and the
  // multicoloured school initials sketched across the higher flight.
  const sky=c.createLinearGradient(0,0,0,440)
  sky.addColorStop(0,'#72b4e4');sky.addColorStop(.55,'#acf0fa');sky.addColorStop(1,'#3598d7')
  c.fillStyle=sky;c.fillRect(0,0,800,440)
  for(let [t,x,color] of [['N',159,'#78b4eb'],['J',286,'#f8be84'],['U',390,'#f7de4d'],['P',515,'#93cead'],['T',635,'#f68596']]){
    c.save();c.translate(x,135);c.scale(1.06,1)
    c.font='900 166px Arial Black,Arial,sans-serif';c.textAlign='center'
    c.strokeStyle='#233257';c.lineWidth=13;c.strokeText(t,1,6);c.strokeText(t,0,0)
    c.fillStyle=color;c.fillText(t,0,0)
    c.restore()
  }
  function wave(x,y,s,flip){
    c.save();c.translate(x,y);c.scale(s*flip,s)
    art(c,'M-6 91 Q34 34 66 30C107 27 115 -25 169 -25C236 -21 213 55 178 49C146 40 179 10 185 22C164 -2 154 31 158 55Q171 79 207 63L237 120L-6 125Z','#449adb')
    art(c,'M 74 33 Q121 -6 144 -20 Q176 -48 221 -25 Q250 -15 241 14 Q231 9 221 16 Q208 3 197 13 Q182 -6 174 6 Q123 8 113 34 Q87 50 89 38Z','#f9fcf0')
    art(c,'M 25 83 Q96 64 108 54 Q135 44 141 22 Q130 68 147 71 Q130 70 116 64Q102 84 25 83Z','#b7eff0')
    c.restore()
  }
  for(let i=0;i<6;i++)wave(i*153-75,311+i%2*20,1.19,1)
  wave(165,220,.89,-1);wave(601,238,.96,1)
  c.save();c.translate(406,261);c.rotate(-.126);c.transform(1,0,-.3,1,0,0)
  c.textAlign='center';c.font='900 italic 102px Arial Black,Arial,sans-serif'
  for(const [t,y,col] of [['Since',0,'#ffe500'],['1942',110,'#ffb556']]){
    c.lineWidth=17;c.strokeStyle='#222846';c.strokeText(t,-4,y+7);c.strokeText(t,0,y)
    c.lineWidth=6;c.strokeStyle='#ff664b';c.strokeText(t,0,y)
    c.fillStyle=col;c.fillText(t,0,y)
  }
  c.restore()
  for(const [x,y,s] of [[115,198,1],[211,218,.88],[182,141,.5]]){
    c.save();c.translate(x,y);c.scale(s,s)
    art(c,'M-8 0 Q-49 4 -54 -36 Q-38 -18 3 -10 Q17 -25 36 -27 L48 -37 L46 -24 L60 -24 Q46 -12 38 -13 Q30 5 15 5 L31 14 L27 19 L-12 14 L-25 9Z','#fffef6')
    c.restore()
  }
  // Small pink dolphin above the foam.
  art(c,'M 549 247 Q567 226 601 211 Q602 192 590 186 Q621 185 632 203 C692 190 698 261 704 267 Q743 259 757 276 Q724 281 715 294 Q716 309 695 327 L694 291Q666 235 622 245 Q621 259 598 266 L602 243Z','#ffafcf')
  art(c,'M579 242 Q618 214 661 232 L623 244 Q614 244 579 242Z','#fff6e2',null)
  c.beginPath();c.arc(596,227,4,0,6.3);c.fillStyle='#313d67';c.fill()
  for(const p of [[78,144,.61],[113,252,.85],[247,161,.42],[541,126,.95],[717,74,.69],[655,370,.58],[530,244,.66],[731,187,.54]])spark(c,...p)
}

function night(c){
  c.lineJoin='round';c.lineCap='round'
  const sky=c.createLinearGradient(0,0,0,440)
  sky.addColorStop(0,'#4e79ce');sky.addColorStop(.46,'#82b9ef');sky.addColorStop(1,'#cfeffd')
  c.fillStyle=sky;c.fillRect(0,0,800,440)
  const ink='#384e7b'
  const r=rng(346)
  for(let k=0;k<83;k++){
    const x=r(0,803),y=r(0,332)
    c.beginPath();c.arc(x,y,r(1,3.7),0,6.29)
    c.fillStyle='#fffbca';c.fill()
  }
  art(c,'M220 440Q262 282 144 98Q93 3 76 -21M271 446 Q282 273 192 118 L148 -25 M603 442 Q484 251 619 -10 M685 454 Q561 260 681 98',null,ink,3.7)
  // Central rocket and exhaust, a ringed planet, a suspended moon and stars.
  art(c,'M 397 178 Q381 105 450 55 Q510 101 495 170 L469 149 L427 149Z','#95c3ee',ink)
  art(c,'M 425 153 L420 113 Q389 109 376 130 L373 165 L399 152 M468 152 L474 111 Q516 111 523 137 L522 171 L489 149',null,ink)
  art(c,'M426 164L420 239 M444 164 L447 268 M464 161 L473 222 M 490 171 L506 244',null,ink)
  art(c,'M 598 88 C604 42 686 35 694 93 C702 154 601 153 598 88 Z','#86b8de',ink)
  art(c,'M607 77Q514 126 669 99Q743 78 683 74L687 85Q712 86 629 92Q600 98 607 85Z','#ffe05c',ink)
  art(c,'M246 98Q237 164 287 139Q255 132 260 97Z','#ffea7b',ink)
  art(c,'M533 466 Q584 394 548 310 Q643 344 608 381 Q673 332 671 295 Q710 374 644 402 L632 453',null,ink)
  art(c,'M172 50L278 95L314 49L359 89M469 43L629 89L576 139L723 215M68 149L140 233L88 315',null,'#dbfaff',3)
  for(const p of [[171,50,.39],[279,95,.54],[313,49,.46],[359,89,.61],[83,186,.69],[140,233,.99],[88,315,.48],[227,313,1.06],[470,44,.53],[629,89,.84],[576,139,.67],[723,215,.97],[602,270,1.04],[673,368,.89],[356,175,.52],[283,200,.44],[505,366,.84]])spark(c,...p,r(-.48,.46))
  art(c,'M201 13 L206 108 M144 23 L131 129 M259 39 L255 95 M545 84L550 123',null,ink,3)
  spark(c,134,134,.49)
}

export const wingMural=(b,north)=>b.atlas.draw(north?'archival-steps':'starlit-flight',800,440,north?archive:night)
