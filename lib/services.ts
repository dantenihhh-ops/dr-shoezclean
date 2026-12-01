export interface PriceTier {
  label: string;
  price: string;
  priceNum: number | null;
}

export interface ServiceItem {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  duration: string;
  startingPrice: string;
  tiers: PriceTier[];
  bestSeller?: boolean;
  express?: boolean;
  materials: string;
}

export const BUSINESS_INFO = {
  brand: "dr.shoezclean",
  tagline: "Workshop Perawatan Sepatu Premium Gowa",
  address: "Jalan Yusuf Bauty, Paccinongang, Kec. Somba Opu, Kabupaten Gowa, Sulawesi Selatan",
  shortAddress: "Jl. Yusuf Bauty, Kab. Gowa",
  hours: "10.00 – 21.00 WITA",
  aiHours: "24 Jam Nonstop",
  instagram: "@dr.shoezclean",
  instagramUrl: "https://www.instagram.com/dr.shoezclean/",
  tiktok: "@dr.shoezclean",
  tiktokUrl: "https://www.tiktok.com/@dr.shoezclean",
  whatsappDisplay: "0821-4840-5389",
  whatsappNumber: process.env.NEXT_PUBLIC_WA_NUMBER || "6282148405389",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=dr.shoezclean+Jalan+Yusuf+Bauty+Gowa",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Jalan%20Yusuf%20Bauty,%20Paccinongang,%20Somba%20Opu,%20Gowa&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "deep-clean-regular",
    name: "Deep Clean (Regular)",
    shortLabel: "Cuci Luar Dalam",
    description:
      "Pembersihan menyeluruh bagian luar, dalam, insole, outsole, hingga tali sepatu dengan cairan antibakteri.",
    duration: "3 – 4 Hari",
    startingPrice: "Mulai 19K",
    bestSeller: true,
    materials: "Semua bahan · Kategori Silver, Gold, Platinum, White Shoes",
    tiers: [
      { label: "Silver", price: "Rp 19.000", priceNum: 19000 },
      { label: "Gold", price: "Rp 22.000", priceNum: 22000 },
      { label: "Platinum", price: "Rp 25.000", priceNum: 25000 },
      { label: "White Shoes", price: "Rp 26.000", priceNum: 26000 },
    ],
  },
  {
    id: "deep-clean-express",
    name: "Deep Clean (Express)",
    shortLabel: "Cuci Luar Dalam · Kilat",
    description:
      "Paket cuci total luar-dalam dengan prioritas pengerjaan cepat 1 hari selesai untuk kebutuhan mendesak.",
    duration: "Express 1 Hari",
    startingPrice: "Mulai 33K",
    express: true,
    materials: "Semua bahan · Prioritas Selesai 1 Hari",
    tiers: [
      { label: "Silver", price: "Rp 33.000", priceNum: 33000 },
      { label: "Gold", price: "Rp 35.000", priceNum: 35000 },
      { label: "Platinum", price: "Rp 38.000", priceNum: 38000 },
      { label: "White Shoes", price: "Rp 40.000", priceNum: 40000 },
    ],
  },
  {
    id: "fast-clean-express",
    name: "Fast Clean (Express)",
    shortLabel: "Cuci Luar Saja · Kilat",
    description:
      "Pembersihan bagian upper dan midsole luar secara cepat agar sepatu langsung siap dipakai kembali.",
    duration: "Express 1 Hari",
    startingPrice: "Mulai 27K",
    express: true,
    materials: "Upper & Midsole Luar · Prioritas Selesai 1 Hari",
    tiers: [
      { label: "Silver", price: "Rp 27.000", priceNum: 27000 },
      { label: "Gold", price: "Rp 29.000", priceNum: 29000 },
      { label: "Platinum", price: "Rp 31.000", priceNum: 31000 },
      { label: "White Shoes", price: "Rp 33.000", priceNum: 33000 },
    ],
  },
  {
    id: "unyellowing",
    name: "Unyellowing",
    shortLabel: "Midsole Balik Putih",
    description:
      "Treatment khusus untuk menghilangkan noda kuning akibat oksidasi agar midsole kembali putih bersih.",
    duration: "4 – 6 Hari",
    startingPrice: "40K",
    materials: "Rubber Midsole, Cup Sole, White Sole",
    tiers: [{ label: "Premium", price: "Rp 40.000", priceNum: 40000 }],
  },
  {
    id: "repaint",
    name: "Repaint",
    shortLabel: "Warna Baru, Mood Baru",
    description:
      "Restorasi dan pengecatan ulang warna sepatu yang pudar dengan cat khusus bahan agar tahan retak dan luntur.",
    duration: "7 – 10 Hari",
    startingPrice: "Mulai 100K",
    materials: "Mid Sole, Canvas/Mesh, Checkerboard, Suede",
    tiers: [
      { label: "Mid Sole", price: "Rp 100.000", priceNum: 100000 },
      { label: "Canvas / Mesh", price: "Rp 120.000", priceNum: 120000 },
      { label: "Checkerboard", price: "Rp 130.000", priceNum: 130000 },
      { label: "Suede", price: "Rp 150.000", priceNum: 150000 },
    ],
  },
  {
    id: "repair",
    name: "Repair",
    shortLabel: "Perbaiki Sepatu Rusak",
    description:
      "Layanan perbaikan fisik sepatu mulai dari pengeleman ulang (reglue), penggantian sol, hingga jahit sepatu.",
    duration: "7 – 10 Hari",
    startingPrice: "Cek Kondisi",
    materials: "Lem (Reglue), Ganti Sol, Jahit Sepatu",
    tiers: [
      { label: "Lem (Reglue)", price: "Sesuai Kondisi", priceNum: null },
      { label: "Ganti Sol", price: "Sesuai Kondisi", priceNum: null },
      { label: "Jahit Sepatu", price: "Sesuai Kondisi", priceNum: null },
    ],
  },
];
