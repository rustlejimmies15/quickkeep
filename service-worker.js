const CACHE='quickkeep-v3-24-shell';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./webllm-runtime.js'];
self.addEventListener('install',event=>{event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(ASSETS)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{const names=await caches.keys();await Promise.all(names.filter(n=>n.startsWith('quickkeep-v3-')&&n!==CACHE).map(n=>caches.delete(n)));await self.clients.claim()})())});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;
// Cache-first app shell: offline loads work even after a browser restart.
if(req.mode==='navigate'){event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match('./index.html');if(cached)return cached;try{return await fetch(req)}catch{return Response.error()}})());return}
if(ASSETS.some(path=>new URL(path,self.registration.scope).pathname===url.pathname)){event.respondWith((async()=>{const cache=await caches.open(CACHE);const cached=await cache.match(req);if(cached)return cached;const res=await fetch(req);if(res.ok)await cache.put(req,res.clone());return res})());}
});
