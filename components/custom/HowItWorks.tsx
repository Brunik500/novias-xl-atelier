import Container from "@/components/ui/Container";

export interface CustomStep {
  id: string;
  title: string;
  description: string;
}

interface HowItWorksProps {
  steps: CustomStep[];
}

export default function HowItWorks({ steps }: HowItWorksProps) {
  return (
    <section className="custom-process" aria-labelledby="process-title">
      <Container>
        <div className="custom-heading">
          <p className="custom-kicker">El proceso</p>
          <h2 id="process-title">De la primera conversación al vestido terminado</h2>
          <p>Cada etapa tiene su tiempo. Avanzamos contigo, con claridad y sin prisa.</p>
        </div>
        <ol className="custom-process-list">
          {steps.map((step, index) => (
            <li key={step.id}>
              <span className="custom-step-number">{String(index + 1).padStart(2, "0")}</span>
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
