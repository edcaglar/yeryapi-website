export type ServiceCategory = "Jeolojik / Jeoteknik Hizmetler" | "Jeofizik Hizmetler";

export type ServiceDetail = {
  slug: string;
  title: string;
  category: ServiceCategory;
  shortDescription: string;
  intro: string;
  usageAreas: string[];
  deliverables?: string[];
  relatedEquipment?: string[];
  relatedStaff?: string[];
  relatedProjectIds?: string[];
  relatedProjectsNote?: string;
  relatedInstitutions?: string[];
  gallery?: ServiceImage[];
  seoTitle: string;
  seoDescription: string;
};

export type ServiceImage = {
  src: string;
  alt: string;
};

const drillingEquipment = [
  "ATALAY / 700 Derin Kuyu Makinesi",
  "D-500 Derin Kuyu Amaçlı Otomatik SPT Wireline Sistemli Sondaj Makinaları",
  "TSM-750 Derin Kuyu Amaçlı Otomatik SPT Wireline Sistemli Sondaj Makinası",
  "Çift Kabin Pikap",
  "Minibüs",
  "Kamyonlar",
];

const galleryDrilling = [
  { src: "/slider/makine.jpeg", alt: "Sondaj sahasında ekipman" },
  { src: "/slider/su-drill.png", alt: "Sondaj uygulaması" },
];

const galleryField = [
  { src: "/slider/araba.jpeg", alt: "Saha çalışması" },
  { src: "/slider/manzara.jpeg", alt: "Saha ve zemin incelemesi" },
];

const galleryGeophysics = [
  { src: "/slider/olcum.jpeg", alt: "Jeofizik ölçüm sahası" },
  { src: "/slider/direk.jpeg", alt: "Saha ölçüm çalışması" },
];

const geologyStaff = [
  "5 Jeoloji Mühendisi",
  "10 Sondör",
  "10 Sondör Yardımcısı",
  "2 Saha Şefi",
];

const geophysicsStaff = [
  "2 Jeofizik Mühendisi",
  "1 Elektrik Teknikeri",
];

export const serviceDetails: ServiceDetail[] = [
  {
    slug: "jeolojik-jeoteknik-etutler",
    title: "Jeolojik-Jeoteknik Etütler",
    category: "Jeolojik / Jeoteknik Hizmetler",
    shortDescription:
      "Yer Yapı Group, zemin araştırmaları ve mühendislik raporlaması kapsamında jeolojik-jeoteknik etüt hizmetleri sunar.",
    intro:
      "Jeolojik-jeoteknik etütler, bir projenin zemin ve temel koşullarının anlaşılması için yürütülen saha ve raporlama çalışmalarını kapsar. Yer Yapı Group, yerinde yapılan incelemeler ve sondaj uygulamalarıyla projelerin zemin koşullarını değerlendirir.\n\nBu hizmet, yapı ve altyapı projelerinde güvenli tasarım kararlarını destekleyecek verilerin oluşturulmasına odaklanır. Kamu ve özel sektör yatırımları için gerekli mühendislik raporlamaları bu kapsamda hazırlanır.",
    usageAreas: [
      "Yapı ve altyapı projeleri",
      "İmar planına esas çalışmalar",
      "Karayolu projeleri",
      "Enerji projeleri",
      "Zemin ve saha değerlendirmeleri",
    ],
    relatedEquipment: drillingEquipment,
    relatedStaff: geologyStaff,
    gallery: [...galleryDrilling, ...galleryField],
    relatedProjectIds: [
      "giresun-guce-5-yatakli-hastane-etut",
      "giresun-kesap-rehabilitasyon-etut",
      "giresun-kesap-spor-kompleksi-etut",
      "ordu-yikop-okul-projeleri-etut",
    ],
    seoTitle: "Jeolojik-Jeoteknik Etütler | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, jeolojik-jeoteknik etütler, zemin araştırmaları ve mühendislik raporlaması kapsamında kamu ve özel sektör projelerine hizmet sunar.",
  },
  {
    slug: "geoteknik-projeler",
    title: "Geoteknik Projeler",
    category: "Jeolojik / Jeoteknik Hizmetler",
    shortDescription:
      "Geoteknik projeler, saha verilerinin değerlendirilmesi ve projeye uygun raporlama çalışmalarını içerir.",
    intro:
      "Geoteknik projeler, zemin koşullarının analiz edilmesi ve proje ihtiyaçlarına göre raporlanmasını kapsar. Yer Yapı Group, saha verilerini değerlendirerek geoteknik tasarım kararlarına destek olur.\n\nBu süreç, özellikle karayolu ve enerji gibi altyapı projelerinde zemin davranışının doğru yorumlanmasını hedefler. Saha çalışmalarından elde edilen veriler proje raporlarına dönüştürülür.",
    usageAreas: [
      "Karayolu projeleri",
      "Enerji ve HES projeleri",
      "İletim hattı projeleri",
      "Saha ve zemin değerlendirme çalışmaları",
    ],
    relatedEquipment: drillingEquipment,
    relatedStaff: geologyStaff,
    gallery: [...galleryField, ...galleryDrilling],
    relatedProjectIds: [
      "ordu-topcam-ulubey-gurgentepe-golkoy-karayolu",
      "tokat-sivas-cevreyolu",
      "karayollari-sivas-27-bolge-giresun-alucra-sivas",
      "ordu-giresun-kesap-karayolu-15000m-sondaj",
    ],
    seoTitle: "Geoteknik Projeler | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, geoteknik projeler kapsamında saha verilerini analiz ederek altyapı ve enerji projelerine yönelik mühendislik raporlaması yapar.",
  },
  {
    slug: "zemin-arastirma-etutleri",
    title: "Zemin Araştırma Etütleri",
    category: "Jeolojik / Jeoteknik Hizmetler",
    shortDescription:
      "Zemin araştırma etütleri, saha verileri ve sondaj çalışmalarıyla zemin koşullarının değerlendirilmesine odaklanır.",
    intro:
      "Zemin araştırma etütleri, projelerin tasarım ve uygulama aşamalarında ihtiyaç duyulan temel zemin verilerini üretir. Yer Yapı Group, sondaj ve numune alma çalışmalarını saha koşullarına göre planlayarak zemin araştırmalarını yürütür.\n\nElde edilen veriler, yapılaşma öncesi zemin değerlendirmesi için raporlanır. Böylece proje kararları sağlıklı bir zemin bilgisiyle desteklenir.",
    usageAreas: [
      "Temel zemin koşullarının incelenmesi",
      "Sondaj ve numune alma çalışmaları",
      "Saha verilerine dayalı raporlama",
      "Yapılaşma öncesi zemin değerlendirmesi",
    ],
    relatedEquipment: drillingEquipment,
    relatedStaff: geologyStaff,
    gallery: [...galleryDrilling, ...galleryField],
    relatedProjectIds: [
      "teias-diyarbakir-bismil-batman",
      "teias-van-ercis",
      "teias-tirebolu-giresun-ordu",
      "ordu-belde-evler-abc-zemin-etut",
    ],
    seoTitle: "Zemin Araştırma Etütleri | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, sondaj çalışmaları ve saha araştırmalarıyla zemin koşullarının değerlendirilmesine yönelik mühendislik hizmetleri sunar.",
  },
  {
    slug: "su-sondajlari",
    title: "Su Sondajları",
    category: "Jeolojik / Jeoteknik Hizmetler",
    shortDescription:
      "Su sondajları, yer altı suyu araştırmalarına yönelik planlama ve uygulama çalışmalarını içerir.",
    intro:
      "Su sondajları, yer altı suyu potansiyelinin araştırılması ve saha koşullarına uygun kuyu planlamasının yapılması için yürütülür. Yer Yapı Group, saha koşullarına göre sondaj çalışmalarını planlayarak uygulama süreçlerini yönetir.\n\nBu hizmet, hidrojeoloji etütleriyle birlikte yürütülerek yer altı suyu koşullarının değerlendirilmesine katkı sağlar.",
    usageAreas: [
      "Yer altı suyu araştırmaları",
      "Derin kuyu çalışmaları",
      "Hidrojeolojik değerlendirmeler",
      "Saha ihtiyacına göre sondaj planlama",
    ],
    relatedEquipment: drillingEquipment,
    relatedStaff: geologyStaff,
    gallery: [
      { src: "/slider/su-drill.png", alt: "Su sondajı çalışması" },
      { src: "/slider/makine.jpeg", alt: "Sondaj ekipmanı" },
    ],
    relatedProjectsNote:
      "Bu hizmet, Yer Yapı Group’un jeolojik-jeoteknik ve saha araştırma çalışmaları kapsamında sunulmaktadır.",
    seoTitle: "Su Sondajları | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, su sondajları kapsamında yer altı suyu araştırmaları ve saha koşullarına uygun sondaj uygulamaları gerçekleştirir.",
  },
  {
    slug: "hidrojeoloji-etutleri",
    title: "Hidrojeoloji Etütleri",
    category: "Jeolojik / Jeoteknik Hizmetler",
    shortDescription:
      "Hidrojeoloji etütleri, yer altı suyu koşullarının değerlendirilmesi için yürütülen saha çalışmalarını kapsar.",
    intro:
      "Hidrojeoloji etütleri, yer altı suyu koşullarını anlamak ve saha koşullarını değerlendirmek için yapılan çalışmalardır. Yer Yapı Group, sahadan elde edilen verilerle hidrojeolojik değerlendirmeler gerçekleştirir.\n\nBu çalışmalar, su sondajlarıyla birlikte ele alınarak yer altı suyu davranışının yorumlanmasına katkı sağlar.",
    usageAreas: [
      "Yer altı suyu koşullarının değerlendirilmesi",
      "Saha ve kuyu planlama çalışmaları",
      "Su sondajlarına destek analizleri",
      "Hidrojeolojik raporlama",
    ],
    relatedEquipment: drillingEquipment,
    relatedStaff: geologyStaff,
    gallery: [
      { src: "/slider/manzara.jpeg", alt: "Saha ve hidrojeoloji çalışması" },
      { src: "/slider/su-drill.png", alt: "Sondaj uygulaması" },
    ],
    relatedProjectIds: ["bulancak-mass-su-aritma"],
    seoTitle: "Hidrojeoloji Etütleri | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, hidrojeoloji etütleriyle yer altı suyu koşullarının değerlendirilmesine yönelik saha çalışmaları yürütür.",
  },
  {
    slug: "maden-sondajlari",
    title: "Maden Sondajları",
    category: "Jeolojik / Jeoteknik Hizmetler",
    shortDescription:
      "Maden sondajları, arama ve araştırma amaçlı sondaj çalışmalarını kapsar.",
    intro:
      "Maden sondajları, maden sahalarında yapılan arama ve araştırma çalışmalarının temel adımlarından biridir. Yer Yapı Group, sahaya uygun sondaj planlamasıyla maden araştırmalarını yürütür.\n\nSondaj verileri, sahadaki jeolojik yapının anlaşılmasına yardımcı olur ve proje değerlendirmelerini destekler.",
    usageAreas: [
      "Maden arama ve araştırma çalışmaları",
      "Jeolojik değerlendirme amaçlı sondajlar",
      "Saha verisi üretimi",
    ],
    relatedEquipment: drillingEquipment,
    relatedStaff: geologyStaff,
    gallery: [
      { src: "/slider/makine.jpeg", alt: "Maden sondajı sahası" },
      { src: "/slider/araba.jpeg", alt: "Saha çalışması" },
    ],
    relatedProjectIds: ["canakkale-can-karotlu-maden-sondaj-inklinometre"],
    seoTitle: "Maden Sondajları | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, maden sondajları kapsamında arama ve araştırma amaçlı saha çalışmalarını gerçekleştirir.",
  },
  {
    slug: "enjeksiyon-calismalari",
    title: "Enjeksiyon Çalışmaları",
    category: "Jeolojik / Jeoteknik Hizmetler",
    shortDescription:
      "Enjeksiyon çalışmaları, zemin koşullarının iyileştirilmesine yönelik saha uygulamalarını kapsar.",
    intro:
      "Enjeksiyon çalışmaları, zemin koşullarının iyileştirilmesine yönelik uygulamalardır. Yer Yapı Group, saha koşullarına bağlı olarak enjeksiyon uygulamalarını planlar ve yürütür.\n\nBu çalışmalar, zemin davranışının değerlendirilmesini ve saha uygulamalarının bütüncül şekilde ele alınmasını sağlar.",
    usageAreas: [
      "Zemin iyileştirme uygulamaları",
      "Saha koşullarına bağlı enjeksiyon çalışmaları",
      "Mühendislik uygulamalarına destek saha işleri",
    ],
    relatedEquipment: drillingEquipment,
    relatedStaff: geologyStaff,
    gallery: [...galleryField, ...galleryDrilling],
    relatedProjectsNote:
      "Bu hizmet, Yer Yapı Group’un jeolojik-jeoteknik ve saha araştırma çalışmaları kapsamında sunulmaktadır.",
    seoTitle: "Enjeksiyon Çalışmaları | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, enjeksiyon çalışmalarıyla zemin iyileştirme uygulamalarına yönelik saha hizmetleri sunar.",
  },
  {
    slug: "imar-planina-esas-raporlar",
    title: "İmar Planına Esas Raporlar",
    category: "Jeolojik / Jeoteknik Hizmetler",
    shortDescription:
      "İmar planına esas raporlar, planlama süreçleri için jeolojik-jeoteknik raporlama hizmetlerini kapsar.",
    intro:
      "İmar planına esas raporlar, planlama süreçlerinde ihtiyaç duyulan jeolojik ve jeoteknik verilerin raporlanmasını içerir. Yer Yapı Group, saha çalışmaları ve değerlendirmeleriyle imar planlarına temel oluşturan raporları hazırlar.\n\nBu hizmet, kamu kurumları ve yerel yönetimlerin planlama süreçlerine destek veren mühendislik raporlamalarını kapsar.",
    usageAreas: [
      "İmar planı hazırlık süreçleri",
      "Yerel yönetim planlama çalışmaları",
      "Jeolojik-jeoteknik raporlama ihtiyaçları",
    ],
    relatedEquipment: drillingEquipment,
    relatedStaff: geologyStaff,
    gallery: [...galleryField],
    relatedProjectIds: [
      "kutahya-tuncbilek-iller-bankasi-imar-planina-esas",
      "nevsehir-avanos-cavusin-iller-bankasi-imar-planina-esas",
      "rize-camlihemsin-kackar-milli-park-koruma-imar",
      "ordu-yalikoy-bolaman-iller-bankasi-imar-planina-esas",
      "unye-yuceler-imar-planina-esas",
    ],
    seoTitle: "İmar Planına Esas Raporlar | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, imar planına esas raporlar kapsamında jeolojik-jeoteknik değerlendirme ve raporlama hizmetleri sunar.",
  },
  {
    slug: "rezistivite",
    title: "Rezistivite Ölçümleri",
    category: "Jeofizik Hizmetler",
    shortDescription:
      "Rezistivite ölçümleri, yer altı tabakalarının elektriksel özelliklerinin değerlendirilmesine yönelik jeofizik çalışmalardır.",
    intro:
      "Rezistivite ölçümleri, yer altı koşullarının anlaşılması için kullanılan jeofizik yöntemlerden biridir. Yer Yapı Group, sahada yapılan ölçümlerle yer altı tabakalarının elektriksel özelliklerini değerlendirir.\n\nBu hizmet, zemin ve yer altı koşullarına ilişkin verilerin yorumlanmasına destek olur ve jeofizik etütlerin önemli bir parçasıdır.",
    usageAreas: [
      "Rezistivite ölçümleri",
      "Zemin ve yer altı koşullarının değerlendirilmesine destek çalışmalar",
      "Jeofizik etüt süreçleri",
    ],
    relatedEquipment: [
      "200 m derinlik araştırmalı Rezistivite Cihazı",
      "Çok Kanallı Cihaz",
    ],
    relatedStaff: geophysicsStaff,
    gallery: [...galleryGeophysics],
    relatedProjectsNote:
      "Bu hizmet, Yer Yapı Group’un jeofizik ölçüm çalışmaları kapsamında sunulmaktadır.",
    seoTitle: "Rezistivite Ölçümleri | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, jeofizik etütler kapsamında rezistivite ölçümleriyle saha ve yer altı koşullarının değerlendirilmesine destek olur.",
  },
  {
    slug: "mikrotremor",
    title: "Mikrotremör Ölçümleri",
    category: "Jeofizik Hizmetler",
    shortDescription:
      "Mikrotremör ölçümleri, zemin davranışının değerlendirilmesine yönelik jeofizik ölçümlerdir.",
    intro:
      "Mikrotremör ölçümleri, zeminin doğal titreşimlerinden elde edilen verilerle zemin davranışını anlamaya yönelik çalışmalardır. Yer Yapı Group, sahada yapılan mikrotremör ölçümleriyle zemin koşullarının değerlendirilmesine katkı sağlar.\n\nBu hizmet, jeofizik etütlerin önemli bir parçası olarak zemin davranışına ilişkin verilerin yorumlanmasına yardımcı olur.",
    usageAreas: [
      "Mikrotremör ölçümleri",
      "Zemin davranışının değerlendirilmesine destek çalışmalar",
      "Jeofizik etüt süreçleri",
    ],
    relatedEquipment: ["Mikrotremör Cihazı", "Çok Kanallı Cihaz"],
    relatedStaff: geophysicsStaff,
    gallery: [...galleryGeophysics],
    relatedProjectsNote:
      "Bu hizmet, Yer Yapı Group’un jeofizik ölçüm çalışmaları kapsamında sunulmaktadır.",
    seoTitle: "Mikrotremör Ölçümleri | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, mikrotremör ölçümleriyle zemin davranışının değerlendirilmesine yönelik jeofizik çalışmalar yürütür.",
  },
  {
    slug: "sismik",
    title: "Sismik Ölçümler",
    category: "Jeofizik Hizmetler",
    shortDescription:
      "Sismik ölçümler, yer altı tabakalarının yapısını anlamaya yönelik jeofizik çalışmalardır.",
    intro:
      "Sismik ölçümler, yer altı yapısının belirlenmesine yönelik jeofizik yöntemlerdir. Yer Yapı Group, sahada yapılan sismik ölçümlerle zemin ve yer altı koşullarının değerlendirilmesine destek olur.\n\nBu çalışmalar, jeofizik etüt süreçlerinin bütünleyici bir parçası olarak projelerin saha verilerini güçlendirir.",
    usageAreas: [
      "Sismik ölçüm çalışmaları",
      "Yer altı tabakalarının değerlendirilmesi",
      "Jeofizik etüt süreçleri",
    ],
    relatedEquipment: ["24 Kanallı Ras 24 Sismik Cihazı", "Çok Kanallı Cihaz"],
    relatedStaff: geophysicsStaff,
    gallery: [...galleryGeophysics],
    relatedProjectsNote:
      "Bu hizmet, Yer Yapı Group’un jeofizik ölçüm çalışmaları kapsamında sunulmaktadır.",
    seoTitle: "Sismik Ölçümler | Yer Yapı Group",
    seoDescription:
      "Yer Yapı Group, sismik ölçümlerle yer altı koşullarının değerlendirilmesine yönelik jeofizik çalışmalar gerçekleştirir.",
  },
];

export const serviceSlugMap = Object.fromEntries(
  serviceDetails.map((service) => [service.slug, service])
);

export const serviceCategories = [
  "Jeolojik / Jeoteknik Hizmetler",
  "Jeofizik Hizmetler",
] as const;
