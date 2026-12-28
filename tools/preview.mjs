import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {mkdir,writeFile} from 'node:fs/promises'
import {pathToFileURL} from 'node:url'
await mkdir('.test',{recursive:true})
const outfile='.test/test.js'
await build({entryPoints:['tools/probe.js'],bundle:true,outfile,loader:{'.webp':'dataurl','.glsl':'text'},define:{__TEST__:'true'}})
await writeFile('.test/demo.html','<!doctype html><meta charset=utf-8><body><script src="test.js"></script></body>')
const browser=await chromium.launch({channel:'chrome',headless:true})
const page=await browser.newPage({viewport:{width:Number(process.env.W)||1440,height:Number(process.env.H)||810}})
page.on('pageerror',e=>console.log(e.stack));page.on('console',m=>{if(m.type()!=='warning'||m.text().includes('Shader Error'))console.log(m.text().slice(0,2800))})
const defaults={gate:[0,1.9,52,7,5,-54,46],arch:[3,2.2,11,7,6,-54,49],front:[-6,2.1,77,8,5,-55,43],aerial:[195,167,102,0,0,-138,57,0,true],lake:[163,2.03,-100,55,6,-56,48],path:[5,2,-190,-20,5,-488,54]}
try{
 await page.goto(pathToFileURL('.test/demo.html').href)
 await page.waitForFunction(()=>window.done||window.fail,null,{timeout:90000})
 const fail=await page.evaluate(()=>window.fail)
 if(fail)throw Error(fail)
 const scenes=process.argv.length>2?process.argv.slice(2):['gate','arch','aerial']
 for (const opt of scenes){
   const [name,...p]=opt.split(',')
   const point=p.length?p.map(Number):defaults[name]
   console.log(name,await page.evaluate(args=>window.shot(...args),point))
   await page.screenshot({path:'.test/'+name+'.jpg',quality:93})
 }
}finally{await browser.close()}
