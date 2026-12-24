/* Yerel dosyalar kurulumda birlikte önbelleğe alınır. */
const SURUM='pota-v1.5.1';
const YEREL=[
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./fonts/fonts.css",
  "./fonts/fonts.css?v=1.5.1",
  "../../game-theme.css",
  "../../game-theme.css?v=menu25",
  "../../game-theme.js",
  "../../game-theme.js?v=menu25",
  "./vendor/matter.min.js",
  "./vendor/matter.min.js?v=1.5.1",
  "./boot.js",
  "./boot.js?v=1.5.1",
  "./dil.js",
  "./dil.js?v=1.5.1",
  "./tablo.js",
  "./tablo.js?v=1.5.1",
  "./gok.js",
  "./gok.js?v=1.5.1",
  "./buzul.js",
  "./buzul.js?v=1.5.1",
  "./game.js",
  "./game.js?theme=salon-1&v=1.5.1",
  "../../hub-bridge.js",
  "../../hub-bridge.js?v=menu25",
  "./fonts/font-0.woff",
  "./fonts/font-1.woff",
  "./fonts/font-2.woff",
  "./fonts/font-3.woff",
  "./fonts/font-4.woff",
  "./fonts/font-5.woff",
  "./icons/icon-512.png",
  "./icons/maskable-512.png"
];
/* Güncelleme stratejisi (1.4.5):
   • Sayfa (HTML) önce ağdan istenir, tarayıcı önbelleği atlanır. Böylece her
     açılışta en yeni index.html gelir ve doğru ?v= sürümlü betikleri ister.
     Ağ yoksa önbellekteki sayfa açılır (çevrimdışı oyun).
   • Betik, yazı tipi, görsel gibi dosyalar önce önbellekten gelir. Adresleri
     ?v=<sürüm> taşıdığı için yeni sürüm yeni adres demektir, eskisi karışmaz.
   • Kurulumda dosyalar tarayıcı önbelleği atlanarak (cache:'reload') indirilir.
     Eskiden yeni sürümün önbelleği tarayıcının 10 dakikalık eski kopyasıyla
     dolabiliyordu; eski sayfa + yeni betik karışıp oyun açılmıyordu.
   • Rekorlar ve ayarlar localStorage'da; bu dosya onlara hiç dokunmaz.     */
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(SURUM);
  await cache.addAll(YEREL.map(u=>new Request(u,{cache:'reload'})));
  await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const names=await caches.keys();await Promise.all(names.filter(n=>n.startsWith('pota-')&&n!==SURUM).map(n=>caches.delete(n)));await self.clients.claim();
})()));
const sayfaMi=r=>r.mode==='navigate'||r.destination==='document'||/\.html$|\/$/.test(new URL(r.url).pathname);
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
  if(sayfaMi(e.request)){
    e.respondWith((async()=>{
      try{
        const y=await fetch(e.request,{cache:'no-cache'});
        if(y.ok){const c=await caches.open(SURUM);c.put('./index.html',y.clone());}
        return y;
      }catch(error){
        const c=await caches.open(SURUM);
        return (await c.match(e.request,{ignoreSearch:true}))||(await c.match('./index.html'))||Response.error();
      }
    })());
    return;
  }
  e.respondWith((async()=>{
    const cache=await caches.open(SURUM),hit=await cache.match(e.request);
    if(hit)return hit;
    try{return await fetch(e.request);}catch(error){return Response.error();}
  })());
});
