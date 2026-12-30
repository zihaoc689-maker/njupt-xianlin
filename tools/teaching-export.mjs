// Prepare the one-minute edit for streaming and for download. By default
// reuse only the original soundtrack embedded in the project's own edit.
// The optional local stereo mix is not part of the repository.
import {shots} from './teaching-minute-path.mjs'
import {execFileSync} from 'node:child_process'
import {existsSync} from 'node:fs'
import {mkdir,readFile,copyFile} from 'node:fs/promises'
import assert from 'node:assert/strict'

const bin='.test/encoder/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const ff=process.env.FFMPEG||(existsSync(bin)?bin:'ffmpeg')
const root='.test/teaching-minute/',short='docs/web/teaching-minute.mp4'
const score=process.env.TEACHING_SCORE
const edits=shots.slice(1).map(s=>(s.from*.6).toFixed(3)).join(',')
const args=new Set(process.argv.slice(2))
await mkdir('docs/web',{recursive:true})
await mkdir('dist',{recursive:true})
for(const web of [true,false]){
  if(args.size&&!args.has(web?'--web':'--hd'))continue
  const file=web?short:'docs/teaching-minute.mp4',out=root+(web?'preview':'share')+'.mp4'
  const rate=web?30:60
  const video=web?'fps=30,scale=1280:720:flags=lanczos':'fps=60'
  // Some older MP4 muxers count the AAC encoder's 1024-sample priming
  // signal in the track length. Take that time out of the final silence.
  const audio=score?['-c:a','aac','-b:a',web?'160k':'256k','-ac','2','-ar','48000',
    '-af','volume=10dB,aresample=48000,atrim=end_sample=2878976']:['-c:a','copy']
  console.log('Encoding',file)
  execFileSync(ff,['-nostdin','-loglevel','error','-y','-threads','3','-i',root+'master.mp4',
    '-i',score||short,'-map','0:v:0','-map','1:a:0','-map_metadata','-1','-map_chapters','-1',
    '-vf',video,'-c:v','libx264','-pix_fmt','yuv420p','-preset','slow','-threads',web?'4':'6',
    '-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709',
    '-crf',web?'19':'16','-g',String(rate*2),'-force_key_frames',edits,
    '-maxrate',web?'1640k':'10800k','-bufsize',web?'3200k':'19200k',
    ...audio,'-t','60','-movflags','+faststart',out],{windowsHide:true,stdio:'inherit'})
  const data=await readFile(out)
  const head=data.indexOf('mvhd')
  assert(head>0&&head<data.indexOf('mdat'))
  assert.equal(data.readUInt32BE(head+20)/data.readUInt32BE(head+16),60,'MP4 timeline')
  assert.equal(data.readUInt32BE(data.indexOf('stsz')+12),rate*60,'Frame count')
  assert(data.indexOf('mp4a')>0)
  assert(data.length>2e6&&data.length<100*1024**2)
  await copyFile(out,file)
  if(!web)await copyFile(out,'dist/NJUPT-Teaching-60s.mp4')
  console.log(file,rate*60,'frames',data.length,'bytes')
}
