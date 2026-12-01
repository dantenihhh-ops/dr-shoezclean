import { NextRequest, NextResponse } from "next/server";
import { BUSINESS_INFO, SERVICES } from "@/lib/services";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const SLANG_MAP: Record<string, string> = {
  brpa: "berapa",
  brp: "berapa",
  hrga: "harga",
  hrg: "harga",
  byr: "bayar",
  dc: "deep clean",
  fc: "fast clean",
  uy: "unyellowing",
  rp: "repaint",
  dmn: "dimana",
  dmna: "dimana",
  almt: "alamat",
  lksi: "lokasi",
  jln: "jalan",
  jl: "jalan",
  bs: "bisa",
  bsa: "bisa",
  spt: "sepatu",
  sptu: "sepatu",
  kng: "kuning",
  ksm: "kusam",
  kotor: "kotor",
  lm: "lama",
  brp_hari: "berapa hari",
  bka: "buka",
  ttp: "tutup",
  mlm: "malam",
  pgi: "pagi",
  yg: "yang",
  utk: "untuk",
  dgn: "dengan",
  krn: "karena",
  sy: "saya",
  ak: "aku",
  km: "kamu",
  min: "admin",
  kak: "kak",
  bg: "bang",
  ces: "kak",
  ta: "kita",
  ki: "kak",
  ji: "saja",
};

function normalizeIndonesianSlang(input: string): string {
  const cleaned = input
    .toLowerCase()
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  return cleaned
    .split(" ")
    .map((token) => SLANG_MAP[token] || token)
    .join(" ");
}

function buildLocalFallbackReply(rawMessage: string): string {
  const text = normalizeIndonesianSlang(rawMessage);

  // Greeting
  if (
    /^(halo|hai|hi|assalamualaikum|permisi|pagi|siang|sore|malam|p|tes)/.test(text) &&
    text.split(" ").length <= 3
  ) {
    return `Halo kak! Selamat datang di AI Receptionist ${BUSINESS_INFO.brand}. Ada yang bisa kami bantu soal harga cuci sepatu, estimasi pengerjaan, atau rute menuju workshop kami di ${BUSINESS_INFO.shortAddress}?`;
  }

  // Deep Clean
  if (text.includes("deep clean") || text.includes("cuci total") || text.includes("luar dalam")) {
    return "Halo kak! Untuk paket **Deep Clean** (Best Seller) tarifnya **Rp 30.000**. Sudah termasuk pembersihan total upper, bagian dalam, insole, outsole, tali sepatu, serta cairan antibakteri. Estimasi pengerjaan **2 – 3 Hari**. Langsung bawa ke workshop kami di Jl. Yusuf Bauty, Gowa ya!";
  }

  // Fast Clean
  if (text.includes("fast clean") || text.includes("cuci cepat") || text.includes("kilat")) {
    return "Paket **Fast Clean** tarifnya **Rp 20.000** kak. Fokus membersihkan bagian upper dan midsole luar dengan estimasi pengerjaan **1 – 2 Hari**. Cocok untuk sepatu harian yang baru kena debu atau lumpur ringan.";
  }

  // Unyellowing
  if (
    text.includes("unyellowing") ||
    text.includes("kuning") ||
    text.includes("kusam") ||
    text.includes("menguning") ||
    text.includes("putih")
  ) {
    return "Untuk sol atau sepatu putih yang menguning/kusam akibat oksidasi, kami rekomendasikan paket **Unyellowing (Rp 45.000, estimasi 3 – 4 Hari)**. Jika hanya noda kotor biasa di permukaan, paket **Deep Clean (Rp 30.000)** sudah sangat ampuh kak!";
  }

  // Repaint
  if (text.includes("repaint") || text.includes("cat") || text.includes("pudar") || text.includes("luntur")) {
    return "Untuk warna sepatu yang sudah pudar atau ingin dicat ulang, kami punya layanan **Repaint** seharga **Rp 75.000** dengan estimasi **4 – 5 Hari** (aman untuk bahan canvas, suede, maupun kulit/leather).";
  }

  // Price / Pricelist general
  if (
    text.includes("harga") ||
    text.includes("tarif") ||
    text.includes("biaya") ||
    text.includes("berapa") ||
    text.includes("pricelist") ||
    text.includes("katalog") ||
    text.includes("paket")
  ) {
    const list = SERVICES.map((s) => `• ${s.name}: ${s.price} (${s.duration})`).join("\n");
    return `Berikut daftar harga resmi ${BUSINESS_INFO.brand} kak:\n${list}\n\nSemua tarif transparan tanpa biaya tambahan tersembunyi. Kakak mau konsultasikan kondisi sepatunya yang mana?`;
  }

  // Location / Maps / Address
  if (
    text.includes("dimana") ||
    text.includes("lokasi") ||
    text.includes("alamat") ||
    text.includes("tempat") ||
    text.includes("maps") ||
    text.includes("rute") ||
    text.includes("posisi")
  ) {
    return `Workshop ${BUSINESS_INFO.brand} berlokasi di **${BUSINESS_INFO.address}**. Kakak bisa langsung klik tombol "Petunjuk Rute Maps" di website ini agar langsung diarahkan lewat Google Maps.`;
  }

  // Operational Hours
  if (
    text.includes("buka") ||
    text.includes("tutup") ||
    text.includes("jam") ||
    text.includes("operasional") ||
    text.includes("hari")
  ) {
    return `Workshop fisik kami buka setiap hari pukul **${BUSINESS_INFO.hours}** kak. Untuk konsultasi lewat AI website ini aktif **${BUSINESS_INFO.aiHours}** sehingga kakak bisa tanya kapan saja bahkan di malam hari.`;
  }

  // Payment / Booking / Antar Jemput
  if (
    text.includes("bayar") ||
    text.includes("qris") ||
    text.includes("transfer") ||
    text.includes("cash") ||
    text.includes("kasir") ||
    text.includes("order") ||
    text.includes("pesan")
  ) {
    return "Untuk transaksi dan pembayaran dilakukan langsung saat drop/ambil sepatu di kasir workshop Jl. Yusuf Bauty (menerima **Tunai & QRIS**). Kakak tidak perlu bayar DP online, cukup bawa sepatunya langsung ke toko atau chat admin via WhatsApp untuk janjian.";
  }

  // Suede / Leather / Material care
  if (text.includes("suede") || text.includes("kulit") || text.includes("leather") || text.includes("kanvas") || text.includes("canvas")) {
    return "Kami menerapkan metode *material-specific care* kak! Sepatu bahan suede, kulit (leather), maupun kanvas ditangani dengan sikat dan sabun khusus sesuai karakteristik bahannya agar warna dan lem sepatu tetap aman. Disarankan pilih **Deep Clean (Rp 30.000)**.";
  }

  // Duration
  if (text.includes("lama") || text.includes("selesai") || text.includes("estimasi")) {
    return "Estimasi pengerjaan kami: Fast Clean (1–2 hari), Deep Clean (2–3 hari), Unyellowing (3–4 hari), dan Repaint (4–5 hari) kak, tergantung tingkat noda dan kondisi bahan agar pengeringannya maksimal tanpa merusak lem.";
  }

  // Default fallback
  return `Terima kasih sudah menghubungi ${BUSINESS_INFO.brand}! Kami melayani Fast Clean (Rp 20rb), Deep Clean (Rp 30rb), Unyellowing (Rp 45rb), dan Repaint (Rp 75rb) di **${BUSINESS_INFO.shortAddress}** (Buka ${BUSINESS_INFO.hours}). Kakak boleh tanyakan soal harga paket, jenis bahan sepatu, atau rute menuju toko ya!`;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const history: ChatMessage[] = Array.isArray(body?.history) ? body.history.slice(-6) : [];

    if (!message) {
      return NextResponse.json({ error: "Pesan tidak boleh kosong." }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const systemInstruction = `Kamu adalah AI Receptionist resmi dr.shoezclean yang beroperasi 24 jam untuk melayani pelanggan di Gowa & Makassar.
Karakteristik jawaban: ramah, ringkas, informatif, memakai sapaan "kak", paham bahasa gaul, singkatan, dan typo (seperti brpa=berapa, hrga=harga, dc=deep clean, fc=fast clean, dmn=dimana, ces/ta).
Data resmi dr.shoezclean:
- Alamat: ${BUSINESS_INFO.address}
- Jam Buka Workshop: ${BUSINESS_INFO.hours} (Setiap Hari)
- Pembayaran: Tunai & QRIS langsung di kasir workshop (tidak ada transaksi online di website).
- Layanan & Harga:
  1. Fast Clean: Rp 20.000 (1–2 Hari) — upper & midsole luar.
  2. Deep Clean (Best Seller): Rp 30.000 (2–3 Hari) — total luar, dalam, insole, sol & tali + antibakteri.
  3. Unyellowing: Rp 45.000 (3–4 Hari) — hilangkan kuning oksidasi pada sol karet.
  4. Repaint: Rp 75.000 (4–5 Hari) — cat ulang warna pudar canvas/leather/suede.
Jawab secara langsung maksimal 3-4 kalimat agar nyaman dibaca di mobile.`;

        const contents = [
          ...history.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          {
            role: "user",
            parts: [{ text: message }],
          },
        ];

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents,
              generationConfig: { temperature: 0.4, maxOutputTokens: 300 },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return NextResponse.json({
              reply,
              normalized: normalizeIndonesianSlang(message),
              engine: "gemini",
            });
          }
        }
      } catch {
        // Fall through cleanly to local normalizer engine
      }
    }

    const reply = buildLocalFallbackReply(message);
    return NextResponse.json({
      reply,
      normalized: normalizeIndonesianSlang(message),
      engine: "local-normalizer",
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan memproses pesan." },
      { status: 500 }
    );
  }
}
