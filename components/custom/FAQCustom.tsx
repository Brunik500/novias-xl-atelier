import Container from "@/components/ui/Container";

export interface CustomFAQ {
  id: string;
  question: string;
  answer: string;
}

interface FAQCustomProps {
  faqs: CustomFAQ[];
}

export default function FAQCustom({ faqs }: FAQCustomProps) {
  return (
    <section className="custom-faq" aria-labelledby="faq-title">
      <Container>
        <div className="custom-faq-layout">
          <div className="custom-heading">
            <p className="custom-kicker">Preguntas frecuentes</p>
            <h2 id="faq-title">Hablemos con claridad.</h2>
            <p>Cada vestido es distinto, pero estas respuestas pueden ayudarte a dar el primer paso.</p>
          </div>
          <div className="custom-faq-list">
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
