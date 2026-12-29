if(self.registration.scope!=="https://maxus00.github.io/laboratorium-gitarzysty/podglad-30-final/")throw new Error("Nieprawidłowy zakres workera.");
/* Public static assets only. Integrity-checked release; never cache account records or auth traffic. */
const ROOT=new URL(self.registration.scope);
const PREFIX='kq-static:'+ROOT.href+':';
const CACHE=PREFIX+"guitar-v30-final-test1";
const FILES={
  "index.html": "57ae2fb7c0127e8efb7aed6e1a28ac51f2742b2a31507b5ff97b3bc37edab314",
  "manifest.webmanifest": "8b67e3b8f78c3145e41864d3aa3c7221fc9f947f6d9c7396242a7bc084de90e7",
  "icon-192.png": "f5e35d6c11143d4fc12e3a5c8a41616c8a17884da3d74461cfee6f752b817ded",
  "icon-512.png": "a8e7164a82d130eeec428873a2e4ccb4c76b67f4150a35abe087a1c577e35179",
  "accounts-entry.mjs?v=guitar-v30-final-test1": "4c348decb5bd90515ab957e8fb6ff2db6c711f62c4bca47bd31b254585ba6fa1",
  "accounts-config.mjs?v=guitar-v30-final-test1": "05c3c02273a34316c9b90967ee85b3795f992196c2ff58da90fb308c8e737b31",
  "accounts-v2.mjs?v=guitar-v30-final-test1": "23b230ab50e2314b96a0c084544ee2f6b1c7d382c9966f385aa163e355e0c69e",
  "accounts-v2.css?v=guitar-v30-final-test1": "6ab3076999d2fdd34dc78d55510b0f800b946ad8426c89e9cf5bd9f2e2b017c1",
  "ai-guide.md": "c7946d08be432152770d50efd4e41c5258732dc61bfb56286e8eca71fccb1a9c",
  "guitar-ai-import.schema.json": "f5f1624c110f0d67e95441534c460397aff6bf3c5ecf1c7ef4bc1bdd4b945885",
  "guitar-ai-example.json": "eaa1f0251ef887c6760eb1772e93b081360a8eee3f4ec4fe5fb5d3befdaf431a"
};
const ASSETS=new Map(Object.entries(FILES).map(([name,hash])=>[new URL(name,ROOT).href,hash]));
const INDEX=new URL('index.html',ROOT).href;
async function verified(url,expected){const response=await fetch(new Request(url,{cache:'reload',credentials:'same-origin',redirect:'error'}));if(!response.ok)throw Error('Asset fetch failed');const bytes=await response.clone().arrayBuffer(),actual=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)),b=>b.toString(16).padStart(2,'0')).join('');if(actual!==expected)throw Error('Asset release mismatch');return response;}
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);try{await Promise.all([...ASSETS].map(async([url,hash])=>cache.put(url,await verified(url,hash))));}catch(error){await caches.delete(CACHE);throw error;}})()));
// v20 and earlier are fully inline; retain existing same-app caches until all
// tabs using the old controller close. No forced reload or skipWaiting.
self.addEventListener('activate',event=>event.waitUntil((async()=>{await Promise.all((await caches.keys()).filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)));await self.clients.claim();})()));
self.addEventListener('fetch',event=>{const request=event.request;if(request.method!=='GET'||request.headers?.has('range'))return;const url=new URL(request.url);if(url.origin!==ROOT.origin||!url.pathname.startsWith(ROOT.pathname))return;const key=request.mode==='navigate'&&(url.pathname===ROOT.pathname||url.pathname===new URL(INDEX).pathname)?INDEX:ASSETS.has(url.href)?url.href:null;if(!key)return;event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(key))||verified(key,ASSETS.get(key));})());});
