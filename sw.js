// Rejep sahypasy: internet ýok wagty hem açylmagy üçin
const C='rejep-v71';
const FILES=['./','./index.html','./fonts/amasya-ar.ttf','./fonts/ebg.woff2','./fonts/ebg-ext.woff2','./fonts/ebg-i.woff2','./fonts/ebg-i-ext.woff2','./fonts/corm-700.woff2','./fonts/corm-700-ext.woff2','./manifest.json','./icons/icon-180.png','./icons/icon-192.png','./icons/icon-512.png','./days.json','./masyn.html','./masyn.webmanifest'];
// Hemme faýl täze alynýar; sahypa şu wersiýa däl bolsa (serwer entek köne nusgany berýär) — gurnalmaýar, soň gaýtalanýar
const get=f=>fetch(f,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(f);return r});
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.all(FILES.map(f=>get(f).then(async r=>{
  if((f==='./'||f==='./index.html')&&!(await r.clone().text()).includes('const VER='+C.slice(7)+';'))throw Error('köne sahypa');
  return c.put(f,r)})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
// Internet bar bolsa täze nusga; 3 sekuntda gelmese ýa-da internet ýok bolsa — ýatdaky nusga (täzesi yzyndan ýatda saklanýar)
let slow=0;   // ýaňy-ýakynda haýal bolan bolsa, indiki faýllar üçin garaşylmaýar
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);if(u.origin!==location.origin&&u.hostname!=='evradimahmudiyye.com')return; // hasaplaýjy (GoatCounter) we başgalar — keşsiz
  const own=u.origin===location.origin,key=own?u.origin+u.pathname:e.request; // ýatda bir salga — bir nusga (?t=… aýry saklanmaýar)
  const net=(own?fetch(u.href,{cache:'no-cache'}):fetch(e.request)).then(r=>{ // öz faýllarymyz: her gezek täzelik barlanýar
    if(!r.ok&&r.type!=='opaque')return r;const cp=r.clone();return caches.open(C).then(c=>c.put(key,cp)).then(()=>r,()=>r)});
  const old=()=>caches.open(C).then(c=>c.match(key)).then(r=>r||caches.match(e.request,{ignoreSearch:true})).then(r=>r||(e.request.mode==='navigate'?caches.match('./index.html'):undefined));
  e.waitUntil(net.catch(()=>{}));
  e.respondWith(new Promise((ok,no)=>{
    const t=setTimeout(()=>{slow=Date.now();old().then(r=>r&&ok(r))},Date.now()-slow<20000?300:3000);
    net.then(r=>{clearTimeout(t);ok(r)},x=>{clearTimeout(t);old().then(r=>r?ok(r):no(x),no)})}));
});
