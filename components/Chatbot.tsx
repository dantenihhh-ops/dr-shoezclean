"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Robot, PaperPlaneTilt, X, ChatCircleDots } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "@/lib/services";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const QUICK_PROMPTS = [
  "brpa hrga deep clean?",
  "dmn alamat tokonya?",
  "sol kuning bs bersih?",
  "buka jam brp kak?",
];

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
      content: `Halo kak! Saya AI Receptionist ${BUSINESS_INFO.brand} (aktif 24 jam). Tanya apa saja soal daftar harga, estimasi selesai, atau rute ke Jl. Yusuf Bauty — boleh pakai singkatan ya!`,
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isOpen]);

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
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `${Date.now()}-err`,
          role: "assistant",
          content:
            "Koneksi terganggu sebentar kak. Silakan coba kirim ulang atau buka Google Maps ke Jl. Yusuf Bauty, Gowa.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Handle package selection trigger from Catalog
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
      {/* Inline AI Receptionist Showcase Banner (matches Figcraft Design) */}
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
                Tidak perlu menunggu pagi untuk cek tarif atau tanya jenis bahan
                sepatu. Asisten AI kami memahami singkatan serta bahasa sehari-hari
                pelanggan Gowa &amp; Makassar dan menjawab otomatis dalam hitungan detik.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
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
                    brpa hrga cuci sepatu putih kusam?
                  </div>
                </div>
                <div className="flex justify-start">
                  <div className="bg-[#F7F7F7] border border-[#DDDDDD] text-[#000000] text-xs leading-relaxed px-4 py-3 rounded-lg max-w-[90%]">
                    Halo kak! Untuk sepatu putih kusam kami sarankan paket{" "}
                    <strong className="text-[#960101]">Unyellowing (Rp 45.000)</strong>{" "}
                    atau <strong className="text-[#960101]">Deep Clean (Rp 30.000)</strong>.
                    Lokasi workshop kami di Jl. Yusuf Bauty, Gowa!
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(true)}
                  className="w-full mt-2 bg-[#000000] hover:bg-[#960101] text-[#FFFFFF] text-xs font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                >
                  <ChatCircleDots size={16} weight="bold" />
                  <span>Mulai Chat Sekarang dengan Asisten AI</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Action Button (FAB) — Bottom Right Solid Red */}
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
            className="fixed bottom-20 right-4 left-4 sm:left-auto sm:right-5 sm:w-[400px] z-50 bg-[#FFFFFF] border-2 border-[#000000] rounded-2xl overflow-hidden flex flex-col max-h-[75vh]"
          >
            {/* Header */}
            <div className="bg-[#960101] text-[#FFFFFF] px-4 py-3.5 flex items-center justify-between border-b-2 border-[#000000]">
              <div className="flex items-center gap-2.5">
                <Robot size={20} weight="bold" />
                <div>
                  <p className="text-sm font-bold leading-tight">
                    AI Receptionist dr.shoezclean
                  </p>
                  <p className="text-[11px] font-medium text-[#FFFFFF]">
                    Aktif 24 Jam · Otomatis Paham Singkatan
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup dialog"
                className="p-1.5 rounded-md bg-[#000000] text-[#FFFFFF] hover:bg-[#222222]"
              >
                <X size={16} weight="bold" />
              </button>
            </div>

            {/* Messages Container */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FFFFFF] min-h-[260px]"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-xl px-3.5 py-2.5 text-xs md:text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === "user"
                        ? "bg-[#000000] text-[#FFFFFF] font-semibold"
                        : "bg-[#F7F7F7] border border-[#DDDDDD] text-[#000000]"
                    }`}
                  >
                    {msg.content}
                  </div>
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
            <div className="px-3 py-2 bg-[#F7F7F7] border-t border-[#DDDDDD] flex gap-2 overflow-x-auto">
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="shrink-0 bg-[#FFFFFF] border border-[#000000] hover:bg-[#960101] hover:border-[#960101] hover:text-[#FFFFFF] text-[#000000] text-[11px] font-bold px-2.5 py-1 rounded-md transition-colors duration-150"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3 bg-[#FFFFFF] border-t-2 border-[#000000] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ketik pertanyaan (cth: brpa hrga dc?)..."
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
