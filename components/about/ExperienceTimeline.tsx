import Container from "@/components/ui/Container";

const steps = [
  "Agenda tu experiencia",
  "Conocemos tu historia",
  "Prueba de vestidos",
  "Ajustes o diseño personalizado",
  "Confección",
  "Entrega",
];

export default function ExperienceTimeline() {
  return (
    <section className="about-timeline" aria-labelledby="timeline-title">
      <Container>
        <div className="about-section-heading">
          <p className="about-kicker">Nuestra forma de acompañarte</p>
          <h2 id="timeline-title">Tu historia marca el ritmo.</h2>
          <p>Te escuchamos, conversamos y avanzamos contigo, con claridad en cada paso.</p>
        </div>
        <ol className="timeline-list">
          {steps.map((step, index) => (
            <li key={step}>
              <span className="timeline-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{step}</h3>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
