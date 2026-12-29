import {launch} from './browser.mjs'
import {mkdir} from 'node:fs/promises'
import assert from 'node:assert/strict'

const {page:p,browser,errors,requests}=await launch({w:1536,h:864})
try{
 await mkdir('docs',{recursive:true})
 await p.evaluate(()=>{
  const g=testGame
  g.manual();g.action('quality2')
  document.getElementById('notice').style.opacity=0
 })
 const snap=async name=>{
   await p.waitForTimeout(280)
   await p.screenshot({path:'docs/'+name+'.jpg',quality:94})
   console.log(name)
 }
 const go=async(id,mode=0,style=0)=>{
   await p.evaluate(([id,mode,style])=>{
     const g=testGame
     g.travel(g.get(id))
     g.action('time'+mode)
     g.action('style'+style)
     g.player.pose(g.t,4)
     g.step(1/60,false)
     g.render(3)
   },[id,mode,style])
 }
 await go('south')
 await snap('south')
 await p.evaluate(()=>testGame.action('map'))
 await snap('map')
 await p.evaluate(()=>{let g=testGame;g.action('overview');g.step(.025)})
 await snap('overview')
 await p.evaluate(()=>{let g=testGame;g.action('close');g.step(.02)})
 await go('south')
 await p.mouse.click(769,426)
 await p.keyboard.press('b')
 await p.keyboard.down('Shift')
 await p.keyboard.down('w')
 await p.keyboard.down('AltLeft')
 await p.evaluate(()=>{
   const g=testGame
   g.player.look(-1.039,.141)
   for(let i=0;i<138;i++)g.step(1/60,i===137)
 })
 await snap('ride')
 await p.keyboard.up('w')
 await p.keyboard.up('Shift')
 await p.keyboard.up('AltLeft')
 await go('lawn',0,1)
 await snap('lawn')
 await go('lake',2,1)
 await snap('lake')
 await go('dingxin')
 await snap('dingxin')
 await go('wisteria',1)
 await snap('wisteria')
 if(!process.argv.includes('--outside')){
   await go('reading')
   await snap('reading')
 }
 await p.evaluate(()=>{
   const g=testGame
   g.action('trackWalk');g.step(.02);g.action('map')
 })
 await p.fill('#find','南操')
 await p.click('#list [data-place="track1"]')
 await p.evaluate(()=>{
   const map=testGame.map
   map.center=[291,-917];map.zoom=2.08;map.draw()
 })
 await snap('track-map')
 assert.deepEqual(errors,[])
 assert.deepEqual(requests,[])
}finally{await browser.close()}
