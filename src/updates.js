// Only the published project may supply updates. A manifest cannot select a URL.
import {setupInvitation,publicLink,site} from './invitation.js'
export {site}
export const repo='https://github.com/zihaoc689-maker/njupt-xianlin'
const raw='https://raw.githubusercontent.com/zihaoc689-maker/njupt-xianlin/'
const cacheName='njupt-xianlin-verified-v1'
const pref='NJUPT-xianlin-auto-update-v1',delivered='NJUPT-xianlin-delivered-v1'
const maxSize=32*1024*1024
const period=6*60*60*1000
const el=id=>document.getElementById(id)
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function write(key,value){try{localStorage.setItem(key,value)}catch{}}
export function validVersion(v){
  return typeof v==='string'&&/^(0|[1-9]\d{0,6})\.(0|[1-9]\d{0,6})\.(0|[1-9]\d{0,6})$/.test(v)
}
export function newer(a,b){
  if(!validVersion(a)||!validVersion(b))return false
  const x=a.split('.'),y=b.split('.')
  for(let i=0;i<3;i++)if(x[i]!==y[i])return Number(x[i])>Number(y[i])
  return false
}
export function parseManifest(data){
  const m=JSON.parse(new TextDecoder().decode(data))
  if(m?.schema!==1||m.game!=='njupt-xianlin'||!validVersion(m.version)||
    !Number.isSafeInteger(m.bytes)||m.bytes<1024||m.bytes>maxSize||
    typeof m.sha256!=='string'||!/^[a-f0-9]{64}$/.test(m.sha256))throw Error('manifest')
  return m
}
async function fetchBytes(url,limit,parent,onProgress){
  const abort=new AbortController(),cancel=()=>abort.abort()
  const timeout=setTimeout(cancel,onProgress?45000:9000)
  parent.addEventListener('abort',cancel,{once:true})
  try{
    const res=await fetch(url,{cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',signal:abort.signal})
    if(!res.ok||!res.body)throw Error('network')
    const reader=res.body.getReader()
    const data=new Uint8Array(limit)
    let pos=0
    for(;;){
      const {done,value}=await reader.read()
      if(done)break
      if(pos+value.length>limit){cancel();throw Error('integrity')}
      data.set(value,pos)
      pos+=value.length
      onProgress?.(pos/limit)
    }
    return data.subarray(0,pos)
  }finally{
    clearTimeout(timeout)
    parent.removeEventListener('abort',cancel)
  }
}
async function retry(urls,signal,load){
  let reason
  for(const url of urls){
    if(signal.aborted)throw Error('cancel')
    try{return await load(url)}catch(e){
      if(reason?.message!=='integrity')reason=e
    }
  }
  throw reason
}
function latest(signal){
  const name='version.json?check='+Date.now()
  return retry([site+name,raw+'main/'+name],signal,async url=>parseManifest(await fetchBytes(url,4096,signal)))
}
async function fetchGame(m,signal,onProgress){
  if(!globalThis.crypto?.subtle)throw Error('unsupported')
  return retry([site+'index.html?v='+m.version,raw+'v'+m.version+'/index.html'],signal,async url=>{
    onProgress(0)
    const data=await fetchBytes(url,m.bytes,signal,onProgress)
    const header=new TextDecoder().decode(data.subarray(0,1024))
    if(data.length!==m.bytes||!header.includes('<meta name="njupt-version" content="'+m.version+'">'))throw Error('integrity')
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',data))
    if(Array.from(digest,n=>n.toString(16).padStart(2,'0')).join('')!==m.sha256)throw Error('integrity')
    return new Blob([data],{type:'text/html;charset=utf-8'})
  })
}
function save(blob,version){
  const link=document.createElement('a')
  link.href=URL.createObjectURL(blob)
  link.download='NJUPT-Xianlin-v'+version+'.html'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}
function sharePanel(getPhoto){
  let selected=''
  setupInvitation(getPhoto,()=>selected)
  const url=el('shareURL'),info=el('shareInfo'),tip=info.textContent,copy=el('copyURL')
  const buttons=document.querySelectorAll('#sharing [data-start]')
  const route=location.hash.slice(1)
  url.value=site
  url.onclick=()=>url.select()
  for(const b of buttons)b.onclick=()=>{
    for(const item of buttons)item.setAttribute('aria-pressed',item===b)
    selected=b.dataset.start
    url.value=publicLink(selected)
    url.scrollLeft=0
    info.textContent=tip
  }
  for(const b of buttons)if(route&&b.dataset.start===route)b.click()
  copy.onclick=async()=>{
    const value=url.value
    let ok=false
    try{await navigator.clipboard.writeText(value);ok=true}catch{
      url.focus();url.select()
      try{ok=document.execCommand('copy')}catch{}
    }
    if(value===url.value)info.textContent=ok?'链接已复制，可以发给朋友了。':'已选中链接，按 Ctrl+C 或长按复制。'
  }
  el('githubLink').href=repo
  el('releaseLog').href=repo+'/releases'
}

// Scope the optional cache to the official game, never a local file or a fork.
function onSite(){
  return [site,site+'index.html'].includes(location.origin+location.pathname)
}
async function stage(m,blob){
  try{
    if(!onSite()||!navigator.serviceWorker||!window.caches)return false
    const cache=await caches.open(cacheName)
    await cache.put(site+'index.html',new Response(blob,{headers:{
      'Content-Type':blob.type,'X-NJUPT-Version':m.version,'X-Content-Type-Options':'nosniff'
    }}))
    const workers=navigator.serviceWorker
    await workers.register(site+'sw.js',{scope:site})
    // Registration resolves before an installing worker can intercept the
    // next navigation. Don't advertise offline switching during that gap.
    if(!workers.controller)await new Promise(resolve=>{
      function done(){
        clearTimeout(timer)
        workers.removeEventListener('controllerchange',done)
        resolve()
      }
      const timer=setTimeout(done,3500)
      workers.addEventListener('controllerchange',done)
      if(workers.controller)done()
    })
    return workers.controller?.scriptURL===site+'sw.js'
  }catch{return false}
}

export function installUpdates({notify,autostart,getPhoto}){
  sharePanel(getPhoto)
  const current=document.querySelector('meta[name=njupt-version]').content
  const web=onSite(),toggle=el('autoUpdates'),check=el('checkUpdate'),action=el('saveGame')
  const status=el('updateMessage'),progress=el('updateProgress'),policy=el('updatePolicy')
  let enabled=read(pref)!=='off',request=null,lastCheck=0,available=null,ready=null
  el('currentVersion').textContent='v'+current
  if(web&&new URLSearchParams(location.search).get('v')===current){
    history.replaceState(history.state,'',location.pathname+location.hash)
  }
  function render(){
    toggle.setAttribute('aria-checked',enabled)
    toggle.classList.toggle('active',enabled)
    policy.textContent=enabled?(web?'启动时后台检查。新版下载完成后，由你决定何时切换。':
      '启动时检查新版并另存为 HTML。打开下载的新文件即可更新，旧文件会保留。'):
      '已关闭自动更新。仍可手动检查，确认后再下载。'
    check.disabled=action.disabled=!!request
    check.querySelector('span').textContent=request?'检查中…':'检查更新'
    action.querySelector('span').textContent=ready?(web?'切换至新版':'另存新版'):available?'下载新版':'下载离线版'
    for(const id of ['openSettings','openSharing'])el(id).classList.toggle('hasUpdate',!!available)
    if(available){
      const text=ready?'新版已就绪':'有新版本'
      el('openSettings').setAttribute('aria-label','漫游设置，'+text)
      el('openSettings').title='漫游设置  O · '+text
      el('openSharing').setAttribute('aria-label','分享与更新，'+text)
    }
  }
  function message(text,kind=''){
    status.textContent=text
    status.dataset.state=kind
  }
  function saveReady(){
    save(ready,available.version)
    write(delivered,available.sha256)
    message('v'+available.version+' 已请求保存。请打开下载的新文件，若被拦截可点「另存新版」。','ok')
  }
  async function run(mode){
    const auto=mode==='auto'
    if(request||auto&&!enabled)return
    if(navigator.onLine===false){message('当前离线，仍可继续漫游。联网后可检查更新。');return}
    const task=request=new AbortController()
    const {signal}=task
    lastCheck=Date.now()
    render()
    try{
      if(mode!=='save'){
        message('正在检查更新…')
        const m=await latest(signal)
        if(signal.aborted)return
        // Do not let a stale mirror replace a newer, already verified download.
        if(!available||newer(m.version,available.version)){
          if(!newer(m.version,current)){
            message(newer(current,m.version)?'当前版本比公开版更新。':'已是最新版本 · v'+current,'ok')
            return
          }
          available=m
          ready=null
        }
        if(ready){
          message('v'+available.version+' 已就绪，可以'+(web?'切换至新版。':'另存新版。'),'ok')
          return
        }
        if(!enabled||(!web&&read(delivered)===available.sha256)){
          message('发现 v'+available.version+(enabled?'，已请求下载过该版本，可手动再下载。':'，点击「下载新版」即可获取。'),'ok')
          return
        }
      }
      const m=available
      progress.hidden=false
      check.querySelector('span').textContent='下载中…'
      message('正在下载 v'+m.version+' · '+(m.bytes/1048576).toFixed(1)+' MB')
      const file=await fetchGame(m,signal,value=>{progress.value=value})
      if(signal.aborted)return
      if(web){
        const cached=await stage(m,file)
        if(signal.aborted)return
        ready=file
        message('v'+m.version+(cached?' 已下载并校验，切换时会重新载入游戏。':' 已校验，切换时需要联网重新载入。'),'ok')
      }else{
        ready=file
        saveReady()
      }
      if(auto)notify(web?'新版已就绪 · 在设置中切换':'新版已请求下载 · 请打开新文件')
    }catch(e){
      if(signal.aborted)return
      const problem=e.message==='integrity'?'文件校验失败，已丢弃本次下载。':
        e.message==='unsupported'?'浏览器不支持完整性校验，请从更新记录下载。':
        '暂时无法获取更新，请检查网络后重试。'
      message(problem+' 当前版本仍可使用。','error')
    }finally{
      if(request===task){
        request=null
        progress.hidden=true
        render()
      }
    }
  }
  function automatic(force=false){
    if(enabled&&!document.hidden&&(force||Date.now()-lastCheck>=period))run('auto')
  }
  toggle.onclick=()=>{
    enabled=!enabled
    write(pref,enabled?'on':'off')
    if(!enabled&&request){
      request.abort();request=null
      progress.hidden=true
      message('已停止检查和下载。')
    }
    render()
    if(enabled)automatic(true)
  }
  check.onclick=()=>run('manual')
  action.onclick=()=>{
    if(!available){
      const link=document.createElement('a')
      link.href=repo+'/releases/latest/download/NJUPT-Xianlin.html'
      link.rel='noreferrer noopener'
      link.target='_blank'
      document.body.append(link)
      link.click()
      link.remove()
    }else if(!ready)run('save')
    else if(web)location.replace(site+'?v='+available.version+location.hash)
    else saveReady()
  }
  render()
  if(!enabled)message('可随时手动检查更新。')
  if(autostart){
    setTimeout(()=>automatic(),3500)
    setInterval(()=>automatic(),period)
    document.addEventListener('visibilitychange',()=>automatic())
    window.addEventListener('online',()=>automatic(true))
  }
}
