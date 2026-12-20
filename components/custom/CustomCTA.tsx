import Link from "next/link";
import Container from "@/components/ui/Container";

export default function CustomCTA() {
  return (
    <section className="custom-cta" aria-labelledby="custom-cta-title">
      <Container>
        <div className="custom-cta-inner">
          <p className="custom-kicker">Tu idea es el comienzo</p>
          <h2 id="custom-cta-title">El vestido más importante no siempre se encuentra. A veces se crea.</h2>
          <p>Cada gran vestido comienza con una conversación. Cuéntanos tu idea y empecemos a darle forma juntas.</p>
          <div className="custom-actions">
            <Link className="custom-editorial-link" href="/agenda-tu-experiencia">Quiero comenzar mi diseño →</Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
