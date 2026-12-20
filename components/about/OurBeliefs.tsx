import Container from "@/components/ui/Container";

const beliefs = [
  "Ninguna novia debería sentir que primero tiene que cambiar para merecer el vestido que sueña.",
  "Diseñamos para los cuerpos que existen, no para un ideal único.",
  "Cada novia llega con una historia, expectativas y temores distintos.",
  "Nuestra tarea no es imponer una forma correcta de verse, sino ayudarla a expresar quién es.",
];

export default function OurBeliefs() {
  return (
    <section className="about-beliefs" aria-labelledby="beliefs-title">
      <Container>
        <div className="about-section-heading">
          <p className="about-kicker">Lo que creemos</p>
          <h2 id="beliefs-title">La novia va primero.</h2>
        </div>
        <div className="belief-grid">
          {beliefs.map((belief, index) => (
            <article className="belief-card" key={belief}>
              <span aria-hidden="true">0{index + 1}</span>
              <h3>{belief}</h3>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
