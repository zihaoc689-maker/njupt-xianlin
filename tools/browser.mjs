import {chromium} from 'playwright-core'
import {pathToFileURL} from 'node:url'
import {mkdir} from 'node:fs/promises'
export async function launch({debug=true,w=Number(process.env.W)||1320,h=Number(process.env.H)||746,touch=false,offline=false,downloadsPath,source}={}){
 const errors=[],requests=[],messages=[]
 await mkdir('.test',{recursive:true})
 const browser=await chromium.launch({channel:process.env.CAMPUS_BROWSER||'chrome',headless:true,downloadsPath,args:['--disable-background-timer-throttling','--disable-renderer-backgrounding']})
 const page=await browser.newPage({offline,viewport:{width:w,height:h},hasTouch:touch,acceptDownloads:true})
 page.on('pageerror',e=>{errors.push(e.stack);console.log(e.stack)})
 page.on('console',m=>{
  if(m.type()==='error'||m.text().includes('Shader Error')){errors.push(m.text());console.log('error',m.text().slice(0,2600))}
  else if(m.type()!=='warning')console.log(m.text().slice(0,800))
  messages.push(m.text())
 })
 page.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
 const start=performance.now()
 let readyMs
 try{
  await page.goto(pathToFileURL(source||(debug?'.test/game.html':'index.html')).href+(process.env.BENCH?'#'+process.env.BENCH:''))
  await page.waitForFunction(()=>document.documentElement.dataset.ready==='true'||!document.querySelector('#failure').hidden,null,{timeout:60000})
  const fail=await page.locator('#failure').isVisible()
  if(fail)throw Error('Startup failed: '+await page.locator('#failure').innerText())
  readyMs=Math.round(performance.now()-start)
  console.log('Opened offline in '+readyMs+'ms')
  await page.locator('#boot').waitFor({state:'hidden'})
 }catch(error){
  await browser.close()
  throw error
 }
 const shot=async name=>{await page.screenshot({path:'.test/'+name+'.jpg',quality:94})}
 return {browser,page,errors,messages,requests,shot,readyMs,bootMs:Math.round(performance.now()-start)}
}
