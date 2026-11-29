const CACHE='veyrath-pwa-2026-11-29-3';
const SHELL=['./','./index.html','./manifest.webmanifest','./assets/veyrath-icon.svg','./game/index.icon.png','./game/index.apple-touch-icon.png','./assets/icons/icon-192.png','./assets/icons/icon-512.png'];
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET'||new URL(request.url).origin!==self.location.origin)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  const cached=await cache.match(request);
  if(cached)return cached;
  try{
   const response=await fetch(request);
   if(response.ok&&response.type==='basic'){
    const url=new URL(request.url);
    if(url.pathname.includes('/game/')||SHELL.some(path=>url.pathname.endsWith(path.replace('./','/')))){
     await cache.put(request,response.clone());
    }
   }
   return response;
  }catch(error){
   if(request.mode==='navigate')return (await cache.match('./index.html'))||Response.error();
   return Response.error();
  }
 })());
});