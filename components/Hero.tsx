"use client";

import { motion } from "framer-motion";
import { ArrowRight, MapPin, WhatsappLogo, Clock, CheckCircle } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "@/lib/services";

export default function Hero() {
  const waLink = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo dr.shoezclean, saya ingin konsultasi cuci sepatu."
  )}`;

  return (
    <section className="w-full bg-[#FFFFFF] border-b-2 border-[#000000]">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Asymmetric Left Content (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="lg:col-span-7 text-left"
          >
            <div className="inline-flex items-center gap-2.5 bg-[#FFFFFF] border-2 border-[#000000] rounded-md px-3.5 py-1.5 mb-6">
              <span className="w-2.5 h-2.5 rounded-full bg-[#960101]" />
              <span className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#960101]">
                Jasa Cuci Sepatu Premium · Gowa
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.08] tracking-[-0.03em] text-[#000000]">
              Sepatu Bersih Maksimal.
              <span className="block text-[#960101] mt-2">
                Layanan Cepat &amp; Respons Instan 24 Jam.
              </span>
            </h1>

            <p className="mt-6 text-base md:text-lg text-[#555555] leading-relaxed max-w-2xl">
              Workshop spesialis perawatan sepatu di Jalan Yusuf Bauty, Gowa.
              Cek tarif transparan sebelum datang, buktikan hasil cuci lewat
              slider perbandingan, dan konsultasikan kondisi sepatu kapan saja
              bersama asisten AI 24 jam.
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <motion.a
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                href="#katalog"
                className="inline-flex items-center gap-2.5 bg-[#960101] hover:bg-[#750101] text-[#FFFFFF] font-bold text-sm md:text-base px-6 py-4 rounded-lg transition-colors duration-200"
              >
                <span>Lihat Katalog Layanan</span>
                <ArrowRight size={18} weight="bold" />
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                href="#lokasi"
                className="inline-flex items-center gap-2.5 bg-[#000000] hover:bg-[#222222] text-[#FFFFFF] font-bold text-sm md:text-base px-6 py-4 rounded-lg transition-colors duration-200"
              >
                <MapPin size={18} weight="bold" />
                <span>Petunjuk Rute Maps</span>
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 bg-[#FFFFFF] border-2 border-[#000000] hover:bg-[#F7F7F7] text-[#000000] font-bold text-sm md:text-base px-6 py-3.5 rounded-lg transition-colors duration-200"
              >
                <WhatsappLogo size={18} weight="bold" />
                <span>Konsultasi WhatsApp</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Asymmetric Right Spec Panel (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="bg-[#F7F7F7] border-2 border-[#000000] rounded-xl p-6 md:p-7">
              <div className="flex items-center justify-between border-b-2 border-[#000000] pb-4 mb-5">
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] uppercase text-[#960101]">
                    Info Operasional Workshop
                  </p>
                  <h2 className="font-display text-xl font-bold text-[#000000] mt-1 tracking-[-0.02em]">
                    Siap Melayani di Gowa
                  </h2>
                </div>
                <div className="inline-flex items-center gap-1.5 bg-[#FFFFFF] border-2 border-[#000000] rounded-full px-3 py-1">
                  <span className="w-2 h-2 rounded-full bg-[#960101]" />
                  <span className="text-xs font-bold text-[#000000]">Aktif</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-[#FFFFFF] border border-[#DDDDDD] rounded-lg p-4 flex items-start gap-3.5">
                  <MapPin size={22} weight="bold" className="text-[#960101] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#555555]">
                      Lokasi Outlet Fisik
                    </p>
                    <p className="text-sm font-bold text-[#000000] mt-0.5">
                      {BUSINESS_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] border border-[#DDDDDD] rounded-lg p-4 flex items-start gap-3.5">
                  <Clock size={22} weight="bold" className="text-[#000000] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#555555]">
                      Jam Operasional &amp; Asisten AI
                    </p>
                    <p className="text-sm font-bold text-[#000000] mt-0.5">
                      Workshop: {BUSINESS_INFO.hours} (Setiap Hari)
                    </p>
                    <p className="text-xs font-bold text-[#960101] mt-1">
                      AI Chat Web: {BUSINESS_INFO.aiHours}
                    </p>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] border border-[#DDDDDD] rounded-lg p-4 flex items-start gap-3.5">
                  <CheckCircle size={22} weight="bold" className="text-[#960101] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#555555]">
                      Metode Pembayaran di Toko
                    </p>
                    <p className="text-sm font-bold text-[#000000] mt-0.5">
                      Langsung di Kasir Workshop (Tunai &amp; QRIS)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
