export type CtaLink = {
  label: string;
  href: string;
  ariaLabel: string;
};

export type HeroData = {
  title: string;
  description: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  trustBadges: string[];
};

export type ServiceItem = {
  title: string;
  description: string;
};

export type ServiceCategory = {
  title: string;
  description: string;
  items: ServiceItem[];
};

export type WhyCard = {
  title: string;
  description: string;
};

export type Metric = {
  value: string;
  label: string;
  description?: string;
};

export type EquipmentGroup = {
  title: string;
  items: string[];
};

export type ProjectCategory = {
  title: string;
  items: string[];
};

export type ReferenceSection = {
  title: string;
  items: string[];
};

export type ProcessStep = {
  title: string;
  description: string;
};

export type ContactInfo = {
  address: string;
  phones: string[];
  landline: string;
  email: string;
  website: string;
};

export type SlideItem = {
  title: string;
  description: string;
  image: string;
};

export const homepageData = {
  hero: {
    title: "Jeolojik, Jeoteknik ve Jeofizik Etütlerde Güvenilir Çözüm Ortağınız",
    description:
      "Yer Yapı Group, 2010 yılından bu yana zemin araştırmaları, sondaj çalışmaları, jeolojik-jeoteknik etütler ve jeofizik ölçüm hizmetleriyle kamu kurumları ve özel sektör projelerine mühendislik çözümleri sunmaktadır.",
    primaryCta: {
      label: "Teklif Al",
      href: "/iletisim",
      ariaLabel: "Teklif almak için iletişim sayfasına git",
    },
    secondaryCta: {
      label: "Hizmetlerimizi İncele",
      href: "#hizmetler",
      ariaLabel: "Hizmetler bölümüne git",
    },
    trustBadges: [
      "2010'dan Beri",
      "Kamu ve Özel Sektör Deneyimi",
      "Jeolojik + Jeofizik + Sondaj Hizmetleri",
      "Türkiye Geneli Proje Tecrübesi",
    ],
  },
  companyIntro: {
    title: "Yer Yapı Group",
    description:
      "Şirketimiz 2010 yılında yurtiçi ve yurtdışı jeoteknik çalışmaları yürütmek amacıyla kurulmuştur. Ülke genelinde birçok projede faaliyet göstermiş, kamu kurumlarına ve özel sektör yatırımcılarına yüklenici veya alt yüklenici olarak hizmet vermiştir.",
    highlight:
      "Parçası olduğumuz tüm projeleri referans gösterebilen, kaliteli işi zamanında teslim eden bir firma olmaktan gurur duyuyoruz.",
  },
  services: [
    {
      title: "Jeolojik / Jeoteknik Hizmetler",
      description:
        "Saha çalışması, sondaj ve raporlama süreçlerini kapsayan jeolojik ve jeoteknik hizmetler.",
      items: [
        {
          title: "Jeolojik-Jeoteknik Etütler",
          slug: "jeolojik-jeoteknik-etutler",
          description:
            "Yapı ve altyapı projeleri için jeolojik ve jeoteknik etüt çalışmalarını kapsar.",
        },
        {
          title: "Zemin Araştırma Etütleri",
          slug: "zemin-arastirma-etutleri",
          description:
            "Zemin ve temel koşullarının belirlenmesine yönelik saha etütleridir.",
        },
        {
          title: "Geoteknik Projeler",
          slug: "geoteknik-projeler",
          description:
            "Proje ihtiyacına göre geoteknik tasarım ve raporlama çalışmalarını içerir.",
        },
        {
          title: "Su Sondajları",
          slug: "su-sondajlari",
          description:
            "Yer altı suyu için sondaj planlama ve uygulama çalışmalarıdır.",
        },
        {
          title: "Hidrojeoloji Etütleri",
          slug: "hidrojeoloji-etutleri",
          description:
            "Yer altı suyu koşullarının belirlenmesine yönelik etütlerdir.",
        },
        {
          title: "Maden Sondajları",
          slug: "maden-sondajlari",
          description:
            "Maden arama ve araştırma amaçlı sondaj çalışmalarını kapsar.",
        },
        {
          title: "Enjeksiyon Çalışmaları",
          slug: "enjeksiyon-calismalari",
          description:
            "Zemin iyileştirme amaçlı enjeksiyon uygulamalarıdır.",
        },
        {
          title: "İmar Planına Esas Raporlar",
          slug: "imar-planina-esas-raporlar",
          description:
            "İmar planları için jeolojik-jeoteknik raporlama hizmetleridir.",
        },
      ],
    },
    {
      title: "Jeofizik Hizmetler",
      description:
        "Yer altı yapısının belirlenmesine yönelik jeofizik ölçüm ve analiz hizmetleri.",
      items: [
        {
          title: "Rezistivite",
          slug: "rezistivite",
          description:
            "Yer altı tabakalarının elektriksel özelliklerinin belirlenmesi amacıyla yapılır.",
        },
        {
          title: "Mikrotremör",
          slug: "mikrotremor",
          description:
            "Zemin davranışının belirlenmesine yönelik titreşim ölçümleridir.",
        },
        {
          title: "Sismik",
          slug: "sismik",
          description:
            "Yer altı tabakalarının yapısını anlamaya yönelik sismik ölçümlerdir.",
        },
      ],
    },
  ],
  whyUs: [
    {
      title: "2010'dan Bu Yana Saha Tecrübesi",
      description:
        "2010 yılından bu yana yurtiçi ve yurtdışı jeoteknik çalışmalar yürütüyoruz.",
    },
    {
      title: "Kamu ve Özel Sektör Projeleri",
      description:
        "Kamu kurumları ve özel sektör yatırımcılarına yüklenici veya alt yüklenici olarak hizmet veriyoruz.",
    },
    {
      title: "Güçlü Mühendis ve Teknik Kadro",
      description:
        "Jeoloji ve jeofizik mühendisleri ile saha ekibi birlikte çalışır.",
    },
    {
      title: "Sondaj + Jeoloji + Jeofizik Entegre Hizmet",
      description:
        "Sondaj, jeolojik-jeoteknik ve jeofizik hizmetleri tek çatı altında sunulur.",
    },
    {
      title: "Zamanında ve Kaliteli Teslim Yaklaşımı",
      description:
        "Kaliteli işi zamanında teslim eden bir firma olmaktan gurur duyuyoruz.",
    },
  ],
  metrics: [
    {
      value: "2010",
      label: "Kuruluş",
    },
    {
      value: "7",
      label: "Mühendis Kadrosu",
      description: "5 Jeoloji + 2 Jeofizik Mühendisi",
    },
    {
      value: "20+",
      label: "Saha Personeli",
      description: "Sondör, sondör yardımcısı ve saha şefi",
    },
    {
      value: "6+",
      label: "Sondaj Makinesi",
      description: "Derin kuyu ve SPT wireline sistemli",
    },
    {
      value: "Türkiye Geneli",
      label: "Proje Deneyimi",
    },
  ],
  equipment: [
    {
      title: "Sondaj Makineleri",
      items: [
        "ATALAY / 700 Derin Kuyu Makinesi",
        "D-500 Otomatik SPT Wireline Sistemli Sondaj Makineleri (4 adet)",
        "TSM-750 Otomatik SPT Wireline Sistemli Sondaj Makinesi",
      ],
    },
    {
      title: "Jeofizik Ölçüm Cihazları",
      items: [
        "24 Kanallı Ras 24 Sismik Cihazı",
        "200 m derinlik araştırmalı Rezistivite Cihazı",
        "Mikrotremör Cihazı",
        "Çok Kanallı Cihaz",
      ],
    },
    {
      title: "Saha Araçları",
      items: [
        "Çift kabin pikap",
        "Minibüs",
        "Binek araçlar (2 adet)",
        "Kamyonlar (3 adet)",
      ],
    },
  ],
  projectExperience: [
    {
      title: "HES Projeleri",
      items: [
        "Denizli HES Projesi Mühendislik Jeoloji Raporu",
        "Başköy Enerji Kuzey I-II Regülatörü ve HES Projesi",
        "Giresun Güce HES Projesi",
      ],
    },
    {
      title: "Karayolu Projeleri",
      items: [
        "Ordu Topçam Ayrımı Ulubey-Gürgentepe-Gölköy Karayolu Projesi",
        "Tokat-Sivas Çevreyolu Projesi",
        "Giresun Alucra-Sivas Karayolu Projesi",
      ],
    },
    {
      title: "TEİAŞ Projeleri",
      items: [
        "TEİAŞ Diyarbakır-Bismil-Batman Elektrik İletim Hattı Zemin Etüdü",
        "TEİAŞ Van-Erciş Elektrik İletim Hattı Zemin Etüdü",
        "TEİAŞ Tirebolu-Giresun-Ordu Elektrik İletim Hattı Zemin Etüdü",
      ],
    },
    {
      title: "İmar Planına Esas Raporlar",
      items: [
        "Kütahya-Tunçbilek İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
        "Rize Çamlıhemşin Kaçkar Milli Parkı Koruma İmar Planına Esas Jeolojik-Jeoteknik Etüdü",
        "Ordu Yalıköy-Bolaman İller Bankası İmar Planına Esas Jeolojik-Jeoteknik Çalışması",
      ],
    },
    {
      title: "Diğer Projeler",
      items: [
        "Ankara-Sivas Hızlı Tren Hattı Projesi Sondaj İşleri",
        "Ordu-Giresun-Keşap Karayolu 15000 Metre Sondaj Çalışması",
        "Giresun Güce Toplu Konut Projesi",
      ],
    },
  ],
  references: {
    publicInstitutions: {
      title: "Hizmet Verilen Kurum ve Kategoriler",
      items: [
        "İller Bankası",
        "DSİ",
        "Köy Hizmetleri",
        "Özel İdareler",
        "Belediyeler",
        "Karayolları",
        "TOKİ",
        "TEİAŞ",
        "Özel sektör yatırımcıları",
      ],
    },
    featuredCompanies: {
      title: "Referanslarımızdan Bazıları",
      items: [
        "Hidrodizayn Mühendislik Müşavirlik İnşaat ve Tic. A.Ş.",
        "İstanbul Altın Rafinerisi Ltd. Şti.",
        "Sergrup Enerji Yatırım Danışmanlık",
        "Başköy Enerji",
        "PlanhES Proje Firması",
        "Ensu Proje Firması",
        "Mersan Enerji Firması",
        "Arsan Enerji Firması",
        "Bulancak Mass Su Arıtma",
        "Özka İnşaat",
        "Beyaz İnşaat",
      ],
    },
  },
  process: [
    {
      title: "İhtiyaç Analizi",
      description:
        "Proje kapsamını ve saha koşullarını anlamak için ön görüşme yapılır.",
    },
    {
      title: "Saha Keşfi ve Planlama",
      description:
        "Saha keşfi ile çalışma kapsamı ve planlama adımları netleştirilir.",
    },
    {
      title: "Sondaj / Ölçüm / Numune Alma",
      description:
        "Sondaj ve ölçüm çalışmalarıyla numune alma süreci yürütülür.",
    },
    {
      title: "Raporlama ve Teslim",
      description:
        "Elde edilen veriler raporlanır ve proje teslim edilir.",
    },
  ],
  finalCta: {
    title:
      "Projeniz İçin Zemin Etüdü, Sondaj veya Jeofizik Ölçüm Hizmeti mi Arıyorsunuz?",
    description:
      "Yer Yapı Group mühendis ve saha ekipleriyle jeolojik-jeoteknik etüt, zemin araştırma sondajları ve jeofizik ölçüm çalışmalarında çözüm sunar.",
    ctas: [
      {
        label: "Teklif Al",
        href: "/iletisim",
        ariaLabel: "Teklif almak için iletişim sayfasına git",
      },
      {
        label: "Bizi Arayın",
        href: "tel:+905388822812",
        ariaLabel: "Telefonla aramak için arama başlat",
      },
    ],
  },
  contact: {
    address: "Şarkiye Mah. Atatürk Bulvarı No: 190/5 Altınordu / Ordu",
    phones: ["0538 882 2812", "0533 547 7295"],
    landline: "0 452 666 0045",
    email: "yer-yapi@outlook.com",
    website: "www.yeryapigroup.com",
  },
  slider: [
    {
      title: "Jeolojik-Jeoteknik Etütler",
      description:
        "Saha çalışması ve raporlama süreçleriyle jeolojik-jeoteknik etüt hizmetleri.",
      image: "/slider/manzara.jpeg",
    },
    {
      title: "Zemin Araştırma ve Sondaj",
      description:
        "Derin kuyu ve zemin araştırma sondajlarıyla saha uygulamaları.",
      image: "/slider/makine.jpeg",
    },
    {
      title: "Jeofizik Ölçümler",
      description: "Rezistivite, mikrotremör ve sismik ölçüm çalışmaları.",
      image: "/slider/olcum.jpeg",
    },
    {
      title: "Hidrojeoloji ve Su Sondajları",
      description: "Su sondajları ve hidrojeoloji etüt çalışmaları.",
      image: "/slider/su-drill.png",
    },
    {
      title: "Saha Ekibi ve Ekipman",
      description: "Saha araştırmalarında kullanılan ekipman ve araçlar.",
      image: "/slider/araba.jpeg",
    },
  ],
} as const;
