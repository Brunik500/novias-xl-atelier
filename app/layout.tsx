import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import "@/styles/hero.css";
import "@/styles/header.css";
import "@/styles/promise.css";
import "@/styles/footer.css";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-title",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
  title: {
    default: "Novias XL Atelier | Vestidos de novia para mujeres reales",
    template: "%s | Novias XL Atelier",
  },
  description:
    "Vestidos de novia exclusivos y personalizados para mujeres reales, creados desde la escucha, el cuidado y la confianza.",
  authors: [{ name: "Novias XL Atelier" }],
  creator: "Novias XL Atelier",
  publisher: "Novias XL Atelier",
  keywords: [
    "vestidos de novia",
    "vestidos de novia tallas grandes",
    "vestidos de novia personalizados",
    "atelier de novias",
  ],
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable} ${cormorant.variable}`}>
        {children}
        <Footer />
      </body>
    </html>
  );
}
