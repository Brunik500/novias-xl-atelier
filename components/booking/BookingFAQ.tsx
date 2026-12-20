import Container from "@/components/ui/Container";

export interface BookingFAQItem {
  id: string;
  question: string;
  answer: string;
}

interface BookingFAQProps {
  faqs: BookingFAQItem[];
}

export default function BookingFAQ({ faqs }: BookingFAQProps) {
  return (
    <section className="booking-faq" aria-labelledby="booking-faq-title">
      <Container>
        <div className="booking-faq-layout">
          <div className="booking-heading">
            <p className="booking-kicker">Antes de tu visita</p>
            <h2 id="booking-faq-title">Es natural tener preguntas.</h2>
            <p>Queremos que des este paso con toda la tranquilidad posible.</p>
          </div>
          <div className="booking-faq-list">
            {faqs.map((faq, index) => (
              <details key={faq.id} open={index === 0}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
