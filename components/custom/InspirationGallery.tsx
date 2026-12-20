import Image from "next/image";
import Container from "@/components/ui/Container";

const inspirationImages = [
  { src: "/images/custom-design/custom-design-01-confeccion.webp", alt: "Encaje aplicado durante la confección de un vestido personalizado", width: 1536, height: 1024 },
  { src: "/images/custom-design/custom-design-03-detalles.webp", alt: "Detalle de encaje y aplicaciones fijadas a mano", width: 1448, height: 1086 },
  { src: "/images/custom-design/custom-design-04-volumen.webp", alt: "Capas de tul y caída de una falda en construcción", width: 1086, height: 1448 },
  { src: "/images/custom-design/custom-design-05-vestido-final.webp", alt: "Vestido personalizado terminado frente al espejo del atelier", width: 1086, height: 1448 },
];

export default function InspirationGallery() {
  return (
    <section className="custom-gallery-section" aria-labelledby="custom-gallery-title">
      <Container>
        <div className="custom-heading">
          <p className="custom-kicker">Galería de inspiración</p>
          <h2 id="custom-gallery-title">Los detalles también cuentan una historia</h2>
          <p>Texturas, encajes, aplicaciones y caídas se convierten en parte del lenguaje de cada vestido.</p>
        </div>
        <div className="custom-gallery">
          {inspirationImages.map((image) => (
            <figure key={image.src}>
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 700px) calc(100vw - 48px), 50vw"
              />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
