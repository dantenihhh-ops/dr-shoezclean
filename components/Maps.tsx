"use client";

import { MapPin, Clock, NavigationArrow, CreditCard } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "@/lib/services";

export default function Maps() {
  return (
    <section id="lokasi" className="w-full bg-[#FFFFFF] py-14 md:py-20 border-b border-[#DDDDDD]">
      <div className="max-w-7xl mx-auto px-5 md:px-10">
        <div className="mb-8 md:mb-10">
          <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#960101]">
            Lokasi Workshop &amp; Panduan Rute
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#000000] mt-2 tracking-[-0.03em]">
            Kunjungi Workshop Kami di Jalan Yusuf Bauty, Gowa
          </h2>
        </div>

        {/* Asymmetric 7/5 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive Google Maps Embed (7 Columns) */}
          <div className="lg:col-span-7 rounded-2xl overflow-hidden border-2 border-[#000000] bg-[#F7F7F7] min-h-[340px] md:min-h-[420px]">
            <iframe
              title="Lokasi Workshop dr.shoezclean di Jalan Yusuf Bauty, Gowa"
              src={BUSINESS_INFO.mapsEmbedUrl}
              className="w-full h-full min-h-[340px] md:min-h-[420px] border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          {/* Solid Address & Navigation Card (5 Columns) */}
          <div className="lg:col-span-5 bg-[#FFFFFF] border-2 border-[#000000] rounded-2xl p-6 md:p-8 flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#960101] mb-2">
                  <MapPin size={16} weight="bold" />
                  <span>Alamat Workshop Resmi</span>
                </div>
                <h3 className="font-display text-xl font-bold text-[#000000] tracking-[-0.02em]">
                  Outlet dr.shoezclean Gowa
                </h3>
                <p className="mt-2 text-sm text-[#555555] leading-relaxed">
                  {BUSINESS_INFO.address}
                </p>
              </div>

              <div className="border-t border-[#EEEEEE] pt-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#000000] mb-2">
                  <Clock size={16} weight="bold" className="text-[#960101]" />
                  <span>Jam Operasional Outlet</span>
                </div>
                <p className="text-sm font-bold text-[#000000]">
                  Senin – Minggu: {BUSINESS_INFO.hours}
                </p>
                <p className="text-xs font-bold text-[#960101] mt-1">
                  Konsultasi Asisten AI Web: Aktif {BUSINESS_INFO.aiHours}
                </p>
              </div>

              <div className="border-t border-[#EEEEEE] pt-5">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#000000] mb-2">
                  <CreditCard size={16} weight="bold" className="text-[#960101]" />
                  <span>Transaksi di Tempat</span>
                </div>
                <p className="text-sm text-[#555555]">
                  Drop sepatu langsung di outlet dan selesaikan pembayaran lewat{" "}
                  <span className="font-bold text-[#000000]">Kasir Tunai atau QRIS</span>.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-4">
              <a
                href={BUSINESS_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 bg-[#000000] hover:bg-[#960101] text-[#FFFFFF] font-bold text-sm py-4 px-5 rounded-xl transition-colors duration-200"
              >
                <NavigationArrow size={18} weight="bold" />
                <span>Buka Petunjuk Arah di Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
