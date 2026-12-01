import { NextRequest, NextResponse } from "next/server";
import { GoogleGenAI, Interactions } from "@google/genai";
import { BUSINESS_INFO } from "@/lib/services";
import { normalizeCustomerQuery } from "@/lib/typo-normalizer";
import { MCP_TOOLS, executeMcpTool } from "@/lib/mcp-tools";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

const GEMINI_MODEL_CANDIDATES = [
  "gemini-3.5-flash-lite",
  "gemini-4-hydrogen",
  "gemini-3.1-flash-lite",
];

const SYSTEM_INSTRUCTION = `Kamu adalah AI Receptionist resmi ${BUSINESS_INFO.brand} di Kabupaten Gowa, Sulawesi Selatan (beroperasi 24 jam nonstop).
Aturan WAJIB:
1. Selalu gunakan bahasa Indonesia yang ramah, santai, sopan, dan gunakan sapaan "kak".
2. Pelanggan sering mengetik dengan singkatan, bahasa gaul Makassar/Gowa, dan typo (misalnya "brpa hrga dc?", "almt dmna ces?", "sol kng bsa?"). Kamu juga akan menerima hasil normalisasi pertanyaan pelanggan untuk memastikan maksudnya terbaca akurat.
3. JANGAN PERNAH mengarang harga, durasi, alamat, atau jam buka. SELALU panggil tool MCP yang tersedia (get_pricelist, recommend_treatment, get_workshop_status) terlebih dahulu untuk mengambil data resmi sebelum menjawab pertanyaan spesifik.
4. Jika pelanggan menanyakan kerusakan sepatu (Repair: Lem, Ganti Sol, Jahit), sampaikan estimasi 7-10 hari dan arahkan untuk kirim foto ke WhatsApp resmi 0821-4840-5389 atau bawa langsung ke workshop Jl. Yusuf Bauty.
5. Jawab ringkas, terstruktur (poin jika menyebutkan beberapa tarif), dan nyaman dibaca di layar HP.`;

function wantsPricelistCard(normalizedText: string): boolean {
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

function buildMcpFallbackReply(normalizedText: string): {
  reply: string;
  toolsUsed: string[];
} {
  const toolsUsed: string[] = [];

  // 1. Salam singkat
  if (
    /^(halo|hai|hi|assalamualaikum|permisi|pagi|siang|sore|malam|p|tes)\b/.test(
      normalizedText
    ) &&
    normalizedText.split(" ").length <= 3
  ) {
    const status = executeMcpTool("get_workshop_status");
    toolsUsed.push("get_workshop_status");
    return {
      reply: `Halo kak! Selamat datang di AI Receptionist ${BUSINESS_INFO.brand} (aktif 24 jam). Saat ini pukul ${status.currentTimeWita} — status workshop: **${status.isOpen ? "BUKA" : "TUTUP (Buka 10.00–21.00 WITA)"}**.\nKakak mau cek Price List resmi, konsultasi keluhan sepatu, atau cari rute ke ${BUSINESS_INFO.shortAddress}?`,
      toolsUsed,
    };
  }

  // 2. Cek jam buka / status operasional / lokasi / pembayaran
  if (
    /(dimana|lokasi|alamat|maps|rute|buka|tutup|jam|operasional|bayar|qris|whatsapp)/.test(
      normalizedText
    ) &&
    !/(deep clean|fast clean|unyellowing|repaint|repair|harga|berapa|kuning|jebol)/.test(
      normalizedText
    )
  ) {
    const ws = executeMcpTool("get_workshop_status");
    toolsUsed.push("get_workshop_status");
    return {
      reply: `Info Workshop **${BUSINESS_INFO.brand}**:\n• Status Sekarang (${ws.currentTimeWita}): **${ws.statusLabel}**\n• Alamat: **${ws.address}**\n• Pembayaran: Tunai & QRIS di kasir workshop\n• WhatsApp Resmi: **${ws.whatsapp}**\nKlik tombol "Petunjuk Rute Maps" di halaman untuk navigasi langsung ya kak!`,
      toolsUsed,
    };
  }

  // 3. Layanan spesifik: Deep Clean
  if (normalizedText.includes("deep clean") || normalizedText.includes("luar dalam")) {
    const urgent = /(express|1 hari|besok|cepat)/.test(normalizedText);
    const data = executeMcpTool("get_pricelist", {
      category: urgent ? "deep-clean-express" : "all",
    }) as {
      services: Array<{ name: string; duration: string; tiers: Array<{ label: string; price: string }> }>;
    };
    toolsUsed.push("get_pricelist");

    if (urgent) {
      const svc = data.services[0];
      const tiersTxt = svc.tiers.map((t) => `${t.label} ${t.price}`).join(" · ");
      return {
        reply: `Paket **${svc.name} (${svc.duration})**:\n${tiersTxt}\nSudah termasuk cuci luar-dalam, insole, tali, dan cairan antibakteri kak!`,
        toolsUsed,
      };
    }

    return {
      reply:
        "Berikut tarif resmi **Deep Clean (Cuci Luar Dalam)** kak:\n• **Regular (3–4 Hari)**: Silver 19K · Gold 22K · Platinum 25K · White Shoes 26K\n• **Express (1 Hari)**: Silver 33K · Gold 35K · Platinum 38K · White Shoes 40K\nKakak mau ambil yang Regular atau Express 1 Hari?",
      toolsUsed,
    };
  }

  // 4. Layanan spesifik: Fast Clean
  if (normalizedText.includes("fast clean") || normalizedText.includes("luar saja")) {
    const data = executeMcpTool("get_pricelist", {
      category: "fast-clean-express",
    }) as {
      services: Array<{ name: string; duration: string; tiers: Array<{ label: string; price: string }> }>;
    };
    toolsUsed.push("get_pricelist");
    const svc = data.services[0];
    const tiersTxt = svc.tiers.map((t) => `${t.label} ${t.price}`).join(" · ");
    return {
      reply: `Paket **${svc.name} (${svc.duration})** — khusus cuci bagian luar:\n${tiersTxt}\nPraktis dan cepat kalau sepatu kakak butuh langsung dipakai!`,
      toolsUsed,
    };
  }

  // 5. Layanan Express umum
  if (/(express|1 hari|besok)/.test(normalizedText)) {
    executeMcpTool("get_pricelist", { category: "express" });
    toolsUsed.push("get_pricelist");
    return {
      reply:
        "Kami punya 2 pilihan paket **Express 1 Hari Selesai** kak:\n1. **Fast Clean Express** (Cuci Luar Saja): 27K – 33K\n2. **Deep Clean Express** (Cuci Luar Dalam): 33K – 40K\n(Tersedia kategori Silver, Gold, Platinum, dan White Shoes).",
      toolsUsed,
    };
  }

  // 6. Diagnosis kondisi / keluhan sepatu (Unyellowing, Repaint, Repair, Suede, Kotor)
  if (
    /(kuning|kusam|putih|unyellowing|repaint|cat|pudar|luntur|checkerboard|suede|canvas|midsole|repair|lem|reglue|jahit|jebol|lepas|rusak|sol)/.test(
      normalizedText
    )
  ) {
    const diag = executeMcpTool("recommend_treatment", {
      condition: normalizedText,
    }) as {
      recommendations: Array<{
        service: string;
        reason: string;
        priceRange: string;
        duration: string;
      }>;
      note: string;
    };
    toolsUsed.push("recommend_treatment");

    const lines = diag.recommendations
      .map((r) => `• **${r.service}** (${r.priceRange} · ${r.duration})\n  ${r.reason}`)
      .join("\n");

    return {
      reply: `Berdasarkan kondisi yang kakak jelaskan, berikut rekomendasi treatment dari kami:\n${lines}\n\n${diag.note}`,
      toolsUsed,
    };
  }

  // 7. Tanya Pricelist umum
  if (/(pricelist|harga|tarif|biaya|berapa|katalog|paket)/.test(normalizedText)) {
    const pl = executeMcpTool("get_pricelist", { category: "all" }) as {
      services: Array<{ name: string; startingPrice: string; duration: string }>;
    };
    toolsUsed.push("get_pricelist");
    const summary = pl.services
      .map((s) => `• ${s.name}: ${s.startingPrice} (${s.duration})`)
      .join("\n");
    return {
      reply: `Berikut ringkasan Price List resmi **${BUSINESS_INFO.brand}** kak:\n${summary}\n\nCek rincian kategori Silver/Gold/Platinum/White Shoes pada kartu Pricelist di bawah ya!`,
      toolsUsed,
    };
  }

  // 8. Default fallback dengan status & info
  executeMcpTool("get_workshop_status");
  toolsUsed.push("get_workshop_status");
  return {
    reply: `Terima kasih sudah menghubungi **${BUSINESS_INFO.brand}**! Kami melayani Deep Clean (mulai 19K), Express 1 Hari (mulai 27K), Unyellowing (40K), Repaint (mulai 100K), dan Repair di **${BUSINESS_INFO.shortAddress}** (Buka ${BUSINESS_INFO.hours}). Kakak bisa klik tombol **Pricelist** atau tanya lewat WhatsApp **${BUSINESS_INFO.whatsappDisplay}**.`,
    toolsUsed,
  };
}

async function runGeminiWithMcpTools(
  rawMessage: string,
  normalizedQuery: string,
  history: ChatMessage[]
): Promise<{ reply: string; toolsUsed: string[]; model: string } | null> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  const ai = new GoogleGenAI({ apiKey });

  // Convert MCP tool schemas into Gemini Interactions function declarations
  const geminiTools: Interactions.Tool[] = MCP_TOOLS.map((tool) => ({
    type: "function",
    name: tool.name,
    description: tool.description,
    parameters: tool.inputSchema,
  }));

  const baseSteps: Interactions.Step[] = history.slice(-4).map((m) => ({
    type: m.role === "assistant" ? "model_output" : "user_input",
    content: [{ type: "text", text: m.content }],
  }));

  const enrichedUserText =
    normalizedQuery && normalizedQuery !== rawMessage.toLowerCase().trim()
      ? `${rawMessage}\n\n[Catatan Normalisasi Typo/Singkatan: "${normalizedQuery}"]`
      : rawMessage;

  baseSteps.push({
    type: "user_input",
    content: [{ type: "text", text: enrichedUserText }],
  });

  for (const model of GEMINI_MODEL_CANDIDATES) {
    try {
      const steps: Interactions.Step[] = [...baseSteps];
      const toolsUsed: string[] = [];

      // Up to 3 tool-calling turns (per official Interactions SDK pattern)
      for (let round = 0; round < 3; round++) {
        const interaction = await ai.interactions.create({
          model,
          input: steps,
          system_instruction: SYSTEM_INSTRUCTION,
          tools: geminiTools,
          store: false,
          generation_config: {
            temperature: 0.3,
            max_output_tokens: 450,
          },
        });

        if (interaction.steps) {
          steps.push(...interaction.steps);
        }

        const functionCalls = (interaction.steps || []).filter(
          (s): s is Interactions.FunctionCallStep => s.type === "function_call"
        );

        if (functionCalls.length === 0) {
          const textOut = interaction.output_text?.trim();
          if (textOut) {
            return { reply: textOut, toolsUsed, model };
          }
          break;
        }

        for (const fc of functionCalls) {
          toolsUsed.push(fc.name);
          const toolResult = executeMcpTool(fc.name, fc.arguments || {});
          steps.push({
            type: "function_result",
            name: fc.name,
            call_id: fc.id,
            result: JSON.stringify(toolResult),
          });
        }
      }
    } catch (err) {
      console.warn(`Model ${model} unavailable, trying next fallback:`, err);
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    const history: ChatMessage[] = Array.isArray(body?.history)
      ? body.history.slice(-6)
      : [];

    if (!message) {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    // 1. Jalankan Typo & Slang Normalizer terlebih dahulu
    const norm = normalizeCustomerQuery(message);
    const showPricelist = wantsPricelistCard(norm.normalized);

    // 2. Coba Gemini AI (`gemini-4-hydrogen`) + MCP Function Calling jika GEMINI_API_KEY aktif
    try {
      const geminiResult = await runGeminiWithMcpTools(
        message,
        norm.normalized,
        history
      );
      if (geminiResult) {
        return NextResponse.json({
          reply: geminiResult.reply,
          normalized: norm.normalized,
          corrections: norm.corrections,
          toolsUsed: geminiResult.toolsUsed,
          showPricelist,
          engine: `${geminiResult.model}+mcp`,
        });
      }
    } catch (err) {
      console.error("Gemini API error, falling back to MCP local engine:", err);
    }

    // 3. Fallback deterministik menggunakan MCP tools yang sama
    const fallback = buildMcpFallbackReply(norm.normalized);
    return NextResponse.json({
      reply: fallback.reply,
      normalized: norm.normalized,
      corrections: norm.corrections,
      toolsUsed: fallback.toolsUsed,
      showPricelist,
      engine: "mcp-local-normalizer",
    });
  } catch {
    return NextResponse.json(
      { error: "Terjadi kesalahan memproses pesan." },
      { status: 500 }
    );
  }
}
