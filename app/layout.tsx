import type { Metadata } from "next";
import { Anton, Archivo, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andrade-heating-air-conditioning.growlocalvisibility.com"),
  title: "Andrade Heating & Air Conditioning — Wilton, Elk Grove & Sacramento HVAC",
  description:
    "Wilton-based, owner-operated HVAC contractor. CSLB #955437, 4.9 stars across 33+ reviews, 24/7 emergency service. Honest diagnosis over upsell.",
  openGraph: {
    title: "Andrade Heating & Air Conditioning",
    description:
      "Honest HVAC service across Wilton, Elk Grove and Sacramento. 24/7 emergency response. CSLB #955437.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${archivo.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
