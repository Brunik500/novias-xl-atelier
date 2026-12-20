import Container from "@/components/ui/Container";

export default function OnlineAppointmentIntro() {
  return (
    <section className="online-intro" aria-labelledby="online-intro-title">
      <Container>
        <div className="online-narrow">
          <p className="online-kicker">Estés donde estés</p>
          <h2 id="online-intro-title">Una experiencia pensada<br />para acompañarte de verdad.</h2>
          <div className="online-intro-copy">
            <p>Tu cita online es un espacio para conocernos, conversar sobre tu matrimonio y descubrir qué tipo de vestido puede acompañarte mejor.</p>
            <p>No necesitas tener todo decidido antes de hablar con nosotras. Podemos comenzar desde tus ideas, tus dudas o simplemente desde las ganas de encontrar por dónde empezar.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
