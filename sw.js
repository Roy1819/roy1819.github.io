// קודם רשת, כדי לקבל עדכונים; בלי אינטרנט, העותק השמור
const C='madrid-1798298597257',F=["./","manifest.json","icon.png","f0.woff2","f1.woff2","f2.woff2","f3.woff2","f4.woff2","f5.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='madrid-key').map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const saved=()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):undefined));
e.respondWith(new Promise(ok=>{const t=setTimeout(()=>saved().then(r=>r&&ok(r)),3000);
fetch(e.request).then(r=>{clearTimeout(t);if(r.ok){const c=r.clone();caches.open(C).then(x=>x.put(e.request.mode==='navigate'?'./':e.request,c))}ok(r)},()=>{clearTimeout(t);saved().then(r=>ok(r||Response.error()))})}))});
