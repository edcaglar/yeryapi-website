/**
 * Makine Parkı ve Teknik Kadro Verileri
 * Kaynak: Yer Yapı Group Tanıtım Kataloğu
 */

export type StaffItem = {
  title: string;
  count: number;
  unit?: string;
};

export type EquipmentItem = {
  name: string;
  count: number;
  description?: string;
};

export type EquipmentGroup = {
  title: string;
  description: string;
  items: EquipmentItem[];
};

export type CapacityMetric = {
  value: string;
  label: string;
  note?: string;
};

export type StaffCategory = {
  title: string;
  description: string;
  items: StaffItem[];
};

// Mühendis Kadrosu
export const engineersStaff: StaffCategory = {
  title: "Mühendis Kadrosu",
  description:
    "Jeolojik, jeoteknik ve jeofizik çalışmalarda uzman mühendis ve teknik personel desteği.",
  items: [
    {
      title: "Jeoloji Mühendisi",
      count: 5,
    },
    {
      title: "Jeofizik Mühendisi",
      count: 2,
    },
    {
      title: "Elektrik Teknikeri",
      count: 1,
    },
    {
      title: "Makine Teknikeri",
      count: 1,
    },
  ],
};

// Saha ve Uygulama Kadrosu
export const fieldStaff: StaffCategory = {
  title: "Saha ve Uygulama Kadrosu",
  description:
    "Sondaj, saha uygulamaları ve ölçüm süreçlerinde görev alan deneyimli teknik ekip.",
  items: [
    {
      title: "Sondör",
      count: 10,
    },
    {
      title: "Sondör Yardımcısı",
      count: 10,
    },
    {
      title: "Saha Şefi",
      count: 2,
    },
  ],
};

// Sondaj ve Derin Kuyu Makineleri
export const drillingMachines: EquipmentGroup = {
  title: "Sondaj ve Derin Kuyu Makineleri",
  description:
    "Zemin araştırmaları, derin kuyu çalışmaları ve sondaj uygulamalarında kullanılan makine parkı.",
  items: [
    {
      name: "Derin Kuyu Makinesi (ATALAY / 700)",
      count: 1,
    },
    {
      name: "D-500 Derin Kuyu Amaçlı Otomatik SPT Wireline Sistemli Sondaj Makinası",
      count: 4,
    },
    {
      name: "TSM-750 Derin Kuyu Amaçlı Otomatik SPT Wireline Sistemli Sondaj Makinası",
      count: 1,
    },
  ],
};

// Jeofizik Ölçüm Cihazları
export const geophysicalEquipment: EquipmentGroup = {
  title: "Jeofizik Ölçüm Cihazları",
  description:
    "Rezistivite, mikrotremör ve sismik ölçüm çalışmalarını destekleyen jeofizik ekipmanlar.",
  items: [
    {
      name: "24 Kanallı Ras 24 Sismik Cihazı",
      count: 1,
    },
    {
      name: "200 m derinlik araştırmalı Rezistivite Cihazı",
      count: 1,
    },
    {
      name: "Mikrotremör Cihazı",
      count: 1,
    },
    {
      name: "Çok Kanallı Cihaz",
      count: 1,
    },
  ],
};

// Saha Araçları
export const fieldVehicles: EquipmentGroup = {
  title: "Saha Araçları",
  description:
    "Saha ekiplerinin mobilizasyonu ve ekipman taşıma süreçlerinde kullanılan araçlar.",
  items: [
    {
      name: "Çift Kabin Pikap",
      count: 1,
    },
    {
      name: "Minibüs",
      count: 1,
    },
    {
      name: "Binek Araç",
      count: 2,
    },
    {
      name: "Kamyon",
      count: 3,
    },
  ],
};

// Kapasite Metrikleri
export const capacityMetrics: CapacityMetric[] = [
  {
    value: "5",
    label: "Jeoloji Mühendisi",
    note: "Katalogdan alınan veri",
  },
  {
    value: "2",
    label: "Jeofizik Mühendisi",
    note: "Katalogdan alınan veri",
  },
  {
    value: "20+",
    label: "Saha Personeli",
    note: "10 Sondör + 10 Sondör Yardımcısı + 2 Saha Şefi = 22 kişi",
  },
  {
    value: "2",
    label: "Saha Şefi",
    note: "Katalogdan alınan veri",
  },
  {
    value: "6",
    label: "Sondaj ve Derin Kuyu Makinesi",
    note: "1 ATALAY/700 + 4 D-500 + 1 TSM-750 = 6 makine",
  },
  {
    value: "4",
    label: "Jeofizik Ölçüm Cihazı",
    note: "24 Kanallı Ras + Rezistivite + Mikrotremör + Çok Kanallı = 4 cihaz",
  },
];

// Bölüm Başlığı ve Açıklaması
export const capacitySection = {
  title: "Makine Parkı ve Teknik Kadro",
  subtitle:
    "Yer Yapı Group, mühendis kadrosu, saha ekipleri, sondaj makineleri ve jeofizik ölçüm cihazlarıyla jeolojik-jeoteknik etüt, zemin araştırması ve saha uygulamalarında bütünleşik hizmet sunar.",
  mainMessage:
    "Yer Yapı Group yalnızca danışmanlık yapan bir firma değil; mühendis kadrosu, saha personeli, sondaj makineleri, jeofizik ölçüm cihazları ve saha araçlarıyla uygulama kapasitesi olan kurumsal bir mühendislik firmasıdır.",
};

// Tüm ekipman grupları
export const allEquipmentGroups: EquipmentGroup[] = [
  drillingMachines,
  geophysicalEquipment,
  fieldVehicles,
];
