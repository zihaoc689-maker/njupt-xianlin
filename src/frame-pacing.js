// A fast CPU can submit several obsolete views before a busy GPU catches up.
// Leave one frame of overlap, poll once per animation tick and never wait on
// the graphics thread. Input and simulation keep running even while full.
export function frameQueue(gl){
  let first=null,last=null,since=0,disabled=false
  const supported=!!(gl.fenceSync&&gl.clientWaitSync&&gl.deleteSync)
  function reset(){
    if(first)gl.deleteSync(first)
    if(last)gl.deleteSync(last)
    first=last=null
    disabled=false
  }
  function bypass(){
    reset()
    disabled=true
    return true
  }
  function available(now){
    if(!last)return true
    const status=gl.clientWaitSync(first,0,0)
    if(status===gl.TIMEOUT_EXPIRED)return now-since>250&&bypass()
    if(status===gl.WAIT_FAILED)return bypass()
    gl.deleteSync(first)
    first=last
    last=null
    return true
  }
  function submitted(now){
    if(!supported||disabled)return
    const sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0)
    if(!sync){bypass();return}
    if(!first)first=sync
    else{last=sync;since=now}
  }
  return {available,submitted,reset}
}

// Filter out individual uploads, tab switches and menu frames. A recovery
// has to last substantially longer than a slowdown to avoid repeated resizes.
export function balancedResolution(){
  let seconds=0,frames=0,healthy=0
  function reset(){seconds=frames=healthy=0}
  function sample(dt,scale){
    seconds+=Math.min(.06,dt)
    frames++
    if(seconds<2||frames<40)return scale
    const mean=seconds/frames
    healthy=mean<.0178?healthy+seconds:0
    frames=seconds=0
    // Recover headroom before a sustained slowdown reaches 40 FPS.
    if(mean>1/48)return Math.max(.72,scale-.1)
    if(healthy>=8&&scale<1){
      healthy=0
      return Math.min(1,scale+.05)
    }
    return scale
  }
  return {sample,reset}
}
