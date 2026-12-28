// Dimensions in metres. Station increases north from the gate. The east
// promenade begins on the Round Building forecourt, flares out above the
// lake and runs past the foot of Chestnut Hill to Dingshan South Road.
export const dx={
  name:'鼎新大道东侧步道',left:16.45,shore:22.45,right:25.25,
  start:60.63,flare:149,transition:12.64,end:513.84,y:-.013,
  trellis:319.3,bays:18,pitch:2.61,
  arc:{mid:23.74,rx:3.29,ry:2.37,cy:1.724}
}
export function walkEdge(z){
  const s=Math.max(0,Math.min(1,(dx.flare+z)/dx.transition))
  return dx.right-(dx.right-dx.shore)*s*s*(3-2*s)
}
export function eastWalk(site){
  const add=(a,b,right,level)=>{
    const x=(dx.left+right)*.5
    const r=site.road([[x,-a],[x,-b]],right-dx.left,'path',dx.name)
    r.promenade={right,level,edge:right===dx.shore?walkEdge:null}
    return r
  }
  // Both runs share a continuous west edge. Use a short lap at the flare,
  // so the crossing is still watertight under the bevel at both ends.
  site.promenade=[add(dx.start,dx.flare+.38,dx.shore,dx.y-.004),
    add(dx.flare,dx.end,dx.right,dx.y)]
  // The footings and seating are beyond the travel lane. Grade this strip
  // with the road, before building the common terrain and walking surface.
  const z=-(dx.trellis+.5*dx.pitch*dx.bays),length=dx.pitch*dx.bays+1.78
  site.plaza(dx.right+.951,z,1.91,length,0,'stone')
  site.platform(dx.right+.627,z,1.254,length,0,.012)
  site.reserve(30.8,-333.95,11.1,358)
}

// The atlas and paving share the same stations at the gradual change in width.
export function promenadeEdge(r){
  const {edge,right}=r.promenade
  const steps=[r.path[0][1]]
  if(edge)for(let j=0;j<=24;j++)steps.push(-dx.flare+dx.transition*(1-j/24))
  steps.push(r.path[1][1])
  return steps.map(z=>[edge?edge(z):right,z])
}

// Vertical edge returns let the laid pavers meet the grass below without
// showing daylight from a low camera. A bevelled kerb is added in the park.
export function promenadePaving(b,r,M){
  const {level}=r.promenade,left=dx.left
  const steps=promenadeEdge(r),a=steps[0][1],d=steps.at(-1)[1]
  for(let i=1;i<steps.length;i++){
    const [x,z]=steps[i-1],[q,v]=steps[i]
    b.quad([left,level,z],[x,level,z],[q,level,v],[left,level,v],v> -137?0xafa99f:0xe2c5ac,v> -137?M.westPaving:M.promenade,
      [0,-z,x-left,-z,q-left,-v,0,-v])
    b.quad([x,level,z],[q,level,v],[q,-.14,v],[x,-.14,z],0xaa9f91,M.curb,[0,-z,0,-v,.13,-v,.13,-z])
  }
  b.quad([left,level,a],[left,level,d],[left,-.14,d],[left,-.14,a],0xaa9f91,M.curb,[0,-a,0,-d,.13,-d,.13,-a])
  for(const [x,z] of [steps[0],steps.at(-1)]){
    const width=x-left
    b.quad([left,level,z],[x,level,z],[x,-.14,z],[left,-.14,z],0xa99e91,M.curb,[0,0,width,0,width,.13,0,.13])
  }
}
