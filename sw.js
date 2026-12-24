/* 有網路先拿新版 (不用瀏覽器暫存)，3 秒內拿不到就用上次存的 */
const C="ride-0.6.3",F=["./","index.html","manifest.webmanifest","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("ride-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),n=fetch(e.request.url,{cache:"no-cache"}).then(r=>{if(r.ok)c.put(e.request.url,r.clone());return r});n.catch(()=>{});
  try{return await Promise.race([n,new Promise((_,x)=>setTimeout(()=>x(new Error("slow")),3000))])}catch(_){return(await c.match(e.request.url,{ignoreSearch:true}))||n}})())});
