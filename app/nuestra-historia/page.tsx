import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import HeroStory from "@/components/about/HeroStory";
import OriginStory from "@/components/about/OriginStory";
import OurBeliefs from "@/components/about/OurBeliefs";
import ExperienceTimeline from "@/components/about/ExperienceTimeline";
import Commitment from "@/components/about/Commitment";
import AboutCTA from "@/components/about/AboutCTA";
import "@/styles/about.css";

export const metadata: Metadata = {
  title: "Nuestra Historia",
  description:
    "Conoce la mirada de Novias XL Atelier: una experiencia de novia creada desde la escucha, el cuidado y la confianza, donde el vestido se adapta a ti.",
  alternates: { canonical: "/nuestra-historia" },
  openGraph: {
    title: "Nuestra Historia | Novias XL Atelier",
    description:
      "Conoce la mirada de Novias XL Atelier: una experiencia de novia creada desde la escucha, el cuidado y la confianza, donde el vestido se adapta a ti.",
    type: "website",
    url: "/nuestra-historia",
    images: [{ url: "/images/promise/promise1.jpg", alt: "La mirada cercana de Novias XL Atelier" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nuestra Historia | Novias XL Atelier",
    description:
      "Conoce la mirada de Novias XL Atelier: una experiencia de novia creada desde la escucha, el cuidado y la confianza, donde el vestido se adapta a ti.",
    images: ["/images/promise/promise1.jpg"],
  },
};

export default function NuestraHistoriaPage() {
  return (
    <>
      <Header />
      <main className="about-page">
        <HeroStory />
        <OriginStory />
        <OurBeliefs />
        <ExperienceTimeline />
        <Commitment />
        <AboutCTA />
      </main>
    </>
  );
}
