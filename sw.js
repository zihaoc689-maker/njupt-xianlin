// Only serve a verified download when the player switches versions or is offline.
// The album, update manifests and other sites on this origin remain untouched.
const site=self.registration.scope
const key=site+'index.html'
const cacheName='njupt-xianlin-verified-v1'
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()))
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||req.mode!=='navigate')return
  const url=new URL(req.url)
  if(![site,key].includes(url.origin+url.pathname))return
  event.respondWith((async()=>{
    const version=url.searchParams.get('v')
    const stored=async()=>caches.match(key,{cacheName}).catch(()=>null)
    if(version){
      const cached=await stored()
      if(cached?.headers.get('X-NJUPT-Version')===version)return cached
    }
    try{return await fetch(req)}catch(error){
      const cached=await stored()
      if(cached&&!version)return cached
      throw error
    }
  })())
})
