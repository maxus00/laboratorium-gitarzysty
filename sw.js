/* Cache only this app's public static assets. Never store mic or user files. */
const ROOT=new URL(self.registration.scope);
const PREFIX='kq-static:'+ROOT.href+':';
const CACHE=PREFIX+'v22-aad6a97f22e06587';
const NAMES=['index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const ASSETS=NAMES.map(name=>new URL(name,ROOT).href);
const INDEX=ASSETS[0];
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})));
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const keys=await caches.keys();
  await Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const url=new URL(request.url);
 const key=request.mode==='navigate'&&url.origin===ROOT.origin&&(url.pathname===ROOT.pathname||url.pathname===new URL(INDEX).pathname)?INDEX:ASSETS.includes(url.href)?url.href:null;
 if(!key)return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  return (await cache.match(key))||fetch(request);
 })());
});
