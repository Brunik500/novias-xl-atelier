import Container from "@/components/ui/Container";

export default function Commitment() {
  return (
    <section className="about-commitment" aria-labelledby="commitment-title">
      <Container>
        <div className="commitment-inner">
          <p className="about-kicker">Nuestro compromiso</p>
          <h2 id="commitment-title">Diseñado para mujeres reales.</h2>
          <p>
            Significa comenzar por la persona y no por la prenda. Significa considerar
            distintos cuerpos, movimientos, gustos y maneras de vivir una boda. También
            significa mostrar información respetuosa, imágenes honestas y posibilidades
            concretas de ajuste y personalización.
          </p>
          <p className="commitment-emphasis">
            No es una frase publicitaria. Es un compromiso: ninguna novia debería sentir que
            primero tiene que cambiar para merecer el vestido que sueña.
          </p>
        </div>
      </Container>
    </section>
  );
}
