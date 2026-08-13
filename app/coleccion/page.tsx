import DressGrid from "@/components/dresses/DressGrid";
import Header from "@/components/layout/Header";

export default function ColeccionPage() {
  return (
    <>
      <Header />

      <main className="collection-page">
        <section className="collection-hero">
          <span className="collection-overline">
            Novias XL Atelier
          </span>

          <h1>
            Una colección creada
            <span> para contar tu historia</span>
          </h1>

          <p>
            Diseños seleccionados para mujeres reales, con la libertad de
            personalizar cada detalle y convertirlo en una expresión auténtica
            de quien eres.
          </p>

          <div
            className="collection-ornament"
            aria-hidden="true"
          />
        </section>

        <DressGrid />
      </main>
    </>
  );
}
