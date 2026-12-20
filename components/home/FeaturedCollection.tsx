import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/Container";

export default function FeaturedCollection() {
  const editorialImages = [
    { src: "/images/dresses/matilde/hero.webp", alt: "Vestido de novia Matilde" },
    { src: "/images/dresses/zara/hero.webp", alt: "Vestido de novia Zara" },
    { src: "/images/dresses/antonella/hero.webp", alt: "Vestido de novia Antonella" },
    { src: "/images/dresses/galadriel/hero.webp", alt: "Vestido de novia Galadriel" },
  ];

  return (
    <section className="home-featured" aria-labelledby="featured-title">
      <Container>
        <div className="home-heading-row">
          <div className="home-section-heading">
            <p className="home-kicker">El comienzo de una historia</p>
            <h2 id="featured-title">Tal vez aquí comience la tuya.</h2>
            <p>No tienes que encontrar una respuesta inmediata. Déjate guiar por las formas, los detalles y aquello que empieza a sentirse tuyo.</p>
          </div>
        </div>
        <div className="home-featured-editorial">
          <div className="home-featured-photo-grid">
            {editorialImages.map((image) => (
              <Image
                className="home-featured-photo"
                src={image.src}
                alt={image.alt}
                width={500}
                height={700}
                sizes="(max-width: 700px) 50vw, 400px"
                key={image.src}
              />
            ))}
          </div>
          <Link className="home-featured-link" href="/coleccion">
            Descubrir Editorial Collection →
          </Link>
        </div>
      </Container>
    </section>
  );
}
