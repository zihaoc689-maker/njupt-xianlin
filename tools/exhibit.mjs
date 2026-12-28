// Small prints for the exhibition case, sourced from this game's own
// photo walk. Rebuild only when updating the selection, never at runtime.
import sharp from 'sharp'
const slides=[
  'gate-shield', 'south-portal', 'spirit',
  'qiushi-south', 'archives', 'archive-flags',
  'bridge-cross', 'lake', 'library-rainbow',
  'library-green', 'library-trees', 'star-map',
  'materialfront', 'lab-entry', 'court',
  'cs-stairs', 'admin', 'college',
  'sports-way', 'stadium', 'jump',
  'south-pitch', 'memorial-text', 'square',
  'gate-rings', 'ju-garden', 'westward',
  'dingxin', 'wisteria', 'memorial-arbour'
]
const width=100,height=60
const panels=await Promise.all(slides.map(async (name,i)=>({
  left:i%5*width,top:Math.floor(i/5)*height,
  input:await sharp('docs/photos/'+name+'.jpg').resize(width,height).toBuffer()
})))
await sharp({create:{width:width*5,height:height*6,channels:3,background:'white'}})
  .composite(panels).webp({quality:80}).toFile('assets/meiyuan.webp')
