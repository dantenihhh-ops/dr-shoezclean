import { BUSINESS_INFO, SERVICES } from "@/lib/services";

export interface McpToolDefinition {
  name: string;
  description: string;
  inputSchema: {
    type: "object";
    properties: Record<string, unknown>;
    required?: string[];
  };
}

export const MCP_SERVER_INFO = {
  name: "dr-shoezclean-mcp",
  version: "1.0.0",
  description:
    "Model Context Protocol server resmi dr.shoezclean Gowa untuk pricelist, diagnosis perawatan sepatu, dan status operasional workshop.",
};

export const MCP_TOOLS: McpToolDefinition[] = [
  {
    name: "get_pricelist",
    description:
      "Mengambil daftar harga resmi dan durasi pengerjaan layanan dr.shoezclean (Deep Clean Regular/Express, Fast Clean Express, Unyellowing, Repaint, Repair). Gunakan ini setiap kali pelanggan bertanya soal harga, tarif, promo, atau paket.",
    inputSchema: {
      type: "object",
      properties: {
        category: {
          type: "string",
          enum: [
            "all",
            "deep-clean-regular",
            "deep-clean-express",
            "fast-clean-express",
            "unyellowing",
            "repaint",
            "repair",
            "express",
          ],
          description:
            "Filter kategori layanan tertentu atau 'all' untuk seluruh daftar harga.",
        },
        tier: {
          type: "string",
          description:
            "Filter opsional kategori sepatu/bahan seperti Silver, Gold, Platinum, White Shoes, Suede, Canvas.",
        },
      },
    },
  },
  {
    name: "recommend_treatment",
    description:
      "Mendiagnosis kondisi, noda, bahan sepatu, atau kerusakan fisik dan merekomendasikan paket perawatan dr.shoezclean yang paling tepat beserta estimasi harga dan waktu.",
    inputSchema: {
      type: "object",
      properties: {
        condition: {
          type: "string",
          description:
            "Keluhan pelanggan (misal: sol menguning, kotor lumpur, butuh besok, warna pudar, lem lepas, bahan suede/kulit).",
        },
        urgent_1_day: {
          type: "boolean",
          description: "True jika pelanggan butuh selesai cepat dalam 1 hari (Express).",
        },
      },
      required: ["condition"],
    },
  },
  {
    name: "get_workshop_status",
    description:
      "Mengecek status jam buka workshop dr.shoezclean saat ini berdasarkan waktu WITA (Makassar/Gowa), serta mengambil alamat Jl. Yusuf Bauty, link Google Maps, kontak WhatsApp resmi, dan metode pembayaran.",
    inputSchema: {
      type: "object",
      properties: {},
    },
  },
];

export const MCP_RESOURCES = [
  {
    uri: "shoezclean://pricelist/official",
    name: "Price List Resmi dr.shoezclean",
    description: "Data resmi tarif seluruh paket pencucian, unyellowing, repaint, dan repair.",
    mimeType: "application/json",
  },
  {
    uri: "shoezclean://workshop/profile",
    name: "Profil & Lokasi Workshop dr.shoezclean Gowa",
    description: "Alamat lengkap Jl. Yusuf Bauty, jam operasional WITA, WA, dan link Google Maps.",
    mimeType: "application/json",
  },
];

function getWitaStatus() {
  const now = new Date();
  const witaFormatter = new Intl.DateTimeFormat("id-ID", {
    timeZone: "Asia/Makassar",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "long",
    hour12: false,
  });

  const parts = witaFormatter.formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? "12");
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? "0");
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Hari ini";

  const isOpen = hour >= 10 && hour < 21;
  const formattedTime = `${String(hour).padStart(2, "0")}.${String(minute).padStart(2, "0")} WITA`;

  return {
    currentTimeWita: formattedTime,
    day: weekday,
    isOpen,
    statusLabel: isOpen
      ? "BUKA SEKARANG (Siap menerima drop sepatu)"
      : "SEDANG TUTUP (Workshop buka pukul 10.00 – 21.00 WITA, namun AI Chatbot siap melayani 24 jam)",
    operationalHours: BUSINESS_INFO.hours,
    aiHours: BUSINESS_INFO.aiHours,
    address: BUSINESS_INFO.address,
    mapsUrl: BUSINESS_INFO.mapsUrl,
    whatsapp: BUSINESS_INFO.whatsappDisplay,
    instagram: BUSINESS_INFO.instagram,
    tiktok: BUSINESS_INFO.tiktok,
    paymentMethods: ["Tunai di Kasir Workshop", "QRIS di Kasir Workshop"],
  };
}

export function executeMcpTool(
  toolName: string,
  args: Record<string, unknown> = {}
): Record<string, unknown> {
  if (toolName === "get_pricelist") {
    const category = String(args.category || "all").toLowerCase();
    const tierFilter = args.tier ? String(args.tier).toLowerCase() : null;

    let filtered = SERVICES;
    if (category === "express") {
      filtered = SERVICES.filter((s) => s.express);
    } else if (category !== "all") {
      filtered = SERVICES.filter((s) => s.id === category);
    }

    const items = filtered.map((svc) => ({
      id: svc.id,
      name: svc.name,
      shortLabel: svc.shortLabel,
      duration: svc.duration,
      startingPrice: svc.startingPrice,
      tiers: tierFilter
        ? svc.tiers.filter((t) => t.label.toLowerCase().includes(tierFilter))
        : svc.tiers,
    }));

    return {
      brand: BUSINESS_INFO.brand,
      totalServices: items.length,
      services: items,
      whatsappForBooking: BUSINESS_INFO.whatsappDisplay,
    };
  }

  if (toolName === "recommend_treatment") {
    const condition = String(args.condition || "").toLowerCase();
    const urgent = Boolean(args.urgent_1_day) || /(express|1 hari|sehari|besok|cepat|kilat|buruan)/.test(condition);

    const recommendations: Array<{ service: string; reason: string; priceRange: string; duration: string }> = [];

    if (/(kuning|unyellow|oksidasi|kusam)/.test(condition)) {
      recommendations.push({
        service: "Unyellowing (Midsole Balik Putih)",
        reason: "Mengatasi noda kuning akibat oksidasi pada midsole karet agar kembali putih cerah.",
        priceRange: "Premium Rp 40.000",
        duration: "4 – 6 Hari",
      });
    }

    if (/(pudar|luntur|cat|repaint|ganti warna|checkerboard)/.test(condition)) {
      recommendations.push({
        service: "Repaint (Cat Ulang)",
        reason: "Mengembalikan kepekatan warna yang pudar pada Mid Sole, Canvas/Mesh, Checkerboard, atau Suede.",
        priceRange: "Rp 100.000 – Rp 150.000 (tergantung bahan)",
        duration: "7 – 10 Hari",
      });
    }

    if (/(lem|reglue|jebol|lepas|ganti sol|sol rusak|sol sobek|sol mangap|jahit|rusak|sobek)/.test(condition)) {
      recommendations.push({
        service: "Repair (Lem / Ganti Sol / Jahit)",
        reason: "Perbaikan fisik sol lepas, pengeleman ulang, atau penjahitan bagian sepatu yang rusak.",
        priceRange: "Menyesuaikan kondisi (kirim foto via WA 0821-4840-5389)",
        duration: "7 – 10 Hari",
      });
    }

    if (recommendations.length === 0 || /(kotor|lumpur|bau|suede|kulit|leather|kanvas|canvas|dalam|luar|cuci)/.test(condition)) {
      if (urgent) {
        if (/(luar saja|ringan|debu)/.test(condition)) {
          recommendations.push({
            service: "Fast Clean (Express 1 Hari)",
            reason: "Pembersihan cepat bagian luar (upper & midsole) selesai dalam 1 hari.",
            priceRange: "Silver 27K · Gold 29K · Platinum 31K · White Shoes 33K",
            duration: "Express 1 Hari",
          });
        } else {
          recommendations.push({
            service: "Deep Clean (Express 1 Hari)",
            reason: "Pembersihan total luar-dalam & antibakteri dengan prioritas selesai dalam 1 hari.",
            priceRange: "Silver 33K · Gold 35K · Platinum 38K · White Shoes 40K",
            duration: "Express 1 Hari",
          });
        }
      } else {
        recommendations.push({
          service: "Deep Clean (Regular — Best Seller)",
          reason: "Pembersihan menyeluruh luar, dalam, insole, sol, & tali sepatu + antibakteri yang aman untuk Canvas, Suede, maupun Leather.",
          priceRange: "Silver 19K · Gold 22K · Platinum 25K · White Shoes 26K",
          duration: "3 – 4 Hari",
        });
      }
    }

    return {
      analyzedCondition: condition,
      urgent1Day: urgent,
      recommendations,
      note: "Untuk menentukan kategori Silver/Gold/Platinum atau mengecek kondisi Repair, kakak bisa bawa langsung ke workshop Jl. Yusuf Bauty atau kirim foto ke WA 0821-4840-5389.",
    };
  }

  if (toolName === "get_workshop_status") {
    return getWitaStatus();
  }

  return { error: `Unknown tool: ${toolName}` };
}

export function readMcpResource(uri: string): { content: string; mimeType: string } | null {
  if (uri === "shoezclean://pricelist/official") {
    return {
      mimeType: "application/json",
      content: JSON.stringify(SERVICES, null, 2),
    };
  }
  if (uri === "shoezclean://workshop/profile") {
    return {
      mimeType: "application/json",
      content: JSON.stringify(getWitaStatus(), null, 2),
    };
  }
  return null;
}
