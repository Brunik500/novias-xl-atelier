import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import OnlineAppointmentHero from "@/components/online-appointment/OnlineAppointmentHero";
import OnlineAppointmentIntro from "@/components/online-appointment/OnlineAppointmentIntro";
import OnlineAppointmentProcess from "@/components/online-appointment/OnlineAppointmentProcess";
import OnlineMeasurementGuide from "@/components/online-appointment/OnlineMeasurementGuide";
import OnlineAppointmentTrust from "@/components/online-appointment/OnlineAppointmentTrust";
import OnlineAppointmentDistance from "@/components/online-appointment/OnlineAppointmentDistance";
import "@/styles/online-appointment.css";

const description =
  "Conoce cómo funciona la cita online de Novias XL Atelier y comienza la búsqueda de tu vestido estés donde estés.";

export const metadata: Metadata = {
  title: "Cita Online",
  description,
  alternates: { canonical: "https://noviasxl.cl/cita-online" },
  openGraph: {
    title: "Cita Online | Novias XL Atelier",
    description,
    type: "website",
    url: "https://noviasxl.cl/cita-online",
    images: [{ url: "/images/hero/hero.jpg", alt: "Experiencia personalizada de Novias XL Atelier" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cita Online | Novias XL Atelier",
    description,
    images: ["/images/hero/hero.jpg"],
  },
};

export default function CitaOnlinePage() {
  return (
    <>
      <Header />
      <main className="online-page">
        <OnlineAppointmentHero />
        <OnlineAppointmentIntro />
        <OnlineAppointmentProcess />
        <OnlineMeasurementGuide />
        <OnlineAppointmentTrust />
        <OnlineAppointmentDistance />
      </main>
    </>
  );
}
