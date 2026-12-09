// Rejep sahypasy: internet ýok wagty hem açylmagy üçin
const C='rejep-v7';
const FILES=['./','./index.html','./fonts/scheherazade-ar.woff2','./manifest.json','./days.json','https://evradimahmudiyye.com/assets/fonts/ShaikhHamdullahMushaf.ttf'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Internet bar bolsa täze nusga, ýok bolsa ýatdaky nusga
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r})
    .catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('./index.html'))));
});
