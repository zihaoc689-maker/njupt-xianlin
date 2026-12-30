import assert from 'node:assert/strict'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {launch} from './browser.mjs'
import {rideStops,pairs,extras,outdoorPairs} from '../src/visits.js'
import {eastViews} from '../src/east-views.js'
import {groveViews} from '../src/grove-views.js'
import {teachingViews} from '../src/teaching-views.js'
import {trackViews} from '../src/track-views.js'
import {all,paired,photoIndex} from './gallery-data.mjs'
import sharp from 'sharp'
import {pt,DEG} from '../src/math.js'

const args=process.argv.slice(2),partial=args.filter(a=>a[0]!=='-')
const old=args.includes('--old'),sample=args.includes('--sample')
const base=sample?'.test/frames':'docs/photos'
const width=sample?848:1920
if(args.includes('--sync')){await photoIndex(base);process.exit(0)}
const items=(args.includes('--ride')?rideStops:old?[...rideStops,...pairs]:all).filter(row=>!old||paired(row))
const cache='.test/ride-eyes.json'
const eyes=JSON.parse(await readFile(cache,'utf8').catch(()=>'{}'))
// Each comparison is rendered from the last build preceding that change.
// Original road comparisons retain their own pre-grading baseline.
const skip=args.includes('--outside')?new Set(['reading','class','canteen','theatre']):new Set()
const filtered=items.filter(([id])=>!skip.has(id)&&(!partial.length||partial.includes(id)))
const batches=old?[
  [filtered.filter(item=>item[4]==='37e2371b'),'.test/before-meilan-night/game.html'],
  [filtered.filter(([id])=>id.startsWith('third-')),process.env.THIRD_BASELINE||'.test/before-third-ride/game.html'],
  [filtered.filter(item=>eastViews.includes(item)),process.env.EAST_BASELINE||'.test/before-east/game.html'],
  [filtered.filter(item=>groveViews.includes(item)),process.env.GROVE_BASELINE||'.test/before-grove/game.html'],
  [filtered.filter(item=>trackViews.includes(item)),process.env.TRACK_BASELINE||'.test/before-track/game.html'],
  [filtered.filter(item=>teachingViews.includes(item)),process.env.TEACHING_BASELINE||'.test/before-teaching/game.html'],
  [filtered.filter(item=>rideStops.includes(item)&&!teachingViews.includes(item)&&!trackViews.includes(item)&&!groveViews.includes(item)&&!eastViews.includes(item)&&!item[0].startsWith('third-')&&item[4]!=='37e2371b'),'.test/before-south-video/game.html'],
  [filtered.filter(item=>outdoorPairs.includes(item)),'.test/before-walkway/game.html'],
  [filtered.filter(item=>pairs.includes(item)&&!outdoorPairs.includes(item)),'.test/before/game.html']
]:[[filtered,undefined]]
for(const [shots,source] of batches){
  if(!shots.length)continue
  const {page,browser,errors,requests}=await launch({w:width,h:width*9/16,source})
  try{
    await mkdir(base,{recursive:true})
    await page.evaluate(()=>{
      const g=testGame;g.manual()
      g.action('quality2')
      g.action('hud')
      document.querySelector('#backHud').style.display='none'
      document.querySelector('#notice').style.opacity='0'
      g.step(Math.max(0,.44-g.t),false)
    })
    let count=0,quiet=false
    const clearView=new Set(['east-stall','east-trike','east-readers','e-bikes','lab-path','crest-top','first-approach','gate-shield','westward','wheel-mark','tea-poster','fruit-south','crest-lit','print-shop','print-box','column-bike','lychee-poster','mobile-notices','second-lit','print-flaps','lan-privet','vent-wall','grove-mouth','bulletin-bend','canopy-lane'])
    const schoolClips=new Set(teachingViews.map(row=>row[4]))
    const terrainViews=new Set([...groveViews,...trackViews,...teachingViews.filter(row=>paired(row))].map(([id])=>id))
    for(const id of terrainViews)clearView.add(id)
    // Keep the threshold, lift and shallow window views legible when
    // the camera would otherwise start right behind a passing student.
    for(const id of ['t1-bamboo','t1-box','t2-wash','t2-open','t2-pale','t3-closers','t3-study','t3-side','t3-second','t2-garden','t4-access','t4-lift','t4-111','t4-weststep','t4-crossing','t4-yellow',
      't4-peg','t4-bluepair','t4-side','t4-service','t4-sight','t4-wait','t4-eaststep','t4-panda','t4-room','t4-tables','t4-ribbon','t4-bamboo','t4-sink','t4-sashes','t4-flake','t3-southwall','t3-high'])clearView.add(id)
    for(const [id,label,,pose,clip,cue] of shots){
      const [u,v,yaw=0,pitch=0,time=0,third=0,bike=0,lift=0,fov=0,under=0,winter=0]=typeof pose==='string'?[]:pose
      if(clearView.has(id)!==quiet){
        quiet=!quiet
        await page.evaluate(()=>testGame.action('crowd'))
      }
      // Both routes change height. Keep the same map coordinates,
      // heading and lens, but let each version place the eye above its ground.
      const followGround=terrainViews.has(id)
      const previous=clip&&old&&!followGround?eyes[id]:null
      if(old&&clip&&!followGround)assert(previous,'Capture the current view of '+id+' before its baseline')
      const {offset,eye,mounted}=await page.evaluate(([id,poi,x,z,yaw,pitch,mode,third,bike,lift,fov,under,winter,previous,cue])=>{
        const g=testGame,p=g.player
        if(poi)g.travel(g.get(poi))
        else p.spawn(x,z,yaw,pitch,under?0:Infinity)
        g.world.weather.winter=!!winter
        g.action('time'+mode);g.action(third?'third':'first')
        if(bike)p.toggleBike()
        if(!previous&&bike&&!p.riding)throw Error('Failed to mount at '+id)
        g.step(1/600,false)
        const offset=poi||lift?0:Math.hypot(p.pos.x-x,p.pos.z-z)
        // Old and new surfaces can differ by several metres or even a whole
        // storey. Hold the eye in space so the wipe still lines up.
        if(previous)p.pos.fromArray(previous[1])
        p.pose(g.t,4)
        g.camera.position.y+=lift
        if(lift){g.camera.position.x=x;g.camera.position.z=z}
        if(previous)g.camera.position.fromArray(previous[0])
        // Match the field of view of the reported bend on both builds. The
        // playable camera retains the normal field of view when opened.
        if(fov){g.camera.fov=fov;g.camera.updateProjectionMatrix()}
        // Timed stops show the same walkers and cyclists on arrival.
        g.world.life?.startWalk?.(cue==null?0:g.t-cue)
        g.render(3)
        return {offset,eye:[g.camera.position.toArray(),p.pos.toArray()],mounted:p.riding}
      },[id,typeof pose==='string'?pose:null,...pt(u??0,v??0),yaw*DEG,pitch*DEG,time,third,bike,lift,fov,under,winter,previous,cue])
      if(clip&&!old)eyes[id]=eye
      if(bike&&!mounted)console.log('Missing bike',id)
      if(followGround||!old&&clip&&schoolClips.has(clip))assert(offset<.02,'Walking view shifted '+id+' by '+offset)
      if(offset>.02)console.log('Adjusted eye',id,offset.toFixed(2))
      const path=base+'/'+id+(old?'-old':'')+'.jpg'
      if(!sample&&schoolClips.has(clip)){
        // Keep the window frames, lettering and fine handrails at 1080p.
        // Encode once, directly from the lossless browser frame.
        const png=await page.screenshot({type:'png'})
        await sharp(png).jpeg({quality:86,mozjpeg:true}).toFile(path)
      }else await page.screenshot({path,quality:sample?90:94})
      count++
      if(count%5===0)console.log(count,label)
    }
    assert.deepEqual(errors,[])
    assert.deepEqual(requests,[])
    if(!old)await writeFile(cache,JSON.stringify(eyes,null,2))
    if(!sample&&!old)await photoIndex(base)
    console.log(count,old?'baseline':'current','frames exported')
  }finally{
    await browser.close()
  }
}
