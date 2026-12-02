"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Robot,
  PaperPlaneTilt,
  X,
  ChatCircleDots,
  Tag,
  Clock,
  ArrowRight,
} from "@phosphor-icons/react";
import { BUSINESS_INFO, SERVICES } from "@/lib/services";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  showPricelist?: boolean;
  normalized?: string;
  correctionsCount?: number;
  toolsUsed?: string[];
}

const QUICK_PROMPTS = [
  "brpa hrga deep clean?",
  "express 1 hari brp?",
  "dmn alamat tokonya?",
  "sol kuning bs bersih?",
];

function renderFormattedText(content: string) {
  const parts = content.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={i} className="font-bold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

interface ChatbotProps {
  externalPrompt?: string | null;
  onClearExternalPrompt?: () => void;
}

export default function Chatbot({
  externalPrompt,
  onClearExternalPrompt,
}: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content: `Halo kak! Saya AI Receptionist ${BUSINESS_INFO.brand} (aktif 24 jam). Klik tombol "Lihat Pricelist" untuk cek semua menu harga resmi (Deep Clean mulai 19K, Express 1 Hari, Unyellowing, Repaint, & Repair), atau tanya langsung pakai singkatan!`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

  const showInteractivePricelist = () => {
    setIsOpen(true);
    const now = Date.now();
    setMessages((prev) => [
      ...prev,
      {
        id: `${now}-u-pl`,
        role: "user",
        content: "Lihat Pricelist & Menu Layanan Lengkap",
      },
      {
        id: `${now}-a-pl`,
        role: "assistant",
        content: `Berikut Price List resmi ${BUSINESS_INFO.brand} (${BUSINESS_INFO.shortAddress}). Klik layanan mana saja untuk tanya detailnya:`,
        showPricelist: true,
      },
    ]);
  };

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: `${Date.now()}-u`,
      role: "user",
      content: trimmed,
    };

    const nextHistory = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.slice(-6).map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      const replyText =
        data?.reply ||
        "Maaf kak, sistem sedang sibuk. Kakak bisa langsung kunjungi workshop kami di Jl. Yusuf Bauty, Gowa.";

      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-a`,
          role: "assistant",
          content: replyText,
          showPricelist: Boolean(data?.showPricelist),
          normalized: typeof data?.normalized === "string" ? data.normalized : undefined,
          correctionsCount: Array.isArray(data?.corrections) ? data.corrections.length : 0,
          toolsUsed: Array.isArray(data?.toolsUsed) ? data.toolsUsed : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: "assistant",
          content:
            "Koneksi terganggu sebentar kak. Silakan coba kirim ulang atau hubungi WhatsApp 0821-4840-5389.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (externalPrompt) {
      setIsOpen(true);
      sendMessage(externalPrompt);
      onClearExternalPrompt?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalPrompt]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      {/* Inline AI Receptionist Showcase Banner */}
      <section className="w-full bg-[#FFFFFF] py-14 md:py-20">
        <div className="max-w-7xl mx-auto px-5 md:px-10">
          <div className="bg-[#F7F7F7] border-2 border-[#000000] rounded-2xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6">
              <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#960101]">
                Asisten Konsultasi AI 24 Jam
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-[#000000] mt-2 tracking-[-0.03em]">
                Punya Pertanyaan di Luar Jam Buka Toko?
              </h2>
              <p className="mt-3 text-sm md:text-base text-[#555555] leading-relaxed">
                Tidak perlu menunggu pagi untuk cek tarif Deep Clean, Express 1 Hari,
                Unyellowing, Repaint, maupun Repair. Klik menu pricelist atau ketik
                pertanyaan singkat Anda langsung di bot.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={showInteractivePricelist}
                  className="inline-flex items-center gap-1.5 bg-[#960101] hover:bg-[#750101] text-[#FFFFFF] border-2 border-[#000000] text-xs font-bold px-4 py-2 rounded-lg transition-colors duration-200"
                >
                  <Tag size={15} weight="bold" />
                  <span>Lihat Pricelist di Bot</span>
                </button>
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => {
                      setIsOpen(true);
                      sendMessage(q);
                    }}
                    className="bg-[#FFFFFF] border-2 border-[#000000] hover:bg-[#960101] hover:border-[#960101] hover:text-[#FFFFFF] text-[#000000] text-xs font-bold px-3.5 py-2 rounded-lg transition-colors duration-200"
                  >
                    &ldquo;{q}&rdquo;
                  </button>
                ))}
              </div>
            </div>

            {/* Static Live Preview Card */}
            <div className="lg:col-span-6 bg-[#FFFFFF] border-2 border-[#000000] rounded-xl overflow-hidden">
              <div className="bg-[#960101] px-5 py-3.5 flex items-center justify-between text-[#FFFFFF]">
                <div className="flex items-center gap-2.5">
                  <Robot size={20} weight="bold" />
                  <span className="text-xs md:text-sm font-bold">
                    AI Receptionist dr.shoezclean — Online 24 Jam
                  </span>
                </div>
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFFFFF]" />
              </div>
              <div className="p-5 space-y-3">
                <div className="flex justify-end">
                  <div className="bg-[#000000] text-[#FFFFFF] text-xs font-bold px-4 py-2.5 rounded-lg max-w-[80%]">
                    brpa hrga deep clean express 1 hari?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-[#F7F7F7] border border-[#DDDDDD] text-[#000000] text-xs leading-relaxed px-4 py-3 rounded-lg max-w-[92%]">
                    Halo kak! Paket <strong className="text-[#960101]">Deep Clean Express (1 Hari)</strong>:
                    Silver Rp 33.000, Gold Rp 35.000, Platinum Rp 38.000, White Shoes Rp 40.000.
                    Untuk Regular (3–4 Hari) mulai Rp 19.000 saja!
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  <button
                    type="button"
                    onClick={showInteractivePricelist}
                    className="bg-[#960101] hover:bg-[#750101] text-[#FFFFFF] text-xs font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <Tag size={16} weight="bold" />
                    <span>Menu Pricelist</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(true)}
                    className="bg-[#000000] hover:bg-[#222222] text-[#FFFFFF] text-xs font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <ChatCircleDots size={16} weight="bold" />
                    <span>Mulai Chat AI</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Button (FAB) */}
      <motion.button
        type="button"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        transition={{ duration: 0.2, ease: "easeOut" }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Tutup jendela chat AI" : "Buka AI Receptionist 24 Jam"}
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 bg-[#960101] hover:bg-[#750101] text-[#FFFFFF] border-2 border-[#000000] px-5 py-3.5 rounded-full font-bold text-sm transition-colors duration-200"
      >
        {isOpen ? (
          <>
            <X size={20} weight="bold" />
            <span>Tutup AI</span>
          </>
        ) : (
          <>
            <Robot size={22} weight="bold" />
            <span>Tanya AI (24 Jam)</span>
          </>
        )}
      </motion.button>

      {/* Solid Floating Chat Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            role="dialog"
            aria-label="Asisten AI dr.shoezclean"
            className="fixed bottom-20 right-4 left-4 sm:left-auto sm:right-5 sm:w-[440px] z-50 bg-[#FFFFFF] border-2 border-[#000000] rounded-2xl overflow-hidden flex flex-col h-[580px] max-h-[82vh]"
          >
            {/* Header */}
            <div className="shrink-0 bg-[#960101] text-[#FFFFFF] px-4 py-3.5 flex items-center justify-between border-b-2 border-[#000000]">
              <div className="flex items-center gap-2.5">
                <Robot size={20} weight="bold" />
                <div>
                  <p className="text-sm font-bold leading-tight">
                    AI Receptionist dr.shoezclean
                  </p>
                  <p className="text-[11px] font-medium text-[#FFFFFF]">
                    Aktif 24 Jam · Menu Harga &amp; Konsultasi
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={showInteractivePricelist}
                  className="inline-flex items-center gap-1 bg-[#FFFFFF] text-[#000000] hover:bg-[#F7F7F7] px-2.5 py-1.5 rounded-md text-[11px] font-bold"
                >
                  <Tag size={13} weight="bold" className="text-[#960101]" />
                  <span>Pricelist</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Tutup dialog"
                  className="p-1.5 rounded-md bg-[#000000] text-[#FFFFFF] hover:bg-[#222222]"
                >
                  <X size={16} weight="bold" />
                </button>
              </div>
            </div>

            {/* Messages Container */}
            <div
              ref={scrollRef}
              className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3 bg-[#FFFFFF]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  } gap-2`}
                >
                  {msg.role === "assistant" &&
                    msg.correctionsCount !== undefined &&
                    msg.correctionsCount > 0 &&
                    msg.normalized && (
                      <div className="bg-[#FFFFFF] border border-[#000000] rounded-md px-2.5 py-1 text-[10px] font-semibold text-[#555555] max-w-[90%]">
                        Dipahami: <span className="text-[#000000]">&ldquo;{msg.normalized}&rdquo;</span>
                        {msg.toolsUsed && msg.toolsUsed.length > 0 && (
                          <span className="text-[#960101]"> · MCP: {msg.toolsUsed[0]}</span>
                        )}
                      </div>
                    )}

                  <div
                    className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs md:text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-[#000000] text-[#FFFFFF] font-semibold"
                        : "bg-[#F7F7F7] border border-[#DDDDDD] text-[#000000]"
                    }`}
                  >
                    {msg.role === "assistant"
                      ? renderFormattedText(msg.content)
                      : msg.content}
                  </div>

                  {/* Embedded Interactive Pricelist Menu inside Bot */}
                  {msg.showPricelist && (
                    <div className="w-full bg-[#FFFFFF] border-2 border-[#000000] rounded-xl overflow-hidden">
                      <div className="bg-[#000000] text-[#FFFFFF] px-3.5 py-2 flex items-center justify-between">
                        <span className="text-[11px] font-bold uppercase tracking-wider">
                          Price List Resmi dr.shoezclean
                        </span>
                        <span className="text-[10px] font-bold text-[#FFFFFF] bg-[#960101] px-2 py-0.5 rounded">
                          {SERVICES.length} Layanan
                        </span>
                      </div>
                      <div className="divide-y divide-[#DDDDDD]">
                        {SERVICES.map((svc) => (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() =>
                              sendMessage(`Kak, info detail dan harga ${svc.name}`)
                            }
                            className="w-full text-left px-3.5 py-3 bg-[#FFFFFF] hover:bg-[#F7F7F7] transition-colors"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <div className="flex items-center gap-1.5 min-w-0">
                                <span className="text-xs font-bold text-[#000000]">
                                  {svc.name}
                                </span>
                                {svc.bestSeller && (
                                  <span className="text-[9px] font-bold uppercase bg-[#960101] text-[#FFFFFF] px-1.5 py-0.5 rounded">
                                    Terlaris
                                  </span>
                                )}
                              </div>
                              <div className="shrink-0 flex items-center gap-1.5">
                                <span className="text-xs font-bold text-[#960101]">
                                  {svc.startingPrice}
                                </span>
                                <ArrowRight size={13} weight="bold" className="text-[#000000]" />
                              </div>
                            </div>

                            <div className="flex items-center gap-1 text-[10px] text-[#555555] mt-0.5">
                              <Clock size={11} weight="bold" className="text-[#960101]" />
                              <span>{svc.duration}</span>
                              <span>·</span>
                              <span>{svc.shortLabel}</span>
                            </div>

                            {/* Sub-tier prices summary */}
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {svc.tiers.map((t) => (
                                <span
                                  key={t.label}
                                  className="inline-block bg-[#F7F7F7] border border-[#DDDDDD] rounded px-1.5 py-0.5 text-[10px] text-[#000000]"
                                >
                                  {t.label}:{" "}
                                  <strong className="text-[#960101]">
                                    {t.price.replace("Rp ", "").replace(".000", "K")}
                                  </strong>
                                </span>
                              ))}
                            </div>
                          </button>
                        ))}
                      </div>
                      <div className="bg-[#F7F7F7] border-t border-[#DDDDDD] px-3.5 py-2 text-[10px] font-bold text-[#555555] flex items-center justify-between">
                        <span>WA Resmi: {BUSINESS_INFO.whatsappDisplay}</span>
                        <span>IG/TikTok: {BUSINESS_INFO.instagram}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="bg-[#F7F7F7] border border-[#DDDDDD] text-[#555555] text-xs font-semibold px-3.5 py-2.5 rounded-xl">
                    Sedang mengetik balasan...
                  </div>
                </div>
              )}
            </div>

            {/* Quick Suggestion Chips */}
            <div className="shrink-0 px-3 py-2.5 bg-[#F7F7F7] border-t border-[#DDDDDD] flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={showInteractivePricelist}
                className="inline-flex items-center gap-1 bg-[#960101] border border-[#000000] hover:bg-[#750101] text-[#FFFFFF] text-[11px] font-bold px-2.5 py-1 rounded-md transition-colors duration-150"
              >
                <Tag size={12} weight="bold" />
                <span>Lihat Pricelist</span>
              </button>
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="bg-[#FFFFFF] border border-[#000000] hover:bg-[#960101] hover:border-[#960101] hover:text-[#FFFFFF] text-[#000000] text-[11px] font-bold px-2.5 py-1 rounded-md transition-colors duration-150"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 p-3 bg-[#FFFFFF] border-t-2 border-[#000000] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ketik pertanyaan (cth: pricelist / brpa dc?)..."
                className="flex-1 bg-[#FFFFFF] border-2 border-[#DDDDDD] focus:border-[#000000] rounded-lg px-3 py-2.5 text-xs md:text-sm text-[#000000] placeholder:text-[#888888] focus:outline-none"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Kirim pesan"
                className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#960101] hover:bg-[#750101] disabled:opacity-40 text-[#FFFFFF] transition-colors duration-150 shrink-0"
              >
                <PaperPlaneTilt size={18} weight="bold" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
