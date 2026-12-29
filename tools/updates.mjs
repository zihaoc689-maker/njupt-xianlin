import assert from 'node:assert/strict'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
import {createServer} from 'node:http'
import {createHash} from 'node:crypto'
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {codes} from './share-codes.mjs'
import {site,repo,newer,validVersion,parseManifest} from '../src/updates.js'

const hash=data=>createHash('sha256').update(data).digest('hex')
const release=await readFile('index.html')
const version=parseManifest(await readFile('version.json'))
assert.equal(release.length,version.bytes)
assert.equal(hash(release),version.sha256)
assert.equal(version.version,JSON.parse(await readFile('package.json','utf8')).version)
assert(release.includes('<meta name="njupt-version" content="'+version.version+'">'))
assert(newer('1.10.0','1.9.99')&&!newer('1.0.1','1.1.0')&&!newer('1.0.0','1.0.0'))
for(const invalid of ['01.0.0','-1.0.1','v1.0.0','1.2','1.1.0-beta','1.0.1/../',123,null,{},'12345678.0.0'])
  assert(!validVersion(invalid))
for(const wrong of [{bytes:0},{bytes:132e6},{game:'other'},{schema:2},{version:'1.2'},{sha256:'garbage'}])
  assert.throws(()=>parseManifest(Buffer.from(JSON.stringify({...version,...wrong}))))
console.log('Build, version order and manifest validation OK')

await mkdir('.test',{recursive:true})
const [template,css,crest,worker]=await Promise.all(['src/template.html','src/style.css','assets/njupt.png','sw.js']
  .map(f=>readFile(f,f.endsWith('.png')?'base64':'utf8')))
// Exercise the real component without creating a WebGL context on every simulated launch.
const script=(await build({stdin:{contents:[
  "import {installUpdates} from './src/updates.js'",
  "import {decorate} from './src/icons.js'",
  "decorate();installUpdates({notify:()=>{},autostart:true,getPhoto:()=>document.querySelector('#scene')})",
  "for(const s of ['#cover','#sharing'])document.querySelector(s).hidden=false",
  "document.querySelector('#boot').hidden=true"
].join('\n'),resolveDir:process.cwd()},bundle:true,write:false,charset:'utf8',define:{__SHARE_CODES__:JSON.stringify(codes)}})).outputFiles[0].text
const make=(v,base=site)=>template.replace('/*STYLE*/',()=>css).replace('/*GAME*/',()=>script)
  .replace('/*VERSION*/',v).replace('/*CREST*/',crest).replaceAll(site,base)
const old='.test/update-v0.html'
await writeFile(old,make('0.0.0'))
const browser=await chromium.launch({headless:true,channel:process.env.CAMPUS_BROWSER||'chrome'})
let server
try{
  const page=await browser.newPage({viewport:{width:1280,height:800},acceptDownloads:true})
  page.setDefaultTimeout(10000)
  let scenario='good',requests=[],downloads=[],errors=[]
  page.on('pageerror',e=>errors.push(String(e)))
  page.on('download',d=>downloads.push(d))
  const click=id=>page.locator('#'+id).click()
  const status=part=>page.waitForFunction(s=>document.querySelector('#updateMessage').textContent.includes(s),part)
  const manual=async()=>{await click('checkUpdate');await page.waitForFunction(()=>!document.getElementById('checkUpdate').disabled)}
  const reconnect=()=>page.evaluate(()=>window.dispatchEvent(new Event('online')))
  const ver='meta[name=njupt-version]'
  await page.route(/^https?:\/\//,async route=>{
    const req=route.request(),url=req.url(),manifest=url.includes('/version.json?')
    requests.push(url)
    const raw=url.startsWith('https://raw.githubusercontent.com/zihaoc689-maker/njupt-xianlin/')
    const reply=(body,status=200)=>route.fulfill({status,contentType:manifest?'application/json':'text/html',
      headers:{'Access-Control-Allow-Origin':'*'},body})
    if(!url.startsWith(site)&&!raw)return route.abort()
    if(scenario==='fallback'&&!raw)return reply('error',503)
    if(scenario==='pending')return new Promise(resolve=>{setTimeout(()=>{reply('timeout',500).catch(()=>{});resolve()},800)})
    if(manifest){
      const m={...version,url:'https://example.invalid/other'}
      if(scenario==='bad')m.sha256='f'.repeat(64)
      if(scenario==='old')m.version='0.0.0'
      if(scenario==='oversize')m.bytes=512*1024*1024
      if(scenario==='mismatch')m.version='77.8.9'
      return reply(JSON.stringify(m))
    }
    if(scenario==='short')return reply(release.subarray(0,-10))
    if(scenario==='long')return reply(Buffer.concat([release,Buffer.from('more bytes')]))
    return reply(release)
  })
  await page.goto(pathToFileURL(old).href)
  assert.equal(await page.locator('#githubLink').getAttribute('href'),repo)
  for(const hash of ['walk/meilan','ride/dingshan','ride/third','walk/east','walk/grove','walk/track','walk/teach1','walk/teach2','walk/teach3','walk/teach4','walk/link','']){
    await page.locator('[data-start="'+hash+'"]').click()
    assert.equal(await page.locator('#shareURL').inputValue(),site+(hash?'#'+hash:''))
    assert.equal(await page.locator('[data-start][aria-pressed=true]').count(),1)
  }
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.copied=text}}))
  await click('copyURL')
  assert.equal(await page.evaluate(()=>window.copied),site)
  await status('已请求保存')
  const file=downloads[0]||await page.waitForEvent('download')
  assert.equal(file.suggestedFilename(),'NJUPT-Xianlin-v'+version.version+'.html')
  assert.equal(hash(await readFile(await file.path())),version.sha256)
  assert.equal(requests.length,2)
  assert(await page.locator('#openSettings').evaluate(e=>e.classList.contains('hasUpdate')))
  for(const [width,height]of [[1280,800],[320,650],[390,844],[740,360]]){
    await page.setViewportSize({width,height})
    await page.waitForTimeout(100)
    assert(await page.locator('#sharing .sheetBody').evaluate(el=>el.scrollWidth<=el.clientWidth))
    const rows=await page.locator('.starts button').evaluateAll(buttons=>{
      const lines=new Map()
      for(const b of buttons){
        if(b.scrollWidth>b.clientWidth||b.offsetHeight<33)throw Error('Clipped destination '+b.innerText)
        lines.set(b.offsetTop,(lines.get(b.offsetTop)||0)+1)
      }
      return [...lines.values()]
    })
    assert.deepEqual(rows,[4,4,4],'Sharing choices at '+width)
    await page.locator('[data-start="walk/track"]').click()
    assert.equal(await page.locator('#shareURL').inputValue(),site+'#walk/track')
    await page.screenshot({path:'.test/sharing-'+width+'.png'})
  }
  await page.setViewportSize({width:1280,height:800})
  await page.reload()
  await reconnect()
  await status('已请求下载过')
  assert.equal(requests.length,3)
  assert.equal(downloads.length,1)
  await click('autoUpdates')
  await page.reload()
  await reconnect()
  await page.waitForTimeout(3700)
  assert.equal(requests.length,3)
  assert.equal(await page.locator('#autoUpdates').getAttribute('aria-checked'),'false')
  console.log('Copy, narrow layouts, automatic verified download, restart deduplication and opt-out OK')

  await page.evaluate(()=>localStorage.removeItem('NJUPT-xianlin-delivered-v1'))
  const reset=async value=>{
    scenario=value
    await page.reload()
    requests=[]
  }
  await reset('old')
  await manual()
  await status('最新版本')
  assert.equal(requests.length,1)
  await reset('oversize')
  await manual()
  await status('无法获取')
  assert.equal(requests.length,2)
  for(const value of ['bad','short','long','mismatch']){
    await reset(value)
    await manual()
    assert.equal(requests.length,1)
    await click('saveGame')
    await status('校验失败')
    assert.equal(requests.length,3)
    assert(requests.every(u=>!u.includes('example.invalid')))
    assert.equal(downloads.length,1)
  }
  await reset('pending')
  await Promise.all([page.waitForRequest('**/version.json?*'),click('autoUpdates')])
  assert.equal(await page.locator('#checkUpdate').isDisabled(),true)
  await click('autoUpdates')
  await status('已停止')
  await page.waitForTimeout(1100)
  assert.equal(downloads.length,1)
  await reset('fallback')
  await manual()
  await status('发现')
  assert.equal(requests.length,2)
  const [again]=await Promise.all([page.waitForEvent('download'),click('saveGame')])
  assert.equal(hash(await readFile(await again.path())),version.sha256)
  assert.equal(requests.length,4)
  assert(requests.at(-1).endsWith('/v'+version.version+'/index.html'))
  assert.deepEqual(errors,[])
  console.log('Manual checks, cancellation, oversized, truncated, corrupted, mismatched and mirrored updates OK')
  await page.close()

  // Test the real service worker from a loopback origin. Go offline before
  // applying the result so no network response can mask a broken cache.
  let base,body,info,gameReads=0
  server=createServer((req,res)=>{
    const url=new URL(req.url,base)
    const send=(type,data)=>{res.setHeader('Content-Type',type+';charset=utf-8');res.end(data)}
    res.setHeader('Cache-Control','no-store')
    if(url.pathname==='/njupt-xianlin/sw.js')return send('text/javascript',worker)
    if(url.pathname==='/njupt-xianlin/version.json')return send('application/json',JSON.stringify(info))
    if(url.pathname==='/njupt-xianlin/index.html'){gameReads++;return send('text/html',body)}
    if(url.pathname==='/njupt-xianlin/')return send('text/html',make('1.9.0',base))
    if(url.pathname==='/njupt-xianlin/docs/walk.html')return send('text/html','album')
    res.writeHead(404);res.end()
  })
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve))
  base='http://127.0.0.1:'+server.address().port+'/njupt-xianlin/'
  body=Buffer.from(make('1.10.0',base))
  info={...version,version:'1.10.0',bytes:body.length,sha256:hash(body)}
  const web=await browser.newPage({viewport:{width:1300,height:810}})
  web.setDefaultTimeout(12000)
  web.on('pageerror',e=>errors.push(String(e)))
  web.on('download',d=>downloads.push(d))
  await web.goto(base+'#walk/meilan')
  await web.evaluate(()=>{localStorage.setItem('NJUPT-xianlin-v1','saved')})
  await web.waitForFunction(()=>document.querySelector('#updateMessage').textContent.includes('已下载并校验'))
  await web.waitForFunction(()=>navigator.serviceWorker.controller!==null)
  assert.equal(gameReads,1)
  assert.equal(await web.locator(ver).getAttribute('content'),'1.9.0')
  assert.equal(downloads.length,2)
  await web.context().setOffline(true)
  // Also stop the loopback server because the browser can bypass Playwright's
  // offline emulation for requests issued by service workers.
  await new Promise(resolve=>{server.close(resolve);server.closeAllConnections()})
  await web.locator('#saveGame').click()
  await web.waitForFunction(()=>document.querySelector('meta[name=njupt-version]').content==='1.10.0')
  assert.equal(web.url(),base+'#walk/meilan')
  assert.equal(await web.evaluate(()=>localStorage.getItem('NJUPT-xianlin-v1')),'saved')
  await web.reload()
  assert.equal(await web.locator(ver).getAttribute('content'),'1.10.0')
  assert.deepEqual(errors,[])
  console.log('Browser update staged once, offline switch, route and stored progress retained OK')
}finally{
  if(server?.listening)server.close()
  await browser.close()
}
