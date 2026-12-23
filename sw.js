const C='fauna-brs-v2',A=['./','index.html','manifest.webmanifest','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fauna-brs-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* abre do celular na hora e busca versão nova em segundo plano */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const rede=fetch(e.request.url,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(u.origin+u.pathname,r.clone());return r});
 e.waitUntil(rede.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(u.origin+u.pathname)).then(r=>r||rede))});
