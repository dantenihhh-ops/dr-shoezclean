export interface ServiceItem {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  details: string[];
  duration: string;
  price: string;
  priceNum: number;
  bestSeller?: boolean;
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
  // Placeholder WhatsApp link — user can update exact number in .env or lib/services.ts
  whatsappNumber: process.env.NEXT_PUBLIC_WA_NUMBER || "6281234567890",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=dr.shoezclean+Jalan+Yusuf+Bauty+Gowa",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Jalan%20Yusuf%20Bauty,%20Paccinongang,%20Somba%20Opu,%20Gowa&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "fast-clean",
    name: "Fast Clean",
    shortLabel: "Cuci Cepat Bagian Luar",
    description:
      "Pembersihan cepat pada bagian upper dan midsole luar untuk sepatu yang dipakai harian.",
    details: [
      "Pembersihan debu dan noda permukaan upper",
      "Sikat khusus midsole dan outsole",
      "Deodorizing & pengeringan terkontrol",
    ],
    duration: "1 – 2 Hari",
    price: "Rp 20.000",
    priceNum: 20000,
    materials: "Canvas, Mesh, Knit, Synthetic",
  },
  {
    id: "deep-clean",
    name: "Deep Clean",
    shortLabel: "Cuci Total Luar & Dalam",
    description:
      "Perawatan menyeluruh dari bagian luar, dalam, insole, outsole, hingga pencucian tali sepatu.",
    details: [
      "Pembersihan total upper, lining dalam, dan insole",
      "Pencucian tali sepatu terpisah",
      "Formula antibakteri & anti-jamur higienis",
    ],
    duration: "2 – 3 Hari",
    price: "Rp 30.000",
    priceNum: 30000,
    bestSeller: true,
    materials: "Semua bahan termasuk Suede & Leather",
  },
  {
    id: "unyellowing",
    name: "Unyellowing",
    shortLabel: "Sol Kuning Kembali Putih",
    description:
      "Treatment kimia khusus untuk menghilangkan noda kuning akibat oksidasi pada midsole karet.",
    details: [
      "Deep clean bagian luar sebelum treatment",
      "Oksidasi reversal pada midsole & toe cap",
      "Proteksi akhir agar sol tidak cepat menguning",
    ],
    duration: "3 – 4 Hari",
    price: "Rp 45.000",
    priceNum: 45000,
    materials: "Rubber Midsole, Icy Sole, Boost",
  },
  {
    id: "repaint",
    name: "Repaint",
    shortLabel: "Restorasi & Cat Ulang",
    description:
      "Pewarnaan ulang untuk memulihkan warna sepatu yang pudar pada bahan canvas maupun leather.",
    details: [
      "Pembersihan dasar & persiapan permukaan bahan",
      "Cat khusus tekstil/kulit tahan retak & luntur",
      "Finisher pelindung warna matte atau satin",
    ],
    duration: "4 – 5 Hari",
    price: "Rp 75.000",
    priceNum: 75000,
    materials: "Canvas, Suede, Nubuck, Leather",
  },
];
