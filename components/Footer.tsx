"use client";

import { InstagramLogo, MapPin, WhatsappLogo, TiktokLogo } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "@/lib/services";

export default function Footer() {
  const waLink = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo dr.shoezclean, saya ingin bertanya tentang layanan cuci sepatu."
  )}`;

  return (
    <footer className="w-full bg-[#000000] text-[#FFFFFF] border-t-4 border-[#960101]">
      <div className="max-w-7xl mx-auto px-5 md:px-10 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="inline-block bg-[#FFFFFF] p-2.5 rounded-lg">
              <img
                src="/logo.png"
                alt="dr.shoezclean"
                className="h-11 w-auto object-contain"
              />
            </div>
            <p className="mt-4 text-sm text-[#CCCCCC] leading-relaxed max-w-sm">
              Layanan perawatan dan cuci sepatu profesional di Kabupaten Gowa.
              Bersih higienis, tarif transparan, dan respons 24 jam.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#960101] mb-3">
              Navigasi
            </p>
            <ul className="space-y-2.5 text-sm font-medium">
              <li>
                <a href="#about" className="hover:text-[#960101] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#before-after" className="hover:text-[#960101] transition-colors">
                  Before &amp; After
                </a>
              </li>
              <li>
                <a href="#katalog" className="hover:text-[#960101] transition-colors">
                  Katalog &amp; Pricelist
                </a>
              </li>
              <li>
                <a href="#lokasi" className="hover:text-[#960101] transition-colors">
                  Lokasi Workshop
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Address Column */}
          <div className="md:col-span-4">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#960101] mb-3">
              Outlet &amp; Kontak Resmi
            </p>
            <div className="space-y-3 text-sm text-[#CCCCCC]">
              <div className="flex items-start gap-2.5">
                <MapPin size={18} weight="bold" className="text-[#960101] shrink-0 mt-0.5" />
                <span>{BUSINESS_INFO.address}</span>
              </div>
              <p className="text-xs font-bold text-[#FFFFFF]">
                Buka Setiap Hari: {BUSINESS_INFO.hours} · WA: {BUSINESS_INFO.whatsappDisplay}
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <a
                  href={BUSINESS_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#FFFFFF] text-[#000000] hover:bg-[#960101] hover:text-[#FFFFFF] px-3 py-2 rounded-md text-xs font-bold transition-colors"
                >
                  <InstagramLogo size={16} weight="bold" />
                  <span>{BUSINESS_INFO.instagram}</span>
                </a>
                <a
                  href={BUSINESS_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#FFFFFF] text-[#000000] hover:bg-[#960101] hover:text-[#FFFFFF] px-3 py-2 rounded-md text-xs font-bold transition-colors"
                >
                  <TiktokLogo size={16} weight="bold" />
                  <span>TikTok</span>
                </a>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#960101] text-[#FFFFFF] hover:bg-[#750101] px-3 py-2 rounded-md text-xs font-bold transition-colors"
                >
                  <WhatsappLogo size={16} weight="bold" />
                  <span>{BUSINESS_INFO.whatsappDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#222222] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#999999]">
          <p>&copy; {new Date().getFullYear()} dr.shoezclean Gowa. All rights reserved.</p>
          <p>Solusi Digitalisasi UMKM · Jl. Yusuf Bauty, Kab. Gowa</p>
        </div>
      </div>
    </footer>
  );
}
