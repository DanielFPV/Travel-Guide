const CACHE='travel-guide-v45';
const IMG_CACHE='travel-guide-img-v1';
const PAGES=['./','index.html','turkey-egypt.html','japan.html','xinjiang.html','thailand.html','france.html','russia-classic.html','belarus.html','kenya.html','germany.html','gem-audio.html','giza-audio.html','cave-church-audio.html','karnak-audio.html','luxor-temple-audio.html','hatshepsut-audio.html','topkapi-audio.html','dolmabahce-audio.html','audio-guides.html','photo-spots.html','anti-scam.html','manifest.webmanifest','korea.html','vietnam.html','malaysia.html','singapore.html','indonesia.html','uae.html','georgia.html','baikal.html','altai.html','kamchatka.html','italy.html','spain.html','portugal.html','greece.html','switzerland.html','uk.html','netherlands.html','iceland.html','norway.html','croatia.html','murmansk.html','caucasus.html','morocco.html','tanzania.html','south-africa.html','seychelles.html','usa.html','canada.html','mexico.html','peru.html','chile.html','argentina.html','brazil.html','australia.html','new-zealand.html'];
/* 全站图片预缓存：首页卡片/首屏、讲解页每站图、路线图，共63张，打开任意页即后台自动缓存 */
const IMGS=[
'https://danielfpv.github.io/istanbul-egypt-travel-guide/assets/gem-route-map.svg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Sekhmet_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%89gyptiennes_N_4_%3B_A_4_%3B_Salt_n_3821.jpg/960px-Sekhmet_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%89gyptiennes_N_4_%3B_A_4_%3B_Salt_n_3821.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/04/Grand_Egyptian_Museum_2025.jpg/960px-Grand_Egyptian_Museum_2025.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/Inner_facing_of_the_coffin_of_Iqer%2C_wood_-_Museo_Egizio%2C_Turin_S_15744_01_p01.jpg/960px-Inner_facing_of_the_coffin_of_Iqer%2C_wood_-_Museo_Egizio%2C_Turin_S_15744_01_p01.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0b/NarmerPalette_ROM-gamma.jpg/500px-NarmerPalette_ROM-gamma.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/KyotoFushimiInariLarge.jpg/500px-KyotoFushimiInariLarge.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/KyotoFushimiInariLarge.jpg/960px-KyotoFushimiInariLarge.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Grand_Hall_%28Atrium%29.jpg/500px-Grand_Hall_%28Atrium%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Temple_fragment%2C_Grand_Staircase_in_Grand_Egyptian_Museum.jpg/500px-Temple_fragment%2C_Grand_Staircase_in_Grand_Egyptian_Museum.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Brandenburg_Gate_-_Brandenburger_Tor_-_Berlin_-_Germany_-_02.jpg/500px-Brandenburg_Gate_-_Brandenburger_Tor_-_Berlin_-_Germany_-_02.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/Brandenburg_Gate_-_Brandenburger_Tor_-_Berlin_-_Germany_-_02.jpg/960px-Brandenburg_Gate_-_Brandenburger_Tor_-_Berlin_-_Germany_-_02.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/Taharqa%2C_Louvre_Museum.jpg/960px-Taharqa%2C_Louvre_Museum.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Khafre_Enthroned%2C_near-front_view.JPG/960px-Khafre_Enthroned%2C_near-front_view.JPG',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Howard_Carter_and_Arthur_Callender_in_Tutankhamun%27s_tomb.jpg/960px-Howard_Carter_and_Arthur_Callender_in_Tutankhamun%27s_tomb.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tutankhamun_throne_2.jpg/500px-Tutankhamun_throne_2.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Saint_Basil%27s_Cathedral%2C_Red_Square%2C_Moscow%2C_Russia.jpg/500px-Saint_Basil%27s_Cathedral%2C_Red_Square%2C_Moscow%2C_Russia.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Saint_Basil%27s_Cathedral%2C_Red_Square%2C_Moscow%2C_Russia.jpg/960px-Saint_Basil%27s_Cathedral%2C_Red_Square%2C_Moscow%2C_Russia.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Templo_de_Rams%C3%A9s_II%2C_Abu_Simbel%2C_Egipto%2C_2022-04-02%2C_DD_03.jpg/960px-Templo_de_Rams%C3%A9s_II%2C_Abu_Simbel%2C_Egipto%2C_2022-04-02%2C_DD_03.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Head_of_King_Akhenaten%2C_ca._1353-1336_BCE%3B_Grand_Egyptian_Museum%2C_Grand_Staircase.jpg/500px-Head_of_King_Akhenaten%2C_ca._1353-1336_BCE%3B_Grand_Egyptian_Museum%2C_Grand_Staircase.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Grand_Egyptian_Museum.jpg/500px-Grand_Egyptian_Museum.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Columns_at_Hypostyle_hall_of_Karnak_Temple_in_Luxor_Egypt.jpg/960px-Columns_at_Hypostyle_hall_of_Karnak_Temple_in_Luxor_Egypt.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/Egypt.Giza.Sphinx.02.jpg/960px-Egypt.Giza.Sphinx.02.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Blue_Mosque_Courtyard_Dusk_Wikimedia_Commons.jpg/960px-Blue_Mosque_Courtyard_Dusk_Wikimedia_Commons.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Drawing_on_ostracon_fragment_-_Deir_el-Medina_04.jpg/960px-Drawing_on_ostracon_fragment_-_Deir_el-Medina_04.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Barque_Solaire4.JPG/500px-Barque_Solaire4.JPG',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/Seagulls_on_the_Bosphorus_in_Istanbul%2C_Turkey._%2833464371226%29.jpg/960px-Seagulls_on_the_Bosphorus_in_Istanbul%2C_Turkey._%2833464371226%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Elephant%2C_acacia_tree%2C_and_landscape%2C_Northern_Mara%2C_Kenya.jpg/500px-Elephant%2C_acacia_tree%2C_and_landscape%2C_Northern_Mara%2C_Kenya.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Elephant%2C_acacia_tree%2C_and_landscape%2C_Northern_Mara%2C_Kenya.jpg/960px-Elephant%2C_acacia_tree%2C_and_landscape%2C_Northern_Mara%2C_Kenya.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Statue_of_the_god_Bes%2C_Gregorian_Egyptian_Museum%2C_Vatican_Museums.jpg/960px-Statue_of_the_god_Bes%2C_Gregorian_Egyptian_Museum%2C_Vatican_Museums.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Grand_Staircase_in_GEM.jpg/500px-Grand_Staircase_in_GEM.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Hanging_Obelisk_outside_the_Grand_Egyptian_Museum.jpg/500px-Hanging_Obelisk_outside_the_Grand_Egyptian_Museum.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/Replica_of_Tutankhamun%E2%80%99s_gilded_shrines_%282012a_view%29.jpg/960px-Replica_of_Tutankhamun%E2%80%99s_gilded_shrines_%282012a_view%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Tianchi_Lake.jpg/500px-Tianchi_Lake.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Tianchi_Lake.jpg/960px-Tianchi_Lake.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Amun_and_Amunet_Dyad_in_the_court_of_the_6th_pylon_in_Karnak_-_schmuela_-_IMG_7437.jpg/960px-Amun_and_Amunet_Dyad_in_the_court_of_the_6th_pylon_in_Karnak_-_schmuela_-_IMG_7437.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Le_Scribe_accroupi_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_E_3023.jpg/960px-Le_Scribe_accroupi_-_Mus%C3%A9e_du_Louvre_Antiquit%C3%A9s_%C3%A9gyptiennes_E_3023.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Base_of_Great_Pyramid_of_Giza.JPG/960px-Base_of_Great_Pyramid_of_Giza.JPG',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/Canopic_jars_KV55.jpg/960px-Canopic_jars_KV55.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/Grand_Staircase_in_%28GEM%29.jpg/500px-Grand_Staircase_in_%28GEM%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/5_50_64_2f_-_Belarus_National_Library%2C_Minsk_2009_%283901618837%29.jpg/500px-5_50_64_2f_-_Belarus_National_Library%2C_Minsk_2009_%283901618837%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/5_50_64_2f_-_Belarus_National_Library%2C_Minsk_2009_%283901618837%29.jpg/960px-5_50_64_2f_-_Belarus_National_Library%2C_Minsk_2009_%283901618837%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Statue_of_a_Ptolemaic_Queen%2C_perhaps_Cleopatra_VII_MET_DT10854.jpg/960px-Statue_of_a_Ptolemaic_Queen%2C_perhaps_Cleopatra_VII_MET_DT10854.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/500px-All_Gizah_Pyramids.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/960px-All_Gizah_Pyramids.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_30.jpg/500px-Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_30.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_30.jpg/960px-Templo_Wat_Arun%2C_Bangkok%2C_Tailandia%2C_2013-08-22%2C_DD_30.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Hagia_Sophia_%2848985978757%29.jpg/960px-Hagia_Sophia_%2848985978757%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Statue_of_Ramesses_II_at_the_Grand_Egyptian_Museum.jpg/500px-Statue_of_Ramesses_II_at_the_Grand_Egyptian_Museum.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Grand_Staircase_%28GEM%29.jpg/500px-Grand_Staircase_%28GEM%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Galata_Tower%2C_turkey%2C_Istanbul.jpg/960px-Galata_Tower%2C_turkey%2C_Istanbul.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Entrance_Grand_Egyptian_museum.jpg/500px-Entrance_Grand_Egyptian_museum.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Hagia_Sophia_Istanbul_July_2022-2.jpg/960px-Hagia_Sophia_Istanbul_July_2022-2.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Great_Sphinx_%28%D8%A3%D8%A8%D9%88_%D8%A7%D9%84%D9%87%D9%88%D9%84%29.jpg/960px-Great_Sphinx_%28%D8%A3%D8%A8%D9%88_%D8%A7%D9%84%D9%87%D9%88%D9%84%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/BD_Hunefer.jpg/500px-BD_Hunefer.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d8/Chariot_of_Tutankhamun.jpg/960px-Chariot_of_Tutankhamun.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/The_sarcophagus_of_Pharaoh_Tutankhamun_inside_the_Grand_Egyptian_Museum.jpg/960px-The_sarcophagus_of_Pharaoh_Tutankhamun_inside_the_Grand_Egyptian_Museum.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg/500px-Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg/960px-Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Hot_air_balloons_over_the_Valley_of_the_Kings_-_Flickr_-_Mustang_Joe.jpg/960px-Hot_air_balloons_over_the_Valley_of_the_Kings_-_Flickr_-_Mustang_Joe.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Grand_Egyptian_Museum_-_Wooden_model_of_soldiers_%281%29.jpg/960px-Grand_Egyptian_Museum_-_Wooden_model_of_soldiers_%281%29.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Vallei_der_Koningen._Tombe_van_Toetanchamon_Canopenschrijn_De_vier_beschermgodinnen_van_de_schrijn%2C_GDE002120.jpg/500px-Vallei_der_Koningen._Tombe_van_Toetanchamon_Canopenschrijn_De_vier_beschermgodinnen_van_de_schrijn%2C_GDE002120.jpg',
'https://upload.wikimedia.org/wikipedia/commons/2/2a/LuxorTemple2.jpg',
'https://upload.wikimedia.org/wikipedia/commons/2/2d/Tutmask.jpg'];
self.addEventListener('install',e=>{e.waitUntil(Promise.all([
  caches.open(CACHE).then(c=>c.addAll(PAGES)),
  caches.open(IMG_CACHE).then(c=>Promise.allSettled(IMGS.map(u=>c.match(u).then(h=>h||c.add(u)))))
]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==IMG_CACHE&&k.indexOf('gem')<0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  /* 所有图片（任意来源）：缓存优先，首次联网存入，之后直接本地读 */
  if(e.request.destination==='image'||/\.(?:jpg|jpeg|png|webp|gif|svg|avif)$/i.test(u.pathname)){
    e.respondWith(caches.open(IMG_CACHE).then(async cache=>{
      const hit=await cache.match(e.request,{ignoreSearch:true});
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
