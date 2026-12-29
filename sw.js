if(self.registration.scope!=="https://maxus00.github.io/laboratorium-gitarzysty/")throw new Error("Nieprawidłowy zakres workera.");
/* Public static assets only. Integrity-checked release; never cache account records or auth traffic. */
const ROOT=new URL(self.registration.scope);
const PREFIX='kq-static:'+ROOT.href+':';
const CACHE=PREFIX+"guitar-v30-guest1";
const FILES={
  "index.html": "8d28d78e822a1e4e4fa7def688b8ae61dcc03d47a686aebbef470073ad58e379",
  "manifest.webmanifest": "19d14356f0ece1e56cf7f3e3f6e6f7b80e8fbc63002223ceb7bd41afc85e43fe",
  "icon-192.png": "f5e35d6c11143d4fc12e3a5c8a41616c8a17884da3d74461cfee6f752b817ded",
  "icon-512.png": "a8e7164a82d130eeec428873a2e4ccb4c76b67f4150a35abe087a1c577e35179",
  "accounts-entry.mjs?v=guitar-v30-guest1": "12a2677a21ebc24942cd3bd054f926094079bf6a02364d2ccff432aba54eba10",
  "accounts-config.mjs?v=guitar-v30-guest1": "665d0f2eacf65a86f8b4140e9a2637b9fa72cd8807db23346f5e745512c3f5c0",
  "accounts-v2.mjs?v=guitar-v30-guest1": "23b230ab50e2314b96a0c084544ee2f6b1c7d382c9966f385aa163e355e0c69e",
  "accounts-v2.css?v=guitar-v30-guest1": "6ab3076999d2fdd34dc78d55510b0f800b946ad8426c89e9cf5bd9f2e2b017c1",
  "vendor/supabase-2.121.0.js?v=guitar-v30-guest1": "4ec3b7e87b1e41c3b11e62ff3a5a066bb8f35cc18a9f06ea97e03ed58952b782",
  "ai-guide.md": "5b5728f78803b78da322d2119f96e311b1f61e2b2ca063f9ae63cfb054fb1904",
  "guitar-ai-import.schema.json": "f5f1624c110f0d67e95441534c460397aff6bf3c5ecf1c7ef4bc1bdd4b945885",
  "guitar-ai-example.json": "eaa1f0251ef887c6760eb1772e93b081360a8eee3f4ec4fe5fb5d3befdaf431a",
  "przenoszenie.html": "92c41fee719da2721578379ce3f23dfaeb6607a53ba15dc5e489d7583795190f",
  "vendor/SUPABASE-LICENSE.txt": "334dd6820e2eaeab2064e7c59001b810566728a28a41a7c1dbf69bbee17d0936"
};
const ASSETS=new Map(Object.entries(FILES).map(([name,hash])=>[new URL(name,ROOT).href,hash]));
const INDEX=new URL('index.html',ROOT).href;
async function verified(url,expected){const response=await fetch(new Request(url,{cache:'reload',credentials:'same-origin',redirect:'error'}));if(!response.ok)throw Error('Asset fetch failed');const bytes=await response.clone().arrayBuffer(),actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(actual!==expected)throw Error('Asset release mismatch');return response;}
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{await Promise.all([...ASSETS].map(async([url,hash])=>cache.put(url,await verified(url,hash))));}catch(error){await caches.delete(CACHE);throw error;}})()));
// v20 and earlier are fully inline; retain existing same-app caches until all
// tabs using the old controller close. No forced reload or skipWaiting.
self.addEventListener('activate',event=>event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||request.headers?.has('range'))return;const url=new URL(request.url);if(url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;const key=request.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL(INDEX).pathname)?INDEX:ASSETS.has(url.href)?url.href:null;if(!key)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(key))||verified(key,ASSETS.get(key));})());});
