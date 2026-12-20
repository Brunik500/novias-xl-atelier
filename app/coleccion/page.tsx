import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import DressGrid from "@/components/dresses/DressGrid";
import CollectionScrollRestoration from "@/components/dresses/CollectionScrollRestoration";
import ReviewsSection from "@/components/reviews/ReviewsSection";

export const metadata: Metadata = {
  title: "Colección",
  description:
    "Explora Editorial Collection 2027 y descubre la colección de vestidos de Novias XL Atelier, concebida para mujeres reales y creada desde una mirada editorial.",
  alternates: { canonical: "/coleccion" },
  openGraph: {
    title: "Colección | Novias XL Atelier",
    description:
      "Explora Editorial Collection 2027 y descubre la colección de vestidos de Novias XL Atelier, concebida para mujeres reales y creada desde una mirada editorial.",
    type: "website",
    url: "/coleccion",
    images: [{ url: "/images/dresses/matilde/hero.webp", alt: "Colección de vestidos de Novias XL Atelier" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Colección | Novias XL Atelier",
    description:
      "Explora Editorial Collection 2027 y descubre la colección de vestidos de Novias XL Atelier, concebida para mujeres reales y creada desde una mirada editorial.",
    images: ["/images/dresses/matilde/hero.webp"],
  },
};

export default function ColeccionPage() {
  return (
    <>
      <Header />
      <CollectionScrollRestoration />

      <main className="collection-page">

        <section className="collection-hero">

          <span className="collection-overline">
            NOVIAS XL ATELIER
          </span>

          <h1>
            Editorial Collection 2027
          </h1>

          <p>
            Más que una colección de vestidos, este es un recorrido por la
            inspiración, los detalles y las historias que dieron vida a cada
            diseño.
          </p>

          <p className="collection-intro-secondary">
            Explora primero nuestra publicación editorial y luego descubre cada
            vestido de forma individual.
          </p>

        </section>

        <section className="editorial-collection">
          <a
            href="https://heyzine.com/flip-book/71e919dea5.html"
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-button"
          >
            Abrir Editorial Collection
          </a>
        </section>

        <DressGrid />

        <ReviewsSection
          categories={["vestidos", "calidad"]}
          limit={2}
          eyebrow="Elegidos por nuestras novias"
          title="Vestidos que se recuerdan mucho después de la prueba"
        />

      </main>
    </>
  );
}
