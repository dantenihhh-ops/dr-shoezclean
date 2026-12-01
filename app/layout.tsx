import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "dr.shoezclean — Jasa Cuci Sepatu Premium di Gowa | Jl. Yusuf Bauty",
  description:
    "Workshop spesialis cuci sepatu di Jalan Yusuf Bauty, Gowa, Sulawesi Selatan. Layanan Fast Clean, Deep Clean, Unyellowing, dan Repaint dengan tarif transparan serta asisten AI 24 jam.",
  keywords: [
    "cuci sepatu gowa",
    "laundry sepatu gowa",
    "dr.shoezclean",
    "cuci sepatu yusuf bauty",
    "unyellowing sepatu gowa",
    "repaint sepatu makassar gowa",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased bg-[#FFFFFF] text-[#000000] selection:bg-[#960101] selection:text-[#FFFFFF]">
        {children}
      </body>
    </html>
  );
}
