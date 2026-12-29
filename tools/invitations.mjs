import {launch} from './browser.mjs'
import {mkdir,readFile,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import sharp from 'sharp'
import jsQR from 'jsqr'
import {routes,publicLink} from '../src/invitation.js'

const exportCards=process.argv.includes('--export')
const paths=exportCards?'docs/invite':'.test/invite'
const {browser,page,shot,errors,requests}=await launch({debug:false,offline:true,w:1620,h:1020})
try{
  await mkdir(paths,{recursive:true})
  page.setDefaultTimeout(18000)
  const choose=id=>page.locator('#'+id).click()
  for(const [key,visit,name]of [
    ['', '', 'south'],
    ['walk/meilan','evening-start','meilan'],
    ['ride/dingshan','bridge-cross','dingshan'],
    ['ride/third','third-south','third'],
    ['walk/east','east-gate','east'],
    ['walk/grove','cs-span','grove'],
    ['walk/track','track-shelter','track'],
    ['walk/teach1','t1-crest','teach1'],
    ['walk/teach2','t2-tower','teach2'],
    ['walk/teach3','t3-awards','teach3'],
    ['walk/teach4','t4-ai','teach4'],
    ['walk/link','link-pillars','link']
  ]){
    if(exportCards&&process.argv.length>3&&!process.argv.slice(3).includes(name))continue
    if(visit){
      await page.goto('about:blank')
      await page.goto(pathToFileURL('index.html').href+'#visit/'+visit)
      await page.waitForFunction(()=>document.documentElement.dataset.ready==='true',null,{timeout:60000})
      await page.locator('#boot').waitFor({state:'hidden'})
    }
    await page.keyboard.press('o')
    await choose('openSharing')
    await page.locator('[data-start="'+key+'"]').click()
    await choose('makeInvite')
    await page.locator('#invitePreview').waitFor()
    await page.locator('#inviteImage').evaluate(img=>img.decode())
    await shot('invitation-'+name)
    const [download]=await Promise.all([page.waitForEvent('download'),choose('saveInvite')])
    assert.equal(download.suggestedFilename(),'南邮仙林漫游-'+routes[key][0]+'.jpg')
    const bytes=await readFile(await download.path())
    const stats=await sharp(bytes).metadata()
    assert.deepEqual([stats.width,stats.height,stats.format],[1080,1260,'jpeg'])
    assert.equal(stats.exif,undefined)
    const imageStats=await sharp(bytes).extract({left:0,top:0,width:1080,height:420}).toBuffer()
    assert((await sharp(imageStats).stats()).channels[1].stdev>10)
    // Every description must finish before the QR code's white border.
    const gutter=await sharp(bytes).extract({left:630,top:975,width:23,height:55}).greyscale().raw().toBuffer()
    assert(Math.min(...gutter)>215,name+' caption overlaps the QR gutter')
    for(const w of [1080,540,360]){
      const {data,info}=await sharp(bytes).resize(w).jpeg({quality:76}).toBuffer()
        .then(buffer=>sharp(buffer).ensureAlpha().raw().toBuffer({resolveWithObject:true}))
      const qr=jsQR(new Uint8ClampedArray(data),info.width,info.height)
      assert.equal(qr?.data,publicLink(key),name+' QR @'+w)
    }
    console.log(name,bytes.length,'bytes, correct QR in full and recompressed copies')
    await writeFile(paths+'/'+name+'.jpg',bytes)
    await page.keyboard.press('Escape')
    await page.locator('#invitePreview').waitFor({state:'hidden'})
    assert(await page.locator('#sharing').isVisible())
    if(!key){
      for(const [w,h] of [[390,810],[320,615],[740,360]]){
        await page.setViewportSize({width:w,height:h})
        await choose('makeInvite')
        await page.locator('#invitePreview').waitFor()
        await page.locator('#inviteImage').evaluate(img=>img.decode())
        await shot('invitation-screen-'+w)
        assert(await page.locator('#invitePreview').evaluate(el=>el.scrollWidth<=el.clientWidth&&el.scrollHeight<=el.clientHeight+1))
        await choose('closeInvite')
      }
      await page.setViewportSize({width:1620,height:1020})
    }
  }
  assert.deepEqual(errors,[])
  assert.deepEqual(requests,[])
}finally{await browser.close()}
