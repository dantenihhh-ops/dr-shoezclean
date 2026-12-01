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
  exp: "express",
  ekspres: "express",
  kilat: "express",
  reg: "regular",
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
    /^(halo|hai|hi|assalamualaikum|permisi|pagi|siang|sore|malam|p|tes)\b/.test(text) &&
    text.split(" ").length <= 3
  ) {
    return `Halo kak! Selamat datang di AI Receptionist ${BUSINESS_INFO.brand}. Kakak mau cek Price List resmi, tanya estimasi paket Express 1 Hari, atau butuh rute ke ${BUSINESS_INFO.shortAddress}?`;
  }

  // Deep Clean (Regular vs Express)
  if (text.includes("deep clean") || text.includes("cuci total") || text.includes("luar dalam")) {
    if (text.includes("express") || text.includes("1 hari") || text.includes("cepat") || text.includes("besok")) {
      return "Paket **Deep Clean Express (Selesai 1 Hari)** kak:\n• Silver: Rp 33.000\n• Gold: Rp 35.000\n• Platinum: Rp 38.000\n• White Shoes: Rp 40.000\nSudah termasuk cuci luar-dalam + antibakteri ya kak!";
    }
    return "Berikut tarif **Deep Clean (Cuci Luar Dalam)** kak:\n• **Regular (3–4 Hari)**: Silver 19K · Gold 22K · Platinum 25K · White Shoes 26K\n• **Express (1 Hari)**: Silver 33K · Gold 35K · Platinum 38K · White Shoes 40K\nKakak mau pilih yang Regular atau Express 1 Hari?";
  }

  // Fast Clean (Express 1 Hari)
  if (text.includes("fast clean") || text.includes("cuci luar saja")) {
    return "Paket **Fast Clean (Cuci Luar Saja — Express 1 Hari)** kak:\n• Silver: Rp 27.000\n• Gold: Rp 29.000\n• Platinum: Rp 31.000\n• White Shoes: Rp 33.000\nCocok kalau butuh cepat hanya cuci bagian luar sepatu!";
  }

  // Express general
  if (text.includes("express") || text.includes("1 hari") || text.includes("sehari")) {
    return "Kami punya 2 pilihan **Express 1 Hari Selesai** kak:\n1. **Fast Clean Express** (Cuci Luar Saja): 27K – 33K\n2. **Deep Clean Express** (Cuci Luar Dalam): 33K – 40K\nTersedia kategori Silver, Gold, Platinum, dan White Shoes.";
  }

  // Unyellowing
  if (
    text.includes("unyellowing") ||
    text.includes("kuning") ||
    text.includes("kusam") ||
    text.includes("menguning") ||
    text.includes("midsole")
  ) {
    return "Untuk midsole yang menguning/kusam, kami ada paket **Unyellowing (Midsole Balik Putih)** tarif **Premium Rp 40.000** dengan estimasi pengerjaan **4 – 6 Hari** kak!";
  }

  // Repaint
  if (text.includes("repaint") || text.includes("cat") || text.includes("pudar") || text.includes("luntur")) {
    return "Untuk layanan **Repaint (7 – 10 Hari)** tarif resminya:\n• Mid Sole: Rp 100.000\n• Canvas / Mesh: Rp 120.000\n• Checkerboard: Rp 130.000\n• Suede: Rp 150.000\nMau konsultasi warna sepatu kakak lewat WA di 0821-4840-5389?";
  }

  // Repair (Lem / Ganti Sol / Jahit)
  if (text.includes("repair") || text.includes("lem") || text.includes("reglue") || text.includes("jahit") || text.includes("jebol") || text.includes("rusak") || text.includes("ganti sol")) {
    return "Kami melayani **Repair Sepatu (7 – 10 Hari)** untuk **Lem (Reglue), Ganti Sol, dan Jahit Sepatu** kak. Tarifnya menyesuaikan tingkat kerusakan — silakan kirim foto sepatunya ke WhatsApp resmi **0821-4840-5389** atau bawa langsung ke workshop Jl. Yusuf Bauty.";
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
    const list = SERVICES.map((s) => `• ${s.name}: ${s.startingPrice} (${s.duration})`).join("\n");
    return `Berikut ringkasan Price List resmi ${BUSINESS_INFO.brand} kak:\n${list}\n\nLihat tabel lengkap di kartu Pricelist di bawah ya!`;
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
    return `Workshop ${BUSINESS_INFO.brand} berlokasi di **${BUSINESS_INFO.address}**. Kakak bisa klik tombol "Petunjuk Rute Maps" di website ini atau hubungi WA **${BUSINESS_INFO.whatsappDisplay}**.`;
  }

  // Operational Hours
  if (
    text.includes("buka") ||
    text.includes("tutup") ||
    text.includes("jam") ||
    text.includes("operasional") ||
    text.includes("hari")
  ) {
    return `Workshop fisik kami buka setiap hari pukul **${BUSINESS_INFO.hours}** WITA kak. Asisten AI di website ini aktif **${BUSINESS_INFO.aiHours}**.`;
  }

  // Payment
  if (
    text.includes("bayar") ||
    text.includes("qris") ||
    text.includes("transfer") ||
    text.includes("cash") ||
    text.includes("kasir")
  ) {
    return "Pembayaran dilakukan langsung di kasir workshop Jl. Yusuf Bauty (menerima **Tunai & QRIS**) saat drop atau ambil sepatu kak.";
  }

  return `Terima kasih sudah menghubungi ${BUSINESS_INFO.brand}! Kami melayani Deep Clean Regular (mulai 19K), Express 1 Hari (mulai 27K), Unyellowing (40K), Repaint (mulai 100K), dan Repair. Klik tombol **Pricelist** di atas atau hubungi WA **${BUSINESS_INFO.whatsappDisplay}** ya kak!`;
}

function wantsPricelist(normalizedText: string): boolean {
  return (
    normalizedText.includes("pricelist") ||
    normalizedText.includes("daftar harga") ||
    normalizedText.includes("menu harga") ||
    normalizedText.includes("list harga") ||
    normalizedText.includes("katalog") ||
    (normalizedText.includes("harga") &&
      !normalizedText.includes("deep clean") &&
      !normalizedText.includes("fast clean") &&
      !normalizedText.includes("unyellowing") &&
      !normalizedText.includes("repaint") &&
      !normalizedText.includes("repair"))
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const history: ChatMessage[] = Array.isArray(body?.history) ? body.history.slice(-6) : [];

    if (!message) {
      return NextResponse.json({ error: "Pesan tidak boleh kosong." }, { status: 400 });
    }

    const normalized = normalizeIndonesianSlang(message);
    const showPricelist = wantsPricelist(normalized);

    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      try {
        const systemInstruction = `Kamu adalah AI Receptionist resmi dr.shoezclean yang beroperasi 24 jam di Gowa.
Data resmi:
- Alamat: ${BUSINESS_INFO.address}
- Jam Buka: ${BUSINESS_INFO.hours} | WhatsApp: ${BUSINESS_INFO.whatsappDisplay} | IG/TikTok: ${BUSINESS_INFO.instagram}
- Price List Resmi:
  1. Deep Clean Regular (3-4 Hari): Silver 19K, Gold 22K, Platinum 25K, White Shoes 26K
  2. Deep Clean Express (1 Hari): Silver 33K, Gold 35K, Platinum 38K, White Shoes 40K
  3. Fast Clean Express (1 Hari): Silver 27K, Gold 29K, Platinum 31K, White Shoes 33K
  4. Unyellowing Premium (4-6 Hari): 40K
  5. Repaint (7-10 Hari): Mid Sole 100K, Canvas/Mesh 120K, Checkerboard 130K, Suede 150K
  6. Repair (7-10 Hari): Lem, Ganti Sol, Jahit (sesuai kondisi)
Jawab ramah memakai sapaan "kak" dan pahami singkatan/typo.`;

        const contents = [
          ...history.map((m) => ({
            role: m.role === "assistant" ? "model" : "user",
            parts: [{ text: m.content }],
          })),
          { role: "user", parts: [{ text: message }] },
        ];

        const geminiRes = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: systemInstruction }] },
              contents,
              generationConfig: { temperature: 0.4, maxOutputTokens: 350 },
            }),
          }
        );

        if (geminiRes.ok) {
          const data = await geminiRes.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return NextResponse.json({
              reply,
              normalized,
              showPricelist,
              engine: "gemini",
            });
          }
        }
      } catch {
        // Fall through to local engine
      }
    }

    const reply = buildLocalFallbackReply(message);
    return NextResponse.json({
      reply,
      normalized,
      showPricelist,
      engine: "local-normalizer",
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan memproses pesan." },
      { status: 500 }
    );
  }
}
