const CACHE='zain-v1';
const FILES=['./','index.html','admin.html','curriculum.json','manifest.json','icon.png','icon-192.png','assets/zain-front.png','assets/zain-right.png','assets/zain-back.png','assets/zain-left.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>Promise.allSettled(FILES.map(f=>c.add(f)))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// الشبكة أولاً عشان التعديلات تظهر، والنسخة المحفوظة لما النت يقطع
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
 e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const copy=r.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
