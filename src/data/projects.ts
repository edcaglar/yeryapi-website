export type ProjectCategory =
  | "HES Projeleri"
  | "Karayolu Projeleri"
  | "İmar Planına Esas Raporlar"
  | "TEİAŞ Projeleri"
  | "Diğer Projeler";

export type Project = {
  id: string;
  title: string;
  category: ProjectCategory;
  serviceTags: string[];
  institutionTags?: string[];
  featured?: boolean;
};

export type ReferenceCompany = {
  name: string;
};

export const projectCategories: ProjectCategory[] = [
  "HES Projeleri",
  "Karayolu Projeleri",
  "İmar Planına Esas Raporlar",
  "TEİAŞ Projeleri",
  "Diğer Projeler",
];

export const projects: Project[] = [
  {
    id: "denizli-hes-muhendislik-jeoloji-raporu",
    title: "Denizli HES Projesi Mühendislik Jeoloji Raporu Hazırlanması",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Mühendislik Jeolojisi"],
  },
  {
    id: "baskoy-enerji-kuzey-1-2-regulatoru-hes",
    title: "Başköy Enerji Kuzey I-II Regülatörü ve HES Projesi",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
    featured: true,
  },
  {
    id: "buyuk-duz-hes-jeoteknik-calismalar",
    title: "Büyük Düz HES Jeoteknik Çalışmalar",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "kuzey-1-2-regulatoru-hes",
    title: "Kuzey I-II Regülatörü ve HES Projesi",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "giresun-alucra-moran-1-2-3-hes-muhendislik-jeoloji-raporu",
    title:
      "Giresun Alucra Moran 1-2-3 HES Projesi Mühendislik Jeoloji Raporu Hazırlanması",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Mühendislik Jeolojisi"],
  },
  {
    id: "selimiye-hes",
    title: "Selimiye HES",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "giresun-guce-hes",
    title: "Giresun Güce HES Projesi",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "buyuk-sofulu-hes-regulatoru",
    title: "Büyük Sofulu HES ve Regülatörü Projesi",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "erzurum-yeni-hayat-hes-muhendislik-jeolojisi",
    title: "Erzurum Yeni Hayat HES Mühendislik Jeolojisi Çalışması",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Mühendislik Jeolojisi"],
  },
  {
    id: "kovanlik-regulatoru-hes-jeoteknik-etut",
    title: "Kovanlık Regülatörü ve HES Projesi Jeoteknik Etüt Raporu",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "oskara-hes-regulatoru",
    title: "Oskara HES ve Regülatörü Projesi",
    category: "HES Projeleri",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "ordu-topcam-ulubey-gurgentepe-golkoy-karayolu",
    title: "Ordu Topçam Ayrımı Ulubey-Gürgentepe-Gölköy Karayolu Projesi",
    category: "Karayolu Projeleri",
    serviceTags: ["Karayolu Projeleri", "Zemin Etüdü"],
  },
  {
    id: "unye-fatsa-akkus-niksar-karayolu",
    title: "Ünye-Fatsa Ayrımı - Akkuş-Niksar Ayrımı Karayolu Projesi",
    category: "Karayolu Projeleri",
    serviceTags: ["Karayolu Projeleri", "Zemin Etüdü"],
  },
  {
    id: "tokat-sivas-cevreyolu",
    title: "Tokat-Sivas Çevreyolu Projesi",
    category: "Karayolu Projeleri",
    serviceTags: ["Karayolu Projeleri", "Zemin Etüdü"],
    featured: true,
  },
  {
    id: "karayollari-sivas-27-bolge-giresun-alucra-sivas",
    title:
      "Karayolları Sivas 27. Bölge Müdürlüğü Giresun Alucra-Sivas Karayolu Projesi",
    category: "Karayolu Projeleri",
    serviceTags: ["Karayolu Projeleri", "Zemin Etüdü"],
  },
  {
    id: "kutahya-tuncbilek-iller-bankasi-imar-planina-esas",
    title:
      "Kütahya-Tunçbilek İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "nevsehir-avanos-cavusin-iller-bankasi-imar-planina-esas",
    title:
      "Nevşehir-Avanos-Çavuşin İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "nigde-camardi-iller-bankasi-imar-planina-esas",
    title:
      "Niğde-Çamardı İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "artvin-murgul-iller-bankasi-imar-planina-esas",
    title:
      "Artvin-Murgul İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "rize-camlihemsin-kackar-milli-park-koruma-imar",
    title:
      "Rize Çamlıhemşin Kaçkar Milli Parkı Koruma İmar Planına Esas Jeolojik-Jeoteknik Etüdü Projesi",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    featured: true,
  },
  {
    id: "rize-camlihemsin-imar-planina-esas",
    title:
      "Rize-Çamlıhemşin İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "gumushane-ozkurtun-iller-bankasi-imar-planina-esas",
    title:
      "Gümüşhane-Özkürtün İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "ordu-selimiye-hes-imar-planina-esas-jeoteknik",
    title:
      "Ordu Selimiye HES Projesine Ait İmar Planına Esas Jeolojik-Jeoteknik Etüt Projesi ve Mühendislik Jeolojisi Raporu",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Mühendislik Jeolojisi"],
  },
  {
    id: "ordu-fatsa-gaga-golu-koruma-imar",
    title:
      "Ordu Fatsa Gaga Gölü’nü Koruma Amaçlı İmar Planına Esas Jeolojik-Jeoteknik Etüdü Projesi",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "ordu-turnasuyu-hes-imar-planina-esas",
    title:
      "Ordu Turnasuyu HES Projesine Ait İmar Planına Esas Jeolojik-Jeoteknik Etüt Projesi ve Mühendislik Jeolojisi Raporu Hazırlanması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Mühendislik Jeolojisi"],
  },
  {
    id: "ordu-yalikoy-bolaman-iller-bankasi-imar-planina-esas",
    title:
      "Ordu Yalıköy-Bolaman İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "unye-yuceler-imar-planina-esas",
    title: "Ünye-Yüceler İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "ordu-eskipazar-kamyon-tir-garaji-imar-planina-esas",
    title:
      "Ordu-Eskipazar Kamyon-Tır Garajı İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "giresun-espiye-iller-bankasi-imar-planina-esas",
    title:
      "Giresun-Espiye İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "giresun-bulancak-iller-bankasi-imar-planina-esas",
    title:
      "Giresun-Bulancak İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "giresun-uctepe-iller-bankasi-imar-planina-esas",
    title:
      "Giresun-Üçtepe İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
    institutionTags: ["İller Bankası"],
  },
  {
    id: "giresun-merkez-cavusoglu-konutsuz-kentsel-imar-etut",
    title:
      "Giresun Merkez Çavuşoğlu Mah. Konut Dışı Kentsel Çalışma Alanı İçin İmar Planına Esas Jeolojik-Jeoteknik Etüt Raporu",
    category: "İmar Planına Esas Raporlar",
    serviceTags: ["İmar Planına Esas Rapor", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "teias-diyarbakir-bismil-batman",
    title:
      "TEİAŞ Diyarbakır-Bismil-Batman Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-van-ercis",
    title: "TEİAŞ Van-Erciş Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-erzurum-ardahan-olur",
    title:
      "TEİAŞ Erzurum-Ardahan-Olur Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-izmir-bergama",
    title: "TEİAŞ İzmir-Bergama Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-amasya-merzifon",
    title: "TEİAŞ Amasya-Merzifon Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-rize-ikizdere",
    title: "TEİAŞ Rize-İkizdere Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-kars-igdir",
    title: "TEİAŞ Kars-Iğdır Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-kars-susuz",
    title: "TEİAŞ Kars-Susuz Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-kastamonu-tosya",
    title: "TEİAŞ Kastamonu-Tosya Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-konya-kuzey",
    title: "TEİAŞ Konya-Kuzey Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-bandirma-gemlik",
    title: "TEİAŞ Bandırma-Gemlik Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-bergama-ayvalik",
    title: "TEİAŞ Bergama-Ayvalık Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-horasan-kars",
    title: "TEİAŞ Horasan-Kars Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-istanbul-alibeykoy",
    title:
      "TEİAŞ İstanbul-Alibeyköy Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-bursa-dogu-380-tm",
    title: "TEİAŞ Bursa-Doğu 380 TM Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-tirebolu-giresun-ordu",
    title: "TEİAŞ Tirebolu-Giresun-Ordu Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
    featured: true,
  },
  {
    id: "teias-altinordu-h-565",
    title: "TEİAŞ Altınordu H-565 Elektrik İletim Hattı Zemin Etüdü Projesi",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-edirne-bolge-tm-imar",
    title: "TEİAŞ Edirne Bölge TM Zemin Etüdü İmar Çalışması",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-isparta-bolge-tm-imar",
    title: "TEİAŞ Isparta Bölge TM Zemin Etüdü İmar Çalışması",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-denizli-bolge-tm-imar",
    title: "TEİAŞ Denizli Bölge TM Zemin Etüdü İmar Çalışması",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "teias-elazig-bolge-tm",
    title: "TEİAŞ Elazığ Bölge TM Zemin Etüdü Çalışması",
    category: "TEİAŞ Projeleri",
    serviceTags: ["Zemin Etüdü", "Enerji Projeleri"],
    institutionTags: ["TEİAŞ"],
  },
  {
    id: "ankara-sivas-hizli-tren-sondaj",
    title: "Ankara-Sivas Hızlı Tren Hattı Projesi Sondaj İşleri",
    category: "Diğer Projeler",
    serviceTags: ["Sondaj", "Zemin Etüdü"],
    featured: true,
  },
  {
    id: "ordu-persembe-efirli-koyu-kopru-ayagi-zemin-etut",
    title:
      "Ordu-Perşembe Efirli Köyü’nün Efirli Deresi Köprü Ayağı Zemin Etüt Projesi",
    category: "Diğer Projeler",
    serviceTags: ["Zemin Etüdü"],
  },
  {
    id: "bulancak-mass-su-aritma",
    title: "Bulancak Mass Su Arıtma",
    category: "Diğer Projeler",
    serviceTags: ["Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "alucra-ges-projesi",
    title: "Alucra GES Projesi",
    category: "Diğer Projeler",
    serviceTags: ["Enerji Projeleri"],
  },
  {
    id: "ordu-belde-evler-abc-zemin-etut",
    title: "Ordu Belde Evler A-B-C Blok Konut Projesi Zemin Etüt Raporu",
    category: "Diğer Projeler",
    serviceTags: ["Zemin Etüdü"],
  },
  {
    id: "giresun-guce-toplu-konut",
    title: "Giresun Güce Toplu Konut Projesi",
    category: "Diğer Projeler",
    serviceTags: ["Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "giresun-guce-5-yatakli-hastane-etut",
    title:
      "Giresun Güce 5 Yataklı Entegre İlçe Hastanesi Uygulama Projelerine Ait Jeolojik-Jeoteknik Etüt Raporu",
    category: "Diğer Projeler",
    serviceTags: ["Jeolojik-Jeoteknik Etüt"],
    featured: true,
  },
  {
    id: "giresun-kesap-rehabilitasyon-etut",
    title: "Giresun Keşap Rehabilitasyon Merkezi Jeolojik-Jeoteknik Etüt Raporu",
    category: "Diğer Projeler",
    serviceTags: ["Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "giresun-kesap-spor-kompleksi-etut",
    title: "Giresun Keşap Spor Kompleksi Jeolojik-Jeoteknik Etüt Raporu",
    category: "Diğer Projeler",
    serviceTags: ["Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "kovanlik-hes-istinat-duvarlari",
    title: "Kovanlık HES İstinat Duvarları Projesi",
    category: "Diğer Projeler",
    serviceTags: ["Enerji Projeleri", "Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "canakkale-can-karotlu-maden-sondaj-inklinometre",
    title: "Çanakkale-Çan Karotlu Maden Sondajı ve İnklinometre",
    category: "Diğer Projeler",
    serviceTags: ["Maden Sondajı", "Sondaj"],
    featured: true,
  },
  {
    id: "ordu-yikop-okul-projeleri-etut",
    title: "Ordu YİKOP Çeşitli Okul Projeleri Jeolojik-Jeoteknik Etüt Raporu",
    category: "Diğer Projeler",
    serviceTags: ["Jeolojik-Jeoteknik Etüt"],
  },
  {
    id: "ordu-giresun-kesap-karayolu-15000m-sondaj",
    title: "Ordu-Giresun-Keşap Karayolu 15000 Metre Sondaj Çalışması",
    category: "Diğer Projeler",
    serviceTags: ["Karayolu Projeleri", "Sondaj"],
    featured: true,
  },
];

export const publicInstitutions = [
  "İller Bankası",
  "DSİ",
  "Köy Hizmetleri",
  "Özel İdareler",
  "Belediyeler",
  "Karayolları",
  "TOKİ",
  "TEİAŞ",
  "Özel sektör yatırımcıları",
];

export const referenceCompanies: ReferenceCompany[] = [
  { name: "Hidrodizayn Mühendislik Müşavirlik İnşaat ve Tic. A.Ş." },
  { name: "İstanbul Altın Rafinerisi Ltd. Şti." },
  { name: "Sergrup Enerji Yatırım Danışmanlık" },
  { name: "Başköy Enerji" },
  { name: "PlanhES Proje Firması" },
  { name: "Ensu Proje Firması" },
  { name: "Mersan Enerji Firması" },
  { name: "Arsan Enerji Firması" },
  { name: "Bulancak Mass Su Arıtma" },
  { name: "Özka İnşaat" },
  { name: "Beyaz İnşaat" },
];
