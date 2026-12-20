import type { PublishedDress } from "@/types/dress";

interface DressFeaturesProps {
  dress: PublishedDress;
}

export default function DressFeatures({ dress }: DressFeaturesProps) {
  return (
    <section className="dress-features">
      <div className="container">
        <p className="dress-section-eyebrow">Información del vestido</p>
        <h2>Los detalles de {dress.name}</h2>
        <dl className="dress-features-grid">
          <div><dt>Silueta</dt><dd>{dress.category}</dd></div>
          <div><dt>Estilo</dt><dd>{dress.style}</dd></div>
          <div><dt>Tallas</dt><dd>{dress.sizes.min} a {dress.sizes.max}</dd></div>
          <div><dt>Ajustes</dt><dd>{dress.includesAdjustment ? "Incluidos" : "Consultar"}</dd></div>
          <div><dt>Personalizable</dt><dd>{dress.personalization.available ? "Sí" : "No"}</dd></div>
          <div><dt>Colección</dt><dd>{dress.collection}</dd></div>
        </dl>
      </div>
    </section>
  );
}
