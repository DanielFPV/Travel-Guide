const CACHE='travel-guide-v2';
const IMG_CACHE='travel-guide-img-v1';
const PAGES=['./','index.html','turkey-egypt.html','japan.html','xinjiang.html','thailand.html','france.html','russia-classic.html','belarus.html','kenya.html','germany.html','gem-audio.html','manifest.webmanifest'];
/* 首页首屏/卡片图预缓存（500px 小图），下次打开直接本地读 */
const IMGS=[
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/960px-All_Gizah_Pyramids.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Hagia_Sophia_%2848985978757%29.jpg/960px-Hagia_Sophia_%2848985978757%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/500px-All_Gizah_Pyramids.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/KyotoFushimiInariLarge.jpg/500px-KyotoFushimiInariLarge.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Tianchi_Lake.jpg/500px-Tianchi_Lake.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_30.jpg/500px-Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_30.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg/500px-Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Saint_Basil%27s_Cathedral%2C_Red_Square%2C_Moscow%2C_Russia.jpg/500px-Saint_Basil%27s_Cathedral%2C_Red_Square%2C_Moscow%2C_Russia.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/5_50_64_2f_-_Belarus_National_Library%2C_Minsk_2009_%283901618837%29.jpg/500px-5_50_64_2f_-_Belarus_National_Library%2C_Minsk_2009_%283901618837%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Kenya%2C_Safari_%2832244650638%29.jpg/500px-Kenya%2C_Safari_%2832244650638%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Brandenburg_Gate_-_Brandenburger_Tor_-_Berlin_-_Germany_-_02.jpg/500px-Brandenburg_Gate_-_Brandenburger_Tor_-_Berlin_-_Germany_-_02.jpg'];
self.addEventListener('install',e=>{e.waitUntil(Promise.all([
  caches.open(CACHE).then(c=>c.addAll(PAGES)),
  caches.open(IMG_CACHE).then(c=>Promise.allSettled(IMGS.map(u=>c.add(u))))
]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==IMG_CACHE&&k.indexOf('gem')<0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  /* Wikimedia 图片：缓存优先，命中直接本地读，不再联网 */
  if(u.hostname.endsWith('wikimedia.org')){
    e.respondWith(caches.open(IMG_CACHE).then(async cache=>{
      const hit=await cache.match(e.request);
      if(hit)return hit;
      const r=await fetch(e.request);
      if(r.ok||r.type==='opaque')cache.put(e.request,r.clone());
      return r;
    }));
    return;
  }
  if(u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(cache=>cache.put(e.request,c));return r;}).catch(()=>caches.match(e.request,{ignoreSearch:true})));
});
