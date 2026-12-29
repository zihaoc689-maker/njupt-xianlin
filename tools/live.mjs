import assert from 'node:assert/strict'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {createHash} from 'node:crypto'
import {chromium} from 'playwright-core'
import {site,repo,parseManifest} from '../src/updates.js'

// End-to-end smoke test of the deployed project. Uses an unsigned-in browser
// and a private, ignored copy of the game with only its version marker changed.
const pkg=parseManifest(await readFile('version.json'))
const digest=data=>createHash('sha256').update(data).digest('hex')
const source=await readFile('index.html','utf8')
assert.equal(digest(source),pkg.sha256)
const flag=name=>process.argv.includes('--'+name)
const all=!process.argv.slice(2).length
const browser=await chromium.launch({headless:true,channel:process.env.CAMPUS_BROWSER||'chrome'})
try{
  await mkdir('.test',{recursive:true})
  const page=await browser.newPage({viewport:{width:1248,height:738},acceptDownloads:true})
  const errors=[],requests=[],downloads=[]
  page.setDefaultTimeout(60000)
  page.on('pageerror',e=>{console.error(e);errors.push(e.message)})
  page.on('console',m=>{if(m.type()==='error')console.log('Console:',m.text().slice(0,140))})
  page.on('requestfailed',r=>console.log('Request failed',r.url().split('?')[0].slice(0,118),r.failure()?.errorText))
  page.on('response',r=>{
    if(/^https?:/.test(r.url())){
      requests.push(r.url())
      console.log(r.status(),r.url().split('?')[0].slice(0,100))
    }
  })
  page.on('download',d=>downloads.push(d))
  const open=async url=>{
    const res=await page.goto(url,{waitUntil:'domcontentloaded',timeout:100000})
    assert(res?.ok()||url.startsWith('file:'),'Unexpected '+res?.status())
    await page.waitForFunction(()=>document.documentElement.dataset.ready==='true'||!document.getElementById('failure').hidden)
    assert(await page.locator('#failure').isHidden())
    await page.locator('#boot').waitFor({state:'hidden'})
  }
  const text=s=>page.locator(s).textContent()
  const shot=name=>page.screenshot({path:'.test/live-'+name+'.jpg',quality:90})
  const status=async()=>{
    await page.waitForFunction(()=>['ok','error'].includes(document.getElementById('updateMessage').dataset.state))
    const message=await text('#updateMessage')
    console.log(message)
    return message
  }
  const checkFile=async d=>{
    const file=await readFile(await d.path())
    assert.equal(digest(file),pkg.sha256)
    console.log(d.suggestedFilename(),'matches local '+file.length+' bytes')
  }

  if(all||flag('site')){
    await open(site)
    assert.equal(await text('#here'),'南门')
    assert.equal(await text('#currentVersion'),'v'+pkg.version)
    await shot('south')
    await page.keyboard.press('o')
    await page.locator('#openSharing').click()
    await page.locator('#sharing').waitFor()
    assert.match(await status(),/已是最新版本/)
    await shot('share')
    assert.equal(requests.filter(u=>u.includes('version.json?')).length,1)
    assert.equal(downloads.length,0)
    for(const [key,label] of [['walk/meilan','冬夜'],['ride/dingshan','冬日'],['ride/third','冬日'],['walk/east','冬日'],['walk/grove','冬日'],['walk/track','冬日'],
      ...['teach1','teach2','teach3','teach4','link'].map(id=>['walk/'+id,'冬夜'])]){
      if(!await page.locator('#sharing').isVisible()){
        await page.keyboard.press('o')
        await page.locator('#openSharing').click()
      }
      await page.locator('[data-start="'+key+'"]').click()
      const url=await page.locator('#shareURL').inputValue()
      assert.equal(url,site+'#'+key)
      await page.goto('about:blank')
      await open(url)
      assert.equal(await text('#clock span'),label)
      assert.equal(await page.locator('#speed').isVisible(),key.startsWith('ride'))
      if(key==='walk/east')assert.equal(await text('#routeName'),'东门漫步 · 快递服务中心')
      if(key==='walk/grove')assert.equal(await text('#routeName'),'林间漫步 · 计算机学科楼南侧')
      if(key==='walk/track')assert.equal(await text('#routeName'),'南操漫步 · 微型消防站')
      if(key.startsWith('walk/teach'))assert.equal(await text('#routeName'),'教'+' 一二三四'[key.at(-1)]+'夜游 · 正门')
      if(key==='walk/link')assert.equal(await text('#routeName'),'夜行 · 教二教三连廊')
      console.log('Joined',key,'at',await text('#here'))
      await shot(key.split('/')[1])
    }
  }
  if(all||flag('update')){
    const old='.test/live-update-old.html'
    await writeFile(old,source.replace('name="njupt-version" content="'+pkg.version+'"','name="njupt-version" content="0.0.0"'))
    const start=downloads.length
    await open(pathToFileURL(old).href)
    assert.equal(await text('#currentVersion'),'v0.0.0')
    await page.keyboard.press('o')
    await page.locator('#openSharing').click()
    const message=await status()
    await shot('automatic')
    assert.match(message,/请求保存/)
    const d=downloads[start]||await page.waitForEvent('download')
    await checkFile(d)
    assert.equal(d.suggestedFilename(),'NJUPT-Xianlin-v'+pkg.version+'.html')
    await d.saveAs('.test/'+d.suggestedFilename())
    await page.context().setOffline(true)
    await open(pathToFileURL('.test/'+d.suggestedFilename()).href)
    assert.equal(await text('#currentVersion'),'v'+pkg.version)
    assert.equal(await text('#here'),'南门')
    await page.context().setOffline(false)
    console.log('Verified live auto-download and launched the downloaded build offline.')
  }
  if(all||flag('release')){
    await open(site)
    await page.keyboard.press('o')
    await page.locator('#openSharing').click()
    const event=page.waitForEvent('download')
    await page.locator('#saveGame').click()
    const file=await event
    assert.equal(file.suggestedFilename(),'NJUPT-Xianlin.html')
    await checkFile(file)
    assert.equal(await page.locator('#githubLink').getAttribute('href'),repo)
  }
  assert.deepEqual(errors,[])
}finally{await browser.close()}
