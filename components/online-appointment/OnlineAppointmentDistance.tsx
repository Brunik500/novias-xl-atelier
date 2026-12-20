import Container from "@/components/ui/Container";

export default function OnlineAppointmentDistance() {
  return (
    <section className="online-distance" aria-labelledby="online-distance-title">
      <Container>
        <div className="online-distance-inner">
          <span aria-hidden="true" />
          <h2 id="online-distance-title">Tu historia puede comenzar desde cualquier lugar.</h2>
          <p>Si estás lejos de nuestros espacios de atención presencial, la cita online nos permite conocerte y comenzar juntas el proceso de encontrar tu vestido.</p>
          <p>La distancia no debería impedirte descubrir una alternativa que realmente te represente.</p>
        </div>
      </Container>
    </section>
  );
}
