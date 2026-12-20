import Link from "next/link";
import Container from "@/components/ui/Container";

export default function AboutCTA() {
  return (
    <section className="about-cta" aria-labelledby="cta-title">
      <Container>
        <div className="about-cta-inner">
          <p className="about-kicker">El siguiente capítulo</p>
          <h2 id="cta-title">Comencemos a escribir tu historia.</h2>
          <p>
            Conversemos sobre cómo quieres sentirte y descubre una experiencia de novia
            pensada para acompañarte, escucharte y crear contigo.
          </p>
          <div className="about-actions">
            <Link className="btn btn-primary" href="/agenda-tu-experiencia">Agenda tu experiencia</Link>
            <Link className="btn btn-secondary" href="/coleccion">Inspírate en nuestros diseños</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
