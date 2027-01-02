/* 有網路先拿新版 (不用瀏覽器暫存)，3 秒內拿不到就用上次存的 */
const C="ride-0.9.14",F=["./","index.html","manifest.webmanifest","icon.png"];
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(f=>new Request(f,{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith("ride-")).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{if(e.request.method!=="GET"||new URL(e.request.url).origin!==location.origin||/\/(dem|desk)\//.test(new URL(e.request.url).pathname))return; /* 地形檔很大，存在網頁自己的資料庫，這裡不再存一份；desk/ 是另一個網頁 */
 e.respondWith((async()=>{const c=await caches.open(C),n=fetch(e.request.url,{cache:"no-cache"}).then(r=>{if(r.ok)c.put(e.request.url,r.clone());return r});n.catch(()=>{});
  try{return await Promise.race([n,new Promise((_,x)=>setTimeout(()=>x(new Error("slow")),3000))])}catch(_){return(await c.match(e.request.url,{ignoreSearch:true}))||n}})())});
