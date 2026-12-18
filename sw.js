const V='myplan-v6';const FILES=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
  const nav=e.request.mode==='navigate'||/\/(index\.html)?$/.test(new URL(e.request.url).pathname);
  e.respondWith(fetch(e.request,nav?{cache:'no-cache'}:undefined).then(r=>{if(r.ok&&(new URL(e.request.url).origin===location.origin||/jsdelivr|fonts\.(gstatic|googleapis)/.test(e.request.url))){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r}).catch(()=>caches.match(e.request).then(m=>m||(e.request.mode==='navigate'?caches.match('./index.html'):undefined))))});
