import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import CustomHero from "@/components/custom/CustomHero";
import HowItWorks, { type CustomStep } from "@/components/custom/HowItWorks";
import InspirationSection from "@/components/custom/InspirationSection";
import InspirationGallery from "@/components/custom/InspirationGallery";
import CustomizationOptions, {
  type CustomizationOption,
} from "@/components/custom/CustomizationOptions";
import ProcessSupport from "@/components/custom/ProcessSupport";
import CustomCTA from "@/components/custom/CustomCTA";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import "@/styles/custom.css";

export const metadata: Metadata = {
  title: "Diseños Personalizados",
  description:
    "Creamos vestidos de novia personalizados a partir de tu historia, tu estilo y tus ideas, acompañándote desde la inspiración hasta la entrega final.",
  alternates: { canonical: "/disenos-personalizados" },
  openGraph: {
    title: "Diseños Personalizados | Novias XL Atelier",
    description:
      "Creamos vestidos de novia personalizados a partir de tu historia, tu estilo y tus ideas, acompañándote desde la inspiración hasta la entrega final.",
    type: "website",
    url: "/disenos-personalizados",
    images: [{ url: "/images/custom-design/custom-design-02-atelier.webp", alt: "Vestido personalizado creado en el atelier" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diseños Personalizados | Novias XL Atelier",
    description:
      "Creamos vestidos de novia personalizados a partir de tu historia, tu estilo y tus ideas, acompañándote desde la inspiración hasta la entrega final.",
    images: ["/images/custom-design/custom-design-02-atelier.webp"],
  },
};

const steps: CustomStep[] = [
  { id: "conversamos", title: "Conversamos", description: "Escuchamos tu idea, aquello que te inspira y cómo quieres sentirte." },
  { id: "disenamos", title: "Diseñamos", description: "Traducimos tus referencias en una propuesta coherente contigo." },
  { id: "confeccionamos", title: "Confeccionamos", description: "Elegimos materiales y damos forma a cada detalle en el atelier." },
  { id: "probamos", title: "Probamos y ajustamos", description: "Trabajamos el vestido sobre ti para cuidar comodidad, calce y movimiento." },
  { id: "entregamos", title: "Entregamos", description: "Recibes una pieza única, terminada para acompañar tu historia." },
];

const options: CustomizationOption[] = [
  "Escotes", "Mangas", "Espaldas", "Telas", "Siluetas", "Colas",
  "Aplicaciones",
].map((name, index) => ({ id: `opcion-${index + 1}`, name }));

export default function DisenosPersonalizadosPage() {
  return (
    <>
      <Header />
      <main className="custom-page">
        <CustomHero />
        <InspirationSection />
        <HowItWorks steps={steps} />
        <CustomizationOptions options={options} />
        <InspirationGallery />
        <ReviewsSection
          categories={["personalizacion", "acompanamiento", "atencion"]}
          limit={2}
          eyebrow="Creado contigo"
          title="La confianza también forma parte del diseño"
        />
        <ProcessSupport />
        <CustomCTA />
      </main>
    </>
  );
}
