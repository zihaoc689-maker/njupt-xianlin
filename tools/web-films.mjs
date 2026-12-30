// Local high-bitrate captures remain untouched. The smaller copies are
// streamed by the public album and also work from a plain source checkout.
import {mkdir,stat} from 'node:fs/promises'
import {existsSync} from 'node:fs'
import {execFileSync} from 'node:child_process'
const local='.test/encoder/node_modules/@ffmpeg-installer/win32-x64/ffmpeg.exe'
const ff=process.env.FFMPEG||(existsSync(local)?local:'ffmpeg')
await mkdir('docs/web',{recursive:true})
const targets=process.argv.slice(2)
for(const name of ['meilan-night','dingxin-tour','dingshan-ride','third-ride','east-walk','grove-walk','track-walk','teaching-night']){
  if(targets.length&&!targets.includes(name))continue
  const input='docs/'+name+'.mp4',output='docs/web/'+name+'.mp4'
  // The longer indoor tour contains long, dark pans and many thin rails.
  // Spend more time on motion estimation to keep the web copy compact.
  const teaching=name==='teaching-night'
  const limit=teaching?'830k':name==='track-walk'?'3180k':name==='grove-walk'?'3430k':name==='dingshan-ride'?'3650k':'4900k'
  console.log('Encoding',name)
  execFileSync(ff,['-nostdin','-hide_banner','-loglevel','error','-threads','3','-y','-i',input,
    '-map_metadata','-1','-an','-vf','scale=1280:720:flags=lanczos','-threads','5',
    '-c:v','libx264','-pix_fmt','yuv420p','-crf','22','-preset',teaching?'slower':'slow','-g','60',
    '-maxrate',limit,'-bufsize',teaching?'2220k':'7200k','-movflags','+faststart',output],{windowsHide:true,stdio:'inherit'})
  const {size}=await stat(output)
  if(size>96*1024*1024||size<2e6)throw new Error('Invalid size for '+output)
  console.log(output,Math.round(size/1048576)+' MiB')
}
