import Image from "next/image";
import Link from "next/link";
import Container from "@/components/ui/Container";

const customDesignSteps = [
  "Comparte tu inspiración",
  "Diseñamos contigo",
  "Confeccionamos cada detalle",
  "Tu vestido cobra vida",
];

const customDesignGallery = [
  {
    src: "/images/custom-design/custom-design-02-atelier.webp",
    alt: "Vestido personalizado creado en el atelier de Novias XL",
    width: 1536,
    height: 1024,
  },
  {
    src: "/images/custom-design/custom-design-03-detalles.webp",
    alt: "Detalles de un vestido de novia personalizado",
    width: 1448,
    height: 1086,
  },
  {
    src: "/images/custom-design/custom-design-04-volumen.webp",
    alt: "Diseño personalizado con volumen creado para una novia",
    width: 1086,
    height: 1448,
  },
  {
    src: "/images/custom-design/custom-design-05-vestido-final.webp",
    alt: "Vestido de novia personalizado terminado",
    width: 1086,
    height: 1448,
  },
];

export default function CustomDressHighlight() {
  return (
    <section className="home-custom" aria-labelledby="home-custom-title">
      <Container>
        <header className="home-custom-opening">
          <p className="home-kicker">CREADO PARA TU HISTORIA</p>
          <h2 id="home-custom-title">
            Hay vestidos que se compran.
            <span>Otros nacen contigo.</span>
          </h2>
        </header>

        <div className="home-custom-introduction">
          <p>Algunas novias encuentran su vestido.</p>
          <p>Otras llegan con una fotografía, un boceto o simplemente una idea.</p>
          <p>
            En Novias XL Atelier podemos transformar esa inspiración en un diseño
            creado exclusivamente para ti, respetando tu estilo, tu cuerpo y la
            historia que quieres contar.
          </p>
        </div>

        <ol className="home-custom-process" aria-label="Proceso de diseño personalizado">
          {customDesignSteps.map((step, index) => (
            <li key={step}>
              <span className="home-custom-step-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="home-custom-step-title">{step}</span>
              {index < customDesignSteps.length - 1 && (
                <span className="home-custom-step-arrow" aria-hidden="true">↓</span>
              )}
            </li>
          ))}
        </ol>

        <figure className="home-custom-gallery-block">
          <div className="home-custom-gallery">
            {customDesignGallery.map((image) => (
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 700px) 50vw, 25vw"
                key={image.src}
              />
            ))}
          </div>
          <figcaption>Cada uno comenzó siendo una idea diferente.</figcaption>
        </figure>

        <Link className="home-custom-link" href="/disenos-personalizados">
          Comienza a crear tu vestido →
        </Link>
      </Container>
    </section>
  );
}
