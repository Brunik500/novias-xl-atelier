import Container from "@/components/ui/Container";

export interface BookingStep {
  id: string;
  title: string;
  description: string;
}

interface BookingStepsProps {
  steps: BookingStep[];
}

export default function BookingSteps({ steps }: BookingStepsProps) {
  return (
    <section className="booking-steps" aria-labelledby="booking-steps-title">
      <Container>
        <div className="booking-heading">
          <p className="booking-kicker">Antes de comenzar</p>
          <h2 id="booking-steps-title">¿Cómo funciona tu experiencia?</h2>
          <p>Desde este primer mensaje sabrás qué ocurrirá y cómo nos prepararemos para conocerte.</p>
        </div>
        <ol className="booking-step-list">
          {steps.map((step, index) => (
            <li key={step.id}>
              <span className="booking-step-number">{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
