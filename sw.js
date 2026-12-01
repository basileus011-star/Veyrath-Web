const CACHE='veyrath-pwa-46529630139';
const SHELL=['./','./index.html','./manifest.webmanifest','./assets/1796033142210.jpg','./assets/1000035656.png','./assets/1796033156062.jpg','./assets/file_00000000d2f88246873d6d789e0c3df8.png','./game/index.html'];
self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys()
    .then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
  const url=new URL(request.url);
  // Large Godot payloads must stream directly to the browser. Caching them can
  // exceed mobile storage quotas and turn a successful download into a failure.
  if(/\\.(wasm|pck)$/i.test(url.pathname)){
    event.respondWith(fetch(request,{cache:'no-store'}));
    return;
  }
  event.respondWith((async()=>{
    const cache=await caches.open(CACHE);
    const cached=await cache.match(request);
    try{
      const response=await fetch(request,{cache:'no-store'});
      if(response.ok&&response.type==='basic'){
        const length=Number(response.headers.get('content-length')||0);
        // Cache only small same-origin assets; cache failure never blocks delivery.
        if(length>0&&length<=2*1024*1024){
          try{await cache.put(request,response.clone());}catch(_){}
        }
      }
      return response;
    }catch(error){
      if(cached)return cached;
      if(request.mode==='navigate')return(await cache.match('./index.html'))||Response.error();
      return Response.error();
    }
  })());
});
