// Pointer lock sometimes reports a cursor warp as one very large relative
// movement. Keep ordinary turns synchronous, including rapid changes of sign.
export class MouseMotion {
  reset(){this.packet=this.previous=null}

  move(e,limit,rotate){
    const packet=this.packet
    this.packet=null
    const {movementX:x,movementY:y}=e
    // Some browsers merge a fast sweep into a single mousemove. Inspect its
    // individual samples only if they account for this exact delta. Never
    // rotate from both the pointer event and its compatibility mouse event.
    if(Math.hypot(x,y)>limit&&packet?.timeStamp===e.timeStamp){
      const parts=packet.getCoalescedEvents?.()
      if(parts?.length>1){
        let dx=0,dy=0
        for(const p of parts){dx+=p.movementX;dy+=p.movementY}
        if(dx===x&&dy===y){
          for(const p of parts)this.sample(p,limit,rotate)
          return
        }
      }
    }
    this.sample(e,limit,rotate)
  }

  sample({movementX:x,movementY:y,timeStamp:t},limit,rotate){
    const size=Math.hypot(x,y)
    if(!size||!Number.isFinite(size))return
    const prev=this.previous
    // A large single report needs a neighbour at a similar speed and
    // direction. An isolated outlier expires without contributing to the
    // camera, even if the player stops moving the mouse immediately after it.
    const large=size>limit
    const follows=large&&prev&&t>=prev.t&&t-prev.t<=40&&
      size<=prev.size*2&&prev.size<=size*2&&x*prev.x+y*prev.y>.86*size*prev.size
    // Some recentering bursts repeat the same huge delta. Reports this big
    // must follow an already established sweep, not confirm one another.
    if(size>2*limit&&(!follows||prev.held)){
      this.previous=null
      return
    }
    this.previous={x,y,t,size,held:large&&!follows}
    if(this.previous.held)return
    if(follows&&prev.held)rotate(prev.x,prev.y)
    rotate(x,y)
  }
}
