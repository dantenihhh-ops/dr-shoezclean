"use client";

import { motion } from "framer-motion";
import { Check, Clock, ChatCircleDots } from "@phosphor-icons/react";
import { SERVICES, ServiceItem } from "@/lib/services";

interface CatalogProps {
  onSelectService?: (service: ServiceItem) => void;
}

export default function Catalog({ onSelectService }: CatalogProps) {
  return (
    <section id="katalog" className="w-full bg-[#FFFFFF] py-14 md:py-20 border-b border-[#DDDDDD]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 md:mb-12">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#960101]">
            Katalog Layanan &amp; Estimasi Harga
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#000000] mt-2 tracking-[-0.03em]">
            Pilihan Perawatan Sesuai Kebutuhan Sepatu Anda
          </h2>
          <p className="mt-3 text-sm md:text-base text-[#555555]">
            Tarif transparan dan pasti tanpa biaya tambahan tersembunyi.
            Pembayaran dilakukan langsung di kasir workshop setelah sepatu dicek.
          </p>
        </div>

        {/* 4-Column Pricing Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {SERVICES.map((service, idx) => (
            <motion.article
              key={service.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.3, delay: idx * 0.05, ease: "easeOut" }}
              whileHover={{ y: -4 }}
              className={`rounded-xl p-6 flex flex-col justify-between bg-[#FFFFFF] transition-colors duration-200 ${
                service.bestSeller
                  ? "border-2 border-[#960101]"
                  : "border-2 border-[#000000]"
              }`}
            >
              <div>
                {/* Badge row */}
                <div className="min-h-[28px] mb-3 flex items-center justify-between">
                  {service.bestSeller ? (
                    <span className="inline-block bg-[#960101] text-[#FFFFFF] text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded">
                      Best Seller
                    </span>
                  ) : (
                    <span className="inline-block bg-[#F7F7F7] border border-[#DDDDDD] text-[#000000] text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded">
                      {service.shortLabel}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-2xl font-bold text-[#000000] tracking-[-0.02em]">
                  {service.name}
                </h3>

                <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                  {service.description}
                </p>

                {/* Price & Duration */}
                <div className="mt-5 pt-4 border-t border-[#EEEEEE]">
                  <p className="font-display text-3xl font-bold text-[#960101] tracking-[-0.03em]">
                    {service.price}
                  </p>
                  <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#000000]">
                    <Clock size={15} weight="bold" className="text-[#960101]" />
                    <span>Estimasi: {service.duration}</span>
                  </div>
                </div>

                {/* Details Checklist */}
                <ul className="mt-5 space-y-2.5 border-t border-[#EEEEEE] pt-4">
                  {service.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-xs text-[#333333]">
                      <Check
                        size={15}
                        weight="bold"
                        className="text-[#960101] shrink-0 mt-0.5"
                      />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Action */}
              <div className="mt-6 pt-4 border-t border-[#EEEEEE]">
                <p className="text-[11px] font-semibold text-[#555555] mb-3">
                  Cocok untuk: <span className="text-[#000000]">{service.materials}</span>
                </p>
                <button
                  type="button"
                  onClick={() => onSelectService?.(service)}
                  className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-xs font-bold transition-colors duration-200 ${
                    service.bestSeller
                      ? "bg-[#960101] hover:bg-[#750101] text-[#FFFFFF]"
                      : "bg-[#000000] hover:bg-[#960101] text-[#FFFFFF]"
                  }`}
                >
                  <ChatCircleDots size={16} weight="bold" />
                  <span>Tanya Paket Ini via AI</span>
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
