import Link from "next/link";
import Container from "@/components/ui/Container";

export default function HeroStory() {
  return (
    <section className="about-hero" aria-labelledby="about-title">
      <Container>
        <div className="about-hero-grid">
          <div className="about-hero-copy">
            <p className="about-kicker">Nuestra historia</p>
            <h1 id="about-title">Cada novia merece sentirse hermosa, segura y auténtica.</h1>
            <p className="about-lead">
              Acompañar a cada novia a encontrar o crear un vestido en el que pueda
              reconocerse. Queremos que la búsqueda deje de sentirse como una prueba
              que debe superar y se convierta en un momento de ilusión, cuidado y confianza.
            </p>
            <div className="about-actions">
              <Link className="btn btn-primary" href="/agenda-tu-experiencia">Agenda tu experiencia</Link>
              <Link className="btn btn-secondary" href="/coleccion">Inspírate en nuestros diseños</Link>
            </div>
          </div>
          {/* CONTENT PENDING: incorporar aquí la fotografía aprobada de Ross desde /images/about/ross.jpg mediante next/image. */}
        </div>
      </Container>
    </section>
  );
}
