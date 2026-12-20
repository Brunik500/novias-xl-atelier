"use client";

import Container from "@/components/ui/Container";

export default function BookingHero() {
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
    <section className="booking-hero" aria-labelledby="booking-title">
      <Container>
        <div className="booking-hero-inner">
          <p className="booking-kicker">
            Una conversación antes que una elección
          </p>

          <h1 id="booking-title">
            Tu vestido comienza con una conversación.
          </h1>

          <p>
            Antes de hablar de vestidos, queremos escucharte: conocer cómo
            imaginas tu matrimonio, qué te emociona y cómo quieres sentirte
            ese día.
          </p>

          <button
            className="btn btn-primary"
            type="button"
            onClick={scrollToBookingForm}
          >
            Quiero comenzar
          </button>

          <span className="booking-hero-note">
            No necesitas tener todo decidido.
          </span>
        </div>
      </Container>
    </section>
  );
}