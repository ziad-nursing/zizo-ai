const C='zizo-v33',F=['./','index.html','version.json','style.css','app.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('install',e=>e.waitUntil(caches.open('zizo-cdn').then(c=>Promise.allSettled(['https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js','https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js'].map(u=>c.add(u))))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='zizo-cdn').map(x=>caches.delete(x)))).then(()=>self.clients.claim()).then(()=>self.clients.matchAll({type:'window'})).then(cs=>cs.forEach(c=>{try{c.navigate(c.url)}catch(e){}}))));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
if(e.request.method==='GET'&&u.hostname==='cdn.jsdelivr.net'){e.respondWith(caches.open('zizo-cdn').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(x=>{if(x.ok)c.put(e.request,x.clone());return x;}))));return;}
if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(()=>caches.match(e.request)));});
