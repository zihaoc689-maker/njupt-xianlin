import {build,transform} from 'esbuild'
import {readFile,writeFile,mkdir} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {codes} from './share-codes.mjs'
import {validVersion} from '../src/updates.js'
const {version}=JSON.parse(await readFile('package.json','utf8'))
if(!validVersion(version))throw Error('Expected a stable major.minor.patch version')
const testing=process.argv.includes('--test')
if(testing)await mkdir('.test',{recursive:true})
const target=testing?'.test/game.html':'index.html'
const code=await build({
  entryPoints:['src/main.js'],bundle:true,write:false,minify:!testing,
  target:'es2022',loader:{'.webp':'dataurl','.glsl':'text'},
  define:{__TEST__:JSON.stringify(testing),__SHARE_CODES__:JSON.stringify(codes)},legalComments:'none',charset:'utf8'
})
const css=await transform(await readFile('src/style.css','utf8'),{loader:'css',minify:!testing,charset:'utf8'})
const crest=(await readFile('assets/njupt.png')).toString('base64')
const template=(await readFile('src/template.html','utf8')).replace('/*CREST*/',crest).replace('/*VERSION*/',version)
const terms=await readFile('node_modules/three/LICENSE','utf8')
const game=template.replace('/*STYLE*/',()=>css.code).replace('/*GAME*/',()=>code.outputFiles[0].text.replace(/<\/script/ig,'<\\/script'))
const page=game+'\n<!--\nBuilt with Three.js (including the bundled addons).\n'+terms+'\nTexture credits and architectural references in README.md. University emblem supplied by the user.\n-->\n'
await writeFile(target,page,'utf8')
if(!testing){
  const manifest={schema:1,game:'njupt-xianlin',version,bytes:Buffer.byteLength(page),sha256:createHash('sha256').update(page).digest('hex')}
  await writeFile('version.json',JSON.stringify(manifest,null,2)+'\n')
}
console.log(target, (Buffer.byteLength(page)/1048576).toFixed(2)+' MiB')
