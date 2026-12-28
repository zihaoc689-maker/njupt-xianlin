import {clamp} from './math.js'
import {MouseMotion} from './mouse.js'

export const movingKeys=['KeyW','KeyS','KeyA','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','KeyQ','KeyF','Space','ShiftLeft','ShiftRight']
const hotkeys={KeyM:'map',KeyV:'view',KeyE:'interact',KeyT:'time',KeyH:'hud',KeyP:'photo',KeyL:'lock',KeyR:'home',KeyG:'guide',KeyJ:'book',KeyO:'settings',Slash:'help',Escape:'close',KeyB:'cycle',KeyN:'sound',KeyC:'camera',KeyX:'aerial',Enter:'enter'}

export class Controls {
  active=new Set()
  lookId=null;stickId=null
  stickX=0;stickZ=0
  paused=false;jump=false;holdRun=false;lastLook=-1e6
  brakeTouch=null
  sensitivity=1
  cursorFree=false;pendingLock=false;hadLock=false;seenMouse=false;clicked=false
  mouse=new MouseMotion()
  rawLock=true;promiseLock=false
  alt=new Set()
  get captured(){return document.pointerLockElement===this.canvas}
  constructor(canvas,player,action){
    this.player=player;this.canvas=canvas;this.action=action
    this.stick=document.querySelector('#stick')
    this.knob=this.stick.querySelector('i')
    window.addEventListener('keydown',e=>{
      if(e.ctrlKey||e.metaKey||this.paused&&document.getElementById('invitePreview')?.open)return
      if((e.target.matches?.('input,textarea,select')&&e.code!=='Escape')||e.target.isContentEditable)return
      if(e.code==='AltLeft'||e.code==='AltRight'||e.key==='Alt'){
        if(!this.paused&&!this.orbit?.active){
          e.preventDefault()
          this.alt.add(e.code)
          this.free(true)
          if(!e.repeat)this.engage()
        }
        return
      }
      if(e.altKey&&!movingKeys.includes(e.code)&&e.code!=='KeyP')return
      if(e.code==='Enter'&&e.target.closest?.('button,a'))return
      if(e.code==='Escape'&&this.captured){
        document.exitPointerLock();return
      }
      if(e.code in hotkeys){
        e.preventDefault()
        if(e.code==='Escape'&&!this.paused)this.cursorFree=true
        if(!e.repeat)action(hotkeys[e.code])
        return
      }
      if(this.paused||!movingKeys.includes(e.code))return
      e.preventDefault()
      if(!e.repeat&&!this.orbit?.active&&['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown'].includes(e.code))this.engage()
      if(e.code==='Space'&&!e.repeat)this.jump=true
      this.active.add(e.code)
    })
    window.addEventListener('keyup',e=>{
      this.active.delete(e.code)
      if(this.alt.delete(e.code)){
        e.preventDefault()
        if(!this.alt.size)this.free(false)
      }
    })
    window.addEventListener('blur',()=>{
      this.reset()
      // Stop requesting relative input while another window is active.
      if(this.captured)document.exitPointerLock()
    })
    const viewHeight=()=>clamp(innerHeight,610,1120)
    const rotate=(dx,dy,touch=false)=>{
      const factor=(touch?3.3:2.58)*this.sensitivity/viewHeight()
      if(Math.abs(dx)+Math.abs(dy)>0&&!this.player.freeLook)this.lastLook=performance.now()
      ;(this.orbit?.active?this.orbit:this.player).look(dx*factor,dy*factor)
    }
    canvas.addEventListener('contextmenu',e=>e.preventDefault())
    canvas.addEventListener('pointerdown',e=>{
      if(this.paused||document.pointerLockElement||this.lookId!==null)return
      if(e.pointerType==='mouse'&&!this.orbit?.active){
        canvas.focus({preventScroll:true})
        if(e.button===0)this.engage(true)
        return
      }
      this.lookId=e.pointerId
      this.lastX=e.clientX;this.lastY=e.clientY
      canvas.setPointerCapture(e.pointerId)
      canvas.classList.add('grabbing')
      document.activeElement?.blur()
    })
    canvas.addEventListener('pointermove',e=>{
      if(e.pointerType==='mouse'&&!this.orbit?.active&&!this.paused){
        this.mouse.packet=e
        return
      }
      if(this.paused||this.lookId!==e.pointerId||document.pointerLockElement)return
      rotate(e.clientX-this.lastX,e.clientY-this.lastY,e.pointerType==='touch')
      this.lastX=e.clientX;this.lastY=e.clientY
    })
    document.addEventListener('mousemove',e=>{
      if(this.paused||this.orbit?.active||e.sourceCapabilities?.firesTouchEvents)return
      if(document.hidden||!document.hasFocus())return
      if(!this.captured&&(this.cursorFree||e.target!==canvas))return
      this.seenMouse=true
      // About 27 degrees per individual report at normal sensitivity.
      // The threshold is not a speed limit on an entire rendered frame.
      const limit=Math.max(88,.18*viewHeight()/Math.max(1,this.sensitivity))
      this.mouse.move(e,limit,rotate)
    })
    const end=e=>{
      if(this.lookId===e.pointerId){this.lookId=null;canvas.classList.remove('grabbing')}
    }
    for(const key of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(key,end)
    canvas.addEventListener('wheel',e=>{
      e.preventDefault()
      if(this.paused)return
      ;(this.orbit?.active?this.orbit:this.player).zoom(e.deltaY*(e.deltaMode===1?26:1))
      action('refresh')
    },{passive:false})
    const stickMove=e=>{
      if(this.stickId!==e.pointerId||this.paused)return
      const r=this.stick.getBoundingClientRect()
      let x=(e.clientX-r.left-r.width/2)/(.35*r.width),z=(e.clientY-r.top-r.height/2)/(.35*r.width)
      const d=Math.max(1,Math.hypot(x,z))
      x/=d;z/=d
      this.knob.style.transform='translate('+x*35+'%,'+z*35+'%)'
      this.stickX=x;this.stickZ=z
    }
    this.stick.addEventListener('pointerdown',e=>{
      if(this.paused)return
      this.stickId=e.pointerId
      this.stick.setPointerCapture(e.pointerId)
      stickMove(e)
    })
    this.stick.addEventListener('pointermove',stickMove)
    const stickUp=e=>{if(e.pointerId===this.stickId)this.recenter()}
    for(const key of ['pointerup','pointercancel','lostpointercapture'])this.stick.addEventListener(key,stickUp)
    // A fast swipe on the scene can suppress the next browser-generated
    // click. Activate fixed controls on a true tap, keeping lists scrollable.
    for(const layer of document.querySelectorAll('#hud, #survey, #cameraMode')){
      layer.addEventListener('touchend',event=>{
        const button=event.target.closest('button')
        if(!button||button.disabled||!event.cancelable)return
        event.preventDefault()
        const t=event.changedTouches[0],r=button.getBoundingClientRect()
        if(t.clientX>=r.left&&t.clientX<=r.right&&t.clientY>=r.top&&t.clientY<=r.bottom)button.click()
      },{passive:false})
    }
    const brake=document.querySelector('#leap')
    brake.addEventListener('pointerdown',e=>{
      if(this.paused||!this.player.riding)return
      this.brakeTouch=e.pointerId
      brake.setPointerCapture(e.pointerId)
      brake.classList.add('active')
    })
    for(const key of ['pointerup','pointercancel','lostpointercapture'])brake.addEventListener(key,e=>{
      if(e.pointerId!==this.brakeTouch)return
      this.brakeTouch=null
      brake.classList.remove('active')
    })
    document.addEventListener('pointerlockchange',()=>{
      this.mouse.reset()
      this.pendingLock=false
      this.clicked=false
      if(this.captured){
        if(this.paused||this.orbit?.active){document.exitPointerLock();return}
        this.cursorFree=false;this.hadLock=true
      }else if(!this.paused&&!this.orbit?.active){
        this.cursorFree=true;this.hadLock=false;this.reset()
      }
      action('refresh')
    })
    // Promise-based implementations also fire an error event. In particular
    // the first one must not cancel an in-progress fallback to regular lock.
    document.addEventListener('pointerlockerror',()=>{if(!this.promiseLock)this.lockFailed()})
  }
  free(on){
    if(on!==this.player.freeLook)this.mouse.reset()
    this.player.freeLook=on
    document.body.classList.toggle('looking',on)
  }
  lockFailed(){
    this.pendingLock=false
    if(this.clicked){
      this.clicked=false
      this.action('lockError')
    }
  }
  async engage(clicked=false){
    if(this.paused||this.orbit?.active||this.captured||this.pendingLock)return
    if(!clicked&&matchMedia('(pointer:coarse)').matches&&!this.seenMouse)return
    this.clicked=clicked
    this.cursorFree=false
    if(!this.canvas.requestPointerLock){this.lockFailed();return}
    this.pendingLock=true
    const request=()=>{
      const promise=this.rawLock?this.canvas.requestPointerLock({unadjustedMovement:true}):this.canvas.requestPointerLock()
      this.promiseLock=!!promise?.then
      return promise
    }
    try{
      // Ask for relative hardware input within the click/key gesture. Only
      // retry when the browser cannot provide it, never on a permission denial.
      await request()
    }catch(error){
      if(this.rawLock&&(error?.name==='NotSupportedError'||error instanceof TypeError)){
        this.rawLock=false
        try{await request();return}catch{}
      }
      this.lockFailed()
    }
  }
  async toggleLock(){
    if(document.pointerLockElement){document.exitPointerLock();return}
    await this.engage(true)
  }
  recenter(){
    this.knob.style.transform=''
    this.stickX=this.stickZ=0;this.stickId=null
  }
  reset(){
    this.mouse.reset()
    this.active.clear()
    this.alt.clear()
    this.free(false)
    this.recenter()
    this.lookId=null;this.jump=false
    this.brakeTouch=null
    document.getElementById('leap').classList.remove('active')
    this.canvas.classList.remove('grabbing')
  }
  pause(paused){
    const was=this.paused
    this.paused=paused
    this.reset()
    if(paused&&this.captured){this.hadLock=true;document.exitPointerLock()}
    if(!paused&&was&&this.hadLock&&!this.orbit?.active)this.engage()
  }
  getDrive(){
    const press=(...keys)=>keys.some(key=>this.active.has(key))?1:0
    const input={
      x:press('KeyD')-press('KeyA')+this.stickX,
      z:press('KeyS','ArrowDown')-press('KeyW','ArrowUp')+this.stickZ,
      turn:press('ArrowRight')-press('ArrowLeft'),
      tilt:press('KeyF')-press('KeyQ'),
      jump:this.jump,
      brake:this.brakeTouch!==null||!!press('Space'),
      run:this.holdRun||!!press('ShiftLeft','ShiftRight')
    }
    this.jump=false
    if(input.turn||input.tilt)this.lastLook=performance.now()
    return input
  }
}
