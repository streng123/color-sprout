const PREFIX='color-sprout:'+new URL(self.registration.scope).pathname+':';
const CACHE=PREFIX+'2.4.0';
const FILES=['./','./index.html','./style.css','./art.js','./more-art.js','./mega-art.js','./wonder-art.js','./storybook-art.js','./illustrated-art.js','./line-quality.js','./personal-pages.js','./app.js','./backup.js','./manifest.webmanifest','./icon.png'];
FILES.push(...["./illustrated/magic-0.png","./illustrated/magic-1.png","./illustrated/magic-2.png","./illustrated/magic-3.png","./illustrated/animals-0.png","./illustrated/animals-1.png","./illustrated/animals-2.png","./illustrated/animals-3.png","./illustrated/adventure-0.png","./illustrated/adventure-1.png","./illustrated/adventure-2.png","./illustrated/adventure-3.png","./illustrated/whimsy-0.png","./illustrated/whimsy-1.png","./illustrated/whimsy-2.png","./illustrated/whimsy-3.png"]);
const urls=new Set(FILES.map(path=>new URL(path,self.registration.scope).href));
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(path=>new Request(new URL(path,self.registration.scope),{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith(PREFIX)&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
 if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(cache=>cache.match(new URL('./index.html',self.registration.scope)).then(cached=>cached||fetch(e.request))));return}
 const url=new URL(e.request.url);url.search='';url.hash='';
 if(urls.has(url.href))e.respondWith(caches.open(CACHE).then(cache=>cache.match(url.href).then(cached=>cached||fetch(e.request))));
});
