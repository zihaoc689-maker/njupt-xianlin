// A postcard uses a clean game render. Only the public entry points
// appear in its QR code. No other state from the player is serialized.
export const site='https://zihaoc689-maker.github.io/njupt-xianlin/'
export const routes={
  '':['南门出发','走进南门，自由步行或骑车探索校园。','FREE WALK'],
  'walk/meilan':['梅兰夜行','从南二食堂，沿梅兰一条街走到南一。','NIGHT WALK'],
  'walk/teach1':['教一夜游','穿过旗厅，沿竹林去西厅，再绕中庭回到校徽前。','HALL 01'],
  'walk/teach2':['教二夜游','从知行楼右廊出发，穿过露台，经过亮灯的自习教室。','HALL 02'],
  'walk/teach3':['教三夜游','穿过北侧露台，在南廊看荣誉墙和阶梯教室。','HALL 03'],
  'walk/teach4':['教四夜游','从人工智能学院墙标出发，经健身厅和西院回到门厅。','HALL 04'],
  'walk/link':['连廊夜行','沿教二与教三之间的小路，走过两处连廊。','NIGHT PASSAGE'],
  'walk/track':['南操漫步','从东门上台阶，穿过南操，去林边的微型消防站。','SOUTH TRACK'],
  'walk/grove':['林间漫步','从事务中心穿过树林，走到计算机学科楼。','GROVE WALK'],
  'walk/east':['东门漫步','从取餐柜穿过门岗，沿战邮路去仙林邮局。','EAST GATE'],
  'ride/third':['环骑南三','沿青春路绕南三食堂一周，回到蓝色门头前。','CANTEEN LOOP'],
  'ride/dingshan':['鼎山骑行','从南门出发，沿鼎山东路骑到战邮广场。','BIKE RIDE']
}
export const publicLink=route=>site+(route?'#'+route:'')

export function drawInvitation(canvas,photo,route,modules){
  const c=canvas.getContext('2d',{alpha:false})
  canvas.width=1080
  canvas.height=1260
  const [title,description,mode]=routes[route]
  const font='"Segoe UI","Microsoft YaHei UI","Microsoft YaHei","PingFang SC",sans-serif'
  const navy='#112f40',green='#096a63',mist='#f7f8f2',gold='#ffdb8b'
  function text(value,x,y,size,weight,color,align='left',width=Infinity){
    c.fillStyle=color
    c.font=weight+' '+size+'px '+font
    if(Number.isFinite(width)){
      const measured=c.measureText(value).width
      if(measured>width)c.font=weight+' '+Math.floor(size*width/measured)+'px '+font
    }
    c.textAlign=align
    c.fillText(value,x,y)
  }
  function box(x,y,w,h,color){
    c.fillStyle=color
    c.fillRect(x,y,w,h)
  }
  // Center crop only the 3D framebuffer, leaving UI and cursor out of the image.
  const w=photo.width,h=photo.height,cover=Math.max(1080/w,752/h)
  c.drawImage(photo,(1080-cover*w)/2,(752-cover*h)/2,w*cover,h*cover)
  const veil=c.createLinearGradient(0,377,0,752)
  veil.addColorStop(0,'rgba(5,28,42,0)')
  veil.addColorStop(1,'rgba(5,28,42,.88)')
  box(0,377,1080,375,veil)
  box(60,553,58,6,gold)
  text('NJUPT   /   XIANLIN',138,565,27,650,gold)
  text('南邮仙林漫游',55,688,105,750,'white')
  box(0,752,1080,508,mist)
  box(60,818,8,30,green)
  text('3D 校园探索    /    '+mode,86,843,25,650,green)
  text(title,56,948,70,720,navy)
  // Keep a 30 px gutter before even the widest QR quiet zone.
  text(description,60,1012,30,450,'#38545c','left',564)
  text('扫码或长按识别，即可游玩',60,1112,31,650,green)
  box(470,1098,100,3,green)
  c.lineWidth=3
  c.strokeStyle=green
  c.beginPath()
  c.moveTo(558,1087)
  c.lineTo(572,1099)
  c.lineTo(558,1111)
  c.stroke()
  // A full four-module white quiet zone is critical after chat-app rescaling.
  const n=modules.length,step=Math.floor(364/(n+8)),side=step*(n+8)
  const x=1018-side,y=798+Math.floor((362-side)/2)
  box(x,y,side,side,'white')
  for(let row=0;row<n;row++)for(let col=0;col<n;col++)
    if(modules[row][col]==='1')box(x+(4+col)*step,y+(4+row)*step,step,step,navy)
  box(60,1175,960,2,'#cddbd5')
  text(site.slice(8),60,1228,26,500,'#406269')
  text('非官方作品',1020,1228,25,500,'#406269','right')
}

export function setupInvitation(getPhoto,getRoute){
  const el=id=>document.getElementById(id)
  const dialog=el('invitePreview'),save=el('saveInvite'),share=el('sendInvite')
  const trigger=el('makeInvite'),image=el('inviteImage'),note=el('inviteTip')
  let url='',name='',file
  trigger.onclick=()=>{
    trigger.disabled=true
    const route=getRoute(),title=routes[route][0]
    const card=document.createElement('canvas')
    try{
      drawInvitation(card,getPhoto(),route,__SHARE_CODES__[route])
      card.toBlob(blob=>{
        trigger.disabled=false
        if(el('sharing').hidden)return
        if(!blob){el('shareInfo').textContent='邀请卡生成失败，仍可复制分享链接。';return}
        name='南邮仙林漫游-'+title+'.jpg'
        url=URL.createObjectURL(blob)
        image.src=url
        image.alt='南邮仙林漫游邀请卡 · '+title+'，扫码进入游戏'
        note.textContent='可直接扫码，或保存图片转发给朋友。'
        file=new File([blob],name,{type:blob.type})
        share.hidden=!(navigator.share&&navigator.canShare?.({files:[file]}))
        dialog.showModal()
      },'image/jpeg',.96)
    }catch{
      trigger.disabled=false
      el('shareInfo').textContent='邀请卡生成失败，仍可复制分享链接。'
    }
  }
  el('closeInvite').onclick=()=>dialog.close()
  dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
  dialog.onclose=()=>{
    image.removeAttribute('src')
    const last=url
    setTimeout(()=>URL.revokeObjectURL(last),30000)
    file=null
  }
  save.onclick=()=>{
    const link=document.createElement('a')
    link.href=url;link.download=name
    document.body.append(link)
    link.click()
    link.remove()
    note.textContent='已请求保存图片。手机上也可长按图片保存。'
  }
  share.onclick=async()=>{
    try{await navigator.share({files:[file],title:'南邮仙林漫游'})}
    catch(e){if(e.name!=='AbortError')note.textContent='暂时无法直接分享，请先保存图片。'}
  }
}
