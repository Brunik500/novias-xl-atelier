import Link from "next/link";
import Container from "@/components/ui/Container";
import { onlineBookingHref } from "@/components/online-appointment/OnlineAppointmentHero";

export default function OnlineAppointmentTrust() {
  return (
    <section className="online-trust" aria-labelledby="online-trust-title">
      <Container>
        <div className="online-trust-inner">
          <p className="online-kicker">Sin presiones</p>
          <h2 id="online-trust-title">Primero nos conocemos.<br />Después decides.</h2>
          <div className="online-trust-copy">
            <p>Tu primera cita online es un espacio para conversar, resolver tus dudas y descubrir si Novias XL Atelier es la alternativa que estabas buscando.</p>
            <p>No necesitas decidir tu vestido antes de hablar con nosotras.</p>
          </div>
          <Link className="btn btn-primary" href={onlineBookingHref}>Agenda tu cita online</Link>
        </div>
      </Container>
    </section>
  );
}
