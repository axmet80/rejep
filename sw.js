// Rejep sahypasy: internet ýok wagty hem açylmagy üçin
const C='rejep-v47';
const FILES=['./','./index.html','./fonts/scheherazade-ar.woff2','./fonts/ebg.woff2','./fonts/ebg-ext.woff2','./fonts/ebg-i.woff2','./fonts/ebg-i-ext.woff2','./fonts/corm-700.woff2','./fonts/corm-700-ext.woff2','./manifest.json','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png','./days.json','./masyn.html','./masyn.webmanifest','https://evradimahmudiyye.com/assets/fonts/ShaikhHamdullahMushaf.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Internet bar bolsa täze nusga, ýok bolsa ýatdaky nusga
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin&&u.hostname!=='evradimahmudiyye.com')return; // hasaplaýjy (GoatCounter) we başgalar — keşsiz
  const net=u.origin===location.origin?fetch(u.href,{cache:'no-cache'}):fetch(e.request); // öz faýllarymyz: her gezek täzelik barlanýar
  e.respondWith(net.then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
