"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { List, X, WhatsappLogo } from "@phosphor-icons/react";
import { BUSINESS_INFO } from "@/lib/services";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Katalog", href: "#katalog", accent: true },
  { label: "Before & After", href: "#before-after" },
  { label: "Lokasi Toko", href: "#lokasi" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const waLink = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Halo dr.shoezclean, saya ingin bertanya tentang layanan cuci sepatu."
  )}`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FFFFFF] border-b-2 border-[#000000]">
      <div className="max-w-7xl mx-auto px-5 md:px-10 h-[72px] md:h-[80px] flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#960101] rounded-md"
          aria-label="dr.shoezclean beranda"
        >
          <img
            src="/logo.png"
            alt="Logo dr.shoezclean"
            className="h-11 md:h-12 w-auto object-contain"
          />
          <span className="hidden sm:inline-block text-xs font-bold tracking-[0.14em] uppercase text-[#000000] border-l-2 border-[#000000] pl-3">
            GOWA
          </span>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-[15px] font-bold transition-colors duration-200 hover:text-[#960101] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#960101] rounded px-1 ${
                item.accent ? "text-[#960101]" : "text-[#000000]"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#000000] text-[#FFFFFF] hover:bg-[#960101] transition-colors duration-200 px-4 py-2.5 rounded-lg text-xs md:text-sm font-bold"
          >
            <WhatsappLogo size={18} weight="bold" />
            <span>Chat WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 border-2 border-[#000000] rounded-lg bg-[#FFFFFF] text-[#000000]"
            aria-label={menuOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
          </button>
        </div>
      </div>

      {/* Mobile Quick Sub-Nav Strip (Always visible for 1-tap navigation on mobile) */}
      <div className="md:hidden bg-[#F7F7F7] border-t border-[#DDDDDD] px-5 py-2.5 flex items-center justify-between overflow-x-auto gap-4">
        {NAV_LINKS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`text-xs font-bold whitespace-nowrap ${
              item.accent ? "text-[#960101]" : "text-[#000000]"
            }`}
          >
            {item.label}
          </a>
        ))}
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="md:hidden bg-[#FFFFFF] border-t-2 border-[#000000] overflow-hidden"
          >
            <div className="px-5 py-5 flex flex-col gap-4">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-base font-bold py-1 border-b border-[#EEEEEE] ${
                    item.accent ? "text-[#960101]" : "text-[#000000]"
                  }`}
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2 text-xs text-[#555555]">
                <p className="font-bold text-[#000000]">{BUSINESS_INFO.shortAddress}</p>
                <p>Workshop: {BUSINESS_INFO.hours}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
