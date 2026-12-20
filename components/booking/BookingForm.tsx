"use client";

import Link from "next/link";
import { FormEvent, useEffect, useRef, useState } from "react";
import Container from "@/components/ui/Container";
import BookingConfirmation from "@/components/booking/BookingConfirmation";
import {
  buildWhatsappMessage,
  type BookingRequestData,
  WHATSAPP_NUMBER,
} from "@/lib/booking/buildWhatsappMessage";

const discoveryOptions = ["Instagram", "Google", "Recomendación", "Facebook", "Pinterest", "Otro"];

export default function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState("");
  const confirmationRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const modality = new URLSearchParams(window.location.search).get("modalidad");

    if (modality === "online") {
      const onlineOption = formRef.current?.querySelector<HTMLInputElement>(
        'input[name="appointmentLocation"][value="online"]',
      );

      if (onlineOption) onlineOption.checked = true;
    }
  }, []);

  useEffect(() => {
    if (submitted) confirmationRef.current?.focus();
  }, [submitted]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data: BookingRequestData = {
      name: String(formData.get("name") ?? ""),
      whatsapp: String(formData.get("whatsapp") ?? ""),
      email: String(formData.get("email") ?? ""),
      city: String(formData.get("city") ?? ""),
      weddingDate: String(formData.get("weddingDate") ?? ""),
      appointmentLocation: String(formData.get("appointmentLocation") ?? ""),
      interest: String(formData.get("interest") ?? ""),
      discovery: String(formData.get("discovery") ?? ""),
      story: String(formData.get("story") ?? ""),
    };
    const message = buildWhatsappMessage(data);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    setWhatsappUrl(url);
    setSubmitted(true);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section className="booking-form-section" id="comenzar" aria-labelledby="booking-form-title">
      <Container>
        {!submitted && (
          <div className="booking-conversation-intro">
            <p className="booking-kicker">Cada historia es diferente</p>
            <h2 id="booking-form-title">Antes de conocer tu vestido, queremos conocerte a ti.</h2>
            <p>Cada novia llega con ideas, emociones y preguntas distintas. No importa si aún no tienes todas las respuestas.</p>
            <p>Este primer mensaje nos ayudará a comprender tu historia y a preparar una conversación verdaderamente pensada para ti.</p>
          </div>
        )}
        <div className="booking-form-shell">
          {submitted ? (
            <div ref={confirmationRef} tabIndex={-1}>
              <BookingConfirmation whatsappUrl={whatsappUrl} />
            </div>
          ) : (
            <>
              <div className="booking-form-intro">
                <p className="booking-kicker">Con calma y a tu manera</p>
                <h3>Cuéntanos un poco sobre ti.</h3>
                <p>Comparte solamente aquello que quieras que Ross sepa antes de conversar contigo.</p>
              </div>
              <form ref={formRef} className="booking-form" onSubmit={handleSubmit}>
                <fieldset>
                  <legend>Empecemos por lo más simple</legend>
                  <div className="booking-fields-grid">
                    <div className="booking-field">
                      <label htmlFor="booking-name">Primero, ¿cómo te llamas?</label>
                      <input id="booking-name" name="name" type="text" autoComplete="name" minLength={2} maxLength={80} required />
                    </div>
                    <div className="booking-field">
                      <label htmlFor="booking-whatsapp">¿A qué WhatsApp podemos escribirte?</label>
                      <input id="booking-whatsapp" name="whatsapp" type="tel" autoComplete="tel" inputMode="tel" pattern="[+0-9 ()-]{8,20}" title="Ingresa entre 8 y 20 caracteres: números, espacios, paréntesis, guiones o signo +" required />
                    </div>
                    <div className="booking-field">
                      <label htmlFor="booking-email">¿Cuál es tu correo electrónico?</label>
                      <input id="booking-email" name="email" type="email" autoComplete="email" maxLength={120} required />
                    </div>
                    <div className="booking-field">
                      <label htmlFor="booking-city">¿Desde qué ciudad nos escribes?</label>
                      <input id="booking-city" name="city" type="text" autoComplete="address-level2" minLength={2} maxLength={80} required />
                    </div>
                    <div className="booking-field booking-field-wide">
                      <label htmlFor="booking-date">¿Cuándo imaginas celebrar tu matrimonio?</label>
                      <input id="booking-date" name="weddingDate" type="date" required />
                    </div>
                  </div>
                </fieldset>

                <fieldset>
                  <legend>¿Dónde te gustaría tener tu cita?</legend>
                  <div className="booking-choice-grid">
                    {[
                      ["villarrica-lican-ray", "Villarrica · Lican Ray"],
                      ["santiago-buin", "Santiago · Buin"],
                      ["online", "Cita online"],
                    ].map(([value, label]) => (
                      <label className="booking-choice" key={value}>
                        <input
                          type="radio"
                          name="appointmentLocation"
                          value={value}
                          required
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                  <Link className="booking-online-info" href="/cita-online">¿Cómo funciona una cita online?</Link>
                </fieldset>

                <fieldset>
                  <legend>¿Cómo te gustaría que te acompañemos?</legend>
                  <p className="booking-field-help">No importa si aún no lo sabes. También podemos ayudarte a descubrirlo.</p>
                  <div className="booking-choice-grid">
                    {[
                      ["collection", "Conocer la colección"],
                      ["custom", "Crear un diseño personalizado"],
                      ["undecided", "Todavía no lo sé"],
                    ].map(([value, label]) => (
                      <label className="booking-choice" key={value}>
                        <input type="radio" name="interest" value={value} required />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <fieldset>
                  <legend>¿Dónde nos encontraste?</legend>
                  <div className="booking-field">
                    <label className="booking-visually-hidden" htmlFor="booking-discovery">Selecciona una opción</label>
                    <select id="booking-discovery" name="discovery" defaultValue="" required>
                      <option value="" disabled>Cuéntanos dónde</option>
                      {discoveryOptions.map((option) => <option value={option.toLowerCase()} key={option}>{option}</option>)}
                    </select>
                  </div>
                </fieldset>

                <fieldset>
                  <legend>Cuéntanos un poco sobre tu matrimonio.</legend>
                  <div className="booking-field">
                    <label className="booking-visually-hidden" htmlFor="booking-story">Detalles de tu matrimonio</label>
                    <textarea id="booking-story" name="story" rows={6} minLength={10} maxLength={1200} placeholder="Por ejemplo, dónde será tu matrimonio, qué estilo imaginas o cualquier detalle que quieras compartir con nosotros." required />
                    <span className="booking-field-help">No buscamos una respuesta perfecta. Mientras más conozcamos tu historia, mejor podremos ayudarte.</span>
                  </div>
                </fieldset>

                <aside className="booking-trust" aria-labelledby="booking-trust-title">
                  <p className="booking-kicker">Puedes dar este paso con tranquilidad</p>
                  <h3 id="booking-trust-title">Nuestro compromiso contigo</h3>
                  <ul>
                    <li>Atención personalizada por Ross.</li>
                    <li>Sin compromiso de compra.</li>
                    <li>Tu información será tratada con confidencialidad.</li>
                    <li>Si aún no sabes qué vestido buscas, te ayudaremos a descubrirlo.</li>
                  </ul>
                </aside>

                <label className="booking-consent">
                  <input type="checkbox" name="contactConsent" required />
                  <span>Acepto que Novias XL Atelier me contacte para continuar esta conversación.</span>
                </label>
                <button className="btn btn-primary booking-submit" type="submit">Enviar solicitud</button>
                <p className="booking-privacy-note">Usaremos esta información únicamente para conversar contigo sobre tu experiencia.</p>
              </form>
            </>
          )}
        </div>
      </Container>
    </section>
  );
}
