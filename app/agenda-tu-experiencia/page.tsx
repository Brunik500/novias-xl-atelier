import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import BookingHero from "@/components/booking/BookingHero";
import BookingSteps, { type BookingStep } from "@/components/booking/BookingSteps";
import BookingForm from "@/components/booking/BookingForm";
import BookingFAQ, { type BookingFAQItem } from "@/components/booking/BookingFAQ";
import BookingCTA from "@/components/booking/BookingCTA";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import "@/styles/booking.css";

export const metadata: Metadata = {
  title: "Agenda tu Experiencia",
  description:
    "Reserva una experiencia cercana en Novias XL Atelier para conversar sobre tu historia y encontrar o crear el vestido que imaginas.",
  alternates: { canonical: "/agenda-tu-experiencia" },
  openGraph: {
    title: "Agenda tu Experiencia | Novias XL Atelier",
    description:
      "Reserva una experiencia cercana en Novias XL Atelier para conversar sobre tu historia y encontrar o crear el vestido que imaginas.",
    type: "website",
    url: "/agenda-tu-experiencia",
    images: [{ url: "/images/hero/hero.jpg", alt: "Experiencia Novias XL Atelier" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Agenda tu Experiencia | Novias XL Atelier",
    description:
      "Reserva una experiencia cercana en Novias XL Atelier para conversar sobre tu historia y encontrar o crear el vestido que imaginas.",
    images: ["/images/hero/hero.jpg"],
  },
};

const bookingSteps: BookingStep[] = [
  { id: "reserva", title: "Reserva tu experiencia.", description: "Cuéntanos un poco sobre ti y cómo podemos acompañarte." },
  { id: "contacto", title: "Nos pondremos en contacto contigo.", description: "Conversaremos para resolver tus dudas y coordinar el mejor momento." },
  { id: "preparacion", title: "Prepararemos tu visita.", description: "Tendremos en cuenta lo que compartiste antes de recibirte." },
  { id: "atelier", title: "Te recibiremos en el atelier.", description: "Un espacio preparado para escucharte y hacerte sentir cómoda." },
  { id: "busqueda", title: "Comenzaremos juntas la búsqueda de tu vestido.", description: "Exploraremos la colección o daremos forma a una propuesta personalizada." },
];

const bookingFAQs: BookingFAQItem[] = [
  {
    id: "duracion",
    question: "¿Cuánto dura la experiencia?",
    answer: "Al contactarte te explicaremos cuánto tiempo reservar para tu visita, según lo que quieras conocer o crear. Queremos que puedas vivirla sin apuro.",
  },
  {
    id: "pago",
    question: "¿Debo pagar para reservar?",
    answer: "Antes de confirmar la visita te informaremos con claridad si existe algún valor o condición asociada. No realizaremos ningún cobro desde este formulario.",
  },
  {
    id: "acompanantes",
    question: "¿Cuántas personas pueden acompañarme?",
    answer: "Cuéntanos con quién te gustaría venir. Cuando conversemos confirmaremos contigo la cantidad de acompañantes para preparar una visita cómoda.",
  },
  {
    id: "reagendar",
    question: "¿Puedo reagendar?",
    answer: "Si necesitas cambiar la fecha, conversemos. Revisaremos juntas una nueva alternativa para tu visita al atelier.",
  },
];

export default function AgendaTuExperienciaPage() {
  return (
    <>
      <Header />
      <main className="booking-page">
        <BookingHero />
        <BookingSteps steps={bookingSteps} />
        <BookingForm />
        <BookingFAQ faqs={bookingFAQs} />
        <ReviewsSection
          categories={["atencion", "confianza"]}
          limit={2}
          eyebrow="Antes de tu visita"
          title="Una experiencia para sentirte escuchada y segura"
        />
        <BookingCTA />
      </main>
    </>
  );
}
