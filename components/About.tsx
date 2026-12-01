"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Tag, MapPinLine } from "@phosphor-icons/react";

const PILLARS = [
  {
    number: "01",
    title: "Material-Specific Care",
    description:
      "Teknik penyikatan dan formulasi sabun disesuaikan jenis bahan sepatu — Canvas, Suede, Leather, hingga Mesh dan Knit — agar lem dan warna asli terjaga.",
    icon: ShieldCheck,
    highlight: false,
  },
  {
    number: "02",
    title: "Pricelist Transparan",
    description:
      "Daftar tarif lengkap dan estimasi durasi pengerjaan ditampilkan di awal tanpa biaya tersembunyi sebelum Anda datang ke workshop.",
    icon: Tag,
    highlight: true,
  },
  {
    number: "03",
    title: "Workshop Strategis di Gowa",
    description:
      "Berlokasi di Jalan Yusuf Bauty, Somba Opu dengan 6 tenaga berpengalaman, didukung asisten AI 24 jam yang langsung merespons pesan malam hari.",
    icon: MapPinLine,
    highlight: false,
  },
];

export default function About() {
  return (
    <section id="about" className="w-full bg-[#FFFFFF] py-14 md:py-20 border-b border-[#DDDDDD]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Asymmetric Header + Staggered Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4 text-left">
            <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#960101]">
              Tentang dr.shoezclean
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#000000] mt-2 leading-tight tracking-[-0.03em]">
              Dedikasi Perawatan Higienis Sepatu Anda
            </h2>
            <p className="mt-4 text-sm md:text-base text-[#555555] leading-relaxed">
              Berdiri sejak 2024 di Kabupaten Gowa, dr.shoezclean hadir memberi
              standar pembersihan sepatu yang teliti, aman untuk material, dan
              komunikasi pelanggan yang sigap.
            </p>
            <div className="mt-6 inline-block bg-[#000000] text-[#FFFFFF] px-4 py-2 rounded-md text-xs font-bold tracking-wider uppercase">
              Terpercaya · Anak hingga Dewasa
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.number}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.3, delay: idx * 0.06, ease: "easeOut" }}
                  className={`rounded-xl p-6 flex flex-col justify-between border-2 ${
                    item.highlight
                      ? "bg-[#FFFFFF] border-[#960101] md:-translate-y-2"
                      : "bg-[#F7F7F7] border-[#000000]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-display text-sm font-bold text-[#960101]">
                        {item.number}
                      </span>
                      <div
                        className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          item.highlight
                            ? "bg-[#960101] text-[#FFFFFF]"
                            : "bg-[#000000] text-[#FFFFFF]"
                        }`}
                      >
                        <Icon size={20} weight="bold" />
                      </div>
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#000000] tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#555555] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
