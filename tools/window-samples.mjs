import {PerspectiveCamera,Vector3} from 'three'
import {spawnSync} from 'node:child_process'
import assert from 'node:assert/strict'

// On the north face of the first Lan Yuan block these windows remain
// unobstructed throughout the turn. Lower panes pass behind a tree.
export const anchors=[[0,5],[1,5],[2,5],[3,5],[4,5],[4,4],[3,6],[4,6],[5,6]].map(([col,floor])=>({
  col,floor,x:163.42+(col+.5)*93/27,y:15.13+(floor-5)*3.34,z:-501.97
}))

const count=84
const detail={width:960,height:432,left:472}

// A short, fixed crop from the same MP4. Keep all the source frames,
// changing only their timestamps so the pan can be checked at half speed.
export function windowDetail(ffmpeg,source,output){
  const {width,height,left}=detail
  const clip=spawnSync(ffmpeg,['-nostdin','-loglevel','error','-y','-threads','2','-i',source,
    '-an','-vf','crop='+width+':'+height+':'+left+':0,setpts=2*PTS',
    '-frames:v',String(count),'-r','15','-c:v','libx264','-preset','slow','-threads','2',
    '-crf','12','-pix_fmt','yuv420p','-movflags','+faststart',output],{windowsHide:true})
  if(clip.error)throw clip.error
  assert.equal(clip.status,0,clip.stderr.toString())
}

// Test the actual compressed frames before replacing the album film.
// Only the top of the opening shot needs to be decoded. Sample the
// centre of the panes in world space, clear of the mullions.
export function checkFilmWindows(ffmpeg,file,log){
  const n=count,w=1920,h=1080,top=336
  const clip=spawnSync(ffmpeg,['-nostdin','-loglevel','error','-threads','2','-i',file,
    '-an','-frames:v',String(n),'-vf','crop='+w+':'+top+':0:0','-threads','1',
    '-f','rawvideo','-pix_fmt','gray','-'],{windowsHide:true,maxBuffer:w*top*(n+1)})
  if(clip.error)throw clip.error
  assert.equal(clip.status,0,clip.stderr.toString())
  assert.equal(clip.stdout.length,n*w*top,'Incomplete opening pan')
  const cam=new PerspectiveCamera(67,w/h,.145,2300),v=new Vector3()
  const series=anchors.map(()=>[])
  for(let i=0;i<n;i++){
    const [frame,,,,x,z,yaw,pitch,eye=1.65,fov=67]=log[i]
    assert.equal(frame,i)
    cam.position.set(x,eye,z)
    cam.rotation.set(pitch,yaw,0,'YXZ')
    cam.fov=fov
    cam.updateProjectionMatrix()
    cam.updateMatrixWorld(true)
    anchors.forEach((pt,j)=>{
      v.copy(pt).project(cam)
      const u=Math.round((1+v.x)*w/2),r=Math.round((1-v.y)*h/2)
      if(u<10||u>w-11||r<10||r>top-11||v.z>1)return
      assert(u>=detail.left+4&&u<detail.left+detail.width-4&&r<detail.height-4,'Pane outside preview crop')
      const values=[]
      for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++)
        values.push(clip.stdout[(i*top+r+dy)*w+u+dx])
      series[j].push(values.sort((a,b)=>a-b)[40])
    })
  }
  let flips=0,samples=0,peak=0
  for(const a of series){
    assert(a.length>40,'Insufficient opening window visibility')
    samples+=a.length
    for(let i=1;i<a.length;i++){
      const jump=Math.abs(a[i]-a[i-1])
      peak=Math.max(peak,jump)
      if(jump>64)flips++
    }
  }
  console.log('MP4 opening:',samples,'samples in',n,'frames,',flips,'large jumps, maximum luma change',peak)
  assert.equal(flips,0,'Window illumination toggled during the pan')
  assert(series.some(a=>Math.min(...a)>119)&&series.some(a=>Math.max(...a)<82),'Need both lit and dark rooms')
}
