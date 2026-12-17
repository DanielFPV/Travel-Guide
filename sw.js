const CACHE='travel-guide-v54';
const AUDIO_CACHE='travel-audio-v1'; /* 讲解+背景音乐持久共用缓存：31首音乐全站只存一份，SW升版不清除 */
const IMG_CACHE='travel-guide-img-v1';
const PAGES=['./','index.html','turkey-egypt.html','japan.html','xinjiang.html','thailand.html','france.html','russia-classic.html','belarus.html','kenya.html','germany.html','gem-audio.html','giza-audio.html','cave-church-audio.html','karnak-audio.html','luxor-temple-audio.html','hatshepsut-audio.html','topkapi-audio.html','dolmabahce-audio.html','audio-guides.html','photo-spots.html','anti-scam.html','manifest.webmanifest','korea.html','vietnam.html','malaysia.html','singapore.html','indonesia.html','uae.html','georgia.html','baikal.html','altai.html','kamchatka.html','italy.html','spain.html','portugal.html','greece.html','switzerland.html','uk.html','netherlands.html','iceland.html','norway.html','croatia.html','murmansk.html','caucasus.html','morocco.html','tanzania.html','south-africa.html','seychelles.html','usa.html','canada.html','mexico.html','peru.html','chile.html','argentina.html','brazil.html','australia.html','new-zealand.html'];
/* 全站图片预缓存：首页卡片/首屏、讲解页每站图、路线图，共63张，打开任意页即后台自动缓存 */
const IMGS=[
'https://scenenow.com/Content/editor_api/images/IMG_7366-2d56d9d1-baf3-4acf-b33d-c90f566f5eca.JPG',
'https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/All_Gizah_Pyramids.jpg/960px-All_Gizah_Pyramids.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Menkaures_Pyramid_Giza_Egypt.jpg/960px-Menkaures_Pyramid_Giza_Egypt.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Kheops-Pyramid.jpg/960px-Kheops-Pyramid.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Pyramid_of_Khafre_%2832358840395%29.jpg/960px-Pyramid_of_Khafre_%2832358840395%29.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/9/91/The_Sphinx_and_Pyramid_of_Khafre.jpg/960px-The_Sphinx_and_Pyramid_of_Khafre.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c0/Sphinx_and_the_Great_Pyramid_of_Giza_panorama.jpg/960px-Sphinx_and_the_Great_Pyramid_of_Giza_panorama.jpg',
'https://www.egypttoursplus.com/wp-content/uploads/2025/07/Beautiful-unique-and-historical-cave-catholic-church-Saint-Simon-the-Tanner-as-tourist-landmark-in-Mokattam-Cairo.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/DSC01535-1-4_EE_2_-Deer_Samaan_El_kharaz_-_Mokattam_-_Sherif_Louis.jpg/960px-DSC01535-1-4_EE_2_-Deer_Samaan_El_kharaz_-_Mokattam_-_Sherif_Louis.jpg',
'https://upload.wikimedia.org/wikipedia/commons/c/c8/CairoMuqattamRockChurchCarving.jpg',
'https://upload.wikimedia.org/wikipedia/commons/e/e8/St._Simon_the_Tanner%27s_Hall.JPG',
'https://travelsinegypt.com/wp-content/uploads/2023/04/unnamed-3-1.jpg',
'https://upload.wikimedia.org/wikipedia/commons/8/81/CairoMuqattamRockCarving.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Karnak_Tempel_Dromos_14.JPG/960px-Karnak_Tempel_Dromos_14.JPG',
'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Karnak_Tempel_26.jpg/960px-Karnak_Tempel_26.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Karnak_Tempel_Vorhof_05.jpg/960px-Karnak_Tempel_Vorhof_05.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/Columns_of_the_Temple_of_Karnak_civilization_of_the_Pharaohs.jpg/960px-Columns_of_the_Temple_of_Karnak_civilization_of_the_Pharaohs.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Karnak_temple_12.jpg/960px-Karnak_temple_12.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Karnak_temple_complex_9.JPG/960px-Karnak_temple_complex_9.JPG',
'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8c/Statue_of_Thutmose_III_at_the_Akh-menu_in_Karnak.jpg/960px-Statue_of_Thutmose_III_at_the_Akh-menu_in_Karnak.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/0/09/Lago_sagrado_de_Karnak%2C_Egipto._Marzo_de_2008.jpg/960px-Lago_sagrado_de_Karnak%2C_Egipto._Marzo_de_2008.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Karnak_Khonsu_Temple_R01.jpg/960px-Karnak_Khonsu_Temple_R01.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/KarnakOpenAirChapels.jpg/960px-KarnakOpenAirChapels.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Avenue_of_the_Sphinxes%2C_Luxor_Temple%2C_Luxor%2C_LG%2C_EGY_%2848009672651%29.jpg/960px-Avenue_of_the_Sphinxes%2C_Luxor_Temple%2C_Luxor%2C_LG%2C_EGY_%2848009672651%29.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Pylons_and_obelisk_Luxor_temple.JPG/960px-Pylons_and_obelisk_Luxor_temple.JPG',
'https://atlasislamica.com/wp-content/uploads/1626px-Luxor_Temple_14075124758.jpg',
'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Luxor_Temple_R07.jpg/960px-Luxor_Temple_R07.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/The_double_row_of_columns_with_papyrus_bundle_capitals_-_The_Court_of_Amonhotep_III_-_Luxor_Temple_%2814075179947%29.jpg/960px-The_double_row_of_columns_with_papyrus_bundle_capitals_-_The_Court_of_Amonhotep_III_-_Luxor_Temple_%2814075179947%29.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Louxor_Amon_Ra_Alexandre.jpg/960px-Louxor_Amon_Ra_Alexandre.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Luxor-Tempel_Hof_Ramses_II._07.jpg/960px-Luxor-Tempel_Hof_Ramses_II._07.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Templo_funerario_de_Hatshepsut%2C_Luxor%2C_Egipto%2C_2022-04-03%2C_DD_13.jpg/960px-Templo_funerario_de_Hatshepsut%2C_Luxor%2C_Egipto%2C_2022-04-03%2C_DD_13.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Temple_of_Hatshepsut_2%2C_Deir_el-Bahari%2C_Luxor%2C_Egypt.jpg/960px-Temple_of_Hatshepsut_2%2C_Deir_el-Bahari%2C_Luxor%2C_Egypt.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Relief_of_Hatshepsut%27s_expedition_to_the_Land_of_Punt_by_%CE%A3%CF%84%CE%B1%CF%8D%CF%81%CE%BF%CF%82.jpg/960px-Relief_of_Hatshepsut%27s_expedition_to_the_Land_of_Punt_by_%CE%A3%CF%84%CE%B1%CF%8D%CF%81%CE%BF%CF%82.jpg',
'https://www.worldhistory.org/img/c/p/2400x1254/6885.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Hathor_Chapel%2C_Mortuary_Temple_of_Hatshepsut%2C_Luxor%2C_LG%2C_EGY_%2848010573448%29.jpg/960px-Hathor_Chapel%2C_Mortuary_Temple_of_Hatshepsut%2C_Luxor%2C_LG%2C_EGY_%2848010573448%29.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Anubis_Chapel%2C_Mortuary_Temple_of_Hatshepsut%2C_Luxor%2C_LG%2C_EGY_%2848010599421%29_%28Thoth_and_Amun%29.jpg/960px-Anubis_Chapel%2C_Mortuary_Temple_of_Hatshepsut%2C_Luxor%2C_LG%2C_EGY_%2848010599421%29_%28Thoth_and_Amun%29.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Temple_of_Hatshepsut%2C_Osirian_statues%2C_Luxor%2C_Egypt.jpg/960px-Temple_of_Hatshepsut%2C_Osirian_statues%2C_Luxor%2C_Egypt.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Totentempel_Hatschepsut_Heiligtum_Amun-Re_Barkenhalle_02.jpg/960px-Totentempel_Hatschepsut_Heiligtum_Amun-Re_Barkenhalle_02.jpg',
'https://commons.wikimedia.org/wiki/Special:FilePath/Bab-%C4%B1%20H%C3%BCmayun%20%281%29.jpg?width=960',
'https://commons.wikimedia.org/wiki/Special:FilePath/Istanbul_asv2020-02_img14_Topkap%C4%B1_Palace.jpg?width=960',
'https://commons.wikimedia.org/wiki/Special:FilePath/Sultan%27s_Throne,_Imperial_Hall,_Topkap%C4%B1_Palace_Harem.jpg?width=960',
'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Exterior_of_the_Imperial_Council_%28Topkap%C4%B1_Palace%29-.jpg/960px-Exterior_of_the_Imperial_Council_%28Topkap%C4%B1_Palace%29-.jpg',
'https://commons.wikimedia.org/wiki/Special:FilePath/Palace_kitchens_Topkapi_2007_004.jpg?width=960',
'https://commons.wikimedia.org/wiki/Special:FilePath/Istanbul.Topkapi036.jpg?width=960',
'https://commons.wikimedia.org/wiki/Special:FilePath/Topkap%C4%B1_Dagger.jpg?width=960',
'https://commons.wikimedia.org/wiki/Special:FilePath/Chamber_of_the_Holy_Mantle_-_Hirka-i_Sa%C3%A2det_Dairesi.jpg?width=960',
'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Baghdad_Kiosk_Topkapi_Palace_DSCF2356.jpg/960px-Baghdad_Kiosk_Topkapi_Palace_DSCF2356.jpg',
'https://commons.wikimedia.org/wiki/Special:FilePath/Hagia_Irene,_built_in_the_4th_century_at_the_place_where_the_old_church_of_the_bishop_of_Byzantium_stood_before_the_refoundation_of_Constantine_the_Great,_destroyed_by_fire_in_532_AD_and_then_rebuilt,_Istanbul_(39758849555).jpg?width=960',
'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/20180114_Dolmabahce_6891_%2826273261388%29.jpg/960px-20180114_Dolmabahce_6891_%2826273261388%29.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Turkey_%2868739603%29.jpeg/960px-Turkey_%2868739603%29.jpeg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Ambassador_Hall_Dolmabahce_March_2008panodd_retouched.jpg/960px-Ambassador_Hall_Dolmabahce_March_2008panodd_retouched.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Dolmabah%C3%A7e_Palace_-_The_Giant_Chandelier_in_the_Ceremonial_Hall%2C_Istanbul_%282275183315%29.jpg/960px-Dolmabah%C3%A7e_Palace_-_The_Giant_Chandelier_in_the_Ceremonial_Hall%2C_Istanbul_%282275183315%29.jpg',
'https://www.mammaliturchi.org/wp-content/uploads/2025/01/512px-Bedroom_Valide_Sultan_Dolmabahce_March_2008pano.jpg',
'https://dolmabahcepalace.com.tr/wp-content/uploads/2025/09/71-Room-1024x443.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/National_Palaces_Painting_Museum.jpg/960px-National_Palaces_Painting_Museum.jpg',
'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Gate_of_Dolmabah%C3%A7e_Palace%2C_Istanbul%2C_Turkey_001.jpg/960px-Gate_of_Dolmabah%C3%A7e_Palace%2C_Istanbul%2C_Turkey_001.jpg',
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
function isAudioData(u){return /\/(?:assets\/audio-data|assets\/gem-audio-data|assets\/gem-bgm-data)\/[^/]+\.js$/.test(u.pathname);}
function audioKey(raw){const u=new URL(raw);u.searchParams.delete('r');if(u.pathname.indexOf('/gem-bgm-data/')>=0&&!u.searchParams.get('v'))u.searchParams.set('v','2');return u.href;}
async function migrateAudio(){try{const target=await caches.open(AUDIO_CACHE);for(const name of await caches.keys()){if(name===AUDIO_CACHE)continue;const c=await caches.open(name);for(const req of await c.keys()){const u=new URL(req.url);if(!isAudioData(u))continue;const key=audioKey(req.url);if(await target.match(key))continue;const res=await c.match(req);if(res)await target.put(key,res);}}}catch(e){}}
self.addEventListener('install',e=>{e.waitUntil(Promise.all([
  caches.open(CACHE).then(c=>c.addAll(PAGES)),
  caches.open(IMG_CACHE).then(c=>Promise.allSettled(IMGS.map(u=>c.match(u).then(h=>h||c.add(u)))))
]).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(migrateAudio().then(()=>caches.keys()).then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!==IMG_CACHE&&k!==AUDIO_CACHE&&k.indexOf('gem')<0).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET')return;
  /* 讲解与背景音乐：全站共用一份持久缓存，缓存优先；同一首音乐无论哪个讲解页用都只存一份、直接本地读，不重复下载 */
  if(isAudioData(u)){
    e.respondWith(caches.open(AUDIO_CACHE).then(async cache=>{
      const key=audioKey(e.request.url);
      const hit=await cache.match(key);
      if(hit)return hit;
      const r=await fetch(e.request);
      if(r.ok)cache.put(key,r.clone());
      return r;
    }));
    return;
  }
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
