const CACHE='badchanus-v2';
self.addEventListener('install', e=>{ self.skipWaiting(); });
self.addEventListener('activate', e=>{ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', e=>{
  const req=e.request;
  if(req.method!=='GET') return;
  if(req.url.includes('.mp3')){
    e.respondWith(caches.open(CACHE).then(async c=>{
      const hit=await c.match(req); if(hit) return hit;
      const res=await fetch(req); if(res.ok) c.put(req,res.clone()); return res;
    }).catch(()=>fetch(req)));
    return;
  }
  e.respondWith(fetch(req).then(res=>{ const copy=res.clone(); caches.open(CACHE).then(c=>c.put(req,copy)); return res; }).catch(()=>caches.match(req)));
});
