"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Clock, ChatCircleDots, Lightning } from "@phosphor-icons/react";
import { SERVICES, ServiceItem } from "@/lib/services";

interface CatalogProps {
  onSelectService?: (service: ServiceItem) => void;
}

export default function Catalog({ onSelectService }: CatalogProps) {
  const [activeCardId, setActiveCardId] = useState<string | null>(null);

  return (
    <section id="katalog" className="w-full bg-[#FFFFFF] py-14 md:py-20 border-b border-[#DDDDDD]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        {/* Section Header */}
        <div className="max-w-3xl mb-10 md:mb-12">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#960101]">
            Price List Resmi dr.shoezclean
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#000000] mt-2 tracking-[-0.03em]">
            Pilihan Perawatan &amp; Daftar Tarif Lengkap
          </h2>
          <p className="mt-3 text-sm md:text-base text-[#555555]">
            Tarif transparan mulai dari paket Regular hingga Express 1 Hari selesai,
            serta kategori khusus Silver, Gold, Platinum, dan White Shoes. Pembayaran
            dilakukan langsung di kasir workshop.
          </p>
        </div>

        {/* 3-Column x 2-Row Balanced Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {SERVICES.map((service, idx) => {
            const isHighlighted = activeCardId === service.id;

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.3, delay: idx * 0.04, ease: "easeOut" }}
                whileHover={{ y: -4 }}
                onPointerEnter={() => setActiveCardId(service.id)}
                onPointerLeave={() => setActiveCardId(null)}
                onTouchStart={() => setActiveCardId(service.id)}
                onFocus={() => setActiveCardId(service.id)}
                onBlur={() => setActiveCardId(null)}
                className={`group rounded-xl p-6 flex flex-col justify-between bg-[#FFFFFF] border-2 transition-colors duration-200 ${
                  isHighlighted
                    ? "border-[#960101]"
                    : "border-[#000000] hover:border-[#960101]"
                }`}
              >
                <div>
                  {/* Top Badge Row */}
                  <div className="min-h-[28px] mb-3 flex items-center justify-between gap-2">
                    <span className="inline-block bg-[#F7F7F7] border border-[#DDDDDD] text-[#000000] text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded">
                      {service.shortLabel}
                    </span>

                    {service.bestSeller && (
                      <span className="inline-block bg-[#960101] text-[#FFFFFF] text-[10px] font-bold tracking-[0.12em] uppercase px-2.5 py-1 rounded">
                        Best Seller
                      </span>
                    )}

                    {service.express && (
                      <span className="inline-flex items-center gap-1 bg-[#000000] text-[#FFFFFF] text-[10px] font-bold tracking-[0.1em] uppercase px-2.5 py-1 rounded">
                        <Lightning size={11} weight="bold" className="text-[#FFFFFF]" />
                        <span>1 Hari</span>
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-display text-2xl font-bold tracking-[-0.02em] transition-colors duration-200 ${
                      isHighlighted
                        ? "text-[#960101]"
                        : "text-[#000000] group-hover:text-[#960101]"
                    }`}
                  >
                    {service.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                    {service.description}
                  </p>

                  {/* Starting Price & Duration */}
                  <div className="mt-5 pt-4 border-t border-[#EEEEEE] flex items-baseline justify-between gap-2">
                    <p className="font-display text-2xl md:text-3xl font-bold text-[#960101] tracking-[-0.03em]">
                      {service.startingPrice}
                    </p>
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#000000] bg-[#F7F7F7] border border-[#DDDDDD] px-2.5 py-1 rounded">
                      <Clock size={14} weight="bold" className="text-[#960101]" />
                      <span>{service.duration}</span>
                    </div>
                  </div>

                  {/* Tier Breakdown List */}
                  <ul className="mt-4 space-y-2 border-t border-[#EEEEEE] pt-4">
                    {service.tiers.map((tier) => (
                      <li
                        key={tier.label}
                        className="flex items-center justify-between text-xs md:text-sm py-1 border-b border-[#F4F4F4] last:border-b-0"
                      >
                        <span className="font-medium text-[#333333]">{tier.label}</span>
                        <span className="font-bold text-[#000000]">{tier.price}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Action */}
                <div className="mt-6 pt-4 border-t border-[#EEEEEE]">
                  <button
                    type="button"
                    onClick={() => onSelectService?.(service)}
                    className={`w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg text-xs font-bold text-[#FFFFFF] transition-colors duration-200 ${
                      isHighlighted
                        ? "bg-[#960101]"
                        : "bg-[#000000] group-hover:bg-[#960101]"
                    }`}
                  >
                    <ChatCircleDots size={16} weight="bold" />
                    <span>Tanya Paket Ini via AI</span>
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
