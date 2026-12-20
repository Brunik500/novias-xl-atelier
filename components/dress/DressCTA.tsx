import Link from "next/link";

export default function DressCTA() {
  return (
    <section className="dress-final-cta">
      <div className="dress-reading-width">
        <p className="dress-section-eyebrow">Tu experiencia comienza aquí</p>
        <h2>¿Te imaginas caminando hacia el altar con este vestido?</h2>
        <p>
          Agenda una experiencia personalizada y pruébalo junto a nuestro equipo.
        </p>
        <div className="dress-actions">
          <Link className="btn btn-primary" href="/agenda-tu-experiencia">
            Agendar experiencia
          </Link>
        </div>
      </div>
    </section>
  );
}
