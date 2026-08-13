import Header from "@/components/layout/Header";
import DressGrid from "@/components/dresses/DressGrid";

export default function ColeccionPage() {
  return (
    <>
      <Header />

      <main className="collection-page">

        <section className="collection-hero">

          <span className="collection-overline">
            NOVIAS XL ATELIER
          </span>

          <h1>
            Descubre el vestido que conecte con tu historia
          </h1>

          <p>
            Cada diseño ha sido seleccionado para mujeres reales y puede
            personalizarse para reflejar quién eres y cómo imaginas uno de los
            días más importantes de tu vida.
          </p>

        </section>

        <DressGrid />

      </main>
    </>
  );
}