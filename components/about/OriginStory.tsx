import Container from "@/components/ui/Container";

export default function OriginStory() {
  return (
    <section className="about-origin" aria-labelledby="origin-title">
      <Container>
        <div className="about-narrow">
          <p className="about-kicker">Nuestra historia</p>
          <h2 id="origin-title">Un lugar que comienza por ti.</h2>
          <div className="about-prose">
            <p>
              Imaginamos una experiencia de novia donde ningún cuerpo sea tratado como una
              excepción. Una experiencia en la que la tecnología acerque, oriente y dé
              tranquilidad; nunca una que juzgue, presione o reduzca a una mujer a una talla.
            </p>
            <p>Novias XL Atelier quiere ser ese primer lugar donde una novia piensa: «Aquí sí me entienden».</p>
            <p>
              Una tienda tradicional organiza la experiencia alrededor del producto y la
              transacción. Novias XL Atelier la organiza alrededor de la novia.
            </p>
            <p>
              No presentamos un vestido como una pieza cerrada. Mostramos una posibilidad que
              puede ajustarse, personalizarse o convertirse en el inicio de un diseño
              completamente nuevo. No buscamos llenar un carrito: buscamos abrir una
              conversación y crear una experiencia acompañada.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
