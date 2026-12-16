const CACHE='travel-guide-v1';
const PAGES=['./','index.html','turkey-egypt.html','japan.html','xinjiang.html','thailand.html','france.html','russia-classic.html','belarus.html','kenya.html','germany.html','gem-audio.html','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PAGES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k.indexOf('gem')<0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  if(u.origin!==location.origin){return;} /* GEM 音频等跨源资产走网络/讲解页自身缓存逻辑 */
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
