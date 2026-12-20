import Container from "@/components/ui/Container";

const inspirationSources = ["Una fotografía", "Un detalle de otro vestido", "Un dibujo", "Pinterest", "Una conversación", "Simplemente una idea"];

export default function InspirationSection() {
  return (
    <section className="custom-inspiration" aria-labelledby="inspiration-title">
      <Container>
        <div className="custom-inspiration-grid">
          <div className="custom-inspiration-copy">
            <p className="custom-kicker">Cómo comienza todo</p>
            <h2 id="inspiration-title">Todo comienza con una inspiración</h2>
            <p>
              Puede aparecer en una imagen, una textura o una conversación. La observamos
              contigo, descubrimos qué elementos te emocionan y los convertimos en un punto
              de partida propio.
            </p>
            <ul>
              {inspirationSources.map((source) => <li key={source}>{source}</li>)}
            </ul>
            <p className="custom-note">
              No necesitas llegar con un diseño terminado.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
