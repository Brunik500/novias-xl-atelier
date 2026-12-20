import Link from "next/link";
import Container from "@/components/ui/Container";

export default function FinalCTA() {
  return (
    <section className="home-final" aria-labelledby="home-final-title">
      <Container>
        <div className="home-final-inner">
          <p className="home-kicker">Cuando quieras</p>
          <h2 id="home-final-title">Podemos comenzar por una conversación.</h2>
          <p>No necesitas saber todavía cuál es tu vestido. Puedes escribirnos con tus ideas, tus preguntas o simplemente con ganas de descubrir por dónde empezar.</p>
          <div className="home-final-actions">
            <Link className="btn btn-primary" href="/agenda-tu-experiencia">Agenda tu experiencia</Link>
            <Link className="btn btn-secondary" href="/coleccion">Inspírate en nuestros diseños</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
