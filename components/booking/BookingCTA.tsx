"use client";

import Container from "@/components/ui/Container";

export default function BookingCTA() {
  function scrollToBookingForm() {
    const bookingForm = document.getElementById("comenzar");

    if (!bookingForm) return;

    bookingForm.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${window.location.search}#comenzar`,
    );
  }

  return (
    <section
      className="booking-cta"
      aria-labelledby="booking-cta-title"
    >
      <Container>
        <div className="booking-cta-inner">
          <p className="booking-kicker">
            Estamos aquí para acompañarte
          </p>

          <h2 id="booking-cta-title">
            No tienes que saber cuál es tu vestido para comenzar.
          </h2>

          <p>
            Solo necesitas dar el primer paso. El resto lo iremos
            descubriendo juntas.
          </p>

          <button
            className="btn btn-primary"
            type="button"
            onClick={scrollToBookingForm}
          >
            Quiero comenzar
          </button>
        </div>
      </Container>
    </section>
  );
}