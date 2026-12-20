import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

export default function CustomHero() {
  return (
    <section className="custom-hero" aria-labelledby="custom-title">
      <Container>
        <div className="custom-hero-grid">
          <div className="custom-hero-copy">
            <p className="custom-kicker">Creado para tu historia</p>
            <h1 id="custom-title">Tu vestido no tiene que existir. Solo tiene que empezar con una idea.</h1>
            <p className="custom-lead">
              <span>Algunas novias encuentran el vestido perfecto.</span>
              <span>Otras lo imaginan.</span>
              <span>En Novias XL Atelier podemos diseñarlo y confeccionarlo contigo, respetando tu estilo, tu cuerpo y la historia que quieres contar el día de tu matrimonio.</span>
            </p>
            <div className="custom-actions">
              <Link className="custom-editorial-link" href="/agenda-tu-experiencia">Quiero crear mi vestido →</Link>
            </div>
          </div>
          <figure className="custom-hero-image">
            <Image
              src="/images/custom-design/custom-design-02-atelier.webp"
              alt="Vestido personalizado en proceso de creación dentro del atelier"
              width={1536}
              height={1024}
              priority
              sizes="(max-width: 960px) calc(100vw - 48px), 46vw"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
