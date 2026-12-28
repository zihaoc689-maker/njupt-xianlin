// Local, non-musical Foley. Audio is silent until a user gesture enables it.
import {clamp} from './math.js'
export class Ambience{
  on=false;nextBird=0;lastStep=0
  nextClick=0
  async enable(value){
    if(value&&!this.audio){
      const ac=this.audio=new AudioContext()
      this.master=ac.createGain()
      this.master.gain.value=0;this.master.connect(ac.destination)
      const n=ac.sampleRate*3
      this.grain=ac.createBuffer(1,n,ac.sampleRate)
      const data=this.grain.getChannelData(0)
      for(let i=0;i<n;i++)data[i]=Math.random()*2-1
      const src=ac.createBufferSource()
      src.buffer=this.grain;src.loop=true
      const low=ac.createBiquadFilter()
      low.type='lowpass';low.frequency.value=460
      this.breeze=ac.createGain()
      this.breeze.gain.value=.051
      src.connect(low).connect(this.breeze).connect(this.master)
      src.start()
    }
    if(this.audio){
      if(value)await this.audio.resume()
      this.master.gain.setTargetAtTime(value?.61:0,this.audio.currentTime,.08)
    }
    this.on=value
  }
  pause(paused){
    if(this.on)this.master.gain.setTargetAtTime(paused?0:.61,this.audio.currentTime,.063)
  }
  noise(amp,duration,freq,offset=0){
    const ac=this.audio,t=ac.currentTime+offset
    const src=ac.createBufferSource(),g=ac.createGain(),f=ac.createBiquadFilter()
    f.frequency.value=freq;f.Q.value=.92;f.type='lowpass'
    src.buffer=this.grain
    g.gain.setValueAtTime(.0001,t)
    g.gain.linearRampToValueAtTime(amp,t+.007)
    g.gain.exponentialRampToValueAtTime(.0001,t+duration)
    src.connect(f).connect(g).connect(this.master)
    src.start(t,Math.random());src.stop(t+duration+.018)
  }
  chirp(){
    const ac=this.audio,t=ac.currentTime+.04
    const pitch=2100+Math.random()*850
    for(let j=0;j<2+Math.random()*2;j++){
      const src=ac.createOscillator(),g=ac.createGain(),s=t+j*(.085+Math.random()*.083)
      src.frequency.setValueAtTime(pitch*.94,s)
      src.frequency.exponentialRampToValueAtTime(pitch*(1.26+Math.random()*.37),s+.046)
      src.frequency.exponentialRampToValueAtTime(pitch*.86,s+.102)
      g.gain.setValueAtTime(0,s)
      g.gain.linearRampToValueAtTime(.008,s+.018)
      g.gain.exponentialRampToValueAtTime(.00006,s+.09)
      src.connect(g).connect(this.master);src.start(s);src.stop(s+.11)
    }
  }
  update(player,time,landed,indoor,night){
    if(!this.on)return
    const step=player.steps|0
    if(player.riding&&player.speed>.6&&time>this.nextClick){
      this.noise(.044,.046,2200+Math.random()*1207)
      this.nextClick=time+.31/Math.max(1,player.speed)
    }
    if(landed||step>this.lastStep){
      const velocity=landed?1.45:clamp(player.speed/4,.62,1.12)
      const p=player.pos
      const soft=player.site.floor(p.x,p.z)<-.08
      this.noise(.86*velocity,.146,soft?227:316+Math.random()*62)
      this.noise((soft?.13:.084)*velocity,.127,soft?2354:1477,.04)
    }
    this.lastStep=step
    if(!indoor&&!night&&time>this.nextBird){
      this.chirp();this.nextBird=time+6+Math.random()*13
    }
    if(this.breeze)this.breeze.gain.setTargetAtTime(indoor?.004:.049+Math.sin(time*.52)*.014+(player.riding?player.speed*.009:0),this.audio.currentTime,.17)
  }
}
