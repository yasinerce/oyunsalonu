/* Yerel dosyalar kurulumda birlikte önbelleğe alınır. */
const SURUM='pota-v1.4.4';
const YEREL=[
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./fonts/fonts.css",
  "./fonts/fonts.css?v=1.4.4",
  "../../game-theme.css",
  "../../game-theme.css?v=menu7",
  "../../game-theme.js",
  "../../game-theme.js?v=menu7",
  "./vendor/matter.min.js",
  "./vendor/matter.min.js?v=1.4.4",
  "./boot.js",
  "./boot.js?v=1.4.4",
  "./dil.js",
  "./dil.js?v=1.4.4",
  "./tablo.js",
  "./tablo.js?v=1.4.4",
  "./gok.js",
  "./gok.js?v=1.4.4",
  "./buzul.js",
  "./buzul.js?v=1.4.4",
  "./game.js",
  "./game.js?theme=salon-1&v=1.4.4",
  "../../hub-bridge.js",
  "../../hub-bridge.js?v=menu7",
  "./fonts/font-0.woff",
  "./fonts/font-1.woff",
  "./fonts/font-2.woff",
  "./fonts/font-3.woff",
  "./fonts/font-4.woff",
  "./fonts/font-5.woff",
  "./icons/icon-512.png",
  "./icons/maskable-512.png"
];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(SURUM);await cache.addAll(YEREL);await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const names=await caches.keys();await Promise.all(names.filter(n=>n.startsWith('pota-')&&n!==SURUM).map(n=>caches.delete(n)));await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  e.respondWith((async()=>{
    const cache=await caches.open(SURUM),hit=await cache.match(e.request);
    if(hit)return hit;
    try{return await fetch(e.request);}catch(error){
      if(e.request.mode==='navigate')return await cache.match('./index.html');
      return Response.error();
    }
  })());
});
