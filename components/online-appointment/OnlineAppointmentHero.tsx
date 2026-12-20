import Link from "next/link";
import Container from "@/components/ui/Container";

export const onlineBookingHref = "/agenda-tu-experiencia?modalidad=online";

export default function OnlineAppointmentHero() {
  return (
    <section className="online-hero" aria-labelledby="online-title">
      <Container>
        <div className="online-hero-inner">
          <p className="online-kicker">Cita online</p>
          <h1 id="online-title">
            La distancia no tiene por qué
            <br />
            alejarte de tu vestido.
          </h1>
          <p>
            Si no puedes visitarnos en Villarrica · Lican Ray o Santiago · Buin,
            podemos comenzar tu experiencia estés donde estés.
          </p>
          <Link className="btn btn-primary" href={onlineBookingHref}>Agenda tu cita online</Link>
        </div>
      </Container>
    </section>
  );
}
