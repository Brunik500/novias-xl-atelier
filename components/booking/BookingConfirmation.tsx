interface BookingConfirmationProps {
  whatsappUrl: string;
}

export default function BookingConfirmation({ whatsappUrl }: BookingConfirmationProps) {
  return (
    <div className="booking-confirmation" role="status" aria-live="polite" tabIndex={-1}>
      <span className="booking-confirmation-mark" aria-hidden="true">✓</span>
      <p className="booking-kicker">La conversación ya comenzó</p>
      <h2 id="booking-form-title">Gracias por confiar en Novias XL Atelier.</h2>
      <p>
        En unos instantes se abrirá WhatsApp con tu mensaje preparado para que Ross pueda
        comenzar a conocer tu historia.
      </p>
      <p className="booking-demo-note">
        Revísalo y presiona enviar. No tendrás que volver a escribir lo que ya compartiste con nosotros.
      </p>
      <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noopener noreferrer">Volver a abrir WhatsApp</a>
    </div>
  );
}
