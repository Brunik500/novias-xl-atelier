import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import ValueProposition from "@/components/home/ValueProposition";
import Promise from "@/components/home/Promise";
import FeaturedCollection from "@/components/home/FeaturedCollection";
import CustomDressHighlight from "@/components/home/CustomDressHighlight";
import ExperienceFlow from "@/components/home/ExperienceFlow";
import TestimonialsPreview, { type StoryPreview } from "@/components/home/TestimonialsPreview";
import FinalCTA from "@/components/home/FinalCTA";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import "@/styles/home.css";

export const metadata: Metadata = {
  title: { absolute: "Novias XL Atelier | Vestidos de novia para mujeres reales" },
  description:
    "Descubre vestidos de novia exclusivos, diseños personalizados y una experiencia cercana creada para escuchar tu historia y acompañarte.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Novias XL Atelier | Vestidos de novia para mujeres reales",
    description:
      "Descubre vestidos de novia exclusivos, diseños personalizados y una experiencia cercana creada para escuchar tu historia y acompañarte.",
    type: "website",
    url: "/",
    images: [{ url: "/images/hero/hero.jpg", alt: "Novia con vestido de Novias XL Atelier" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Novias XL Atelier | Vestidos de novia para mujeres reales",
    description:
      "Descubre vestidos de novia exclusivos, diseños personalizados y una experiencia cercana creada para escuchar tu historia y acompañarte.",
    images: ["/images/hero/hero.jpg"],
  },
};

const storyPreviews: StoryPreview[] = [
  {
    id: "nuestra-historia",
    quote: "Cada novia llega con una historia, expectativas y temores distintos. Antes de ofrecer una respuesta, queremos escuchar qué necesitas y cómo quieres sentirte.",
    attribution: "Nuestra historia",
  },
];

export default function Home() {
  return (
    <>
      <Header />
      <main className="home-premium">
        <Hero />
        <ValueProposition />
        <Promise />
        <FeaturedCollection />
        <CustomDressHighlight />
        <ExperienceFlow />
        <TestimonialsPreview stories={storyPreviews} />
        <ReviewsSection
          featured
          categories={["experiencia", "emocion", "confianza"]}
          limit={3}
          eyebrow="Experiencias reales"
          title="Historias que comenzaron con una conversación"
        />
        <FinalCTA />
      </main>
    </>
  );
}
