"use client";

import { useState, useRef, useCallback } from "react";
import { ArrowsLeftRight } from "@phosphor-icons/react";

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(4, Math.min(96, (x / rect.width) * 100));
    setSliderPos(pct);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    updatePosition(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    updatePosition(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      setIsDragging(false);
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 4));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section id="before-after" className="w-full bg-[#FFFFFF] py-14 md:py-20 border-b border-[#DDDDDD]">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-5 md:px-10 mb-8">
        <p className="text-[11px] font-bold tracking-[0.14em] uppercase text-[#960101]">
          Bukti Hasil Pengerjaan Nyata
        </p>
        <div className="mt-2 flex flex-col md:flex-row md:items-end md:justify-between gap-3">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#000000] tracking-[-0.03em]">
            Perbandingan Sebelum &amp; Sesudah Treatment
          </h2>
          <p className="text-sm text-[#555555]">
            Geser tuas ke kiri atau kanan untuk melihat perubahan kotoran dan sol sepatu.
          </p>
        </div>
      </div>

      {/* FULL-WIDTH KANAN-KIRI SLIDER (Zero Side Text beside left/right) */}
      <div className="w-full px-0 md:px-10 max-w-7xl mx-auto">
        <div
          ref={containerRef}
          role="slider"
          tabIndex={0}
          aria-label="Perbandingan foto sepatu sebelum dan sesudah dicuci"
          aria-valuemin={4}
          aria-valuemax={96}
          aria-valuenow={Math.round(sliderPos)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className="relative w-full h-[320px] sm:h-[440px] md:h-[540px] lg:h-[600px] overflow-hidden select-none touch-none cursor-ew-resize bg-[#ECECEC] border-y-2 md:border-2 border-[#000000] md:rounded-2xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#960101]"
        >
          {/* Base Layer: AFTER (Clean Shoe - Right Side Visible) */}
          <img
            src="/images/shoe-after.jpg"
            alt="Sepatu sesudah dicuci dr.shoezclean"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
          />

          {/* Top Clipped Layer: BEFORE (Dirty Shoe - Left Side Visible) */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
            }}
          >
            <img
              src="/images/shoe-before.jpg"
              alt="Sepatu sebelum dicuci penuh noda dan sol kuning"
              draggable={false}
              className="absolute inset-0 w-full h-full object-cover object-center pointer-events-none"
            />
          </div>

          {/* Solid BEFORE Badge */}
          <div className="absolute top-4 left-4 md:top-6 md:left-6 bg-[#000000] text-[#FFFFFF] px-3.5 py-1.5 rounded-md text-xs font-bold tracking-[0.12em] uppercase pointer-events-none">
            BEFORE
          </div>

          {/* Solid AFTER Badge */}
          <div className="absolute top-4 right-4 md:top-6 md:right-6 bg-[#960101] text-[#FFFFFF] px-3.5 py-1.5 rounded-md text-xs font-bold tracking-[0.12em] uppercase pointer-events-none">
            AFTER
          </div>

          {/* Solid Vertical Divider Line & Drag Knob */}
          <div
            className="absolute top-0 bottom-0 w-1 bg-[#000000] pointer-events-none"
            style={{ left: `calc(${sliderPos}% - 2px)` }}
          >
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 left-1/2 w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#960101] border-2 border-[#FFFFFF] flex items-center justify-center text-[#FFFFFF]">
              <ArrowsLeftRight size={22} weight="bold" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
