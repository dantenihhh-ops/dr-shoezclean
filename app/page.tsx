"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import BeforeAfter from "@/components/BeforeAfter";
import Catalog from "@/components/Catalog";
import Maps from "@/components/Maps";
import Chatbot from "@/components/Chatbot";
import Footer from "@/components/Footer";
import { ServiceItem } from "@/lib/services";

export default function HomePage() {
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);

  const handleSelectService = (service: ServiceItem) => {
    setSelectedPrompt(
      `Kak, mau tanya detail paket ${service.name} (${service.startingPrice}, estimasi ${service.duration}), cocoknya untuk bahan sepatu apa saja?`
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#000000]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <About />
        <BeforeAfter />
        <Catalog onSelectService={handleSelectService} />
        <Maps />
        <Chatbot
          externalPrompt={selectedPrompt}
          onClearExternalPrompt={() => setSelectedPrompt(null)}
        />
      </main>
      <Footer />
    </div>
  );
}
