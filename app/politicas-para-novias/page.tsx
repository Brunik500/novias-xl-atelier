import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import PoliciesHero from "@/components/policies/PoliciesHero";
import PoliciesList from "@/components/policies/PoliciesList";
import PoliciesCommitment from "@/components/policies/PoliciesCommitment";
import "@/styles/policies.css";

const description =
  "Conoce las políticas de Novias XL Atelier para citas, pruebas, confección, ajustes, pagos y retiro de tu vestido de novia.";

export const metadata: Metadata = {
  title: "Políticas para Novias",
  description,
  alternates: { canonical: "/politicas-para-novias" },
  openGraph: {
    title: "Políticas para Novias | Novias XL Atelier",
    description,
    type: "website",
    url: "/politicas-para-novias",
  },
  twitter: {
    card: "summary",
    title: "Políticas para Novias | Novias XL Atelier",
    description,
  },
};

export default function PoliticasParaNoviasPage() {
  return (
    <>
      <Header />
      <main className="policies-page">
        <PoliciesHero />
        <PoliciesList />
        <PoliciesCommitment />
      </main>
    </>
  );
}
