/* 인터넷이 되면 늘 최신 파일을 받고, 안 되면 마지막에 받은 파일을 보여 준다 */
const C='vocab-files';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','words.json','manifest.webmanifest','icon-192.png'])).then(()=>skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET')return;const own=new URL(q.url).origin===location.origin;
  if(!own){e.respondWith(caches.match(q).then(h=>h||fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r})));return}
  e.respondWith(fetch(q.url,{cache:'no-cache',signal:AbortSignal.timeout(8000)}).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q.url,k)))}return r})
    .catch(async()=>{const h=await caches.match(q.url,{ignoreSearch:true});if(!h)return Response.error();const H=new Headers(h.headers);H.set('x-saved','1');return new Response(h.body,{status:h.status,headers:H})}))});
